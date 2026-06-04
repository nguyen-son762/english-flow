# Tài Liệu Sản Phẩm

Thư mục này được cố ý giữ ở mức tổng quát và phần lớn để trống trong Harness
v0.

Khi người dùng cung cấp đặc tả dự án, hãy suy ra các file hợp đồng sản phẩm
nhỏ hơn tại đây thay vì giữ một đặc tả lớn làm kế hoạch sống. Đặt tên file theo
các domain sản phẩm thực sự tồn tại trong đặc tả đó, ví dụ `overview.md`,
`billing.md`, `workflows.md`, `permissions.md`, hoặc `api-conventions.md`.

Không tạo file domain trước khi có đặc tả chỉ để lấp đầy thư mục. Cấu trúc
trống lành mạnh hơn sự thật sản phẩm giả.

## Quy Tắc Cập Nhật

Khi hành vi thay đổi:

1. Cập nhật tài liệu sản phẩm bị ảnh hưởng.
2. Cập nhật hoặc tạo gói story.
3. Cập nhật trạng thái bằng chứng bền vững bằng
   `scripts/bin/harness-cli story add` hoặc
   `scripts/bin/harness-cli story update`.
4. Ghi lại một quyết định nếu thay đổi ảnh hưởng tới kiến trúc, phạm vi, rủi
   ro, hoặc một quy tắc sản phẩm đã được thống nhất trước đó.
