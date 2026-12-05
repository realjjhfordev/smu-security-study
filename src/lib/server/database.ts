import {AsyncLocalStorage} from "node:async_hooks";
import {DatabaseSync, type SQLInputValue} from "node:sqlite";
import {mkdirSync} from "node:fs";
import {dirname,resolve} from "node:path";
import {Pool} from "pg";

type QueryResult = {rows:Record<string,unknown>[]; changes:number};
type Query = (sql:string, values:SQLInputValue[])=>Promise<QueryResult>;
const transaction = new AsyncLocalStorage<Query>();
const postgresUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL;
let sqlite:DatabaseSync|undefined;
let postgres:Pool|undefined;
let initialization:Promise<void>|undefined;
let sqliteQueue=Promise.resolve();

function schema(orderColumn:string) {
  return `
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, nickname TEXT NOT NULL, password TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      hash TEXT PRIMARY KEY, owner TEXT NOT NULL, expires BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS session_deadlines (hash TEXT PRIMARY KEY, absolute_end BIGINT NOT NULL);
    CREATE TABLE IF NOT EXISTS study_xp (
      owner TEXT PRIMARY KEY, state TEXT NOT NULL, week TEXT NOT NULL, weekly INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS study_xp_week ON study_xp(week,weekly);
    CREATE TABLE IF NOT EXISTS records (
      ${orderColumn}
      kind TEXT NOT NULL, id TEXT NOT NULL, owner TEXT NOT NULL, value TEXT NOT NULL,
      PRIMARY KEY(kind,id)
    );
    CREATE INDEX IF NOT EXISTS records_owner ON records(kind,owner);
  `;
}
function localDatabase() {
  if (sqlite) return sqlite;
  if (process.env.VERCEL) throw new Error("Set POSTGRES_URL for Vercel");
  const path = resolve(/* turbopackIgnore: true */ process.env.STUDY_DB_PATH || ".study-data/study.sqlite");
  mkdirSync(dirname(path),{recursive:true});
  const connection = new DatabaseSync(path);
  connection.exec("PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;");
  connection.exec(schema(""));
  sqlite = connection;
  return connection;
}
async function localExclusive<T>(work:()=>Promise<T>):Promise<T> {
  const previous=sqliteQueue;
  let release!:()=>void;
  sqliteQueue=new Promise<void>(done=>{release=done;});
  await previous;
  try{return await work();}
  finally{release();}
}
const localQuery:Query=async(sql,values)=>{
  const statement=localDatabase().prepare(sql);
  if (sql.startsWith("SELECT")) return {rows:statement.all(...values),changes:0};
  return {rows:[],changes:Number(statement.run(...values).changes)};
};
function pool() {
  if (!postgres) {
    postgres=new Pool({
      connectionString:postgresUrl,
      ssl:{rejectUnauthorized:true},
      max:3,
      connectionTimeoutMillis:7000,
    });
    postgres.on("error",()=>console.error("Idle study database connection closed"));
  }
  return postgres;
}
function placeholders(sql:string) {
  let index=0;
  return sql.replace(/\?/g,()=>"$"+ ++index);
}
async function initialize() {
  if(!initialization) {
    initialization=(async()=>{
      const client=await pool().connect();
      try{
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(162759,1)");
        await client.query(schema("sequence BIGSERIAL UNIQUE,"));
        await client.query("COMMIT");
      }catch(error){
        await client.query("ROLLBACK").catch(()=>{});
        throw error;
      }finally{client.release();}
    })().catch(error=>{initialization=undefined;throw error;});
  }
  await initialization;
}
export async function query(sql:string,...values:SQLInputValue[]):Promise<QueryResult> {
  const active=transaction.getStore();
  if(active)return active(sql,values);
  if(!postgresUrl)return localExclusive(()=>localQuery(sql,values));
  await initialize();
  const result=await pool().query(placeholders(sql),values);
  return {rows:result.rows,changes:result.rowCount??0};
}

export async function atomic<T>(write:()=>Promise<T>):Promise<T> {
  if (!postgresUrl) return localExclusive(async()=>{
    const connection=localDatabase();
    connection.exec("BEGIN IMMEDIATE");
    try {
      const value=await transaction.run(localQuery,write);
      connection.exec("COMMIT");
      return value;
    } catch(error) {
      connection.exec("ROLLBACK");
      throw error;
    }
  });

  await initialize();
  const client=await pool().connect();
  const execute:Query=async(sql,values)=>{
    const result=await client.query(placeholders(sql),values);
    return {rows:result.rows,changes:result.rowCount??0};
  };
  try {
    await client.query("BEGIN");
    // Match the existing serial write semantics for JSON records across instances.
    await client.query("SELECT pg_advisory_xact_lock(162759,2)");
    const value=await transaction.run(execute,write);
    await client.query("COMMIT");
    return value;
  } catch(error) {
    await client.query("ROLLBACK").catch(()=>{});
    throw error;
  } finally {client.release();}
}
export async function get<T>(kind:string,id:string,owner?:string):Promise<T|undefined> {
  const {rows}=owner===undefined
    ? await query("SELECT value FROM records WHERE kind=? AND id=?",kind,id)
    : await query("SELECT value FROM records WHERE kind=? AND id=? AND owner=?",kind,id,owner);
  return rows[0] ? JSON.parse(String(rows[0].value)) as T : undefined;
}
export async function all<T>(kind:string,owner?:string):Promise<T[]> {
  const order=postgresUrl?"sequence":"rowid";
  const {rows}=owner===undefined
    ? await query(`SELECT value FROM records WHERE kind=? ORDER BY ${order}`,kind)
    : await query(`SELECT value FROM records WHERE kind=? AND owner=? ORDER BY ${order}`,kind,owner);
  return rows.map(row=>JSON.parse(String(row.value)) as T);
}
export async function put(kind:string,id:string,owner:string,value:unknown) {
  await query(`INSERT INTO records(kind,id,owner,value) VALUES(?,?,?,?)
    ON CONFLICT(kind,id) DO UPDATE SET value=excluded.value WHERE records.owner=excluded.owner`,kind,id,owner,JSON.stringify(value));
}
export async function remove(kind:string,id:string,owner:string) {
  await query("DELETE FROM records WHERE kind=? AND id=? AND owner=?",kind,id,owner);
}
