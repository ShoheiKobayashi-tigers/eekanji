# Release 1 詳細設計書

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-009 |
| 版 | 0.1 |
| 状態 | 草案 |
| 作成日 | 2026-12-26 |
| 更新日 | 2026-12-26 |
| 親文書 | `docs/08-detailed-design/release-1-detailed-design-deliverables.md` |
| Issue | [#43 詳細設計書](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/43) |
| 対象 | Release 1 クイズアプリ。MVP を含む |

本資料は、詳細設計の成果物 DD-A および C-01 である。詳細設計の範囲、入力、成果物の分け方、MVP と本リリースの差を固定する。各成果物の細部は、DES-008 の DD-B〜DD-S に置く。実装は、詳細設計の承認後に行う。

## 1. 目的

承認済みの要件と基本設計を、実装単位まで落とす入口を固定する。実装者が、どの文書を正として何を作るかを判断できるようにする。

詳細設計で固定するもの:

- モジュールの分割と責務
- 画面処理と入力チェック
- HTTP と WebSocket の項目
- 物理データ
- 進行状態、認証、得点確定
- エラー、障害時の取り消し
- メール本文、ファイル、定期処理、URL
- 200人の測り方
- 要件との対応とテスト観点

詳細設計で変えないもの:

- 承認済み要件の範囲
- 採用スタック
- 画面、データ、構成、外部IFの基本設計
- 本リリースの見た目の最終判断

## 2. 入力

- 要件定義 REQ-001 版 3.1。承認済み
- ユースケース REQ-004 版 3.1。承認済み
- 配点 REQ-002 版 3.1。承認済み
- 通信不良 REQ-005 版 2.1。承認済み
- 技術選定 DES-001 版 1.1。承認済み
- 画面設計 DES-003 版 2.1 と補完成果物。承認済み
- データ設計 DES-005 版 2.1 と補完成果物。承認済み
- 構成設計 DES-006 版 1.1 と補完成果物。承認済み
- 外部IF設計 DES-007 版 1.1 と補完成果物。承認済み
- 詳細設計の成果物リスト DES-008 版 1.0。承認済み
- 詳細設計時の自立ルール PROC-004 版 1.0。承認済み

要件と基本設計が食い違うときは、承認済みの最新版を正とする。終了ボタンは最終結果を出したあとだけ出す。会場終了は、終了ボタンを押したときとする。見本問題の参加者画面は「見本」と出す。

## 3. 成果物の分け方

| ID | 成果物 | パス | Issue |
| --- | --- | --- | --- |
| DD-A / C-01 / C-02 | 本資料 | `docs/08-detailed-design/release-1-detailed-design.md` | #43 |
| DD-B | モジュール分割 | `docs/08-detailed-design/module/release-1-module-design.md` | #44 |
| DD-C | 画面処理詳細 | `docs/08-detailed-design/screen/release-1-screen-processing.md` | #45 |
| DD-D | HTTP API 仕様 | `docs/08-detailed-design/api/release-1-http-api.md` | #46 |
| DD-E | WebSocket 電文仕様 | `docs/08-detailed-design/api/release-1-websocket.md` | #47 |
| DD-F | 物理データ設計 | `docs/08-detailed-design/data/release-1-physical-data.md` | #48 |
| DD-G | 状態遷移 | `docs/08-detailed-design/state/release-1-state-transition.md` | #49 |
| DD-H | 認証とログイン状態 | `docs/08-detailed-design/auth/release-1-auth.md` | #50 |
| DD-I | 得点確定の実装 | `docs/08-detailed-design/score/release-1-score.md` | #51 |
| DD-J | エラー処理とエラー記録 | `docs/08-detailed-design/error/release-1-error-handling.md` | #52 |
| DD-K | メール本文 | `docs/08-detailed-design/mail/release-1-mail-body.md` | #53 |
| DD-L | ファイル処理詳細 | `docs/08-detailed-design/file/release-1-file-processing.md` | #54 |
| DD-M | 定期処理と運用詳細 | `docs/08-detailed-design/ops/release-1-ops.md` | #55 |
| DD-N | URL と公開 | `docs/08-detailed-design/publish/release-1-url-publish.md` | #56 |
| DD-O | 障害時の実装 | `docs/08-detailed-design/failure/release-1-failure-handling.md` | #57 |
| DD-P | 非機能の測り方 | `docs/08-detailed-design/nfr/release-1-nfr-measure.md` | #58 |
| DD-Q / C-03 | 要件トレーサ | `docs/08-detailed-design/release-1-detailed-design-trace.md` | #59 |
| DD-R | テスト観点対応表 | `docs/08-detailed-design/release-1-test-viewpoints.md` | #60 |
| DD-S / C-05 | 未決一覧 | `docs/08-detailed-design/release-1-detailed-design-open-items.md` | #61 |
| C-04 | セルフレビュー記録 | `docs/08-detailed-design/reviews/` | 各 Issue |

本資料は入口である。項目名、型、電文、状態の実装は、対応する成果物を正とする。

## 4. 全体の対応

```mermaid
flowchart TB
  Req[承認済み要件]
  Basic[承認済み基本設計]
  DDA[DD-A 詳細設計書]
  Mod[DD-B モジュール]
  Screen[DD-C 画面処理]
  Http[DD-D HTTP]
  Ws[DD-E WebSocket]
  Data[DD-F 物理データ]
  State[DD-G 状態遷移]
  Auth[DD-H 認証]
  Score[DD-I 得点]
  Err[DD-J エラー]
  Mail[DD-K メール]
  File[DD-L ファイル]
  Ops[DD-M 定期処理]
  Url[DD-N URL]
  Fail[DD-O 障害]
  Nfr[DD-P 非機能]
  Trace[DD-Q トレーサ]
  Test[DD-R テスト観点]
  Open[DD-S 未決]
  Req --> DDA
  Basic --> DDA
  DDA --> Mod
  DDA --> Screen
  DDA --> Http
  DDA --> Ws
  DDA --> Data
  DDA --> State
  DDA --> Auth
  DDA --> Score
  DDA --> Err
  DDA --> Mail
  DDA --> File
  DDA --> Ops
  DDA --> Url
  DDA --> Fail
  DDA --> Nfr
  Mod --> Trace
  Screen --> Trace
  Http --> Trace
  Ws --> Trace
  Data --> Trace
  State --> Trace
  Auth --> Trace
  Score --> Trace
  Err --> Trace
  Mail --> Trace
  File --> Trace
  Ops --> Trace
  Url --> Trace
  Fail --> Trace
  Nfr --> Trace
  Trace --> Test
  Test --> Open
```

実装の単位は、画面、Workers の受け口、会場 Durable Object、D1、R2、Resend、定期処理である。分割の正は DD-B とする。

## 5. 実装が守ること

次は、詳細設計の各成果物でも変えない。

| 項目 | 正 |
| --- | --- |
| 当日の正 | 会場ごとの Durable Object |
| 長く残すデータ | D1。主催者、会場索引、合言葉索引、イベント一覧 |
| 画像本体 | R2。参加者は読めない |
| 作成と削除 | D1、会場 Durable Object、必要な R2 が揃うまで完了にしない。残りは取り消すか定期処理で拾う |
| 通信 | アカウント、会場作成、問題編集、一覧、参加照合、終了後の読み出しは HTTP。当日の進行と回答は WebSocket。問い合わせ方式は採らない |
| 回答 | 一件ずつ確定する。一度きり。サーバに届いた回答だけ残す。オフラインのまま溜めてあとから送らない |
| 速さ | 押下時刻。押し直したときは、あとから押し直した時刻 |
| 配点 | 正解 10 点、ボーナス `5 / n`。同着は同じ n。同着の次は順位を飛ばさない |
| 合計 | 四捨五入前の値を足す。見本の得点は入れない。表示は小数第2位で四捨五入する |
| 集計 | 進行中に現在順位は作らない。全体の集計は最終結果発表のとき。本リリースでは中間発表のときにも行う |
| 参加者画面 | 第N問とボタン 1〜4。見本では「見本」。画面の言語は日本語 |
| 参加者接続 | 問題文、選択肢の文言、画像、正解、順位を載せない |
| 終了ボタン | 最終結果を出したあとだけ出す |
| 会場終了 | 終了ボタンを押したとき。終了日時はその時刻 |
| 保持 | 終了後1週間。主催者アカウントは残す |
| 参加 | 会場終了まで。201人目以降も入れる。開始前も、出題中も、見本出題中も、まだ締め切っていなければ答えられる。それまでの問題は未回答 0 点 |
| 表示名 | 会場内で重複不可。表示名は個人情報。合言葉は個人情報ではない。主催者のメールアドレスは個人情報 |
| 再入室後 | それまでの回答と得点は残る |
| 性能 | 同会場200人のシミュレーション |
| URL | 主催者 URL と参加者 URL は分ける。主催者 URL は参加者に渡さない。主催者 URL は持ち主のログインが必要。参加者入口でも合言葉を確かめる。S-09 で両 URL を常時出す。会場 URL は作成のたびにメールしない。S-01 に参加者入口を置かない |
| 切断 | 参加者は同じ画面でつなぎ直すか、合言葉と表示名で再入室する。司会者は S-09 から S-20 を開き直す |
| 順位 | ランキングと順位は投影のみ。参加者画面には出さない |
| 見本のあと | 見本を締め切ったあと、チュートリアルを終えるまでは、参加者画面に回答済みまたは締切済みを出す |
| チュートリアル | 問題が0問でも出せる。開始は、問題が1問以上あり、チュートリアルを終えたあと |
| 見本データ | 見本問題と画像は静的データ。会場の登録問題にも R2 にも置かない |
| 問題の編集 | 本番開始後は編集できない。Release 1 に問題の削除と並べ替えは無い |
| パスワード | パスワードそのものは持たず、照合値を持つ |
| 制限時間 | 設けない。待てないときは司会者が締め切って未回答扱いにする |
| 一覧状態 | 準備中、進行中、終了後1週間以内。「終了」は使わない |
| 日時 | 会場の日時、1週間の保持、送信上限の対象日、xlsx の期間は日本時間 |

得点の誤りと、宴会当日にクイズを続行できないことは、受け入れない。

## 6. MVP と本リリースの差

MVP でも、アカウント、会場作成、参加、WebSocket、一件ずつの回答確定、締切後集計、再入室、開き直し、1週間後削除を持つ。MVP では確認メールをその場で送る。

本リリースで足すもの:

- ミニゲーム予想
- 例の閲覧
- テンプレート
- チュートリアルと見本問題
- 中間発表
- 問題のスキップ
- xlsx
- 利用者向け送信の 95 通停止と、2〜3 日以内の案内
- 開発者への上限接近通知
- 開発者の有料化

画面の差は、S-11、S-12、および S-20 と S-22 の本リリース進行である。MVP の見た目は、Web で操作できることとする。本リリースの見た目は、詳細設計では画素、配色、書体を固定しない。

## 7. 詳細設計で確定する第一案

次は、基本設計が第一案として残したものである。確定は、対応する成果物で行う。

| 項目 | 第一案 | 確定する成果物 |
| --- | --- | --- |
| パスワード規則 | 8 文字以上 | DD-H |
| 画像枚数 | 1問あたり4枚まで | DD-C |
| xlsx の生成場所 | ブラウザ側 | DD-L |
| 公開ホスト名 | Cloudflare の公開先 | DD-N |
| 同着 | 押下時刻が同じ正解者を同着とする | DD-I |
| エラー記録の置き場 | Workers Logs | DD-J |

## 8. 要件との対応

本資料が満たす対応は次のとおりである。全体の対応は DD-Q に置く。

| 要件 | 本資料での扱い |
| --- | --- |
| 詳細設計の範囲 | 第1章、第3章 |
| 入力の版 | 第2章 |
| MVP と本リリースの差 | 第6章 |
| 実装が守る制約 | 第5章 |
| 基本設計から送った第一案 | 第7章 |
| HTTP と WebSocket、URL の分け方、参加、チュートリアル、一覧状態、日本時間 | 第5章 |
| 作成完了、届いた回答だけ残す、集計タイミング、個人情報、再入室後の保持 | 第5章 |
| 参加者接続に載せないもの、見本の置き場、問題編集、照合値、日本語、制限時間 | 第5章 |

## 9. 未決

本資料の未決は無い。実装へ送るものは、ソースコード、本リリースの見た目判断、Issue #28 と #29 の開発者作業である。全体の未決は DD-S に置く。

## 10. 次の作業

1. 本資料のセルフレビューを行う
2. 観点をクリアしたら、プルリクエストを作る
3. 次の成果物は DD-B モジュール分割とする
4. 実装には進まない
