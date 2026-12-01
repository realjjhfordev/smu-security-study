import type {QuestionAttempt} from "./practice";

/** Calendar day in Korea time (YYYY-MM-DD). */
export const koreaDate = (time:number|string|Date = Date.now()) => new Date(new Date(time).getTime()+9*3600000).toISOString().slice(0,10);
const previousDay = (day:string) => new Date(Date.parse(day+"T00:00:00Z")-86400000).toISOString().slice(0,10);

/** Consecutive days with at least one submission, ending today (or yesterday if nothing yet today). */
export function streak(attempts:QuestionAttempt[], today = koreaDate()) {
  const days = new Set(attempts.map(a=>koreaDate(a.date)));
  let day = days.has(today) ? today : previousDay(today);
  let count = 0;
  while (days.has(day)) { count++; day = previousDay(day); }
  return {count, today:days.has(today), best:longest(days)};
}
function longest(days:Set<string>) {
  let best = 0;
  for (const day of days) {
    if (days.has(previousDay(day))) continue;
    let length = 0, cursor = day;
    while (days.has(cursor)) { length++; cursor = new Date(Date.parse(cursor+"T00:00:00Z")+86400000).toISOString().slice(0,10); }
    best = Math.max(best,length);
  }
  return best;
}

function seeded(seed:string) {
  let h = 2166136261;
  for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h,16777619); }
  return () => { h ^= h<<13; h ^= h>>>17; h ^= h<<5; return (h>>>0)/4294967296; };
}
/**
 * Today's questions: stable for the day, one from the review list when possible,
 * the rest from questions not solved yet (falling back to the whole bank).
 */
export function dailyQuestions(ids:string[], attempts:QuestionAttempt[], weak:string[], seed:string, count = 3) {
  const random = seeded(seed);
  const pick = (pool:string[]) => pool.length ? pool[Math.floor(random()*pool.length)] : undefined;
  const solved = new Set(attempts.map(a=>a.questionId));
  const chosen:string[] = [];
  const review = pick(weak);
  if (review) chosen.push(review);
  const fresh = ids.filter(id=>!solved.has(id));
  while (chosen.length < count) {
    const next = pick((fresh.length >= count ? fresh : ids).filter(id=>!chosen.includes(id)));
    if (!next) break;
    chosen.push(next);
  }
  return chosen;
}

/** Whole days from today until the exam date (0 on the day, negative after). */
export function daysUntil(exam:string, today = koreaDate()) {
  return Math.round((Date.parse(exam+"T00:00:00Z")-Date.parse(today+"T00:00:00Z"))/86400000);
}
