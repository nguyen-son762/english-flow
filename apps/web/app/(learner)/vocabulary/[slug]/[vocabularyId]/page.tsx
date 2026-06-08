import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpenText,
  CheckCircle2,
  GraduationCap,
  Image as ImageIcon,
  Volume2
} from "lucide-react";
import type { Difficulty, TopicSummary, UserVocabularyState, Vocabulary } from "@english-flow/shared";
import { FormSubmitButton } from "@/components/form-submit-button";
import { AppShell } from "@/components/layout/app-shell";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { VocabularyStatusForm } from "@/components/vocabulary-status-form";
import { requireUser } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { listActiveTopics } from "@/lib/topics";
import { saveVocabularyAction } from "@/lib/user-vocabulary-actions";
import { getUserVocabularyState } from "@/lib/user-vocabularies";
import { listActiveVocabularies } from "@/lib/vocabularies";

export const dynamic = "force-dynamic";

type VocabularyDetailPageProps = {
  params: Promise<{ slug: string; vocabularyId: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const difficultyLabels: Record<Difficulty, string> = {
  advanced: "Advanced",
  beginner: "Beginner",
  intermediate: "Intermediate"
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function VocabularyDetailPage({ params, searchParams }: VocabularyDetailPageProps) {
  await requireUser();

  const { slug, vocabularyId } = await params;
  const queryParams = (await searchParams) ?? {};
  const error = firstParam(queryParams.error);
  const message = firstParam(queryParams.message);
  let topics: TopicSummary[] = [];
  let state: UserVocabularyState | null = null;
  let vocabularies: Vocabulary[] = [];
  let loadError: string | null = null;
  let stateLoadError: string | null = null;

  try {
    topics = await listActiveTopics();
  } catch {
    loadError = "Không tải được danh sách topic từ API.";
  }

  const topic = topics.find((item) => item.slug === slug);

  if (!loadError && !topic) {
    notFound();
  }

  try {
    if (topic) {
      vocabularies = await listActiveVocabularies(topic.id);
    }
  } catch {
    loadError = "Không tải được chi tiết vocabulary từ API.";
  }

  const vocabularyIndex = vocabularies.findIndex((item) => item.id === vocabularyId);
  const vocabulary = vocabularyIndex >= 0 ? vocabularies[vocabularyIndex] : undefined;
  const previousVocabulary = vocabularyIndex > 0 ? vocabularies[vocabularyIndex - 1] : undefined;
  const nextVocabulary =
    vocabularyIndex >= 0 && vocabularyIndex < vocabularies.length - 1 ? vocabularies[vocabularyIndex + 1] : undefined;

  if (!loadError && topic && !vocabulary) {
    notFound();
  }

  if (!loadError && vocabulary) {
    try {
      state = await getUserVocabularyState(vocabulary.id);
    } catch {
      stateLoadError = "Không tải được trạng thái notebook từ API.";
    }
  }

  const isSaved = Boolean(state?.isSaved);
  const currentHref = vocabulary ? routes.vocabularyDetail(slug, vocabulary.id) : routes.vocabularyTopic(slug);
  const saveAction = vocabulary ? saveVocabularyAction.bind(null, vocabulary.id, currentHref) : undefined;

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Button asChild className="mb-4 w-fit" size="sm" variant="outline">
                <Link href={routes.vocabularyTopic(slug)}>
                  <ArrowLeft aria-hidden="true" data-icon="inline-start" />
                  Danh sách từ
                </Link>
              </Button>
              <Badge className="mb-3 gap-1.5" variant="secondary">
                <BookOpenText aria-hidden="true" data-icon="inline-start" />
                Vocabulary detail
              </Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-5xl">
                {vocabulary?.word ?? "Vocabulary"}
              </h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {[vocabulary?.pronunciation, vocabulary?.partOfSpeech, topic?.name].filter(Boolean).join(" · ") ||
                  "Chi tiết từ vựng active trong topic đang học."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Difficulty</p>
                <p className="mt-1 text-lg font-semibold">
                  {vocabulary ? difficultyLabels[vocabulary.difficulty] : "N/A"}
                </p>
              </div>
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Topic</p>
                <p className="mt-1 text-lg font-semibold">{topic?.name ?? "N/A"}</p>
              </div>
            </div>
          </div>
        </div>

        {loadError ? (
          <Alert className="border-destructive/40 text-destructive">
            <AlertDescription>{loadError}</AlertDescription>
          </Alert>
        ) : null}
        {stateLoadError ? (
          <Alert className="border-amber-300 bg-amber-50 text-amber-900">
            <AlertDescription>{stateLoadError}</AlertDescription>
          </Alert>
        ) : null}
        {message ? (
          <Alert className="border-emerald-300 bg-emerald-50 text-emerald-900">
            <AlertDescription>{messageLabel(message)}</AlertDescription>
          </Alert>
        ) : null}
        {error ? (
          <Alert className="border-destructive/40 text-destructive">
            <AlertDescription>{errorLabel(error)}</AlertDescription>
          </Alert>
        ) : null}

        {vocabulary ? (
          <>
            <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
              <Card className="shadow-none">
                <CardHeader>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <CardTitle className="break-words text-2xl">Nghĩa và ví dụ</CardTitle>
                      <CardDescription>Thông tin chính để learner hiểu và ghi nhớ từ.</CardDescription>
                    </div>
                    <Badge className="w-fit shrink-0" variant="secondary">
                      {difficultyLabels[vocabulary.difficulty]}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-5">
                    <DetailBlock label="Nghĩa tiếng Việt" value={vocabulary.meaningVi} variant="strong" />
                    <DetailBlock label="Meaning EN" value={vocabulary.meaningEn} />
                    <DetailBlock label="Example sentence" value={vocabulary.exampleSentence} variant="quote" />
                    <DetailBlock label="Example translation" value={vocabulary.exampleTranslation} />
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-5">
                <Card className="shadow-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap aria-hidden="true" className="size-5 text-primary" />
                      Learning state
                    </CardTitle>
                    <CardDescription>Trạng thái lưu từ này trong notebook cá nhân.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">{state ? statusLabel(state.status) : "Chưa học"}</Badge>
                        <Badge
                          className={isSaved ? "border-emerald-200 bg-emerald-50 text-emerald-700" : ""}
                          variant="outline"
                        >
                          {isSaved ? (
                            <>
                              <CheckCircle2 aria-hidden="true" data-icon="inline-start" />
                              Đã lưu
                            </>
                          ) : (
                            "Chưa lưu"
                          )}
                        </Badge>
                      </div>
                      {saveAction ? (
                        <form action={saveAction}>
                          <FormSubmitButton
                            className="w-full"
                            disabled={isSaved}
                            pendingLabel="Đang lưu"
                            variant="default"
                          >
                            {isSaved ? (
                              <>
                                <CheckCircle2 aria-hidden="true" data-icon="inline-start" />
                                Đã lưu notebook
                              </>
                            ) : (
                              <>
                                <BookmarkPlus aria-hidden="true" data-icon="inline-start" />
                                Lưu vào notebook
                              </>
                            )}
                          </FormSubmitButton>
                        </form>
                      ) : null}
                      {state ? (
                        <div className="rounded-md border border-border bg-secondary/20 p-3">
                          <VocabularyStatusForm returnTo={currentHref} status={state.status} vocabularyId={vocabulary.id} />
                        </div>
                      ) : null}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Volume2 aria-hidden="true" className="size-5 text-primary" />
                      Pronunciation
                    </CardTitle>
                    <CardDescription>{vocabulary.pronunciation ?? "Chưa có phiên âm."}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {vocabulary.audioUrl ? (
                      <audio className="w-full" controls src={vocabulary.audioUrl}>
                        Audio pronunciation
                      </audio>
                    ) : (
                      <p className="text-sm text-muted-foreground">Chưa có audio pronunciation.</p>
                    )}
                  </CardContent>
                </Card>

                <Card className="shadow-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon aria-hidden="true" className="size-5 text-primary" />
                      Visual cue
                    </CardTitle>
                    <CardDescription>Ảnh minh họa nếu admin đã thêm image URL.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {vocabulary.imageUrl ? (
                      <img
                        alt={`Minh họa cho ${vocabulary.word}`}
                        className="aspect-video w-full rounded-md border border-border object-cover"
                        src={vocabulary.imageUrl}
                      />
                    ) : (
                      <div className="flex aspect-video items-center justify-center rounded-md border border-dashed border-border bg-secondary/30 text-sm text-muted-foreground">
                        Chưa có ảnh minh họa
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>

            <Card className="shadow-none">
              <CardContent className="mt-0">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <Button asChild variant="outline">
                    <Link href={routes.vocabularyTopic(slug)}>
                      <ArrowLeft aria-hidden="true" data-icon="inline-start" />
                      Quay lại danh sách
                    </Link>
                  </Button>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button asChild={Boolean(previousVocabulary)} disabled={!previousVocabulary} variant="outline">
                      {previousVocabulary ? (
                        <Link href={routes.vocabularyDetail(slug, previousVocabulary.id)}>
                          <ArrowLeft aria-hidden="true" data-icon="inline-start" />
                          Từ trước
                        </Link>
                      ) : (
                        "Từ trước"
                      )}
                    </Button>
                    <Button asChild={Boolean(nextVocabulary)} disabled={!nextVocabulary} variant="outline">
                      {nextVocabulary ? (
                        <Link href={routes.vocabularyDetail(slug, nextVocabulary.id)}>
                          Từ tiếp theo
                          <ArrowRight aria-hidden="true" data-icon="inline-end" />
                        </Link>
                      ) : (
                        "Từ tiếp theo"
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        ) : null}
      </section>
    </AppShell>
  );
}

function statusLabel(status: UserVocabularyState["status"]) {
  const labels: Record<UserVocabularyState["status"], string> = {
    learning: "Đang học",
    new: "Mới lưu",
    remembered: "Đã nhớ",
    review: "Cần ôn"
  };

  return labels[status];
}

function messageLabel(message: string) {
  const labels: Record<string, string> = {
    vocabulary_saved: "Đã lưu vocabulary vào notebook.",
    vocabulary_status_updated: "Đã cập nhật trạng thái học."
  };

  return labels[message] ?? "Thao tác đã hoàn tất.";
}

function errorLabel(error: string) {
  const labels: Record<string, string> = {
    vocabulary_forbidden: "Bạn cần đăng nhập lại để lưu vocabulary.",
    vocabulary_not_found: "Không tìm thấy vocabulary active để lưu.",
    vocabulary_save_failed: "Không lưu được vocabulary vào notebook.",
    vocabulary_status_endpoint_missing: "API cập nhật trạng thái học chưa sẵn sàng.",
    vocabulary_status_invalid: "Trạng thái học không hợp lệ.",
    vocabulary_status_update_failed: "Không cập nhật được trạng thái học."
  };

  return labels[error] ?? "Không xử lý được thao tác.";
}

function DetailBlock({
  label,
  value,
  variant = "default"
}: {
  label: string;
  value: string | null;
  variant?: "default" | "quote" | "strong";
}) {
  if (!value) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      {variant === "quote" ? (
        <div className="rounded-md border border-border bg-secondary/30 p-4">
          <p className="break-words text-lg font-medium">{value}</p>
        </div>
      ) : (
        <p className={variant === "strong" ? "break-words text-2xl font-semibold" : "break-words text-base"}>
          {value}
        </p>
      )}
      <Separator />
    </div>
  );
}
