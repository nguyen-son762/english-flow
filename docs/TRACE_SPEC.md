# Đặc Tả Trace

Bảng `trace` ghi điều đã xảy ra trong một tác vụ Harness. Tài liệu này định
nghĩa độ sâu và định dạng kỳ vọng cho từng trường để trace hữu ích cho review,
chấm điểm benchmark, gán nguyên nhân lỗi và tiến hóa harness tương lai.

Schema hiện tại nằm trong `scripts/schema/001-init.sql` dưới bảng `trace`.
Phase 2 không thay đổi schema.

## Tham Chiếu Trường

| Trường | Kiểu | Bắt buộc | Định dạng | Ví dụ |
| --- | --- | --- | --- | --- |
| `id` | INTEGER | Tự động | Khóa chính SQLite autoincrement. Không đặt thủ công. | `42` |
| `created_at` | TEXT | Tự động | SQLite `datetime('now')`. Không đặt thủ công. | `2026-05-27 09:24:37` |
| `task_summary` | TEXT | Có | Một câu, ít nhất 10 ký tự, nêu kết quả hoặc kết quả đã cố đạt. | `Completed Phase 2 docs-only observability and taxonomy specification` |
| `intake_id` | INTEGER | Standard+ khi đã ghi intake | ID integer từ dòng `intake` liên quan. | `36` |
| `story_id` | TEXT | Standard+ khi công việc ánh xạ tới một story | Story id từ bảng `story`. Dùng story chính khi một trace bao phủ nhiều story; liệt kê phần còn lại trong `notes`. | `US-004` |
| `agent` | TEXT | Tùy chọn cho minimal; Standard+ kỳ vọng có | Tên agent/tool ngắn. | `codex` |
| `actions_taken` | TEXT | Standard+ | Text mảng JSON. Với CLI hiện tại, truyền danh sách phân tách bằng dấu phẩy và CLI lưu text JSON. | `["read PHASE2.md","drafted TRACE_SPEC.md","updated HARNESS.md"]` |
| `files_read` | TEXT | Standard+ | Text mảng JSON gồm đường dẫn hoặc tên lệnh. Với CLI hiện tại, truyền danh sách phân tách bằng dấu phẩy. | `["PHASE2.md","docs/HARNESS.md","scripts/bin/harness-cli query matrix"]` |
| `files_changed` | TEXT | Standard+ | Text mảng JSON gồm đường dẫn file đã đổi. Với CLI hiện tại, truyền danh sách phân tách bằng dấu phẩy; chỉ bỏ qua khi không file nào đổi. | `["docs/TRACE_SPEC.md","docs/HARNESS.md"]` |
| `decisions_made` | TEXT | Detailed | Text mảng JSON gồm chuỗi quyết định. Bao gồm quyết định phạm vi, lựa chọn xác thực và non-goal rõ ràng. | `["Kept Phase 2 docs-only; installer propagation remains out of scope"]` |
| `errors` | TEXT | Standard+ nếu có lỗi; Detailed luôn có | Text mảng JSON gồm chuỗi lỗi hoặc blocker. Cho đến khi CLI hỗ trợ mảng rỗng trực tiếp, dùng `none` khi trace detailed cần bằng chứng không lỗi rõ ràng. | `["git diff --check failed before whitespace fix"]` |
| `outcome` | TEXT | Có trước phản hồi cuối | Một trong `completed`, `blocked`, `partial`, hoặc `failed`. | `completed` |
| `duration_seconds` | INTEGER | Detailed khi có | Ước tính hoặc đo thời lượng bằng số nguyên dương. Để null nếu không biết. | `1800` |
| `token_estimate` | INTEGER | Detailed khi có | Ước tính số nguyên dương. Để null nếu không biết. | `24000` |
| `harness_friction` | TEXT | Standard+ khi có ma sát; Detailed luôn có | Văn bản tự do nêu điều khó, thiếu, mơ hồ, hoặc lặp lại. Chỉ dùng `none` khi agent đã chủ động kiểm tra và không thấy ma sát. | `New Phase 2 docs are not in installer copy list; recorded as out-of-scope follow-up.` |
| `notes` | TEXT | Tùy chọn | Văn bản tự do cho ngữ cảnh review không phù hợp với trường khác. | `Trace covers US-003, US-004, US-005, and US-006.` |

## Bậc Chất Lượng

### Minimal (score: 1)

Trường tối thiểu:

- `task_summary` đã điền và dài ít nhất 10 ký tự.
- `outcome` đã điền trước phản hồi cuối.

Chấp nhận cho:

- Tác vụ lane tiny không có thay đổi file hoặc chỉ chỉnh copy/tài liệu rủi ro
  thấp.

Không chấp nhận cho:

- Công việc normal hoặc high-risk.
- Bất kỳ công việc nào phát hiện ma sát, lỗi, hoặc thiếu đường xác thực.

### Standard (score: 2)

Trường tối thiểu:

- Tất cả trường Minimal.
- `intake_id` khi đã ghi intake.
- `story_id` khi công việc ánh xạ gọn tới một story.
- `agent`.
- `actions_taken` là text mảng JSON.
- `files_read` là text mảng JSON.
- `files_changed` là text mảng JSON.
- Ít nhất một trong `errors` hoặc `harness_friction`.

Bắt buộc cho:

- Tác vụ lane normal.
- Tác vụ tiny thay đổi hướng dẫn Harness, kỳ vọng xác thực, hoặc bản ghi bền
  vững.

Trace Standard có thể để trống `duration_seconds`, `token_estimate`, và
`decisions_made` khi các chi tiết đó không hữu ích.

