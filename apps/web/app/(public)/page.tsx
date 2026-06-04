import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  CalendarCheck,
  CheckCircle2,
  CirclePlay,
  Gauge,
  Layers3,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { routes } from "@/lib/routes";

const productSignals = [
  {
    label: "Daily Challenge",
    value: "15 phút",
    detail: "Nhịp học ngắn mỗi ngày",
    icon: CalendarCheck,
    tone: "bg-[hsl(var(--brand-sun)/0.18)] text-[hsl(34_92%_34%)]"
  },
  {
    label: "Notebook",
    value: "42 từ",
    detail: "Từ vựng đang theo đuổi",
    icon: BookMarked,
    tone: "bg-[hsl(var(--brand-mint)/0.16)] text-[hsl(151_68%_30%)]"
  },
  {
    label: "Flashcard",
    value: "12 thẻ",
    detail: "Đến hạn ôn hôm nay",
    icon: CirclePlay,
    tone: "bg-[hsl(var(--brand-violet)/0.16)] text-[hsl(259_55%_42%)]"
  },
  {
    label: "Admin CMS",
    value: "3 queue",
    detail: "Nội dung chờ duyệt",
    icon: Layers3,
    tone: "bg-[hsl(var(--brand-coral)/0.16)] text-[hsl(8_70%_42%)]"
  }
];

export default function PublicHomePage() {
  return (
    <main className="min-h-[100dvh]">
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-12 pt-5 md:pb-16 md:pt-8">
        <header className="motion-card flex items-center justify-between gap-4 rounded-lg border border-border bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
          <Link className="flex min-w-0 items-center gap-3 font-semibold" href={routes.home} translate="no">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-sm text-primary-foreground shadow-sm shadow-primary/20">
              EF
            </span>
            <span className="truncate">EnglishFlow</span>
          </Link>
          <nav aria-label="Điều hướng công khai" className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex" variant="ghost">
              <Link href={routes.login}>Đăng nhập</Link>
            </Button>
            <Button asChild>
              <Link href={routes.register}>
                Bắt đầu
                <ArrowRight aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
          </nav>
        </header>

        <div className="grid gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
          <div className="flex flex-col gap-6 pb-2">
            <div className="inline-flex w-fit items-center gap-2 rounded-md border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
              <Gauge aria-hidden="true" className="size-4" />
              Learner dashboard + content operations
            </div>
            <div className="flex flex-col gap-4">
              <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
                EnglishFlow
              </h1>
              <p className="max-w-2xl text-balance text-2xl font-medium leading-9 text-foreground md:text-3xl">
                Vòng lặp học tiếng Anh đủ gọn để giữ nhịp mỗi ngày.
              </p>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                Từ vựng, notebook, flashcard và tiến độ học tập được gom vào một trải nghiệm rõ ràng cho learner, có lớp quản trị nội dung cho admin.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={routes.register}>
                  Tạo tài khoản
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href={routes.login}>Vào app</Link>
              </Button>
            </div>
          </div>

          <div className="surface-grid motion-card rounded-lg border border-border bg-white/86 p-3 shadow-sm">
            <div className="rounded-md border border-border bg-card">
              <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">Today loop</p>
                  <p className="truncate text-xs text-muted-foreground">12 từ cần ôn, 1 challenge đang mở</p>
                </div>
                <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                  74%
                </span>
              </div>
              <div className="grid gap-3 p-4 md:grid-cols-[1fr_0.82fr]">
                <div className="flex flex-col gap-3">
                  {["Listen and shadow", "Review spaced cards", "Save vocabulary"].map((item, index) => (
                    <div className="motion-card flex items-center gap-3 rounded-md border border-border bg-white px-3 py-3" key={item}>
                      <CheckCircle2
                        aria-hidden="true"
                        className={index === 0 ? "size-5 text-primary" : "size-5 text-muted-foreground"}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{item}</p>
                        <div className="mt-2 h-1.5 rounded-full bg-muted">
                          <div
                            className="progress-fill h-1.5 rounded-full bg-primary"
                            style={{ width: index === 0 ? "92%" : index === 1 ? "64%" : "38%" }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="color-wash rounded-md border border-border p-4 text-foreground">
                  <p className="text-sm font-medium text-muted-foreground">Notebook focus</p>
                  <p className="mt-3 text-3xl font-semibold leading-none">42</p>
                  <p className="mt-2 text-sm text-muted-foreground">active words</p>
                  <div className="mt-6 flex flex-col gap-2 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">reviewed</span>
                      <span>28</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">new</span>
                      <span>14</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">streak</span>
                      <span>6 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section aria-label="Tổng quan sản phẩm" className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {productSignals.map((item) => {
            const Icon = item.icon;
            return (
              <Card className="flex items-start justify-between gap-4 shadow-none" key={item.label} size="sm">
                <CardHeader className="min-w-0 gap-2 p-0">
                  <CardDescription className="truncate">{item.label}</CardDescription>
                  <CardTitle className="break-words text-xl">{item.value}</CardTitle>
                  <p className="text-sm leading-6 text-muted-foreground">{item.detail}</p>
                </CardHeader>
                <CardAction className={`rounded-md p-2 ${item.tone}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </CardAction>
              </Card>
            );
          })}
        </section>

        <section className="color-wash motion-card grid gap-4 rounded-lg border border-border p-4 shadow-sm md:grid-cols-3">
          {[
            { label: "Auth", value: "Supabase session", icon: ShieldCheck },
            { label: "Frontend", value: "Next.js + shadcn/ui", icon: Layers3 },
            { label: "Learning", value: "Vocabulary loop", icon: BookMarked }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div className="flex items-start gap-3" key={item.label}>
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-white/70 text-primary shadow-sm">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="break-words font-medium">{item.value}</p>
                </div>
              </div>
            );
          })}
        </section>
      </section>
    </main>
  );
}
