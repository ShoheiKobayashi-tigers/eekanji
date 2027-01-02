# Release 1 詳細設計の成果物リスト

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-008 |
| 版 | 1.1 |
| 状態 | 草案 |
| 作成日 | 2026-12-25 |
| 更新日 | 2027-01-02 |
| 前版 | 版 1.0。2026-12-26 承認 |
| 親文書 | `docs/00-process/waterfall.md` |
| Issue | [#15 詳細設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/15) |
| 原文 | `docs/04-ai-log/2026-12-25/088-detailed-design-deliverables.md` |

本資料は、詳細設計で作る成果物である。2026-12-25、開発者が詳細設計へ移り、成果物一覧と成果物ごとの sub-issue を求めた。前版は承認済みである。原文は `docs/04-ai-log/2026-12-26/002-detailed-design-deliverables-approval.md`。いまは全体レビュー中の草案 1.1 である。再承認は開発者が行う。

基本設計の反省どおり、着手前に成果物を固定する。設計書1本だけでは承認しない。

## 1. 詳細設計で揃えるもの

ウォーターフォールの詳細設計では、基本設計で固定した外側の仕様と方式を、実装単位まで落とす。完了の目安は、実装単位とテスト観点が対応していることである。

Release 1 では、次を詳細設計の成果物とする。

| 区分 | 理想の成果物 | 本プロジェクトでの扱い |
| --- | --- | --- |
| 全体 | 詳細設計の範囲、入力、成果物の分け方 | DD-A（詳細設計書） |
| 構造 | モジュール分割、ディレクトリ、責務 | DD-B（モジュール分割） |
| 画面処理 | 画面ごとの処理、入力チェック | DD-C（画面処理詳細） |
| 通信 | HTTP の項目と結果、WebSocket の電文 | DD-D（HTTP API 仕様）、DD-E（WebSocket 電文仕様） |
| データ | 物理型、索引、識別子、保存手順 | DD-F（物理データ設計） |
| 制御 | 進行状態、認証、得点の確定 | DD-G（状態遷移）、DD-H（認証とログイン状態）、DD-I（得点確定の実装） |
| 品質 | エラー、記録、障害時の取り消し | DD-J（エラー処理とエラー記録）、DD-O（障害時の実装） |
| 境界の細部 | メール本文、ファイル、定期処理、URL | DD-K（メール本文）、DD-L（ファイル処理詳細）、DD-M（定期処理と運用詳細）、DD-N（URL と公開） |
| 非機能 | 200人の測り方 | DD-P（非機能の測り方） |
| 追跡 | 要件との対応、テスト観点 | DD-Q（要件トレーサ）、DD-R（テスト観点対応表） |
| 残件 | 実装へ送るもの | DD-S（未決一覧） |

実装へ送るもの:

- ソースコード
- 画素単位の見た目、配色、書体。本リリースの見た目判断へ送る
- 公開前の開発者作業。送信用ドメイン（Issue #28）と出先の有料化準備（Issue #29）

## 2. 入力

- 要件定義 REQ-001 版 3.1。承認済み
- 画面設計 DES-003 版 2.1 と補完成果物。承認済み
- データ設計 DES-005 版 2.1 と補完成果物。承認済み
- 構成設計 DES-006 版 1.1 と補完成果物。承認済み
- 外部IF設計 DES-007 版 1.1 と補完成果物。承認済み
- 技術選定 DES-001 版 1.1。承認済み
- 基本設計の成果物リスト DES-004 版 1.3。承認済み

## 3. 全 sub-issue に共通する成果物

各 sub-issue で、次を揃える。

| ID | 成果物 | 内容 |
| --- | --- | --- |
| C-01（設計書） | 設計書 | 当該 sub-issue の本文。承認対象 |
| C-02（図） | 図 | 文章だけでは判断しにくい関係を図にする |
| C-03（要件トレーサ） | 要件トレーサ | いまの要件のどれを、どの成果物で満たすか。全体は DD-Q（要件トレーサ） |
| C-04（セルフレビュー記録） | セルフレビュー記録 | 全観点 OK までの各回。置き場は `docs/08-detailed-design/reviews/` |
| C-05（未決一覧） | 未決一覧 | 実装へ送るものと、開発者判断が残るもの。全体は DD-S（未決一覧） |

設計書だけがある状態は、承認待ちにしない。

## 4. 成果物と sub-issue

置き場は `docs/08-detailed-design/` とする。成果物リストだけは、このディレクトリの直下に置く。レビュー記録は `reviews/` に置く。

| ID | 成果物 | 必須 | Issue | 予定パス | 扱う内容 | 主な送り元 |
| --- | --- | --- | --- | --- | --- | --- |
| DD-A（詳細設計書） | 詳細設計書 | 必須 | [#43](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/43) | `docs/08-detailed-design/release-1-detailed-design.md` | 範囲、入力、モジュールとの対応、MVP と本リリースの差 | waterfall、DES-004 |
| DD-B（モジュール分割） | モジュール分割 | 必須 | [#44](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/44) | `docs/08-detailed-design/module/release-1-module-design.md` | 画面、Workers、会場係、保存先の分割と責務 | AO-01（モジュール分割） |
| DD-C（画面処理詳細） | 画面処理詳細 | 必須 | [#45](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/45) | `docs/08-detailed-design/screen/release-1-screen-processing.md` | 画面ごとの処理、入力チェック、文字数、画像の形式と枚数、ランキングのスクロール | O-01（画像の形式とサイズ上限）〜O-04（ランキングのスクロール速度）、DO-07（画像の形式とサイズ上限）〜DO-09（表示名と合言葉の文字数） |
| DD-D（HTTP API 仕様） | HTTP API 仕様 | 必須 | [#46](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/46) | `docs/08-detailed-design/api/release-1-http-api.md` | リクエスト項目、応答、ステータスコード | EO-01（リクエスト項目）、EO-02（ステータスコード） |
| DD-E（WebSocket 電文仕様） | WebSocket 電文仕様 | 必須 | [#47](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/47) | `docs/08-detailed-design/api/release-1-websocket.md` | 電文項目、再送、Hibernation 中の接続 | AO-03（WebSocket の電文と再送）、AO-09（Hibernation 中の接続）、EO-14（WebSocket の電文項目と再送） |
| DD-F（物理データ設計） | 物理データ設計 | 必須 | [#48](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/48) | `docs/08-detailed-design/data/release-1-physical-data.md` | 物理型、索引、SQL、Durable Object 内の持ち方、識別子、マイグレーション | DO-01（物理型、索引、SQL、Durable Object 内の持ち方）、DO-02（識別子の形式）、DO-16（合言葉の一意の実装） |
| DD-G（状態遷移） | 状態遷移 | 必須 | [#49](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/49) | `docs/08-detailed-design/state/release-1-state-transition.md` | 進行状態の実装。開始前、見本、本番、ランキング、終了 | AO-02（進行状態の実装） |
| DD-H（認証とログイン状態） | 認証とログイン状態 | 必須 | [#50](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/50) | `docs/08-detailed-design/auth/release-1-auth.md` | パスワード規則、照合値、Cookie、確認と再設定の期限、退会 | O-14（パスワードの規則）、DO-03（パスワード照合値の方式）、DO-04（確認、再設定、ログイン状態の期限）、DO-10（退会時のアカウントの扱い）、DO-17（パスワードの規則）、EO-05（Cookie とログイン状態）、EO-06（確認リンクと再設定リンクの形式） |
| DD-I（得点確定の実装） | 得点確定の実装 | 必須 | [#51](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/51) | `docs/08-detailed-design/score/release-1-score.md` | 押下時刻の取り方と持ち方、同着判定 | DO-05（押下時刻の持ち方）、DO-06（同着判定の実装）、AO-07（同着判定の実装）、AO-08（押下時刻の取り方） |
| DD-J（エラー処理とエラー記録） | エラー処理とエラー記録 | 必須 | [#52](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/52) | `docs/08-detailed-design/error/release-1-error-handling.md` | 利用者へ出す失敗、残す記録、出さない項目。第一候補は Workers Logs | O-15（エラー処理とエラー記録）、DO-18（エラー処理とエラー記録）、AO-16（エラー処理とエラー記録）、EO-18（エラー処理とエラー記録） |
| DD-K（メール本文） | メール本文 | 必須 | [#53](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/53) | `docs/08-detailed-design/mail/release-1-mail-body.md` | 確認、再設定、本リリースの遅延、開発者アラートの全文 | EO-03（メール本文の全文） |
| DD-L（ファイル処理詳細） | ファイル処理詳細 | 必須 | [#54](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/54) | `docs/08-detailed-design/file/release-1-file-processing.md` | 画像の非公開読み出し、xlsx の生成場所、ファイル名、差し替え時の画像削除 | O-06（xlsx の生成場所）、O-07（xlsx ファイル名に使えない文字）、DO-11（xlsx の生成場所）、AO-06（xlsx の生成場所）、AO-11（外した画像を差し替え直後に消すか）、EO-08（画像の形式とサイズ上限）〜EO-10（ファイル名に使えない文字）、EO-15（画像を公開 URL にしない実装） |
| DD-M（定期処理と運用詳細） | 定期処理と運用詳細 | 必須 | [#55](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/55) | `docs/08-detailed-design/ops/release-1-ops.md` | 1週間後削除、遅延送信、上限接近の見込み、起動間隔、開発者宛先、送信通数の日付 | DO-12（送信通数の日付切り替え）、EO-07（遅延送信の拾い方）、EO-11（上限接近の見込み計算）〜EO-13（開発者宛先の持ち方） |
| DD-N（URL と公開） | URL と公開 | 必須 | [#56](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/56) | `docs/08-detailed-design/publish/release-1-url-publish.md` | URL の文字列、公開ホスト名、見本問題を参加者から読めなくする実装 | EO-04（URL の具体的な文字列）、EO-16（公開ホスト名）、EO-17（見本を参加者から読めなくする実装）、AO-15（見本問題と見本画像の持ち方） |
| DD-O（障害時の実装） | 障害時の実装 | 必須 | [#57](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/57) | `docs/08-detailed-design/failure/release-1-failure-handling.md` | 作成・開始・終了の取り消し、再接続時の参加識別 | AO-05（作成失敗時の取り消し）、AO-10（開始と終了の取り消し）、AO-12（再接続時の参加識別） |
| DD-P（非機能の測り方） | 非機能の測り方 | 必須 | [#58](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/58) | `docs/08-detailed-design/nfr/release-1-nfr-measure.md` | 同会場200人のシミュレーション方法 | AO-04（200人シミュレーションの測り方） |
| DD-Q（要件トレーサ） | 要件トレーサ | 必須 | [#59](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/59) | `docs/08-detailed-design/release-1-detailed-design-trace.md` | 要件と詳細設計成果物の対応 | C-03（要件トレーサ） |
| DD-R（テスト観点対応表） | テスト観点対応表 | 必須 | [#60](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/60) | `docs/08-detailed-design/release-1-test-viewpoints.md` | 実装単位とテスト観点の対応 | waterfall の完了目安 |
| DD-S（未決一覧） | 未決一覧 | 必須 | [#61](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/61) | `docs/08-detailed-design/release-1-detailed-design-open-items.md` | 実装へ送るものと、開発者判断が残るもの | C-05（未決一覧） |

パスワード規則は 8 文字以上である。画像枚数は1問あたり4枚までである。xlsx 生成場所はブラウザ側である。公開ホスト名は Cloudflare の公開先である。これらは詳細設計で確定した。

## 5. 進め方

成果物ごとの sub-issue は、親 Issue #15 の下に置く。前の成果物が承認されるまで次へ進むか、まとめて草案を書いてよいかは、開発者の指示を待つ。

進め方は `docs/00-process/cursor-autonomy-rules-detailed-design.md` に従う。セルフレビューは、重さ「重」が出るまで止めない。「中」「軽」は推奨案を採用する。全観点 OK まで回す。各レビュー後の修正完了ごとにコミットし、`develop` へプッシュする。観点をクリアしたらプルリクエストを作る。

作業は `develop` で行う。実装には進まない。

## 6. 次の作業

1. 版 1.1 は草案である。全体レビュー 1 と全体レビュー 2 の指摘を反映した
2. 再承認は開発者が行う
3. 実装には進まない
