import { useMediaQuery } from "usehooks-ts"

const MOBILE_BREAKPOINT = 768

// 직접 matchMedia를 구독하지 않고 usehooks-ts를 사용한다. (sidebar.tsx가 쓰는 이름은 유지)
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    // 서버 렌더링과 첫 hydration 결과를 일치시킨다.
    initializeWithValue: false,
  })
}
