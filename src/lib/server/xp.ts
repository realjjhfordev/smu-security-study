import {questionById,type QuestionAttempt} from "../question-bank";
import {badges,credit,emptyProgress,koreanDay,monday,type XpDashboard,type XpProgress} from "../study-xp";
import {get,put,query} from "./database";

async function save(owner:string,progress:XpProgress) {
  await query(`INSERT INTO study_xp(owner,state,week,weekly) VALUES(?,?,?,?)
    ON CONFLICT(owner) DO UPDATE SET state=excluded.state, week=excluded.week, weekly=excluded.weekly`,
    owner,JSON.stringify(progress),progress.week,progress.weekly);
}
// Called inside the same write transaction as grading or the first leaderboard read.
export async function migrateXp() {
  if(await get<boolean>("migration","study-xp-v1","system"))return;
  const {rows}=await query("SELECT owner,value FROM records WHERE kind='attempt' ORDER BY owner");
  const histories=new Map<string,QuestionAttempt[]>();
  for(const row of rows){
    const owner=String(row.owner);
    const history=histories.get(owner)??[];
    history.push(JSON.parse(String(row.value)));
    histories.set(owner,history);
  }
  for(const [owner,history] of histories){
    const progress=emptyProgress();
    history.sort((a,b)=>a.date.localeCompare(b.date));
    for(const attempt of history){
      const question=questionById.get(attempt.questionId);
      if(question)credit(progress,attempt,question.partId);
    }
    await save(owner,progress);
  }
  await put("migration","study-xp-v1","system",true);
}
async function load(owner:string):Promise<XpProgress> {
  const {rows}=await query("SELECT state FROM study_xp WHERE owner=?",owner);
  return rows.length?JSON.parse(String(rows[0].state)):emptyProgress();
}
export async function awardXp(owner:string,attempt:QuestionAttempt,part:number) {
  const progress=await load(owner);
  const reward=credit(progress,attempt,part);
  await save(owner,progress);
  return reward;
}
export async function xpDashboard(owner:string):Promise<XpDashboard> {
  const week=monday(koreanDay(new Date().toISOString()));
  const progress=await load(owner);
  const weekly=progress.week===week?progress.weekly:0;
  const {rows}=await query(`SELECT accounts.nickname,x.owner,x.weekly,
    RANK() OVER (ORDER BY x.weekly DESC) AS place FROM study_xp x JOIN accounts ON accounts.id=x.owner
    WHERE week=? AND weekly>0 ORDER BY weekly DESC,x.owner LIMIT 10`,week);
  const higher=await query("SELECT COUNT(*) AS ahead,MIN(weekly) AS nearest FROM study_xp WHERE week=? AND weekly>?",week,weekly);
  const {ahead,nearest}=higher.rows[0];
  return {total:progress.total,week,weekly,rank:weekly?Number(ahead)+1:null,
    gap:nearest==null?null:Number(nearest)-weekly,achievements:badges(progress),
    leaders:rows.map(r=>({nickname:String(r.nickname),xp:Number(r.weekly),rank:Number(r.place),mine:r.owner===owner}))};
}
