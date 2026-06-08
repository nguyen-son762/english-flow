"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createNotebookItemAction, deleteNotebookItemAction, updateNotebookItemAction } from "@/lib/notebook-actions";
import {
  notebookItemTypes,
  type NotebookItem,
  type NotebookItemType,
  type NotebookSourceType
} from "@/lib/notebook-types";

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

type NotebookItemCreateDialogProps = {
  returnTo: string;
};

type NotebookItemEditDialogProps = {
  item: NotebookItem;
  returnTo: string;
};

type NotebookItemDeleteDialogProps = {
  item: NotebookItem;
  returnTo: string;
};

export function NotebookItemCreateDialog({ returnTo }: NotebookItemCreateDialogProps) {
  const action = createNotebookItemAction.bind(null, returnTo);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus aria-hidden="true" data-icon="inline-start" />
          Thêm item
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Thêm notebook item</DialogTitle>
          <DialogDescription>Tạo ghi chú thủ công trong notebook cá nhân.</DialogDescription>
        </DialogHeader>
        <NotebookItemForm action={action} mode="create" />
      </DialogContent>
    </Dialog>
  );
}

export function NotebookItemEditDialog({ item, returnTo }: NotebookItemEditDialogProps) {
  const action = updateNotebookItemAction.bind(null, item.id, returnTo);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Pencil aria-hidden="true" data-icon="inline-start" />
          Sửa
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Sửa notebook item</DialogTitle>
          <DialogDescription>
            {item.sourceType === "manual"
              ? "Cập nhật nội dung ghi chú thủ công."
              : `Item từ ${sourceLabels[item.sourceType]} chỉ chỉnh meaning, example, note và tags.`}
          </DialogDescription>
        </DialogHeader>
        <NotebookItemForm action={action} item={item} mode="edit" />
      </DialogContent>
    </Dialog>
  );
}

export function NotebookItemDeleteDialog({ item, returnTo }: NotebookItemDeleteDialogProps) {
  const action = deleteNotebookItemAction.bind(null, item.id, returnTo);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Trash2 aria-hidden="true" data-icon="inline-start" />
          Xóa
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Xóa notebook item</DialogTitle>
          <DialogDescription>
            Item sẽ bị gỡ khỏi notebook cá nhân. Dữ liệu nguồn như vocabulary hoặc reading không bị thay đổi.
          </DialogDescription>
        </DialogHeader>
        <form action={action}>
          <FieldGroup>
            <Field>
              <FieldLabel>Item</FieldLabel>
              <div className="rounded-md border border-border bg-secondary/30 p-3 text-sm">
                <p className="font-medium">{item.content}</p>
                {item.meaning ? <p className="mt-1 text-muted-foreground">{item.meaning}</p> : null}
              </div>
            </Field>
            <DialogFooter>
              <FormSubmitButton pendingLabel="Đang xóa" variant="destructive">
                <Trash2 aria-hidden="true" data-icon="inline-start" />
                Xóa item
              </FormSubmitButton>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function NotebookItemForm({
  action,
  item,
  mode
}: {
  action: (formData: FormData) => void;
  item?: NotebookItem;
  mode: "create" | "edit";
}) {
  const sourceLocked = mode === "edit" && item?.sourceType !== "manual";
  const type = item?.type ?? "word";
  const contentId = mode === "create" ? "notebook-content-create" : `notebook-content-${item?.id}`;
  const typeId = mode === "create" ? "notebook-type-create" : `notebook-type-${item?.id}`;

  return (
    <form action={action}>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <Field data-disabled={sourceLocked || undefined}>
            <FieldLabel htmlFor={typeId}>Type</FieldLabel>
            {sourceLocked ? (
              <>
                <Input aria-invalid={false} disabled id={typeId} value={typeLabels[type]} />
                <input name="type" type="hidden" value={type} />
              </>
            ) : (
              <Select defaultValue={type} name="type">
                <SelectTrigger aria-invalid={false} id={typeId}>
                  <SelectValue placeholder="Chọn type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {notebookItemTypes.map((option) => (
                      <SelectItem key={option} value={option}>
                        {typeLabels[option]}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </Field>
          <Field data-disabled={sourceLocked || undefined}>
            <FieldLabel htmlFor={contentId}>Content</FieldLabel>
            <Input
              aria-invalid={false}
              defaultValue={item?.content ?? ""}
              disabled={sourceLocked}
              id={contentId}
              maxLength={500}
              name={sourceLocked ? undefined : "content"}
              required
            />
            {sourceLocked ? <input name="content" type="hidden" value={item?.content ?? ""} /> : null}
            <FieldDescription>Nội dung chính không được để trống.</FieldDescription>
            <FieldError />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor={`${contentId}-meaning`}>Meaning</FieldLabel>
          <Textarea
            aria-invalid={false}
            defaultValue={item?.meaning ?? ""}
            id={`${contentId}-meaning`}
            maxLength={1200}
            name="meaning"
            rows={3}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${contentId}-example`}>Example</FieldLabel>
          <Textarea
            aria-invalid={false}
            defaultValue={item?.example ?? ""}
            id={`${contentId}-example`}
            maxLength={1200}
            name="example"
            rows={3}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${contentId}-note`}>Note</FieldLabel>
          <Textarea
            aria-invalid={false}
            defaultValue={item?.note ?? ""}
            id={`${contentId}-note`}
            maxLength={1200}
            name="note"
            rows={3}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${contentId}-tags`}>Tags</FieldLabel>
          <Input
            aria-invalid={false}
            defaultValue={item?.tags.join(", ") ?? ""}
            id={`${contentId}-tags`}
            maxLength={240}
            name="tags"
            placeholder="ielts, travel, speaking"
          />
          <FieldDescription>Phân tách nhiều tag bằng dấu phẩy.</FieldDescription>
        </Field>
        <DialogFooter>
          <FormSubmitButton pendingLabel={mode === "create" ? "Đang thêm" : "Đang lưu"}>
            {mode === "create" ? (
              <>
                <Plus aria-hidden="true" data-icon="inline-start" />
                Thêm item
              </>
            ) : (
              <>
                <Pencil aria-hidden="true" data-icon="inline-start" />
                Lưu thay đổi
              </>
            )}
          </FormSubmitButton>
        </DialogFooter>
      </FieldGroup>
    </form>
  );
}
