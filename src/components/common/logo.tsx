import { Boxes } from "lucide-react"
import Link from "next/link"

import { siteConfig } from "@/config/site"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
      <Boxes className="size-5" aria-hidden />
      {siteConfig.name}
    </Link>
  )
}
