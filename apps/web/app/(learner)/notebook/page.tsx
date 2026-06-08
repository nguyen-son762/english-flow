import Link from "next/link";
import { BookMarked, CalendarDays, Filter, Search } from "lucide-react";
import { NotebookItemCreateDialog, NotebookItemDeleteDialog, NotebookItemEditDialog } from "@/components/notebook-item-dialogs";
import { AppShell } from "@/components/layout/app-shell";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApiRequestError } from "@/lib/api-client";
import { requireUser } from "@/lib/auth";
import { listNotebookItems } from "@/lib/notebook";
import {
  notebookItemTypes,
  notebookSourceTypes,
  type NotebookItem,
  type NotebookItemType,
  type NotebookListFilters,
  type NotebookSourceType
} from "@/lib/notebook-types";
import { routes } from "@/lib/routes";

export const dynamic = "force-dynamic";

type NotebookPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const typeLabels: Record<NotebookItemType, string> = {
  expression: "Expression",
  note: "Note",
  sentence: "Sentence",
  word: "Word"
};

const sourceLabels: Record<NotebookSourceType, string> = {
  listening: "Listening",
  manual: "Manual",
  reading: "Reading",
  vocabulary: "Vocabulary"
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function NotebookPage({ searchParams }: NotebookPageProps) {
  await requireUser();

  const queryParams = (await searchParams) ?? {};
  const filters = filtersFromSearchParams(queryParams);
  const message = firstParam(queryParams.message);
  const error = firstParam(queryParams.error);
  const currentHref = notebookHref(filters);
  let items: NotebookItem[] = [];
  let loadError: string | null = null;

  try {
    items = await listNotebookItems(filters);
  } catch (requestError) {
    loadError = notebookLoadError(requestError);
  }

  const hasFilters = Boolean(
    filters.q ||
      filters.tag ||
      filters.createdFrom ||
      filters.createdTo ||
      (filters.type && filters.type !== "all") ||
      (filters.sourceType && filters.sourceType !== "all")
  );
  const manualCount = items.filter((item) => item.sourceType === "manual").length;
  const sourcedCount = items.length - manualCount;

  return (
    <AppShell>
      <section className="flex flex-col gap-6">
        <div className="color-wash rounded-lg border border-border p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <Badge className="mb-3 gap-1.5" variant="secondary">
                <BookMarked aria-hidden="true" data-icon="inline-start" />
                Personal notebook
              </Badge>
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">Notebook cá nhân</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Tìm lại từ, câu, expression và note đã lưu trong quá trình học.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:items-center">
              <NotebookItemCreateDialog returnTo={currentHref} />
              <Button asChild variant="outline">
                <Link href={routes.vocabulary}>Mở vocabulary</Link>
              </Button>
            </div>
          </div>
        </div>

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
        {loadError ? (
          <Alert className="border-amber-300 bg-amber-50 text-amber-900">
            <AlertDescription>{loadError}</AlertDescription>
          </Alert>
        ) : null}

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter aria-hidden="true" className="size-5 text-primary" />
              Search và filter
            </CardTitle>
            <CardDescription>Lọc theo type, source, tag hoặc khoảng ngày tạo.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={routes.notebook} method="get">
              <FieldGroup>
                <div className="grid gap-4 lg:grid-cols-[1fr_160px_170px]">
                  <Field>
                    <FieldLabel htmlFor="notebook-search">Search</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={filters.q ?? ""}
                      id="notebook-search"
                      maxLength={120}
                      name="q"
                      placeholder="content, meaning, note..."
                      type="search"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="notebook-type">Type</FieldLabel>
                    <Select defaultValue={filters.type ?? "all"} name="type">
                      <SelectTrigger aria-invalid={false} id="notebook-type">
                        <SelectValue placeholder="Tất cả" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">Tất cả</SelectItem>
                          {notebookItemTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {typeLabels[type]}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="notebook-source">Source</FieldLabel>
                    <Select defaultValue={filters.sourceType ?? "all"} name="sourceType">
                      <SelectTrigger aria-invalid={false} id="notebook-source">
                        <SelectValue placeholder="Tất cả" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">Tất cả</SelectItem>
                          {notebookSourceTypes.map((sourceType) => (
                            <SelectItem key={sourceType} value={sourceType}>
                              {sourceLabels[sourceType]}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
                <div className="grid gap-4 lg:grid-cols-[1fr_180px_180px]">
                  <Field>
                    <FieldLabel htmlFor="notebook-tag">Tag</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={filters.tag ?? ""}
                      id="notebook-tag"
                      maxLength={80}
                      name="tag"
                      placeholder="ielts"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="notebook-created-from">Từ ngày</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={filters.createdFrom ?? ""}
                      id="notebook-created-from"
                      name="createdFrom"
                      type="date"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="notebook-created-to">Đến ngày</FieldLabel>
                    <Input
                      aria-invalid={false}
                      defaultValue={filters.createdTo ?? ""}
                      id="notebook-created-to"
                      name="createdTo"
                      type="date"
                    />
                  </Field>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <Button className="sm:w-fit" type="submit">
                    <Search aria-hidden="true" data-icon="inline-start" />
                    Áp dụng
                  </Button>
                  {hasFilters ? (
                    <Button asChild className="sm:w-fit" variant="outline">
                      <Link href={routes.notebook}>Xóa filter</Link>
                    </Button>
                  ) : null}
                </div>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        {!loadError ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <Metric label="Tổng item" value={items.length} />
            <Metric label="Manual" value={manualCount} />
            <Metric label="Từ nguồn học" value={sourcedCount} />
          </div>
        ) : null}

        {!loadError && items.length ? (
          <NotebookTable currentHref={currentHref} items={items} />
        ) : null}

        {!loadError && !items.length ? (
          <Empty className="border border-border bg-card">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <BookMarked aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{hasFilters ? "Không tìm thấy notebook item" : "Notebook đang trống"}</EmptyTitle>
              <EmptyDescription>
                {hasFilters
                  ? "Thử đổi keyword, source hoặc khoảng ngày để mở rộng kết quả."
                  : "Lưu vocabulary hoặc thêm item thủ công để bắt đầu xây notebook cá nhân."}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <NotebookItemCreateDialog returnTo={currentHref} />
            </EmptyContent>
          </Empty>
        ) : null}
      </section>
    </AppShell>
  );
}

function NotebookTable({ currentHref, items }: { currentHref: string; items: NotebookItem[] }) {
  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Danh sách notebook</CardTitle>
        <CardDescription>Mỗi item luôn được scope theo user hiện tại từ API.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Content</TableHead>
              <TableHead>Type/source</TableHead>
              <TableHead>Meaning / note</TableHead>
              <TableHead>Tags</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="max-w-[240px]">
                  <p className="break-words font-medium">{item.content}</p>
                  {item.example ? <p className="mt-1 line-clamp-2 text-muted-foreground">{item.example}</p> : null}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{typeLabels[item.type]}</Badge>
                    <Badge variant="outline">{sourceLabels[item.sourceType]}</Badge>
                  </div>
                </TableCell>
                <TableCell className="max-w-[260px]">
                  {item.meaning ? <p className="break-words">{item.meaning}</p> : null}
                  {item.note ? <p className="mt-1 line-clamp-2 text-muted-foreground">{item.note}</p> : null}
                  {!item.meaning && !item.note ? <span className="text-muted-foreground">Chưa có</span> : null}
                </TableCell>
                <TableCell>
                  <div className="flex max-w-[220px] flex-wrap gap-1.5">
                    {item.tags.length ? (
                      item.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground">Không có</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <CalendarDays aria-hidden="true" className="size-4" />
                    {formatDate(item.updatedAt)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <NotebookItemEditDialog item={item} returnTo={currentHref} />
                    <NotebookItemDeleteDialog item={item} returnTo={currentHref} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="motion-card rounded-lg border border-border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function filtersFromSearchParams(params: Record<string, string | string[] | undefined>): NotebookListFilters {
  const type = typeParam(firstParam(params.type));
  const sourceType = sourceTypeParam(firstParam(params.sourceType));

  return {
    createdFrom: firstParam(params.createdFrom)?.trim() || undefined,
    createdTo: firstParam(params.createdTo)?.trim() || undefined,
    q: firstParam(params.q)?.trim() || undefined,
    sourceType,
    tag: firstParam(params.tag)?.trim() || undefined,
    type
  };
}

function typeParam(value: string | undefined): NotebookItemType | "all" {
  return notebookItemTypes.includes(value as NotebookItemType) ? (value as NotebookItemType) : "all";
}

function sourceTypeParam(value: string | undefined): NotebookSourceType | "all" {
  return notebookSourceTypes.includes(value as NotebookSourceType) ? (value as NotebookSourceType) : "all";
}

function notebookHref(filters: NotebookListFilters) {
  const params = new URLSearchParams();

  appendFilter(params, "q", filters.q);
  appendFilter(params, "tag", filters.tag);
  appendFilter(params, "createdFrom", filters.createdFrom);
  appendFilter(params, "createdTo", filters.createdTo);

  if (filters.type && filters.type !== "all") {
    params.set("type", filters.type);
  }

  if (filters.sourceType && filters.sourceType !== "all") {
    params.set("sourceType", filters.sourceType);
  }

  const query = params.toString();

  return `${routes.notebook}${query ? `?${query}` : ""}`;
}

function appendFilter(params: URLSearchParams, key: string, value: string | undefined) {
  if (value) {
    params.set(key, value);
  }
}

function notebookLoadError(error: unknown) {
  if (error instanceof ApiRequestError) {
    if (error.status === 404) {
      return "API notebook chưa sẵn sàng. Frontend đã nối contract /api/notebook và đang chờ backend worker triển khai.";
    }

    if (error.status === 401 || error.status === 403) {
      return "Bạn cần đăng nhập lại để xem notebook cá nhân.";
    }
  }

  return "Không tải được notebook từ API.";
}

function messageLabel(message: string) {
  const labels: Record<string, string> = {
    notebook_created: "Đã thêm notebook item.",
    notebook_deleted: "Đã xóa notebook item.",
    notebook_updated: "Đã cập nhật notebook item."
  };

  return labels[message] ?? "Thao tác đã hoàn tất.";
}

function errorLabel(error: string) {
  const labels: Record<string, string> = {
    notebook_action_failed: "Không xử lý được thao tác notebook.",
    notebook_api_missing: "API notebook chưa sẵn sàng.",
    notebook_content_required: "Content không được để trống.",
    notebook_forbidden: "Bạn cần đăng nhập lại để thao tác notebook.",
    notebook_type_invalid: "Type notebook không hợp lệ.",
    notebook_validation_failed: "Dữ liệu notebook chưa hợp lệ."
  };

  return labels[error] ?? "Không xử lý được thao tác.";
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}
