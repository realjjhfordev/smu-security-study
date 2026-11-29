import {questionById} from "./question-bank";
export type Exam={id:string;date:string;industrial:boolean;ids:string[];answers:number[];position:number;submitted:boolean};
const key="smu-mock-exams-v1";
function valid(value:unknown):value is Exam{
 if(!value||typeof value!=="object")return false;
 const e=value as Exam;
 return typeof e.id==="string" && typeof e.date==="string" && typeof e.industrial==="boolean" &&
 Array.isArray(e.ids) && e.ids.length>0 && new Set(e.ids).size===e.ids.length &&
 e.ids.every(id=>questionById.has(id)&&(!e.industrial||questionById.get(id)!.partId<=6)) &&
 Array.isArray(e.answers)&&e.answers.length===e.ids.length&&e.answers.every(n=>Number.isInteger(n)&&n>=0&&n<=4) &&
 Number.isInteger(e.position)&&e.position>=0&&e.position<e.ids.length&&typeof e.submitted==="boolean";
}

const storeName="exams";
let connection: Promise<IDBDatabase>|undefined;

function database(){
 if(!connection){
  connection=new Promise<IDBDatabase>((resolve,reject)=>{
   const request=indexedDB.open("smu-mock-exams",1);
   request.onupgradeneeded=()=>{
    const store=request.result.createObjectStore(storeName,{keyPath:"id"});
    try{
     const legacy=JSON.parse(localStorage.getItem(key)||"[]");
     if(Array.isArray(legacy))for(const exam of legacy)if(valid(exam))store.put(exam);
    }catch{ /* The original local storage is preserved. */ }
   };
   request.onsuccess=()=>resolve(request.result);
   request.onerror=()=>reject(request.error);
  }).catch(error=>{connection=undefined;throw error;});
 }
 return connection;
}

export async function readExams():Promise<Exam[]>{
 const db=await database();
 return new Promise((resolve,reject)=>{
  const request=db.transaction(storeName).objectStore(storeName).getAll();
  request.onsuccess=()=>resolve((request.result as Exam[]).sort((a,b)=>b.date.localeCompare(a.date)));
  request.onerror=()=>reject(request.error);
 });
}

export type Action={kind:"new";exam:Exam}|{kind:"answer";index:number;choice:number}|{kind:"move";position:number}|{kind:"submit"};
export async function writeExam(id:string,action:Action){
 const db=await database();
 await new Promise<void>((resolve,reject)=>{
  // The latest read and its dependent write share one serialized transaction across tabs.
  const tx=db.transaction(storeName,"readwrite");
  tx.oncomplete=()=>resolve();
  tx.onabort=()=>reject(tx.error??new Error("Exam transaction aborted"));
  const store=tx.objectStore(storeName);
  if(action.kind==="new"){store.add(action.exam);return;}
  const request=store.get(id);
  request.onsuccess=()=>{
   const exam:Exam|undefined=request.result;
   if(!exam){tx.abort();return;}
   if(action.kind==="move")exam.position=action.position;
   else if(exam.submitted)return;
   else if(action.kind==="answer")exam.answers[action.index]=action.choice;
   else {exam.submitted=true;exam.position=0;}
   store.put(exam);
  };
 });
}
