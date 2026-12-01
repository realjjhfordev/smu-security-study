import nodemailer, {type Transporter} from "nodemailer";

// Sends transactional mail. Order of preference:
//   1. SMTP (free: Gmail + app password) when SMTP_USER and SMTP_PASS are set
//   2. Resend when RESEND_API_KEY is set (free sender only reaches the Resend account owner)
//   3. Local development: print the message to the server console
let transport:Transporter|undefined;
export async function sendMail(to:string, subject:string, text:string, html:string) {
  const smtpUser = process.env.SMTP_USER?.trim(), smtpPass = process.env.SMTP_PASS?.replace(/\s+/g,"");
  if (smtpUser && smtpPass) {
    transport ??= nodemailer.createTransport({
      host:process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
      port:Number(process.env.SMTP_PORT || 465),
      secure:Number(process.env.SMTP_PORT || 465)===465,
      auth:{user:smtpUser, pass:smtpPass},
      connectionTimeout:10000, greetingTimeout:10000, socketTimeout:15000,
    });
    await transport.sendMail({from:{name:"상명 보안 스터디",address:smtpUser}, to, subject, text, html});
    return;
  }
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    if (process.env.VERCEL) throw new Error("Set SMTP_USER/SMTP_PASS (or RESEND_API_KEY) to send mail");
    console.info(`[mail:dev] to=${to} subject=${subject}\n${text}`);
    return;
  }
  const from = process.env.MAIL_FROM?.trim() || "onboarding@resend.dev";
  const response = await fetch("https://api.resend.com/emails", {
    method:"POST",
    headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
    body:JSON.stringify({from:`상명 보안 스터디 <${from}>`,to:[to],subject,text,html}),
    signal:AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}: ${(await response.text()).slice(0,300)}`);
}

export function codeMail(code:string, purpose:"signup"|"reset") {
  const title = purpose==="signup" ? "회원가입 인증번호" : "비밀번호 재설정 인증번호";
  const text = `${title}: ${code}\n\n10분 안에 입력해 주세요. 직접 요청하지 않았다면 이 메일을 무시해 주세요.`;
  const html = `<div style="font-family:sans-serif;max-width:420px;margin:auto;padding:24px;border:1px solid #e2e6f0;border-radius:12px">
<p style="color:#0e207f;font-weight:700;margin:0 0 12px">상명 정보보안기사 학습 플랫폼</p>
<h2 style="margin:0 0 16px;font-size:18px">${title}</h2>
<p style="font-size:32px;letter-spacing:8px;font-weight:700;color:#0e207f;margin:0 0 16px">${code}</p>
<p style="color:#667085;font-size:13px;margin:0">10분 안에 입력해 주세요. 직접 요청하지 않았다면 이 메일을 무시해 주세요.</p></div>`;
  return {subject:`[상명 보안 스터디] ${title} ${code}`, text, html};
}
