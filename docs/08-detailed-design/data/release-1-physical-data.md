# Release 1 物理データ設計

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-014 |
| 版 | 1.1 |
| 状態 | 草案 |
| 作成日 | 2026-12-29 |
| 更新日 | 2027-01-02 |
| 前版 | 版 1.0。2026-12-30 承認 |
| 親文書 | `docs/08-detailed-design/release-1-detailed-design.md` |
| Issue | [#48 物理データ設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/48) |
| 対象 | Release 1 クイズアプリ。MVP を含む |

本資料は、詳細設計の成果物 DD-F（物理データ設計） および C-01（設計書）、C-02（図） である。物理型、索引、SQL、Durable Object 内の持ち方、識別子、マイグレーションを固定する。データ設計 DO-01（物理型、索引、SQL、Durable Object 内の持ち方）、DO-02（識別子の形式）、DO-16（合言葉の一意の実装） を受け取る。画面の文字数は DD-C（画面処理詳細）、HTTP の項目は DD-D（HTTP API 仕様）、電文は DD-E（WebSocket 電文仕様）、状態の実装は DD-G（状態遷移）、パスワード照合値とトークンとログイン状態の持ち方は DD-H（認証とログイン状態）、押下時刻の持ち方と同着判定は DD-I（得点確定の実装）、画像の非公開読み出しは DD-L（ファイル処理詳細）、送信通数の日付切り替えは DD-M（定期処理と運用詳細）、URL の文字列は DD-N（URL と公開）、作成と削除の取り消しは DD-O（障害時の実装） を正とする。2026-12-30、開発者が承認した。原文は `docs/04-ai-log/2026-12-30/001-pr-73-approval.md`。実装は、詳細設計の承認後に行う。

## 1. 目的

実装者が、どの置き場にどの型で何を残し、一意と寿命をどう守るかを判断できるようにする。論理の意味は、承認済みのデータ設計を正とする。

詳細設計で変えないもの:

- 長く残すデータは D1。当日の正は会場ごとの Durable Object。画像本体は R2
- 表示名は会場の外へ複製しない
- 合言葉は削除前の会場どうしで重複しない
- 会場終了後1週間で、会場データと画像を消す。主催者アカウントは残す
- 未回答数、正解数、順位は保存しない。参加者と回答と得点から出す
- 見本問題の回答と得点は、本番の合計にも xlsx の本番結果にも入れない
- 表示名と主催者のメールアドレスは個人情報として扱う。合言葉は個人情報として扱わない。ミニゲームの4人分の名前は、表示名に準じて扱う

## 2. 入力

- 詳細設計書 DES-009 版 1.1。草案。全体レビュー中
- モジュール分割 DES-010 版 1.1。草案。全体レビュー中
- 画面処理詳細 DES-011 版 1.1。草案。全体レビュー中
- HTTP API 仕様 DES-012 版 1.1。草案。全体レビュー中
- WebSocket 電文仕様 DES-013 版 1.1。草案。全体レビュー中
- 詳細設計の成果物リスト DES-008 版 1.1。草案。全体レビュー中
- 画面設計 DES-003 版 2.1 と補完成果物。承認済み
- データ設計 DES-005 版 2.1 と補完成果物。承認済み
- 構成設計 DES-006 版 1.1 と補完成果物。承認済み
- 外部IF設計 DES-007 版 1.1 と補完成果物。承認済み
- 要件定義 REQ-001 版 3.1。承認済み
- ユースケース REQ-004 版 3.1。承認済み
- 配点 REQ-002 版 3.1。承認済み
- 通信不良 REQ-005 版 2.1。承認済み

## 3. 共通

D1 と会場 Durable Object の保存は、どちらも SQLite とする。第一案は、接続のたびに外部キーを有効にする。文字コードは UTF-8 とする。真偽は `INTEGER` の `0` と `1` とする。日時のうち、予定日は日本時間の `YYYY-MM-DD`、開始時刻は日本時間の `HH:MM` とする。終了日時、削除予定、参加日時、回答の時刻は、持ち方を後続成果物へ送るもの以外は、日本時間として読める文字列とする。第一案は `YYYY-MM-DDTHH:MM:SS+09:00` とする。押下時刻とサーバ到着時刻の持ち方は DD-I（得点確定の実装） とする。

表名、列名、識別子の文字種は第一案である。意味は変えない。各表は、DDL と定義表の両方を残す。定義表の列は、列名、論理名、型、必須、キー、意味とする。

| 項目 | 扱い |
| --- | --- |
| 主催者識別子 | 第一案は UUID。D1 の主キー |
| 会場識別子 | 第一案は UUID。D1 の主キー。会場 Durable Object の名前にも使う |
| 主催者用識別子 | 第一案は推測しにくい 22 文字以上の URL 安全な文字列。全体で一意 |
| 参加者入口識別子 | 第一案は推測しにくい 22 文字以上の URL 安全な文字列。全体で一意 |
| 合言葉 | 空白除去後の文字列をそのまま持つ。大文字小文字も、全角半角も区別する |
| 表示名 | 空白除去後の文字列をそのまま持つ。大文字小文字も、全角半角も区別する |
| メールアドレス | 空白除去後、比べるときは大文字小文字を区別しない。保存は入力のままとしてよい。一意は小文字化した値で守る。第一案は、全体を小文字にする |
| 問題番号 | 会場内の登録順。1 から始める |
| 画像の並び | 1 から始める |

文字数は DD-C（画面処理詳細） の承認済みの値を使う。数え方は Unicode の文字単位とする。物理列は、その上限を超える値を受けない。

| 項目 | 上限 |
| --- | --- |
| メールアドレス | 254 文字まで |
| イベント名 | 1 文字以上 40 文字まで |
| 合言葉 | 4 文字以上 32 文字まで |
| 表示名 | 1 文字以上 20 文字まで |
| ミニゲームの4人分の表示名 | 各 1 文字以上 20 文字まで |
| 問題文 | 1 文字以上 200 文字まで |
| 選択肢1〜4 | 各 1 文字以上 40 文字まで |
| 画像の見出し | 入れるときは 1 文字以上 20 文字まで |
| おおよそ予定参加人数 | 1 以上 9999 以下の整数 |
| 画像 | 0〜4 枚。JPEG、PNG、WebP。1枚あたり 5 MB まで |

## 4. 識別子

DO-02（識別子の形式） を本資料で確定する。第一案は第3章のとおり。主催者用識別子と参加者入口識別子は、会場識別子とは別に持つ。URL の文字列は DD-N（URL と公開） で確定する。

合言葉から会場を探すときは、D1 の会場索引を合言葉で読む。主催者用識別子と参加者入口識別子は、それぞれの UNIQUE で会場を探す。探すときは、`delete_at` を過ぎた行を使わない。参加者入口 URL で会場が分かる場合も、合言葉を確かめる。

## 5. D1

M-06（D1 保存） が持つ。当日の回答の正にはしない。

### 5.1 主催者

```sql
CREATE TABLE hosts (
  host_id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  email_normalized TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  confirmed INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `host_id` | 主催者識別子 | `TEXT` | 必須 | 主キー | 内部の識別 |
| `email` | メールアドレス | `TEXT` | 必須 | - | ログインと連絡。個人情報 |
| `email_normalized` | 小文字化したメールアドレス | `TEXT` | 必須 | 全体で一意 | 一意の判定に使う |
| `password_hash` | パスワード照合値 | `TEXT` | 必須 | - | パスワードそのものは持たない |
| `confirmed` | 確認済み | `INTEGER` | 必須 | - | `0` は未確認。`1` は確認済み |
| `created_at` | 作成日時 | `TEXT` | 必須 | - | アカウントを作った時刻 |

`password_hash` の方式は DD-H（認証とログイン状態） とする。パスワードそのものは持たない。アカウント作成時は `confirmed` を `0` とし、未確認のログイン状態を作る。D1 への保存が成功したあとにメール送信が失敗しても、行を残す。確認リンクで `confirmed` を `1` にし、確認トークンを使用済みにする。ログインに成功したら、未確認でもログイン状態を作る。再設定では `password_hash` を更新し、再設定トークンを使用済みにする。確認メールの再送では確認トークンを作る。再設定依頼は、登録があるときだけ再設定トークンを作る。未登録でも、画面には同じ成功を返す。古いトークンの扱いは DD-H（認証とログイン状態） とする。

### 5.2 確認、再設定、ログイン状態

```sql
CREATE TABLE confirm_tokens (
  token_hash TEXT PRIMARY KEY,
  host_id TEXT NOT NULL REFERENCES hosts (host_id),
  expires_at TEXT NOT NULL,
  used INTEGER NOT NULL
);

CREATE TABLE reset_tokens (
  token_hash TEXT PRIMARY KEY,
  host_id TEXT NOT NULL REFERENCES hosts (host_id),
  expires_at TEXT NOT NULL,
  used INTEGER NOT NULL
);

CREATE TABLE host_sessions (
  session_id TEXT PRIMARY KEY,
  host_id TEXT NOT NULL REFERENCES hosts (host_id),
  expires_at TEXT NOT NULL
);

CREATE INDEX confirm_tokens_host_id ON confirm_tokens (host_id);
CREATE INDEX reset_tokens_host_id ON reset_tokens (host_id);
CREATE INDEX host_sessions_host_id ON host_sessions (host_id);
```

確認 `confirm_tokens`（確認）:

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `token_hash` | トークン照合値 | `TEXT` | 必須 | 主キー | 確認メールのリンク。秘密として扱う |
| `host_id` | 主催者識別子 | `TEXT` | 必須 | 外部キー。索引 | どの主催者か |
| `expires_at` | 期限 | `TEXT` | 必須 | - | 持ち方は DD-H（認証とログイン状態） |
| `used` | 使用済み | `INTEGER` | 必須 | - | `0` は未使用。`1` は使用済み |

再設定 `reset_tokens`（再設定）:

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `token_hash` | トークン照合値 | `TEXT` | 必須 | 主キー | 再設定メールのリンク。秘密として扱う |
| `host_id` | 主催者識別子 | `TEXT` | 必須 | 外部キー。索引 | どの主催者か |
| `expires_at` | 期限 | `TEXT` | 必須 | - | 持ち方は DD-H（認証とログイン状態） |
| `used` | 使用済み | `INTEGER` | 必須 | - | `0` は未使用。`1` は使用済み |

ログイン状態 `host_sessions`（ログイン状態）:

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `session_id` | ログイン状態の識別子 | `TEXT` | 必須 | 主キー | 持ち方は DD-H（認証とログイン状態） |
| `host_id` | 主催者識別子 | `TEXT` | 必須 | 外部キー。索引 | どの主催者か |
| `expires_at` | 期限 | `TEXT` | 必須 | - | 持ち方は DD-H（認証とログイン状態） |

| 索引 | 列 | 意味 |
| --- | --- | --- |
| `confirm_tokens_host_id` | `host_id` | 主催者の確認トークンを読む |
| `reset_tokens_host_id` | `host_id` | 主催者の再設定トークンを読む |
| `host_sessions_host_id` | `host_id` | 主催者のログイン状態を読む |

トークンは照合値だけを持つ。期限とログイン状態の持ち方は DD-H（認証とログイン状態） とする。索引は `host_id` に置く。第一案は、D1 で外部キーを使う。主催者を消す操作は Release 1 では持たない。ログアウトしたら、そのログイン状態の行を消す。

### 5.3 会場索引

```sql
CREATE TABLE venues (
  venue_id TEXT PRIMARY KEY,
  host_id TEXT NOT NULL REFERENCES hosts (host_id),
  event_name TEXT NOT NULL,
  passphrase TEXT NOT NULL UNIQUE,
  scheduled_date TEXT NOT NULL,
  start_time TEXT NOT NULL,
  expected_attendance INTEGER NOT NULL,
  host_public_id TEXT NOT NULL UNIQUE,
  join_public_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL,
  show_intermediate INTEGER NOT NULL,
  show_tutorial INTEGER NOT NULL,
  ended_at TEXT,
  delete_at TEXT
);

CREATE INDEX venues_host_id ON venues (host_id);
CREATE INDEX venues_delete_at ON venues (delete_at);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `venue_id` | 会場識別子 | `TEXT` | 必須 | 主キー | 内部の識別。Durable Object を指す |
| `host_id` | 主催者識別子 | `TEXT` | 必須 | 外部キー。索引 | 持ち主 |
| `event_name` | イベント名 | `TEXT` | 必須 | - | 一覧で見分ける |
| `passphrase` | 合言葉 | `TEXT` | 必須 | 削除前の会場で一意 | 参加者入口で使う。個人情報ではない |
| `scheduled_date` | 予定日 | `TEXT` | 必須 | - | 日本時間の `YYYY-MM-DD` |
| `start_time` | 開始時刻 | `TEXT` | 必須 | - | 日本時間の `HH:MM` |
| `expected_attendance` | おおよそ予定参加人数 | `INTEGER` | 必須 | - | 上限接近の見込みに使う |
| `host_public_id` | 主催者用識別子 | `TEXT` | 必須 | 全体で一意 | 進行 URL に使う |
| `join_public_id` | 参加者入口識別子 | `TEXT` | 必須 | 全体で一意 | 参加者 URL に使う |
| `status` | 状態 | `TEXT` | 必須 | - | 準備中、進行中、終了後1週間以内 |
| `show_intermediate` | 中間発表の有無 | `INTEGER` | 必須 | - | MVP では `0` |
| `show_tutorial` | チュートリアルの有無 | `INTEGER` | 必須 | - | MVP では `0` |
| `ended_at` | 終了日時 | `TEXT` | 終了後は必須 | - | 終了ボタンを押した時刻 |
| `delete_at` | 削除予定日時 | `TEXT` | 終了後は必須 | 索引 | 終了の1週間後 |

| 索引 | 列 | 意味 |
| --- | --- | --- |
| `venues_host_id` | `host_id` | 主催者の一覧を読む |
| `venues_delete_at` | `delete_at` | 削除予定を過ぎた行を探す |
| `passphrase` の UNIQUE | `passphrase` | 合言葉から会場を探す |
| `host_public_id` の UNIQUE | `host_public_id` | 主催者用識別子から会場を探す |
| `join_public_id` の UNIQUE | `join_public_id` | 参加者入口識別子から会場を探す |

DO-16（合言葉の一意の実装） を本資料で確定する。削除前の会場が行として残っているあいだ、`passphrase` の UNIQUE で一意とする。1週間後に行を消したあと、同じ合言葉を使える。比べ方は第3章と同じとする。

`status` の第一案は、準備中なら `preparing`、進行中なら `inProgress`、終了後1週間以内なら `endedWithinWeek` とする。DD-D（HTTP API 仕様） の H-09（イベント一覧） と同じ値とする。「終了」は持たない。一覧は、`delete_at` を過ぎた行を含めない。定期処理の前でも出さない。過ぎた行は定期処理で消す。H-21（会場終了後の読み出し） の `retainUntil` は、`delete_at` の日本時間の日付とする。

作成直後の D1 の `status` は `preparing` とする。会場作成は、D1 と会場 Durable Object が揃うまで完了にしない。作成時に、イベント名、中間発表の有無、チュートリアルの有無を D1 と会場の進行へ同じ値で書く。

開始時に D1 の `status` を `inProgress` にする。終了時に `endedWithinWeek` にし、`ended_at` と `delete_at` を入れる。`delete_at` は終了の1週間後とする。

MVP では `show_intermediate` と `show_tutorial` を `0` とする。

### 5.4 運用記録

本リリース。利用者画面には出さない。

```sql
CREATE TABLE mail_days (
  japan_date TEXT PRIMARY KEY,
  user_send_count INTEGER NOT NULL,
  limit_alerted INTEGER NOT NULL
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `japan_date` | 対象日 | `TEXT` | 必須 | 主キー | 日本時間の日付。送信上限の単位 |
| `user_send_count` | 利用者向け送信数 | `INTEGER` | 必須 | - | 確認と再設定など |
| `limit_alerted` | 上限接近を通知したか | `INTEGER` | 必須 | - | 開発者へのメール |

対象日は日本時間とする。日付が変わったあとの扱いは DD-M（定期処理と運用詳細） とする。MVP ではこの表を作らなくてよい。

## 6. 会場 Durable Object

M-07（会場係） が、会場ごとに1つの Durable Object を持つ。名前は会場識別子とする。中の保存は SQLite とする。他会場の状態は持たない。主催者のメールアドレスは持たない。画像本体は持たない。第一案は、会場内 SQLite でも外部キーを使う。

### 6.1 進行

```sql
CREATE TABLE progress (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  event_name TEXT NOT NULL,
  progress TEXT NOT NULL,
  question_number INTEGER,
  question_count INTEGER NOT NULL,
  show_intermediate INTEGER NOT NULL,
  show_tutorial INTEGER NOT NULL,
  tutorial_finished INTEGER NOT NULL,
  final_shown INTEGER NOT NULL,
  started_at TEXT,
  ended_at TEXT
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `id` | 行の固定 | `INTEGER` | 必須 | 主キー。`1` だけ | 会場に進行は1行 |
| `event_name` | イベント名 | `TEXT` | 必須 | - | 会場索引と同じ値 |
| `progress` | 進行状態 | `TEXT` | 必須 | - | H-17（進行の最初の読み出し） と同じ値 |
| `question_number` | 現在の問題番号 | `INTEGER` | 開始後は必須 | - | 次に出す、または出している問題 |
| `question_count` | 問題数 | `INTEGER` | 必須 | - | 登録した問題の件数 |
| `show_intermediate` | 中間発表の有無 | `INTEGER` | 必須 | - | 会場索引と同じ値 |
| `show_tutorial` | チュートリアルの有無 | `INTEGER` | 必須 | - | 会場索引と同じ値 |
| `tutorial_finished` | チュートリアルを終えたか | `INTEGER` | 必須 | - | 本リリース。作成直後は `0` |
| `final_shown` | 最終結果を出したか | `INTEGER` | 必須 | - | 終了ボタンの条件 |
| `started_at` | 開始日時 | `TEXT` | 開始後は必須 | - | 開始ボタンを押した時刻 |
| `ended_at` | 終了日時 | `TEXT` | 終了後は必須 | - | 終了ボタンを押した時刻 |

`progress` の値は、DD-D（HTTP API 仕様） の H-17（進行の最初の読み出し） と同じとする。作成直後は `beforeStart` とする。`question_count` は `0`。`tutorial_finished` と `final_shown` は `0`。中間発表とチュートリアルの有無は、会場索引と同じ値とする。問題を追加したときと、テンプレートを入れたときに `question_count` を更新する。状態の遷移の細部は DD-G（状態遷移） とする。

H-17（進行の最初の読み出し） の `participantCount` は参加者の件数とする。`unansweredCount` は、その時点の参加者数から、いまの問題の回答数を引く。見本出題中は、参加者数から見本回答数を引く。出題中、見本出題中、ミニゲーム出題中に入った人は、その問題の未回答数に含める。出題していないときは `0` とする。保存はしない。

Hibernation の添付は役割と表示名だけとする。進行と回答の正は会場の保存とする。細部は DD-E（WebSocket 電文仕様） とする。

### 6.2 問題

```sql
CREATE TABLE questions (
  number INTEGER PRIMARY KEY,
  type TEXT NOT NULL,
  text TEXT NOT NULL,
  choice1 TEXT NOT NULL,
  choice2 TEXT NOT NULL,
  choice3 TEXT NOT NULL,
  choice4 TEXT NOT NULL,
  correct INTEGER,
  minigame_name1 TEXT,
  minigame_name2 TEXT,
  minigame_name3 TEXT,
  minigame_name4 TEXT,
  skipped INTEGER NOT NULL,
  cutoff INTEGER NOT NULL
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `number` | 問題番号 | `INTEGER` | 必須 | 主キー。会場内で一意 | 登録順。1 から始める |
| `type` | 種別 | `TEXT` | 必須 | - | `choice`、`image`、`minigame` |
| `text` | 問題文 | `TEXT` | 必須 | - | 投影に出す文 |
| `choice1` | 選択肢1 | `TEXT` | 必須 | - | 投影に出す |
| `choice2` | 選択肢2 | `TEXT` | 必須 | - | 投影に出す |
| `choice3` | 選択肢3 | `TEXT` | 必須 | - | 投影に出す |
| `choice4` | 選択肢4 | `TEXT` | 必須 | - | 投影に出す |
| `correct` | 正解 | `INTEGER` | 4択と画像は必須 | - | 1〜4。ミニゲームは当日まで空でよい |
| `minigame_name1` | ミニゲームの1人目 | `TEXT` | ミニゲームでは必須 | - | 表示名に準じて扱う |
| `minigame_name2` | ミニゲームの2人目 | `TEXT` | ミニゲームでは必須 | - | 表示名に準じて扱う |
| `minigame_name3` | ミニゲームの3人目 | `TEXT` | ミニゲームでは必須 | - | 表示名に準じて扱う |
| `minigame_name4` | ミニゲームの4人目 | `TEXT` | ミニゲームでは必須 | - | 表示名に準じて扱う |
| `skipped` | スキップしたか | `INTEGER` | 必須 | - | 本リリース。追加時は `0` |
| `cutoff` | 締め切ったか | `INTEGER` | 必須 | - | 出題の完了。追加時は `0` |

`type` の第一案は `choice`、`image`、`minigame` とする。MVP は `choice` と `image` とする。4択と画像の `correct` は 1〜4 とし、追加時必須とする。ミニゲームの4人分の名前も追加時必須とする。4人のあいだで重複不可とする。比べ方は表示名と同じとする。ミニゲームの `correct` は、司会者が入れるまで空でよい。問題追加時は `skipped` と `cutoff` を `0` とする。Release 1 では、問題の削除と並べ替えは持たない。追加の問題番号は、その会場の登録順の次とする。本番開始後は、問題と画像の場所を更新しない。スキップした問題は、回答行も得点も作らない。ミニゲームは、司会者が正解を入れるまで得点を確定しない。

見本問題は会場の登録問題に含めない。本リリースの静的データとする。持ち方は DD-N（URL と公開） とする。

### 6.3 画像の場所

```sql
CREATE TABLE question_images (
  question_number INTEGER NOT NULL REFERENCES questions (number),
  image_index INTEGER NOT NULL,
  caption TEXT,
  r2_key TEXT NOT NULL UNIQUE,
  PRIMARY KEY (question_number, image_index)
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `question_number` | 問題番号 | `INTEGER` | 必須 | 主キーの一部。外部キー | どの問題か |
| `image_index` | 並び | `INTEGER` | 必須 | 主キーの一部。問題内で一意 | 1〜4 |
| `caption` | 見出し | `TEXT` | 任意 | - | 2枚以上のときの短い名前 |
| `r2_key` | R2 の場所 | `TEXT` | 必須 | 全体で一意 | 本体のキー。公開 URL にはしない |

`image_index` は 1〜4 とする。R2 のキーの第一案は `venues/{venueId}/questions/{number}/{index}` とする。拡張子は形式に合わせる。公開 URL にはしない。本体の読み出しは DD-L（ファイル処理詳細） とする。見本の画像は静的データとし、この表の対象外とする。見出しは2枚以上のとき任意とする。1枚のときは持たなくてよい。

画像の更新では、残す画像の相対順を保ち、1 から振り直し、新しい画像をそのあとに続ける。合計は4枚までとする。並びを振り直したときは、R2 のキーも新しい並びに合わせる。画像がある保存は、R2 と会場係が揃うまで完了にしない。

### 6.4 参加者

```sql
CREATE TABLE participants (
  display_name TEXT PRIMARY KEY,
  joined_at TEXT NOT NULL,
  last_rejoined_at TEXT
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `display_name` | 表示名 | `TEXT` | 必須 | 主キー。会場内で一意 | 再入室の鍵。個人情報 |
| `joined_at` | 参加日時 | `TEXT` | 必須 | - | 最初に参加した時刻 |
| `last_rejoined_at` | 最終再入室日時 | `TEXT` | 任意 | - | 開き直しの記録 |

表示名は会場内で一意とする。201人目以降も行を足せる。表示名は個人情報として扱う。再入室に成功したら `last_rejoined_at` を更新する。

### 6.5 回答と得点

```sql
CREATE TABLE answers (
  display_name TEXT NOT NULL REFERENCES participants (display_name),
  question_key TEXT NOT NULL,
  choice INTEGER NOT NULL,
  pressed_at TEXT NOT NULL,
  arrived_at TEXT NOT NULL,
  result TEXT,
  correct_order INTEGER,
  score TEXT,
  is_sample INTEGER NOT NULL,
  PRIMARY KEY (display_name, question_key)
);

CREATE TABLE totals (
  display_name TEXT PRIMARY KEY REFERENCES participants (display_name),
  total_score TEXT NOT NULL
);
```

回答 `answers`（回答）:

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `display_name` | 表示名 | `TEXT` | 必須 | 主キーの一部。外部キー | 誰の回答か。個人情報 |
| `question_key` | 問題の印 | `TEXT` | 必須 | 主キーの一部 | 本番は問題番号。見本は `sample` |
| `choice` | 選択 | `INTEGER` | 必須 | - | 1〜4 |
| `pressed_at` | 押下時刻 | `TEXT` | 必須 | - | 持ち方は DD-I（得点確定の実装） |
| `arrived_at` | サーバ到着時刻 | `TEXT` | 必須 | - | 持ち方は DD-I（得点確定の実装） |
| `result` | 正誤 | `TEXT` | 締切後は必須 | - | `correct` または `incorrect`。未回答は行を持たない |
| `correct_order` | 正解順 | `INTEGER` | 正解のとき必須 | - | 何番目の正解者か。同着は同じ値 |
| `score` | 各問得点 | `TEXT` | 締切後は必須 | - | 四捨五入前の分数 |
| `is_sample` | 見本かどうか | `INTEGER` | 必須 | - | 見本は `1`。本番は `0` |

合計点 `totals`（合計点）:

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `display_name` | 表示名 | `TEXT` | 必須 | 主キー。外部キー | 誰の合計か。個人情報 |
| `total_score` | 合計点 | `TEXT` | 必須 | - | 四捨五入前の各問得点の和。見本は足さない |

本番の `question_key` は、その会場の問題番号の文字列とする。見本は `sample` とする。見本は `is_sample` を `1`、本番は `0` とする。`choice` は 1〜4 とする。未回答は行を作らない。一度きりは主キーで守る。締切前の `result` と `score` は空でよい。締切後は必須とする。`result` は締切後に `correct` または `incorrect` とする。不正解は `score` を `0` とする。正解のとき `correct_order` を持つ。正解順の n は、同着なら同じ値とする。同着の次は飛ばさない。正解の `score` は、10 と `5 / n` の四捨五入前の値とする。n は正解順とする。判定の実装は DD-I（得点確定の実装） とする。`score` と `total_score` は四捨五入前の値とする。第一案は約分した分数の文字列とする。整数は分母を付けない。例は `0`、`10`、`35/3`。和も同じ書き方とする。`REAL` にも、桁を切った十進にもしない。見本の得点は `totals` に足さない。HTTP と電文へ出す得点の第一案は、保存した分数の文字列のままとする。JSON の数値へ落とさない。電文の得点の書き方は、本資料を正とする。表示の丸めは画面が行う。押下時刻の型と同着判定は DD-I（得点確定の実装） とする。上の時刻の `TEXT` は第一案である。

参加時に `totals` を `0` で作る。締切後、中間発表、最終結果のときに、見本を除く各問得点の和で更新する。開始後に入った人も、参加時に `0` とする。開始後に入った人は、それまでの問題の回答行を作らない。合計は参加時の `0` のままとする。締め切っていなければ、いまの問題には答えられる。見本出題中に入った人は、まだ締め切っていなければ見本に答えられる。届く前の切断は未回答のままとする。

順位、未回答数、正解数は列として持たない。

## 7. R2

M-08（画像保存） が本体を持つ。キーは第6.3節とする。参加者からの読み出しは受けない。会場削除時に、その会場のキーを消す。会場削除時は、会場 Durable Object の保存を消し、その Durable Object を残さない。問題から外した画像をいつ消すかは DD-L（ファイル処理詳細） とする。会場削除時までに消す。

| 項目 | 論理名 | 持ち方 | 必須 | 意味 |
| --- | --- | --- | --- | --- |
| キー | R2 の場所 | 第一案は `venues/{venueId}/questions/{number}/{index}` と拡張子 | 必須 | 会場、問題番号、並びに対応する |
| 本体 | 画像本体 | JPEG、PNG、WebP。1枚あたり 5 MB まで | 画像があるとき必須 | 参加者からは読めない。公開 URL にはしない |

## 8. マイグレーション

第一案は次のとおり。

```sql
CREATE TABLE schema_migrations (
  version INTEGER PRIMARY KEY,
  applied_at TEXT NOT NULL
);
```

| 列名 | 論理名 | 型 | 必須 | キー | 意味 |
| --- | --- | --- | --- | --- | --- |
| `version` | 適用済み番号 | `INTEGER` | 必須 | 主キー | 当てた SQL の番号 |
| `applied_at` | 適用日時 | `TEXT` | 必須 | - | 当てた時刻 |

会場 Durable Object のスキーマ版:

| キー | 論理名 | 型 | 必須 | 意味 |
| --- | --- | --- | --- | --- |
| `schema_version` | スキーマ版 | `INTEGER` | 必須 | 会場内の表の版。起動時に足りない表を足す |

1. D1 は、番号付きの SQL を順に当てる。最初の番号で第5章の表と、DD-M（定期処理と運用詳細） の `pending_mails`、DD-O（障害時の実装） の `venue_creations` と `venue_sync_seqs` を作る
2. D1 の適用済み番号は、第一案として上の `schema_migrations` に持つ。利用者データではない
3. 会場 Durable Object は、保存にスキーマ版を持つ。第一案はキー `schema_version` とする。起動時に、足りない表を足す。第6章の表に加え、DD-O（障害時の実装） の `participant_keys` と、DD-I（得点確定の実装） および DD-O（障害時の実装） のキー値も持つ
4. 適用済みの番号は戻さない。列の意味を変えるときは、新しい番号を足す
5. 実装時に、この手順でマイグレーションを当てる

作成と削除が途中で失敗したときの取り消しは DD-O（障害時の実装） とする。残りは定期処理で拾う。細部は DD-M（定期処理と運用詳細） とする。

## 9. 図

```mermaid
erDiagram
  HOSTS ||--o{ VENUES : owns
  HOSTS ||--o{ HOST_SESSIONS : has
  HOSTS ||--o{ CONFIRM_TOKENS : has
  HOSTS ||--o{ RESET_TOKENS : has
  VENUES ||--|| VENUE_DO : "live truth"
  VENUE_DO ||--|| PROGRESS : tracks
  VENUE_DO ||--o{ QUESTIONS : contains
  QUESTIONS ||--o{ QUESTION_IMAGES : has
  QUESTION_IMAGES ||--|| R2_OBJECT : stores
  VENUE_DO ||--o{ PARTICIPANTS : joins
  PARTICIPANTS ||--o{ ANSWERS : submits
  PARTICIPANTS ||--o| TOTALS : has
  MAIL_DAYS {
    string japan_date
  }
  HOSTS {
    string host_id
  }
  VENUES {
    string venue_id
  }
  VENUE_DO {
    string venue_id
  }
```

D1 の `VENUES`（会場索引） は一覧と索引である。当日の正は会場 Durable Object である。`HOSTS` は主催者、`HOST_SESSIONS` はログイン状態、`CONFIRM_TOKENS` は確認、`RESET_TOKENS` は再設定、`MAIL_DAYS` は運用記録、`PROGRESS` は進行、`QUESTIONS` は問題、`QUESTION_IMAGES` は画像の場所、`R2_OBJECT` は画像本体、`PARTICIPANTS` は参加者、`ANSWERS` は回答、`TOTALS` は合計点である。

```mermaid
flowchart LR
  Worker[M-04（Workers 受け口）] --> D1[M-06（D1 保存）]
  Worker --> Venue[M-07（会場係）]
  Worker --> R2[M-08（画像保存）]
  Venue --> Sql[会場内 SQLite]
```

## 10. MVP と本リリースの差

MVP でも、主催者、会場索引、問題、画像の場所、参加者、回答、進行、得点を持つ。MVP では、見本回答、ミニゲームの列、スキップ、運用記録を使わなくてよい。会場内の表と列は、Release 1 として最初から持ってよい。MVP では本リリース専用の値を偽または空とする。運用記録の表は、MVP では作らなくてよい。

## 11. 要件との対応

本資料が満たす対応は次のとおりである。全体の対応は DD-Q（要件トレーサ） に置く。

| 要件 | 本資料での扱い |
| --- | --- |
| 長く残すデータは D1 | 第5章 |
| 当日の正は会場 Durable Object | 第6章 |
| 画像本体は R2 | 第7章 |
| 合言葉は削除前の会場で一意 | 第5.3節。DO-16（合言葉の一意の実装） |
| 表示名は会場内で一意 | 第6.4節 |
| 表示名は会場の外へ複製しない | 第6章 |
| 回答は一度きり | 第6.5節 |
| 見本の得点は本番の合計に入れない | 第6.5節 |
| 四捨五入前の得点を残す | 第6.5節 |
| 識別子の形式 | 第3章、第4章。DO-02（識別子の形式） |
| 物理型、索引、SQL | 第5章〜第8章。DO-01（物理型、索引、SQL、Durable Object 内の持ち方）。各表は DDL と定義表を持つ |
| 会場終了後1週間で消す | 第5.3節、第7章、第8章 |

## 12. 未決

本資料の未決は無い。表名、列名、識別子の文字種は第一案であり、実装で文字列を変えてよい。変えてはいけないのは、置き場の分け方、一意の範囲、当日の正、1週間後に会場データを消すこと、四捨五入前の得点を残すことである。パスワード照合値とトークンとログイン状態は DD-H（認証とログイン状態）、押下時刻と同着は DD-I（得点確定の実装）、画像の読み出しは DD-L（ファイル処理詳細）、送信通数の日付は DD-M（定期処理と運用詳細）、URL は DD-N（URL と公開） で確定する。全体の未決は DD-S（未決一覧） に置く。

## 13. 次の作業

1. 版 1.1 は草案である。全体レビュー 1 の DR1-02（マイグレーションと後続の表）、DR1-06（次の作業）、DR1-09（草案段階のマイグレーション文言） を反映した
2. 再承認は開発者が行う
3. 実装には進まない
