# Stories

Stories là các gói công việc. Chúng chuyển ý định sản phẩm thành công việc
triển khai và xác thực có giới hạn.

Chưa có gói story nào đang hoạt động.

## Story Bình Thường

Dùng `docs/templates/story.md` cho công việc tính năng bình thường.

Đường dẫn gợi ý:

```text
docs/stories/epics/E01-domain-name/US-001-short-story-title.md
```

## Story Rủi Ro Cao

Dùng `docs/templates/high-risk-story/` khi feature intake phân loại công việc
là high-risk.

Đường dẫn gợi ý:

```text
docs/stories/epics/E02-risky-domain/US-012-risky-story-title/
  execplan.md
  overview.md
  design.md
  validation.md
```

## Luồng Trạng Thái

```text
planned -> in_progress -> implemented
                  |
                  v
               changed
                  |
                  v
               retired
```
