import {questions, questionById} from "../question-bank";
import type {Feedback, PublicQuestion} from "../study-client";

export const publicCatalog:PublicQuestion[] = questions.map(({answer, explanation, references, ...question}) => question);
export function feedback(id:string):Feedback {
  const q = questionById.get(id)!;
  return {answer:q.answer, explanation:q.explanation, references:q.references};
}
