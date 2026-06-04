"use client";

import { useFormStatus } from "react-dom";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type FormSubmitButtonProps = Omit<ButtonProps, "asChild" | "type"> & {
  pendingLabel?: string;
};

export function FormSubmitButton({
  children,
  disabled,
  pendingLabel = "Đang xử lý",
  ...props
}: FormSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={disabled || pending} type="submit" {...props}>
      {pending ? <Spinner aria-hidden="true" data-icon="inline-start" /> : null}
      {pending ? pendingLabel : children}
    </Button>
  );
}
