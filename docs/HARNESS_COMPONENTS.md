# Thành Phần Harness

Taxonomy này ánh xạ repository `harness-experimental` hiện tại tới hai khung
thành phần được Phase 2 dùng và được công việc quan sát chủ động Phase 3 cập
nhật:

- Trách nhiệm Runtime Substrate: 11 khu vực trách nhiệm mà harness nên bao phủ.
- Phân rã NexAU: bảy bề mặt triển khai ảnh hưởng tới hành vi agent.

Giá trị trạng thái:

- **Covered**: repository có file, lệnh, hoặc bản ghi rõ ràng cho trách nhiệm
  này.
- **Partial**: repository có một phần hỗ trợ, nhưng hỗ trợ còn chưa đầy đủ,
  thủ công, hoặc chưa được đo.
- **Missing**: chưa có hỗ trợ có ý nghĩa.

## Bản Đồ Trách Nhiệm

| # | Trách nhiệm | Trạng thái | File Harness | Bằng chứng | Khoảng trống |
| --- | --- | --- | --- | --- | --- |
| 1 | Đặc tả tác vụ | Covered | `AGENTS.md`, `docs/FEATURE_INTAKE.md`, `docs/templates/story.md`, `docs/templates/spec-intake.md`, `docs/templates/high-risk-story/*`, `docs/stories/*`, bảng `intake`, bảng `story` | Yêu cầu được phân loại theo type và lane trước khi triển khai; công việc normal và high-risk có template và dòng story bền vững. | Giữ gói story đồng bộ với tài liệu sản phẩm tương lai. |
| 2 | Chọn ngữ cảnh | Covered | `AGENTS.md`, `docs/CONTEXT_RULES.md`, `docs/ARCHITECTURE.md`, `docs/decisions/*`, `docs/product/README.md` | Phase 2 thêm quy tắc ngữ cảnh theo pha và lane cùng trigger truy xuất trong khi vẫn giữ danh sách entry ổn định trong `AGENTS.md`. | Tự động hóa tương lai có thể cưỡng chế chọn ngữ cảnh hoặc đo việc đọc quá mức. |
| 3 | Truy cập công cụ | Partial | `scripts/bin/harness-cli`, `scripts/README.md`, `crates/harness-cli/*`, `scripts/install-harness.sh`, `scripts/build-harness-cli-release.sh` | Harness CLI cung cấp lệnh vận hành cho intake, stories, quyết định, backlog, traces, chấm điểm trace và truy vấn. | Chưa có registry công cụ, hồ sơ quyền, hoặc manifest năng lực ở dạng máy đọc được. |
| 4 | Bộ nhớ dự án | Covered | `docs/HARNESS.md`, `docs/decisions/*`, `docs/GLOSSARY.md`, `docs/HARNESS_BACKLOG.md`, `docs/stories/*`, `harness.db`, các bảng `decision`, `backlog`, và `trace` | Quyết định, backlog, stories và traces giữ tri thức bền vững qua các tác vụ. | Công việc tương lai nên thêm kiểm tra stale và tóm tắt trace cũ. |
| 5 | Trạng thái tác vụ | Covered | `scripts/bin/harness-cli query matrix`, `docs/TEST_MATRIX.md`, bảng `intake`, bảng `story`, bảng `trace` | Bản ghi bền vững theo dõi intake, trạng thái story, cột bằng chứng và trace tác vụ. | Thêm kiểm tra vòng đời để story in-progress không bị quên. |
| 6 | Khả năng quan sát | Partial | `docs/TRACE_SPEC.md`, bảng `trace`, `scripts/bin/harness-cli score-trace`, `scripts/bin/harness-cli query traces`, `scripts/bin/harness-cli query friction`, `docs/HARNESS_MATURITY.md` | Trace có thể được ghi, chấm theo quy tắc bậc và review cùng ngữ cảnh ma sát. | Repo này chưa có dashboard hoặc nạp benchmark. |
| 7 | Gán nguyên nhân lỗi | Partial | `docs/HARNESS_COMPONENTS.md`, `docs/TRACE_SPEC.md`, `trace.errors`, `trace.harness_friction`, `docs/HARNESS_BACKLOG.md`, bảng `backlog`, `scripts/bin/harness-cli query friction` | Lỗi có thể được gắn với file, thành phần, ma sát, đề xuất backlog và ngữ cảnh intake lane/type đã liên kết. | Chưa có gán nguyên nhân tự động từ lỗi benchmark tới thành phần harness. |
| 8 | Xác minh | Partial | `docs/TEST_MATRIX.md`, `scripts/bin/harness-cli query matrix`, `scripts/bin/harness-cli score-trace`, cột bằng chứng `story`, `.github/workflows/harness-cli-release.yml`, `docs/templates/validation-report.md` | Story ghi cột bằng chứng, chất lượng trace có thể kiểm tra cơ học và release workflow xác minh release Rust CLI. | Repo này chưa có runner xác minh tổng quát, file giao thức benchmark, hoặc tự động hóa bằng chứng cuối bắt buộc. |
| 9 | Quyền | Partial | `AGENTS.md`, `docs/HARNESS.md`, `docs/FEATURE_INTAKE.md`, `docs/ARCHITECTURE.md`, xử lý xung đột installer trong `scripts/install-harness.sh` | Chính sách mô tả khi agent có thể cập nhật tài liệu và khi phải hỏi trước thay đổi kiến trúc hoặc workflow. | Quyền chỉ ở mức hướng dẫn; chưa có lớp chính sách cưỡng chế hoặc allowlist lệnh. |
| 10 | Kiểm toán entropy | Partial | `docs/HARNESS_BACKLOG.md`, bảng `backlog`, `trace.harness_friction`, `docs/HARNESS_MATURITY.md` | Quy tắc tăng trưởng ghi ma sát, mục backlog có thể so sánh tác động dự đoán với kết quả thực tế, và Phase 2 định nghĩa chuyển động maturity. | Chưa có drift detector, stale-doc audit, hoặc điểm entropy. |
| 11 | Ghi can thiệp | Partial | bảng `trace`, `docs/decisions/*`, `docs/stories/*`, `docs/HARNESS.md` | Trace và quyết định có thể ghi hành động, quyết định và kết quả. | Can thiệp của con người chưa tách khỏi hành động agent bình thường, và chưa có schema review-event. |

