import {lessons} from "../content/lessons";
export {confidences} from "./study-client";
export function relatedLessons(id:string) {
  return Object.values(lessons).filter(lesson=>lesson?.relatedQuestionIds.includes(id));
}
export type QuestionAttempt = {id:string;questionId:string;choice:number;confidence:string;correct:boolean;date:string};
export function practiceStats(attempts:QuestionAttempt[]) {
  const first = new Map<string,QuestionAttempt>(),latest=new Map<string,QuestionAttempt>();
  for(const a of attempts){if(!first.has(a.questionId))first.set(a.questionId,a);latest.set(a.questionId,a);}
  return {first:[...first.values()],weak:[...latest.values()].filter(a=>!a.correct||a.confidence!=='확실해요').map(a=>a.questionId)};
}
