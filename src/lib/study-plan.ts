import {sections} from "../content/curriculum";
import type {QuestionAttempt} from "./practice";
import type {PublicQuestion} from "./study-client";
import type {PlanConfig} from "./study-types";

export const studyGoals = [
  {name:"합격 우선", accuracy:70, reviews:0, mocks:1, reviewShare:0.25},
  {name:"안정권", accuracy:80, reviews:1, mocks:2, reviewShare:0.30},
  {name:"고득점", accuracy:90, reviews:2, mocks:3, reviewShare:0.40},
];

export const subjectNames = ["정보보안 일반", "시스템 보안", "네트워크 보안", "애플리케이션 보안", "정보보호 관리 및 법규"];
const subjectOf = (part:number) => Math.max(0, part - 3);
const day = (date:string) => Math.floor(Date.parse(date) / 86400000);
const attemptDay = (date:string) => Math.floor((Date.parse(date) + 9 * 3600000) / 86400000);

type Concept = {kind:"concept"; section:number; title:string; subject:number; minutes:number};
type Practice = {kind:"practice"|"review"; id:string; title:string; subject:number; minutes:number};
type Mock = {kind:"full"|"mini"; count:number; minutes:number};
export type StudyTask = Concept | Practice | Mock;
type Review = {task:Practice; eligible:number; remaining:number; urgent:boolean};
export type StudyDay = {date:string; minutes:number; tasks:StudyTask[]};

export function taskName(task:StudyTask) {
  return "count" in task ? `${task.count}문항 모의고사` : task.kind==="concept" ? task.title : `${task.id} · ${task.title}`;
}
export function taskKey(task:StudyTask) {
  return `${task.kind}: ${taskName(task)}`.slice(0,80);
}
export function studyDates(config:PlanConfig,today:string) {
  const start=day(today), stop=day(config.exam);
  const dates:string[]=[];
  if(stop-start>730)return dates;
  for(let i=start;i<stop;i++){
    const date=new Date(i*86400000);
    const key=date.toISOString().slice(0,10);
    if(!config.excluded.includes(key)&&(config.days.includes(date.getUTCDay())||config.included.includes(key))) dates.push(key);
  }
  return dates;
}

