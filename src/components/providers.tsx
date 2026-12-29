"use client"

import { ThemeProvider } from "next-themes"

import { TooltipProvider } from "@/components/ui/tooltip"

// 서버에서는 실행되는 스크립트로, 클라이언트에서는 일반 텍스트로 렌더링해
// React 19의 <script> 경고를 피한다. (Next.js 문서의 InlineScript 방식)
const scriptProps = {
  type: typeof window === "undefined" ? "text/javascript" : "text/plain",
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeProvider>
  )
}
