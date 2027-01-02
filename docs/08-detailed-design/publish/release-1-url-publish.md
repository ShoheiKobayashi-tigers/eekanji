# Release 1 URL と公開

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-022 |
| 版 | 1.1 |
| 状態 | 草案 |
| 作成日 | 2026-12-30 |
| 更新日 | 2027-01-02 |
| 前版 | 版 1.0。2027-01-02 承認 |
| 親文書 | `docs/08-detailed-design/release-1-detailed-design.md` |
| Issue | [#56 URL と公開](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/56) |
| 対象 | Release 1 クイズアプリ。MVP を含む |

本資料は、詳細設計の成果物 DD-N（URL と公開） および C-01（設計書）、C-02（図） である。URL の文字列、公開ホスト名、見本問題を参加者から読めなくする実装を固定する。外部IF設計 EO-04（URL の具体的な文字列）、EO-16（公開ホスト名）、EO-17（見本を参加者から読めなくする実装）、構成設計 AO-15（見本問題と見本画像の持ち方） を受け取る。HTTP の道筋は DD-D（HTTP API 仕様）、電文の道筋は DD-E（WebSocket 電文仕様）、画面は DD-C（画面処理詳細） を正とする。前版は承認済みである。原文は `docs/04-ai-log/2027-01-02/002-pr-76-approval.md`。いまは全体レビュー中の草案 1.1 である。再承認は開発者が行う。実装は、詳細設計の承認後に行う。

## 1. 目的

実装者が、どの URL を誰が開き、見本を参加者からどう隠すかを判断できるようにする。

詳細設計で変えないもの:

- 主催者 URL と参加者 URL は分ける
- 主催者 URL は参加者に渡さない
- 主催者用の進行 URL は S-09（イベント管理） を開く。持ち主のログインが必要
- 参加者入口でも合言葉を確かめる
- S-01（主催者トップ） に参加者入口を置かない
- 見本の問題文と画像は、参加者向けには出さない

## 2. 入力

- 詳細設計書 DES-009 版 1.1。草案。全体レビュー中
- モジュール分割 DES-010 版 1.1。草案。全体レビュー中
- 画面処理詳細 DES-011 版 1.1。草案。全体レビュー中
- HTTP API 仕様 DES-012 版 1.1。草案。全体レビュー中
- WebSocket 電文仕様 DES-013 版 1.1。草案。全体レビュー中
- 利用者IF DES-007-U 版 1.1。承認済み
- 公開境界 DES-007-G 版 1.0。承認済み
- 要件定義 REQ-001 版 3.1。承認済み

## 3. 公開ホスト名

EO-16（公開ホスト名） を本資料で確定する。

| 項目 | 内容 |
| --- | --- |
| 公開先 | Cloudflare Workers が割り当てる `https://{Worker 名}.{アカウントのサブドメイン}.workers.dev` |
| 独自ドメイン | 画面と API には使わない。送信用ドメイン（Issue #28）とは別 |
| 通信 | HTTPS と WSS だけ |
| 設定 | 公開先のオリジンを Workers の環境変数 `PUBLIC_ORIGIN` に持つ。メールのリンクと `Origin` の確認に使う |
| 段階 | Workers の環境変数 `RELEASE_STAGE` を `mvp` または `release` とする |

実際のホスト名は、開発者が Cloudflare を準備したときに決まる。

## 4. 画面の URL

EO-04（URL の具体的な文字列） を本資料で確定する。

| 画面 | URL |
| --- | --- |
| S-01（主催者トップ） | `/` |
| S-02（アカウント作成） | `/signup` |
| S-03（確認待ち） | `/confirm-wait` |
| S-04（ログイン） | `/login`。戻り先があるときは `/login?next={道筋}` |
| S-05（パスワード再設定依頼） | `/reset` |
| S-06（パスワード再設定） | `/reset/new` |
| S-07（イベント一覧） | `/events` |
| S-08（イベント作成） | `/events/new` |
| S-09（イベント管理） | `/host/{hostId}` |
| S-10（問題編集） | 追加は `/host/{hostId}/questions/new`。編集は `/host/{hostId}/questions/{n}` |
| S-11（例の閲覧） | `/host/{hostId}/samples` |
| S-12（テンプレート選択） | `/host/{hostId}/templates` |
| S-20（司会・投影画面） | `/host/{hostId}/play` |
| S-30（会場終了後） | `/host/{hostId}/after` |
| S-21（参加者入口） | `/join/{joinId}` |
| S-22（参加者回答） | `/join/{joinId}/play` |

S-09（イベント管理） は、次の2つを絶対 URL で常時出す。

| 表示 | URL |
| --- | --- |
| 主催者用の進行 URL | `{公開先}/host/{hostId}` |
| 参加者入口 URL | `{公開先}/join/{joinId}` |

`{hostId}` と `{joinId}` は、暗号用乱数 16 バイトを詰め物なしの URL 安全な Base64 にした 22 文字とする。

### 4.1 ログイン後の戻り先

未ログインで `/host/{hostId}` 以下を開いたときは、`/login?next=/host/{hostId}` へ進める。確認済みでログインしたら、その S-09（イベント管理） を開く。`next` は `/host/{hostId}` の形だけを受け、それ以外は無視して `/events` へ進む。

## 5. HTTP と WebSocket の道筋

HTTP は DD-D（HTTP API 仕様） 第5章の第一案を、WebSocket は DD-E（WebSocket 電文仕様） 第3章の第一案を、そのまま確定する。

| 種類 | 道筋 |
| --- | --- |
| 主催者の進行 | `GET /api/host/{hostId}/ws` |
| 参加者の回答 | `GET /api/join/{joinId}/ws` |
| 静的データの画像。本リリース | `GET /api/host/{hostId}/static/{name}` |

`/api/` と `/private/` で始まる要求を Workers が先に処理する。`/private/` への直接の要求には 404 を返す。それ以外は Static Assets が画面を返す。応答には `Referrer-Policy: same-origin` を付ける。外部へ URL を渡さず、同じ公開先への `Origin` は保つためである。

## 6. 見本を参加者から読めなくする

EO-17（見本を参加者から読めなくする実装） と AO-15（見本問題と見本画像の持ち方） を本資料で確定する。本リリースで扱う。

1. 見本問題、例、テンプレートの定義は `src/static/private/` に置き、Workers のプログラムに同梱する。ブラウザ向けのプログラムには含めない
2. 画像は Static Assets の `/private/` に置く。ファイル名は画像名 `{name}` とし、`/private/{name}` から読む。Workers のプログラムの大きさの上限に収めるためである。この場所は Workers の中からだけ読める
3. 見本問題は全会場で共通の1問とする。項目は `type`、`text`、`choices`、`correct`、`images` とする
4. M-07（会場係） が M-11（静的データ） から見本を読み、主催者へだけ返す
5. 画像の `src` は `/api/host/{hostId}/static/{name}` とする。M-04（Workers 受け口） が、H-18（画像の読み出し） と同じ条件で確かめてから返す。応答ヘッダーも H-18（画像の読み出し） と同じとする。`{name}` は、同梱した見本、例、テンプレートの定義が参照する画像名だけを受ける。一覧に無い名前は 404 とする
6. テンプレートの画像は、投入時に M-04（Workers 受け口） が読み、会場の R2 へ写す

見本、例、テンプレートの具体的な文面と画像は、本リリースの実装時に用意する。

## 7. 図

```mermaid
flowchart TB
  HostUrl["/host/{hostId}"] --> Auth{ログイン済みか}
  Auth -->|いいえ| Login["/login?next=..."]
  Login --> Manage[S-09（イベント管理）]
  Auth -->|はい| Manage
  Manage --> Play["/host/{hostId}/play"]
  Manage --> After["/host/{hostId}/after"]
  JoinUrl["/join/{joinId}"] --> JoinPlay["/join/{joinId}/play"]
  Private[Workers 経由でだけ読める見本] --> Play
```

## 8. MVP と本リリースの差

URL の分け方と公開先は同じである。MVP では S-11（例の閲覧）、S-12（テンプレート選択） と、第6章の静的データを持たない。

## 9. 要件との対応

| 要件 | 本資料での扱い |
| --- | --- |
| URL の文字列 | 第4章、第5章。EO-04（URL の具体的な文字列） |
| 公開ホスト名 | 第3章。EO-16（公開ホスト名） |
| 見本を参加者から読めなくする | 第6章。EO-17（見本を参加者から読めなくする実装）、AO-15（見本問題と見本画像の持ち方） |

## 10. 未決

本資料の未決は無い。全体の未決は DD-S（未決一覧） に置く。

## 11. 次の作業

1. 版 1.1 は草案である。全体レビュー 1 と全体レビュー 2 の指摘を反映した
2. 再承認は開発者が行う
3. 実装には進まない
