import { describe, expect, it } from "vitest"

import { loginSchema } from "./auth"

const valid = {
  email: "user@example.com",
  password: "a".repeat(8),
  remember: false,
}

const isValid = (override: Partial<typeof valid>) =>
  loginSchema.safeParse({ ...valid, ...override }).success

describe("loginSchema 이메일 (동등분할)", () => {
  it.each(["user@example.com", "first.last@sub.example.co.kr"])(
    "올바른 형식은 통과한다: %s",
    (email) => expect(isValid({ email })).toBe(true)
  )

  it.each(["", "   ", "user", "user@", "@example.com", "a b@example.com"])(
    "빈 값이나 잘못된 형식은 거부한다: '%s'",
    (email) => expect(isValid({ email })).toBe(false)
  )

  it("앞뒤 공백은 제거한다", () => {
    const result = loginSchema.parse({ ...valid, email: "  user@example.com " })
    expect(result.email).toBe("user@example.com")
  })
})

describe("loginSchema 비밀번호 길이 (경계값분석)", () => {
  it.each([
    [0, false],
    [1, false],
    [7, false],
    [8, true],
    [9, true],
    [63, true],
    [64, true],
    [65, false],
  ])("%i자 → %s", (length, expected) => {
    expect(isValid({ password: "a".repeat(length) })).toBe(expected)
  })
})
