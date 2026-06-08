import Link from "next/link";
import { BookOpenText, Plus, Save, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import type { Difficulty, Topic, Vocabulary } from "@english-flow/shared";
import { difficultyValues } from "@english-flow/shared";
import { AppShell } from "@/components/layout/app-shell";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { createVocabularyAction, hideVocabularyAction, updateVocabularyAction } from "@/lib/admin-vocabulary-actions";
import { listAdminVocabularies } from "@/lib/admin-vocabularies";
import { listAdminTopics } from "@/lib/admin-topics";
import { requireRole } from "@/lib/auth";
import { routes } from "@/lib/routes";

export const dynamic = "force-dynamic";

type AdminVocabulariesPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

type VocabularyStatusFilter = "all" | "active" | "hidden";
type VocabularySort = "topic" | "updated-desc" | "word" | "difficulty";

const pageSize = 10;

const errorMessages: Record<string, string> = {
  vocabulary_difficulty_invalid: "Difficulty không hợp lệ.",
  vocabulary_duplicate: "Từ này đã tồn tại trong topic đã chọn.",
  vocabulary_forbidden: "Bạn không có quyền cập nhật vocabulary.",
  vocabulary_meaning_required: "Nghĩa tiếng Việt là bắt buộc.",
  vocabulary_not_found: "Không tìm thấy vocabulary hoặc topic cần cập nhật.",
  vocabulary_save_failed: "Chưa thể lưu vocabulary. Kiểm tra API hoặc thử lại sau.",
  vocabulary_topic_required: "Cần chọn topic cho vocabulary.",
  vocabulary_word_required: "Word là bắt buộc."
};

const infoMessages: Record<string, string> = {
  vocabulary_created: "Vocabulary mới đã được tạo.",
  vocabulary_hidden: "Vocabulary đã được ẩn khỏi learner.",
  vocabulary_updated: "Vocabulary đã được cập nhật."
};

const difficultyLabels: Record<Difficulty, string> = {
  advanced: "Advanced",
  beginner: "Beginner",
  intermediate: "Intermediate"
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseVocabularyStatus(value: string | undefined): VocabularyStatusFilter {
  return value === "active" || value === "hidden" ? value : "all";
}

function parseVocabularySort(value: string | undefined): VocabularySort {
  return value === "updated-desc" || value === "word" || value === "difficulty" ? value : "topic";
}

function parseDifficulty(value: string | undefined): Difficulty | "all" {
  return difficultyValues.includes(value as Difficulty) ? (value as Difficulty) : "all";
}

function parsePage(value: string | undefined) {
  const page = Number.parseInt(value ?? "", 10);

  return Number.isFinite(page) && page > 0 ? page : 1;
}

function normalized(value: string | null | undefined) {
  return (value ?? "").trim().toLocaleLowerCase("vi-VN");
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(value));
}

function filterAndSortVocabularies(
  vocabularies: Vocabulary[],
  filters: {
    difficulty: Difficulty | "all";
    q: string;
    sort: VocabularySort;
    status: VocabularyStatusFilter;
    topicId: string;
  }
) {
  const keyword = normalized(filters.q);

  return vocabularies
    .filter((vocabulary) => {
      const matchesKeyword =
        !keyword ||
        normalized(vocabulary.word).includes(keyword) ||
        normalized(vocabulary.meaningVi).includes(keyword) ||
        normalized(vocabulary.meaningEn).includes(keyword) ||
        normalized(vocabulary.partOfSpeech).includes(keyword);
      const matchesStatus =
        filters.status === "all" ||
        (filters.status === "active" && vocabulary.isActive) ||
        (filters.status === "hidden" && !vocabulary.isActive);
      const matchesTopic = filters.topicId === "all" || vocabulary.topicId === filters.topicId;
      const matchesDifficulty = filters.difficulty === "all" || vocabulary.difficulty === filters.difficulty;

      return matchesKeyword && matchesStatus && matchesTopic && matchesDifficulty;
    })
    .sort((first, second) => {
      if (filters.sort === "updated-desc") {
        return new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime();
      }

      if (filters.sort === "word") {
        return first.word.localeCompare(second.word, "vi-VN");
      }

      if (filters.sort === "difficulty") {
        return (
          difficultyValues.indexOf(first.difficulty) - difficultyValues.indexOf(second.difficulty) ||
          first.word.localeCompare(second.word, "vi-VN")
        );
      }

      return (
        first.topic.name.localeCompare(second.topic.name, "vi-VN") ||
        Number(second.isActive) - Number(first.isActive) ||
        first.word.localeCompare(second.word, "vi-VN")
      );
    });
}

function vocabularyPageHref(
  filters: {
    difficulty: Difficulty | "all";
    q: string;
    sort: VocabularySort;
    status: VocabularyStatusFilter;
    topicId: string;
  },
  page: number
) {
  const params = new URLSearchParams();

  if (filters.q) {
    params.set("q", filters.q);
  }

  if (filters.topicId !== "all") {
    params.set("topicId", filters.topicId);
  }

  if (filters.difficulty !== "all") {
    params.set("difficulty", filters.difficulty);
  }

  if (filters.status !== "all") {
    params.set("status", filters.status);
  }

  if (filters.sort !== "topic") {
    params.set("sort", filters.sort);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();

  return `${routes.adminVocabularies}${query ? `?${query}` : ""}`;
}

export default async function AdminVocabulariesPage({ searchParams }: AdminVocabulariesPageProps) {
  await requireRole("admin");

  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const message = firstParam(params.message);
  const q = firstParam(params.q)?.trim() ?? "";
  const topicId = firstParam(params.topicId) ?? "all";
  const difficulty = parseDifficulty(firstParam(params.difficulty));
  const status = parseVocabularyStatus(firstParam(params.status));
  const sort = parseVocabularySort(firstParam(params.sort));
  const page = parsePage(firstParam(params.page));
  let topics: Topic[] = [];
  let vocabularies: Vocabulary[] = [];
  let loadError: string | null = null;

  try {
    [topics, vocabularies] = await Promise.all([listAdminTopics(), listAdminVocabularies()]);
  } catch {
    loadError = "Không tải được dữ liệu vocabulary từ API.";
  }

  const activeCount = vocabularies.filter((vocabulary) => vocabulary.isActive).length;
  const hiddenCount = vocabularies.length - activeCount;
  const alertText = error ? errorMessages[error] : message ? infoMessages[message] : undefined;
  const safeTopicId = topicId === "all" || topics.some((topic) => topic.id === topicId) ? topicId : "all";
  const filters = { difficulty, q, sort, status, topicId: safeTopicId };
  const filteredVocabularies = filterAndSortVocabularies(vocabularies, filters);
  const totalPages = Math.max(1, Math.ceil(filteredVocabularies.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedVocabularies = filteredVocabularies.slice((safePage - 1) * pageSize, safePage * pageSize);
  const filtersActive =
    Boolean(q) || safeTopicId !== "all" || difficulty !== "all" || status !== "all" || sort !== "topic";

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Badge className="mb-3 gap-1.5" variant="secondary">
                <BookOpenText aria-hidden="true" className="size-3.5" />
                Admin vocabulary
              </Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">Quản lý vocabulary</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Tạo, chỉnh sửa và ẩn từ vựng theo topic. Vocabulary bị ẩn vẫn giữ lại để không làm mất tiến độ học.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Đang hiển thị</p>
                <p className="mt-1 text-2xl font-semibold">{activeCount}</p>
              </div>
              <div className="motion-card rounded-md border border-border bg-white/72 px-4 py-3">
                <p className="text-muted-foreground">Đã ẩn</p>
                <p className="mt-1 text-2xl font-semibold">{hiddenCount}</p>
              </div>
            </div>
          </div>
        </div>

        {alertText ? (
          <Alert className={error ? "border-destructive/40 text-destructive" : undefined}>
            <AlertDescription>{alertText}</AlertDescription>
          </Alert>
        ) : null}
        {loadError ? (
          <Alert className="border-destructive/40 text-destructive">
            <AlertDescription>{loadError}</AlertDescription>
          </Alert>
        ) : null}

        <div className="flex flex-col gap-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold">Danh sách vocabulary</h2>
              <p className="text-sm text-muted-foreground">
                {filteredVocabularies.length} / {vocabularies.length} từ trong hệ thống
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Badge className="hidden gap-1.5 sm:inline-flex" variant="secondary">
                <SlidersHorizontal aria-hidden="true" className="size-3.5" />
                Theo topic và trạng thái
              </Badge>
              {topics.length ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full sm:w-fit">
                      <Plus aria-hidden="true" data-icon="inline-start" />
                      Tạo vocabulary
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>Vocabulary mới</DialogTitle>
                      <DialogDescription>
                        Word và nghĩa tiếng Việt là bắt buộc. Mỗi topic không được trùng word.
                      </DialogDescription>
                    </DialogHeader>
                    <form action={createVocabularyAction}>
                      <FieldGroup>
                        <VocabularyFields idPrefix="new-vocabulary" topics={topics} />
                        <FormSubmitButton className="w-full sm:w-fit" pendingLabel="Đang tạo">
                          <Plus aria-hidden="true" data-icon="inline-start" />
                          Tạo vocabulary
                        </FormSubmitButton>
                      </FieldGroup>
                    </form>
                  </DialogContent>
                </Dialog>
              ) : null}
            </div>
          </div>

          {!topics.length ? (
            <Alert>
              <AlertDescription>Cần tạo topic trước khi thêm vocabulary.</AlertDescription>
            </Alert>
          ) : null}

          <Card className="shadow-none">
            <form action={routes.adminVocabularies} method="get">
              <FieldGroup className="gap-4">
                <div className="grid gap-4 xl:grid-cols-[1fr_220px_180px_180px_220px]">
                  <Field>
                    <FieldLabel htmlFor="vocabulary-search">Search</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={q}
                      id="vocabulary-search"
                      maxLength={120}
                      name="q"
                      placeholder="Word, nghĩa, part of speech..."
                      type="search"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="vocabulary-topic">Topic</FieldLabel>
                    <Select defaultValue={safeTopicId} name="topicId">
                      <SelectTrigger aria-invalid={false} id="vocabulary-topic">
                        <SelectValue placeholder="Tất cả topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">Tất cả topic</SelectItem>
                          {topics.map((topic) => (
                            <SelectItem key={topic.id} value={topic.id}>
                              {topic.name}{topic.isActive ? "" : " · đã ẩn"}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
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
                    <FieldLabel htmlFor="vocabulary-status">Trạng thái</FieldLabel>
                    <Select defaultValue={status} name="status">
                      <SelectTrigger aria-invalid={false} id="vocabulary-status">
                        <SelectValue placeholder="Tất cả" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">Tất cả</SelectItem>
                          <SelectItem value="active">Đang hiển thị</SelectItem>
                          <SelectItem value="hidden">Đã ẩn</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="vocabulary-sort">Sắp xếp</FieldLabel>
                    <Select defaultValue={sort} name="sort">
                      <SelectTrigger aria-invalid={false} id="vocabulary-sort">
                        <SelectValue placeholder="Sắp xếp" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="topic">Topic, trạng thái</SelectItem>
                          <SelectItem value="updated-desc">Mới cập nhật</SelectItem>
                          <SelectItem value="word">Word A-Z</SelectItem>
                          <SelectItem value="difficulty">Difficulty</SelectItem>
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
                      <Link href={routes.adminVocabularies}>Xóa filter</Link>
                    </Button>
                  ) : null}
                </div>
              </FieldGroup>
            </form>
          </Card>

          {pagedVocabularies.length ? (
            <Card className="shadow-none">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Word</TableHead>
                    <TableHead>Topic</TableHead>
                    <TableHead className="w-32">Difficulty</TableHead>
                    <TableHead>Meaning VI</TableHead>
                    <TableHead className="w-36">Trạng thái</TableHead>
                    <TableHead className="w-40">Cập nhật</TableHead>
                    <TableHead className="w-44 text-right">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagedVocabularies.map((vocabulary) => (
                    <TableRow key={vocabulary.id}>
                      <TableCell>
                        <div className="min-w-40">
                          <p className="break-words font-medium">{vocabulary.word}</p>
                          <p className="mt-1 break-words text-xs text-muted-foreground">
                            {[vocabulary.pronunciation, vocabulary.partOfSpeech].filter(Boolean).join(" · ") ||
                              "Vocabulary"}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="min-w-40">
                          <p className="break-words">{vocabulary.topic.name}</p>
                          <p className="mt-1 break-all text-xs text-muted-foreground">/{vocabulary.topic.slug}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{difficultyLabels[vocabulary.difficulty]}</Badge>
                      </TableCell>
                      <TableCell>
                        <p className="line-clamp-2 min-w-56 max-w-md break-words text-muted-foreground">
                          {vocabulary.meaningVi}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge className="w-fit" variant={vocabulary.isActive ? "default" : "secondary"}>
                          {vocabulary.isActive ? "Đang hiển thị" : "Đã ẩn"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDateTime(vocabulary.updatedAt)}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                Sửa
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-w-3xl">
                              <DialogHeader>
                                <DialogTitle>Sửa vocabulary</DialogTitle>
                                <DialogDescription>
                                  {vocabulary.word} · {vocabulary.topic.name}
                                </DialogDescription>
                              </DialogHeader>
                              <form action={updateVocabularyAction.bind(null, vocabulary.id)}>
                                <FieldGroup>
                                  <VocabularyFields
                                    idPrefix={`vocabulary-${vocabulary.id}`}
                                    topics={topics}
                                    vocabulary={vocabulary}
                                  />
                                  <FormSubmitButton className="w-full sm:w-fit" pendingLabel="Đang lưu">
                                    <Save aria-hidden="true" data-icon="inline-start" />
                                    Lưu thay đổi
                                  </FormSubmitButton>
                                </FieldGroup>
                              </form>
                            </DialogContent>
                          </Dialog>
                          {vocabulary.isActive ? (
                            <form action={hideVocabularyAction.bind(null, vocabulary.id)}>
                              <FormSubmitButton pendingLabel="Đang ẩn" size="sm" variant="outline">
                                <Trash2 aria-hidden="true" data-icon="inline-start" />
                                Ẩn
                              </FormSubmitButton>
                            </form>
                          ) : null}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          ) : (
            <div className="rounded-lg border border-dashed border-border p-8 text-center text-muted-foreground">
              {vocabularies.length ? "Không có vocabulary nào khớp filter." : "Chưa có vocabulary nào."}
            </div>
          )}
          {filteredVocabularies.length ? (
            <PaginationControls
              currentPage={safePage}
              hrefForPage={(nextPage) => vocabularyPageHref(filters, nextPage)}
              totalPages={totalPages}
            />
          ) : null}
        </div>
      </section>
    </AppShell>
  );
}

function PaginationControls({
  currentPage,
  hrefForPage,
  totalPages
}: {
  currentPage: number;
  hrefForPage: (page: number) => string;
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
          {currentPage > 1 ? <Link href={hrefForPage(currentPage - 1)}>Trước</Link> : "Trước"}
        </Button>
        <Button asChild={currentPage < totalPages} disabled={currentPage >= totalPages} variant="outline">
          {currentPage < totalPages ? <Link href={hrefForPage(currentPage + 1)}>Sau</Link> : "Sau"}
        </Button>
      </div>
    </div>
  );
}

function VocabularyFields({
  idPrefix,
  topics,
  vocabulary
}: {
  idPrefix: string;
  topics: Topic[];
  vocabulary?: Vocabulary;
}) {
  const topicId = `${idPrefix}-topic`;
  const wordId = `${idPrefix}-word`;
  const pronunciationId = `${idPrefix}-pronunciation`;
  const partOfSpeechId = `${idPrefix}-part-of-speech`;
  const meaningViId = `${idPrefix}-meaning-vi`;
  const meaningEnId = `${idPrefix}-meaning-en`;
  const exampleSentenceId = `${idPrefix}-example-sentence`;
  const exampleTranslationId = `${idPrefix}-example-translation`;
  const audioUrlId = `${idPrefix}-audio-url`;
  const imageUrlId = `${idPrefix}-image-url`;
  const difficultyId = `${idPrefix}-difficulty`;
  const activeId = `${idPrefix}-active`;

  return (
    <>
      <Field>
        <FieldLabel htmlFor={topicId}>Topic</FieldLabel>
        <Select defaultValue={vocabulary?.topicId ?? topics[0]?.id} name="topicId">
          <SelectTrigger aria-invalid={false} id={topicId}>
            <SelectValue placeholder="Chọn topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {topics.map((topic) => (
                <SelectItem key={topic.id} value={topic.id}>
                  {topic.name}{topic.isActive ? "" : " · đã ẩn"}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field>
          <FieldLabel htmlFor={wordId}>Word</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={vocabulary?.word}
            id={wordId}
            maxLength={255}
            name="word"
            placeholder="conversation"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={pronunciationId}>Pronunciation</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={vocabulary?.pronunciation ?? ""}
            id={pronunciationId}
            maxLength={255}
            name="pronunciation"
            placeholder="/ˌkɑːn.vɚˈseɪ.ʃən/"
          />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field>
          <FieldLabel htmlFor={partOfSpeechId}>Part of speech</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={vocabulary?.partOfSpeech ?? ""}
            id={partOfSpeechId}
            maxLength={50}
            name="partOfSpeech"
            placeholder="noun"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={difficultyId}>Difficulty</FieldLabel>
          <Select defaultValue={vocabulary?.difficulty ?? "beginner"} name="difficulty">
            <SelectTrigger aria-invalid={false} id={difficultyId}>
              <SelectValue placeholder="Chọn difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {difficultyValues.map((difficulty) => (
                  <SelectItem key={difficulty} value={difficulty}>
                    {difficultyLabels[difficulty]}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Field>
        <FieldLabel htmlFor={meaningViId}>Meaning VI</FieldLabel>
        <Textarea
          aria-invalid={false}
          defaultValue={vocabulary?.meaningVi}
          id={meaningViId}
          maxLength={4000}
          name="meaningVi"
          placeholder="Cuộc trò chuyện"
          required
          rows={2}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={meaningEnId}>Meaning EN</FieldLabel>
        <Textarea
          aria-invalid={false}
          defaultValue={vocabulary?.meaningEn ?? ""}
          id={meaningEnId}
          maxLength={4000}
          name="meaningEn"
          placeholder="An informal talk between people"
          rows={2}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={exampleSentenceId}>Example sentence</FieldLabel>
        <Textarea
          aria-invalid={false}
          defaultValue={vocabulary?.exampleSentence ?? ""}
          id={exampleSentenceId}
          maxLength={4000}
          name="exampleSentence"
          placeholder="We had a short conversation before class."
          rows={2}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={exampleTranslationId}>Example translation</FieldLabel>
        <Textarea
          aria-invalid={false}
          defaultValue={vocabulary?.exampleTranslation ?? ""}
          id={exampleTranslationId}
          maxLength={4000}
          name="exampleTranslation"
          placeholder="Chúng tôi trò chuyện ngắn trước giờ học."
          rows={2}
        />
      </Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field>
          <FieldLabel htmlFor={audioUrlId}>Audio URL</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={vocabulary?.audioUrl ?? ""}
            id={audioUrlId}
            maxLength={2048}
            name="audioUrl"
            placeholder="https://..."
            type="url"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={imageUrlId}>Image URL</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={vocabulary?.imageUrl ?? ""}
            id={imageUrlId}
            maxLength={2048}
            name="imageUrl"
            placeholder="https://..."
            type="url"
          />
        </Field>
      </div>
      <Field className="rounded-md border border-border bg-secondary/35 p-3" orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor={activeId}>Hiển thị cho learner</FieldLabel>
          <FieldDescription>Bỏ chọn để ẩn vocabulary nhưng vẫn giữ tiến độ user.</FieldDescription>
        </FieldContent>
        <Checkbox aria-invalid={false} defaultChecked={vocabulary?.isActive ?? true} id={activeId} name="isActive" />
      </Field>
    </>
  );
}
