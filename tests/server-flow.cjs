const assert = require("node:assert/strict");
const {randomUUID} = require("node:crypto");
const {questionById} = require("../.test-build/lib/question-bank");
const {examVerdict} = require("../.test-build/lib/exam");

const origin=process.argv[2]??"http://127.0.0.1:3002";
const runId=randomUUID().slice(0,8);
let activeCookie="";
async function request(action,data={},cookie=activeCookie,status=200){
  const response=await fetch(origin+"/api/study",{
    method:"POST",headers:{"Content-Type":"application/json",Origin:origin,Cookie:cookie},
    body:JSON.stringify({action,data}),
  });
  const value=await response.json();
  const allowed=Array.isArray(status)?status:[status];
  assert.ok(allowed.includes(response.status),`${action}: expected ${allowed}, got ${response.status}`);
  return {value,status:response.status,cookie:response.headers.get("set-cookie")?.split(";")[0]};
}
async function account(name){
  const email=`${name}-${runId}@example.test`, password="Passphrase-test-123!";
  const {value:sent}=await request("auth.code",{email,purpose:"signup"},"");
  assert.match(sent.devCode,/^\d{6}$/,"start the server with MAIL_DEV_ECHO=1");
  await request("signup",{email,nickname:name,password,confirmation:password,code:sent.devCode},"");
  await request("auth.code",{email,purpose:"signup"},"",409);
  await request("signup",{email,nickname:name,password,confirmation:password,code:sent.devCode},"",409);
  const {cookie}=await request("login",{email,password},"");
  assert.ok(cookie);
  return {cookie,email,password};
}
async function authChecks(){
  const email=`auth-${runId}@example.test`, password="Passphrase-test-123!";
  // Signup needs a valid, fresh code.
  await request("signup",{email,nickname:"인증",password,confirmation:password,code:"000000"},"",400);
  const {value:first}=await request("auth.code",{email,purpose:"signup"},"");
  await request("auth.code",{email,purpose:"signup"},"",429); // 60s resend cooldown
  const wrong=first.devCode==="111111"?"222222":"111111";
  for (const tries of [1,2]) {
    const invalid=await request("signup",{email,nickname:"인증",password,confirmation:password,code:wrong},"",400);
    assert.ok(invalid.value.error.includes(`(${tries}/5)`));
  }
  await request("signup",{email,nickname:"인증",password:"password1",confirmation:"password1",code:first.devCode},"",400); // weak password
  await request("signup",{email,nickname:"인증",password,confirmation:"다른-password-456!",code:first.devCode},"",400);
  await request("signup",{email,nickname:"인증",password,confirmation:password,code:first.devCode},"");
  // Reset: unknown emails look the same as known ones; the code changes the password and ends sessions.
  const {value:unknown}=await request("auth.code",{email:`nobody-${runId}@example.test`,purpose:"reset"},"");
  assert.equal(unknown.sent,true);assert.equal(unknown.devCode,undefined);
  const {cookie:oldSession}=await request("login",{email,password},"");
  const {value:reset}=await request("auth.code",{email,purpose:"reset"},"");
  const next="Another-pass-456?";
  await request("password.reset",{email,code:reset.devCode,password:next,confirmation:next},"");
  await request("password.reset",{email,code:reset.devCode,password:next,confirmation:next},"",400); // single use
  await request("profile",{},oldSession).then(({value})=>assert.equal(value.user,null));
  await request("login",{email,password},"",401);
  await request("login",{email,password:next},"");
}
async function adminChecks(userCookie){
  // Requires the server to run with ADMIN_EMAILS=admin@example.test.
  await request("admin.stats",{},userCookie,403);
  await request("admin.stats",{},"",401);
  const email="admin@example.test",password="Operator-key-2026!";
  const {value:sent}=await request("auth.code",{email,purpose:"signup"},"",[200,409]);
  if(sent.devCode)await request("signup",{email,nickname:"관리자",password,confirmation:password,code:sent.devCode},"");
  const {cookie}=await request("login",{email,password},"");
  assert.equal((await request("profile",{},cookie)).value.admin,true);
  assert.equal((await request("profile",{},userCookie)).value.admin,false);
  const {value:stats}=await request("admin.stats",{},cookie);
  assert.ok(stats.accounts>=3&&stats.totalAttempts>=1&&stats.days.length===14&&stats.openReports>=1);
  const {value:reports}=await request("admin.reports",{},cookie);
  const report=reports.find(r=>r.questionId==="Q001");
  assert.ok(report&&report.question&&report.owner===undefined,"reports hide the reporter's account id");
  const {value:done}=await request("admin.report",{id:report.id,status:"resolved",note:"정답 확인함"},cookie);
  assert.equal(done.status,"resolved");
  await request("admin.report",{id:report.id,status:"resolved"},userCookie,403);
}
(async()=>{
  await authChecks();
  await request("attempt",{},"",401);
  // Guests may grade only the fixed preview questions, and nothing is saved.
  const {value:preview}=await request("preview.grade",{questionId:"Q001",choice:1,confidence:"확실해요"},"");
  assert.equal(typeof preview.feedback.answer,"number");
  await request("preview.grade",{questionId:"Q002",choice:1,confidence:"확실해요"},"",401);
  const a=await account("사용자A"), b=await account("사용자B"), c=await account("사용자C");
  activeCookie=a.cookie;
  await request("login",{email:a.email,password:"invalid"},"",401);
  const source=questionById.get("Q001"), data={questionId:source.id,choice:source.answer%4+1,confidence:"헷갈려요",requestId:randomUUID()};
  const {value:graded}=await request("attempt",data);
  assert.equal(graded.attempt.correct,false);
  assert.equal(graded.feedback.answer,source.answer);
  await request("attempt",data);
  await request("attempt",{...data,choice:source.answer},a.cookie,409);
  // Bookmarks, review notes (answers only for attempted questions) and error reports.
  assert.deepEqual((await request("bookmark",{questionId:"Q002",on:true})).value,["Q002"]);
  await request("bookmark",{questionId:"Q999",on:true},a.cookie,400);
  assert.deepEqual((await request("profile")).value.bookmarks,["Q002"]);
  assert.deepEqual((await request("profile",{},b.cookie)).value.bookmarks,[]);
  const {value:notes}=await request("notes");
  assert.deepEqual(notes.map(n=>n.id),["Q001"],"bookmarked but unsolved Q002 must not leak its answer");
  assert.equal(notes[0].answer,source.answer);assert.equal(notes[0].correct,false);
  await request("bookmark",{questionId:"Q002",on:false});
  await request("report.new",{questionId:"Q001",reason:"정답 오류",body:"2번도 맞는 것 같아요"});
  await request("report.new",{questionId:"Q001",reason:"아무거나"},a.cookie,400);
  await request("report.new",{questionId:"Q001",reason:"기타"},"",401);
  await request("completed",{section:1,done:true});
  const other=(await request("profile",{},b.cookie)).value;
  assert.equal(other.attempts.length,0);
  assert.equal(other.completed.length,0);
  await request("ai.generate",{attemptId:data.requestId,kind:"explain"},b.cookie,404);
  if(!process.env.GEMINI_API_KEY||!process.env.STUDY_AI_MODEL)await request("ai.generate",{attemptId:data.requestId,kind:"explain"},a.cookie,503);
  // Difficulty is validated before the AI call: only questions take it, and only these three values.
  await request("ai.generate",{attemptId:data.requestId,kind:"question",difficulty:"extreme"},a.cookie,400);
  await request("ai.generate",{attemptId:data.requestId,kind:"explain",difficulty:"harder"},a.cookie,400);
  if(!process.env.GEMINI_API_KEY||!process.env.STUDY_AI_MODEL)for(const difficulty of ["easier","same","harder"])await request("ai.generate",{attemptId:data.requestId,kind:"question",difficulty},a.cookie,503);
  if(process.env.TEST_LIVE_GEMINI==="1") {
    const generated=async(kind)=>(await request("ai.generate",{attemptId:data.requestId,kind})).value;
    assert.ok((await generated("explain")).explanation);
    const quiz=await generated("question");
    const levels=await Promise.all(["easier","harder"].map(async difficulty=>(await request("ai.generate",{attemptId:data.requestId,kind:"question",difficulty})).value));
    assert.deepEqual(levels.map(q=>q.difficulty),["easier","harder"]);
    assert.ok(levels.every(q=>q.id!==quiz.id&&q.options.length===4&&q.answer===undefined));
    assert.equal((await request("ai.list",{attemptId:data.requestId})).value.filter(item=>item.kind==="question").length,3);
    assert.equal(quiz.options.length,4);
    assert.equal(quiz.answer,undefined);
    assert.equal(quiz.explanation,undefined);
    const grade={id:quiz.id,choice:1};
    const result=(await request("ai.grade",grade)).value;
    assert.ok(result.graded.explanation);
    assert.deepEqual((await request("ai.grade",grade)).value,result);
    await request("ai.grade",{...grade,choice:2},activeCookie,409);
    assert.deepEqual((await request("ai.list")).value.find(item=>item.id===quiz.id),result);
    console.log("PASS: live Gemini explanation, quiz generation at three difficulties, grading and history");
  }
  await request("logout");
  assert.equal((await request("profile")).value.user,null);
  activeCookie=(await request("login",{email:a.email,password:a.password},"")).cookie;
  assert.equal((await request("profile")).value.attempts.length,1);
  assert.deepEqual((await request("profile")).value.completed,[1]);

  for (const industrial of [true,false]) {
    const count=industrial?80:100;
    const full=(await request("exam.new",{industrial,count})).value;
    assert.equal(new Set(full.ids).size,count);
    // The registration guide is the independent reference for grading.
    const subjectByPart=[0,0,0,1,2,3,4];
    const totals=Array(count/20).fill(0);
    for (const [index,id] of full.ids.entries()) {
      const question=questionById.get(id);
      const subject=subjectByPart[question.partId-1];
      totals[subject]++;
      // Answer all first-subject questions across PART 1–3.
      if (subject===0) await request("exam.change",{id:full.id,type:"answer",index,choice:question.answer});
    }
    assert.deepEqual(totals,Array(count/20).fill(20));
    const scored=(await request("exam.change",{id:full.id,type:"submit"})).value;
    assert.equal(examVerdict(scored),"fail");
    assert.deepEqual(scored.subjects,totals.map((total,subject)=>({subject,total,correct:subject===0?20:0})));
  }
  const exam=(await request("exam.new",{industrial:true,count:5})).value;
  assert.equal(new Set(exam.ids).size,5);
  assert.equal(exam.results,undefined);
  await request("exam.change",{id:exam.id,type:"submit"},b.cookie,404);
  for(let i=0;i<4;i++){
    const answer=questionById.get(exam.ids[i]).answer;
    await request("exam.change",{id:exam.id,type:"answer",index:i,choice:i<3?answer:answer%4+1});
  }
  const submitted=(await request("exam.change",{id:exam.id,type:"submit"})).value;
  assert.equal(submitted.correct,3);
  assert.equal(examVerdict(submitted),"practice");
  assert.equal(submitted.results.length,5);
  assert.deepEqual((await request("exam.change",{id:exam.id,type:"submit"})).value,submitted);
  assert.equal((await request("exam.list",{},b.cookie)).value.length,0);

  const now=Date.now()+9*3600000;
  const date=offset=>new Date(now+offset*86400000).toISOString().slice(0,10);
  const config={industrial:false,goal:2,exam:date(14),minutes:60,days:[0,1,2,3,4,5,6],included:[],excluded:[],target:95};
  const plan=(await request("plan.save",{config})).value;
  const first=plan.days[0], task=first.tasks[0];
  assert.ok(plan.days.every(day=>day.minutes<=config.minutes&&day.date<config.exam));
  const key=(task.kind+": "+("count" in task?`${task.count}문항 모의고사`:task.kind==="concept"?task.title:`${task.id} · ${task.title}`)).slice(0,80);
  await request("plan.done",{date:first.date,task:key,done:true});
  const changed=(await request("plan.save",{config:{...config,excluded:[first.date]}})).value;
  assert.ok(changed.done[first.date].includes(key));
  assert.ok(!changed.days.some(day=>day.date===first.date));
  assert.equal((await request("plan.get",{},b.cookie)).value,null);

  await request("post.new",{title:"   ",body:"본문"},activeCookie,400);
  await request("post.new",{title:"가".repeat(101),body:"본문"},activeCookie,400);
  await request("post.comment",{id:"missing",body:"댓글"},activeCookie,404);
  const postRequest=randomUUID();
  const post=(await request("post.new",{title:"질문",body:"본문",requestId:postRequest})).value;
  assert.equal((await request("post.new",{title:"질문",body:"본문",requestId:postRequest})).value.id,post.id);
  await request("post.new",{title:"변조",body:"본문",requestId:postRequest},activeCookie,409);
  assert.ok((await request("posts",{},"")).value.some(entry=>entry.id===post.id));
  await request("post.delete",{id:post.id},b.cookie,403);
  await request("post.comment",{id:post.id,body:"댓글"},"",401);
  await request("post.comment",{id:post.id,body:"   "},b.cookie,400);
  await request("post.comment",{id:post.id,body:"가".repeat(1001)},b.cookie,400);
  const commentRequest=randomUUID();
  await request("post.comment",{id:post.id,body:"댓글",requestId:commentRequest},b.cookie);
  const retried=(await request("post.comment",{id:post.id,body:"댓글",requestId:commentRequest},b.cookie)).value;
  assert.equal(retried.comments.filter(comment=>comment.body==="댓글").length,1);
  await request("post.comment",{id:post.id,body:"변조 댓글",requestId:commentRequest},b.cookie,409);
  const edited=(await request("post.edit",{id:post.id,updated:post.updated,title:"수정",body:"내용"})).value;
  assert.equal(edited.comments[0].author,"사용자B");
  const competing=await Promise.all([
    request("post.edit",{id:post.id,updated:edited.updated,title:"동시 수정 A",body:"내용"},activeCookie,[200,409]),
    request("post.edit",{id:post.id,updated:edited.updated,title:"동시 수정 B",body:"내용"},activeCookie,[200,409]),
  ]);
  assert.deepEqual(competing.map(result=>result.status).sort(),[200,409]);
  await request("post.delete",{id:post.id});
  await request("post.get",{id:post.id},"",404);
  await request("post.comment",{id:post.id,body:"삭제 후 댓글"},b.cookie,404);

  const creation={requestId:randomUUID()};
  const room=(await request("duel.new",creation)).value, code=room.code;
  assert.equal((await request("duel.new",creation)).value.code,code);
  await request("duel.start",{code,index:0},activeCookie,409);
  await request("duel.state",{code},c.cookie,403);
  await request("duel.join",{code},b.cookie);
  await request("duel.join",{code},c.cookie,409);
  await request("duel.start",{code,index:0},b.cookie,403);
  const seen=new Set();
  for(let index=0;index<5;index++){
    let round=(await request("duel.start",{code,index})).value;
    assert.equal(round.questionId,undefined);
    await new Promise(done=>setTimeout(done,2100));
    round=(await request("duel.state",{code},b.cookie)).value;
    seen.add(round.questionId);
    assert.equal(round.results.length,index);
    const answer=questionById.get(round.questionId).answer;
    const player=index%2?b.cookie:activeCookie;
    const opponent=index%2?activeCookie:b.cookie;
    const wrong={code,index,choice:answer%4+1};
    assert.equal((await request("duel.answer",wrong,opponent)).value.phase,"playing");
    await request("duel.answer",{code,index,choice:answer},opponent);
    const submit={code,index,choice:answer};
    const [graded,retry]=await Promise.all([request("duel.answer",submit,player),request("duel.answer",submit,player)]);
    assert.deepEqual(graded.value.scores,retry.value.scores);
    assert.equal(graded.value.results.length,index+1);
    assert.equal(graded.value.results[index].feedback.answer,answer);
    assert.equal(graded.value.phase,index===4?"finished":"review");
  }
  assert.equal(seen.size,5);
  const final=(await request("duel.state",{code})).value;
  assert.equal(final.scores[final.host.id],3);
  assert.equal(final.scores[final.guest.id],2);
  assert.ok((await request("duel.list",{},b.cookie)).value.includes(code));

  const timeoutRoom=(await request("duel.new",{requestId:randomUUID()})).value.code;
  await request("duel.join",{code:timeoutRoom},b.cookie);
  const timed=(await request("duel.start",{code:timeoutRoom,index:0})).value;
  await new Promise(done=>setTimeout(done,Math.max(0,timed.ends-Date.now())+100));
  const expired=(await request("duel.answer",{code:timeoutRoom,index:0,choice:1})).value;
  assert.equal(expired.phase,"review");
  assert.equal(expired.results[0].winner,null);
  assert.deepEqual(expired.results[0].choices,{});
  assert.equal((await request("duel.start",{code:timeoutRoom,index:1})).value.index,1);

  const groupName="그룹 "+runId;
  await request("group.new",{name:groupName});
  const group=(await request("group.list")).value.find(value=>value.name===groupName);
  await request("group.chat",{id:group.id,body:"메시지"},activeCookie);
  assert.equal((await request("group.list",{},b.cookie)).value.find(value=>value.id===group.id).messages,undefined);
  await request("group.chat",{id:group.id,body:"메시지"},b.cookie,403);
  await request("group.join",{id:group.id},b.cookie);
  assert.equal((await request("group.list",{},b.cookie)).value.find(value=>value.id===group.id).messages.length,1);
  await adminChecks((await account("일반사용자")).cookie);
  console.log("PASS: admin access control, admin stats and report handling, guest preview, email codes, password reset, accounts, bookmarks, review notes, reports, server grading, isolation, mock results, plan history, board, five-round live quiz, and group access");
})().catch(error=>{console.error(error);process.exitCode=1;});
