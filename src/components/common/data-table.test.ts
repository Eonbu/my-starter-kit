import { constructTable } from "@tanstack/react-table"
import { storeReactivityBindings } from "@tanstack/table-core/store-reactivity-bindings"
import { describe, expect, it } from "vitest"

import { dataTableFeatures } from "./data-table"

type Row = { value: unknown }

// 주어진 값으로 테이블을 만들고, 첫 번째 열을 오름차순 정렬한다.
function sortValues(values: unknown[]) {
  const table = constructTable({
    features: {
      ...dataTableFeatures,
      coreReactivityFeature: storeReactivityBindings(),
    },
    columns: [{ accessorKey: "value" }],
    data: values.map((value): Row => ({ value })),
  })
  const column = table.getColumn("value")!
  column.toggleSorting(false)
  return {
    sortFn: column.getSortFn(),
    sorted: table.getSortedRowModel().rows.map((row) => row.original.value),
  }
}

describe("DataTable 자동 정렬", () => {
  // 등록이 빠지면 basic으로 대체되므로, 선택된 정렬 함수까지 확인한다.
  // 동등분할: 자동 선택되는 정렬 함수별로 대표값 하나씩
  it.each([
    ["text", ["다", "가", "나"], ["가", "나", "다"]],
    ["alphanumeric", ["A10", "A2", "A1"], ["A1", "A2", "A10"]],
    ["basic", [30, 4, 100], [4, 30, 100]],
    [
      "datetime",
      [new Date("2026-03-01"), new Date("2026-01-01")],
      [new Date("2026-01-01"), new Date("2026-03-01")],
    ],
  ] as const)("%s 값은 전용 함수로 정렬된다", (name, input, expected) => {
    const result = sortValues([...input])

    expect(result.sortFn).toBe(dataTableFeatures.sortFns[name])
    expect(result.sorted).toEqual(expected)
  })

  // 경계값: 행이 0개, 1개인 경우
  it.each([[[]], [["가"]]])("%j 는 그대로 반환된다", (input) => {
    expect(sortValues(input).sorted).toEqual(input)
  })
})
