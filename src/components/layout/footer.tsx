import { cacheLife } from "next/cache"

import { Container } from "@/components/common/container"
import { siteConfig } from "@/config/site"

// cacheComponents 환경에서는 현재 시각을 캐시 함수 안에서 읽어야 한다.
async function CopyrightYear() {
  "use cache"
  // 연도는 자주 바뀌지 않으므로 하루 단위로 갱신한다.
  cacheLife("days")
  return <>{new Date().getFullYear()}</>
}

export function Footer() {
  return (
    <footer className="border-t py-6 text-xs text-muted-foreground">
      <Container>
        © <CopyrightYear /> {siteConfig.name}
      </Container>
    </footer>
  )
}
