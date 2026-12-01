// Shared by the signup form (live meter) and the server (minimum rule).
const common = new Set(["password","password1","12345678","123456789","1234567890","qwerty123","qwertyui","11111111","00000000","iloveyou","abcd1234","asdf1234","admin123","letmein1","sangmyung","smu12345"]);

export type Strength = {score:0|1|2|3|4; label:string; hint:string};

export function passwordStrength(password:string, email = ""):Strength {
  if (!password) return {score:0,label:"",hint:""};
  const lower = password.toLowerCase();
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  if (password.length < 8) return {score:0,label:"너무 짧아요",hint:"8자 이상 입력해 주세요."};
  if (common.has(lower) || (local.length >= 4 && lower.includes(local)) || /^(.)\1+$/.test(password))
    return {score:1,label:"약함",hint:"흔한 비밀번호나 이메일과 비슷한 비밀번호는 피해 주세요."};
  const kinds = [/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z0-9]/].filter(r=>r.test(password)).length;
  let points = kinds + (password.length >= 12 ? 1 : 0) + (password.length >= 16 ? 1 : 0);
  if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/i.test(password)) points--;
  if (points <= 2) return {score:1,label:"약함",hint:"영문 대소문자, 숫자, 기호를 섞어 보세요."};
  if (points === 3) return {score:2,label:"보통",hint:"12자 이상이면 더 안전해요."};
  if (points === 4) return {score:3,label:"강함",hint:"좋아요!"};
  return {score:4,label:"매우 강함",hint:"아주 좋아요!"};
}

/** Server-side minimum: at least 8 characters and not one of the obviously weak cases. */
export function acceptablePassword(password:string, email:string) {
  return passwordStrength(password,email).score >= 2;
}
