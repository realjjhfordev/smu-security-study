import type {Question} from "../content/questions";

export type PublicQuestion = Omit<Question, "answer" | "explanation" | "references">;
export type Feedback = Pick<Question, "answer" | "explanation" | "references">;
export type Account = {id:string; nickname:string};
export const confidences = ["확실해요", "헷갈려요", "모르겠어요"];

export async function studyRequest<T>(action:string, data:Record<string, unknown> = {}):Promise<T> {
  let response:Response;
  try {
    response = await fetch("/api/study", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({action,data}),
    });
  } catch {
    throw new Error("서버에 연결할 수 없어요. 인터넷 연결을 확인하고 다시 시도해 주세요.");
  }
  const result = await response.json().catch(()=>{throw new Error("서버 응답을 읽지 못했어요. 잠시 뒤 다시 시도해 주세요.");});
  if (!response.ok) throw new Error(result?.error ?? "요청을 처리하지 못했어요.");
  return result as T;
}