## Đối Chiếu NexAU

| Thành phần | Tương đương trong Harness | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| System prompts | `AGENTS.md` cộng với tài liệu chính sách Harness | Covered | `AGENTS.md` là shim ổn định; `docs/HARNESS.md`, `docs/FEATURE_INTAKE.md`, và `docs/CONTEXT_RULES.md` chứa hướng dẫn vận hành tiến hóa. |
| Tool descriptions | `scripts/README.md`, `docs/HARNESS.md`, `docs/TRACE_SPEC.md`, help CLI từ `crates/harness-cli/src/interface.rs` | Partial | Lệnh và chấm điểm trace đã được ghi tài liệu, nhưng chưa có schema công cụ độc lập hoặc tham chiếu lệnh được tạo. |
| Tool implementations | `scripts/bin/harness-cli`, `crates/harness-cli/*`, `scripts/schema/001-init.sql` | Covered | Rust CLI là triển khai lớp bền vững chính và entrypoint cục bộ ổn định trong repo. |
| Middleware | logic an toàn installer, workflow feature intake | Partial | Installer và process intake điều phối công việc, nhưng chưa có runtime middleware cưỡng chế chính sách. |
| Skills | `docs/templates/*`, `docs/FEATURE_INTAKE.md`, `docs/CONTEXT_RULES.md`, `docs/TRACE_SPEC.md` | Partial | Thủ tục tái sử dụng tồn tại ở markdown, không phải skill agent có thể chạy hoặc cài. |
| Sub-agents | Không có trong repository này | Missing | Chưa có agent chuyên trách được ủy quyền hoặc giao thức sub-agent. |
| Long-term memory | `harness.db`, `docs/decisions/*`, `docs/stories/*`, `docs/HARNESS_BACKLOG.md`, `docs/GLOSSARY.md` | Covered | Bản ghi bền vững và quyết định markdown giữ lịch sử tác vụ và từ vựng dự án. |

## Kiểm Kê File

