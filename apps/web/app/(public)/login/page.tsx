import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { signInAction } from "@/lib/auth-actions";
import { routes } from "@/lib/routes";

type LoginPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const errorMessages: Record<string, string> = {
  account_locked: "Tài khoản của bạn đang bị khóa. Vui lòng liên hệ admin.",
  auth_callback_failed: "Không thể hoàn tất phiên đăng nhập. Vui lòng thử lại.",
  invalid_credentials: "Email hoặc mật khẩu không đúng.",
  forbidden: "Bạn không có quyền truy cập khu vực vừa yêu cầu."
};

const infoMessages: Record<string, string> = {
  check_email: "Vui lòng kiểm tra email để xác nhận tài khoản trước khi đăng nhập.",
  password_updated: "Mật khẩu đã được cập nhật. Vui lòng đăng nhập lại.",
  signed_out: "Bạn đã đăng xuất thành công."
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const message = firstParam(params.message);
  const next = firstParam(params.next) ?? routes.dashboard;
  const hasCredentialError = error === "invalid_credentials";
  const alertText = error && !hasCredentialError ? errorMessages[error] : message ? infoMessages[message] : undefined;

  return (
    <main className="grid h-[100dvh] w-full overflow-y-auto p-4 lg:grid-cols-[1fr_440px] lg:p-5">
      <section className="color-wash relative hidden min-h-0 rounded-lg border border-border p-6 text-foreground shadow-sm lg:flex lg:flex-col lg:justify-center">
        <Link className="absolute left-6 top-6 inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" href={routes.home}>
          <span className="grid size-9 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            EF
          </span>
          <span className="font-semibold" translate="no">EnglishFlow</span>
        </Link>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Today's study loop</p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight">
              Quay lại đúng phần đang học, không mất nhịp.
            </h1>
          </div>
          <div className="grid gap-3">
            {["Supabase session được bảo vệ", "Dashboard learner sẵn sàng", "Notebook và flashcard cho wave sau"].map((item) => (
              <div className="motion-card flex items-center gap-3 rounded-md border border-border bg-white/72 px-3 py-3" key={item}>
                <CheckCircle2 aria-hidden="true" className="size-5 text-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex min-h-full items-center justify-center px-2 py-4 lg:px-10">
        <div className="w-full max-w-sm">
          <Link className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground" href={routes.home}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            Trang chủ
          </Link>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Đăng nhập</CardTitle>
              <CardDescription>Nhập email để tiếp tục vào tài khoản EnglishFlow.</CardDescription>
            </CardHeader>
            <CardContent>
              {alertText ? (
                <Alert className={error ? "mb-6 border-destructive/40 text-destructive" : "mb-6"}>
                  <AlertDescription>{alertText}</AlertDescription>
                </Alert>
              ) : null}
              <form action={signInAction}>
                <input name="next" type="hidden" value={next} />
                <FieldGroup className="gap-6">
                  <Field data-invalid={hasCredentialError}>
                    <FieldLabel htmlFor="login-email">Email</FieldLabel>
                    <Input
                      autoComplete="email"
                      id="login-email"
                      inputMode="email"
                      name="email"
                      placeholder="m@example.com"
                      required
                      aria-invalid={hasCredentialError}
                      spellCheck={false}
                      type="email"
                    />
                  </Field>
                  <Field data-invalid={hasCredentialError}>
                    <div className="flex items-center">
                      <FieldLabel htmlFor="login-password">Mật khẩu</FieldLabel>
                      <Link
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                        href={routes.forgotPassword}
                      >
                        Quên mật khẩu?
                      </Link>
                    </div>
                    <Input
                      autoComplete="current-password"
                      id="login-password"
                      name="password"
                      required
                      aria-invalid={hasCredentialError}
                      type="password"
                    />
                    {hasCredentialError ? <FieldError>Email hoặc mật khẩu không đúng.</FieldError> : null}
                  </Field>
                  <FormSubmitButton className="w-full" pendingLabel="Đang đăng nhập">
                    Đăng nhập
                  </FormSubmitButton>
                </FieldGroup>
                <div className="mt-4 text-center text-sm">
                  Chưa có tài khoản?{" "}
                  <Link className="underline underline-offset-4" href={routes.register}>
                    Đăng ký
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
