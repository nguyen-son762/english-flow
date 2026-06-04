# 0001 Phát Triển Theo Harness Trước

Date: 2026-05-05

## Status

Accepted

## Bối Cảnh

Repository hiện có một README sản phẩm và một đặc tả sản phẩm lớn. Chưa có
triển khai ứng dụng.

Dự án có khả năng bao gồm định hướng từ con người cộng với triển khai của agent
qua nhiều story phát triển dần. Một đặc tả khổng lồ duy nhất không đủ cho công
việc agent an toàn vì khó xác định sự thật hiện tại, rủi ro, bằng chứng và lịch
sử thay đổi.

## Quyết Định

Tạo Harness v0 trước khi scaffold mã sản phẩm.

Harness v0 định nghĩa:

- Entry point cho agent.
- Tách tài liệu sản phẩm.
- Feature intake và các lane rủi ro.
- Template gói story.
- Bản ghi quyết định.
- Ma trận test.
- Backlog harness.

Không tạo mã ứng dụng, script giả, CI, hoặc test trong quyết định này.

## Hệ Quả

Tích cực:

- Agent có mô hình vận hành rõ ràng trước khi triển khai bắt đầu.
- Sự thật sản phẩm có thể tách khỏi đặc tả khổng lồ.
- Công việc rủi ro có lane chậm hơn trước khi thay đổi mã.
- Tăng trưởng harness trở thành một phần của công việc.

Đánh đổi:

- Một số tài liệu là placeholder cho đến khi story thật sử dụng chúng.
- Lệnh xác thực chỉ là hợp đồng cho đến khi triển khai bắt đầu.
- Harness phải đủ nhỏ để chỉnh sửa dựa trên ma sát thực tế.
