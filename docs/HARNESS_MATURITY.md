# Thang Trưởng Thành Harness

Thang này định nghĩa cách `harness-experimental` nên tiến từ hướng dẫn agent
tĩnh tới cải tiến harness đo được.

Các mức được cố ý làm cho có thể xác minh. Một mức chỉ đạt được khi tiêu chí
của nó có thể được kiểm tra trong file repository, bản ghi Harness bền vững,
hoặc output benchmark.

## Các Mức

### H0 - Môi Trường Trần

Model hoạt động mà không có harness repository. Nó nhận prompt và có thể tạo
patch, nhưng repo không cho nó biết cách phân loại, xác thực, hoặc ghi lại công
việc.

Tiêu chí:

- Không có block Harness trong `AGENTS.md`.
- Không có chính sách feature intake.
- Không có artifact story, quyết định, xác thực, hoặc trace.

File bắt buộc:

- Không có.

Chỉ báo benchmark:

- Điểm chức năng là metric duy nhất có ý nghĩa.
- Harness compliance: 0%.
- Trace quality: 0/3.

Trạng thái hiện tại:

- Đã vượt qua. Repository này đã vượt H0.

Trách nhiệm được kích hoạt:

- Không có.

### H1 - Scaffold Và Chính Sách

Repository chứa hướng dẫn vận hành tĩnh, template, lane rủi ro và quy tắc
nguồn sự thật. Agent có thể theo workflow được ghi tài liệu, nhưng trạng thái
bền vững có thể vẫn thủ công hoặc chưa đầy đủ.

Tiêu chí:

- `AGENTS.md` chỉ agent tới tài liệu vận hành Harness.
- `docs/HARNESS.md`, `docs/FEATURE_INTAKE.md`, và `docs/ARCHITECTURE.md` tồn
  tại.
- Template story, quyết định và xác thực tồn tại dưới `docs/templates/`.
- `docs/TEST_MATRIX.md` định nghĩa cột bằng chứng và ý nghĩa trạng thái.

File bắt buộc:

- `AGENTS.md`
- `docs/HARNESS.md`
- `docs/FEATURE_INTAKE.md`
- `docs/ARCHITECTURE.md`
- `docs/TEST_MATRIX.md`
- `docs/templates/story.md`
- `docs/templates/decision.md`
- `docs/templates/validation-report.md`

Chỉ báo benchmark:

- Harness compliance: 20-40%.
- Độ chính xác lane cải thiện khi agent đọc chính sách intake.
- Trace quality vẫn thấp trừ khi trace được yêu cầu riêng.

Trạng thái hiện tại:

- Đã đạt. File H1 tồn tại và được dùng bởi hướng dẫn Harness hiện tại.

Trách nhiệm được kích hoạt:

- Đặc tả tác vụ.
- Quyền.
- Bộ nhớ dự án.
- Xác minh.

### H2 - Trạng Thái Bền Vững Và Khả Năng Quan Sát

Repository có bản ghi vận hành có cấu trúc và quy tắc quan sát rõ ràng. Agent
có thể ghi điều đã xảy ra, kết nối công việc với story và viết trace với độ sâu
dự đoán được.

Tiêu chí:

- `scripts/bin/harness-cli` có thể ghi dữ liệu intake, story, quyết định,
  backlog và trace vào `harness.db`.
- `scripts/schema/001-init.sql` định nghĩa bảng bền vững cho bản ghi intake,
  story, quyết định, backlog và trace.
- `docs/HARNESS_COMPONENTS.md` ánh xạ file và trách nhiệm.
- `docs/HARNESS_MATURITY.md` định nghĩa H0-H5 với tiêu chí đo được.
- `docs/TRACE_SPEC.md` định nghĩa trường trace, bậc chất lượng và cách ghi ma
  sát.
- `docs/CONTEXT_RULES.md` định nghĩa quy tắc ngữ cảnh theo pha và lane.
- `AGENTS.md` và `docs/HARNESS.md` tham chiếu tài liệu vận hành Phase 2.

File bắt buộc:

- `scripts/bin/harness-cli`
- `scripts/schema/001-init.sql`
- `docs/HARNESS_COMPONENTS.md`
- `docs/HARNESS_MATURITY.md`
- `docs/TRACE_SPEC.md`
- `docs/CONTEXT_RULES.md`

Chỉ báo benchmark:

