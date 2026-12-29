"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useIsClient } from "usehooks-ts"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  // 저장된 테마는 브라우저에서만 알 수 있다.
  const isClient = useIsClient()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label="테마 변경" />}
      >
        {/* 아이콘은 CSS로 전환해 hydration 불일치를 피한다. */}
        <Sun className="dark:hidden" />
        <Moon className="hidden dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={isClient ? theme : "system"}
          onValueChange={setTheme}
        >
          <DropdownMenuRadioItem value="light">라이트</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">다크</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">시스템</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
