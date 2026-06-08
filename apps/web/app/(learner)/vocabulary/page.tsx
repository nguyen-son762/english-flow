import Link from "next/link";
import { ArrowRight, BookOpen, ImageIcon } from "lucide-react";
import type { TopicSummary } from "@english-flow/shared";
import { AppShell } from "@/components/layout/app-shell";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { listActiveTopics } from "@/lib/topics";

export const dynamic = "force-dynamic";

export default async function VocabularyTopicsPage() {
  await requireUser();

  let topics: TopicSummary[] = [];
  let loadError: string | null = null;

  try {
    topics = await listActiveTopics();
  } catch {
    loadError = "Không tải được danh sách topic. Vui lòng thử lại sau.";
  }

  const totalWords = topics.reduce((sum, topic) => sum + topic.activeVocabularyCount, 0);

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Badge className="mb-3 gap-1.5" variant="secondary">
                <BookOpen aria-hidden="true" data-icon="inline-start" />
                Vocabulary hub
              </Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">Chọn topic để học từ vựng</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Bắt đầu bằng một chủ đề đang mở. Mỗi topic chỉ hiển thị các từ active do admin đã xuất bản.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Topic active</p>
                <p className="mt-1 text-2xl font-semibold">{topics.length}</p>
              </div>
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Từ active</p>
                <p className="mt-1 text-2xl font-semibold">{totalWords}</p>
              </div>
            </div>
          </div>
        </div>

        {loadError ? (
          <Alert className="border-destructive/40 text-destructive">
            <AlertDescription>{loadError}</AlertDescription>
          </Alert>
        ) : null}

        {topics.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((topic) => (
              <Card className="overflow-hidden p-0 shadow-none" key={topic.id}>
                <TopicCover imageUrl={topic.imageUrl} name={topic.name} />
                <div className="p-5">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <CardTitle className="break-words text-xl">{topic.name}</CardTitle>
                        <CardDescription className="mt-2 line-clamp-2 min-h-[2.5rem] break-words">
                          {topic.description ?? "Topic học từ vựng đang sẵn sàng cho buổi học tiếp theo."}
                        </CardDescription>
                      </div>
                      <Badge className="shrink-0 tabular-nums" variant="secondary">
                        {topic.activeVocabularyCount} từ
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href={`${routes.vocabulary}/${topic.slug}`}>
                        Mở topic
                        <ArrowRight aria-hidden="true" data-icon="inline-end" />
                      </Link>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Chưa có topic active</CardTitle>
              <CardDescription>Admin cần xuất bản topic trước khi learner bắt đầu học.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </section>
    </AppShell>
  );
}

function TopicCover({ imageUrl, name }: { imageUrl: string | null; name: string }) {
  if (imageUrl) {
    return (
      <div
        aria-label={`Ảnh đại diện topic ${name}`}
        className="h-36 bg-muted bg-cover bg-center"
        role="img"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
    );
  }

  return (
    <div className="surface-grid grid h-36 place-items-center bg-secondary/45">
      <div className="rounded-md border border-border bg-white/78 p-3 text-primary shadow-sm">
        <ImageIcon aria-hidden="true" className="size-7" />
      </div>
      <span className="sr-only">Topic chưa có ảnh đại diện</span>
    </div>
  );
}
