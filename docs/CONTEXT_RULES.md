# Quy Tắc Context Engineering

Quy tắc ngữ cảnh giúp agent quyết định cần đọc gì, khi nào đọc và khi nào dừng
đọc. Chúng bổ sung cho danh sách đọc ổn định trong `AGENTS.md`.

Mục tiêu không phải là tối đa hóa ngữ cảnh. Mục tiêu là đưa đúng thông tin vào
model cho pha tác vụ và lane rủi ro hiện tại.

## Pha Ngữ Cảnh

### Pha Intake

Đọc để phân loại yêu cầu, tìm bề mặt bị ảnh hưởng và chọn lane.

| Tài liệu hoặc nguồn | Tiny | Normal | High-Risk |
| --- | --- | --- | --- |
| `AGENTS.md` | Phải đọc | Phải đọc | Phải đọc |
| `docs/FEATURE_INTAKE.md` | Phải đọc | Phải đọc | Phải đọc |
| `scripts/bin/harness-cli query matrix` | Phải đọc | Phải đọc | Phải đọc |
| `README.md` | Nên đọc | Phải đọc | Phải đọc |
| `docs/HARNESS.md` | Nên đọc | Phải đọc | Phải đọc |
| `docs/ARCHITECTURE.md` | Bỏ qua | Nên đọc | Phải đọc |
| `docs/product/*` liên quan | Bỏ qua nếu không liên quan | Phải đọc nếu hành vi sản phẩm thay đổi | Phải đọc |
| `docs/stories/*` liên quan | Bỏ qua nếu không liên quan | Phải đọc nếu có story | Phải đọc |
| `docs/decisions/*` | Bỏ qua | Nên đọc nếu chạm tới kiến trúc hoặc quy tắc bền vững | Phải đọc |
| `docs/HARNESS_COMPONENTS.md` | Bỏ qua | Nên đọc cho cải tiến Harness | Phải đọc cho công việc quan sát hoặc benchmark |

### Pha Lập Kế Hoạch

Đọc để quyết định cách tiếp cận an toàn nhỏ nhất và bằng chứng kỳ vọng.

| Tài liệu hoặc nguồn | Tiny | Normal | High-Risk |
| --- | --- | --- | --- |
| File hiện tại cần sửa | Phải đọc | Phải đọc | Phải đọc |
| `docs/templates/story.md` | Bỏ qua | Phải đọc khi tạo/cập nhật story | Nên đọc |
| `docs/templates/high-risk-story/*` | Bỏ qua | Bỏ qua trừ khi rủi ro leo thang | Phải đọc |
| `docs/ARCHITECTURE.md` | Bỏ qua | Nên đọc cho thay đổi mã hoặc ranh giới | Phải đọc |
| `docs/TEST_MATRIX.md` hoặc `scripts/bin/harness-cli query matrix` | Nên đọc | Phải đọc | Phải đọc |
| Quyết định liên quan | Bỏ qua | Nên đọc | Phải đọc |
| `docs/HARNESS_MATURITY.md` | Bỏ qua | Nên đọc cho cải tiến Harness | Phải đọc cho thay đổi maturity hoặc process |
| `docs/HARNESS_BACKLOG.md` và `scripts/bin/harness-cli query backlog` | Bỏ qua | Nên đọc nếu ma sát lặp lại | Phải đọc nếu thay đổi hành vi Harness |

### Pha Triển Khai

Đọc trong khi thực hiện thay đổi. Giữ pha này giới hạn vào các file ảnh hưởng
trực tiếp tới story đã chọn.

