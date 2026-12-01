const assert=require("node:assert/strict");
const {streak,dailyQuestions,daysUntil,koreaDate}=require("../.test-build/lib/daily");
const {glossary,glossaryPattern}=require("../.test-build/content/glossary");
const at=(day,hour=3)=>({id:day+hour,questionId:"Q001",choice:1,confidence:"확실해요",correct:true,date:`${day}T0${hour}:00:00Z`});
// Korea time: 2026-12-01T20:00Z is already 12-02 in Seoul.
assert.equal(koreaDate("2026-12-01T20:00:00Z"),"2026-12-02");
assert.deepEqual(streak([],"2026-12-05"),{count:0,today:false,best:0});
const run=[at("2026-12-01"),at("2026-12-02"),at("2026-12-03"),at("2026-12-04"),at("2026-11-20"),at("2026-11-21")];
assert.deepEqual(streak(run,"2026-12-04"),{count:4,today:true,best:4});
assert.deepEqual(streak(run,"2026-12-05"),{count:4,today:false,best:4}); // yesterday still counts
assert.equal(streak(run,"2026-12-06").count,0);                         // a missed day breaks it
const ids=Array.from({length:50},(_,i)=>"Q"+String(i+1).padStart(3,"0"));
const a=dailyQuestions(ids,[],["Q010"],"user:2026-12-01"),b=dailyQuestions(ids,[],["Q010"],"user:2026-12-01");
assert.deepEqual(a,b,"stable for the same day");assert.equal(a.length,3);assert.equal(new Set(a).size,3);assert.equal(a[0],"Q010","review question first");
assert.notDeepEqual(dailyQuestions(ids,[],[],"user:2026-12-01"),dailyQuestions(ids,[],[],"user:2026-12-02"));
const solved=ids.slice(0,47).map(id=>({...at("2026-11-01"),questionId:id}));
assert.equal(dailyQuestions(ids,solved,[],"s").length,3,"falls back to the whole bank when few are left");
assert.equal(daysUntil("2026-12-24","2026-12-01"),23);assert.equal(daysUntil("2026-12-01","2026-12-01"),0);
const words=s=>[...s.matchAll(glossaryPattern)].map(m=>m[1]);
assert.deepEqual(words("XSS와 CSRF, SQL Injection 방어"),["XSS","CSRF","SQL Injection"]);
assert.deepEqual(words("CASE문, MACRO, ISMS-P 인증, HMAC"),["ISMS-P","HMAC"],"whole words only");
assert.equal(new Set(glossary.map(t=>t.term)).size,glossary.length,"unique terms");
const {passwordStrength,acceptablePassword}=require("../.test-build/lib/password-strength");
assert.equal(passwordStrength("short").score,0);assert.equal(acceptablePassword("password1",""),false);assert.equal(acceptablePassword("abcd1234",""),false);
assert.equal(acceptablePassword("hong.gildong!9","hong.gildong@smu.ac.kr"),false,"contains email name");
assert.equal(acceptablePassword("Passphrase-test-123!",""),true);assert.ok(passwordStrength("Tr0ub4dor&3-horse-battery").score>=3);
console.log("PASS: password strength rules, streaks across days, stable daily picks, D-day math, glossary word matching");
