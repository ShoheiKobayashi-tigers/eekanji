# Release 1 外部IF設計書

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-007 |
| 版 | 1.1 |
| 状態 | 承認 |
| 前版 | 承認 1.0 |
| 作成日 | 2026-12-25 |
| 更新日 | 2026-12-25 |
| 親文書 | `docs/06-requirements/release-1-requirements.md` |
| Issue | [#33 外部IF設計](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/33) |
| 対象 | Release 1 クイズアプリ。MVP を含む |

本資料は、基本設計における外部IF設計の本文である。システムと外側の境界を固定する。画面そのものは画面設計、内部の流れは構成設計に置く。リクエスト項目、ステータスコード、メール本文の全文は詳細設計へ送る。2026-12-25、開発者が版 1.0 を承認した。同日、全体レビューの修正に合わせた。版 1.1 を、開発者が承認した。

実装は、基本設計と詳細設計の承認後に行う。

## 1. 目的

Release 1 の利用者入口、ブラウザとサーバの境界、メール、ファイル、運用、公開範囲を固定する。要件定義、技術選定、画面設計、データ設計、構成設計を入力とする。入力の版は第2章のとおりである。画面設計の O-13（URL、メール、xlsx の境界）、データ設計の DO-15（URL、メール、xlsx の境界）、構成設計の AO-13（URL、メール、画像、xlsx の境界） と AO-14（誰がどの URL を知ってよいか） は、本資料と分けた成果物で扱う。

| 送り元 | 内容 | 本設計での扱い |
| --- | --- | --- |
| O-13（URL、メール、xlsx の境界） | 主催者 URL、参加者 URL、メール、xlsx の境界 | 利用者IF、メールIF、ファイルIF |
| DO-15（URL、メール、xlsx の境界） | 主催者 URL、参加者 URL、メール、xlsx の境界 | 利用者IF、メールIF、ファイルIF |
| AO-13（URL、メール、画像、xlsx の境界） | 主催者 URL、参加者 URL、メール、画像、xlsx の境界 | 利用者IF、ブラウザ境界、メールIF、ファイルIF |
| AO-14（誰がどの URL を知ってよいか） | 誰がどの URL を知ってよいか | 公開境界 |

## 2. 入力

- 要件定義 REQ-001 版 3.1。承認済み
- ユースケース REQ-004 版 3.1。承認済み
- 通信不良 REQ-005 版 2.1。承認済み
- 技術選定 DES-001 版 1.1。承認済み
- 画面設計 DES-003 版 2.1 と補完成果物。承認済み
- データ設計 DES-005 版 2.1。承認済み
- 構成設計 DES-006 版 1.1。承認済み
- 成果物リスト DES-004 版 1.3。承認済み

## 3. 成果物の分け方

| ID | 成果物 | パス |
| --- | --- | --- |
| E-A / C-01（設計書） / C-02（図） | 本資料。境界の全体図 | `docs/07-basic-design/external-if/release-1-external-if.md` |
| E-B | 利用者IF一覧 | `docs/07-basic-design/external-if/release-1-external-if-user.md` |
| E-C / C-02（図） | ブラウザとサーバの境界。当日の図 | `docs/07-basic-design/external-if/release-1-external-if-browser.md` |
| E-D | メールIF | `docs/07-basic-design/external-if/release-1-external-if-mail.md` |
| E-E | ファイルIF | `docs/07-basic-design/external-if/release-1-external-if-file.md` |
| E-F | 運用IF | `docs/07-basic-design/external-if/release-1-external-if-ops.md` |
| E-G / C-02（図） | 公開境界 | `docs/07-basic-design/external-if/release-1-external-if-publish.md` |
| E-H / C-03（要件トレーサ） | 要件トレーサ | `docs/07-basic-design/external-if/release-1-external-if-trace.md` |
| C-05（未決一覧） | 未決一覧 | `docs/07-basic-design/external-if/release-1-external-if-open-items.md` |
| C-04（セルフレビュー記録） | セルフレビュー記録 | `docs/07-basic-design/reviews/` |

## 4. 境界の全体

外側は、主催者ブラウザ、参加者ブラウザ、メール受信者、開発者、Cloudflare の管理画面である。システム側の受け口は Workers である。ブラウザは Resend にも R2 にも直接つながない。

```mermaid
flowchart LR
  Host[主催者ブラウザ]
  Part[参加者ブラウザ]
  MailUser[主催者の受信箱]
  Dev[開発者の受信箱]
  CF[Cloudflare 管理画面]
  Worker[Workers]
  Host --> Worker
  Part --> Worker
  Worker --> MailUser
  Worker --> Dev
  CF --> Worker
```

投影は、司会者ブラウザの S-20（司会・投影画面） を OS の複製表示で出す。投影専用の外部IFは置かない。

## 5. 境界で守ること

1. 主催者の入口と参加者の入口を分ける。主催者 URL は参加者に渡さない
2. 会場 URL は、イベント作成のたびにメールしない。S-09（イベント管理） で常時出す
3. 参加者接続には、問題文、選択肢の文言、画像、順位を載せない
4. 画像は主催者側だけが読む。参加者端末へは出さない
5. 表示名と主催者のメールアドレスは個人情報として扱う。合言葉は個人情報として扱わない
6. 利用者は無料とする。有料化と上限接近の操作は、利用者画面に出さない
7. リクエスト項目、ステータスコード、メール本文の全文は詳細設計へ送る

## 6. MVP と本リリースの差

MVP でも、主催者 URL、参加者 URL、確認メール、再設定メール、画像の登録と主催者側表示を持つ。本リリースで足す境界は、チュートリアルの見本問題、xlsx の持ち出し、利用者向け送信の 95 通停止、開発者への上限接近メール、開発者の有料化である。

## 7. 詳細設計へ送るもの

- リクエスト項目
- ステータスコード
- メール本文の全文
- URL の具体的な文字列
- Cookie とログイン状態の持ち方
- 公開ホスト名。第一案は Cloudflare の公開先
- 画像と見本問題を、参加者から読めなくする実装
- エラー処理とエラー記録

## 8. 次の作業

1. 版 1.1 は承認済みである
2. 詳細設計は、開発者の着手指示を待つ
