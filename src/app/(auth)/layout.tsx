import { Logo } from "@/components/common/logo"
import { ThemeToggle } from "@/components/common/theme-toggle"

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="flex h-14 items-center justify-between px-4">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </>
  )
}
