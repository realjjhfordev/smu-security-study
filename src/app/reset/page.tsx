import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
export const metadata: Metadata = { title: "비밀번호 재설정" };
export default function ResetPage() { return <AuthForm key="reset" mode="reset"/>; }
