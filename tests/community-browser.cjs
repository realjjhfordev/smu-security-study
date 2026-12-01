// Run against a disposable local DB with MAIL_DEV_ECHO=1 and ADMIN_EMAILS=admin@example.test.
const assert = require("node:assert/strict");
const {randomUUID} = require("node:crypto");
const {chromium} = require("playwright");
const base = new URL(process.env.BASE_URL || "http://127.0.0.1:3211");
assert.ok(["127.0.0.1","localhost","[::1]"].includes(base.hostname),"Use a local test server for fixtures");
const run = randomUUID().slice(0,8);
const title = "회차 안내 "+run;
const groupName = "공동 학습 "+run;

async function api(page,action,data={}) {
  const response=await page.request.post(base.origin+"/api/study",{data:{action,data}});
  assert.equal(response.status(),200,action);
  return response.json();
}

async function signIn(page,email,password) {
  // Both participants intentionally share a nickname.
  const code=await page.request.post(base.origin+"/api/study",{data:{action:"auth.code",data:{email,purpose:"signup"}}});
  if(code.ok()){
    const {devCode}=await code.json();
    assert.match(devCode,/^\d{6}$/,"Enable development mail on the test server");
    await api(page,"signup",{email,password,confirmation:password,code:devCode,nickname:"관리자"});
  }else{
    assert.equal(code.status(),409);
  }
  await api(page,"login",{email,password});
}
const button=(root,name)=>root.getByRole("button",{name,exact:typeof name==="string"});
async function visit(page,view) {
  await page.goto(base.origin+"/?"+new URLSearchParams({view}));
  await page.locator(".demo-banner").getByText(/계정에 기록 저장/).waitFor();
}

async function boardAndChat(owner,peer) {
  await visit(owner,"게시판");
  await button(owner,/글쓰기/).click();
  const form=owner.locator(".board-editor");
  await form.getByLabel("제목").fill(title);
  await form.getByLabel("내용").fill("복습 내용을 공유합니다.");
  await button(form,"등록").click();
  await owner.getByRole("heading",{name:title,exact:true}).waitFor();
  const postUrl=owner.url();
  await peer.goto(postUrl);
  await peer.getByLabel("댓글 내용").fill("함께 확인했어요.");
  await button(peer.locator(".comment-form"),"등록").click();
  await peer.locator(".comment-item").getByText("함께 확인했어요.").waitFor();
  await owner.reload();
  await button(owner,"수정").click();
  await owner.locator(".board-editor").getByLabel("내용").fill("수정한 복습 내용");
  await button(owner,"저장").click();
  await owner.getByText("수정한 복습 내용",{exact:true}).waitFor();
  await owner.locator(".comment-item").getByText("함께 확인했어요.").waitFor();

  const newer=[];
  try{
    for(let n=0;n<20;n++)newer.push((await api(owner,"post.new",{title:run+" 새 공지 "+n,body:"페이지 경계 검사"})).id);
    await button(owner,/목록으로/).click();
    await button(owner,/이전 글 →/).click();
    await owner.locator(".post-card-title").getByText(title,{exact:true}).waitFor();
    await button(owner,/최신 글/).click();
    await owner.getByLabel("게시글 검색").fill(title);
    const found=owner.locator(".post-card").filter({hasText:title});
    await found.waitFor();assert.equal(await owner.locator(".post-card").count(),1);
    await found.click();
    owner.once("dialog",dialog=>dialog.accept());
    await button(owner,"삭제").click();
    await owner.getByRole("heading",{name:"검색 결과가 없어요"}).waitFor();
  }finally{
    for(const id of newer) await api(owner,"post.delete",{id});
  }

  await owner.getByLabel("새 그룹 이름").fill(groupName);
  await button(owner,"그룹 만들기").click();
  const mine=owner.locator(".group-card").filter({hasText:groupName});
  const theirs=peer.locator(".group-card").filter({hasText:groupName});
  await visit(peer,"게시판");await button(theirs,"참여하기").click();
  await theirs.getByLabel("메시지").fill("다른 계정에서 보낸 메시지");
  await button(theirs,"보내기").click();
  await theirs.locator(".chat-msg.mine").getByText("다른 계정에서 보낸 메시지").waitFor();
  await mine.locator(".chat-msg:not(.mine)").getByText("다른 계정에서 보낸 메시지").waitFor();
}

async function submitChallenge(page) {
  const cards=page.locator(".challenge-question");
  for(let i=0;i<5;i++){
    await cards.nth(i).getByRole("radio").first().click();
    await button(cards.nth(i),"확실해요").click();
  }
  page.once("dialog",dialog=>dialog.accept());
  await button(page,"답안 최종 제출").click();
}

async function challenge(owner,peer) {
  await visit(owner,"도전장");
  await button(owner,/새 도전장 만들기/).click();
  await submitChallenge(owner);
  const link=await owner.getByLabel("초대 링크",{exact:true}).inputValue();
  await peer.goto(link);
  await button(peer,"도전 수락하기").click();
  await submitChallenge(peer);
  await peer.locator(".versus-result").waitFor();
  assert.equal(await peer.locator(".challenge-question .note-explanation").count(),5);
  await owner.reload();await owner.locator(".versus-result").waitFor();
  assert.equal(await owner.locator(".versus-result").innerText(),await peer.locator(".versus-result").innerText());
}

async function reportAndResolve(owner,admin) {
  await visit(owner,"문제풀이");await button(owner,/문제 오류 신고/).click();
  const reportText="오타 검토 "+run;
  await owner.getByLabel("어떤 문제가 있나요?").selectOption("오타·표현");
  await owner.getByLabel(/자세한 내용/).fill(reportText);
  await button(owner,"신고 보내기").click();await owner.getByText(/운영진이 확인할게요/).waitFor();

  await visit(admin,"관리자");const row=admin.locator(".admin-report").filter({hasText:reportText});
  admin.once("dialog",d=>d.dismiss());
  await button(row,"처리 완료").click();
  await button(admin,"새로고침").click();
  await row.waitFor();
  admin.once("dialog",d=>d.accept("확인했어요"));
  await button(row,"처리 완료").click();await row.waitFor({state:"hidden"});
  await button(admin.getByRole("group",{name:"신고 상태 필터"}),/처리 완료/).click();
  await row.getByText(/확인했어요/).waitFor();await button(row,"다시 열기").click();
  await row.waitFor({state:"hidden"});await button(admin,/처리 대기 \d/).click();
  await button(row,"문제 보기").click();await admin.locator(".question-meta .pill").getByText("Q001",{exact:true}).waitFor();
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
  try{
    const owner=await browser.newPage(),peer=await browser.newPage();
    await signIn(owner,"community-"+run+"@example.test","Community-test-713!");
    await signIn(peer,"admin@example.test","Operator-key-2026!");
    await boardAndChat(owner,peer);console.log("PASS: public board, search across pages, edit/delete, comments and two-account chat");
    await challenge(owner,peer);console.log("PASS: challenge author, invitation, acceptance, both submissions and results");
    await reportAndResolve(owner,peer);console.log("PASS: report submission, admin cancellation, resolution, reopen and navigation");
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
