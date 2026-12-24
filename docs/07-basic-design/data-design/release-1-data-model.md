# Release 1 概念データモデルと関係図

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-005-M |
| 版 | 1.0 |
| 状態 | 承認 |
| 前版 | 承認待ち 0.4 |
| 作成日 | 2026-12-23 |
| 更新日 | 2026-12-24 |
| 親文書 | `docs/07-basic-design/data-design/release-1-data-design.md` |
| Issue | [#31 データ設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/31) |

本資料は、データ設計の成果物 D-B、D-C、C-02 である。概念と関係を固定する。物理テーブル名は詳細設計へ送る。2026-12-24、開発者が承認した。

## 1. 概念

| 概念 | 意味 | 置き場 |
| --- | --- | --- |
| 主催者 | アカウントを持つ人。メールアドレスは個人情報 | D1 |
| 確認 | アカウントを使えるようにする印 | D1 |
| 再設定 | パスワードを入れ直すための一時の印 | D1 |
| ログイン状態 | 主催者が操作できるあいだの印 | D1 |
| 会場 | 1回のイベント。合言葉を持つ | D1 の索引と、会場 Durable Object |
| 問題 | 4択、画像、ミニゲーム予想 | 会場 Durable Object |
| 画像 | 問題に付く写真。本体と場所を分ける | 場所は Durable Object。本体は R2 |
| 参加者 | 会場の表示名を持つ人。表示名は個人情報 | 会場 Durable Object |
| 回答 | 参加者が1問に出した1つの選択 | 会場 Durable Object |
| 進行 | 会場が今どの状態か | 会場 Durable Object |
| 得点 | 各問の正解順と点、合計 | 会場 Durable Object |
| 運用記録 | 送信通数と上限接近の通知 | D1。本リリース |

例とテンプレートは、会場に属するデータではない。本リリースの静的な見本とする。

## 2. 関係図

```mermaid
erDiagram
  HOST ||--o{ VENUE : owns
  HOST ||--o{ HOST_SESSION : has
  HOST ||--o{ CONFIRM_TOKEN : has
  HOST ||--o{ RESET_TOKEN : has
  VENUE ||--|| VENUE_LIVE : "live truth"
  VENUE_LIVE ||--o{ QUESTION : contains
  QUESTION ||--o{ QUESTION_IMAGE : has
  QUESTION_IMAGE ||--|| R2_OBJECT : stores
  VENUE_LIVE ||--o{ PARTICIPANT : joins
  PARTICIPANT ||--o{ ANSWER : submits
  QUESTION ||--o{ ANSWER : receives
  VENUE_LIVE ||--|| PROGRESS : tracks
  ANSWER ||--o| SCORE : "after cutoff"
  MAIL_DAY {
    string utc_date
  }
```

D1 の会場は一覧と索引である。当日の正は `VENUE_LIVE`、すなわち会場 Durable Object である。作成時に両方を作る。

## 3. 多重度

| 関係 | 多重度 | 補足 |
| --- | --- | --- |
| 主催者と会場 | 1 対 多 | 1人の主催者が複数会場を持てる |
| 会場と問題 | 1 対 多 | 0問では開始できない |
| 問題と画像 | 1 対 0〜4 | 第一案の上限は4枚 |
| 画像と R2 | 1 対 1 | 会場側は場所だけを持つ |
| 会場と参加者 | 1 対 多 | 201人以上も可。性能担保は200人 |
| 参加者と回答 | 1 対 多 | 1問につき最大1件 |
| 問題と回答 | 1 対 多 | スキップした問題は回答を持たない |
| 回答と得点 | 1 対 0または1 | 締切後に付く。ミニゲームは正解入力後 |

## 4. 会場の中と外

会場の外に置くもの:

- 主催者アカウント
- 会場の一覧用の見出し
- 合言葉索引
- URL の識別子
- 運用記録

会場の中に置くもの:

- 問題、画像の場所、進行
- 参加者と表示名
- 回答、押下時刻、到着時刻
- 正解順、得点、合計

表示名は会場の外へ複製しない。一覧に出すのはイベント名、予定日、開始時刻、状態である。

## 5. 識別の第一案

| 対象 | 識別 |
| --- | --- |
| 主催者 | 内部の識別子。ログインはメールアドレス |
| 会場 | 内部の識別子。主催者用 URL と参加者入口は、推測しにくい識別子を使う |
| 合言葉 | 会場を探す鍵。個人情報ではない |
| 参加者 | 会場の中の表示名 |
| 問題 | 会場の中の登録順 |
| 画像 | R2 の場所 |
| 回答 | 参加者と問題の組 |

識別子の文字種と長さは詳細設計へ送る。
