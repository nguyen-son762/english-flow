import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookmarkPlus, BookOpenText, CheckCircle2, Search, SlidersHorizontal } from "lucide-react";
import {
  difficultyValues,
  type Difficulty,
  type TopicSummary,
  type UserVocabularyState,
  type Vocabulary
} from "@english-flow/shared";
import { FormSubmitButton } from "@/components/form-submit-button";
import { AppShell } from "@/components/layout/app-shell";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { VocabularyStatusForm } from "@/components/vocabulary-status-form";
import { requireUser } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { listActiveTopics } from "@/lib/topics";
import { saveVocabularyAction } from "@/lib/user-vocabulary-actions";
import { listUserVocabularyStates } from "@/lib/user-vocabularies";
import { listActiveVocabularies } from "@/lib/vocabularies";

export const dynamic = "force-dynamic";

const pageSize = 12;
const difficultyLabels: Record<Difficulty, string> = {
  advanced: "Advanced",
  beginner: "Beginner",
  intermediate: "Intermediate"
};

type VocabularyListPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function normalized(value: string | null | undefined) {
  return (value ?? "").trim().toLowerCase();
}

function difficultyParam(value: string | undefined): Difficulty | "all" {
  return difficultyValues.includes(value as Difficulty) ? (value as Difficulty) : "all";
}

function pageParam(value: string | undefined) {
  const page = Number(value);

  return Number.isInteger(page) && page > 0 ? page : 1;
}

