const assert=require("node:assert/strict");
const {totalXp,levelOf,badges,xpRules}=require("../.test-build/lib/progress");
const at=(q,correct,day)=>({id:q+day,questionId:q,choice:1,confidence:"확실해요",correct,date:`2026-11-${String(day).padStart(2,"0")}T03:00:00Z`});
assert.equal(totalXp([],[],[]),0);
// first solve 10 (+5 if correct), re-solve 2; sections 30 each; duplicates in completed count once
assert.equal(totalXp([at("Q001",true,1),at("Q001",false,2),at("Q002",false,3)],[1,1,2],[]),15+2+10+60);
assert.equal(totalXp([at("Q001",false,1),at("Q001",true,2)],[],[]),10+2,"first-correct bonus only on the first attempt");
const exam={submitted:true,industrial:false,ids:Array(10).fill("Q001"),correct:9,subjects:[]};
assert.equal(totalXp([],[],[exam,{...exam,submitted:false}]),xpRules.mock,"practice exam: submission XP only");
assert.deepEqual([0,99,100,299,300,600].map(x=>levelOf(x).level),[1,1,2,2,3,4]);
const l=levelOf(150);assert.equal(l.into,50);assert.equal(l.span,200);assert.equal(l.toNext,150);
const list=badges([at("Q001",true,1),at("Q002",true,2),at("Q003",true,3)],[1],[],703);
const got=id=>list.find(b=>b.id===id).earned;
assert.ok(got("first")&&got("s1")&&got("d3")&&got("part"),"PART 1 has a single section");
assert.ok(!got("q100")&&!got("combo10")&&!got("mock1"));
assert.deepEqual(list.find(b=>b.id==="q100").progress,[3,100]);
console.log("PASS: XP rules, level curve, badge conditions and progress");
