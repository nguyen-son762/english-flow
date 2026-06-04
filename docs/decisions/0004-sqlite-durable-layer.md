# 0004 Lớp Bền Vững SQLite

Date: 2026-05-22

## Status

Accepted

## Bối Cảnh

Harness v0 lưu toàn bộ dữ liệu vận hành trong các file markdown: dòng
`TEST_MATRIX.md`, mục `HARNESS_BACKLOG.md`, bản ghi quyết định và trạng thái
story. Cách này thuận tiện cho con người đọc nhưng tạo ma sát cho agent:

- Chỉnh sửa bảng markdown dễ lỗi và khó xác thực.
- Không có cách có cấu trúc để truy vấn các intake, trace, hoặc báo cáo ma sát
  trước đây.
- Harness không có nền tảng quan sát được cho tiến hóa tương lai.

Nghiên cứu gần đây về harness engineering (arXiv:2604.25850,
arXiv:2605.13357, arXiv:2603.28052) xác định khả năng quan sát và trace có cấu
trúc là nền tảng cho cải tiến harness. Cả ba cách tiếp cận đều cần dữ liệu vận
hành truy vấn được, không phải tài liệu văn xuôi.

## Quyết Định

Thêm cơ sở dữ liệu SQLite (`harness.db`) và một CLI mỏng
(`scripts/bin/harness-cli`) làm lớp bền vững cho dữ liệu harness vận hành.

Cơ sở dữ liệu lưu:

- **Bản ghi intake**: phân loại công việc đi vào.
- **Stories**: gói công việc và trạng thái bằng chứng xác thực của chúng (thay
  thế việc chỉnh thủ công các dòng `TEST_MATRIX.md`).
- **Quyết định**: bản ghi bền vững với lệnh xác minh tùy chọn.
- **Mục backlog**: đề xuất cải tiến harness với tác động dự đoán và thực tế.
- **Traces**: bản ghi thực thi của agent bao gồm hành động, file, lỗi, kết quả
  và ma sát harness.

Schema được quản lý phiên bản dưới `scripts/schema/`. File cơ sở dữ liệu được
`.gitignore` vì mỗi instance dự án tạo dữ liệu vận hành riêng.

Tài liệu chính sách (`HARNESS.md`, `FEATURE_INTAKE.md`, `ARCHITECTURE.md`) vẫn
là tham chiếu con người đọc được. Cơ sở dữ liệu lưu điều agent tạo ra, không
phải điều chúng nên làm.

## Phương Án Đã Cân Nhắc

1. Giữ mọi thứ trong markdown. Bị loại vì ngăn truy vấn có cấu trúc, làm khả
   năng quan sát bất khả thi và buộc agent chỉnh các bảng mong manh.
2. Dùng file JSON. Bị loại vì ghi đồng thời không an toàn và truy vấn cần công
   cụ tùy chỉnh.
3. Dùng một server cơ sở dữ liệu đầy đủ. Bị loại vì thêm độ phức tạp triển
   khai không phù hợp với phạm vi Harness v0.

## Hệ Quả

Tích cực:

- Agent ghi dữ liệu có cấu trúc thay vì chỉnh bảng markdown.
- Dữ liệu intake, story, quyết định, backlog và trace truy vấn được.
- Harness có nền tảng quan sát được cho tiến hóa tương lai.
- Migration schema cho phép lớp bền vững phát triển cùng harness.

Đánh đổi:

- Yêu cầu môi trường có `sqlite3`.
- Cơ sở dữ liệu không được quản lý phiên bản, nên mỗi instance bắt đầu trống.
- Tài liệu markdown và cơ sở dữ liệu có thể lệch nhau nếu agent dùng một bên mà
  không dùng bên kia.

## Theo Dõi

- Seed các quyết định hiện có (0001-0003) vào cơ sở dữ liệu trong lúc init.
- Thêm quy tắc context engineering theo loại tác vụ và lane rủi ro.
- Thêm thang trưởng thành harness (H0-H4) khi lớp bền vững chứng minh được giá
  trị.
