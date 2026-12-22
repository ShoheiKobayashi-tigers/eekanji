# Cursor の工程内自立ルール

| 項目 | 内容 |
| --- | --- |
| 文書ID | PROC-003 |
| 版 | 1.0 |
| 状態 | 承認 |
| 作成日 | 2026-12-22 |
| 更新日 | 2026-12-22 |
| 対象 | Release 1 基本設計以降。当面は基本設計の残り |

本資料は、要件と技術選定が固まったあと、Cursor が工程の中で自立して進めるためのルールである。開発者が「おすすめルールで進める」と採用した。2026-12-22、開発者が方針を決定した。原文は `docs/04-ai-log/2026-12-22-adopt-autonomy-rules.md` と `docs/04-ai-log/2026-12-22-commit-autonomy-policy.md`。

ウォーターフォールの工程順と、開発者による承認は維持する。AI の出力を、そのまま承認済み成果物とはしない。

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
| 1 | [#30 画面設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/30) | 外部設計 | `docs/07-basic-design/release-1-screen-design.md` |
| 2 | [#31 データ設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/31) | DB設計 | `docs/07-basic-design/release-1-data-design.md` |
| 3 | [#32 構成設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/32) | 内部設計 | `docs/07-basic-design/release-1-architecture.md` |
| 4 | [#33 外部IF設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/33) | 外部IF | `docs/07-basic-design/release-1-external-if.md` |

承認は、この sub-issue ごとに挟む。

## 4. 1つの sub-issue の進め方

1. `develop` で草案を書く
2. セルフレビューの手前でコミットし、`develop` へプッシュする
3. セルフレビュー、修正、コミット、`develop` へのプッシュを行う
4. 手順3を、合計3回繰り返す
5. 開発者がその sub-issue を承認する
6. 承認した内容を `main` へ入れる
7. 次の sub-issue へ進む

3回のセルフレビューは、詳細設計に進めてよい粒度を目指す。

本ルールは承認済みである。次は画面設計の草案を書く。

## 5. セルフレビューの完了条件

3回のあと、次を満たすことを目指す。

1. 承認済み要件を満たす
2. 承認済みの技術選定と矛盾しない
3. 実装者が追加の大きな判断なく詳細化できる
4. 未決は、詳細設計へ送るものだけ残す

セルフレビューの記録は、当該成果物か、同じディレクトリのレビュー記録に残す。

## 6. 3回のあとに残件があるとき

3回で完了条件に届かない場合は、残件を書いて開発者へ戻す。4回目以降は、開発者の指示があるときだけ続ける。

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

## 9. 詳細設計以降

基本設計の4つの sub-issue がすべて承認されるまで、詳細設計と実装には進まない。詳細設計に入るときの sub-issue 分割は、基本設計の承認後に決める。

## 10. 関連

- ウォーターフォール: `docs/00-process/waterfall.md`
- 文書化方針: `docs/00-process/documentation-policy.md`
- 基本設計: `docs/07-basic-design/README.md`
- 親 Issue: https://github.com/ShoheiKobayashi-tigers/eekanji/issues/14
