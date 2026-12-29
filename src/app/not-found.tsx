import { SearchX } from "lucide-react"
import Link from "next/link"

import { EmptyState } from "@/components/common/empty-state"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <EmptyState
        icon={SearchX}
        title="페이지를 찾을 수 없습니다"
        description="주소가 바뀌었거나 삭제된 페이지입니다."
        action={
          <Button nativeButton={false} render={<Link href="/" />}>
            홈으로 이동
          </Button>
        }
      />
    </main>
  )
}