| Tài liệu hoặc nguồn | Tiny | Normal | High-Risk |
| --- | --- | --- | --- |
| File đang thay đổi | Phải đọc | Phải đọc | Phải đọc |
| File lân cận cùng pattern | Nên đọc | Phải đọc | Phải đọc |
| Tài liệu sản phẩm liên quan | Bỏ qua nếu chỉ sửa copy | Phải đọc nếu hành vi thay đổi | Phải đọc |
| Gói story liên quan | Bỏ qua nếu không cần story | Phải đọc | Phải đọc |
| Template liên quan | Bỏ qua | Nên đọc khi thêm tài liệu | Phải đọc |
| `docs/ARCHITECTURE.md` | Bỏ qua | Nên đọc cho thay đổi cấu trúc | Phải đọc |
| Tài liệu provider/API/security | Bỏ qua | Nên đọc nếu chạm tới | Phải đọc |
| Tài liệu không liên quan và trace lịch sử | Bỏ qua | Bỏ qua | Chỉ nên đọc nếu ảnh hưởng tới quyết định |

### Pha Xác Thực

Đọc để chứng minh thay đổi và tránh khẳng định hoàn thành khi không có cơ sở.

| Tài liệu hoặc nguồn | Tiny | Normal | High-Risk |
| --- | --- | --- | --- |
| Tiêu chí chấp nhận của story | Nên đọc | Phải đọc | Phải đọc |
| `docs/TEST_MATRIX.md` hoặc `scripts/bin/harness-cli query matrix` | Nên đọc | Phải đọc | Phải đọc |
| Phần xác thực của gói story | Bỏ qua nếu không có story | Phải đọc | Phải đọc |
| `docs/templates/validation-report.md` | Bỏ qua | Nên đọc cho bằng chứng đáng chú ý | Phải đọc cho bằng chứng high-risk |
| Lệnh liên quan từ README/package docs | Nên đọc | Phải đọc | Phải đọc |
| Giao thức benchmark hoặc repo benchmark bên ngoài | Bỏ qua | Bỏ qua trừ khi được yêu cầu | Phải đọc nếu story phụ thuộc vào bằng chứng benchmark |
| `docs/HARNESS_MATURITY.md` | Bỏ qua | Nên đọc cho cải tiến Harness | Phải đọc cho tuyên bố maturity |

### Pha Trace

Đọc để để lại bằng chứng hữu ích cho agent tiếp theo và cho chấm điểm benchmark.

| Tài liệu hoặc nguồn | Tiny | Normal | High-Risk |
| --- | --- | --- | --- |
| `docs/TRACE_SPEC.md` | Nên đọc | Phải đọc | Phải đọc |
| `scripts/bin/harness-cli query matrix` | Nên đọc | Phải đọc | Phải đọc |
| `scripts/bin/harness-cli query backlog` | Bỏ qua | Nên đọc nếu có ma sát | Phải đọc |
| Danh sách file đã đổi từ `git status --short` | Phải đọc | Phải đọc | Phải đọc |
| Output lệnh xác thực | Nên đọc | Phải đọc | Phải đọc |
| Gói story hoặc progress log | Bỏ qua nếu không có story | Phải đọc | Phải đọc |
| `docs/HARNESS_COMPONENTS.md` | Bỏ qua | Nên đọc nếu gán nguyên nhân ma sát | Phải đọc nếu cần gán nguyên nhân lỗi |

## Kích Hoạt Truy Xuất

