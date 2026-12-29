import { Container } from "@/components/common/container"
import { Logo } from "@/components/common/logo"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { Button } from "@/components/ui/button"
import Link from "next/link"

import { MainNav } from "./main-nav"
import { MobileNav } from "./mobile-nav"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-2 md:gap-8">
          <MobileNav />
          <Logo />
          <MainNav />
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href="/login" />}
          >
            로그인
          </Button>
        </div>
      </Container>
    </header>
  )
}
