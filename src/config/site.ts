import {
  Blocks,
  House,
  LayoutDashboard,
  LogIn,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  title: string
  href: "/" | "/components" | "/dashboard" | "/login"
  icon: LucideIcon
}

export const siteConfig = {
  name: "Starter Kit",
  description: "Next.js, TypeScript, Tailwind CSS, shadcn/ui 기반 웹 스타터킷",
}

// 헤더와 모바일 메뉴에 표시할 항목
export const mainNav: NavItem[] = [
  { title: "홈", href: "/", icon: House },
  { title: "컴포넌트", href: "/components", icon: Blocks },
  { title: "대시보드", href: "/dashboard", icon: LayoutDashboard },
]

// 대시보드 사이드바에 표시할 항목
export const sidebarNav: NavItem[] = [
  { title: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { title: "컴포넌트", href: "/components", icon: Blocks },
  { title: "로그인", href: "/login", icon: LogIn },
  { title: "홈", href: "/", icon: House },
]
