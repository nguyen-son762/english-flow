import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { signUpAction } from "@/lib/auth-actions";
import { routes } from "@/lib/routes";

type RegisterPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const errorMessages: Record<string, string> = {
  invalid_email: "Email không hợp lệ.",
  invalid_name: "Tên hiển thị cần từ 2 đến 100 ký tự.",
  password_mismatch: "Mật khẩu xác nhận chưa khớp.",
  email_exists: "Email này đã được đăng ký.",
  rate_limited: "Supabase đang giới hạn gửi email xác nhận. Vui lòng chờ một lúc rồi thử lại.",
  redirect_not_allowed: "URL callback chưa được Supabase cho phép. Kiểm tra Redirect URLs trong Supabase Auth.",
  signup_failed: "Không thể tạo tài khoản. Vui lòng thử lại hoặc dùng email khác.",
  weak_password: "Mật khẩu cần có ít nhất 8 ký tự."
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = (await searchParams) ?? {};
  const error = firstParam(params.error);
  const alertText = error ? errorMessages[error] : undefined;

  return (
    <main className="grid h-[100dvh] w-full overflow-y-auto p-4 lg:grid-cols-[1fr_460px] lg:p-5">
      <section className="color-wash relative hidden min-h-0 rounded-lg border border-border p-6 text-foreground shadow-sm lg:flex lg:flex-col lg:justify-center">
        <Link className="absolute left-6 top-6 inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" href={routes.home}>
          <span className="grid size-9 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            EF
          </span>
          <span className="font-semibold" translate="no">EnglishFlow</span>
        </Link>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">New learner setup</p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight">
              Tạo tài khoản trước, hồ sơ học tập mở rộng theo từng wave.
            </h1>
          </div>
          <div className="grid gap-3">
            {["Supabase Auth quản lý tài khoản", "Metadata lưu vai trò learner", "Không cần bảng profile riêng cho MVP"].map((item) => (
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
              <CardTitle className="text-2xl">Tạo tài khoản</CardTitle>
              <CardDescription>Bắt đầu học với notebook, flashcard và tiến độ cá nhân.</CardDescription>
            </CardHeader>
            <CardContent>
              {alertText ? (
                <Alert className="mb-6 border-destructive/40 text-destructive">
                  <AlertDescription>{alertText}</AlertDescription>
                </Alert>
              ) : null}
              <form action={signUpAction}>
                <FieldGroup className="gap-6">
                  <Field>
                    <FieldLabel htmlFor="register-name">Tên hiển thị</FieldLabel>
                    <Input
                      autoComplete="name"
                      id="register-name"
                      name="name"
                      placeholder="Nguyễn Sơn"
                      required
                      type="text"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="register-email">Email</FieldLabel>
                    <Input
                      autoComplete="email"
                      id="register-email"
                      inputMode="email"
                      name="email"
                      placeholder="m@example.com"
                      required
                      spellCheck={false}
                      type="email"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="register-password">Mật khẩu</FieldLabel>
                    <Input
                      autoComplete="new-password"
                      id="register-password"
                      minLength={8}
                      name="password"
                      required
                      type="password"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="register-confirm-password">Nhập lại mật khẩu</FieldLabel>
                    <Input
                      autoComplete="new-password"
                      id="register-confirm-password"
                      minLength={8}
                      name="confirm_password"
                      required
                      type="password"
                    />
                  </Field>
                  <FormSubmitButton className="w-full" pendingLabel="Đang đăng ký">
                    Đăng ký
                  </FormSubmitButton>
                </FieldGroup>
                <div className="mt-4 text-center text-sm">
                  Đã có tài khoản?{" "}
                  <Link className="underline underline-offset-4" href={routes.login}>
                    Đăng nhập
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
