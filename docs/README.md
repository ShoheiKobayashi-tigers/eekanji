# eekanji 開発文書

宴会幹事向けアプリ eekanji の開発記録である。開発方式はウォーターフォールとし、各リリースを順に進める。最終的には、企画から景品の発送までを一気通貫で支援する。

## 現在地

- 工程: Release 1 基本設計
- 当面の到達点: Release 1 クイズアプリ本リリース（2027/2/28）
- 中間マイルストーン: MVP を利用者に公開（2027/1/14）
- 次の期限: Release 2 出欠管理・受付（2027/6/30）、結婚式・二次会（2027/8/29）
- 次工程: 画面設計の補完を `main` へ入れる。データ設計はマージ後に始める
- 追跡: [GitHub マイルストーン](https://github.com/ShoheiKobayashi-tigers/eekanji/milestones) と [Issue](https://github.com/ShoheiKobayashi-tigers/eekanji/issues)

## 読む順

1. [開発者の思想](./01-philosophy/developer-philosophy.md)
2. [ウォーターフォール開発プロセス](./00-process/waterfall.md)
3. [文書化方針](./00-process/documentation-policy.md)
4. [Cursor の工程内自立ルール](./00-process/cursor-autonomy-rules.md)
5. [プロジェクト憲章](./02-kickoff/project-charter.md)
6. [プロジェクト発足記録](./02-kickoff/kickoff.md)
7. [プロダクト最終像](./03-release/product-vision.md)
8. [多段階リリース計画](./03-release/release-plan.md)
9. [Release 1: クイズアプリの位置づけ](./03-release/release-1-quiz.md)
10. [Release 2: 出欠管理・受付機能の位置づけ](./03-release/release-2-attendance-reception.md)
11. [Release 1 要件定義書](./06-requirements/release-1-requirements.md)
12. [ポイント制度の検討](./06-requirements/scoring-options.md)
13. [要件定義書 1次レビュー](./06-requirements/release-1-requirements-review-1.md)
14. [要件定義書 2次レビュー](./06-requirements/release-1-requirements-review-2.md)
15. [要件定義書 3次レビュー](./06-requirements/release-1-requirements-review-3.md)
16. [要件定義書 4次レビュー](./06-requirements/release-1-requirements-review-4.md)
17. [要件定義書 5次レビュー](./06-requirements/release-1-requirements-review-5.md)
18. [要件定義書 6次レビュー（最終レビュー）](./06-requirements/release-1-requirements-review-6.md)
19. [Release 1 ユースケース](./06-requirements/release-1-use-cases.md)
20. [通信不良・一時切断時の提案](./06-requirements/offline-and-disconnect-proposals.md)
21. [Release 1 技術選定書](./07-basic-design/release-1-tech-selection.md)
22. [Release 1 技術選定の過程](./07-basic-design/release-1-tech-selection-process.md)
23. [Release 1 画面設計書](./07-basic-design/release-1-screen-design.md)
24. [司会者画面と会場投影の統合案](./07-basic-design/release-1-screen-unify-proposal.md)
25. [司会・投影画面のワイヤーフレーム](./07-basic-design/release-1-screen-unify-wireframes.html)
26. [基本設計の成果物リスト](./07-basic-design/release-1-basic-design-deliverables.md)
27. [画面設計の未着手成果物](./07-basic-design/release-1-screen-gap.md)
28. [全画面ワイヤーフレーム](./07-basic-design/release-1-screen-wireframes.html)
29. [画面項目定義](./07-basic-design/release-1-screen-items.md)
30. [操作とメッセージ](./07-basic-design/release-1-screen-operations.md)
31. [帳票・出力設計](./07-basic-design/release-1-screen-xlsx.md)
32. [画面設計の要件トレーサ](./07-basic-design/release-1-screen-trace.md)
33. [画面設計の未決一覧](./07-basic-design/release-1-screen-open-items.md)
34. [技術選定の canvas](./memo/tech-selection/canvases/README.md)
35. [決定ログ](./05-decisions/decision-log.md)
36. [AI やり取り記録](./04-ai-log/README.md)
37. [発足のきっかけ（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-motivation.md)
38. [最終像と収益の方針（プロンプト原文）](./04-ai-log/2026-12-21-product-vision.md)
39. [期限と後続リリース（プロンプト原文）](./04-ai-log/2026-12-21-schedule.md)
40. [結婚式の日付確定（プロンプト原文）](./04-ai-log/2026-12-21-wedding-date.md)
41. [二次会の日付とリリース日の確定（プロンプト原文）](./04-ai-log/2026-12-21-release-dates.md)
42. [Release 1 の完了定義と期限（プロンプト原文）](./04-ai-log/2026-12-21-release-1-definition.md)
43. [MVP 中間マイルストーン（プロンプト原文）](./04-ai-log/2026-12-21-mvp-milestone.md)
44. [MVP の利用者公開（プロンプト原文）](./04-ai-log/2026-12-21-mvp-public.md)
45. [GitHub のマイルストーンと Issue（プロンプト原文）](./04-ai-log/2026-12-21-github-milestones-issues.md)
46. [発足・計画の完了分類（プロンプト原文）](./04-ai-log/2026-12-21-kickoff-classification.md)
47. [発足・計画の完遂に必要な決定項目（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-decision-items.md)
48. [発足・計画の承認回答（プロンプト原文）](./04-ai-log/2026-12-22-kickoff-approval.md)
49. [計画の承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-plan-approval.md)
50. [Release 1 要件定義の着手（プロンプト原文）](./04-ai-log/2026-12-22-release-1-requirements.md)
51. [配点案と進行の回答（プロンプト原文）](./04-ai-log/2026-12-22-scoring-and-progress.md)
52. [配点の小数、同着、締切（プロンプト原文）](./04-ai-log/2026-12-22-scoring-details.md)
53. [四捨五入と同着の次順位（プロンプト原文）](./04-ai-log/2026-12-22-rounding-and-tie-rank.md)
54. [要件定義の残項目への回答（プロンプト原文）](./04-ai-log/2026-12-22-requirements-answers.md)
55. [MVP の機能振り分け（プロンプト原文）](./04-ai-log/2026-12-22-mvp-scope.md)
56. [合言葉の単位と満足度の判断（プロンプト原文）](./04-ai-log/2026-12-22-passphrase-and-satisfaction.md)
57. [要件定義の草案をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-draft.md)
58. [要件定義書の1次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-1.md)
59. [1次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-1-answers.md)
60. [会場投影、中間発表、結果出力、通信不良（プロンプト原文）](./04-ai-log/2026-12-22-projection-and-scope-fix.md)
61. [要件定義の1次レビューをコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-1.md)
62. [要件定義の2次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-2.md)
63. [2次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-2-answers.md)
64. [保存期間の確定と2次レビューのコミット（プロンプト原文）](./04-ai-log/2026-12-22-retention-and-commit-review-2.md)
65. [要件定義の3次レビュー（プロンプト原文）](./04-ai-log/2026-12-22-requirements-review-3.md)
66. [3次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-3-answers.md)
67. [スキップ理由の誤変換訂正（プロンプト原文）](./04-ai-log/2026-12-22-skip-time-pressure.md)
68. [要件定義の3次レビューをコミットし、4次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-3.md)
69. [4次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-4-answers.md)
70. [要件定義の4次レビューをコミットし、5次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-4.md)
71. [5次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22-review-5-answers.md)
72. [要件定義の5次レビューをコミットし、6次レビューする（プロンプト原文）](./04-ai-log/2026-12-22-commit-requirements-review-5.md)
73. [要件定義の承認とコミット（プロンプト原文）](./04-ai-log/2026-12-22-requirements-approval.md)
74. [基本設計の技術選定提案（プロンプト原文）](./04-ai-log/2026-12-22-basic-design-tech-proposal.md)
75. [技術選定提案への指摘（データ配置と言語）（プロンプト原文）](./04-ai-log/2026-12-22-tech-proposal-nosql-and-language.md)
76. [データベース配置の比較依頼（プロンプト原文）](./04-ai-log/2026-12-22-database-placement-comparison.md)
77. [保存先の用語説明の依頼（プロンプト原文）](./04-ai-log/2026-12-22-storage-terms-for-beginners.md)
78. [後続リリースを見据えた保存先の確認（プロンプト原文）](./04-ai-log/2026-12-22-storage-future-expansion.md)
79. [保存セットの今後リスク確認（プロンプト原文）](./04-ai-log/2026-12-22-storage-future-risks.md)
80. [Neon 無料枠の親和性と停止回避（プロンプト原文）](./04-ai-log/2026-12-22-neon-affinity-and-silent-stop.md)
81. [無料枠上限の起きやすさ（プロンプト原文）](./04-ai-log/2026-12-22-free-tier-limit-likelihood.md)
82. [推奨セットのリスク受容判断（プロンプト原文）](./04-ai-log/2026-12-22-recommended-set-risk-acceptance.md)
83. [1日1会場前提の訂正（プロンプト原文）](./04-ai-log/2026-12-22-multi-venue-not-assumed.md)
84. [主催者アカウント前倒しのリスク範囲（プロンプト原文）](./04-ai-log/2026-12-22-host-account-risk-scope.md)
85. [有料枠の事前確認（プロンプト原文）](./04-ai-log/2026-12-22-paid-plan-briefing.md)
86. [予約情報からの事前アラート（プロンプト原文）](./04-ai-log/2026-12-22-prealert-from-booking.md)
87. [主催者アカウントとメール運用（プロンプト原文）](./04-ai-log/2026-12-22-host-account-and-mail.md)
88. [いまの運用でのリスク整理（プロンプト原文）](./04-ai-log/2026-12-22-current-ops-risk.md)
89. [運用方針と4つのリスク（プロンプト原文）](./04-ai-log/2026-12-22-four-risks-and-ops.md)
90. [4リスク対応の採用と画像の出し先（プロンプト原文）](./04-ai-log/2026-12-22-adopt-four-risk-responses.md)
91. [画像保管への R2 導入（プロンプト原文）](./04-ai-log/2026-12-22-r2-for-images.md)
92. [技術スタック決定の充足確認（プロンプト原文）](./04-ai-log/2026-12-22-stack-sufficiency.md)
93. [スタック第一候補の採用と MVP 未決（プロンプト原文）](./04-ai-log/2026-12-22-adopt-stack-and-mvp-undecided.md)
94. [MVP 振り分けの回答（プロンプト原文）](./04-ai-log/2026-12-22-mvp-split-answers.md)
95. [技術選定資料の作成と要件・計画の更新（プロンプト原文）](./04-ai-log/2026-12-22-tech-docs-and-baseline-update.md)
96. [技術選定の過程と決定事項反映をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-tech-selection.md)
97. [版 2.0 の承認と技術選定の備忘録（プロンプト原文）](./04-ai-log/2026-12-22-v2-approval-and-tech-memo.md)
98. [技術選定を基本設計の公式文書に戻す（プロンプト原文）](./04-ai-log/2026-12-22-tech-selection-as-basic-design.md)
99. [技術選定の文書承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-tech-selection-approval.md)
100. [Cursor に自立して動いてもらう前の確認（プロンプト原文）](./04-ai-log/2026-12-22-cursor-autonomy-prerequisites.md)
101. [工程内自立と develop ブランチの進め方確認（プロンプト原文）](./04-ai-log/2026-12-22-autonomy-plan-develop-branch.md)
102. [おすすめルールの採用と文書化（プロンプト原文）](./04-ai-log/2026-12-22-adopt-autonomy-rules.md)
103. [AI駆動開発加速の方針決定をコミットする（プロンプト原文）](./04-ai-log/2026-12-22-commit-autonomy-policy.md)
104. [自立モード開始と画面設計の草案（プロンプト原文）](./04-ai-log/2026-12-22-autonomy-start-screen-design.md)
105. [司会者画面と会場投影の統合案（プロンプト原文）](./04-ai-log/2026-12-22-unify-host-and-projection.md)
106. [統合案の採用と複数画像クイズ（プロンプト原文）](./04-ai-log/2026-12-22-adopt-unify-and-multi-image.md)
107. [画面設計の承認とプルリクエスト（プロンプト原文）](./04-ai-log/2026-12-22-screen-design-approval.md)
108. [基本設計の sub-issue 成果物整理（プロンプト原文）](./04-ai-log/2026-12-23-basic-design-deliverables.md)
109. [成果物リストの採用と画面設計の補完（プロンプト原文）](./04-ai-log/2026-12-23-adopt-deliverables-and-screen-gap.md)
110. [画面設計補完の承認とプルリクエスト（プロンプト原文）](./04-ai-log/2026-12-23-screen-supplement-approval.md)

## ディレクトリ

| パス | 内容 |
| --- | --- |
| `00-process/` | 開発プロセス、文書の残し方、Cursor の工程内自立ルール |
| `01-philosophy/` | 開発者の思想 |
| `02-kickoff/` | プロジェクト発足 |
| `03-release/` | 多段階リリース計画 |
| `04-ai-log/` | AI とのやり取り、プロンプト原文 |
| `05-decisions/` | 決定ログ |
| `06-requirements/` | Release 1 要件定義 |
| `07-basic-design/` | Release 1 基本設計 |
| `memo/` | 本線とは別の記録。技術選定の canvas |
