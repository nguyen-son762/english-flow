# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Unit validation password/reset form. |
| Integration | Integration Supabase forgot/reset flow hoặc provider smoke có mock. |
| E2E | Luồng người dùng chính khi UI tồn tại. |
| Platform | Build/typecheck và migration/storage/email smoke khi áp dụng. |
| Performance | Không bắt buộc trừ khi story chạm danh sách/search lớn. |
| Logs/Audit | Kiểm tra log không chứa dữ liệu nhạy cảm khi story chạm auth/admin/provider. |

## Fixture

- Admin user.
- Learner user.
- Topic/vocabulary demo khi story cần content.
- Dữ liệu progress/notebook/flashcard tối thiểu khi story cần ownership.

## Lệnh

```bash
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/api run typecheck
npm --workspace @english-flow/web run build
node -e 'const { chromium } = require("playwright"); (async () => { const browser = await chromium.launch(); const page = await browser.newPage(); await page.goto("http://localhost:3000/forgot-password"); await page.fill("#forgot-email", "a@b"); await page.getByRole("button", { name: /Gửi link/ }).click(); await page.waitForURL(/error=invalid_email/, { timeout: 10000 }); const reset = await browser.newPage(); await reset.goto("http://localhost:3000/reset-password"); const expired = await reset.getByText("Link đặt lại mật khẩu đã hết hạn hoặc không hợp lệ.").isVisible(); if (!expired) throw new Error("reset expired state not visible"); await browser.close(); })().catch((error) => { console.error(error); process.exit(1); });'
```

## Bằng Chứng Chấp Nhận

- Web typecheck: pass.
- API typecheck: pass.
- Web production build: pass.
- Browser smoke local: pass cho invalid email server validation và expired
  recovery session state.

## Bằng Chứng Còn Thiếu

- Supabase email delivery/recovery link smoke bằng inbox thật hoặc Mailpit.
