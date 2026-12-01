// In-memory stand-in for /api/study so React DOM tests run without a server or database.
const {feedback}=require('../.test-build/lib/server/catalog');

function installFakeApi(window,{user={id:'test-user',nickname:'테스트'}}={}){
  const state={user,completed:[],attempts:new Map(),calls:[]};
  const handlers={
    profile:()=>({user:state.user,completed:[...state.completed],attempts:[...state.attempts.values()]}),
    completed:({section,done})=>{const set=new Set(state.completed);done?set.add(section):set.delete(section);state.completed=[...set];return [...state.completed];},
    attempt:({questionId,choice,confidence,requestId})=>{
      const saved=state.attempts.get(requestId);
      if(saved)return {attempt:saved,feedback:feedback(saved.questionId)};
      const details=feedback(questionId);
      const attempt={id:requestId,questionId,choice,confidence,correct:choice===details.answer,date:new Date().toISOString()};
      state.attempts.set(requestId,attempt);
      return {attempt,feedback:details};
    },
    logout:()=>{state.user=null;return {};},
  };
  const fetch=async(url,init={})=>{
    const {action,data}=JSON.parse(init.body||'{}');
    state.calls.push(action);
    const handler=handlers[action];
    const body=handler?handler(data||{}):(action.endsWith('.list')||action==='posts'?[]:null);
    return {ok:true,status:200,json:async()=>body};
  };
  window.fetch=fetch;global.fetch=fetch;
  return state;
}
module.exports={installFakeApi};
