"use client"

import { Check, Copy, Inbox, Info } from "lucide-react"
import { toast } from "sonner"
import { useCopyToClipboard } from "usehooks-ts"

import { EmptyState } from "@/components/common/empty-state"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const INSTALL_COMMAND = "npx shadcn add accordion"

const roles = [
  { value: "admin", label: "관리자" },
  { value: "member", label: "멤버" },
]

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-3">
        {children}
      </CardContent>
    </Card>
  )
}

function CopyCommand() {
  const [copiedText, copy] = useCopyToClipboard()
  const copied = copiedText === INSTALL_COMMAND

  return (
    <div className="flex items-center gap-2 border p-2">
      <code className="flex-1 text-xs">{INSTALL_COMMAND}</code>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="명령어 복사"
        onClick={async () => {
          if (!(await copy(INSTALL_COMMAND)))
            toast.error("복사하지 못했습니다.")
        }}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  )
}

export function Showcase() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Section title="버튼과 배지">
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">외곽선</Button>
        <Button variant="destructive">삭제</Button>
        <Button disabled>
          <Spinner />
          처리 중
        </Button>
        <Badge>배지</Badge>
        <Badge variant="outline">외곽선</Badge>
      </Section>

      <Section title="입력">
        <div className="grid w-full gap-2">
          <Label htmlFor="demo-name">이름</Label>
          <Input id="demo-name" placeholder="홍길동" />
          <Label htmlFor="demo-memo">메모</Label>
          <Textarea id="demo-memo" placeholder="내용을 입력하세요" />
        </div>
        <Select items={roles} defaultValue="member">
          <SelectTrigger aria-label="역할" className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {roles.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                {role.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Label>
          <Switch defaultChecked />
          알림 받기
        </Label>
      </Section>

      <Section title="오버레이와 알림">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            대화상자
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>대화상자</DialogTitle>
              <DialogDescription>추가 정보를 보여 줍니다.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            삭제 확인
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>삭제할까요?</AlertDialogTitle>
              <AlertDialogDescription>
                되돌릴 수 없는 작업의 확인 예시입니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>취소</AlertDialogCancel>
              <AlertDialogAction>삭제</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" />}>
            툴팁
          </TooltipTrigger>
          <TooltipContent>도움말입니다.</TooltipContent>
        </Tooltip>
        <Button onClick={() => toast.success("저장했습니다.")}>토스트</Button>
        <Alert>
          <Info />
          <AlertTitle>안내</AlertTitle>
          <AlertDescription>중요한 내용을 알려 줍니다.</AlertDescription>
        </Alert>
      </Section>

      <Section title="탭과 페이지 이동">
        <Tabs defaultValue="account" className="w-full">
          <TabsList>
            <TabsTrigger value="account">계정</TabsTrigger>
            <TabsTrigger value="security">보안</TabsTrigger>
          </TabsList>
          <TabsContent value="account">계정 설정 영역입니다.</TabsContent>
          <TabsContent value="security">보안 설정 영역입니다.</TabsContent>
        </Tabs>
        <Pagination>
          <PaginationContent>
            {[1, 2, 3].map((page) => (
              <PaginationItem key={page}>
                <PaginationLink href="#" isActive={page === 1}>
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
          </PaginationContent>
        </Pagination>
      </Section>

      <Section title="표시와 로딩">
        <Avatar>
          <AvatarFallback>SK</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        <Spinner />
      </Section>

      <Section title="빈 상태와 복사">
        <div className="w-full">
          <EmptyState icon={Inbox} title="항목이 없습니다" />
          <CopyCommand />
        </div>
      </Section>
    </div>
  )
}