export default async function VocabularyListPage({ params, searchParams }: VocabularyListPageProps) {
  await requireUser();

  const { slug } = await params;
  const queryParams = (await searchParams) ?? {};
  const q = firstParam(queryParams.q)?.trim() ?? "";
  const difficulty = difficultyParam(firstParam(queryParams.difficulty));
  const error = firstParam(queryParams.error);
  const message = firstParam(queryParams.message);
  const partOfSpeech = firstParam(queryParams.partOfSpeech)?.trim() || "all";
  const currentPage = pageParam(firstParam(queryParams.page));

  let topics: TopicSummary[] = [];
  let states: UserVocabularyState[] = [];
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
    loadError = "Không tải được vocabulary từ API.";
  }

  if (!loadError && topic) {
    try {
      states = await listUserVocabularyStates(topic.id);
    } catch {
      stateLoadError = "Không tải được trạng thái notebook từ API.";
    }
  }

  const partOfSpeechOptions = Array.from(
    new Set(vocabularies.map((vocabulary) => vocabulary.partOfSpeech).filter(Boolean) as string[])
  ).sort((a, b) => a.localeCompare(b));

  const filteredVocabularies = filterVocabularies(vocabularies, {
    difficulty,
    partOfSpeech,
    q
  });
  const totalPages = Math.max(1, Math.ceil(filteredVocabularies.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedVocabularies = filteredVocabularies.slice((safePage - 1) * pageSize, safePage * pageSize);
  const filtersActive = Boolean(q) || difficulty !== "all" || partOfSpeech !== "all";
  const stateByVocabularyId = new Map(states.map((state) => [state.vocabularyId, state]));
  const currentHref = pageHref(slug, safePage, { difficulty, partOfSpeech, q });

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Button asChild className="mb-4 w-fit" size="sm" variant="outline">
                <Link href={routes.vocabulary}>
                  <ArrowLeft aria-hidden="true" data-icon="inline-start" />
                  Topic
                </Link>
              </Button>
              <Badge className="mb-3 gap-1.5" variant="secondary">
                <BookOpenText aria-hidden="true" data-icon="inline-start" />
                Vocabulary list
              </Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">
                {topic?.name ?? "Vocabulary"}
              </h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {topic?.description ?? "Tìm và lọc từ vựng active trong topic đang học."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Tổng từ</p>
                <p className="mt-1 text-2xl font-semibold">{vocabularies.length}</p>
              </div>
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Đang lọc</p>
                <p className="mt-1 text-2xl font-semibold">{filteredVocabularies.length}</p>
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

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SlidersHorizontal aria-hidden="true" className="size-5 text-primary" />
              Search và filter
            </CardTitle>
            <CardDescription>Lọc theo difficulty, part of speech hoặc tìm trong word và nghĩa tiếng Việt.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={`${routes.vocabulary}/${slug}`} method="get">
              <FieldGroup className="gap-4">
                <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
                  <Field>
                    <FieldLabel htmlFor="vocabulary-search">Search</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={q}
                      id="vocabulary-search"
                      maxLength={120}
                      name="q"
                      placeholder="conversation, cuộc trò chuyện..."
                      type="search"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="vocabulary-difficulty">Difficulty</FieldLabel>
                    <Select defaultValue={difficulty} name="difficulty">
                      <SelectTrigger aria-invalid={false} id="vocabulary-difficulty">
                        <SelectValue placeholder="Tất cả" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">Tất cả</SelectItem>
                          {difficultyValues.map((item) => (
                            <SelectItem key={item} value={item}>
                              {difficultyLabels[item]}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="vocabulary-part-of-speech">Part of speech</FieldLabel>
                    <Select defaultValue={partOfSpeech} name="partOfSpeech">
                      <SelectTrigger aria-invalid={false} id="vocabulary-part-of-speech">
                        <SelectValue placeholder="Tất cả" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">Tất cả</SelectItem>
                          {partOfSpeechOptions.map((item) => (
                            <SelectItem key={item} value={item}>
                              {item}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <Button className="sm:w-fit" type="submit">
                    <Search aria-hidden="true" data-icon="inline-start" />
                    Áp dụng
                  </Button>
                  {filtersActive ? (
                    <Button asChild className="sm:w-fit" variant="outline">
                      <Link href={`${routes.vocabulary}/${slug}`}>Xóa filter</Link>
                    </Button>
                  ) : null}
                </div>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        {pagedVocabularies.length ? (
          <>
            <div className="grid gap-4 lg:grid-cols-2">
              {pagedVocabularies.map((vocabulary) => (
                <VocabularyCard
                  key={vocabulary.id}
                  returnTo={currentHref}
                  state={stateByVocabularyId.get(vocabulary.id) ?? null}
                  vocabulary={vocabulary}
                />
              ))}
            </div>
            <PaginationControls
              currentPage={safePage}
              filters={{ difficulty, partOfSpeech, q }}
              slug={slug}
              totalPages={totalPages}
            />
          </>
        ) : (
          <Card className="text-center">
            <CardHeader>
              <CardTitle>{filtersActive ? "Không tìm thấy vocabulary" : "Topic chưa có vocabulary active"}</CardTitle>
              <CardDescription>
                {filtersActive
                  ? "Thử đổi keyword hoặc bỏ bớt filter để xem nhiều từ hơn."
                  : "Admin cần xuất bản vocabulary active trước khi learner bắt đầu học topic này."}
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </section>
    </AppShell>
  );
}

function filterVocabularies(
  vocabularies: Vocabulary[],
  filters: { difficulty: Difficulty | "all"; partOfSpeech: string; q: string }
) {
  const keyword = normalized(filters.q);

  return vocabularies.filter((vocabulary) => {
    const matchesKeyword =
      !keyword ||
      normalized(vocabulary.word).includes(keyword) ||
      normalized(vocabulary.meaningVi).includes(keyword);
    const matchesDifficulty = filters.difficulty === "all" || vocabulary.difficulty === filters.difficulty;
    const matchesPartOfSpeech =
      filters.partOfSpeech === "all" || normalized(vocabulary.partOfSpeech) === normalized(filters.partOfSpeech);

    return matchesKeyword && matchesDifficulty && matchesPartOfSpeech;
  });
}

function VocabularyCard({
  returnTo,
  state,
  vocabulary
}: {
  returnTo: string;
  state: UserVocabularyState | null;
  vocabulary: Vocabulary;
}) {
  const isSaved = Boolean(state?.isSaved);
  const saveAction = saveVocabularyAction.bind(null, vocabulary.id, returnTo);

  return (
    <Card className="shadow-none">
      <CardHeader className="gap-3">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <CardTitle className="break-words text-2xl">{vocabulary.word}</CardTitle>
            <CardDescription className="mt-2 break-words">
              {[vocabulary.pronunciation, vocabulary.partOfSpeech].filter(Boolean).join(" · ") || "Vocabulary"}
            </CardDescription>
          </div>
          <Badge className="w-fit shrink-0" variant="secondary">
            {difficultyLabels[vocabulary.difficulty]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Nghĩa tiếng Việt</p>
            <p className="mt-1 break-words text-lg font-semibold">{vocabulary.meaningVi}</p>
          </div>
          {vocabulary.meaningEn ? (
            <div>
              <p className="text-sm font-medium text-muted-foreground">Meaning EN</p>
              <p className="mt-1 break-words">{vocabulary.meaningEn}</p>
            </div>
          ) : null}
          {vocabulary.exampleSentence ? (
            <div className="rounded-md border border-border bg-secondary/30 p-3">
              <p className="break-words text-sm font-medium">{vocabulary.exampleSentence}</p>
              {vocabulary.exampleTranslation ? (
                <p className="mt-1 break-words text-sm text-muted-foreground">{vocabulary.exampleTranslation}</p>
              ) : null}
            </div>
          ) : null}
          <Separator />
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{state ? statusLabel(state.status) : "Chưa học"}</Badge>
            <Badge className={isSaved ? "border-emerald-200 bg-emerald-50 text-emerald-700" : ""} variant="outline">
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
          {state ? (
            <div className="rounded-md border border-border bg-secondary/20 p-3">
              <VocabularyStatusForm returnTo={returnTo} status={state.status} vocabularyId={vocabulary.id} />
            </div>
          ) : null}
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button asChild className="sm:w-fit" variant="outline">
              <Link href={routes.vocabularyDetail(vocabulary.topic.slug, vocabulary.id)}>
                Xem chi tiết
                <ArrowRight aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
            <form action={saveAction}>
              <FormSubmitButton className="w-full sm:w-fit" disabled={isSaved} pendingLabel="Đang lưu" variant="default">
                {isSaved ? (
                  <>
                    <CheckCircle2 aria-hidden="true" data-icon="inline-start" />
                    Đã lưu
                  </>
                ) : (
                  <>
                    <BookmarkPlus aria-hidden="true" data-icon="inline-start" />
                    Lưu notebook
                  </>
                )}
              </FormSubmitButton>
            </form>
          </div>
        </div>
      </CardContent>
    </Card>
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

function PaginationControls({
  currentPage,
  filters,
  slug,
  totalPages
}: {
  currentPage: number;
  filters: { difficulty: Difficulty | "all"; partOfSpeech: string; q: string };
  slug: string;
  totalPages: number;
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-between gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row">
      <p className="text-sm text-muted-foreground">
        Trang {currentPage} / {totalPages}
      </p>
      <div className="flex gap-2">
        <Button asChild={currentPage > 1} disabled={currentPage <= 1} variant="outline">
          {currentPage > 1 ? <Link href={pageHref(slug, currentPage - 1, filters)}>Trước</Link> : "Trước"}
        </Button>
        <Button asChild={currentPage < totalPages} disabled={currentPage >= totalPages} variant="outline">
          {currentPage < totalPages ? <Link href={pageHref(slug, currentPage + 1, filters)}>Sau</Link> : "Sau"}
        </Button>
      </div>
    </div>
  );
}

function pageHref(
  slug: string,
  page: number,
  filters: { difficulty: Difficulty | "all"; partOfSpeech: string; q: string }
) {
  const params = new URLSearchParams();

  if (filters.q) {
    params.set("q", filters.q);
  }

  if (filters.difficulty !== "all") {
    params.set("difficulty", filters.difficulty);
  }

  if (filters.partOfSpeech !== "all") {
    params.set("partOfSpeech", filters.partOfSpeech);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();

  return `${routes.vocabulary}/${slug}${query ? `?${query}` : ""}`;
}
