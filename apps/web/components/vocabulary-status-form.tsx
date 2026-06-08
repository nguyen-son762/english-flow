import type { UserVocabularyStatus } from "@english-flow/shared";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateVocabularyStatusAction } from "@/lib/user-vocabulary-actions";

const statusOptions: Array<{ label: string; value: UserVocabularyStatus }> = [
  { label: "Mới lưu", value: "new" },
  { label: "Đang học", value: "learning" },
  { label: "Đã nhớ", value: "remembered" },
  { label: "Cần ôn", value: "review" }
];

type VocabularyStatusFormProps = {
  returnTo: string;
  status: UserVocabularyStatus;
  vocabularyId: string;
};

export function VocabularyStatusForm({ returnTo, status, vocabularyId }: VocabularyStatusFormProps) {
  const action = updateVocabularyStatusAction.bind(null, vocabularyId, returnTo);

  return (
    <form action={action}>
      <FieldGroup className="gap-3">
        <Field>
          <FieldLabel htmlFor={`status-${vocabularyId}`}>Trạng thái học</FieldLabel>
          <Select defaultValue={status} name="status">
            <SelectTrigger aria-invalid={false} id={`status-${vocabularyId}`}>
              <SelectValue placeholder="Chọn trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <FormSubmitButton className="w-full sm:w-fit" pendingLabel="Đang cập nhật" variant="outline">
          Cập nhật trạng thái
        </FormSubmitButton>
      </FieldGroup>
    </form>
  );
}