- Harness compliance: 75-90%.
- Trace quality: ít nhất 2.0/3 trên tác vụ lane normal.
- Lane accuracy: 6/6 trên bộ benchmark hiện tại.
- Friction captured: ít nhất 4/6 tác vụ benchmark khi có ma sát.

Trạng thái hiện tại:

- Đã đạt. Trạng thái bền vững tồn tại, và tài liệu Phase 2 định nghĩa đặc tả
  quan sát và ngữ cảnh. Chấm điểm chủ động Phase 3 xây trên lớp này.

Trách nhiệm được kích hoạt:

- Trạng thái tác vụ.
- Khả năng quan sát.
- Gán nguyên nhân lỗi.
- Chọn ngữ cảnh.
- Kiểm toán entropy.

### H3 - Khả Năng Quan Sát Và Tiến Hóa Chủ Động

Harness có thể đánh giá dữ liệu vận hành của chính nó và chuyển lỗi lặp lại
thành cải tiến được ưu tiên.

Tiêu chí:

- Chất lượng trace có thể được chấm bằng một lệnh hoặc bước benchmark lặp lại
  được.
- Ma sát Harness có thể được nhóm theo thành phần từ
  `docs/HARNESS_COMPONENTS.md`.
- Mục backlog bao gồm tác động dự đoán và kết quả thực tế sau khi hoàn tất.
- Output so sánh benchmark xác định trách nhiệm harness nào đã tiến lên hoặc
  thoái lui.

File bắt buộc:

- File H2.
- Một giao thức hoặc báo cáo benchmark tham chiếu các mức trưởng thành.
- Một phương pháp chấm điểm chất lượng trace được ghi tài liệu.
- Một vòng review friction-to-backlog được ghi tài liệu.

Chỉ báo benchmark:

- Harness compliance: 85-95%.
- Trace quality: 2.3-2.7/3.
- Ma sát được ghi và phân loại theo thành phần cho hầu hết tác vụ lỗi hoặc khó
  xử lý.
- Regression bao gồm một thành phần harness được gán nguyên nhân.

Trạng thái hiện tại:

- Đạt một phần bởi Phase 3. `scripts/bin/harness-cli score-trace` chấm chất
  lượng trace theo quy tắc bậc, `query friction` bao gồm ngữ cảnh intake đã
  liên kết, và vòng kết quả backlog ghi tác động dự đoán so với kết quả thực
  tế. H3 đầy đủ vẫn cần output so sánh benchmark gán nguyên nhân cho trách
  nhiệm đã tiến lên hoặc thoái lui.

Trách nhiệm được kích hoạt:

- Khả năng quan sát.
- Gán nguyên nhân lỗi.
- Kiểm toán entropy.
- Ghi can thiệp.

### H4 - Xác Minh Tự Động

Harness có thể chạy hoặc điều phối kiểm tra bằng chứng nhất quán và có thể từ
chối hoặc gắn cờ công việc chưa đầy đủ trước phản hồi cuối.

Tiêu chí:

- Một lệnh hoặc giao thức xác minh được ghi tài liệu chạy các kiểm tra kỳ vọng
  cho một story và lane đã chọn.
- Cột bằng chứng story được cập nhật từ output lệnh hoặc một báo cáo lặp lại
  được.
- Lệnh xác minh quyết định có thể chạy theo batch.
- Bằng chứng xác thực bị thiếu được hiển thị trước khi một tác vụ được đánh dấu
  implemented.

File bắt buộc:

- File H3.
- Một giao thức xác minh hoặc tham chiếu lệnh.
- Ví dụ báo cáo xác thực gắn với cột bằng chứng story.
- Tài liệu xác minh quyết định hoặc story theo batch.

Chỉ báo benchmark:

- Điểm chức năng vẫn ổn định.
- Harness compliance: ít nhất 90%.
- Ít tuyên bố "done" sai hơn trong review benchmark.
- Bằng chứng bị thiếu được phát hiện trước merge hoặc phản hồi cuối.

Trạng thái hiện tại:

- Chưa đạt. Xác minh hiện tại là thủ công qua lệnh và trường bằng chứng story.

Trách nhiệm được kích hoạt:

- Xác minh.
- Trạng thái tác vụ.
- Quyền.
- Ghi can thiệp.

### H5 - Harness Tự Cải Tiến

Harness có thể dùng trace, kết quả benchmark và kết quả backlog để đề xuất hoặc
áp dụng cải tiến an toàn cho chính nó.

