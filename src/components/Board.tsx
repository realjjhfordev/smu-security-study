"use client";
import {useEffect,useState,type FormEvent} from "react";
import {studyRequest,type Account} from "@/lib/study-client";
import type {Group,Post} from "@/lib/study-types";

export default function Board({user,onLogin}:{user:Account|null;onLogin:()=>void}) {
  const [posts,setPosts]=useState<Post[]>([]),[groups,setGroups]=useState<Group[]>([]);
  const [postId,setPostId]=useState(""),[detail,setDetail]=useState<Post|null>(null),[loading,setLoading]=useState(true);
  const [offset,setOffset]=useState(0),[editor,edit]=useState<string|null>(null);
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  useEffect(()=>{
    function restore(){setPostId(new URLSearchParams(window.location.search).get("post")??"");}
    restore();
    window.addEventListener("popstate",restore);
    return ()=>window.removeEventListener("popstate",restore);
  },[]);
  useEffect(()=>{
    let active=true;
    setLoading(true);setError("");setDetail(null);
    const query=postId
      ? studyRequest<Post>("post.get",{id:postId}).then(value=>{if(active)setDetail(value);})
      : studyRequest<Post[]>("posts",{offset}).then(value=>{if(active)setPosts(value);});
    query.catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[postId,offset]);
  useEffect(()=>{
    if(!user)return;
    let active=true;
    function refresh(){
      studyRequest<Group[]>("group.list").then(value=>{if(active)setGroups(value);}).catch(e=>{if(active)setError(e.message);});
    }
    refresh();
    const timer=window.setInterval(()=>{if(!document.hidden)refresh();},5000);
    return ()=>{active=false;window.clearInterval(timer);};
  },[user]);
  function select(id:string){
    const url=new URL(window.location.href);
    if(id)url.searchParams.set("post",id);else url.searchParams.delete("post");
    window.history.pushState(null,"",url);
    setPostId(id);
    edit(null);
  }
  async function run(action:string,data:Record<string,unknown>,form?:HTMLFormElement){
    if(busy)return;
    setError("");setBusy(true);
    try{
      const updated=await studyRequest<Post>(action,data);
      if(action.startsWith("group."))setGroups(await studyRequest("group.list"));
      else if(action==="post.new")select(updated.id);
      else if(action==="post.delete")select("");
      else setDetail(updated);
      form?.reset();
      edit(null);
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  function submit(event:FormEvent<HTMLFormElement>,action:string,extra:Record<string,unknown>={}){
    event.preventDefault();
    const form=event.currentTarget;
    void run(action,{...Object.fromEntries(new FormData(form)),...extra},form);
  }
  return <div className="planner">
    <header className="workspace-heading"><h1>정보공유 게시판</h1></header>
    {error&&<p role="alert">{error}</p>}
    {user?<form className="panel auth-form" onSubmit={event=>submit(event,"post.new")}>
      <h2>게시글 쓰기</h2><label>제목<input name="title" required maxLength={100}/></label><label>내용<textarea name="body" required maxLength={3000}/></label><button disabled={busy}>등록</button>
    </form>:<button onClick={onLogin}>로그인하고 글 쓰기</button>}
    {loading&&<div role="status" aria-label="게시글을 불러오는 중">{[0,1,2].map(i=><article className="panel skeleton-block" key={i}><span className="skeleton"/><span className="skeleton"/><span className="skeleton short"/></article>)}</div>}
    {postId&&<button onClick={()=>select("")}>목록으로</button>}
    {!postId&&!error&&!loading&&!posts.length&&<p>이 페이지에 게시글이 없어요.</p>}
    {!postId&&!loading&&posts.map(post=><article className="panel" key={post.id}>
      <button onClick={()=>select(post.id)}>{post.title} · {post.author} · 댓글 {post.comments.length}</button>
    </article>)}
    {detail&&!loading&&[detail].map(post=><article className="panel" key={post.id}>
      <h2>{post.title} · {post.author}</h2><p className="preserve-lines">{post.body}</p>
        <p><small>작성 {new Date(post.date).toLocaleString("ko-KR")}</small></p>
        {post.owner===user?.id&&(editor===post.id?<form className="auth-form" onSubmit={event=>submit(event,"post.edit",{id:post.id,updated:post.updated})}>
          <label>제목<input name="title" defaultValue={post.title} required maxLength={100}/></label>
          <label>내용<textarea name="body" defaultValue={post.body} required maxLength={3000}/></label><button disabled={busy}>저장</button><button type="button" onClick={()=>edit(null)}>취소</button>
        </form>:<div className="actions"><button onClick={()=>edit(post.id)}>수정</button><button disabled={busy} onClick={()=>{if(window.confirm("이 글과 댓글을 삭제할까요?"))void run("post.delete",{id:post.id});}}>삭제</button></div>)}
        <h3>댓글 {post.comments.length}</h3>
        {post.comments.map(comment=><p className="comment preserve-lines" key={comment.id}>{comment.author} · {comment.body}</p>)}
        {user&&<form className="actions" onSubmit={event=>submit(event,"post.comment",{id:post.id})}>
          <input name="body" aria-label="댓글 내용" required maxLength={1000}/><button disabled={busy}>댓글 등록</button>
        </form>}
    </article>)}
    {!postId&&<div className="actions"><button disabled={!offset||busy} onClick={()=>setOffset(offset-20)}>이전 글</button><button disabled={posts.length<20||busy} onClick={()=>setOffset(offset+20)}>다음 글</button></div>}
    {user&&<section className="panel"><h2>스터디그룹</h2>
      <form className="actions" onSubmit={event=>submit(event,"group.new")}><input name="name" aria-label="그룹 이름" required minLength={2} maxLength={60}/><button disabled={busy}>그룹 만들기</button></form>
      {groups.map(group=><details key={group.id}><summary>{group.name} · {group.members}명</summary>
        {group.joined?<><button disabled={busy} onClick={()=>studyRequest<Group[]>("group.list").then(setGroups).catch(e=>setError(e.message))}>채팅 새로고침</button>
        {group.messages?.map(message=><p key={message.id} className="preserve-lines">{message.author} · {message.body}</p>)}
        <form className="actions" onSubmit={event=>submit(event,"group.chat",{id:group.id})}>
          <input name="body" aria-label="메시지" required maxLength={1000}/><button disabled={busy}>보내기</button>
        </form></>:<button disabled={busy} onClick={()=>void run("group.join",{id:group.id})}>그룹 가입</button>}
      </details>)}
    </section>}
  </div>;
}
