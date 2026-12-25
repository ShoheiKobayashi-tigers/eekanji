# Release 1 基本設計

| 項目 | 内容 |
| --- | --- |
| 工程 | 3 基本設計 |
| 状態 | 承認 |
| 更新日 | 2026-12-25 |

本ディレクトリは、Release 1 の基本設計文書を置く。実装は、基本設計と詳細設計の承認後に行う。

技術選定は `tech-selection/`、画面設計は `screen-design/`、データ設計は `data-design/`、レビュー記録は `reviews/` に置く。構成設計は `architecture/`、外部IF設計は `external-if/` に置く。当時の比較 canvas は、本線とは別の `docs/memo/tech-selection/canvases/` に置く。

## 文書

| 文書 | パス | 状態 |
| --- | --- | --- |
| 基本設計の成果物リスト | [release-1-basic-design-deliverables.md](./release-1-basic-design-deliverables.md) | 承認 1.3 |
| Release 1 技術選定書 | [tech-selection/release-1-tech-selection.md](./tech-selection/release-1-tech-selection.md) | 承認 1.1 |
| Release 1 技術選定の過程 | [tech-selection/release-1-tech-selection-process.md](./tech-selection/release-1-tech-selection-process.md) | 承認 1.0 |
| Release 1 画面設計書 | [screen-design/release-1-screen-design.md](./screen-design/release-1-screen-design.md) | 承認 2.1 |
| 司会者画面と会場投影の統合案 | [screen-design/release-1-screen-unify-proposal.md](./screen-design/release-1-screen-unify-proposal.md) | 採用 0.2 |
| 画面設計の未着手成果物 | [screen-design/release-1-screen-gap.md](./screen-design/release-1-screen-gap.md) | 承認 1.0 |
| 画面項目定義 | [screen-design/release-1-screen-items.md](./screen-design/release-1-screen-items.md) | 承認 2.1 |
| 操作とメッセージ | [screen-design/release-1-screen-operations.md](./screen-design/release-1-screen-operations.md) | 承認 2.1 |
| 帳票・出力設計 | [screen-design/release-1-screen-xlsx.md](./screen-design/release-1-screen-xlsx.md) | 承認 2.1 |
| 画面設計の要件トレーサ | [screen-design/release-1-screen-trace.md](./screen-design/release-1-screen-trace.md) | 承認 2.1 |
| 画面設計の未決一覧 | [screen-design/release-1-screen-open-items.md](./screen-design/release-1-screen-open-items.md) | 承認 2.1 |
| 全画面ワイヤーフレーム | [screen-design/wireframes/release-1-screen-wireframes.html](./screen-design/wireframes/release-1-screen-wireframes.html) | 承認 2.1 |
| 司会・投影画面のワイヤーフレーム | [screen-design/wireframes/release-1-screen-unify-wireframes.html](./screen-design/wireframes/release-1-screen-unify-wireframes.html) | 採用後の配置 |
| Release 1 データ設計書 | [data-design/release-1-data-design.md](./data-design/release-1-data-design.md) | 承認 2.1 |
| 概念データモデルと関係図 | [data-design/release-1-data-model.md](./data-design/release-1-data-model.md) | 承認 2.1 |
| データ論理項目定義 | [data-design/release-1-data-items.md](./data-design/release-1-data-items.md) | 承認 2.1 |
| データの CRUD | [data-design/release-1-data-crud.md](./data-design/release-1-data-crud.md) | 承認 2.1 |
| データ設計の要件トレーサ | [data-design/release-1-data-trace.md](./data-design/release-1-data-trace.md) | 承認 2.1 |
| データ設計の未決一覧 | [data-design/release-1-data-open-items.md](./data-design/release-1-data-open-items.md) | 承認 2.1 |
| Release 1 構成設計書 | [architecture/release-1-architecture.md](./architecture/release-1-architecture.md) | 承認 1.1 |
| 構成の部品と責務 | [architecture/release-1-architecture-components.md](./architecture/release-1-architecture-components.md) | 承認 1.1 |
| 構成の主要シーケンス | [architecture/release-1-architecture-sequences.md](./architecture/release-1-architecture-sequences.md) | 承認 1.1 |
| 構成設計の要件トレーサ | [architecture/release-1-architecture-trace.md](./architecture/release-1-architecture-trace.md) | 承認 1.1 |
| 構成設計の未決一覧 | [architecture/release-1-architecture-open-items.md](./architecture/release-1-architecture-open-items.md) | 承認 1.1 |
| Release 1 外部IF設計書 | [external-if/release-1-external-if.md](./external-if/release-1-external-if.md) | 承認 1.1 |
| 利用者IF一覧 | [external-if/release-1-external-if-user.md](./external-if/release-1-external-if-user.md) | 承認 1.1 |
| ブラウザとサーバの境界 | [external-if/release-1-external-if-browser.md](./external-if/release-1-external-if-browser.md) | 承認 1.1 |
| メールIF | [external-if/release-1-external-if-mail.md](./external-if/release-1-external-if-mail.md) | 承認 1.1 |
| ファイルIF | [external-if/release-1-external-if-file.md](./external-if/release-1-external-if-file.md) | 承認 1.1 |
| 運用IF | [external-if/release-1-external-if-ops.md](./external-if/release-1-external-if-ops.md) | 承認 1.1 |
| 公開境界 | [external-if/release-1-external-if-publish.md](./external-if/release-1-external-if-publish.md) | 承認 1.0 |
| 外部IF設計の要件トレーサ | [external-if/release-1-external-if-trace.md](./external-if/release-1-external-if-trace.md) | 承認 1.1 |
| 外部IF設計の未決一覧 | [external-if/release-1-external-if-open-items.md](./external-if/release-1-external-if-open-items.md) | 承認 1.1 |

