import type {Reward} from "./study-xp";
import type {Feedback, Account} from "./study-client";
import type {StudyDay} from "./study-plan";
import type {QuestionAttempt} from "./question-bank";

export type AttemptResult = {attempt:QuestionAttempt; feedback:Feedback; reward?:Reward};
export type Exam = {id:string;date:string;industrial:boolean;ids:string[];answers:number[];position:number;submitted:boolean;submittedAt?:string;results?:Feedback[];correct?:number;subjects?:{subject:number;correct:number;total:number}[]};
export type PlanConfig = {industrial:boolean;goal:number;exam:string;minutes:number;days:number[];included:string[];excluded:string[];target?:number};
export type PlanState = {config:PlanConfig;scores:Record<string,string>;done:Record<string,string[]>;days?:StudyDay[]};
export type Post = {id:string;owner:string;author:string;title:string;body:string;date:string;updated:string;comments:{id:string;author:string;body:string;date:string}[]};
export type PostPage = {items:(Omit<Post,"comments"> & {commentCount:number})[];total:number;offset:number};
export type Challenge = {id:string;owner:Account; guest?:Account;ids:string[];date:string;answers:number[];confidences:string[];submitted:boolean;guestSubmitted:boolean;ownerSubmitted:boolean; scores?:[number,number];results?:Feedback[]};
export type AIResult = {id:string;attemptId:string;kind:"explain"|"question"; explanation?:string;question?:string;options?:string[];graded?:{answer:number;explanation:string;choice:number}};
export type Group = {id:string;owner:string;name:string;members:number;joined:boolean;messages?:{id:string;author:string;body:string;date:string;mine:boolean}[]};
