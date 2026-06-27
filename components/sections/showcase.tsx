"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Info,
  Loader2,
  Settings,
  Trash2,
  User,
  XCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const contactSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다."),
  email: z.string().email("올바른 이메일 주소를 입력하세요."),
  category: z.string().min(1, "카테고리를 선택하세요."),
  message: z.string().min(10, "메시지는 10자 이상이어야 합니다."),
  newsletter: z.boolean(),
})

type ContactFormValues = z.infer<typeof contactSchema>

function UIComponentsTab() {
  const [progress, setProgress] = useState(60)

  return (
    <div className="space-y-8">
      {/* 버튼 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Button Variants
        </h3>
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
          <Button>
            <Loader2 className="mr-2 size-4 animate-spin" />
            로딩 중
          </Button>
        </div>
      </div>

      {/* 뱃지 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Badge Variants
        </h3>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </div>

      {/* 아바타 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Avatar
        </h3>
        <div className="flex items-center gap-3">
          <Avatar className="size-12">
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
          </Avatar>
          <Avatar className="size-8">
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* 스위치 & 체크박스 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Switch & Checkbox
        </h3>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Switch id="switch-demo" defaultChecked />
            <Label htmlFor="switch-demo">알림 활성화</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="check-demo" defaultChecked />
            <Label htmlFor="check-demo">이용약관 동의</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="check-demo2" disabled />
            <Label htmlFor="check-demo2" className="opacity-50">비활성화</Label>
          </div>
        </div>
      </div>

      {/* 스켈레톤 & 프로그레스 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Loading States
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex items-center gap-3 pt-2">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>업로드 진행률</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress(Math.max(0, progress - 10))}
              >
                -10
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress(Math.min(100, progress + 10))}
              >
                +10
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 아코디언 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Accordion
        </h3>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>이 스타터킷은 무엇인가요?</AccordionTrigger>
            <AccordionContent>
              Next.js, TypeScript, Tailwind CSS v4, shadcn/ui 기반으로 빠르게 웹 개발을
              시작할 수 있도록 구성된 스타터킷입니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>어떤 컴포넌트가 포함되어 있나요?</AccordionTrigger>
            <AccordionContent>
              Button, Card, Badge, Avatar, Dialog, Sheet, DropdownMenu, Form, Tabs 등
              22개의 shadcn/ui 컴포넌트가 포함되어 있습니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>다크모드를 지원하나요?</AccordionTrigger>
            <AccordionContent>
              next-themes 라이브러리를 사용해 시스템 테마 감지 및 수동 전환을 지원합니다.
              우측 상단의 토글 버튼을 클릭해보세요.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

function FormTab() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "",
      message: "",
      newsletter: false,
    },
  })

  function onSubmit(values: ContactFormValues) {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: "메시지를 전송 중...",
        success: () => {
          form.reset()
          return `${values.name}님의 메시지가 전송되었습니다!`
        },
        error: "전송에 실패했습니다.",
      }
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 max-w-lg">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>이름</FormLabel>
                <FormControl>
                  <Input placeholder="홍길동" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>이메일</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="hong@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>카테고리</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="문의 유형을 선택하세요" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="general">일반 문의</SelectItem>
                  <SelectItem value="bug">버그 신고</SelectItem>
                  <SelectItem value="feature">기능 요청</SelectItem>
                  <SelectItem value="other">기타</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>메시지</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="문의 내용을 입력하세요..."
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>최소 10자 이상 입력해주세요.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="newsletter"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>뉴스레터 구독</FormLabel>
                <FormDescription>
                  새로운 업데이트와 소식을 이메일로 받아보세요.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && (
            <Loader2 className="mr-2 size-4 animate-spin" />
          )}
          메시지 전송
        </Button>
      </form>
    </Form>
  )
}

function NotificationsTab() {
  return (
    <div className="space-y-8">
      {/* 토스트 데모 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Toast Notifications
        </h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() =>
              toast.success("성공!", { description: "작업이 완료되었습니다." })
            }
          >
            <CheckCircle2 className="mr-2 size-4 text-green-500" />
            성공 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("오류 발생", { description: "다시 시도해주세요." })
            }
          >
            <XCircle className="mr-2 size-4 text-red-500" />
            오류 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.warning("경고", { description: "주의가 필요합니다." })
            }
          >
            <AlertCircle className="mr-2 size-4 text-yellow-500" />
            경고 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.info("안내", { description: "새로운 업데이트가 있습니다." })
            }
          >
            <Info className="mr-2 size-4 text-blue-500" />
            정보 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
                loading: "데이터를 불러오는 중...",
                success: "데이터 로드 완료!",
                error: "로드 실패",
              })
            }
          >
            <Bell className="mr-2 size-4" />
            Promise 토스트
          </Button>
        </div>
      </div>

      {/* Alert 컴포넌트 */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Alert Components
        </h3>
        <div className="space-y-3">
          <Alert>
            <Info className="size-4" />
            <AlertTitle>안내</AlertTitle>
            <AlertDescription>
              이것은 인라인 알림 컴포넌트입니다. 페이지 안에 직접 표시됩니다.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>오류</AlertTitle>
            <AlertDescription>
              파일을 업로드하는 중 문제가 발생했습니다. 파일 크기와 형식을 확인하세요.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  )
}

function OverlaysTab() {
  return (
    <div className="space-y-8">
      {/* Dialog */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Dialog
        </h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">다이얼로그 열기</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>프로필 편집</DialogTitle>
              <DialogDescription>
                프로필 정보를 수정하세요. 완료 후 저장 버튼을 누르세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="dialog-name">이름</Label>
                <Input id="dialog-name" placeholder="홍길동" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dialog-email">이메일</Label>
                <Input id="dialog-email" type="email" placeholder="hong@example.com" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => toast.success("프로필이 저장되었습니다.")}>
                저장
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* AlertDialog */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Alert Dialog (파괴적 작업)
        </h3>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <Trash2 className="mr-2 size-4" />
              계정 삭제
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                이 작업은 되돌릴 수 없습니다. 계정과 모든 데이터가 영구적으로 삭제됩니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>취소</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => toast.error("계정이 삭제되었습니다.")}
              >
                삭제
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Dropdown Menu */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Dropdown Menu
        </h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <User className="mr-2 size-4" />
              내 계정
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuLabel>내 계정</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => toast.info("프로필 페이지로 이동")}>
              <User className="mr-2 size-4" />
              프로필
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("설정 페이지로 이동")}>
              <Settings className="mr-2 size-4" />
              설정
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => toast.error("로그아웃 되었습니다.")}
            >
              로그아웃
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-3">인터랙티브 데모</h2>
          <p className="text-muted-foreground">
            포함된 컴포넌트들을 직접 사용해보세요.
          </p>
        </div>

        <Tabs defaultValue="ui" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="ui">UI 컴포넌트</TabsTrigger>
            <TabsTrigger value="form">폼 & 검증</TabsTrigger>
            <TabsTrigger value="notifications">알림</TabsTrigger>
            <TabsTrigger value="overlays">오버레이</TabsTrigger>
          </TabsList>

          <div className="rounded-xl border bg-card p-6 md:p-8">
            <TabsContent value="ui">
              <UIComponentsTab />
            </TabsContent>
            <TabsContent value="form">
              <FormTab />
            </TabsContent>
            <TabsContent value="notifications">
              <NotificationsTab />
            </TabsContent>
            <TabsContent value="overlays">
              <OverlaysTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  )
}
