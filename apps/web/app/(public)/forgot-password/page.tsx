import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { requestPasswordResetAction } from "@/lib/auth-actions";
import { routes } from "@/lib/routes";

type ForgotPasswordPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const errorMessages: Record<string, string> = {
  invalid_email: "Email không hợp lệ.",
  rate_limited: "Supabase đang giới hạn gửi email. Vui lòng chờ một lúc rồi thử lại.",
  redirect_not_allowed: "URL callback chưa được Supabase cho phép. Kiểm tra Redirect URLs trong Supabase Auth."
};

const infoMessages: Record<string, string> = {
  reset_email_sent: "Nếu email hợp lệ, bạn sẽ nhận được link đặt lại mật khẩu trong hộp thư."
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ForgotPasswordPage({ searchParams }: ForgotPasswordPageProps) {
  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const message = firstParam(params.message);
  const alertText = error ? errorMessages[error] : message ? infoMessages[message] : undefined;

  return (
    <main className="grid h-[100dvh] w-full overflow-y-auto p-4 lg:grid-cols-[1fr_440px] lg:p-5">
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
            <p className="text-sm font-medium text-muted-foreground">Password recovery</p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight">
              Nhận link khôi phục và quay lại luồng học trong vài phút.
            </h1>
          </div>
          <div className="grid gap-3">
            {["Không tiết lộ email có tồn tại", "Link reset do Supabase Auth quản lý", "Mật khẩu mới được validate trước khi cập nhật"].map(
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
              <CardTitle className="text-2xl">Quên mật khẩu</CardTitle>
              <CardDescription>Nhập email tài khoản để nhận link đặt lại mật khẩu.</CardDescription>
            </CardHeader>
            <CardContent>
              {alertText ? (
                <Alert className={error ? "mb-6 border-destructive/40 text-destructive" : "mb-6"}>
                  <AlertDescription>{alertText}</AlertDescription>
                </Alert>
              ) : null}
              <form action={requestPasswordResetAction}>
                <FieldGroup className="gap-6">
                  <Field data-invalid={error === "invalid_email"}>
                    <FieldLabel htmlFor="forgot-email">Email</FieldLabel>
                    <Input
                      autoComplete="email"
                      id="forgot-email"
                      inputMode="email"
                      name="email"
                      placeholder="m@example.com"
                      required
                      aria-invalid={error === "invalid_email"}
                      spellCheck={false}
                      type="email"
                    />
                  </Field>
                  <FormSubmitButton className="w-full" pendingLabel="Đang gửi email">
                    Gửi link đặt lại mật khẩu
                  </FormSubmitButton>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
