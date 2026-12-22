# eekanji 開発文書

宴会幹事向けアプリ eekanji の開発記録である。開発方式はウォーターフォールとし、各リリースを順に進める。最終的には、企画から景品の発送までを一気通貫で支援する。

## 現在地

- 工程: Release 1 基本設計（技術選定の過程）
- 当面の到達点: Release 1 クイズアプリ本リリース（2027/2/28）
- 中間マイルストーン: MVP を利用者に公開（2027/1/14）
- 次の期限: Release 2 出欠管理・受付（2027/6/30）、結婚式・二次会（2027/8/29）
- 次工程: 決定事項を公式文書へ反映する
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
10. [Release 1 要件定義書](./06-requirements/release-1-requirements.md)
11. [ポイント制度の検討](./06-requirements/scoring-options.md)
12. [要件定義書 1次レビュー](./06-requirements/release-1-requirements-review-1.md)
13. [要件定義書 2次レビュー](./06-requirements/release-1-requirements-review-2.md)
14. [要件定義書 3次レビュー](./06-requirements/release-1-requirements-review-3.md)
15. [要件定義書 4次レビュー](./06-requirements/release-1-requirements-review-4.md)
16. [要件定義書 5次レビュー](./06-requirements/release-1-requirements-review-5.md)
17. [要件定義書 6次レビュー（最終レビュー）](./06-requirements/release-1-requirements-review-6.md)
18. [Release 1 ユースケース](./06-requirements/release-1-use-cases.md)
19. [通信不良・一時切断時の提案](./06-requirements/offline-and-disconnect-proposals.md)
20. [決定ログ](./05-decisions/decision-log.md)
21. [AI やり取り記録](./04-ai-log/README.md)
22. [発足のきっかけ（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-motivation.md)
23. [最終像と収益の方針（プロンプト原文）](./04-ai-log/2026-12-21-product-vision.md)
24. [期限と後続リリース（プロンプト原文）](./04-ai-log/2026-12-21-schedule.md)
25. [結婚式の日付確定（プロンプト原文）](./04-ai-log/2026-12-21-wedding-date.md)
26. [二次会の日付とリリース日の確定（プロンプト原文）](./04-ai-log/2026-12-21-release-dates.md)
27. [Release 1 の完了定義と期限（プロンプト原文）](./04-ai-log/2026-12-21-release-1-definition.md)
28. [MVP 中間マイルストーン（プロンプト原文）](./04-ai-log/2026-12-21-mvp-milestone.md)
29. [MVP の利用者公開（プロンプト原文）](./04-ai-log/2026-12-21-mvp-public.md)
30. [GitHub のマイルストーンと Issue（プロンプト原文）](./04-ai-log/2026-12-21-github-milestones-issues.md)
31. [発足・計画の完了分類（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-classification.md)
32. [発足・計画の完遂に必要な決定項目（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-decision-items.md)
33. [発足・計画の承認回答（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-approval.md)
34. [計画の承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-plan-approval.md)
35. [Release 1 要件定義の着手（プロンプト原文）](./04-ai-log/2026-12-22-release-1-requirements.md)
36. [配点案と進行の回答（プロンプト原文）](./04-ai-log/2026-12-22-scoring-and-progress.md)
37. [配点の小数、同着、締切（プロンプト原文）](./04-ai-log/2026-12-22-scoring-details.md)
38. [四捨五入と同着の次順位（プロンプト原文）](./04-ai-log/2026-12-22-rounding-and-tie-rank.md)
39. [要件定義の残項目への回答（プロンプト原文）](./04-ai-log/2026-12-22-requirements-answers.md)
40. [MVP の機能振り分け（プロンプト原文）](./04-ai-log/2026-12-22-mvp-scope.md)
41. [合言葉の単位と満足度の判断（プロンプト原文）](./04-ai-log/2026-12-22-passphrase-and-satisfaction.md)
42. [要件定義の草案をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-draft.md)
43. [要件定義書の1次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-1.md)
44. [1次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-1-answers.md)
45. [会場投影、中間発表、結果出力、通信不良（プロンプト原文）](./04-ai-log/2026-12-22-projection-and-scope-fix.md)
46. [要件定義の1次レビューをコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-1.md)
47. [要件定義の2次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-2.md)
48. [2次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-2-answers.md)
49. [保存期間の確定と2次レビューのコミット（プロンプト原文）](./04-ai-log/2026-12-22-retention-and-commit-review-2.md)
50. [要件定義の3次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-3.md)
51. [3次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-3-answers.md)
52. [スキップ理由の誤変換訂正（プロンプト原文）](./04-ai-log/2026-12-22-skip-time-pressure.md)
53. [要件定義の3次レビューをコミットし、4次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-3.md)
54. [4次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-4-answers.md)
55. [要件定義の4次レビューをコミットし、5次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-4.md)
56. [5次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-5-answers.md)
57. [要件定義の5次レビューをコミットし、6次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-5.md)
58. [要件定義の承認とコミット（プロンプト原文）](./04-ai-log/2026-12-22-requirements-approval.md)
59. [基本設計の技術選定提案（プロンプト原文）](./04-ai-log/2026-12-22-basic-design-tech-proposal.md)
60. [技術選定提案への指摘（データ配置と言語）（プロンプト原文）](./04-ai-log/2026-12-22-tech-proposal-nosql-and-language.md)
61. [データベース配置の比較依頼（プロンプト原文）](./04-ai-log/2026-12-22-database-placement-comparison.md)
62. [保存先の用語説明の依頼（プロンプト原文）](./04-ai-log/2026-12-22-storage-terms-for-beginners.md)
63. [後続リリースを見据えた保存先の確認（プロンプト原文）](./04-ai-log/2026-12-22-storage-future-expansion.md)
64. [保存セットの今後リスク確認（プロンプト原文）](./04-ai-log/2026-12-22-storage-future-risks.md)
65. [Neon 無料枠の親和性と停止回避（プロンプト原文）](./04-ai-log/2026-12-22-neon-affinity-and-silent-stop.md)
66. [無料枠上限の起きやすさ（プロンプト原文）](./04-ai-log/2026-12-22-free-tier-limit-likelihood.md)
67. [推奨セットのリスク受容判断（プロンプト原文）](./04-ai-log/2026-12-22-recommended-set-risk-acceptance.md)
68. [1日1会場前提の訂正（プロンプト原文）](./04-ai-log/2026-12-22-multi-venue-not-assumed.md)
69. [主催者アカウント前倒しのリスク範囲（プロンプト原文）](./04-ai-log/2026-12-22-host-account-risk-scope.md)
70. [有料枠の事前確認（プロンプト原文）](./04-ai-log/2026-12-22-paid-plan-briefing.md)
71. [予約情報からの事前アラート（プロンプト原文）](./04-ai-log/2026-12-22-prealert-from-booking.md)
72. [主催者アカウントとメール運用（プロンプト原文）](./04-ai-log/2026-12-22-host-account-and-mail.md)
73. [いまの運用でのリスク整理（プロンプト原文）](./04-ai-log/2026-12-22-current-ops-risk.md)
74. [運用方針と4つのリスク（プロンプト原文）](./04-ai-log/2026-12-22-four-risks-and-ops.md)
75. [4リスク対応の採用と画像の出し先（プロンプト原文）](./04-ai-log/2026-12-22-adopt-four-risk-responses.md)
76. [画像保管への R2 導入（プロンプト原文）](./04-ai-log/2026-12-22-r2-for-images.md)
77. [技術スタック決定の充足確認（プロンプト原文）](./04-ai-log/2026-12-22-stack-sufficiency.md)
78. [スタック第一候補の採用と MVP 未決（プロンプト原文）](./04-ai-log/2026-12-22-adopt-stack-and-mvp-undecided.md)
79. [MVP 振り分けの回答（プロンプト原文）](./04-ai-log/2026-12-22-mvp-split-answers.md)

## ディレクトリ

| パス | 内容 |
| --- | --- |
| `00-process/` | 開発プロセス、文書の残し方 |
| `01-philosophy/` | 開発者の思想 |
| `02-kickoff/` | プロジェクト発足 |
| `03-release/` | 多段階リリース計画 |
| `04-ai-log/` | AI とのやり取り、プロンプト原文 |
| `05-decisions/` | 決定ログ |
| `06-requirements/` | Release 1 要件定義 |

基本設計以降の工程文書は、当該工程に入った時点でディレクトリを追加する。
