# 0003 Harness Intake Đặc Tả Tổng Quát

Date: 2026-05-05

## Status

Accepted

## Bối Cảnh

Ban đầu Harness v0 được phát hành cùng một `SPEC.md` riêng cho dự án, tài liệu
sản phẩm, epic ứng viên, giả định kiến trúc và ví dụ xác thực. Điều đó làm
harness hữu ích cho dự án đầu tiên nhưng quá cụ thể để tái sử dụng làm lớp vỏ
bên ngoài cho dự án mới.

Hướng mong muốn là một harness mặc định có thể chờ bất kỳ đặc tả nào do người
dùng cung cấp, suy ra tài liệu sản phẩm từ đặc tả đó, rồi tiếp tục với cùng
vòng intake, story, bằng chứng và quyết định.

## Quyết Định

Gỡ đặc tả riêng cho dự án đang được theo dõi và các domain sản phẩm đã cắt sẵn
khỏi Harness v0.

Harness hiện bắt đầu với:

- Không có `SPEC.md` tích hợp sẵn.
- Tài liệu sản phẩm trống ngoại trừ hướng dẫn intake.
- Ví dụ story và epic tổng quát.
- Quy tắc khám phá kiến trúc trung lập với stack.
- Cột xác thực trung lập với stack.
- Thứ bậc nguồn xem đặc tả tương lai do người dùng cung cấp là nguyên liệu đầu
  vào, không phải sự thật sống vĩnh viễn.

## Phương Án Đã Cân Nhắc

1. Giữ `SPEC.md` gốc làm ví dụ. Bị loại vì ví dụ có thể bị nhầm là sự thật sản
   phẩm hiện tại.
2. Chuyển tài liệu sản phẩm gốc vào thư mục ví dụ. Tạm loại vì người dùng yêu
   cầu một harness mặc định sạch.

## Hệ Quả

Tích cực:

- Repository dễ tái sử dụng hơn cho bất kỳ dự án mới nào.
- Đặc tả tương lai có thể tự định nghĩa domain sản phẩm và stack của chúng.
- Agent ít có khả năng nhầm sự thật template với sự thật sản phẩm.

Đánh đổi:

- Harness có ít ví dụ cụ thể hơn cho đến khi đặc tả tiếp theo được cung cấp.
- Spec intake đầu tiên phải tạo tài liệu sản phẩm và epic ứng viên trước khi
  lập kế hoạch triển khai có thể chính xác.

## Theo Dõi

- Thêm template spec-intake nếu các dự án lặp lại cho thấy một định dạng ổn
  định.
