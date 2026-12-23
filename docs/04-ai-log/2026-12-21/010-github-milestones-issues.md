# AI やり取り記録: GitHub のマイルストーンと Issue

| 項目 | 内容 |
| --- | --- |
| 文書ID | LOG-2026-12-21-010 |
| 日付 | 2026-12-21 |
| 工程 | 0 プロジェクト発足 / 1 リリース計画 |
| 状態 | 記録済み |

## 1. ユーザープロンプト（原文）

```
Githubにマイルストーンやissuesなどを作成してください。
```

## 2. 依頼時点のリポジトリ状態

- GitHub リポジトリ: `ShoheiKobayashi-tigers/eekanji`
- ブランチ: `main`（`origin/main` と一致）
- マイルストーン、Issue は未作成
- 発足資料とリリース計画は草案

## 3. AI が置いた前提

| 前提 | 扱い |
| --- | --- |
| 追跡先 | GitHub のマイルストーンと Issue |
| マイルストーン | 計画上の到達点に合わせる。期限があるものは due date を付ける |
| Issue | 承認ゲート、Release 1 の工程、MVP 公開、Release 2、未決事項を追跡する |
| 工程順 | Issue を作っても、ウォーターフォールの承認ゲートは維持する |
| 発足・計画の期限 | 開発者から日付が示されていないため、due date は付けない |

## 4. このターンで実施したこと

1. GitHub CLI で `ShoheiKobayashi-tigers` としてログインした
2. ラベル、マイルストーン、Issue を作成した
3. 作成結果を本記録と関連文書へ書いた

要件定義、設計、実装には進んでいない。コミットはしていない。

## 5. 作成したマイルストーン

| 番号 | 名称 | 期限 | URL |
| --- | --- | --- | --- |
| 1 | 発足・計画 | なし | https://github.com/ShoheiKobayashi-tigers/eekanji/milestone/1 |
| 2 | MVP 利用者公開 | 2027-01-14 | https://github.com/ShoheiKobayashi-tigers/eekanji/milestone/2 |
| 3 | Release 1 本リリース | 2027-02-28 | https://github.com/ShoheiKobayashi-tigers/eekanji/milestone/3 |
| 4 | Release 2 出欠管理・受付 | 2027-06-30 | https://github.com/ShoheiKobayashi-tigers/eekanji/milestone/4 |
| 5 | 結婚式・二次会 | 2027-08-29 | https://github.com/ShoheiKobayashi-tigers/eekanji/milestone/5 |

## 6. 作成した Issue

| 番号 | 題名 | マイルストーン |
| --- | --- | --- |
| 1 | 発足資料とリリース計画を確認・承認する | 発足・計画 |
| 2 | 今期の期間を決める | 発足・計画 |
| 3 | note 執筆の時期と公開範囲を決める | 発足・計画 |
| 4 | AI駆動開発の進め方を具体化する | 発足・計画 |
| 5 | 後続リリースの未決事項を整理する | 発足・計画 |
| 6 | Release 1 要件定義を完了する | MVP 利用者公開 |
| 7 | Release 1 の利用者とクイズの進行形態を決める | MVP 利用者公開 |
| 8 | 対象プラットフォームを決める | MVP 利用者公開 |
| 9 | アカウントとデータの保存有無を決める | MVP 利用者公開 |
| 10 | MVP の範囲と見た目の完了基準を決める | MVP 利用者公開 |
| 11 | 公開先と MVP の公開手順を決める | MVP 利用者公開 |
| 12 | MVP を利用者に公開する | MVP 利用者公開 |
| 13 | 技術スタックを決める | Release 1 本リリース |
| 14 | Release 1 基本設計を完了する | Release 1 本リリース |
| 15 | Release 1 詳細設計を完了する | Release 1 本リリース |
| 16 | Release 1 を実装する | Release 1 本リリース |
| 17 | Release 1 をテストする | Release 1 本リリース |
| 18 | Release 1 のリリース判定と本リリースを行う | Release 1 本リリース |
| 19 | Release 2 の要件定義を行う | Release 2 出欠管理・受付 |
| 20 | Release 2 を設計・実装・テストし、リリースする | Release 2 出欠管理・受付 |
| 21 | 司会進行・受付担当と打ち合わせする | 結婚式・二次会 |

Issue 一覧: https://github.com/ShoheiKobayashi-tigers/eekanji/issues

その後の分類で、完了分として Issue #22〜#27 を追加し close した。詳細は `docs/04-ai-log/2026-12-21/011-kickoff-classification.md` を正とする。

## 7. 作成・更新した成果物

- GitHub マイルストーン 5 件、Issue 21 件、ラベル 10 件
- `docs/04-ai-log/2026-12-21/010-github-milestones-issues.md`（新規）
- `docs/04-ai-log/README.md`
- `docs/README.md`
- `docs/05-decisions/decision-log.md`
- `docs/02-kickoff/kickoff.md`
- `docs/03-release/release-plan.md`

## 8. 未決事項

既存の未決事項は Issue として追跡する。内容自体は未解消のまま残す。

## 9. 次に進む条件

Issue #1 で発足資料とリリース計画を確認する。承認後に Release 1 の要件定義へ進む。