### Detailed (score: 3)

Trường tối thiểu:

- Tất cả trường Standard.
- `decisions_made` là text mảng JSON.
- `errors` là text mảng JSON, dùng `none` với CLI hiện tại khi không có lỗi.
- `harness_friction`, chỉ dùng `none` sau khi kiểm tra ma sát.
- `duration_seconds` hoặc ghi chú giải thích vì sao không có thời lượng.
- `token_estimate` hoặc ghi chú giải thích vì sao không có ước tính token.
- `notes` khi một trace bao phủ nhiều story, nhiều cờ rủi ro, hoặc xác thực bị
  bỏ qua.

Bắt buộc cho:

- Tác vụ high-risk.
- Thay đổi chạm tới hướng kiến trúc, thứ bậc nguồn sự thật, yêu cầu xác thực,
  auth, authorization, mất dữ liệu, audit/security, hoặc hành vi provider bên
  ngoài.
- Công việc benchmark hoặc release nơi review sau này cần bằng chứng chính xác.

## Ánh Xạ Lane

| Lane | Bậc kỳ vọng | Hành vi trace tối thiểu |
| --- | --- | --- |
| Tiny | Minimal | Ghi summary và outcome; dùng Standard nếu có ma sát hoặc tài liệu Harness thay đổi. |
| Normal | Standard | Ghi intake, actions, files read, files changed, outcome và friction/errors. |
| High-risk | Detailed | Ghi mọi trường hoặc giải thích rõ ước tính duration/token không có. |

## Giao Thức Ghi Ma Sát

Điền `harness_friction` khi bất kỳ điều nào sau xảy ra:

- Agent phải suy luận một quy tắc hoặc nguồn sự thật bị thiếu.
- Xác thực bắt buộc không rõ, không có, hoặc quá đắt để chạy.
- Một tài liệu, bản ghi bền vững, hoặc gói story stale hoặc mâu thuẫn.
- Tác vụ làm lộ một bước thủ công lặp lại nên trở thành template, lệnh, hoặc
  checklist.
- Một thay đổi được yêu cầu nằm ngoài phạm vi nhưng có khả năng quan trọng về
  sau.
- Lỗi benchmark hoặc review không thể gán cho một thành phần.

Cách viết ma sát:

- Nêu nỗi đau cụ thể, không nêu cảm giác mơ hồ.
- Bao gồm năng lực còn thiếu hoặc mâu thuẫn.
- Nếu ma sát nên trở thành công việc, cũng thêm hoặc cập nhật mục backlog bằng
  `scripts/bin/harness-cli backlog add`.
- Nếu không có ma sát, chỉ dùng `none` cho trace Detailed.

Ma sát tốt:

```text
New Phase 2 docs are not copied by scripts/install-harness.sh, but installer
propagation is out of scope for docs-only Phase 2.
```

Ma sát yếu:

```text
docs confusing
```

## Ví Dụ

### Trace Tốt (Detailed)

```bash
scripts/bin/harness-cli trace \
  --summary "Completed high-risk auth role migration with audit proof" \
  --intake 51 \
  --story US-014 \
  --agent codex \
  --outcome completed \
  --duration 4200 \
  --tokens 52000 \
  --actions "read access-control docs,created migration,updated audit tests,ran integration suite" \
  --read "docs/product/permissions.md,docs/decisions/0008-auth-boundary.md,src/auth/roles.ts" \
  --changed "src/auth/roles.ts,src/audit/events.ts,tests/auth-roles.test.ts" \
  --decisions "kept manager role scoped to workspace,recorded audit event on every role change" \
  --errors "none" \
  --friction "Existing permission docs did not define delegated admin; added backlog item for role glossary." \
  --notes "Detailed trace required because the task touched authorization and audit behavior."
```

### Trace Đủ Dùng (Standard)

```bash
scripts/bin/harness-cli trace \
  --summary "Added Phase 2 trace specification and Harness reference" \
  --intake 36 \
  --story US-004 \
  --agent codex \
  --outcome completed \
  --actions "read PHASE2.md,drafted TRACE_SPEC.md,updated HARNESS.md,ran rg checks" \
  --read "PHASE2.md,docs/HARNESS.md,scripts/schema/001-init.sql" \
  --changed "docs/TRACE_SPEC.md,docs/HARNESS.md" \
  --friction "none"
```

### Trace Không Đủ

```bash
scripts/bin/harness-cli trace \
  --summary "did phase 2" \
  --outcome completed
```

Vì sao trace này không đủ cho công việc Phase 2 lane normal:

- Nó không xác định hành động.
- Nó không liệt kê file đã đọc hoặc đã đổi.
- Nó không kết nối với intake hoặc story.
- Nó không có tín hiệu ma sát hoặc lỗi.

## Checklist Review

Trước phản hồi cuối, kiểm tra:

- Bậc trace khớp với lane.
- Chạy `scripts/bin/harness-cli score-trace` sau khi ghi trace để xác minh cơ
  học rằng trace mới nhất đáp ứng yêu cầu lane intake đã liên kết. Dùng
  `scripts/bin/harness-cli score-trace --id N` khi review một trace cụ thể.
- `files_changed` khớp với tập file đã đổi thực tế ở mức hữu ích.
- `errors` nêu blocker thật hoặc là `none` cho trace Detailed khi dùng CLI hiện
  tại.
- `harness_friction` nêu một vấn đề cụ thể hoặc cố ý là `none`.
- Mọi ma sát nên trở thành công việc tương lai đã được ghi trong backlog.
