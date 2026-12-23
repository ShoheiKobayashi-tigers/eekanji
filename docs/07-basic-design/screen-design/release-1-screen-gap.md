# 画面設計の未着手成果物

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-003-G |
| 版 | 1.0 |
| 状態 | 承認 |
| 前版 | 承認待ち 0.4 |
| 作成日 | 2026-12-23 |
| 更新日 | 2026-12-23 |
| 親文書 | `docs/07-basic-design/release-1-basic-design-deliverables.md` |
| Issue | [#30 画面設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/30) |

本資料は、DES-004 採用後に、画面設計の成果物を突き合わせた結果である。画面設計書 DES-003 は承認 1.0 のままとする。不足分は補完成果物として足した。2026-12-23、開発者が補完を承認した。

## 1. 突き合わせ

| ID | 成果物 | DES-004 上の実績 | 判定 | 補完 |
| --- | --- | --- | --- | --- |
| S-A | 画面設計書 | 承認 1.0 | 揃っている | なし |
| S-B | 画面一覧 | 設計書内にある | 揃っている | なし |
| S-C | 画面遷移図 | 設計書内にある | 揃っている | なし |
| S-D | ワイヤーフレーム | 統合後の一部画面のみ | 承認 1.0 | 全画面ワイヤーフレーム |
| S-E | 画面項目定義 | 設計書内にある。一覧表としては未分離 | 承認 1.0 | 画面項目定義 |
| S-F | 操作とメッセージ | 設計書内にある | 承認 1.0 | 操作とメッセージ |
| S-G | 帳票・出力設計 | xlsx の有無と中身だけ | 承認 1.0 | 帳票・出力設計 |
| S-H | MVP と本リリースの画面差分 | 設計書内にある | 揃っている | なし |
| S-I | 要件トレーサ | 独立した表は不足 | 承認 1.0 | 要件トレーサ |
| C-02 | 図 | 遷移は文章。ワイヤーフレームは一部 | 承認 1.0 | 全画面ワイヤーフレーム |
| C-03 | 要件トレーサ | 独立した表は不足 | 承認 1.0 | S-I |
| C-04 | セルフレビュー記録 | 設計書向けに3回ある | 補完分を3回行った | 補完セルフレビュー 1〜3 |
| C-05 | 未決一覧 | 設計書の詳細設計送りだけ | 承認 1.0 | 未決一覧 |

S-F は設計書に散在している。承認の見方を揃えるため、独立した一覧にする。

## 2. 作成した成果物

| 成果物 | パス |
| --- | --- |
| 全画面ワイヤーフレーム | `docs/07-basic-design/screen-design/wireframes/release-1-screen-wireframes.html` |
| 画面項目定義 | `docs/07-basic-design/screen-design/release-1-screen-items.md` |
| 操作とメッセージ | `docs/07-basic-design/screen-design/release-1-screen-operations.md` |
| 帳票・出力設計 | `docs/07-basic-design/screen-design/release-1-screen-xlsx.md` |
| 要件トレーサ | `docs/07-basic-design/screen-design/release-1-screen-trace.md` |
| 未決一覧 | `docs/07-basic-design/screen-design/release-1-screen-open-items.md` |

既存の `docs/07-basic-design/screen-design/wireframes/release-1-screen-unify-wireframes.html` は、統合採用時の一部配置として残す。全画面の正は、新しいワイヤーフレームとする。

## 3. ワイヤーフレームの対象

- S-01〜S-12
- S-20。開始前、チュートリアル、出題前、出題中、画像クイズの各型、ミニゲーム、各問ランキング、中間発表、最終結果、終了
- S-21、S-22 の主要状態
- S-30

見た目の最終判断は含めない。配置、項目、操作が分かればよい。

## 4. 進め方

2026-12-23、開発者が補完を承認した。`main` への反映はプルリクエストで行う。データ設計は、承認内容が `main` に入ってから始める。
