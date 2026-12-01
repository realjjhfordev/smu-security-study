import {Fragment} from "react";
import {glossaryByTerm,glossaryPattern} from "@/content/glossary";

/** Plain text with glossary terms wrapped in <abbr> so hovering (or focusing) shows the meaning. */
function Terms({text}:{text:string}) {
  const parts = text.split(glossaryPattern);
  if (parts.length === 1) return <>{text}</>;
  return <>{parts.map((part,i)=>{
    const term = i%2 ? glossaryByTerm.get(part) : undefined;
    return term
      ? <abbr key={i} className="glossary-term" title={`${term.full ? term.full+" — " : ""}${term.meaning}`}>{part}</abbr>
      : <Fragment key={i}>{part}</Fragment>;
  })}</>;
}

// Only bold, emphasis, and inline code are recognized; source text is never treated as HTML.
export default function InlineText({ text }: { text: string }) {
  return <>{text.split(/(\*\*[\s\S]+?\*\*|\*[^*\n]+\*|`[^`]+`)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}><Terms text={part.slice(2, -2)}/></strong> :
    part.startsWith("*") && part.endsWith("*") ? <em key={i}><Terms text={part.slice(1, -1)}/></em> :
    part.startsWith("`") && part.endsWith("`") ? <code key={i}>{part.slice(1, -1)}</code> : <Terms key={i} text={part}/>
  )}</>;
}
