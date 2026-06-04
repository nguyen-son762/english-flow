# Kế Hoạch Thực Thi

## Mục Tiêu

Hoàn thành US-006 - Reset password qua email với bằng chứng đủ cho lane high-risk.

## Phạm Vi

Trong phạm vi:

- Request reset không tiết lộ email có tồn tại hay không.
- Supabase reset link/token có hạn và chỉ dùng được theo policy provider.
- Password mới được validate trước khi gửi cho Supabase Auth cập nhật.

Ngoài phạm vi:

- Các module không thuộc Wave 1.
- Refactor kiến trúc lớn không cần thiết cho story này.
- Thay đổi chính sách sản phẩm chưa được ghi trong decision hoặc product docs.

## Phân Loại Rủi Ro

Cờ rủi ro:

- Auth.
- External systems.
- Public contracts.

Cổng cứng:

- Auth.
- External provider behavior.

## Pha Công Việc

1. Đọc product docs, backlog và quyết định liên quan.
2. Chốt thiết kế API/data/UI tối thiểu cho story.
3. Cập nhật hoặc tạo migration/contract cần thiết.
4. Triển khai lát cắt nhỏ nhất.
5. Chạy unit, integration và E2E/smoke tương ứng.
6. Cập nhật proof status bằng `scripts/bin/harness-cli story update`.

## Điều Kiện Dừng

Tạm dừng để con người xác nhận nếu:

- Hành vi sản phẩm mơ hồ.
- Xuất hiện rủi ro migration hoặc xóa dữ liệu.
- Yêu cầu xác thực cần bị làm yếu đi.
- Hướng kiến trúc thay đổi.
