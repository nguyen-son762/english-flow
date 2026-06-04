# Kế Hoạch Thực Thi

## Mục Tiêu

Hoàn thành US-027 - Đọc bài và lưu vào notebook với bằng chứng đủ cho lane high-risk.

## Phạm Vi

Trong phạm vi:

- Hiển thị title, content, translation, level, topic và estimated reading time.
- User lưu câu/từ vào notebook với source_type reading.
- Complete cập nhật reading_progress và daily challenge reading nếu bật.

Ngoài phạm vi:

- Các module không thuộc Wave 6.
- Refactor kiến trúc lớn không cần thiết cho story này.
- Thay đổi chính sách sản phẩm chưa được ghi trong decision hoặc product docs.

## Phân Loại Rủi Ro

Cờ rủi ro:

- Authorization.
- Data model.
- Public contracts.

Cổng cứng:

- Authorization.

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
