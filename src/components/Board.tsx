"use client";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {studyRequest,type Account} from "@/lib/study-client";
import type {Group,Post,PostPage} from "@/lib/study-types";
import {avatarHue,timeAgo} from "@/lib/time";

export function Avatar({name,size=32}:{name:string;size?:number}) {
  const hue=avatarHue(name);
  return <span className="avatar" aria-hidden="true" style={{width:size,height:size,fontSize:size*.42,background:`hsl(${hue} 70% 92%)`,color:`hsl(${hue} 45% 32%)`}}>{name.slice(0,1)}</span>;
}

export default function Board({user,onLogin}:{user:Account|null;onLogin:()=>void}) {
  const [page,setPage]=useState<PostPage>({items:[],total:0,offset:0}),[groups,setGroups]=useState<Group[]>([]);
  const [postId,setPostId]=useState(""),[detail,setDetail]=useState<Post|null>(null),[loading,setLoading]=useState(true);
  const [offset,setOffset]=useState(0),[editor,edit]=useState<string|null>(null),[writing,setWriting]=useState(false);
  const [query,setQuery]=useState(""),[openGroup,setOpenGroup]=useState("");
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  const groupVersion=useRef(0);
  const chatEnd=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    function restore(){setPostId(new URLSearchParams(window.location.search).get("post")??"");}
    restore();
    window.addEventListener("popstate",restore);
    return ()=>window.removeEventListener("popstate",restore);
  },[]);
  useEffect(()=>{
    let active=true;
    setLoading(true);setError("");setDetail(null);
    const timer=setTimeout(async()=>{
      try {
        if(postId){
          const post=await studyRequest<Post>("post.get",{id:postId});
          if(active)setDetail(post);
        }else{
          const next=await studyRequest<PostPage>("posts.page",{offset,search:query});
          if(active)setPage(next);
        }
      } catch(e){if(active)setError((e as Error).message);}
      finally{if(active)setLoading(false);}
    },!postId&&query?180:0);
    return ()=>{active=false;clearTimeout(timer);};
  },[postId,offset,query]);
  useEffect(()=>{
    if(!user)return;
    let active=true;
    function refresh(){
      const version=++groupVersion.current;
      studyRequest<Group[]>("group.list").then(value=>{if(active&&groupVersion.current===version)setGroups(value);}).catch(e=>{if(active)setError(e.message);});
    }
    refresh();
    const timer=window.setInterval(()=>{if(!document.hidden)refresh();},5000);
    return ()=>{active=false;window.clearInterval(timer);};
  },[user]);
  const openMessages=groups.find(g=>g.id===openGroup)?.messages?.length;
  useEffect(()=>{chatEnd.current?.scrollIntoView({block:"nearest"});},[openGroup,openMessages]);
  function select(id:string){
    const url=new URL(window.location.href);
    if(id)url.searchParams.set("post",id);else url.searchParams.delete("post");
    window.history.pushState(null,"",url);
    setPostId(id);
    edit(null);
    window.scrollTo({top:0,behavior:"smooth"});
  }
  async function run(action:string,data:Record<string,unknown>,form?:HTMLFormElement){
    if(busy)return;
    setError("");setBusy(true);
    try{
      if(action.startsWith("group.")){
        const group=await studyRequest<Group>(action,data);
        groupVersion.current++;
        setGroups(old=>old.some(g=>g.id===group.id)?old.map(g=>g.id===group.id?group:g):[...old,group]);
        setOpenGroup(group.id);
      }else{
        const updated=await studyRequest<Post>(action,data);
        if(action==="post.new"){setWriting(false);setOffset(0);setQuery("");select(updated.id);}
        else if(action==="post.delete")select("");
        else setDetail(updated);
      }
      form?.reset();
      edit(null);
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  function submit(event:FormEvent<HTMLFormElement>,action:string,extra:Record<string,unknown>={}){
    event.preventDefault();
    const form=event.currentTarget;
    const requestId=action==="post.new"||action==="post.comment"?crypto.randomUUID():undefined;
    void run(action,{...Object.fromEntries(new FormData(form)),...extra,...(requestId?{requestId}:{})},form);
  }
  const q=query.trim().toLowerCase();
  const visible=page.items;

  return <div className="board">
    <header className="workspace-heading board-heading">
      <div><p className="eyebrow">COMMUNITY</p><h1>정보공유 게시판</h1><p>시험 정보, 헷갈리는 개념, 공부 팁을 함께 나눠요.</p></div>
      {!postId&&(user?<button className="primary-button" onClick={()=>setWriting(w=>!w)} aria-expanded={writing}>{writing?"닫기":"✏️ 글쓰기"}</button>:<button className="primary-button" onClick={onLogin}>로그인하고 글쓰기</button>)}
    </header>
    {error&&<p role="alert" className="form-error">{error}</p>}

    {writing&&user&&!postId&&<form className="panel board-editor" onSubmit={event=>submit(event,"post.new")}>
      <div className="board-editor-head"><Avatar name={user.nickname}/><b>{user.nickname}</b><small>새 글 작성</small></div>
      <input name="title" required maxLength={100} placeholder="제목을 입력하세요" aria-label="제목" className="board-title-input"/>
      <textarea name="body" required maxLength={3000} placeholder={"내용을 입력하세요.\n예) 이번 회차 필기 후기, 헷갈리는 개념 질문, 요약 자료 공유"} aria-label="내용"/>
      <div className="board-editor-foot"><small>제목 100자 · 본문 3000자까지</small><div className="actions"><button type="button" onClick={()=>setWriting(false)}>취소</button><button className="primary-button" disabled={busy}>등록</button></div></div>
    </form>}

    {!postId&&<>
      <div className="board-toolbar"><input type="search" value={query} maxLength={200} onChange={e=>{setQuery(e.target.value);setOffset(0);}} placeholder="🔍 제목·내용·작성자 검색" aria-label="게시글 검색"/><small>{loading?"검색 중…":`${page.total}개의 글`}</small></div>
      {loading?<div role="status" aria-label="게시글을 불러오는 중" className="post-list">{[0,1,2].map(i=><article className="post-card skeleton-block" key={i}><span className="skeleton"/><span className="skeleton"/><span className="skeleton short"/></article>)}</div>
      :!error&&!visible.length?<div className="empty-state"><span aria-hidden="true">💬</span><h3>{q?"검색 결과가 없어요":"아직 게시글이 없어요"}</h3><p>{q?"다른 검색어로 찾아보세요.":"첫 번째 글을 남겨 보세요!"}</p></div>
      :<ul className="post-list">{visible.map(post=><li key={post.id}><button className="post-card" onClick={()=>select(post.id)}>
        <span className="post-card-title">{post.title}</span>
        <span className="post-card-body">{post.body.replace(/\s+/g," ").slice(0,120)}</span>
        <span className="post-card-meta"><Avatar name={post.author} size={22}/>{post.author}<span>·</span>{timeAgo(post.date)}{post.updated!==post.date&&<span>· 수정됨</span>}<span className="post-card-comments">💬 {post.commentCount}</span></span>
      </button></li>)}</ul>}
      {(!loading&&page.total>20)&&<nav className="lesson-pagination" aria-label="게시글 페이지"><button disabled={!page.offset||busy} onClick={()=>setOffset(page.offset-20)}>← 최신 글</button><span>{Math.floor(page.offset/20)+1} / {Math.ceil(page.total/20)} 페이지</span><button disabled={page.offset+20>=page.total||busy} onClick={()=>setOffset(page.offset+20)}>이전 글 →</button></nav>}
    </>}

    {postId&&<button className="link-button board-back" onClick={()=>select("")}>← 목록으로</button>}
    {postId&&loading&&<article className="panel skeleton-block"><span className="skeleton"/><span className="skeleton"/><span className="skeleton short"/></article>}
    {detail&&!loading&&<article className="panel post-detail">
      {editor===detail.id?<form className="board-editor" onSubmit={event=>submit(event,"post.edit",{id:detail.id,updated:detail.updated})}>
        <input name="title" defaultValue={detail.title} required maxLength={100} aria-label="제목" className="board-title-input"/>
        <textarea name="body" defaultValue={detail.body} required maxLength={3000} aria-label="내용"/>
        <div className="actions"><button type="button" onClick={()=>edit(null)}>취소</button><button className="primary-button" disabled={busy}>저장</button></div>
      </form>:<>
        <h2 className="post-detail-title">{detail.title}</h2>
        <div className="post-card-meta"><Avatar name={detail.author} size={28}/><b>{detail.author}</b><span>·</span><time dateTime={detail.date} title={new Date(detail.date).toLocaleString("ko-KR")}>{timeAgo(detail.date)}</time>{detail.updated!==detail.date&&<span>· 수정됨</span>}
          {detail.owner===user?.id&&<span className="post-owner-actions"><button className="link-button" onClick={()=>edit(detail.id)}>수정</button><button className="link-button danger" disabled={busy} onClick={()=>{if(window.confirm("이 글과 댓글을 삭제할까요?"))void run("post.delete",{id:detail.id});}}>삭제</button></span>}
        </div>
        <p className="post-detail-body preserve-lines">{detail.body}</p>
      </>}
      <section className="comments" aria-label="댓글">
        <h3>댓글 {detail.comments.length}</h3>
        {detail.comments.length===0&&<p className="empty-inline">첫 댓글을 남겨 보세요.</p>}
        <ul>{detail.comments.map(comment=><li className="comment-item" key={comment.id}><Avatar name={comment.author} size={28}/><div><p className="comment-head"><b>{comment.author}</b><small>{timeAgo(comment.date)}</small></p><p className="preserve-lines">{comment.body}</p></div></li>)}</ul>
        {user?<form className="comment-form" onSubmit={event=>submit(event,"post.comment",{id:detail.id})}>
          <Avatar name={user.nickname} size={28}/><input name="body" aria-label="댓글 내용" required maxLength={1000} placeholder="댓글을 입력하세요"/><button className="primary-button" disabled={busy}>등록</button>
        </form>:<button className="link-button" onClick={onLogin}>로그인하고 댓글 쓰기</button>}
      </section>
    </article>}

    {user&&!postId&&<section className="panel study-groups">
      <div className="section-head"><div><h2>👥 스터디그룹</h2><p>같은 목표를 가진 사람들과 그룹 채팅으로 함께 공부해요.</p></div></div>
      <form className="group-create" onSubmit={event=>submit(event,"group.new")}><input name="name" aria-label="새 그룹 이름" required minLength={2} maxLength={60} placeholder="새 그룹 이름 (예: 3월 필기 합격반)"/><button className="primary-button" disabled={busy}>그룹 만들기</button></form>
      {groups.length===0?<p className="empty-inline">아직 그룹이 없어요. 첫 그룹을 만들어 보세요.</p>:<div className="group-grid">{groups.map(group=><article key={group.id} className={`group-card${openGroup===group.id?" open":""}`}>
        <div className="group-card-head"><div><h3>{group.name}</h3><small>멤버 {group.members}명{group.joined&&" · 참여 중"}</small></div>
          {group.joined?<button onClick={()=>setOpenGroup(openGroup===group.id?"":group.id)} aria-expanded={openGroup===group.id}>{openGroup===group.id?"채팅 닫기":"💬 채팅"}</button>:<button className="primary-button" disabled={busy} onClick={()=>void run("group.join",{id:group.id})}>참여하기</button>}
        </div>
        {group.joined&&openGroup===group.id&&<div className="chat">
          <div className="chat-log" role="log" aria-live="polite">{group.messages?.length?group.messages.map(m=><div key={m.id} className={`chat-msg${m.mine?" mine":""}`}>{!m.mine&&<small>{m.author}</small>}<p className="preserve-lines">{m.body}</p><time>{timeAgo(m.date)}</time></div>):<p className="empty-inline">첫 메시지를 보내 보세요.</p>}<div ref={chatEnd}/></div>
          <form className="comment-form" onSubmit={event=>submit(event,"group.chat",{id:group.id})}><input name="body" aria-label="메시지" required maxLength={1000} placeholder="메시지 입력"/><button className="primary-button" disabled={busy}>보내기</button></form>
        </div>}
      </article>)}</div>}
    </section>}
  </div>;
}
