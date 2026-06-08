import { BadRequestException } from "@nestjs/common";

export function trimOptionalString({ value }: { value: unknown }): string | undefined {
  if (typeof value !== "string") {
    return value as string | undefined;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : undefined;
}

export function trimNullableString({ value }: { value: unknown }): string | null | undefined {
  if (typeof value !== "string") {
    return value as string | null | undefined;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

export function trimRequiredString({ value }: { value: unknown }): string {
  return typeof value === "string" ? value.trim() : (value as string);
}

export function normalizeTags({ value }: { value: unknown }): string[] | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    throw new BadRequestException("Tags must be an array.");
  }

  return Array.from(
    new Set(
      value
        .filter((tag): tag is string => typeof tag === "string")
        .map((tag) => tag.trim())
        .filter(Boolean)
    )
  );
}
