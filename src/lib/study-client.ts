import type {Question} from "../content/questions";

export type PublicQuestion = Omit<Question, "answer" | "explanation" | "references">;
export type Feedback = Pick<Question, "answer" | "explanation" | "references">;
export type Account = {id:string; nickname:string};
export const confidences = ["확실해요", "헷갈려요", "모르겠어요"];

export async function studyRequest<T>(action:string, data:Record<string, unknown> = {}):Promise<T> {
  const response = await fetch("/api/study", {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({action,data}),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? "요청을 처리하지 못했어요.");
  return result as T;
}
