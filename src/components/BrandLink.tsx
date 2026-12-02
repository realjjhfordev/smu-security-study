"use client";
import Link from "next/link";
import type {ReactNode} from "react";

/** Home link that always lands on the dashboard. On the main page it switches tabs in place
 *  (a plain link would only change the URL), elsewhere it navigates to "/". */
export function goDashboard(event?:{preventDefault():void; metaKey?:boolean; ctrlKey?:boolean}) {
  if (event?.metaKey || event?.ctrlKey) return; // let new-tab clicks behave normally
  if (window.location.pathname !== "/") return;
  event?.preventDefault();
  window.dispatchEvent(new Event("study:dashboard"));
  window.scrollTo({top:0,behavior:"smooth"});
}

export default function BrandLink({className,label,children}:{className?:string;label:string;children:ReactNode}) {
  return <Link className={className} href="/" aria-label={label} onClick={goDashboard}>{children}</Link>;
}
