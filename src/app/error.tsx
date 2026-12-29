"use client"

import { TriangleAlert } from "lucide-react"
import { useEffect } from "react"

import { EmptyState } from "@/components/common/empty-state"
import { Button } from "@/components/ui/button"

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <EmptyState
        icon={TriangleAlert}
        title="문제가 발생했습니다"
        description="잠시 후 다시 시도해 주세요."
        action={<Button onClick={() => retry()}>다시 시도</Button>}
      />
    </main>
  )
}
