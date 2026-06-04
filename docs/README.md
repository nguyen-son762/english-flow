# Bản Đồ Tài Liệu

Thư mục này chứa harness của dự án và mọi hợp đồng sản phẩm được suy ra từ đặc
tả do người dùng cung cấp trong tương lai.

## File Chính

- `HARNESS.md`: cách con người và agent cộng tác.
- `FEATURE_INTAKE.md`: cách prompt trở thành công việc tiny, normal, hoặc
  high-risk.
- `ARCHITECTURE.md`: khám phá kiến trúc và quy tắc ranh giới.
- `TEST_MATRIX.md`: bản đồ bằng chứng kế thừa; trạng thái bằng chứng hiện tại
  được truy vấn bằng `scripts/bin/harness-cli query matrix`.
- `HARNESS_BACKLOG.md`: danh sách cải tiến kế thừa; bản ghi cải tiến hiện tại
  được lưu bằng `scripts/bin/harness-cli backlog`.
- `GLOSSARY.md`: thuật ngữ dùng chung.

## Thư Mục

- `product/`: sự thật sản phẩm hiện tại, để trống cho đến khi được suy ra từ
  một đặc tả.
- `stories/`: gói tính năng và backlog.
- `decisions/`: quyết định bền vững và đánh đổi.
- `demo/`: các hướng dẫn cụ thể cho thấy harness chuyển đầu vào thành công
  việc sẵn sàng cho agent như thế nào.
- `templates/`: định dạng tái sử dụng cho intake đặc tả, story, kế hoạch,
  quyết định và xác thực.

## Trạng Thái Hiện Tại

Harness v0 tồn tại trước khi triển khai. Các tài liệu này định nghĩa cách dự
án sẽ phát triển; chúng không ngụ ý rằng mã ứng dụng, test, CI, hoặc tự động
hóa triển khai đã tồn tại.
