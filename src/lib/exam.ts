import type {Exam} from "./study-types";

export const subjectNames = ["정보보안 일반", "시스템 보안", "네트워크 보안", "애플리케이션 보안", "정보보호 관리 및 법규"];
export const subjectOf = (part:number) => Math.max(0, part - 3);
export const subjectCount = (industrial:boolean) => industrial ? 4 : 5;
export const questionsPerSubject = 20;
export const fullExamCount = (industrial:boolean) => questionsPerSubject * subjectCount(industrial);

export function examVerdict(exam:Exam) {
  const {industrial,subjects,correct} = exam;
  const count = subjectCount(industrial);
  if (!exam.submitted || correct === undefined || !subjects || exam.ids.length !== fullExamCount(industrial)) return "practice";
  const balanced = subjects.length === count && subjectNames.slice(0,count).every((_,index)=>
    subjects.some(row=>row.subject===index && row.total===questionsPerSubject)
  );
  if (!balanced) return "practice";
  return correct * 100 >= 60 * exam.ids.length && subjects.every(row=>row.correct * 100 >= 40 * row.total) ? "pass" : "fail";
}

export function recentSubjectResults(exams:Exam[],industrial:boolean) {
  type Row = NonNullable<Exam["subjects"]>[number];
  const latest = new Map<number,{date:string;row:Row}>();
  for (const exam of exams) {
    if (!exam.submitted || exam.industrial !== industrial) continue;
    const date = exam.submittedAt ?? exam.date;
    for (const row of exam.subjects ?? []) {
      if (row.total >= 3 && date > (latest.get(row.subject)?.date ?? "")) latest.set(row.subject,{date,row});
    }
  }
  return Array.from(latest.values(),entry=>entry.row);
}