Mọi file dự án được theo dõi cộng với file đầu vào Phase 2 được ánh xạ tới ít
nhất một trách nhiệm Runtime Substrate.

| File | Trách nhiệm chính | Trách nhiệm phụ |
| --- | --- | --- |
| `.gitignore` | Truy cập công cụ | Trạng thái tác vụ |
| `AGENTS.md` | Chọn ngữ cảnh | Đặc tả tác vụ, quyền |
| `README.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `CONTRIBUTING.md` | Ghi can thiệp | Bộ nhớ dự án |
| `Cargo.toml` | Truy cập công cụ | Xác minh |
| `Cargo.lock` | Truy cập công cụ | Xác minh |
| `PHASE2.md` | Đặc tả tác vụ | Khả năng quan sát, chọn ngữ cảnh |
| `PHASE3.md` | Đặc tả tác vụ | Khả năng quan sát, xác minh, kiểm toán entropy |
| `crates/harness-cli/Cargo.toml` | Truy cập công cụ | Xác minh |
| `crates/harness-cli/src/main.rs` | Truy cập công cụ | Triển khai công cụ |
| `crates/harness-cli/src/domain.rs` | Truy cập công cụ | Trạng thái tác vụ, xác minh |
| `crates/harness-cli/src/application.rs` | Truy cập công cụ | Trạng thái tác vụ |
| `crates/harness-cli/src/infrastructure.rs` | Truy cập công cụ | Bộ nhớ dự án, trạng thái tác vụ, khả năng quan sát |
| `crates/harness-cli/src/interface.rs` | Truy cập công cụ | Chọn ngữ cảnh, xác minh |
| `docs/ARCHITECTURE.md` | Quyền | Chọn ngữ cảnh, đặc tả tác vụ |
| `docs/FEATURE_INTAKE.md` | Đặc tả tác vụ | Quyền, chọn ngữ cảnh |
| `docs/GLOSSARY.md` | Bộ nhớ dự án | Chọn ngữ cảnh |
| `docs/HARNESS.md` | Đặc tả tác vụ | Bộ nhớ dự án, trạng thái tác vụ, quyền |
| `docs/HARNESS_BACKLOG.md` | Kiểm toán entropy | Bộ nhớ dự án, gán nguyên nhân lỗi |
| `docs/HARNESS_COMPONENTS.md` | Gán nguyên nhân lỗi | Khả năng quan sát, kiểm toán entropy |
| `docs/HARNESS_MATURITY.md` | Kiểm toán entropy | Khả năng quan sát, xác minh |
| `docs/CONTEXT_RULES.md` | Chọn ngữ cảnh | Quyền, đặc tả tác vụ |
| `docs/TRACE_SPEC.md` | Khả năng quan sát | Gán nguyên nhân lỗi, ghi can thiệp |
| `docs/README.md` | Bộ nhớ dự án | Chọn ngữ cảnh |
| `docs/TEST_MATRIX.md` | Xác minh | Trạng thái tác vụ |
| `docs/decisions/0001-harness-first-development.md` | Bộ nhớ dự án | Quyền |
| `docs/decisions/0002-post-spec-product-lifecycle.md` | Bộ nhớ dự án | Đặc tả tác vụ |
| `docs/decisions/0003-generic-spec-intake-harness.md` | Bộ nhớ dự án | Đặc tả tác vụ |
| `docs/decisions/0004-sqlite-durable-layer.md` | Bộ nhớ dự án | Khả năng quan sát, trạng thái tác vụ |
| `docs/decisions/0005-prebuilt-rust-harness-cli.md` | Bộ nhớ dự án | Truy cập công cụ |
| `docs/decisions/README.md` | Bộ nhớ dự án | Chọn ngữ cảnh |
| `docs/demo/README.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `docs/product/README.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `docs/review-fixes-1d30bf62-to-main.md` | Ghi can thiệp | Gán nguyên nhân lỗi, xác minh |
| `docs/stories/README.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `docs/stories/US-001-install-harness.md` | Đặc tả tác vụ | Xác minh, ghi can thiệp |
| `docs/stories/US-008-trace-quality-scoring.md` | Đặc tả tác vụ | Khả năng quan sát, xác minh |
| `docs/stories/US-009-enriched-friction-query.md` | Đặc tả tác vụ | Gán nguyên nhân lỗi, khả năng quan sát |
| `docs/stories/US-011-backlog-outcome-workflow.md` | Đặc tả tác vụ | Kiểm toán entropy, bộ nhớ dự án |
| `docs/stories/backlog.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `docs/stories/epics/README.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `docs/stories/epics/E01-durable-layer/US-002-rust-harness-cli/overview.md` | Đặc tả tác vụ | Bộ nhớ dự án |
| `docs/stories/epics/E01-durable-layer/US-002-rust-harness-cli/design.md` | Đặc tả tác vụ | Truy cập công cụ, quyền |
| `docs/stories/epics/E01-durable-layer/US-002-rust-harness-cli/execplan.md` | Đặc tả tác vụ | Xác minh, trạng thái tác vụ |
| `docs/stories/epics/E01-durable-layer/US-002-rust-harness-cli/validation.md` | Xác minh | Ghi can thiệp |
| `docs/stories/epics/E02-phase-2-observability-taxonomy/phase-2-progress.md` | Trạng thái tác vụ | Ghi can thiệp |
| `docs/templates/decision.md` | Bộ nhớ dự án | Đặc tả tác vụ |
| `docs/templates/spec-intake.md` | Đặc tả tác vụ | Chọn ngữ cảnh |
| `docs/templates/story.md` | Đặc tả tác vụ | Xác minh |
| `docs/templates/validation-report.md` | Xác minh | Ghi can thiệp |
| `docs/templates/high-risk-story/overview.md` | Đặc tả tác vụ | Chọn ngữ cảnh |
| `docs/templates/high-risk-story/design.md` | Đặc tả tác vụ | Quyền |
| `docs/templates/high-risk-story/execplan.md` | Trạng thái tác vụ | Xác minh |
| `docs/templates/high-risk-story/validation.md` | Xác minh | Gán nguyên nhân lỗi |
| `scripts/README.md` | Truy cập công cụ | Chọn ngữ cảnh |
| `scripts/bin/harness-cli` | Truy cập công cụ | Trạng thái tác vụ, khả năng quan sát |
| `scripts/bin/harness-cli` | Truy cập công cụ | Trạng thái tác vụ, khả năng quan sát |
| `scripts/install-harness.sh` | Truy cập công cụ | Quyền |
| `scripts/build-harness-cli-release.sh` | Xác minh | Truy cập công cụ |
| `scripts/schema/001-init.sql` | Trạng thái tác vụ | Khả năng quan sát, bộ nhớ dự án |
| `.github/ISSUE_TEMPLATE/agent-failure-case.md` | Gán nguyên nhân lỗi | Kiểm toán entropy |
| `.github/ISSUE_TEMPLATE/pattern-request.md` | Kiểm toán entropy | Ghi can thiệp |
| `.github/ISSUE_TEMPLATE/real-world-example.md` | Bộ nhớ dự án | Ghi can thiệp |
| `.github/workflows/harness-cli-release.yml` | Xác minh | Truy cập công cụ |

## Tóm Tắt Độ Bao Phủ

- Covered: 4/11 trách nhiệm.
- Partial: 7/11 trách nhiệm.
- Missing: 0/11 trách nhiệm.

Trách nhiệm đã covered:

- Đặc tả tác vụ.
- Chọn ngữ cảnh.
- Bộ nhớ dự án.
- Trạng thái tác vụ.

Trách nhiệm partial:

- Truy cập công cụ.
- Khả năng quan sát.
- Gán nguyên nhân lỗi.
- Xác minh.
- Quyền.
- Kiểm toán entropy.
- Ghi can thiệp.

Phase 3 bắt đầu chuyển các khu vực quan sát partial thành kiểm tra đo được:
chất lượng trace có thể được chấm, output ma sát bao gồm ngữ cảnh tác vụ, và
cải tiến backlog có thể so sánh tác động dự đoán với kết quả thực tế. Các pha
sau nên tập trung vào nạp benchmark, gán nguyên nhân ở cấp thành phần và điều
phối xác minh.
