"use server"

import { loginSchema } from "@/lib/schemas/auth"

export async function login(values: unknown) {
  // Server Action은 직접 호출할 수 있으므로 서버에서 다시 검증한다.
  const result = loginSchema.safeParse(values)

  if (!result.success) {
    return { ok: false, message: "입력값을 확인해 주세요." }
  }

  // 예시 코드: 실제 서비스에서는 여기에서 인증을 처리한다.
  return { ok: true, message: "입력값 검증에 성공했습니다. (예시 로그인)" }
}
