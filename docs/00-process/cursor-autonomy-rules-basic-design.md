# Cursor の工程内自立ルール（基本設計）

| 項目 | 内容 |
| --- | --- |
| 文書ID | PROC-003 |
| 版 | 1.2 |
| 状態 | 承認 |
| 作成日 | 2026-12-22 |
| 更新日 | 2026-12-25 |
| 前版 | 版 1.1。2026-12-23 承認 |
| 対象 | Release 1 基本設計 |

本資料は、基本設計のときに使った Cursor の工程内自立ルールである。開発者が「おすすめルールで進める」と採用した。2026-12-22、開発者が方針を決定した。原文は `docs/04-ai-log/2026-12-22/056-adopt-autonomy-rules.md` と `docs/04-ai-log/2026-12-22/057-commit-autonomy-policy.md`。

2026-12-23、開発者は成果物リストを採用し、本ルールへ加えた。原文は `docs/04-ai-log/2026-12-23/063-adopt-deliverables-and-screen-gap.md`。成果物の正は `docs/07-basic-design/release-1-basic-design-deliverables.md` とする。

2026-12-23、開発者は、整理後のフォルダ構成を今後も使うよう求めた。原文は `docs/04-ai-log/2026-12-23/066-data-design-start.md`。置き場は `docs/00-process/documentation-policy.md` に従う。

2026-12-25、開発者は自立ルールを基本設計時と詳細設計時で分けて残すよう求めた。原文は `docs/04-ai-log/2026-12-25/089-split-autonomy-rules.md`。詳細設計時のルールは `docs/00-process/cursor-autonomy-rules-detailed-design.md` とする。

ウォーターフォールの工程順と、開発者による承認は維持する。AI の出力を、そのまま承認済み成果物とはしない。

基本設計は承認済みであり、`main` に入っている。親 Issue #14 は閉じた。本資料は、基本設計で使った進め方の記録である。

## 1. 採用した範囲

工程の中は自立する。前回の呼び方では B である。

Cursor は、当該工程の草案作成、セルフレビュー、修正を自分で進める。開発者は、sub-issue ごとの承認と、止める条件に当たる判断を行う。

画面の細部は、Cursor が第一案を出してよい。本リリースの見た目の最終判断は、開発者と開発者の妻が行う。

## 2. ブランチ

| ブランチ | 役割 |
| --- | --- |
| `main` | 承認済みの置き場 |
| `develop` | 草案、セルフレビュー、修正の作業場 |

作業は `develop` で行う。`main` へ直接の草案プッシュはしない。

sub-issue を開発者が承認したら、その内容を `develop` から `main` へ入れる。

## 3. 基本設計の sub-issue

親は Issue #14「Release 1 基本設計を完了する」。技術選定は承認済みなので、sub-issue にしない。

進める順番は次のとおり。前の sub-issue が承認されるまで、次へ進まない。

| 順 | Issue | 呼び方 | 成果物 |
| --- | --- | --- | --- |
| 1 | [#30 画面設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/30) | 外部設計 | DES-004 の S-A（画面設計書）〜S-I（要件トレーサ） と共通 C-01（設計書）〜C-05（未決一覧） |
| 2 | [#31 データ設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/31) | DB設計 | DES-004 の D-A〜D-I と共通 C-01（設計書）〜C-05（未決一覧） |
| 3 | [#32 構成設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/32) | 内部設計 | DES-004 の A-A〜A-J と共通 C-01（設計書）〜C-05（未決一覧） |
| 4 | [#33 外部IF設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/33) | 外部IF | DES-004 の E-A〜E-H と共通 C-01（設計書）〜C-05（未決一覧） |

承認は、この sub-issue ごとに挟む。

着手前に、当該 sub-issue の成果物を DES-004 で確認する。設計書だけがある状態は、承認待ちにしない。必須成果物が揃ってから、セルフレビューと承認へ進む。

## 4. 1つの sub-issue の進め方

1. DES-004 の必須成果物を確認し、`develop` で草案を書く
2. セルフレビューの手前でコミットし、`develop` へプッシュする
3. セルフレビュー、修正、コミット、`develop` へのプッシュを行う
4. 手順3を、合計3回繰り返す
5. 開発者がその sub-issue を承認する
6. 承認した内容を `main` へ入れる
7. 次の sub-issue へ進む

3回のセルフレビューは、詳細設計に進めてよい粒度を目指す。

## 5. セルフレビューの完了条件

3回のあと、次を満たすことを目指す。

1. 承認済み要件を満たす
2. 承認済みの技術選定と矛盾しない
3. 実装者が追加の大きな判断なく詳細化できる
4. 未決は、詳細設計へ送るものだけ残す
5. DES-004 の必須成果物が揃っている

セルフレビューの記録は、当該工程の `reviews/` に残す。

## 6. 3回のあとに残件があるとき

3回で完了条件に届かない場合は、残件を書いて開発者へ戻す。4回目以降は、開発者の指示があるときだけ続ける。

基本設計の最後には、全体レビューを行った。全体レビューでは、重さ「重」が出るまで止めず、「中」「軽」は推奨案で直し、全観点 OK まで繰り返した。

## 7. 開発者へ戻して止める条件

自立中でも、次に当たったら止めて開発者へ戻す。

- 承認済み要件や技術選定を変えたくなるとき
- MVP と本リリースの範囲を動かしたくなるとき
- 個人情報、費用、公開の判断
- 本リリースの見た目の最終判断

送信用ドメイン、Cloudflare、Resend の開発者作業は、基本設計の文書作成は止めない。MVP 公開の前までに行う。Issue #28、#29。

## 8. コミットとプッシュ

このルールの適用中は、次を Cursor が行ってよい。

- 草案時点のコミットと、`develop` へのプッシュ
- セルフレビュー後の修正コミットと、`develop` へのプッシュ
- 承認後に、承認済み内容を `main` へ入れること

`main` への直接作業と、承認前の成果物を承認済みにすることはしない。

## 9. 関連

- 入口: `docs/00-process/cursor-autonomy-rules.md`
- 詳細設計時: `docs/00-process/cursor-autonomy-rules-detailed-design.md`
- ウォーターフォール: `docs/00-process/waterfall.md`
- 文書化方針: `docs/00-process/documentation-policy.md`
- 基本設計: `docs/07-basic-design/README.md`
- 成果物リスト: `docs/07-basic-design/release-1-basic-design-deliverables.md`
- 親 Issue: https://github.com/ShoheiKobayashi-tigers/eekanji/issues/14