| Điều kiện kích hoạt | Hành động |
| --- | --- |
| Tác vụ chạm tới schema cơ sở dữ liệu, bản ghi bền vững, hoặc migration | Đọc `docs/decisions/0004-sqlite-durable-layer.md`, `scripts/schema/`, và mã CLI liên quan trước khi lập kế hoạch. |
| Tác vụ chạm tới hành vi lệnh CLI hoặc phân phối installer | Đọc `docs/decisions/0005-prebuilt-rust-harness-cli.md`, `scripts/README.md`, mã `crates/harness-cli/*` liên quan, output help CLI và tài liệu installer. |
| Tác vụ chạm tới auth, authorization, audit/security, mất dữ liệu, hoặc provider bên ngoài | Xem là high-risk, đọc `docs/templates/high-risk-story/*`, và kiểm tra quyết định trước đó trước khi triển khai. |
| Tác vụ thay đổi hình dạng API công khai, hành vi sản phẩm, hoặc workflow người dùng nhìn thấy | Đọc `docs/product/*`, gói story và kỳ vọng xác thực liên quan trước khi sửa. |
| Tác vụ thay đổi chính sách Harness, thứ bậc nguồn, phân loại rủi ro, hoặc yêu cầu xác thực | Đọc `docs/HARNESS.md`, `docs/FEATURE_INTAKE.md`, `docs/ARCHITECTURE.md`, và `docs/decisions/*`; tạm dừng nếu hướng đi mơ hồ. |
| Tác vụ phát hiện nhầm lẫn lặp lại, tài liệu stale, hoặc thiếu bằng chứng | Đọc `docs/HARNESS_BACKLOG.md`, ghi `harness_friction`, và thêm mục backlog khi fix nằm ngoài phạm vi. |
| Tác vụ đưa ra tuyên bố maturity, observability, trace quality, hoặc benchmark | Đọc `docs/HARNESS_COMPONENTS.md`, `docs/HARNESS_MATURITY.md`, và `docs/TRACE_SPEC.md`. |
| Tác vụ là normal hoặc high-risk và kéo dài nhiều vòng | Tạo hoặc cập nhật file story/progress dưới `docs/stories/` và giữ nó hiện hành. |
| Đang chuẩn bị phản hồi cuối | Đọc lại bằng chứng xác thực, `git status --short`, và `docs/TRACE_SPEC.md` trước khi ghi trace cuối. |

## Hướng Dẫn Ngân Sách Token

| Lane | Ngân sách ngữ cảnh mục tiêu | Cách đọc | Lý do |
| --- | --- | --- | --- |
| Tiny | Khoảng 2K token ngữ cảnh Harness | `AGENTS.md`, `docs/FEATURE_INTAKE.md`, truy vấn matrix và đúng file cần sửa. | Công việc tiny không nên tốn nhiều ngữ cảnh chính sách hơn nội dung sửa. |
| Normal | Khoảng 5K token ngữ cảnh Harness | Tài liệu intake, tài liệu product/story liên quan, kiến trúc khi có cấu trúc, kỳ vọng xác thực và trace spec ở cuối. | Công việc normal cần đủ ngữ cảnh để giữ hợp đồng và ghi bằng chứng mà không đọc mọi file lịch sử. |
| High-risk | Khoảng 10K token ngữ cảnh Harness | Toàn bộ intake, kiến trúc, quyết định liên quan, template high-risk, tài liệu sản phẩm, tài liệu xác thực, trace spec và component/maturity docs khi hành vi Harness thay đổi. | Công việc high-risk cần thứ bậc nguồn, quyết định trước đó và kỳ vọng bằng chứng trong ngữ cảnh trước khi triển khai. |

Quy tắc ngân sách:

- Ưu tiên tìm kiếm `rg` có mục tiêu thay vì đọc hàng loạt.
- Đọc phần nhỏ nhất trả lời câu hỏi của pha hiện tại.
- Mở rộng ngữ cảnh khi một retrieval trigger kích hoạt.
- Không tiếp tục đọc lịch sử không liên quan sau khi lane, file bị ảnh hưởng
  và đường xác thực đã rõ.

## Hành Vi Bổ Sung

Các quy tắc này không thay thế `AGENTS.md`. Agent vẫn nên đọc các tài liệu
entrypoint ổn định được liệt kê tại đó trước khi làm việc. Tài liệu này giải
thích cần truy xuất gì sau ngữ cảnh ban đầu đó, dựa trên lane, pha và trigger.

## Checklist Review

Trước khi triển khai:

- Lane đã được chọn từ `docs/FEATURE_INTAKE.md`.
- Tài liệu sản phẩm hoặc gói story liên quan đã được xác định.
- Mọi trigger high-risk đã được xử lý.

Trước phản hồi cuối:

- Bằng chứng xác thực đã được đọc.
- `docs/TRACE_SPEC.md` đã được đọc cho tác vụ normal/high-risk.
- Trace cuối bao gồm file đã đọc, file đã đổi, kết quả và ma sát khi áp dụng.
