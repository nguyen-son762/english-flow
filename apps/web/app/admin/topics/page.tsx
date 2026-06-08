import Link from "next/link";
import { Layers3, Plus, Save, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import type { Topic } from "@english-flow/shared";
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
import { createTopicAction, hideTopicAction, updateTopicAction } from "@/lib/admin-topic-actions";
import { listAdminTopics } from "@/lib/admin-topics";
import { requireRole } from "@/lib/auth";
import { routes } from "@/lib/routes";

export const dynamic = "force-dynamic";

type AdminTopicsPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

type TopicStatusFilter = "all" | "active" | "hidden";
type TopicSort = "status" | "updated-desc" | "name" | "sort-order";

const pageSize = 8;

const errorMessages: Record<string, string> = {
  topic_forbidden: "Bạn không có quyền cập nhật topic.",
  topic_name_required: "Tên topic cần có ít nhất 2 ký tự.",
  topic_not_found: "Không tìm thấy topic cần cập nhật.",
  topic_save_failed: "Chưa thể lưu topic. Kiểm tra API hoặc thử lại sau.",
  topic_slug_duplicate: "Slug này đã tồn tại. Hãy chọn slug khác.",
  topic_slug_invalid: "Slug chỉ dùng chữ thường, số và dấu gạch ngang.",
  topic_sort_order_invalid: "Thứ tự hiển thị phải là số nguyên từ 0 đến 100000."
};

const infoMessages: Record<string, string> = {
  topic_created: "Topic mới đã được tạo.",
  topic_hidden: "Topic đã được ẩn khỏi learner.",
  topic_updated: "Topic đã được cập nhật."
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseTopicStatus(value: string | undefined): TopicStatusFilter {
  return value === "active" || value === "hidden" ? value : "all";
}

function parseTopicSort(value: string | undefined): TopicSort {
  return value === "updated-desc" || value === "name" || value === "sort-order" ? value : "status";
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

function filterAndSortTopics(
  topics: Topic[],
  filters: { q: string; sort: TopicSort; status: TopicStatusFilter }
) {
  const keyword = normalized(filters.q);

  return topics
    .filter((topic) => {
      const matchesKeyword =
        !keyword ||
        normalized(topic.name).includes(keyword) ||
        normalized(topic.slug).includes(keyword) ||
        normalized(topic.description).includes(keyword);
      const matchesStatus =
        filters.status === "all" ||
        (filters.status === "active" && topic.isActive) ||
        (filters.status === "hidden" && !topic.isActive);

      return matchesKeyword && matchesStatus;
    })
    .sort((first, second) => {
      if (filters.sort === "updated-desc") {
        return new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime();
      }

      if (filters.sort === "name") {
        return first.name.localeCompare(second.name, "vi-VN");
      }

      if (filters.sort === "sort-order") {
        return first.sortOrder - second.sortOrder || first.name.localeCompare(second.name, "vi-VN");
      }

      return Number(second.isActive) - Number(first.isActive) || first.sortOrder - second.sortOrder;
    });
}

function topicPageHref(filters: { q: string; sort: TopicSort; status: TopicStatusFilter }, page: number) {
  const params = new URLSearchParams();

  if (filters.q) {
    params.set("q", filters.q);
  }

  if (filters.status !== "all") {
    params.set("status", filters.status);
  }

  if (filters.sort !== "status") {
    params.set("sort", filters.sort);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();

  return `${routes.adminTopics}${query ? `?${query}` : ""}`;
}

export default async function AdminTopicsPage({ searchParams }: AdminTopicsPageProps) {
  await requireRole("admin");

  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const message = firstParam(params.message);
  const q = firstParam(params.q)?.trim() ?? "";
  const status = parseTopicStatus(firstParam(params.status));
  const sort = parseTopicSort(firstParam(params.sort));
  const page = parsePage(firstParam(params.page));
  let topics: Topic[] = [];
  let loadError: string | null = null;

  try {
    topics = await listAdminTopics();
  } catch {
    loadError = "Không tải được danh sách topic từ API.";
  }

  const activeCount = topics.filter((topic) => topic.isActive).length;
  const hiddenCount = topics.length - activeCount;
  const alertText = error ? errorMessages[error] : message ? infoMessages[message] : undefined;
  const filters = { q, sort, status };
  const filteredTopics = filterAndSortTopics(topics, filters);
  const totalPages = Math.max(1, Math.ceil(filteredTopics.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedTopics = filteredTopics.slice((safePage - 1) * pageSize, safePage * pageSize);
  const filtersActive = Boolean(q) || status !== "all" || sort !== "status";

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Badge className="mb-3 gap-1.5" variant="secondary">
                <Layers3 aria-hidden="true" className="size-3.5" />
                Admin content
              </Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">Quản lý topic</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Tạo, chỉnh sửa và ẩn topic học tập. Topic bị ẩn vẫn được giữ lại để bảo toàn nội dung đã gắn.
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
              <h2 className="text-xl font-semibold">Danh sách topic</h2>
              <p className="text-sm text-muted-foreground">
                {filteredTopics.length} / {topics.length} topic trong hệ thống
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Badge className="hidden gap-1.5 sm:inline-flex" variant="secondary">
                <SlidersHorizontal aria-hidden="true" className="size-3.5" />
                Sắp xếp theo trạng thái
              </Badge>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full sm:w-fit">
                    <Plus aria-hidden="true" data-icon="inline-start" />
                    Tạo topic
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Topic mới</DialogTitle>
                    <DialogDescription>
                      Slug có thể để trống, hệ thống sẽ tạo từ tên topic.
                    </DialogDescription>
                  </DialogHeader>
                  <form action={createTopicAction}>
                    <FieldGroup>
                      <TopicFields idPrefix="new-topic" />
                      <FormSubmitButton className="w-full sm:w-fit" pendingLabel="Đang tạo">
                        <Plus aria-hidden="true" data-icon="inline-start" />
                        Tạo topic
                      </FormSubmitButton>
                    </FieldGroup>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Card className="shadow-none">
            <form action={routes.adminTopics} method="get">
              <FieldGroup className="gap-4">
                <div className="grid gap-4 lg:grid-cols-[1fr_180px_220px]">
                  <Field>
                    <FieldLabel htmlFor="topic-search">Search</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={q}
                      id="topic-search"
                      maxLength={120}
                      name="q"
                      placeholder="Tên, slug hoặc mô tả..."
                      type="search"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="topic-status">Trạng thái</FieldLabel>
                    <Select defaultValue={status} name="status">
                      <SelectTrigger aria-invalid={false} id="topic-status">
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
                    <FieldLabel htmlFor="topic-sort">Sắp xếp</FieldLabel>
                    <Select defaultValue={sort} name="sort">
                      <SelectTrigger aria-invalid={false} id="topic-sort">
                        <SelectValue placeholder="Sắp xếp" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="status">Trạng thái, thứ tự</SelectItem>
                          <SelectItem value="sort-order">Thứ tự hiển thị</SelectItem>
                          <SelectItem value="updated-desc">Mới cập nhật</SelectItem>
                          <SelectItem value="name">Tên A-Z</SelectItem>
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
                      <Link href={routes.adminTopics}>Xóa filter</Link>
                    </Button>
                  ) : null}
                </div>
              </FieldGroup>
            </form>
          </Card>

          {pagedTopics.length ? (
            <Card className="shadow-none">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Topic</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead className="w-24">Thứ tự</TableHead>
                    <TableHead className="w-36">Trạng thái</TableHead>
                    <TableHead className="w-40">Cập nhật</TableHead>
                    <TableHead className="w-44 text-right">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagedTopics.map((topic) => (
                    <TableRow key={topic.id}>
                      <TableCell>
                        <div className="min-w-52">
                          <p className="break-words font-medium">{topic.name}</p>
                          <p className="mt-1 line-clamp-2 max-w-md break-words text-xs text-muted-foreground">
                            {topic.description || "Chưa có mô tả."}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="break-all text-muted-foreground">/{topic.slug}</TableCell>
                      <TableCell>{topic.sortOrder}</TableCell>
                      <TableCell>
                        <Badge className="w-fit" variant={topic.isActive ? "default" : "secondary"}>
                          {topic.isActive ? "Đang hiển thị" : "Đã ẩn"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{formatDateTime(topic.updatedAt)}</TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                Sửa
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Sửa topic</DialogTitle>
                                <DialogDescription>{topic.name}</DialogDescription>
                              </DialogHeader>
                              <form action={updateTopicAction.bind(null, topic.id)}>
                                <FieldGroup>
                                  <TopicFields idPrefix={`topic-${topic.id}`} topic={topic} />
                                  <FormSubmitButton className="w-full sm:w-fit" pendingLabel="Đang lưu">
                                    <Save aria-hidden="true" data-icon="inline-start" />
                                    Lưu thay đổi
                                  </FormSubmitButton>
                                </FieldGroup>
                              </form>
                            </DialogContent>
                          </Dialog>
                          {topic.isActive ? (
                            <form action={hideTopicAction.bind(null, topic.id)}>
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
              {topics.length ? "Không có topic nào khớp filter." : "Chưa có topic nào."}
            </div>
          )}
          {filteredTopics.length ? (
            <PaginationControls
              currentPage={safePage}
              hrefForPage={(nextPage) => topicPageHref(filters, nextPage)}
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

function TopicFields({ idPrefix, topic }: { idPrefix: string; topic?: Topic }) {
  const nameId = `${idPrefix}-name`;
  const slugId = `${idPrefix}-slug`;
  const descriptionId = `${idPrefix}-description`;
  const imageUrlId = `${idPrefix}-image-url`;
  const sortOrderId = `${idPrefix}-sort-order`;
  const activeId = `${idPrefix}-active`;

  return (
    <>
      <Field>
        <FieldLabel htmlFor={nameId}>Tên topic</FieldLabel>
        <Input
          aria-invalid={false}
          defaultValue={topic?.name}
          id={nameId}
          maxLength={100}
          name="name"
          placeholder="Ví dụ: Daily conversation"
          required
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={slugId}>Slug</FieldLabel>
        <Input
          aria-invalid={false}
          defaultValue={topic?.slug}
          id={slugId}
          maxLength={120}
          name="slug"
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          placeholder="daily-conversation"
          spellCheck={false}
        />
        <FieldDescription>Dùng chữ thường, số và dấu gạch ngang.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor={descriptionId}>Mô tả</FieldLabel>
        <Textarea
          aria-invalid={false}
          defaultValue={topic?.description ?? ""}
          id={descriptionId}
          maxLength={1000}
          name="description"
          placeholder="Mục tiêu học, bối cảnh hoặc ghi chú cho learner"
          rows={3}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={imageUrlId}>Ảnh đại diện</FieldLabel>
        <Input
          aria-invalid={false}
          defaultValue={topic?.imageUrl ?? ""}
          id={imageUrlId}
          maxLength={2048}
          name="imageUrl"
          placeholder="https://..."
          spellCheck={false}
          type="url"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <Field>
          <FieldLabel htmlFor={sortOrderId}>Thứ tự</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={topic?.sortOrder ?? 0}
            id={sortOrderId}
            min={0}
            name="sortOrder"
            type="number"
          />
        </Field>
        <Field className="rounded-md border border-border bg-secondary/35 p-3" orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={activeId}>Hiển thị cho learner</FieldLabel>
            <FieldDescription>Bỏ chọn để ẩn topic nhưng vẫn giữ dữ liệu.</FieldDescription>
          </FieldContent>
          <Checkbox
            aria-invalid={false}
            defaultChecked={topic?.isActive ?? true}
            id={activeId}
            name="isActive"
          />
        </Field>
      </div>
    </>
  );
}
