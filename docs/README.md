# eekanji 開発文書

宴会幹事向けアプリ eekanji の開発記録である。開発方式はウォーターフォールとし、各リリースを順に進める。最終的には、企画から景品の発送までを一気通貫で支援する。

## 現在地

- 工程: Release 1 基本設計
- 当面の到達点: Release 1 クイズアプリ本リリース（2027/2/28）
- 中間マイルストーン: MVP を利用者に公開（2027/1/14）
- 次の期限: Release 2 出欠管理・受付（2027/6/30）、結婚式・二次会（2027/8/29）
- 次工程: 文書フォルダの整理のプルリクエスト #36 を `main` へ入れる。そのあとデータ設計へ進む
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
11. [Release 1 要件定義の文書一覧](./06-requirements/README.md)
12. [Release 1 要件定義書](./06-requirements/release-1-requirements.md)
13. [ポイント制度の検討](./06-requirements/scoring-options.md)
14. [要件定義書 1次レビュー](./06-requirements/reviews/release-1-requirements-review-1.md)
15. [要件定義書 2次レビュー](./06-requirements/reviews/release-1-requirements-review-2.md)
16. [要件定義書 3次レビュー](./06-requirements/reviews/release-1-requirements-review-3.md)
17. [要件定義書 4次レビュー](./06-requirements/reviews/release-1-requirements-review-4.md)
18. [要件定義書 5次レビュー](./06-requirements/reviews/release-1-requirements-review-5.md)
19. [要件定義書 6次レビュー（最終レビュー）](./06-requirements/reviews/release-1-requirements-review-6.md)
20. [Release 1 ユースケース](./06-requirements/release-1-use-cases.md)
21. [通信不良・一時切断時の提案](./06-requirements/offline-and-disconnect-proposals.md)
22. [Release 1 技術選定書](./07-basic-design/tech-selection/release-1-tech-selection.md)
23. [Release 1 技術選定の過程](./07-basic-design/tech-selection/release-1-tech-selection-process.md)
24. [Release 1 画面設計書](./07-basic-design/screen-design/release-1-screen-design.md)
25. [司会者画面と会場投影の統合案](./07-basic-design/screen-design/release-1-screen-unify-proposal.md)
26. [司会・投影画面のワイヤーフレーム](./07-basic-design/screen-design/wireframes/release-1-screen-unify-wireframes.html)
27. [基本設計の成果物リスト](./07-basic-design/release-1-basic-design-deliverables.md)
28. [画面設計の未着手成果物](./07-basic-design/screen-design/release-1-screen-gap.md)
29. [全画面ワイヤーフレーム](./07-basic-design/screen-design/wireframes/release-1-screen-wireframes.html)
30. [画面項目定義](./07-basic-design/screen-design/release-1-screen-items.md)
31. [操作とメッセージ](./07-basic-design/screen-design/release-1-screen-operations.md)
32. [帳票・出力設計](./07-basic-design/screen-design/release-1-screen-xlsx.md)
33. [画面設計の要件トレーサ](./07-basic-design/screen-design/release-1-screen-trace.md)
34. [画面設計の未決一覧](./07-basic-design/screen-design/release-1-screen-open-items.md)
35. [技術選定の canvas](./memo/tech-selection/canvases/README.md)
36. [決定ログ](./05-decisions/decision-log.md)
37. [AI やり取り記録](./04-ai-log/README.md)
38. [発足のきっかけ（プロンプト原文）](./04-ai-log/2026-12-21/002-kickoff-motivation.md)
39. [最終像と収益の方針（プロンプト原文）](./04-ai-log/2026-12-21/003-product-vision.md)
40. [期限と後続リリース（プロンプト原文）](./04-ai-log/2026-12-21/004-schedule.md)
41. [結婚式の日付確定（プロンプト原文）](./04-ai-log/2026-12-21/005-wedding-date.md)
42. [二次会の日付とリリース日の確定（プロンプト原文）](./04-ai-log/2026-12-21/006-release-dates.md)
43. [Release 1 の完了定義と期限（プロンプト原文）](./04-ai-log/2026-12-21/007-release-1-definition.md)
44. [MVP 中間マイルストーン（プロンプト原文）](./04-ai-log/2026-12-21/008-mvp-milestone.md)
45. [MVP の利用者公開（プロンプト原文）](./04-ai-log/2026-12-21/009-mvp-public.md)
46. [GitHub のマイルストーンと Issue（プロンプト原文）](./04-ai-log/2026-12-21/010-github-milestones-issues.md)
47. [発足・計画の完了分類（プロンプト原文）](./04-ai-log/2026-12-21/011-kickoff-classification.md)
48. [発足・計画の完遂に必要な決定項目（プロンプト原文）](./04-ai-log/2026-12-22/001-kickoff-decision-items.md)
49. [発足・計画の承認回答（プロンプト原文）](./04-ai-log/2026-12-22/002-kickoff-approval.md)
50. [計画の承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22/003-commit-plan-approval.md)
51. [Release 1 要件定義の着手（プロンプト原文）](./04-ai-log/2026-12-22/004-release-1-requirements.md)
52. [配点案と進行の回答（プロンプト原文）](./04-ai-log/2026-12-22/005-scoring-and-progress.md)
53. [配点の小数、同着、締切（プロンプト原文）](./04-ai-log/2026-12-22/006-scoring-details.md)
54. [四捨五入と同着の次順位（プロンプト原文）](./04-ai-log/2026-12-22/007-rounding-and-tie-rank.md)
55. [要件定義の残項目への回答（プロンプト原文）](./04-ai-log/2026-12-22/008-requirements-answers.md)
56. [MVP の機能振り分け（プロンプト原文）](./04-ai-log/2026-12-22/009-mvp-scope.md)
57. [合言葉の単位と満足度の判断（プロンプト原文）](./04-ai-log/2026-12-22/010-passphrase-and-satisfaction.md)
58. [要件定義の草案をコミットする（プロンプト原文）](./04-ai-log/2026-12-22/011-commit-requirements-draft.md)
59. [要件定義書の1次レビュー（プロンプト原文）](./04-ai-log/2026-12-22/012-requirements-review-1.md)
60. [1次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22/013-review-1-answers.md)
61. [会場投影、中間発表、結果出力、通信不良（プロンプト原文）](./04-ai-log/2026-12-22/014-projection-and-scope-fix.md)
62. [要件定義の1次レビューをコミットする（プロンプト原文）](./04-ai-log/2026-12-22/015-commit-requirements-review-1.md)
63. [要件定義の2次レビュー（プロンプト原文）](./04-ai-log/2026-12-22/016-requirements-review-2.md)
64. [2次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22/017-review-2-answers.md)
65. [保存期間の確定と2次レビューのコミット（プロンプト原文）](./04-ai-log/2026-12-22/018-retention-and-commit-review-2.md)
66. [要件定義の3次レビュー（プロンプト原文）](./04-ai-log/2026-12-22/019-requirements-review-3.md)
67. [3次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22/020-review-3-answers.md)
68. [スキップ理由の誤変換訂正（プロンプト原文）](./04-ai-log/2026-12-22/021-skip-time-pressure.md)
69. [要件定義の3次レビューをコミットし、4次レビューする（プロンプト原文）](./04-ai-log/2026-12-22/022-commit-requirements-review-3.md)
70. [4次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22/023-review-4-answers.md)
71. [要件定義の4次レビューをコミットし、5次レビューする（プロンプト原文）](./04-ai-log/2026-12-22/024-commit-requirements-review-4.md)
72. [5次レビュー確認事項への回答（プロンプト原文）](./04-ai-log/2026-12-22/025-review-5-answers.md)
73. [要件定義の5次レビューをコミットし、6次レビューする（プロンプト原文）](./04-ai-log/2026-12-22/026-commit-requirements-review-5.md)
74. [要件定義の承認とコミット（プロンプト原文）](./04-ai-log/2026-12-22/027-requirements-approval.md)
75. [基本設計の技術選定提案（プロンプト原文）](./04-ai-log/2026-12-22/028-basic-design-tech-proposal.md)
76. [技術選定提案への指摘（データ配置と言語）（プロンプト原文）](./04-ai-log/2026-12-22/029-tech-proposal-nosql-and-language.md)
77. [データベース配置の比較依頼（プロンプト原文）](./04-ai-log/2026-12-22/030-database-placement-comparison.md)
78. [保存先の用語説明の依頼（プロンプト原文）](./04-ai-log/2026-12-22/031-storage-terms-for-beginners.md)
79. [後続リリースを見据えた保存先の確認（プロンプト原文）](./04-ai-log/2026-12-22/032-storage-future-expansion.md)
80. [保存セットの今後リスク確認（プロンプト原文）](./04-ai-log/2026-12-22/033-storage-future-risks.md)
81. [Neon 無料枠の親和性と停止回避（プロンプト原文）](./04-ai-log/2026-12-22/034-neon-affinity-and-silent-stop.md)
82. [無料枠上限の起きやすさ（プロンプト原文）](./04-ai-log/2026-12-22/035-free-tier-limit-likelihood.md)
83. [推奨セットのリスク受容判断（プロンプト原文）](./04-ai-log/2026-12-22/036-recommended-set-risk-acceptance.md)
84. [1日1会場前提の訂正（プロンプト原文）](./04-ai-log/2026-12-22/037-multi-venue-not-assumed.md)
85. [主催者アカウント前倒しのリスク範囲（プロンプト原文）](./04-ai-log/2026-12-22/038-host-account-risk-scope.md)
86. [有料枠の事前確認（プロンプト原文）](./04-ai-log/2026-12-22/039-paid-plan-briefing.md)
87. [予約情報からの事前アラート（プロンプト原文）](./04-ai-log/2026-12-22/040-prealert-from-booking.md)
88. [主催者アカウントとメール運用（プロンプト原文）](./04-ai-log/2026-12-22/041-host-account-and-mail.md)
89. [いまの運用でのリスク整理（プロンプト原文）](./04-ai-log/2026-12-22/042-current-ops-risk.md)
90. [運用方針と4つのリスク（プロンプト原文）](./04-ai-log/2026-12-22/043-four-risks-and-ops.md)
91. [4リスク対応の採用と画像の出し先（プロンプト原文）](./04-ai-log/2026-12-22/044-adopt-four-risk-responses.md)
92. [画像保管への R2 導入（プロンプト原文）](./04-ai-log/2026-12-22/045-r2-for-images.md)
93. [技術スタック決定の充足確認（プロンプト原文）](./04-ai-log/2026-12-22/046-stack-sufficiency.md)
94. [スタック第一候補の採用と MVP 未決（プロンプト原文）](./04-ai-log/2026-12-22/047-adopt-stack-and-mvp-undecided.md)
95. [MVP 振り分けの回答（プロンプト原文）](./04-ai-log/2026-12-22/048-mvp-split-answers.md)
96. [技術選定資料の作成と要件・計画の更新（プロンプト原文）](./04-ai-log/2026-12-22/049-tech-docs-and-baseline-update.md)
97. [技術選定の過程と決定事項反映をコミットする（プロンプト原文）](./04-ai-log/2026-12-22/050-commit-tech-selection.md)
98. [版 2.0 の承認と技術選定の備忘録（プロンプト原文）](./04-ai-log/2026-12-22/051-v2-approval-and-tech-memo.md)
99. [技術選定を基本設計の公式文書に戻す（プロンプト原文）](./04-ai-log/2026-12-22/052-tech-selection-as-basic-design.md)
100. [技術選定の文書承認をコミットする（プロンプト原文）](./04-ai-log/2026-12-22/053-commit-tech-selection-approval.md)
101. [Cursor に自立して動いてもらう前の確認（プロンプト原文）](./04-ai-log/2026-12-22/054-cursor-autonomy-prerequisites.md)
102. [工程内自立と develop ブランチの進め方確認（プロンプト原文）](./04-ai-log/2026-12-22/055-autonomy-plan-develop-branch.md)
103. [おすすめルールの採用と文書化（プロンプト原文）](./04-ai-log/2026-12-22/056-adopt-autonomy-rules.md)
104. [AI駆動開発加速の方針決定をコミットする（プロンプト原文）](./04-ai-log/2026-12-22/057-commit-autonomy-policy.md)
105. [自立モード開始と画面設計の草案（プロンプト原文）](./04-ai-log/2026-12-22/058-autonomy-start-screen-design.md)
106. [司会者画面と会場投影の統合案（プロンプト原文）](./04-ai-log/2026-12-22/059-unify-host-and-projection.md)
107. [統合案の採用と複数画像クイズ（プロンプト原文）](./04-ai-log/2026-12-22/060-adopt-unify-and-multi-image.md)
108. [画面設計の承認とプルリクエスト（プロンプト原文）](./04-ai-log/2026-12-22/061-screen-design-approval.md)
109. [基本設計の sub-issue 成果物整理（プロンプト原文）](./04-ai-log/2026-12-23/062-basic-design-deliverables.md)
110. [成果物リストの採用と画面設計の補完（プロンプト原文）](./04-ai-log/2026-12-23/063-adopt-deliverables-and-screen-gap.md)
111. [画面設計補完の承認とプルリクエスト（プロンプト原文）](./04-ai-log/2026-12-23/064-screen-supplement-approval.md)
112. [文書フォルダ構成の整理（プロンプト原文）](./04-ai-log/2026-12-23/065-docs-folder-cleanup.md)

## ディレクトリ

| パス | 内容 |
| --- | --- |
| `00-process/` | 開発プロセス、文書の残し方、Cursor の工程内自立ルール |
| `01-philosophy/` | 開発者の思想 |
| `02-kickoff/` | プロジェクト発足 |
| `03-release/` | 多段階リリース計画 |
| `04-ai-log/` | AI とのやり取り、プロンプト原文。日付フォルダで時系列に置く |
| `05-decisions/` | 決定ログ |
| `06-requirements/` | Release 1 要件定義。レビュー記録は `reviews/` |
| `07-basic-design/` | Release 1 基本設計。画面は `screen-design/`、技術選定は `tech-selection/`、レビュー記録は `reviews/` |
| `memo/` | 本線とは別の記録。技術選定の canvas |
