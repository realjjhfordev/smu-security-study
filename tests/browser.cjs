// Requires Playwright and a running app with a database (BASE_URL, default http://127.0.0.1:3211).
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.BASE_URL || 'http://127.0.0.1:3211';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const email=`browser-${Date.now()}@example.test`;
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 async function verifiedForm(path,password) {
   await page.goto(base+path);
   if(path==='/signup')await page.locator('#nickname').fill('브라우저');
   await page.locator('#email').fill(email);
   const delivered=page.waitForResponse(res=>res.url()===base+'/api/study' && res.request().postDataJSON()?.action==='auth.code');
   await page.getByRole('button',{name:'인증번호 받기'}).click();
   const {devCode}=await (await delivered).json();
   assert.match(devCode,/^\d{6}$/,'local test server requires MAIL_DEV_ECHO=1');
   await page.locator('#code').fill(devCode);
   await page.locator('#password').fill(password);
   await page.locator('#confirmation').fill(password);
   await page.locator('button[type=submit]').click();
   await page.getByRole('heading',{name:path==='/signup'?'회원가입 완료':'비밀번호를 바꿨어요'}).waitFor();
 }
 await verifiedForm('/signup','Passphrase-test-123!');
 const password='Updated-passphrase-84!';
 await verifiedForm('/reset',password);
 await page.getByRole('link',{name:'로그인 화면으로 →'}).click();
 await page.locator('#email').fill(email);
 await page.locator('#password').fill(password);
 await page.locator('button[type=submit]').click();
 await page.locator('.demo-banner').getByText(/계정에 기록 저장/).waitFor();
 const visit=async(path)=>{await page.goto(base+path);await page.locator('.demo-banner').getByText(/공개 학습|계정에 기록 저장/).waitFor();};
 const heading=()=>page.locator('.lesson-source-header h2');
 const expectSection=async(n)=>{await page.waitForFunction(n=>document.querySelector('.lesson-source-header h2')?.textContent.startsWith(`SECTION ${String(n).padStart(2,'0')}.`),n,{timeout:8000});};
 await visit('/learn?section=37');await expectSection(37);
 assert.equal(await page.locator('.lesson-prose h3').first().textContent(),'1. 디지털 포렌식과 침해사고 대응');
 assert.ok(!(await page.locator('.lesson-prose').textContent()).includes('SET'));
 await page.getByRole('navigation',{name:'본문 목차'}).getByRole('link').nth(1).click();
 assert.ok(page.url().includes('#section-37-heading-6'));
 await page.reload();await expectSection(37);
 await page.getByRole('button',{name:'다음 단원 →',exact:true}).click();await expectSection(38);
 assert.equal(new URL(page.url()).searchParams.get('section'),'38');
 await page.goBack();await expectSection(37);
 await page.goForward();await expectSection(38);
 const search=page.getByRole('textbox',{name:'단원 검색'});
 await search.fill('tcp');const lower=await page.locator('.section-list section button').allTextContents();
 await search.fill(' TCP ');assert.deepEqual(await page.locator('.section-list section button').allTextContents(),lower);
 assert.ok(lower.some(s=>s.includes('TCP/IP')));
 await search.fill('DORA');assert.equal(await page.locator('.section-list section button').count(),1);
 await page.locator('.section-list section button').click();await expectSection(34);
 await page.getByRole('combobox',{name:'PART'}).selectOption('6');
 await page.reload();await expectSection(34);
 assert.equal(await search.inputValue(),'DORA');assert.equal(await page.getByRole('combobox',{name:'PART'}).inputValue(),'6');
 await search.fill('q519');await page.locator('.section-list section button').click();await expectSection(37);
 await search.fill('없는단원xyz');assert.equal(await page.locator('.section-list section button').count(),0);
 await page.getByRole('button',{name:'검색 조건 초기화'}).click();assert.equal(await page.locator('.section-list section button').count(),42);
 await search.fill('36');await page.locator('.section-list section button').click();await expectSection(36);
 assert.equal(await page.locator('.lesson-prose h3').count(),3);
 await page.getByRole('button',{name:'학습 완료 표시',exact:true}).click();await page.reload();await expectSection(36);
 assert.equal(await page.getByRole('button',{name:'학습 완료 취소'}).getAttribute('aria-pressed'),'true');
 await page.getByRole('navigation',{name:'주 메뉴'}).getByRole('button',{name:'대시보드',exact:true}).click();
 await page.reload();await page.getByRole('heading',{name:/님, 오늘도 한 걸음씩\./}).waitFor();
 await visit('/learn?section=999&part=999');await expectSection(1);
 assert.equal(await page.getByRole('button',{name:'← 이전 단원'}).isDisabled(),true);
 await visit('/learn?section=42');await expectSection(42);assert.equal(await page.getByRole('button',{name:'다음 단원 →'}).isDisabled(),true);
 await page.setViewportSize({width:390,height:844});
 await visit('/learn?section=34');await expectSection(34);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'mobile overflow');
 const table=page.locator('.lesson-table-scroll').first();
 assert.equal(await table.evaluate(e=>e.scrollWidth>e.clientWidth),true,'table scroll');
 await page.setViewportSize({width:1440,height:1000});await visit('/learn?section=37');await expectSection(37);
 const menu=page.getByRole('navigation',{name:'주 메뉴'});
 await menu.getByRole('button',{name:'모의고사',exact:true}).click();
 await page.getByRole('textbox',{name:'문항 수'}).fill('1');
 await page.getByRole('button',{name:/모의고사 시작/}).click();
 await page.locator('.mock input[type=radio]').first().click();
 await page.locator('.mock input[type=radio]:checked').waitFor();
 await page.getByRole('button',{name:'전체 답안 제출'}).click();
 await page.getByRole('button',{name:'제출 확정'}).click();
 await page.getByText('연습 결과',{exact:true}).waitFor();
 await page.reload();
 await page.getByText('연습 결과',{exact:true}).waitFor();
 await page.getByRole('button',{name:/회차 목록/}).click();
 await page.getByRole('button',{name:'실전 100'}).click();
 await page.getByRole('button',{name:/모의고사 시작/}).click();
 await page.getByRole('button',{name:'전체 답안 제출'}).click();
 await page.getByRole('button',{name:'제출 확정'}).click();
 await page.getByText('합격 기준 미달',{exact:true}).waitFor();
 const subjects=['정보보안 일반','시스템 보안','네트워크 보안','애플리케이션 보안','정보보안관리 및 법규'];
 assert.deepEqual(await page.locator('.subject-bars li > span:first-child').allTextContents(),subjects);
 assert.deepEqual(await page.locator('.subject-bars li > small').allTextContents(),subjects.map(()=>'0/20'));
 await menu.getByRole('button',{name:'시험 일정',exact:true}).click();
 const examDate=new Date(Date.now()+14*86400000).toISOString().slice(0,10);
 await page.getByLabel('나의 필기시험일').fill(examDate);
 const ranking=page.locator('details').filter({has:page.getByText('과목별 추천 우선순위',{exact:true})});
 await ranking.locator('summary').click();
 for (const subject of subjects) {
   await ranking.getByRole('listitem').filter({hasText:subject+' · 최근 모의고사 0점'}).waitFor();
 }
 await page.getByLabel(subjects[0],{exact:true}).fill('75');
 await ranking.getByRole('listitem').filter({hasText:subjects[0]+' · 직접 입력 75점'}).waitFor();
 await page.getByRole('button',{name:'학습 계획 저장'}).click();
 await page.getByText('계정에 학습 계획을 저장했어요.').waitFor();
 await page.reload();
 await page.getByRole('button',{name:'남은 일정 다시 추천'}).waitFor();
 assert.equal(await page.getByLabel('나의 필기시험일').inputValue(),examDate);
 for(const name of ['문제풀이','복습·분석','AI 학습','퀴즈 대결','게시판']) {
   await menu.getByRole('button',{name,exact:true}).click();
   await page.locator('.workspace-body h1').first().waitFor();
 }
 // Use the disposable server's SQLite path to exercise expiry boundaries without waiting eight hours.
 if(process.env.STUDY_DB_PATH){
   assert.ok(['127.0.0.1','localhost','[::1]'].includes(new URL(base).hostname));
   const {DatabaseSync}=require('node:sqlite');
   const {createHash}=require('node:crypto');
   const db=new DatabaseSync(process.env.STUDY_DB_PATH,{enableForeignKeyConstraints:true});
   const api=(action,data={})=>page.request.post(base+'/api/study',{data:{action,data}});
   try{
     for(const reason of ['idle','absolute','legacy']){
       assert.equal((await api('login',{email,password})).status(),200);
       await visit('/?view=모의고사');
       await page.getByRole('heading',{name:'새 모의고사'}).waitFor();
       const cookie=(await page.context().cookies()).find(c=>c.name==='smu_session');
       assert.equal(cookie.expires,-1);
       const hash=createHash('sha256').update(cookie.value).digest('hex');
       const idleUntil=()=>Number(db.prepare('SELECT expires FROM sessions WHERE hash=?').get(hash).expires);
       const soon=Date.now()+60000;
       assert.ok(Math.abs(idleUntil()-Date.now()-1800000)<10000);
       const absoluteEnd=Number(db.prepare('SELECT absolute_end FROM session_deadlines WHERE hash=?').get(hash).absolute_end);
       assert.ok(Math.abs(absoluteEnd-Date.now()-28800000)<10000);
       db.prepare('UPDATE sessions SET expires=? WHERE hash=?').run(soon,hash);
       await api('session.check');await api('exam.list');assert.equal(idleUntil(),soon);
       assert.ok((await (await api('session.activity')).json()).user);assert.ok(idleUntil()>soon);
       if(reason==='idle')db.prepare('UPDATE sessions SET expires=0 WHERE hash=?').run(hash);
       if(reason==='absolute')db.prepare('UPDATE session_deadlines SET absolute_end=0 WHERE hash=?').run(hash);
       if(reason==='legacy')db.prepare('DELETE FROM session_deadlines WHERE hash=?').run(hash);
       assert.equal((await (await api('session.activity')).json()).user,null);
       assert.equal((await api('exam.list')).status(),401);
       await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
       await page.getByRole('heading',{name:'로그인 후 이용할 수 있어요'}).waitFor();
     }
   }finally{db.close();}
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: signup, password reset, login, practice/full mock results, saved plan, URL refresh/back/forward, headings, TOC, search, filters, empty state, completion persistence, tabs, invalid IDs, boundaries, mobile overflow, runtime errors');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
