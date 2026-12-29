"use client"

import { Menu } from "lucide-react"
import Link from "next/link"
import { useBoolean } from "usehooks-ts"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { mainNav, siteConfig } from "@/config/site"

export function MobileNav() {
  const { value: open, setValue: setOpen, setFalse: close } = useBoolean(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="메뉴 열기"
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <SheetDescription className="sr-only">
            사이트 메뉴
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="모바일 메뉴" className="flex flex-col gap-1 px-4">
          {mainNav.map(({ title, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              // 화면 이동 후에도 상태가 보존되므로 직접 닫는다.
              onClick={close}
              className="flex items-center gap-2 py-2 text-sm hover:underline"
            >
              <Icon className="size-4" aria-hidden />
              {title}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
