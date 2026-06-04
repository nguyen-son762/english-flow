import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { updatePasswordAction } from "@/lib/auth-actions";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { routes } from "@/lib/routes";

type ResetPasswordPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const errorMessages: Record<string, string> = {
  password_mismatch: "Mật khẩu xác nhận chưa khớp.",
  reset_failed: "Không thể cập nhật mật khẩu. Vui lòng yêu cầu link mới.",
  session_missing: "Link đặt lại mật khẩu đã hết hạn hoặc không hợp lệ.",
  weak_password: "Mật khẩu cần có ít nhất 8 ký tự."
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

async function hasRecoverySession() {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error
    } = await supabase.auth.getUser();

    return !error && Boolean(user);
  } catch {
    return false;
  }
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const alertText = error ? errorMessages[error] : undefined;
  const canReset = await hasRecoverySession();
  const hasPasswordError = error === "weak_password" || error === "password_mismatch";

  return (
    <main className="grid h-[100dvh] w-full overflow-y-auto p-4 lg:grid-cols-[1fr_460px] lg:p-5">
      <section className="color-wash relative hidden min-h-0 rounded-lg border border-border p-6 text-foreground shadow-sm lg:flex lg:flex-col lg:justify-center">
        <Link
          className="absolute left-6 top-6 inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          href={routes.home}
        >
          <span className="grid size-9 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            EF
          </span>
          <span className="font-semibold" translate="no">
            EnglishFlow
          </span>
        </Link>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Set new password</p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight">
              Đặt mật khẩu mới rồi đăng nhập lại vào EnglishFlow.
            </h1>
          </div>
          <div className="grid gap-3">
            {["Session recovery được Supabase xác thực", "Mật khẩu mới không lưu trong app", "Sau khi cập nhật, phiên hiện tại được đăng xuất"].map(
              (item) => (
                <div className="motion-card flex items-center gap-3 rounded-md border border-border bg-white/72 px-3 py-3" key={item}>
                  <CheckCircle2 aria-hidden="true" className="size-5 text-primary" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="flex min-h-full items-center justify-center px-2 py-4 lg:px-10">
        <div className="w-full max-w-sm">
          <Link
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            href={routes.login}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Đăng nhập
          </Link>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Đặt lại mật khẩu</CardTitle>
              <CardDescription>Tạo mật khẩu mới cho tài khoản EnglishFlow.</CardDescription>
            </CardHeader>
            <CardContent>
              {alertText || !canReset ? (
                <Alert className={error || !canReset ? "mb-6 border-destructive/40 text-destructive" : "mb-6"}>
                  <AlertDescription>
                    {alertText ?? "Link đặt lại mật khẩu đã hết hạn hoặc không hợp lệ."}
                  </AlertDescription>
                </Alert>
              ) : null}

              {canReset ? (
                <form action={updatePasswordAction}>
                  <FieldGroup className="gap-6">
                    <Field data-invalid={hasPasswordError}>
                      <FieldLabel htmlFor="reset-password">Mật khẩu mới</FieldLabel>
                      <Input
                        autoComplete="new-password"
                        id="reset-password"
                        minLength={8}
                        name="password"
                        required
                        aria-invalid={hasPasswordError}
                        type="password"
                      />
                    </Field>
                    <Field data-invalid={hasPasswordError}>
                      <FieldLabel htmlFor="reset-confirm-password">Nhập lại mật khẩu mới</FieldLabel>
                      <Input
                        autoComplete="new-password"
                        id="reset-confirm-password"
                        minLength={8}
                        name="confirm_password"
                        required
                        aria-invalid={hasPasswordError}
                        type="password"
                      />
                      {hasPasswordError ? <FieldError>{alertText}</FieldError> : null}
                    </Field>
                    <FormSubmitButton className="w-full" pendingLabel="Đang cập nhật">
                      Cập nhật mật khẩu
                    </FormSubmitButton>
                  </FieldGroup>
                </form>
              ) : (
                <Button asChild className="w-full">
                  <Link href={routes.forgotPassword}>Yêu cầu link mới</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
