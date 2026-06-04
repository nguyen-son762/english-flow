# 0002 Vòng Đời Sản Phẩm Từ Đặc Tả Mồi

Date: 2026-05-05

## Status

Superseded by `0003-generic-spec-intake-harness.md`

## Bối Cảnh

Ban đầu Harness v0 giả định repository sẽ bao gồm một file đặc tả mồi cho sản
phẩm đầu tiên. Quyết định này giải thích cách agent nên phân rã đặc tả ban đầu
đó thành tài liệu sản phẩm, gói story, triển khai và bằng chứng xác thực, rồi
tiếp tục làm việc sau khi đặc tả mồi đã được dùng hết.

Cách tiếp cận đó phù hợp với một dự án đơn lẻ nhưng làm harness kém tái sử
dụng hơn.

## Quyết Định

Xem đặc tả ban đầu là mồi và ảnh chụp lịch sử, không phải kế hoạch sản phẩm
sống vĩnh viễn.

Sau khi đặc tả ban đầu đã được dùng hết, công việc mới nên đi vào cùng vòng
harness như một trong các loại đầu vào sau:

- Change request.
- New initiative.
- Maintenance request.
- Harness improvement.

Tài liệu sản phẩm dưới `docs/product/`, gói story dưới `docs/stories/`, bằng
chứng xác thực trong `docs/TEST_MATRIX.md`, và bản ghi quyết định dưới
`docs/decisions/` trở thành bề mặt vận hành sống.

Các khu vực sản phẩm lớn trong tương lai nên được ghi lại dưới dạng ghi chú
initiative có phạm vi, thay vì nối thêm vào đặc tả mồi hoặc viết lại thành một
đặc tả nguyên khối thứ hai.

## Hệ Quả

Tích cực:

- Đặc tả gốc vẫn ổn định như ngữ cảnh lịch sử.
- Sự thật sản phẩm chuyển vào các file nhỏ hơn, hiện tại hơn và dễ bảo trì hơn.
- Công việc tương lai tiếp tục dùng cùng vòng intake, story, bằng chứng và tăng
  trưởng harness.
- Ý tưởng lớn vẫn có thể được lập kế hoạch mà không tạo thêm một đặc tả quá
  khổ.

Đánh đổi:

- Repository cuối cùng sẽ cần template initiative nếu các khu vực sản phẩm lớn
  mới trở nên phổ biến.
- Agent phải cẩn thận cập nhật tài liệu sản phẩm và test thay vì dựa vào đặc
  tả mồi sau buildout ban đầu.