export function buildStudyPlan({
  industrial, goalIndex, dates, minutes, attempts, completed, scores, questions, target, history={},
}:{
  industrial:boolean; goalIndex:number; dates:readonly string[]; minutes:number; questions:readonly PublicQuestion[]; target?:number; history?:Record<string,string[]>;
  attempts:readonly QuestionAttempt[]; completed:readonly number[]; scores:readonly (number|null)[];
}) {
  const goal = studyGoals[goalIndex];
  const accuracyTarget = goalIndex===2 ? target ?? goal.accuracy : goal.accuracy;
  const plannedReviews = goalIndex===2 ? (accuracyTarget >= 90 ? 2 : 1) : goal.reviews;
  const names = subjectNames.slice(0, industrial ? 4 : 5);
  const bank = questions.filter(q => subjectOf(q.partId) < names.length);
  const historyByTask = new Map<string, string[]>();
  for (const [date, keys] of Object.entries(history)) {
    for (const key of keys) {
      const values=historyByTask.get(key)??[];
      values.push(date);
      historyByTask.set(key,values);
    }
  }
  const latest = new Map<string, QuestionAttempt>(), counts = new Map<string, number>();
  for (const attempt of attempts) {
    counts.set(attempt.questionId, (counts.get(attempt.questionId) ?? 0) + 1);
    const previous = latest.get(attempt.questionId);
    if (!previous || Date.parse(attempt.date) >= Date.parse(previous.date)) latest.set(attempt.questionId, attempt);
  }
  const stats = names.map(name => ({name, tried:0, correct:0, weak:0}));
  const reviews:Review[] = [];
  const newQuestions = new Map<number, Practice[]>();
  for (const q of bank) {
    const subject = subjectOf(q.partId);
    const task:Practice = {kind:"practice", id:q.id, title:q.sectionTitle, subject, minutes:3};
    const attempt = latest.get(q.id);
    const reviewDates = historyByTask.get(taskKey({...task,kind:"review"}))??[];
    const manualPractice = historyByTask.get(taskKey(task))?.slice().sort().pop();
    if (!attempt && manualPractice) {
      const remaining=plannedReviews-reviewDates.filter(date=>date>=manualPractice).length;
      const previous=reviewDates.slice().sort().pop();
      if(remaining>0)reviews.push({
        task:{...task,kind:"review"},eligible:previous?day(previous)+7:day(manualPractice)+3,remaining,urgent:false,
      });
      continue;
    }
    if (!attempt) {
      const group = newQuestions.get(q.sectionId) ?? [];
      group.push(task);
      newQuestions.set(q.sectionId, group);
      continue;
    }
    const weak = !attempt.correct || attempt.confidence !== "확실해요";
    stats[subject].tried++;
    stats[subject].correct += Number(attempt.correct);
    stats[subject].weak += Number(weak);
    const afterAttempt = reviewDates.filter(date=>day(date)>attemptDay(attempt.date)).sort();
    const lastReview = afterAttempt[afterAttempt.length-1];
    const remaining = Math.max(Number(weak), plannedReviews + 1 - (counts.get(q.id) ?? 0)) - afterAttempt.length;
    if (remaining>0) reviews.push({
      task:{...task, kind:"review", minutes:weak ? 4 : 3},
      eligible:lastReview?day(lastReview)+7:attemptDay(attempt.date) + (weak ? 1 : 3), remaining, urgent:weak,
    });
  }

  const subjects = stats.map((stat, index) => {
    const score = scores[index] ?? null;
    const accuracy = stat.tried ? Math.round(100 * stat.correct / stat.tried) : null;
    const evidence = stat.tried >= 3 ? accuracy : null;
    const risk = score !== null && score < 40 ? 0 :
      score !== null && score < 60 ? 1 :
      evidence !== null && evidence < 60 ? 2 :
      evidence === null || stat.weak > 0 || (score ?? 100) < accuracyTarget ? 3 : 4;
    return {...stat, index, score, accuracy, risk};
  }).sort((a,b) => a.risk - b.risk || (a.score ?? a.accuracy ?? 100) - (b.score ?? b.accuracy ?? 100) || a.index - b.index);
  const rank = new Map(subjects.map(({index}, order) => [index, order]));
  reviews.sort((a,b) => Number(b.urgent) - Number(a.urgent)
    || rank.get(a.task.subject)! - rank.get(b.task.subject)! || a.eligible - b.eligible);

  const conceptsDone = new Set(completed);
  const sectionsWithQuestions = new Set(bank.map(q => q.sectionId));
  const missingQuestions:string[] = [];
  const core = names.map(() => [] as (Concept|Practice)[]);
  const additional = names.map(() => [] as Practice[]);
  for (const section of sections) {
    const subject = subjectOf(section.part);
    if (subject >= names.length) continue;
    const unseen = newQuestions.get(section.id) ?? [];
    if (!sectionsWithQuestions.has(section.id)) missingQuestions.push(section.title);
    if (!conceptsDone.has(section.id) && !historyByTask.has(taskKey({kind:"concept",section:section.id,title:section.title,subject,minutes:10}))) core[subject].push({
      kind:"concept", section:section.id, title:section.title, subject, minutes:10,
    });
    if (unseen[0]) core[subject].push(unseen[0]);
    additional[subject].push(...unseen.slice(1));
  }

  // Group by subject first, then take one item per subject before the next round.
  function interleave<T>(groups:T[][]) {
    const result:T[] = [];
    for (let i = 0; i < Math.max(...groups.map(group => group.length)); i++) {
      for (const {index} of subjects) if (groups[index][i] !== undefined) result.push(groups[index][i]);
    }
    return result;
  }
  const targetCoverage = interleave(core);
  const coverage = targetCoverage.filter(task=>task.minutes<=minutes);
  const oversized = targetCoverage.filter(task=>task.minutes>minutes);
  const practice = interleave(additional);
  const days:StudyDay[] = [...new Set(dates)].sort().map(date => ({date, minutes:0, tasks:[]}));
  function add(target:StudyDay, task:StudyTask) {
    target.tasks.push(task);
    target.minutes += task.minutes;
  }

  // Reserve at most a quarter of total time, on separate late study days.
  const fullCount = industrial ? 80 : 100;
  const fullMinutes = fullCount * 1.5;
  let mockBudget = Math.floor(days.length * minutes / 4);
  let mocks = 0;
  const completedMocks=Object.values(history).flat().filter(key=>key.startsWith("full:")||key.startsWith("mini:")).length;
  for (let i = days.length - 1; i >= Math.floor(days.length / 2) && mocks + completedMocks < goal.mocks; i -= 2) {
    if (minutes >= fullMinutes && mockBudget >= fullMinutes) {
      add(days[i], {kind:"full", count:fullCount, minutes:fullMinutes});
      mockBudget -= fullMinutes;
    } else {
      const count = Math.min(20, Math.floor(Math.min(minutes, mockBudget) / 3));
      if (count < 5) break;
      add(days[i], {kind:"mini", count, minutes:count * 3});
      mockBudget -= count * 3;
    }
    mocks++;
  }

  let coverageIndex = 0, practiceIndex = 0;
  for (const target of days) {
    const current = day(target.date);
    const available = minutes - target.minutes;
    const ready = reviews.filter(entry => entry.remaining && entry.eligible <= current);
    // Save most of the session for coverage while there is new material left.
    const reviewLimit = Math.floor(available * goal.reviewShare);
    function review(limit:number) {
      for (const entry of ready) {
        if (entry.eligible > current || !entry.remaining || entry.task.minutes > limit) continue;
        add(target, entry.task);
        limit -= entry.task.minutes;
        entry.remaining--;
        entry.eligible = current + 7;
      }
    }
    function study(task:Concept|Practice) {
      add(target, task);
      if (task.kind === "practice" && plannedReviews) reviews.push({
        task:{...task, kind:"review"}, eligible:current + 3, remaining:plannedReviews, urgent:false,
      });
    }
    review(Math.min(available, Math.max(4, reviewLimit)));
    while (coverageIndex < coverage.length && target.minutes + coverage[coverageIndex].minutes <= minutes) {
      study(coverage[coverageIndex++]);
    }
    review(minutes - target.minutes);
    while (practiceIndex < practice.length && target.minutes + practice[practiceIndex].minutes <= minutes) {
      study(practice[practiceIndex++]);
    }
  }

  const unassigned = [...oversized, ...coverage.slice(coverageIndex), ...practice.slice(practiceIndex)];
  const unseen = unassigned.filter(task => task.kind === "practice").length;
  return {
    days, subjects, missingQuestions, mocks, bankSize:bank.length,
    unassigned:{
      concepts:unassigned.length - unseen,
      practice:unseen,
      reviews:reviews.reduce((sum, entry) => sum + entry.remaining, unseen * plannedReviews),
      mocks:Math.max(0,goal.mocks - mocks - completedMocks),
    },
  };
}
