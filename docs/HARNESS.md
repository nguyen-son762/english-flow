# Harness

Mục tiêu của dự án là cung cấp một harness vận hành tái sử dụng, cho phép con
người và agent chuyển một đặc tả sản phẩm tương lai thành công việc an toàn và
được xác thực.

Ứng dụng là thứ người dùng chạm vào. Harness là thứ agent chạm vào.

## Mô Hình Tư Duy

```text
------------------+
| Ý định con người|
+------------------+
         |
         v
+------------------+
| Feature intake   |
+------------------+
         |
         v
+------------------+
| Gói story        |
+------------------+
         |
         v
+------------------+
| Vòng làm việc    |
| của agent        |
+------------------+
         |
         v
+------------------+
| Delta sản phẩm   |
+------------------+
         |
         v
+------------------+
| Bằng chứng       |
| xác thực         |
+------------------+
         |
         v
+------------------+
| Delta harness    |
+------------------+
         |
         v
+------------------+
| Ý định tiếp theo |
+------------------+
```

Mỗi tác vụ có hai đầu ra có thể có:

1. Delta sản phẩm: mã ứng dụng, test, hình dạng API, mô hình dữ liệu, hoặc tài
   liệu sản phẩm.
2. Delta harness: tài liệu, template, kỳ vọng xác thực, mục backlog, hoặc bản
   ghi quyết định giúp tác vụ tiếp theo dễ hơn.

## Phạm Vi Harness v0

Harness v0 bao gồm:

- Entry point cho agent.
- Cấu trúc tài liệu sản phẩm trống.
- Feature intake và các lane rủi ro.
- Template story.
- Template nhật ký quyết định.
- Template báo cáo xác thực.
- Placeholder ma trận test.
- Backlog tăng trưởng harness.
- Lớp bền vững: cơ sở dữ liệu SQLite và CLI cho bản ghi vận hành.

Harness v0 cố ý loại trừ:

- `SPEC.md` riêng cho dự án.
- Domain sản phẩm được cắt sẵn.
- Stack ứng dụng bị khóa.
- Scaffold source ứng dụng.
- Package script.
- Cấu hình test runner.
- Workflow CI.

Những thứ đó chỉ nên xuất hiện khi một story đã chọn cần chúng.

## Lớp Bền Vững

Tài liệu chính sách mô tả cách làm việc. Lớp bền vững lưu điều đã xảy ra.

Dữ liệu vận hành - phân loại intake, trạng thái story, kết quả quyết định, mục
backlog và trace thực thi - nằm trong cơ sở dữ liệu SQLite (`harness.db`) được
quản lý bởi Rust Harness CLI tại `scripts/bin/harness-cli`. Agent và con người
nên dùng binary đó cho công việc Harness. Cơ sở dữ liệu là cục bộ cho từng
instance dự án và được `.gitignore`. Schema được quản lý phiên bản dưới
`scripts/schema/`.

Sự tách biệt này giữ tài liệu chính sách ổn định và dễ đọc cho con người, đồng
thời cho agent một bản ghi trạng thái vận hành có cấu trúc và truy vấn được.
Nó cũng chuẩn bị harness cho khả năng quan sát và tiến hóa tự động trong tương
lai mà không cần thêm nhiều file markdown.

Khởi tạo cơ sở dữ liệu nếu nó chưa tồn tại:

```bash
scripts/bin/harness-cli init
```

Các lệnh phổ biến:

```bash
scripts/bin/harness-cli intake  --type <type> --summary <text> --lane <lane>
scripts/bin/harness-cli story   add --id <id> --title <text> --lane <lane>
scripts/bin/harness-cli story   update --id <id> --status <status>
scripts/bin/harness-cli trace   --summary <text> --outcome <outcome>
scripts/bin/harness-cli score-trace
scripts/bin/harness-cli query   matrix
scripts/bin/harness-cli query   backlog
scripts/bin/harness-cli query   stats
```

## Thứ Bậc Nguồn

