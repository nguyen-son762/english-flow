import Link from "next/link";
import { ArrowRight, Layers3, LibraryBig } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { requireRole } from "@/lib/auth";
import { routes } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const { profile, user } = await requireRole("admin");
  const contentStats = [
    { label: "Admin", value: profile.name },
    { label: "Vai trò", value: profile.role },
    { label: "Email", value: user.email ?? profile.email }
  ];
  const shortcuts = [
    {
      description: "Tạo từ mới, chọn topic, sửa nghĩa, ví dụ, media và difficulty.",
      href: routes.adminVocabularies,
      icon: LibraryBig,
      label: "Quản lý vocabulary"
    },
    {
      description: "Tạo topic, chỉnh slug, mô tả, ảnh đại diện và trạng thái hiển thị.",
      href: routes.adminTopics,
      icon: Layers3,
      label: "Quản lý topic"
    }
  ];

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Badge className="mb-3" variant="secondary">Admin console</Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">Admin Dashboard</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Quản trị nội dung học tập với Supabase session hợp lệ và role admin trong Auth metadata.
              </p>
            </div>
            <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3 text-foreground">
              <p className="text-sm text-muted-foreground">Pending review</p>
              <p className="mt-1 text-2xl font-semibold">3</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {contentStats.map((item) => (
            <Card className="shadow-none" key={item.label} size="sm">
              <CardHeader>
                <CardDescription className="truncate">{item.label}</CardDescription>
                <CardTitle className="break-words text-2xl">{item.value}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {shortcuts.map((item) => {
            const Icon = item.icon;

            return (
              <Card className="shadow-none" key={item.href}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="grid size-11 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <CardTitle className="break-words text-xl">{item.label}</CardTitle>
                      <CardDescription className="mt-2 break-words">{item.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full sm:w-fit">
                    <Link href={item.href}>
                      Mở trang
                      <ArrowRight aria-hidden="true" data-icon="inline-end" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <Card>
            <CardHeader>
              <CardTitle>Hàng đợi nội dung</CardTitle>
              <CardDescription>Các tác vụ cần admin kiểm tra trước khi mở cho learner.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-[1fr_auto] gap-4 pb-3 text-sm font-medium text-muted-foreground">
                <span>Hạng mục</span>
                <span>Trạng thái</span>
              </div>
              <Separator />
              <div className="flex flex-col">
                {["Import vocabulary CSV", "Review topic slugs", "Check hidden words"].map(
                  (item, index, queue) => (
                    <div className="flex flex-col" key={item}>
                      <div className="grid grid-cols-[1fr_auto] gap-4 py-4">
                        <p className="min-w-0 break-words font-medium">{item}</p>
                        <Badge className="w-fit" variant="secondary">Chờ xử lý</Badge>
                      </div>
                      {index < queue.length - 1 ? <Separator /> : null}
                    </div>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          <div className="color-wash motion-card rounded-lg border border-border p-5 text-foreground shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">Content health</p>
            <div className="mt-5 flex flex-col gap-4">
              {[
                { label: "Vocabulary", value: "128" },
                { label: "Topics", value: "18" },
                { label: "Hidden", value: "7" }
              ].map((item) => (
                <div className="flex items-center justify-between gap-4" key={item.label}>
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className="text-2xl font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
