const assert = require("node:assert/strict");
const {buildStudyPlan,taskKey} = require("../.test-build/lib/study-plan");
const {questions, questionById} = require("../.test-build/lib/question-bank");
const {sections} = require("../.test-build/content/curriculum");

const dates = Array.from({length:24}, (_, i) => new Date(Date.UTC(2027, 0, 2 + i * 2)).toISOString().slice(0, 10));
const base = {questions,industrial:false, goalIndex:0, dates, minutes:90, attempts:[], completed:[], scores:[]};
const plan = options => buildStudyPlan({...base, ...options});
const tasks = result => result.days.flatMap(day => day.tasks);
const attempt = (questionId, date, correct, confidence = "확실해요") =>
  ({id:date, questionId, date, correct, confidence, choice:1});

const short = plan({dates:[dates[0]], minutes:15, scores:[80,35,80,80,80]});
assert.equal(short.subjects[0].index, 1);
assert.equal(short.days[0].tasks[0].subject, 1);
assert.equal(short.mocks, 0);
assert.ok(short.unassigned.concepts > 0 && short.unassigned.practice > 0);

const completed = sections.map(section => section.id);
const wrong = attempt("Q001", "2027-01-02T15:30:00Z", false); // Jan 3 in Korea
const spaced = plan({attempts:[wrong], dates:[dates[0],dates[1],dates[3]], completed});
assert.ok(!spaced.days[0].tasks.some(task => task.id === wrong.questionId));
assert.ok(spaced.days[1].tasks.some(task => task.id === wrong.questionId && task.kind === "review"));
assert.ok(!tasks(spaced).some(task => task.kind === "concept"));
const confident = {...wrong, date:"2027-01-03T17:00:00Z", correct:true};
assert.ok(!tasks(plan({attempts:[confident,wrong], completed})).some(task => task.id === wrong.questionId));

const completedPractice=tasks(short).find(task=>task.kind==="practice");
assert.ok(completedPractice);
const replanned=plan({history:{[dates[0]]:[taskKey(completedPractice)]}});
assert.ok(tasks(replanned).every(task=>task.kind!=="practice"||task.id!==completedPractice.id));

const pass = plan({});
const high = plan({goalIndex:2});
assert.equal(tasks(pass).filter(task => task.kind === "review").length, 0);
assert.ok(tasks(high).some(task => task.kind === "review"));
const firstPractice = new Map(), lastReview = new Map();
for (const {date, tasks: daily} of high.days) {
  const day = Date.parse(date) / 86400000;
  for (const task of daily) {
    if (task.kind === "practice") {
      assert.ok(!firstPractice.has(task.id));
      firstPractice.set(task.id, day);
    }
    if (task.kind === "review") {
      assert.ok(firstPractice.has(task.id));
      assert.ok(day >= (lastReview.has(task.id) ? lastReview.get(task.id) + 7 : firstPractice.get(task.id) + 3));
      lastReview.set(task.id, day);
    }
  }
}
assert.equal(high.unassigned.practice + firstPractice.size, questions.length);
assert.equal(high.unassigned.reviews + tasks(high).filter(task => task.kind === "review").length, questions.length * 2);
assert.ok(tasks(high).some(task => task.kind === "mini" && task.count === 20));

const full = plan({industrial:true, goalIndex:2, minutes:120, dates:[...dates].reverse().concat(dates[0])});
assert.deepEqual(full.days.map(day => day.date), dates);
assert.equal(full.subjects.length, 4);
assert.ok(tasks(full).some(task => task.kind === "full" && task.count === 80 && task.minutes === 120));
assert.ok(tasks(full).every(task => !task.id || questionById.get(task.id).partId !== 7));
assert.equal(plan({dates:[]}).days.length, 0);

for (const minutes of [15,30,90,120,150,720]) {
  for (const goalIndex of [0,1,2]) {
    for (const industrial of [false,true]) {
      const result = plan({industrial, goalIndex, minutes, attempts:[wrong]});
      assert.ok(result.days.every(day => day.minutes === day.tasks.reduce((sum,task) => sum + task.minutes, 0) && day.minutes <= minutes));
      const mocks = tasks(result).filter(task => task.kind === "full" || task.kind === "mini");
      assert.equal(mocks.length + result.unassigned.mocks, goalIndex + 1);
      assert.ok(mocks.reduce((sum,task) => sum + task.minutes, 0) <= dates.length * minutes / 4);
    }
  }
}

// Legacy rounds and sparse practice attempts must not displace stronger evidence.
const {recentSubjectResults,examVerdict}=require("../.test-build/lib/exam");
const row=(subject,correct,total)=>({subject,correct,total});
const fullExam={industrial:true,submitted:true,date:"2026-10-01",ids:Array(80),
  correct:48,subjects:[row(0,8,20),row(1,12,20),row(2,12,20),row(3,16,20)]};
assert.equal(examVerdict(fullExam),"pass");
assert.equal(examVerdict({...fullExam,correct:47}),"fail");
assert.equal(examVerdict({...fullExam,subjects:[row(0,7,20),...fullExam.subjects.slice(1)]}),"fail");
assert.equal(examVerdict({...fullExam,subjects:undefined}),"practice");
assert.equal(examVerdict({...fullExam,subjects:[row(0,8,19),row(1,12,21),...fullExam.subjects.slice(2)]}),"practice");
const later={...fullExam,date:"2026-09-30",submittedAt:"2026-10-02",subjects:[row(0,2,3),row(1,1,1)]};
const other={...later,industrial:false,date:"2026-11-01"};
const recent=recentSubjectResults([other,later,fullExam],true);
assert.deepEqual(recent.find(r=>r.subject===0),row(0,2,3));
assert.deepEqual(recent.find(r=>r.subject===1),fullExam.subjects[1]);
console.log("PASS: planner scheduling, recent subject evidence, full and practice exam verdicts");
