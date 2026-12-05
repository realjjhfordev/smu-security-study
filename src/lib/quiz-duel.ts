import type {Account,Feedback} from "./study-client";

export const roundCount=5;
export type RoundResult={questionId:string;feedback:Feedback;winner:string|null;choices:Record<string,number>};
export type DuelRoom={
  code:string;host:Account;guest?:Account;phase:"waiting"|"playing"|"review"|"finished";
  index:number;questionId?:string;opens:number;ends:number;serverNow:number;choice?:number;
  scores:Record<string,number>;results:RoundResult[];
};
