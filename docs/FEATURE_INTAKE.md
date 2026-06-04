# Feature Intake

Mọi prompt triển khai đi qua cổng intake trước khi thay đổi mã. Một đặc tả dự
án mới cũng đi qua cổng này trước khi trở thành tài liệu sản phẩm, story, hoặc
công việc triển khai.

Con người không cần tự phân loại rủi ro. Harness làm việc đó.

## Luồng Intake

```text
Prompt người dùng
    |
    v
Phân loại loại đầu vào
    |
    v
Diễn đạt lại thành mục công việc
    |
    v
Tìm tài liệu sản phẩm và story bị ảnh hưởng
    |
    v
Chạy checklist rủi ro
    |
    v
Chọn lane: tiny, normal, hoặc high-risk
```

## Loại Đầu Vào

Dùng loại đầu vào để quyết định công việc nên đi tới đâu trước khi chọn lane
rủi ro.

| Type | Dùng khi | Artifact điển hình |
| --- | --- | --- |
| New spec | Chuyển đặc tả dự án do người dùng cung cấp thành tài liệu sẵn sàng cho harness | Tài liệu sản phẩm, epic ứng viên, quyết định |
| Spec slice | Triển khai hành vi đã chọn từ một đặc tả đã được chấp nhận | Gói story |
| Change request | Thay đổi, sửa lỗi, hoặc tinh chỉnh hành vi đã được chấp nhận | Gói story hoặc patch trực tiếp |
| New initiative | Thêm một khu vực sản phẩm lớn hơn cần nhiều story | Ghi chú initiative cộng với gói story |
| Maintenance request | Thay đổi hành vi kỹ thuật, vận hành, hoặc dependency | Gói story, báo cáo xác thực, hoặc quyết định |
| Harness improvement | Cải thiện cách con người và agent cộng tác | Cập nhật tài liệu trực tiếp hoặc `scripts/bin/harness-cli backlog add` |

Không mặc định tạo hoặc mở rộng một đặc tả nguyên khối sau intake. Dùng tài
liệu sản phẩm, story, quyết định và ghi chú initiative làm bề mặt sống.

## Lane

### Tiny

Dùng cho tài liệu, copy, tên, hoặc chỉnh sửa hẹp có rủi ro thấp.

Cũng dùng cho setup dự án ban đầu khi công việc chỉ giới hạn ở cài dependency
đã khai báo, nối entrypoint server, thêm endpoint health/smoke, hoặc mở kết nối
cơ sở dữ liệu phát triển cục bộ mà không tạo schema domain, hành vi CRUD, auth,
authorization, tích hợp provider, hoặc migration dữ liệu. Một health endpoint
trong benchmark mới hoặc dự án scaffold là bằng chứng smoke, bản thân nó không
làm leo thang thành hợp đồng công khai.

Yêu cầu:

- Patch trực tiếp.
- Giữ tài liệu bị ảnh hưởng luôn cập nhật.
- Chạy các kiểm tra nhanh có sẵn.
- Chỉ cập nhật harness nếu phát hiện ma sát.

### Normal

Dùng cho hành vi cỡ story với phạm vi ảnh hưởng có giới hạn.

Yêu cầu:

- Tạo hoặc cập nhật một file story từ `docs/templates/story.md`.
- Liên kết tài liệu sản phẩm liên quan.
- Thêm hoặc cập nhật kỳ vọng xác thực.
- Triển khai lát cắt dọc nhỏ nhất khi có triển khai.
- Ghi hoặc cập nhật trạng thái bằng chứng bằng
  `scripts/bin/harness-cli story add` và
  `scripts/bin/harness-cli story update`.

### High-Risk

Dùng khi công việc có thể ảnh hưởng tới bảo mật, dữ liệu, phạm vi, hợp đồng,
hoặc nhiều vai trò/nền tảng.

Yêu cầu:

- Tạo một thư mục story bằng `docs/templates/high-risk-story/`.
- Điền `execplan.md`, `overview.md`, `design.md`, và `validation.md`.
- Hỏi con người xác nhận trước khi triển khai nếu hướng đi mơ hồ.
- Ghi một quyết định khi hành vi hoặc kiến trúc thay đổi đáng kể.

## Checklist Rủi Ro

Đánh dấu một cờ cho mỗi mục áp dụng:

| Cờ rủi ro | Áp dụng khi công việc chạm tới |
| --- | --- |
| Auth | đăng nhập, đăng xuất, session, JWT, mật khẩu, refresh token |
| Authorization | vai trò, quyền, phạm vi tenant hoặc công ty |
| Data model | schema, migration, tính duy nhất, xóa, lưu giữ |
| Audit/security | audit log, quyền riêng tư, dữ liệu nhạy cảm, access log |
| External systems | email, thanh toán, cloud service, provider SDK, queue, webhook |
| Public contracts | hình dạng API, envelope phản hồi, hành vi client nhìn thấy |
| Cross-platform | phân tách desktop/mobile/browser, hành vi native shell, deep link |
| Existing behavior | thay đổi hành vi đã triển khai hoặc đã có test bao phủ |
| Weak proof | test quanh khu vực bị ảnh hưởng không rõ hoặc bị thiếu |
| Multi-domain | nhiều hơn một domain sản phẩm thay đổi cùng lúc |

## Phân Loại

```text
0-1 cờ:
  tiny hoặc normal, dựa trên tác động mã

2-3 cờ:
  normal với xác thực mạnh hơn

4+ cờ:
  high-risk

Bất kỳ cổng cứng nào:
  high-risk trừ khi con người thu hẹp phạm vi rõ ràng
```

Cổng cứng:

- Auth.
- Authorization.
- Mất dữ liệu hoặc migration.
- Audit/security.
- Hành vi provider bên ngoài.
- Gỡ bỏ hoặc làm yếu yêu cầu xác thực.

## Đầu Ra

Khi kết thúc intake, agent nên có thể nói:

```text
Lane: normal
Reason: touches authorization, API contract, and audit behavior.
Docs: permissions, account-settings, audit-log.
Story: docs/stories/epics/E02-access-control/US-014-manager-updates-role.md.
Validation: unit, integration, E2E.
```
