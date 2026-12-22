# eekanji 開発文書

宴会幹事向けアプリ eekanji の開発記録である。開発方式はウォーターフォールとし、各リリースを順に進める。最終的には、企画から景品の発送までを一気通貫で支援する。

## 現在地

- 工程: Release 1 基本設計
- 当面の到達点: Release 1 クイズアプリ本リリース（2027/2/28）
- 中間マイルストーン: MVP を利用者に公開（2027/1/14）
- 次の期限: Release 2 出欠管理・受付（2027/6/30）、結婚式・二次会（2027/8/29）
- 次工程: 基本設計の残りの文書を書く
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
20. [Release 1 技術選定書](./07-basic-design/release-1-tech-selection.md)
21. [Release 1 技術選定の過程](./07-basic-design/release-1-tech-selection-process.md)
22. [技術選定の canvas](./memo/tech-selection/canvases/README.md)
23. [決定ログ](./05-decisions/decision-log.md)
24. [AI やり取り記録](./04-ai-log/README.md)
25. [発足のきっかけ（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-motivation.md)
26. [最終像と収益の方針（プロンプト原文）](./04-ai-log/2026-12-21-product-vision.md)
27. [期限と後続リリース（プロンプト原文）](./04-ai-log/2026-12-21-schedule.md)
28. [結婚式の日付確定（プロンプト原文）](./04-ai-log/2026-12-21-wedding-date.md)
29. [二次会の日付とリリース日の確定（プロンプト原文）](./04-ai-log/2026-12-21-release-dates.md)
30. [Release 1 の完了定義と期限（プロンプト原文）](./04-ai-log/2026-12-21-release-1-definition.md)
31. [MVP 中間マイルストーン（プロンプト原文）](./04-ai-log/2026-12-21-mvp-milestone.md)
32. [MVP の利用者公開（プロンプト原文）](./04-ai-log/2026-12-21-mvp-public.md)
33. [GitHub のマイルストーンと Issue（プロンプト原文）](./04-ai-log/2026-12-21-github-milestones-issues.md)
34. [発足・計画の完了分類（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-classification.md)
35. [発足・計画の完遂に必要な決定項目（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-decision-items.md)
36. [発足・計画の承認回答（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-approval.md)
37. [計画の承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-plan-approval.md)
38. [Release 1 要件定義の着手（プロンプト原文）](./04-ai-log/2026-12-22-release-1-requirements.md)
39. [配点案と進行の回答（プロンプト原文）](./04-ai-log/2026-12-22-scoring-and-progress.md)
40. [配点の小数、同着、締切（プロンプト原文）](./04-ai-log/2026-12-22-scoring-details.md)
41. [四捨五入と同着の次順位（プロンプト原文）](./04-ai-log/2026-12-22-rounding-and-tie-rank.md)
42. [要件定義の残項目への回答（プロンプト原文）](./04-ai-log/2026-12-22-requirements-answers.md)
43. [MVP の機能振り分け（プロンプト原文）](./04-ai-log/2026-12-22-mvp-scope.md)
44. [合言葉の単位と満足度の判断（プロンプト原文）](./04-ai-log/2026-12-22-passphrase-and-satisfaction.md)
45. [要件定義の草案をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-draft.md)
46. [要件定義書の1次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-1.md)
47. [1次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-1-answers.md)
48. [会場投影、中間発表、結果出力、通信不良（プロンプト原文）](./04-ai-log/2026-12-22-projection-and-scope-fix.md)
49. [要件定義の1次レビューをコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-1.md)
50. [要件定義の2次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-2.md)
51. [2次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-2-answers.md)
52. [保存期間の確定と2次レビューのコミット（プロンプト原文）](./04-ai-log/2026-12-22-retention-and-commit-review-2.md)
53. [要件定義の3次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-3.md)
54. [3次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-3-answers.md)
55. [スキップ理由の誤変換訂正（プロンプト原文）](./04-ai-log/2026-12-22-skip-time-pressure.md)
56. [要件定義の3次レビューをコミットし、4次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-3.md)
57. [4次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-4-answers.md)
58. [要件定義の4次レビューをコミットし、5次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-4.md)
59. [5次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-5-answers.md)
60. [要件定義の5次レビューをコミットし、6次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-5.md)
61. [要件定義の承認とコミット（プロンプト原文）](./04-ai-log/2026-12-22-requirements-approval.md)
62. [基本設計の技術選定提案（プロンプト原文）](./04-ai-log/2026-12-22-basic-design-tech-proposal.md)
63. [技術選定提案への指摘（データ配置と言語）（プロンプト原文）](./04-ai-log/2026-12-22-tech-proposal-nosql-and-language.md)
64. [データベース配置の比較依頼（プロンプト原文）](./04-ai-log/2026-12-22-database-placement-comparison.md)
65. [保存先の用語説明の依頼（プロンプト原文）](./04-ai-log/2026-12-22-storage-terms-for-beginners.md)
66. [後続リリースを見据えた保存先の確認（プロンプト原文）](./04-ai-log/2026-12-22-storage-future-expansion.md)
67. [保存セットの今後リスク確認（プロンプト原文）](./04-ai-log/2026-12-22-storage-future-risks.md)
68. [Neon 無料枠の親和性と停止回避（プロンプト原文）](./04-ai-log/2026-12-22-neon-affinity-and-silent-stop.md)
69. [無料枠上限の起きやすさ（プロンプト原文）](./04-ai-log/2026-12-22-free-tier-limit-likelihood.md)
70. [推奨セットのリスク受容判断（プロンプト原文）](./04-ai-log/2026-12-22-recommended-set-risk-acceptance.md)
71. [1日1会場前提の訂正（プロンプト原文）](./04-ai-log/2026-12-22-multi-venue-not-assumed.md)
72. [主催者アカウント前倒しのリスク範囲（プロンプト原文）](./04-ai-log/2026-12-22-host-account-risk-scope.md)
73. [有料枠の事前確認（プロンプト原文）](./04-ai-log/2026-12-22-paid-plan-briefing.md)
74. [予約情報からの事前アラート（プロンプト原文）](./04-ai-log/2026-12-22-prealert-from-booking.md)
75. [主催者アカウントとメール運用（プロンプト原文）](./04-ai-log/2026-12-22-host-account-and-mail.md)
76. [いまの運用でのリスク整理（プロンプト原文）](./04-ai-log/2026-12-22-current-ops-risk.md)
77. [運用方針と4つのリスク（プロンプト原文）](./04-ai-log/2026-12-22-four-risks-and-ops.md)
78. [4リスク対応の採用と画像の出し先（プロンプト原文）](./04-ai-log/2026-12-22-adopt-four-risk-responses.md)
79. [画像保管への R2 導入（プロンプト原文）](./04-ai-log/2026-12-22-r2-for-images.md)
80. [技術スタック決定の充足確認（プロンプト原文）](./04-ai-log/2026-12-22-stack-sufficiency.md)
81. [スタック第一候補の採用と MVP 未決（プロンプト原文）](./04-ai-log/2026-12-22-adopt-stack-and-mvp-undecided.md)
82. [MVP 振り分けの回答（プロンプト原文）](./04-ai-log/2026-12-22-mvp-split-answers.md)
83. [技術選定資料の作成と要件・計画の更新（プロンプト原文）](./04-ai-log/2026-12-22-tech-docs-and-baseline-update.md)
84. [技術選定の過程と決定事項反映をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-tech-selection.md)
85. [版 2.0 の承認と技術選定の備忘録（プロンプト原文）](./04-ai-log/2026-12-22-v2-approval-and-tech-memo.md)
86. [技術選定を基本設計の公式文書に戻す（プロンプト原文）](./04-ai-log/2026-12-22-tech-selection-as-basic-design.md)
87. [技術選定の文書承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-tech-selection-approval.md)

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
| `07-basic-design/` | Release 1 基本設計 |
| `memo/` | 本線とは別の記録。技術選定の canvas |