```text
Đặc tả hoặc prompt do người dùng cung cấp
  nguyên liệu đầu vào cho buildout đầu tiên hoặc thay đổi tương lai

docs/product/*
  hợp đồng sản phẩm hiện tại được suy ra từ đầu vào đã chấp nhận

docs/stories/*
  gói công việc cỡ story và bằng chứng lịch sử

scripts/bin/harness-cli query matrix
  bảng điều khiển behavior-to-proof dựa trên lớp bền vững

docs/decisions/*
  vì sao hợp đồng đã thay đổi
```

Trước khi triển khai, tài liệu sản phẩm mô tả ý định. Sau khi triển khai, tài
liệu sản phẩm cộng với test có thể chạy được trở thành hợp đồng sống.

## Vòng Đời Đặc Tả

Harness v0 bắt đầu mà không theo dõi đặc tả dự án. Khi con người cung cấp đặc
tả, hãy xem nó là nguyên liệu đầu vào, không phải sổ tay vận hành vĩnh viễn.
Dùng nó để điền tài liệu sản phẩm, gói story, quyết định kiến trúc và kỳ vọng
xác thực trong buildout đầu tiên.

Sau khi đặc tả đã được phân rã, không tiếp tục mở rộng nó như kế hoạch sản phẩm
sống. Công việc tiếp diễn nên cập nhật các tài liệu sản phẩm nhỏ hơn, story,
bản ghi bằng chứng bền vững và bản ghi quyết định.

Công việc tiếp diễn nên đi vào harness dưới một trong các loại đầu vào sau:

- New spec: đặc tả dự án cần trở thành tài liệu sản phẩm và ứng viên story ban
  đầu.
- Spec slice: hành vi đã chọn từ đặc tả được cung cấp.
- Change request: thay đổi hành vi có giới hạn, sửa lỗi, hoặc tinh chỉnh sản
  phẩm.
- New initiative: khu vực sản phẩm lớn hơn cần nhiều story.
- Maintenance request: công việc dependency, kiến trúc, hiệu năng, bảo mật,
  hoặc vận hành.
- Harness improvement: thay đổi process, template, bằng chứng, hoặc hướng dẫn
  agent.

Vòng spec-to-work là:

```text
ý định con người hoặc đặc tả được cung cấp
  -> phân loại loại đầu vào
  -> cập nhật hoặc tạo hợp đồng sản phẩm
  -> tạo gói story hoặc ghi chú initiative khi cần
  -> định nghĩa bằng chứng xác thực
  -> triển khai hoặc ghi lại blocker
  -> cập nhật tài liệu sản phẩm, story, bản ghi bằng chứng bền vững và quyết định
  -> ghi lại ma sát harness
```

Các khu vực sản phẩm lớn nên dùng ghi chú initiative có phạm vi thay vì một đặc
tả nguyên khối thứ hai. Một initiative nên giải thích mục tiêu, tài liệu sản
phẩm bị ảnh hưởng, story ứng viên, hình dạng xác thực, quyết định mở và tiêu
chí thoát. Nếu công việc initiative trở thành mẫu lặp lại, hãy thêm template
hoặc ghi đề xuất bằng `scripts/bin/harness-cli backlog add`.

## Quy Tắc Tăng Trưởng

Harness tăng trưởng từ ma sát.

Khi một agent bối rối, lặp lại suy luận thủ công, cần một lệnh xác thực mới,
phát hiện một quy tắc bị thiếu, hoặc thấy mẫu lỗi lặp lại, nó phải cải thiện
harness trực tiếp hoặc ghi lại ma sát:

```bash
scripts/bin/harness-cli backlog add --title "<short name>" --pain "<what was hard>"
```

Dùng vòng kết quả backlog cho các cải tiến dự kiến thay đổi hành vi agent hoặc
kết quả xác thực:

1. Khi tạo mục backlog, điền `--predicted` với tác động đo được kỳ vọng từ cải
   tiến.
