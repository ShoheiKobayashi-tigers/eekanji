# eekanji 開発文書

宴会幹事向けアプリ eekanji の開発記録である。開発方式はウォーターフォールとし、各リリースを順に進める。最終的には、企画から景品の発送までを一気通貫で支援する。

## 現在地

- 工程: 発足・計画は承認済み。次は Release 1 要件定義
- 当面の到達点: Release 1 クイズアプリ本リリース（2027/2/28）
- 中間マイルストーン: MVP を利用者に公開（2027/1/14）
- 次の期限: Release 2 出欠管理・受付（2027/6/30）、結婚式・二次会（2027/8/29）
- 次工程: Release 1 要件定義
- 追跡: [GitHub マイルストーン](https://github.com/ShoheiKobayashi-tigers/eekanji/milestones) と [Issue](https://github.com/ShoheiKobayashi-tigers/eekanji/issues)

## 読む順

1. [開発者の思想](./01-philosophy/developer-philosophy.md)
2. [ウォーターフォール開発プロセス](./00-process/waterfall.md)
3. [文書化方針](./00-process/documentation-policy.md)
4. [プロジェクト憲章](./02-kickoff/project-charter.md)
5. [プロジェクト発足記録](./02-kickoff/kickoff.md)
6. [プロダクト最終像](./03-release/product-vision.md)
7. [多段階リリース計画](./03-release/release-plan.md)
8. [Release 1: クイズアプリの位置づけ](./03-release/release-1-quiz.md)
9. [Release 2: 出欠管理・受付機能の位置づけ](./03-release/release-2-attendance-reception.md)
10. [決定ログ](./05-decisions/decision-log.md)
11. [AI やり取り記録](./04-ai-log/README.md)
12. [発足のきっかけ（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-motivation.md)
13. [最終像と収益の方針（プロンプト原文）](./04-ai-log/2026-12-21-product-vision.md)
14. [期限と後続リリース（プロンプト原文）](./04-ai-log/2026-12-21-schedule.md)
15. [結婚式の日付確定（プロンプト原文）](./04-ai-log/2026-12-21-wedding-date.md)
16. [二次会の日付とリリース日の確定（プロンプト原文）](./04-ai-log/2026-12-21-release-dates.md)
17. [Release 1 の完了定義と期限（プロンプト原文）](./04-ai-log/2026-12-21-release-1-definition.md)
18. [MVP 中間マイルストーン（プロンプト原文）](./04-ai-log/2026-12-21-mvp-milestone.md)
19. [MVP の利用者公開（プロンプト原文）](./04-ai-log/2026-12-21-mvp-public.md)
20. [GitHub のマイルストーンと Issue（プロンプト原文）](./04-ai-log/2026-12-21-github-milestones-issues.md)
21. [発足・計画の完了分類（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-classification.md)
22. [発足・計画の完遂に必要な決定項目（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-decision-items.md)
23. [発足・計画の承認回答（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-approval.md)
24. [計画の承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-plan-approval.md)

## ディレクトリ

| パス | 内容 |
| --- | --- |
| `00-process/` | 開発プロセス、文書の残し方 |
| `01-philosophy/` | 開発者の思想 |
| `02-kickoff/` | プロジェクト発足 |
| `03-release/` | 多段階リリース計画 |
| `04-ai-log/` | AI とのやり取り、プロンプト原文 |
| `05-decisions/` | 決定ログ |

要件定義以降の工程文書は、当該工程に入った時点でディレクトリを追加する。
