import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

type LearnerDashboardPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const tasks = [
  { title: "Hoàn tất hồ sơ học tập cá nhân", status: "Sẵn sàng", progress: "100%" },
  { title: "Tạo notebook đầu tiên cho từ mới", status: "Wave sau", progress: "44%" },
  { title: "Bắt đầu lịch ôn flashcard", status: "Wave sau", progress: "22%" }
];

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function LearnerDashboardPage({ searchParams }: LearnerDashboardPageProps) {
  const { profile, user } = await requireUser();
  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const stats = [
    { label: "Vai trò", value: profile.role, detail: "Từ Supabase Auth metadata" },
    { label: "Trạng thái", value: profile.status, detail: "Được guard kiểm tra" },
    {
      label: "Email",
      value: user.email_confirmed_at ? "Đã xác nhận" : "Chờ xác nhận",
      detail: profile.email
    }
  ];

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Badge className="mb-3" variant="secondary">Learner workspace</Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">Xin chào, {profile.name}</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Phiên đăng nhập lấy từ Supabase Auth. Các module học tập tiếp theo sẽ nối vào cùng dashboard này.
              </p>
            </div>
            <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3 text-foreground">
              <p className="text-sm text-muted-foreground">Daily readiness</p>
              <p className="mt-1 text-2xl font-semibold">74%</p>
            </div>
          </div>
        </div>
        {error === "forbidden" ? (
          <Alert className="border-destructive/40 text-destructive">
            <AlertDescription>Bạn không có quyền truy cập khu vực admin.</AlertDescription>
          </Alert>
        ) : null}
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <Card className="shadow-none" key={item.label} size="sm">
              <CardHeader>
                <CardDescription className="truncate">{item.label}</CardDescription>
                <CardTitle className="break-words text-2xl">{item.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge className="max-w-full whitespace-normal break-words" variant="secondary">
                  {item.detail}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <Card aria-labelledby="today-tasks">
            <CardHeader>
              <CardTitle id="today-tasks">Daily Challenge</CardTitle>
              <CardDescription>Nhiệm vụ ngắn để giữ nhịp học mỗi ngày.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col">
                {tasks.map((task, index) => (
                  <div className="flex flex-col" key={task.title}>
                    <div className="grid gap-3 py-4 md:grid-cols-[1fr_auto] md:items-center">
                      <div className="min-w-0">
                        <p className="break-words font-medium">{task.title}</p>
                        <div className="mt-3 h-2 rounded-full bg-muted">
                          <div className="progress-fill h-2 rounded-full bg-primary" style={{ width: task.progress }} />
                        </div>
                      </div>
                      <Badge className="w-fit shrink-0 tabular-nums" variant="secondary">
                        {task.status}
                      </Badge>
                    </div>
                    {index < tasks.length - 1 ? <Separator /> : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="color-wash motion-card rounded-lg border border-border p-5 text-foreground shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">Notebook preview</p>
            <div className="mt-5 flex flex-col gap-3">
              {[
                { word: "consistency", note: "giữ nhịp đều" },
                { word: "recall", note: "gợi nhớ chủ động" },
                { word: "context", note: "ngữ cảnh sử dụng" }
              ].map((item) => (
                <div className="motion-card rounded-md border border-border bg-white/72 p-3" key={item.word}>
                  <p className="font-semibold">{item.word}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