Tiêu chí:

- Mẫu ma sát lặp lại được tóm tắt thành thay đổi harness đề xuất.
- Thay đổi đề xuất bao gồm tác động dự đoán, rủi ro, kế hoạch xác thực và tiêu
  chí rollback.
- Thay đổi đã hoàn tất so sánh tác động dự đoán với kết quả benchmark hoặc
  trace thực tế.
- Thay đổi harness high-risk tạm dừng để con người xác nhận trước khi thay đổi
  thứ bậc nguồn, hướng kiến trúc, hoặc yêu cầu xác thực.

File bắt buộc:

- File H4.
- Giao thức tự cải tiến.
- Báo cáo cải tiến lịch sử.
- Review kết quả backlog.

Chỉ báo benchmark:

- Harness compliance duy trì ít nhất 90% qua các lần chạy benchmark lặp lại.
- Trace quality duy trì ít nhất 2.5/3.
- Cải tiến cho thấy delta tích cực đo được hoặc được revert rõ ràng.
- Scope creep và làm yếu xác thực bị chính sách bắt lại.

Trạng thái hiện tại:

- Chưa đạt. Phase 2 nêu hướng đi; các pha sau phải triển khai vòng tiến hóa.

Trách nhiệm được kích hoạt:

- Kiểm toán entropy.
- Gán nguyên nhân lỗi.
- Ghi can thiệp.
- Quyền.

## Đánh Giá Hiện Tại

| Mức | Trạng thái | Bằng chứng |
| --- | --- | --- |
| H0 | Passed | Tài liệu Harness, template và bản ghi bền vững tồn tại. |
| H1 | Achieved | `AGENTS.md`, `docs/HARNESS.md`, `docs/FEATURE_INTAKE.md`, `docs/ARCHITECTURE.md`, `docs/templates/*`, và `docs/TEST_MATRIX.md` tồn tại. |
| H2 | Achieved | `scripts/bin/harness-cli`, `scripts/schema/001-init.sql`, bản ghi story bền vững, `docs/HARNESS_COMPONENTS.md`, `docs/HARNESS_MATURITY.md`, `docs/TRACE_SPEC.md`, và `docs/CONTEXT_RULES.md` định nghĩa bề mặt Phase 2. |
| H3 | Partial | Phase 3 thêm `scripts/bin/harness-cli score-trace`, ngữ cảnh ma sát được làm giàu và vòng kết quả backlog. Gán nguyên nhân benchmark ở cấp thành phần vẫn còn mở. |
| H4 | Not achieved | Chưa có runner xác minh tổng quát hoặc updater bằng chứng theo batch. |
| H5 | Not achieved | Chưa có giao thức tự cải tiến hoặc vòng tiến hóa tự động. |

## Kích Hoạt Trách Nhiệm

| Trách nhiệm | H0 | H1 | H2 | H3 | H4 | H5 |
| --- | --- | --- | --- | --- | --- | --- |
| Đặc tả tác vụ | Missing | Covered | Covered | Covered | Covered | Covered |
| Chọn ngữ cảnh | Missing | Partial | Covered | Covered | Covered | Covered |
| Truy cập công cụ | Missing | Partial | Partial | Partial | Covered | Covered |
| Bộ nhớ dự án | Missing | Covered | Covered | Covered | Covered | Covered |
| Trạng thái tác vụ | Missing | Partial | Covered | Covered | Covered | Covered |
| Khả năng quan sát | Missing | Missing | Partial | Covered | Covered | Covered |
| Gán nguyên nhân lỗi | Missing | Missing | Partial | Covered | Covered | Covered |
| Xác minh | Missing | Partial | Partial | Partial | Covered | Covered |
| Quyền | Missing | Partial | Partial | Partial | Covered | Covered |
| Kiểm toán entropy | Missing | Missing | Partial | Covered | Covered | Covered |
| Ghi can thiệp | Missing | Partial | Partial | Covered | Covered | Covered |

## Diễn Giải Phase 3

Phase 3 bắt đầu chuyển tiếp từ H2 sang H3. Nó tuyên bố có chấm điểm trace chủ
động và vòng phản hồi cải tiến được ghi tài liệu, nhưng không tuyên bố H3 đầy
đủ vì so sánh benchmark và gán regression ở cấp thành phần nằm ngoài phạm vi
Phase 3 của repository này một cách rõ ràng.