## レビュー記録

| 文書 | パス |
| --- | --- |
| 画面設計 セルフレビュー 1 | [reviews/release-1-screen-design-review-1.md](./reviews/release-1-screen-design-review-1.md) |
| 画面設計 セルフレビュー 2 | [reviews/release-1-screen-design-review-2.md](./reviews/release-1-screen-design-review-2.md) |
| 画面設計 セルフレビュー 3 | [reviews/release-1-screen-design-review-3.md](./reviews/release-1-screen-design-review-3.md) |
| 画面設計補完 セルフレビュー 1 | [reviews/release-1-screen-supplement-review-1.md](./reviews/release-1-screen-supplement-review-1.md) |
| 画面設計補完 セルフレビュー 2 | [reviews/release-1-screen-supplement-review-2.md](./reviews/release-1-screen-supplement-review-2.md) |
| 画面設計補完 セルフレビュー 3 | [reviews/release-1-screen-supplement-review-3.md](./reviews/release-1-screen-supplement-review-3.md) |
| データ設計 セルフレビュー 1 | [reviews/release-1-data-design-review-1.md](./reviews/release-1-data-design-review-1.md) |
| データ設計 セルフレビュー 2 | [reviews/release-1-data-design-review-2.md](./reviews/release-1-data-design-review-2.md) |
| データ設計 セルフレビュー 3 | [reviews/release-1-data-design-review-3.md](./reviews/release-1-data-design-review-3.md) |
| 構成設計 セルフレビュー 1 | [reviews/release-1-architecture-review-1.md](./reviews/release-1-architecture-review-1.md) |
| 構成設計 セルフレビュー 2 | [reviews/release-1-architecture-review-2.md](./reviews/release-1-architecture-review-2.md) |
| 構成設計 セルフレビュー 3 | [reviews/release-1-architecture-review-3.md](./reviews/release-1-architecture-review-3.md) |
| 構成設計 セルフレビュー 4 | [reviews/release-1-architecture-review-4.md](./reviews/release-1-architecture-review-4.md) |
| 構成設計 セルフレビュー 5 | [reviews/release-1-architecture-review-5.md](./reviews/release-1-architecture-review-5.md) |
| 構成設計 セルフレビュー 6 | [reviews/release-1-architecture-review-6.md](./reviews/release-1-architecture-review-6.md) |
| 外部IF設計 セルフレビュー 1 | [reviews/release-1-external-if-review-1.md](./reviews/release-1-external-if-review-1.md) |
| 外部IF設計 セルフレビュー 2 | [reviews/release-1-external-if-review-2.md](./reviews/release-1-external-if-review-2.md) |
| 外部IF設計 セルフレビュー 3 | [reviews/release-1-external-if-review-3.md](./reviews/release-1-external-if-review-3.md) |
| 基本設計全体 セルフレビュー 1 | [reviews/release-1-basic-design-review-1.md](./reviews/release-1-basic-design-review-1.md) |
| 基本設計全体 セルフレビュー 2 | [reviews/release-1-basic-design-review-2.md](./reviews/release-1-basic-design-review-2.md) |
| 基本設計全体 セルフレビュー 3 | [reviews/release-1-basic-design-review-3.md](./reviews/release-1-basic-design-review-3.md) |
| 基本設計全体 セルフレビュー 4 | [reviews/release-1-basic-design-review-4.md](./reviews/release-1-basic-design-review-4.md) |
| 基本設計全体 セルフレビュー 5 | [reviews/release-1-basic-design-review-5.md](./reviews/release-1-basic-design-review-5.md) |
| 基本設計全体 セルフレビュー 6 | [reviews/release-1-basic-design-review-6.md](./reviews/release-1-basic-design-review-6.md) |
| 基本設計全体 セルフレビュー 7 | [reviews/release-1-basic-design-review-7.md](./reviews/release-1-basic-design-review-7.md) |

画面設計の補完は承認 1.0 であり、`main` に入っている。文書フォルダの整理も `main` に入っている。要件定義は承認 3.1、画面設計とデータ設計は承認 2.1、構成設計と外部IF設計は承認 1.1 である。承認済み内容は `main` に入っている。親 Issue #14 は閉じた。詳細設計の成果物一覧は `docs/08-detailed-design/release-1-detailed-design-deliverables.md` にある。基本設計時の進め方は `docs/00-process/cursor-autonomy-rules-basic-design.md` に残す。
