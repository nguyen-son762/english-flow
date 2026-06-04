# Kiến Trúc

Chưa chọn stack ứng dụng.

Chưa có mã ứng dụng. Tài liệu này định nghĩa các câu hỏi kiến trúc tổng quát
và quy tắc ranh giới mà triển khai tương lai nên điều chỉnh sau khi có đặc tả
do người dùng cung cấp và quyết định stack.

## Khám Phá Trước Khi Định Hình

Trước khi đề xuất hình dạng triển khai, hãy xác định:

- Bề mặt sản phẩm: browser, mobile, desktop, CLI, API, worker, hoặc service.
- Runtime stack: ngôn ngữ, framework, cơ sở dữ liệu, queue, provider và
  hosting.
- Domain cốt lõi: các khái niệm sản phẩm xứng đáng có tên và hợp đồng ổn định.
- Đầu vào ranh giới: input người dùng, API request, webhook, job, file, thông
  tin xác thực, payload provider và cấu hình môi trường.
- Thang xác thực: các kiểm tra nhỏ nhất có thể chứng minh stack đã chọn.

Ghi lựa chọn stack trong `docs/decisions/` khi chúng ràng buộc đáng kể công
việc tương lai.

## Phân Lớp Mặc Định

```text
domain
  <- application
      <- infrastructure
          <- interface
              <- app surfaces
```

## Cấu Trúc Ứng Viên

```text
app/
  domain/
    entities/
    value-objects/
    repositories/
    services/

  application/
    commands/
    queries/
    handlers/

  infrastructure/
    database/
    logging/
    notifications/

  interface/
    controllers/
    dto/
    presenters/
    routes/
    middlewares/

surfaces/
  browser/
  mobile/
  desktop/
  cli/
```

Đây là template để suy nghĩ, không phải scaffold. Chỉ tạo thư mục thật khi một
story bước vào triển khai và stack đã chọn cần chúng.

## Quy Tắc Dependency

Lớp bên trong không được phụ thuộc vào lớp bên ngoài.

| Lớp | Có thể phụ thuộc vào | Không được phụ thuộc vào |
| --- | --- | --- |
| domain | không gì bên ngoài dự án ngoài tiện ích thuần rất nhỏ | framework, cơ sở dữ liệu, UI, provider, process/env |
| application | domain | framework, UI, provider, client cơ sở dữ liệu cụ thể |
| infrastructure | domain, application | interface controller hoặc UI |
| interface | tất cả lớp backend | giả định state UI hoặc platform shell |
| app surfaces | hợp đồng API và client hướng ứng dụng | trực tiếp vào nội bộ domain |

## Quy Tắc Parse-First Ở Ranh Giới

Dữ liệu chưa biết phải được parse tại ranh giới trước khi đi vào mã bên trong.

Ranh giới bao gồm:

- HTTP request body, param và query string.
- Payload session và identity claim.
- Biến môi trường.
- Dòng cơ sở dữ liệu trả về từ client bên ngoài.
- Payload platform shell.
- Deep link, token và signed URL.
- Webhook provider, event và payload bất đồng bộ.

Luồng mục tiêu:

```text
unknown input
  -> parser
  -> typed DTO or command
  -> application use case
  -> domain object/value object
```

Các lớp bên trong nên làm việc với kiểu sản phẩm có ý nghĩa như `UserId`,
`AccountId`, `WorkspaceId`, `Role`, `DateRange`, hoặc ID riêng cho domain, thay
vì liên tục xác thực chuỗi thô.

## Ranh Giới Command/Query

Nếu sản phẩm có cả đọc và ghi, hãy giữ phân tách command/query rõ ràng ở cấp mã
ngay cả khi lớp lưu trữ đơn giản:

- Command thay đổi state và sở hữu side effect audit.
- Query đọc state và định dạng cho consumer.
- Quy tắc domain dùng chung nằm trong domain/application, không nằm trong
  controller.

## Hợp Đồng Quan Sát

Server tương lai nên phát một dòng log JSON chuẩn cho mỗi request với:

- timestamp
- level
- request_id
- user_id khi biết
- action
- duration_ms
- status_code
- message

Audit log là bản ghi sản phẩm. Application log là bản ghi vận hành. Không dùng
một loại để thay thế loại kia.
