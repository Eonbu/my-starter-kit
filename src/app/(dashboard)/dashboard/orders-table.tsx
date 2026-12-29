"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { format, parseISO } from "date-fns"

import { DataTable, dataTableFeatures } from "@/components/common/data-table"
import { Badge } from "@/components/ui/badge"

export type Order = {
  id: string
  customer: string
  amount: number
  status: "완료" | "대기" | "취소"
  orderedAt: string
}

const statusVariant = {
  완료: "default",
  대기: "secondary",
  취소: "destructive",
} as const

const helper = createColumnHelper<typeof dataTableFeatures, Order>()

const columns = helper.columns([
  helper.accessor("id", { header: "주문번호" }),
  helper.accessor("customer", { header: "고객" }),
  helper.accessor("amount", {
    header: "금액",
    cell: (info) => `${info.getValue().toLocaleString("ko-KR")}원`,
  }),
  helper.accessor("status", {
    header: "상태",
    cell: (info) => (
      <Badge variant={statusVariant[info.getValue()]}>{info.getValue()}</Badge>
    ),
  }),
  helper.accessor("orderedAt", {
    header: "주문일",
    cell: (info) => format(parseISO(info.getValue()), "yyyy.MM.dd"),
  }),
])

export function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={orders}
      searchPlaceholder="주문 검색"
    />
  )
}
