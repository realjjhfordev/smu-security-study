import {subjectOf} from "./exam";
import type {QuestionAttempt} from "./practice";

export const tiers = [
  {name:"브론즈", min:0}, {name:"실버", min:100}, {name:"골드", min:500},
  {name:"플래티넘", min:1500}, {name:"다이아", min:3500},
];
export function tierFor(total:number) {
  const index = tiers.filter(tier=>total>=tier.min).length-1;
  return {current:tiers[index], next:tiers[index+1]};
}
export function koreanDay(date:string) {
  return new Date(Date.parse(date)+9*3600000).toISOString().slice(0,10);
}
export function monday(day:string) {
  const date = new Date(day+"T00:00:00Z");
  date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
  return date.toISOString().slice(0,10);
}
type QuestionProgress = {first?:boolean; weakDay?:string; reviewed?:boolean};
export function emptyProgress() {
  return {questions:{} as Record<string,QuestionProgress>, subjects:[0,0,0,0,0],
    reviews:0, total:0, week:"", weekly:0};
}
export type XpProgress = ReturnType<typeof emptyProgress>;
export function badges(progress:XpProgress) {
  const solved=progress.subjects.reduce((a,b)=>a+b,0);
  return [
    {name:"첫 정답", description:"문제 하나를 처음 맞히기", count:solved, goal:1},
    {name:"약점 극복", description:"다른 날 다시 풀어 맞힌 약점 문제", count:progress.reviews, goal:10},
    {name:"전 과목 한 바퀴", description:"서로 다른 문제를 5개 이상 맞힌 기사 과목", count:progress.subjects.filter(n=>n>=5).length, goal:5},
    {name:"백 문제 돌파", description:"서로 다른 문제 100개 맞히기", count:solved, goal:100},
  ].map(badge=>({...badge,count:Math.min(badge.count,badge.goal)}));
}
export function credit(progress:XpProgress, attempt:QuestionAttempt, part:number) {
  const day=koreanDay(attempt.date);
  const item=progress.questions[attempt.questionId]??={};
  const first=attempt.correct&&!item.first;
  const review=!!(attempt.correct&&!item.reviewed&&item.weakDay&&item.weakDay<day);
  const points=(first?10:0)+(review?5:0);
  const before=badges(progress);
  if(first){item.first=true; progress.subjects[subjectOf(part)]++;}
  if(review){item.reviewed=true; progress.reviews++;}
  if(!item.weakDay&&(!attempt.correct||attempt.confidence!=="확실해요"))item.weakDay=day;
  if(points){
    const week=monday(day);
    if(week!==progress.week){progress.week=week; progress.weekly=0;}
    progress.weekly+=points;
    progress.total+=points;
  }
  const unlocked=badges(progress).filter((b,i)=>b.count===b.goal&&before[i].count<b.goal).map(b=>b.name);
  return {points,first,review,unlocked,reviewCount:progress.reviews};
}
export type Reward = ReturnType<typeof credit>;
export type Standing = {rank:number;nickname:string;xp:number;mine:boolean};
export type XpDashboard = {total:number;week:string;weekly:number;rank:number|null;gap:number|null;
  leaders:Standing[];achievements:ReturnType<typeof badges>};
