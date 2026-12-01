import {questions} from '../content/questions';
export {questions};
export const questionById = new Map(questions.map(q=>[q.id,q]));
import {confidences,type QuestionAttempt} from "./practice";
export {relatedLessons,practiceStats,confidences,type QuestionAttempt} from "./practice";
// Question numbers were reused when the whole bank was replaced. Keep old attempts separate.
export const practiceStorageKey = 'smu-question-attempts-v2';
export function readAttempts(raw:string|null):QuestionAttempt[] {
  if(!raw)return [];
  const parsed:unknown=JSON.parse(raw);
  if(!Array.isArray(parsed))throw new Error('Invalid attempt storage');
  return parsed.filter((a):a is QuestionAttempt=>{
    if(!a || typeof a!=='object')return false;
    const q=questionById.get(a.questionId);
    return !!q && typeof a.id==='string' && Number.isInteger(a.choice) && a.choice>=1 && a.choice<=4 && confidences.includes(a.confidence) && typeof a.date==='string' && Number.isFinite(Date.parse(a.date));
  }).map(a=>({...a,correct:questionById.get(a.questionId)!.answer===a.choice}));
}
