// XP, level and badges. Everything is derived from records the account already has
// (attempts, completed sections, mock exams), so nothing new is stored and only the owner sees it.
import {curriculum,sections} from "../content/curriculum";
import {streak} from "./daily";
import {examVerdict} from "./exam";
import type {QuestionAttempt} from "./practice";
import type {Exam} from "./study-types";

export const xpRules = {firstSolve:10, firstCorrect:5, resolve:2, section:30, mock:20, mockPass:50};

export function totalXp(attempts:QuestionAttempt[], completed:number[], exams:Exam[]) {
  const ordered = [...attempts].sort((a,b)=>a.date.localeCompare(b.date));
  const seen = new Set<string>();
  let xp = 0;
  for (const attempt of ordered) {
    if (seen.has(attempt.questionId)) { xp += xpRules.resolve; continue; }
    seen.add(attempt.questionId);
    xp += xpRules.firstSolve + (attempt.correct ? xpRules.firstCorrect : 0);
  }
  xp += new Set(completed).size * xpRules.section;
  for (const exam of exams) if (exam.submitted) xp += xpRules.mock + (examVerdict(exam)==="pass" ? xpRules.mockPass : 0);
  return xp;
}

const titles:[number,string][] = [[1,"보안 새싹"],[3,"보안 입문자"],[6,"보안 탐구자"],[10,"보안 실무자"],[15,"보안 전문가"],[20,"보안 마스터"]];
/** Level n needs 50·n·(n−1) XP in total: 0, 100, 300, 600, 1000, … */
export function levelOf(xp:number) {
  let level = 1;
  while (50*(level+1)*level <= xp) level++;
  const floor = 50*level*(level-1), next = 50*(level+1)*level;
  const reached = titles.filter(([min])=>level>=min), title = reached[reached.length-1][1];
  return {level, title, xp, into:xp-floor, span:next-floor, toNext:next-xp};
}

export type Badge = {id:string; icon:string; name:string; how:string; earned:boolean; progress?:[number,number]};

export function badges(attempts:QuestionAttempt[], completed:number[], exams:Exam[], bankSize:number):Badge[] {
  const solved = new Set(attempts.map(a=>a.questionId)).size;
  const done = new Set(completed);
  const run = streak(attempts);
  let best = 0, current = 0;
  for (const a of [...attempts].sort((x,y)=>x.date.localeCompare(y.date))) { current = a.correct ? current+1 : 0; best = Math.max(best,current); }
  const submitted = exams.filter(e=>e.submitted);
  const partsDone = curriculum.filter(p=>sections.filter(s=>s.part===p.id).every(s=>done.has(s.id))).length;
  const list:[string,string,string,string,number,number][] = [
    ["first","🌱","첫 발걸음","문제 1개 풀기",solved,1],
    ["q100","📘","백 문제 돌파","서로 다른 문제 100개 풀기",solved,100],
    ["q300","📚","삼백 문제 돌파","서로 다른 문제 300개 풀기",solved,300],
    ["qall","🏅","문제은행 정복",`문제 ${bankSize}개 모두 풀기`,solved,bankSize],
    ["combo10","🎯","10연속 정답","연속으로 10문제 맞히기",best,10],
    ["s1","📖","첫 단원 완료","개념 단원 1개 학습 완료",done.size,1],
    ["s21","🧭","반환점","개념 단원 21개 학습 완료",done.size,21],
    ["s42","🎓","개념 완주","42개 단원 모두 학습 완료",done.size,42],
    ["part","🧩","PART 정복","한 PART의 단원을 모두 완료",partsDone,1],
    ["d3","🔥","3일 연속","3일 연속 학습",run.best,3],
    ["d7","⚡","일주일 연속","7일 연속 학습",run.best,7],
    ["d30","🌟","한 달 연속","30일 연속 학습",run.best,30],
    ["mock1","📝","첫 모의고사","모의고사 1회 제출",submitted.length,1],
    ["pass","🏆","합격권 진입","실전 모의고사에서 합격 기준 달성",submitted.filter(e=>examVerdict(e)==="pass").length,1],
  ];
  return list.map(([id,icon,name,how,value,goal])=>({id,icon,name,how,earned:value>=goal,progress:[Math.min(value,goal),goal]}));
}
