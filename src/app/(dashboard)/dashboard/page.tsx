import { CircleDollarSign, Clock, ShoppingCart, Users } from "lucide-react"
import type { Metadata } from "next"

import { PageHeader } from "@/components/common/page-header"
import { StatCard } from "@/components/common/stat-card"

import { OrdersTable, type Order } from "./orders-table"

export const metadata: Metadata = { title: "대시보드" }

// 화면 확인용 예시 데이터
const orders: Order[] = [
  {
    id: "A-1001",
    customer: "김하늘",
    amount: 42000,
    status: "완료",
    orderedAt: "2026-12-01",
  },
  {
    id: "A-1002",
    customer: "이도윤",
    amount: 18500,
    status: "대기",
    orderedAt: "2026-12-03",
  },
  {
    id: "A-1003",
    customer: "박서연",
    amount: 99000,
    status: "완료",
    orderedAt: "2026-12-07",
  },
  {
    id: "A-1004",
    customer: "최지호",
    amount: 7600,
    status: "취소",
    orderedAt: "2026-12-11",
  },
  {
    id: "A-1005",
    customer: "정유진",
    amount: 53000,
    status: "완료",
    orderedAt: "2026-12-15",
  },
  {
    id: "A-1006",
    customer: "한민준",
    amount: 120000,
    status: "대기",
    orderedAt: "2026-12-19",
  },
  {
    id: "A-1007",
    customer: "오수아",
    amount: 31000,
    status: "완료",
    orderedAt: "2026-12-23",
  },
]

const completed = orders.filter((order) => order.status === "완료")
const revenue = completed.reduce((sum, order) => sum + order.amount, 0)
const pendingCount = orders.filter((order) => order.status === "대기").length

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="대시보드"
        description="예시 데이터로 구성한 화면입니다."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={CircleDollarSign}
          label="완료 매출"
          value={`${revenue.toLocaleString("ko-KR")}원`}
        />
        <StatCard
          icon={ShoppingCart}
          label="전체 주문"
          value={`${orders.length}건`}
        />
        <StatCard icon={Clock} label="대기 주문" value={`${pendingCount}건`} />
        <StatCard
          icon={Users}
          label="고객"
          value={`${new Set(orders.map((o) => o.customer)).size}명`}
        />
      </div>
      <OrdersTable orders={orders} />
    </div>
  )
}
