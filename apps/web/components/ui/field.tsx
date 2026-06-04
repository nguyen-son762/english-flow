import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const fieldVariants = cva("group/field flex gap-2 data-[invalid=true]:text-destructive", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row items-center",
      responsive: "flex-col @md/field-group:flex-row @md/field-group:items-center"
    }
  },
  defaultVariants: {
    orientation: "vertical"
  }
});

function FieldSet({ className, ...props }: React.FieldsetHTMLAttributes<HTMLFieldSetElement>) {
  return <fieldset className={cn("flex min-w-0 flex-col gap-6", className)} {...props} />;
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.HTMLAttributes<HTMLLegendElement> & { variant?: "legend" | "label" }) {
  return (
    <legend
      className={cn(
        variant === "legend" ? "text-base font-semibold" : "text-sm font-medium leading-none",
        className
      )}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("@container/field-group flex flex-col gap-4", className)}
      data-slot="field-group"
      {...props}
    />
  );
}

function Field({
  className,
  orientation,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      className={cn(fieldVariants({ orientation }), className)}
      data-slot="field"
      role="group"
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-1 flex-col gap-1.5", className)} {...props} />;
}

function FieldLabel({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Label>) {
  return (
    <Label
      className={cn("group-data-[invalid=true]/field:text-destructive", className)}
      data-slot="field-label"
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-sm font-medium leading-none", className)} {...props} />;
}

function FieldDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      data-slot="field-description"
      {...props}
    />
  );
}

function FieldSeparator({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  if (!children) {
    return <Separator className={className} {...props} />;
  }

  return (
    <div className={cn("relative flex items-center text-xs text-muted-foreground", className)} {...props}>
      <Separator className="flex-1" />
      <span className="px-2">{children}</span>
      <Separator className="flex-1" />
    </div>
  );
}

type FieldErrorItem = {
  message?: string;
};

function FieldError({
  className,
  children,
  errors,
  issues,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  errors?: FieldErrorItem[];
  issues?: FieldErrorItem[];
}) {
  const messages = [...(errors ?? []), ...(issues ?? [])]
    .map((error) => error.message)
    .filter(Boolean);
  const content = messages.length ? (
    <ul className="flex list-disc flex-col gap-1 pl-4">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  ) : (
    children
  );

  if (!content) {
    return null;
  }

  return (
    <div
      className={cn("text-sm font-medium text-destructive", className)}
      data-slot="field-error"
      {...props}
    >
      {content}
    </div>
  );
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle
};
