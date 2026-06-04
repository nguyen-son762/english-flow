# 0005 Harness CLI Rust Dựng Sẵn

Date: 2026-05-23

## Status

Accepted, amended 2026-05-31

## Bối Cảnh

Lớp bền vững bắt đầu như một wrapper shell mỏng quanh SQLite. Wrapper đó hiện
đã đủ lớn để mang rủi ro kiến trúc đáng kể: nó trộn phân tích lệnh, dựng SQL,
migration, hành vi import, render truy vấn và help text trong một script.

Installer trước đó copy một wrapper shell vào các repository đích. Điều đó giữ
Harness dễ cài đặt, nhưng cũng có nghĩa việc viết lại bằng Rust không chỉ là
một thay đổi triển khai. Nó thay đổi hợp đồng phân phối cho mọi dự án nhận
Harness.

## Quyết Định

Triển khai Rust tương lai của Harness CLI nên được phát hành dưới dạng binary
dựng sẵn được installer tải xuống.

Đường dẫn lệnh cho người dùng và agent là binary Rust đã cài:

```bash
scripts/bin/harness-cli <command>
```

Installer nên tải xuống, xác minh và cài binary Rust theo nền tảng trực tiếp
tại đường dẫn đó. Không nên có hợp đồng lệnh wrapper shell.

Rust CLI nên tuân theo các quy tắc kiến trúc hiện có:

- Domain: bản ghi harness, trạng thái, lane và kiểu giá trị.
- Application: use case cho intake, stories, quyết định, backlog, traces và
  truy vấn.
- Infrastructure: repository SQLite và migration schema.
- Interface: phân tích dòng lệnh, đầu ra terminal và tích hợp installer.

## Phương Án Đã Cân Nhắc

1. Giữ shell CLI vĩnh viễn. Bị loại vì script đã vượt từ wrapper mỏng thành bề
   mặt ứng dụng đang lớn lên với khả năng test yếu.
2. Copy source Rust vào mọi dự án đích và build cục bộ. Bị loại vì làm cài đặt
   Harness phụ thuộc vào toolchain Rust cục bộ và tăng ma sát setup cho các dự
   án chỉ cần harness.
3. Yêu cầu người dùng cài riêng một binary `harness` toàn cục. Bị loại vì
   Harness nên giữ tính cục bộ trong repository cho agent.
4. Tải binary dựng sẵn qua installer. Được chấp nhận vì giữ repo đích đơn giản
   trong khi cho phép nội bộ CLI trở nên có kiểu, test được và nhận biết nền
   tảng.

## Hệ Quả

Tích cực:

- CLI lớp bền vững có thể chuyển sang phân tích lệnh có kiểu và use case có
  test.
- Dự án đích không cần toolchain Rust chỉ để dùng Harness.
- Lệnh `scripts/bin/harness-cli` là entrypoint ổn định cho agent.
- Release dựng sẵn có thể bao gồm chiến lược liên kết SQLite đã biết.

Đánh đổi:

- Installer phải học phát hiện nền tảng và hành vi tải binary.
- Artifact release cần checksum hoặc một kiểm tra toàn vẹn khác.
- Nền tảng không được hỗ trợ cần đường lỗi rõ ràng.
- Dự án cần quy trình release lặp lại được cho các nền tảng được hỗ trợ.

## Theo Dõi

- Triển khai migration qua `US-002 Rust Harness CLI`.
- Gỡ wrapper shell cũ khỏi payload dự án đã cài.
- Thêm xác minh checksum cho binary tải xuống.
- Xem Rust CLI là triển khai lớp bền vững chính.