2. Khi đóng mục, điền `--outcome` với kết quả đo được thực tế hoặc bằng chứng
   review.
3. Dùng `scripts/bin/harness-cli query backlog --open` để xem các mục được đề
   xuất và chấp nhận, và `scripts/bin/harness-cli query backlog --closed` để so
   sánh dự đoán với kết quả sau triển khai.

Trường `harness_friction` trên trace cũng ghi ma sát từng tác vụ để có thể truy
vấn mẫu sau này:

```bash
scripts/bin/harness-cli query friction
```

## Vòng Tác Vụ

Cho mọi tác vụ:

1. Phân loại yêu cầu bằng `docs/FEATURE_INTAKE.md`.
2. Ghi phân loại bằng `scripts/bin/harness-cli intake`.
3. Xác định tài liệu sản phẩm và file story bị ảnh hưởng.
4. Kiểm tra trạng thái bằng chứng bằng `scripts/bin/harness-cli query matrix`.
5. Chỉ làm việc trong lane đã chọn: tiny, normal, hoặc high-risk.
6. Trước khi kết thúc, hỏi liệu sự thật sản phẩm, kỳ vọng xác thực, quy tắc
   kiến trúc, mẫu lỗi lặp lại, hoặc hướng dẫn cho agent tiếp theo đã thay đổi
   chưa.
7. Ghi trace bằng `scripts/bin/harness-cli trace`, dùng `docs/TRACE_SPEC.md` để
   biết bậc trace và độ sâu trường kỳ vọng.
8. Chạy `scripts/bin/harness-cli score-trace` khi CLI hỗ trợ để xác nhận trace
   đáp ứng yêu cầu lane intake đã liên kết.
9. Nếu phát hiện ma sát harness, sửa trực tiếp hoặc ghi bằng
   `scripts/bin/harness-cli backlog add`.

## Chính Sách Thay Đổi Harness

Agent có thể cập nhật trực tiếp:

- Trạng thái story và bằng chứng qua `scripts/bin/harness-cli story update`.
- Dòng ma trận test qua `scripts/bin/harness-cli story add` và
  `scripts/bin/harness-cli story update`.
- Liên kết từ gói story tới tài liệu sản phẩm.
- Ghi chú và báo cáo xác thực.
- Làm rõ nhỏ gắn với tác vụ hiện tại.
- Bản ghi intake, trace và mục backlog qua `scripts/bin/harness-cli`.

Agent nên hỏi con người xác nhận trước khi:

- Thay đổi hướng kiến trúc.
- Gỡ bỏ yêu cầu xác thực.
- Thay đổi thứ bậc nguồn sự thật.
- Thay đổi quy tắc phân loại rủi ro.
- Thay thế workflow tính năng.

## Định Nghĩa Hoàn Thành

Một tác vụ chỉ hoàn thành khi:

- Thay đổi được yêu cầu đã hoàn tất hoặc blocker đã được ghi lại.
- Tài liệu, story và mục ma trận test liên quan vẫn hiện hành.
- Lệnh xác thực đã được chạy khi chúng tồn tại.
- Trace đã được ghi bằng `scripts/bin/harness-cli trace`.
- Năng lực harness còn thiếu đã được ghi bằng
  `scripts/bin/harness-cli backlog add`.
- Phản hồi cuối nói rõ điều gì đã thay đổi và điều gì không được thực hiện.

## Thang Xác Thực Tương Lai

Chưa có script xác thực nào. Khi triển khai bắt đầu, thang kỳ vọng là:

```text
validate:quick
  format, lint, typecheck, unit tests, architecture check

test:integration
  backend, database, provider, hoặc service checks theo yêu cầu stack

test:e2e
  user-visible end-to-end flows

test:platform
  shell, mobile, desktop, hoặc deployment smoke checks theo yêu cầu stack

test:release
  full suite, log checks, và performance smoke
```

Agent không được khẳng định các lệnh này pass cho đến khi chúng tồn tại và đã
được chạy.
