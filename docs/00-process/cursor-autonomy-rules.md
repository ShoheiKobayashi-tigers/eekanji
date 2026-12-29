# Cursor の工程内自立ルール

| 項目 | 内容 |
| --- | --- |
| 文書ID | PROC-003-INDEX |
| 版 | 1.3 |
| 状態 | 承認 |
| 作成日 | 2026-12-22 |
| 更新日 | 2026-12-26 |
| 前版 | PROC-003 版 1.2。基本設計時のルール |
| 対象 | Release 1 基本設計以降 |

本資料は、Cursor の工程内自立ルールの入口である。2026-12-25、開発者が基本設計時と詳細設計時で分けて残すよう求めた。原文は `docs/04-ai-log/2026-12-25/089-split-autonomy-rules.md`。2026-12-26、開発者が承認した。原文は `docs/04-ai-log/2026-12-26/001-detailed-design-rules-approval.md`。

大枠は同じである。詳細設計時は、セルフレビューの回し方を更新する。

| 工程 | 正とする文書 |
| --- | --- |
| 基本設計 | [cursor-autonomy-rules-basic-design.md](./cursor-autonomy-rules-basic-design.md) |
| 詳細設計 | [cursor-autonomy-rules-detailed-design.md](./cursor-autonomy-rules-detailed-design.md) |

基本設計は承認済みであり、`main` に入っている。詳細設計時の自立ルールは承認 1.0 である。詳細設計の成果物一覧は承認 1.0 であり、成果物ごとの sub-issue は #43〜#61 である。詳細設計の本文に着手している。DD-A（詳細設計書）は承認 1.0 である。DD-B（モジュール分割）は承認 1.0 である。DD-C（画面処理詳細）は承認 1.0 である。DD-D（HTTP API 仕様）は承認 1.0 である。DD-E（WebSocket 電文仕様）は承認 1.0 である。DD-F（物理データ設計）は承認 1.0 である。DD-G（状態遷移）〜DD-S（未決一覧）は、開発者の指示によりまとめて草案する。実装には進まない。

## 関連

- ウォーターフォール: `docs/00-process/waterfall.md`
- 文書化方針: `docs/00-process/documentation-policy.md`
- 基本設計: `docs/07-basic-design/README.md`
- 詳細設計: `docs/08-detailed-design/README.md`
