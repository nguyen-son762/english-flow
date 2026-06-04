# Bảng Thuật Ngữ

## Agent

Cộng tác viên lập trình AI hoạt động bên trong repository.

## Harness

Hệ vận hành cấp repository cho con người và agent biết cách chuyển ý định
thành các thay đổi sản phẩm an toàn.

## Hợp Đồng Sản Phẩm

Hành vi hiện được kỳ vọng của sản phẩm. Tài liệu sản phẩm cộng với test có thể
chạy được sẽ trở thành hợp đồng sống sau khi có triển khai.

## Gói Story

Một file hoặc thư mục công việc cỡ story mô tả hợp đồng sản phẩm, tài liệu bị
ảnh hưởng, ghi chú thiết kế và kỳ vọng xác thực cho một tính năng.

## Feature Intake

Bước phân loại chuyển một prompt thành công việc tiny, normal, hoặc high-risk
trước khi triển khai bắt đầu.

## Phân Loại Thành Phần

Bản đồ từ các file và năng lực Harness tới các trách nhiệm mà chúng phục vụ,
dùng để đánh giá độ bao phủ, gán nguyên nhân lỗi và xác định năng lực harness
còn thiếu.

## Mức Trưởng Thành

Một giai đoạn có thể xác minh trong năng lực Harness, từ H0 là môi trường trần
tới H5 là harness tự cải tiến. Mỗi mức có file, tiêu chí và chỉ báo benchmark
bắt buộc.

## Bậc Chất Lượng Trace

Độ sâu kỳ vọng của trace tác vụ: tối thiểu cho công việc tiny, tiêu chuẩn cho
công việc normal, và chi tiết cho công việc high-risk.

## Pha Ngữ Cảnh

Một pha trong tác vụ của agent làm thay đổi loại ngữ cảnh cần đọc, chẳng hạn
intake, lập kế hoạch, triển khai, xác thực, hoặc ghi trace.

## Kích Hoạt Truy Xuất

Một điều kiện yêu cầu agent lấy thêm ngữ cảnh, chẳng hạn chạm tới schema cơ sở
dữ liệu, thay đổi hợp đồng công khai, hoặc phát hiện thiếu xác thực.

## Delta Harness

Cập nhật tài liệu, template, xác thực, backlog, hoặc quyết định giúp công việc
agent trong tương lai an toàn hơn hoặc dễ hơn.

## Vòng Kết Quả Backlog

Workflow phản hồi cho các cải tiến Harness: ghi tác động dự đoán khi tạo mục
backlog, rồi ghi kết quả đo được thực tế khi đóng mục để agent tương lai có thể
so sánh kỳ vọng với kết quả.

## Lớp Bền Vững

Cơ sở dữ liệu SQLite và CLI (`scripts/bin/harness-cli`) lưu các bản ghi vận
hành (intake, story, quyết định, mục backlog, trace) dưới dạng dữ liệu có cấu
trúc và truy vấn được. Tài liệu chính sách mô tả cách làm việc; lớp bền vững
lưu điều đã xảy ra.

## Delta Sản Phẩm

Một thay đổi hướng tới sản phẩm như mã, test, hình dạng API, mô hình dữ liệu,
hoặc tài liệu sản phẩm.

## Trace

Bản ghi có cấu trúc về điều agent đã làm trong một tác vụ: hành động đã thực
hiện, file đã đọc, file đã thay đổi, quyết định đã đưa ra, lỗi gặp phải, kết
quả, và mọi ma sát harness được phát hiện.
