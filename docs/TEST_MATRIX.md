# Ma Trận Test

File này ánh xạ hành vi sản phẩm tới bằng chứng.

Chưa có hành vi sản phẩm nào được định nghĩa hoặc triển khai. Không đánh dấu
một dòng là đã triển khai cho đến khi có test hoặc bằng chứng xác thực.

## Giá Trị Trạng Thái

| Status | Ý nghĩa |
| --- | --- |
| planned | Đã được chấp nhận là hành vi dự kiến, chưa triển khai |
| in_progress | Đang được xây dựng |
| implemented | Đã triển khai và có bằng chứng |
| changed | Hợp đồng đã thay đổi sau lần triển khai trước |
| retired | Không còn là một phần của hợp đồng sản phẩm |

## Ma Trận

| Story | Contract | Unit | Integration | E2E | Platform | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TBD | Thêm dòng khi các gói story được tạo | no | no | no | no | planned | none |

## Quy Tắc Bằng Chứng

- Bằng chứng unit bao phủ các quy tắc domain và application thuần.
- Bằng chứng integration bao phủ thực thi phía backend, toàn vẹn dữ liệu, hành
  vi provider, job, hoặc hợp đồng service.
- Bằng chứng E2E bao phủ các luồng trình duyệt người dùng nhìn thấy.
- Bằng chứng platform chỉ bao phủ shell, triển khai, mobile, desktop, hoặc
  hành vi runtime không thể chứng minh ở các lớp thấp hơn.
- Một story có thể được triển khai mà không cần mọi cột bằng chứng nếu gói
  story giải thích lý do.
