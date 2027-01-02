import type { Metadata } from "next"
import Link from "next/link"

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = { title: "회원가입" }

// 로그인 화면의 "회원가입" 링크가 404가 되지 않도록 두는 안내 화면
export default function SignupPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>회원가입</CardTitle>
        <CardDescription>회원가입 기능은 준비 중입니다.</CardDescription>
      </CardHeader>
      <CardFooter className="justify-center">
        <Link
          href="/login"
          className="font-medium underline underline-offset-4"
        >
          로그인으로 돌아가기
        </Link>
      </CardFooter>
    </Card>
  )
}
