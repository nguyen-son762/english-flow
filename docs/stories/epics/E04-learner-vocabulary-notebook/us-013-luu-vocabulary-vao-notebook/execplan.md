# Kế Hoạch Thực Thi

## Mục Tiêu

Hoàn thành US-013 - Lưu vocabulary vào notebook với bằng chứng đủ cho lane high-risk.

## Phạm Vi

Trong phạm vi:

- Một user không lưu trùng cùng vocabulary.
- Nếu từ đã lưu, UI/API trả trạng thái Saved.
- Tạo user_vocabularies status learning khi chưa có.

Ngoài phạm vi:

- Các module không thuộc Wave 3.
- Refactor kiến trúc lớn không cần thiết cho story này.
- Thay đổi chính sách sản phẩm chưa được ghi trong decision hoặc product docs.

## Phân Loại Rủi Ro

Cờ rủi ro:

- Authorization.
- Data model.
- Existing behavior.

Cổng cứng:

- Authorization.

## Pha Công Việc

1. Đọc product docs, backlog và quyết định liên quan.
2. Chốt thiết kế API/data/UI tối thiểu cho story.
3. Cập nhật hoặc tạo migration/contract cần thiết.
4. Triển khai lát cắt nhỏ nhất.
5. Chạy unit, integration và E2E/smoke tương ứng.
6. Cập nhật proof status bằng `scripts/bin/harness-cli story update`.

## Tiến Độ Hiện Tại

- Đã triển khai API save/state và UI save/state cho danh sách + chi tiết vocabulary.
- Đã chạy typecheck/build cho shared/API/web.
- Còn thiếu smoke authenticated với learner token thật cho duplicate save và trạng thái Saved trong browser.

## Điều Kiện Dừng

Tạm dừng để con người xác nhận nếu:

- Hành vi sản phẩm mơ hồ.
- Xuất hiện rủi ro migration hoặc xóa dữ liệu.
- Yêu cầu xác thực cần bị làm yếu đi.
- Hướng kiến trúc thay đổi.
