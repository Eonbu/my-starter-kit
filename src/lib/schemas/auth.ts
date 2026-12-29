import { z } from "zod"

export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MAX_LENGTH = 64

// 클라이언트 폼과 Server Action이 함께 사용하는 검증 규칙
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "이메일을 입력해 주세요.")
    .pipe(z.email("이메일 형식이 올바르지 않습니다.")),
  password: z
    .string()
    .min(1, "비밀번호를 입력해 주세요.")
    .min(
      PASSWORD_MIN_LENGTH,
      `비밀번호는 ${PASSWORD_MIN_LENGTH}자 이상이어야 합니다.`
    )
    .max(
      PASSWORD_MAX_LENGTH,
      `비밀번호는 ${PASSWORD_MAX_LENGTH}자 이하여야 합니다.`
    ),
  remember: z.boolean(),
})

export type LoginValues = z.infer<typeof loginSchema>
