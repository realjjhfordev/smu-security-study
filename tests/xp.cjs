const assert=require("node:assert/strict");
const {credit,emptyProgress,koreanDay,monday,tierFor,badges}=require("../.test-build/lib/study-xp");

const state=emptyProgress();
function solve(questionId,date,correct=true,confidence="확실해요",part=1){
  return credit(state,{questionId,date,correct,confidence},part);
}
const sunday="2026-12-06T14:59:59Z", mondayStart="2026-12-06T15:00:00Z";
assert.equal(monday(koreanDay(sunday)),"2026-11-30");
assert.equal(monday(koreanDay(mondayStart)),"2026-12-07");
assert.equal(solve("Q001",sunday,false).points,0);
assert.deepEqual(solve("Q001",sunday,true,"헷갈려요").unlocked,["첫 정답"]);
assert.equal(solve("Q001",sunday).points,0);
assert.equal(solve("Q001",mondayStart).points,5);
assert.equal(solve("Q001",mondayStart).points,0);
assert.equal(state.weekly,5);
assert.equal(state.total,15);
assert.equal(state.reviews,1);
for(let i=0;i<10;i++){
  solve("weak"+i,mondayStart,false);
  assert.equal(solve("weak"+i,"2026-12-08T01:00:00Z").points,15);
}
for(let part=1;part<=7;part++){
  for(let i=0;i<5;i++)solve("part"+part+"q"+i,"2026-12-09T01:00:00Z",true,"확실해요",part);
}
assert.deepEqual(state.subjects,[26,5,5,5,5]);
assert.equal(badges(state).find(b=>b.name==="전 과목 한 바퀴").count,5);
assert.equal(badges(state).find(b=>b.name==="약점 극복").count,10);
assert.equal(tierFor(99).current.name,"브론즈");
assert.equal(tierFor(100).current.name,"실버");
assert.equal(tierFor(3500).next,undefined);
console.log("PASS: XP awards, repeat and review limits, KST week, badges, tiers and subject mapping");
