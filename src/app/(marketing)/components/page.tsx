import type { Metadata } from "next"

import { Container } from "@/components/common/container"
import { PageHeader } from "@/components/common/page-header"

import { Showcase } from "./showcase"

export const metadata: Metadata = { title: "컴포넌트" }

export default function ComponentsPage() {
  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title="컴포넌트"
        description="스타터킷에 포함된 컴포넌트를 확인하세요."
      />
      <Showcase />
    </Container>
  )
}
