# Release 1 状態遷移

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-015 |
| 版 | 1.1 |
| 状態 | 草案 |
| 作成日 | 2026-12-30 |
| 更新日 | 2027-01-02 |
| 前版 | 版 1.0。2027-01-02 承認 |
| 親文書 | `docs/08-detailed-design/release-1-detailed-design.md` |
| Issue | [#49 状態遷移](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/49) |
| 対象 | Release 1 クイズアプリ。MVP を含む |

本資料は、詳細設計の成果物 DD-G（状態遷移） および C-01（設計書）、C-02（図） である。進行状態の実装を固定する。構成設計 AO-02（進行状態の実装） を受け取る。画面の意味は DD-C（画面処理詳細）、進行値は DD-D（HTTP API 仕様）、電文は DD-E（WebSocket 電文仕様）、保存は DD-F（物理データ設計）、得点は DD-I（得点確定の実装）、開始と終了の取り消しは DD-O（障害時の実装） を正とする。前版は承認済みである。原文は `docs/04-ai-log/2027-01-02/002-pr-76-approval.md`。いまは全体レビュー中の草案 1.1 である。再承認は開発者が行う。実装は、詳細設計の承認後に行う。

## 1. 目的

実装者が、いまの進行でどの操作を受け、次にどの進行へ進み、各画面へ何を返すかを判断できるようにする。

詳細設計で変えないもの:

- 終了ボタンは、最終結果を出したあとだけ出す
- 会場終了は、終了ボタンを押したときとする
- 出題中は、締め切る前に次の問題を出せない
- スキップは出題前のみ。スキップした問題は出題せず、得点を付けない
- チュートリアルは0問でも出せる。チュートリアルありの開始は、問題が1問以上あり、チュートリアルを終えたあと
- 制限時間では締め切らない

## 2. 入力

- 詳細設計書 DES-009 版 1.1。草案。全体レビュー中
- モジュール分割 DES-010 版 1.1。草案。全体レビュー中
- 画面処理詳細 DES-011 版 1.1。草案。全体レビュー中
- HTTP API 仕様 DES-012 版 1.1。草案。全体レビュー中
- WebSocket 電文仕様 DES-013 版 1.1。草案。全体レビュー中
- 物理データ設計 DES-014 版 1.1。草案。全体レビュー中
- 画面設計 DES-003 版 2.1 と補完成果物。承認済み
- データ設計 DES-005 版 2.1 と補完成果物。承認済み
- 構成設計 DES-006 版 1.1 と補完成果物。承認済み
- 要件定義 REQ-001 版 3.1。承認済み

## 3. 進行値

遷移を行うのは M-07（会場係） である。`progress` の値は、DD-D（HTTP API 仕様） の H-17（進行の最初の読み出し） と同じとする。保存先は DD-F（物理データ設計） の `progress` 表とする。作成直後は `beforeStart`、`question_number` は空とする。

| `progress` | 画面の状態 | MVP |
| --- | --- | --- |
| `beforeStart` | 開始前 | 持つ |
| `tutorialIntro` | チュートリアル説明 | 持たない |
| `sampleOpen` | 見本出題中 | 持たない |
| `sampleRanking` | 見本ランキング | 持たない |
| `sampleRankingDone` | 見本ランキング後 | 持たない |
| `beforeQuestion` | 出題前 | 持つ |
| `intermediate` | 中間発表中 | 持たない |
| `questionOpen` | 出題中 | 持つ |
| `minigameOpen` | ミニゲーム出題中 | 持たない |
| `minigameWaiting` | ミニゲーム正解待ち | 持たない |
| `questionRanking` | 各問ランキング | 持つ |
| `beforeFinal` | 最終結果前 | 持つ |
| `afterFinal` | 最終結果後 | 持つ |

データ設計の「終了後」は、`progress` が `afterFinal` のままで、`ended_at` に値がある状態とする。`ended_at` に値がある会場では、進行操作、回答、参加、再入室、進行用の接続を受けない。

## 4. 操作と遷移

### 4.1 共通の規則

1. 主催者操作、回答、参加、問題保存は、会場係が一件ずつ処理する。届いた順に処理し、前の処理が終わるまで次を始めない。開始と終了で D1 を待つあいだも、ほかの処理を割り込ませない
2. 1回の遷移で書く `progress`、`questions`、`answers`、`totals` は、会場内 SQLite の1つのトランザクションで書く。途中で失敗したら、すべて遷移前に戻る
3. 表に無い組み合わせと、条件を満たさない操作は受けず、DD-E（WebSocket 電文仕様） 第4章の `reject` を返す。保存は変えない
4. 画面への通知は、保存が確定したあとに送る
5. 最後の問題とは、`question_number` が `question_count` と等しい問題とする。次の問題は `question_number + 1` とする。スキップしても番号は詰めない
6. 時刻で自動に進む遷移は置かない。全員が回答しても、司会者が締め切るまで待つ

### 4.2 遷移表

どの遷移でも `progress` を次の値へ更新する。表の「保存の更新」は、それに加えて書く内容である。

| いまの `progress` | 操作 | 条件 | 次の `progress` | 保存の更新 |
| --- | --- | --- | --- | --- |
| `beforeStart` | `startTutorial` | 本リリース。`show_tutorial` が `1`。`tutorial_finished` が `0`。0問でもよい | `tutorialIntro` | なし |
| `beforeStart` | `start` | `question_count` が1以上。`show_tutorial` が `1` なら `tutorial_finished` が `1` | `beforeQuestion` | `started_at` に会場係が受けた時刻。`question_number` を `1`。D1 の `status` を `inProgress` |
| `tutorialIntro` | `showSample` | なし | `sampleOpen` | 出題時刻を残す。DD-I（得点確定の実装） |
| `sampleOpen` | `cutoff` | なし | `sampleRanking` | 見本回答の正誤、正解順、得点を確定する。`totals` は変えない |
| `sampleRanking` | `finishRanking` | なし | `sampleRankingDone` | なし |
| `sampleRankingDone` | `finishTutorial` | なし | `beforeStart` | `tutorial_finished` を `1` |
| `beforeQuestion` | `showQuestion` | いまの問題が `choice` または `image` | `questionOpen` | 出題時刻を残す |
| `beforeQuestion` | `showQuestion` | いまの問題が `minigame` | `minigameOpen` | 出題時刻を残す |
| `beforeQuestion` | `skip` | 本リリース。最後でない | `beforeQuestion` | その問題の `skipped` を `1`。`question_number` を次へ |
| `beforeQuestion` | `skip` | 本リリース。最後 | `beforeFinal` | その問題の `skipped` を `1` |
| `beforeQuestion` | `showIntermediate` | 本リリース。`show_intermediate` が `1`。`cutoff` が `1` の問題が1問以上 | `intermediate` | `totals` を集計し直す。`question_number` は変えない |
| `intermediate` | `finishIntermediate` | なし | `beforeQuestion` | なし |
| `questionOpen` | `cutoff` | なし | `questionRanking` | `cutoff` を `1`。得点を確定し、`totals` を更新する |
| `minigameOpen` | `cutoff` | なし | `minigameWaiting` | `cutoff` を `1`。得点は確定しない |
| `minigameWaiting` | `setMinigameCorrect` | `correct` が 1〜4 の整数 | `questionRanking` | `correct` を入れる。得点を確定し、`totals` を更新する |
| `questionRanking` | `finishRanking` | 最後でない | `beforeQuestion` | `question_number` を次へ |
| `questionRanking` | `finishRanking` | 最後 | `beforeFinal` | なし |
| `beforeFinal` | `showFinal` | なし | `afterFinal` | `totals` を集計し直す。`final_shown` を `1` |
| `afterFinal` | `end` | `final_shown` が `1`。`ended_at` が空 | `afterFinal` のまま | 会場の `ended_at` に会場係が受けた時刻。D1 の `status` を `endedWithinWeek`、`ended_at` に同じ時刻、`delete_at` にその7日後 |

補足:

- チュートリアルは1会場で1回とする。要件が「見本問題を1問出す」としているため、終えたあとの `startTutorial` は受けない
- 0問かつチュートリアル未了の `start` は、「開始できる問題がありません」を先に返す
- スキップした問題と見本は、中間発表の「1問以上締め切った」に数えない。同じ出題前に、中間発表を何度出してもよい
- ミニゲームの作成時に `correct` が入っていても、当日に司会者が選んだ値で上書きする。`minigameWaiting` のあいだ、回答の `result` と `score` は空のままとする。DD-F（物理データ設計） の「締切後は必須」は、ミニゲームでは正解入力後と読む
- すべての問題をスキップしても、`beforeFinal` から最終結果を出せる。全員 0 点の1位とする
- 参加者が0人でも進行できる
- `start` と `end` の電文は時刻を持たない。ボタンを押した時刻は、会場係がその電文を受けた時刻で表す
- `delete_at` は `ended_at` の 168 時間後とする。日時の文字列は秒までとし、秒未満は切り捨てる

### 4.3 本番開始前の編集

`started_at` が空のあいだは、本番開始前とする。チュートリアル中とチュートリアル後も、問題の追加、更新、例の閲覧、テンプレート投入を受ける。判定は会場係が、書き込みと同じトランザクションの中で行う。問題を追加したら、同じトランザクションで `question_count` を更新し、接続中の主催者へ `hostState` を送る。

## 5. 主催者へ返す内容

H-17（進行の最初の読み出し） と `hostState` は同じ内容とする。`eventName`、`progress`、`questionNumber`、`participantCount`、`questionCount`、`unansweredCount`、`showIntermediate`、`showTutorial` は常に返す。開始前の `questionNumber` は空とする。それ以外の項目は、次の表にあるものだけに値を入れ、ほかは空とする。空は JSON の `null` で表す。

| `progress` | 追加で入れる項目 |
| --- | --- |
| `beforeStart`、`tutorialIntro`、`sampleRankingDone`、`beforeQuestion` | なし |
| `sampleOpen`、`questionOpen`、`minigameOpen`、`minigameWaiting` | `question` |
| `sampleRanking`、`questionRanking` | `question`、`correct`、`questionRankings` |
| `intermediate`、`afterFinal` | `overallRankings` |
| `beforeFinal`。最後の問題を出題した | `question`、`correct`、`questionRankings` |
| `beforeFinal`。最後の問題をスキップした | なし。画面は `correct` が空であることからスキップと判断し、スキップ後の案内を出す |

`beforeFinal` の出し方は、画面設計 DES-003 第8.9節の「最後の各問ランキング、またはスキップ後の案内」に合わせる。ランキング中の `question` は、正解の番号に対応する選択肢の文言を出すために使う。

本リリースでは、画面が出せる操作を決めるために、次の2項目を補う。MVP では返さない。

| 項目 | 内容 |
| --- | --- |
| `tutorialFinished` | `tutorial_finished` が `1` なら真 |
| `canShowIntermediate` | いま `showIntermediate` を受けられるなら真 |

`unansweredCount` は、`sampleOpen`、`questionOpen`、`minigameOpen` のときだけ、参加者数からその問題の回答数を引いた値とする。それ以外は `0` とする。`overallRankings` は、その時点の `totals` から作る。`afterFinal` のあとに入った人も 0 点で含める。

### 5.1 終了の知らせ方

`end` が成功したら、会場係は残っている参加者へ `view` が `ended` の `participantState` を送り、終了コード `4000` で接続を閉じる。主催者接続も、終了成功を表す終了コード `4000` で閉じる。S-20（司会・投影画面） は `4000` を受けたら「会場を終了しました」と出す。S-22（参加者回答） は `ended` または `4000` を受けたら、つなぎ直しの操作を出さない。それ以外のコードで切れたときは切断として扱う。

## 6. 参加者へ返す内容

`canAnswer` は、表で真と書いた場合だけ真とする。`questionNumber` は、本番の `question`、`accepted`、`answered`、`closed` に載せ、見本と `waitStart`、`ended` には載せない。

| `progress` | 見る回答 | 未回答の参加者 | 回答済みの参加者 |
| --- | --- | --- | --- |
| `beforeStart`、`tutorialIntro` | なし | `waitStart` | `waitStart` |
| `sampleOpen` | `sample` | `sample`。`canAnswer` は真 | 第6.1節 |
| `sampleRanking`、`sampleRankingDone` | `sample` | `closed` | `answered` |
| `beforeQuestion` | なし | `question`。次の問題番号 | `question`。次の問題番号 |
| `questionOpen`、`minigameOpen` | いまの問題 | `question`。`canAnswer` は真 | 第6.1節 |
| `minigameWaiting`、`questionRanking` | いまの問題 | `closed` | `answered` |
| `intermediate`、`beforeFinal`、`afterFinal` | 最後に締め切った本番の問題 | `closed` | `answered` |
| 会場終了後 | なし | `ended` | `ended` |

最後に締め切った本番の問題とは、`cutoff` が `1` のうち番号が最大の問題とする。1問も締め切らずに全問スキップしたときは、全員 `closed` とし、`questionNumber` は載せない。

### 6.1 出題中の回答済み

受付の直後に同じ接続へ返すときは `accepted` とする。つなぎ直しや再入室の接続直後に返すときは `answered` とする。DD-E（WebSocket 電文仕様） 第8章の「つなぎ直しまたは再入室後は回答済みとする」に合わせる。

Hibernation から起きたあとに同じ接続へ返すときは、接続の添付に表示名しか無いため `answered` を返す。画面は、同じ接続で同じ問題の `accepted` をすでに出していれば、「回答を受け付けました」の表示を保つ。

### 6.2 回答を受けないときの順序

上から順に判定し、最初に当たった理由を返す。

| 順 | 条件 | `reason` |
| --- | --- | --- |
| 1 | 第6章の表で見る回答があり、すでに回答済み | 回答済みです |
| 2 | 第6章の表で未回答が `closed` になる進行 | 締切済みです |
| 3 | `sampleOpen`、`questionOpen`、`minigameOpen` のどれでもない | いまは答えられません |
| 4 | `choice` が 1〜4 の整数でない。`choice` か `pressedAt` が無い。`pressedAt` の形式が違う | 1から4のどれかを選んでください |
| 5 | `pressedAt` が出題時刻より前、またはサーバ到着時刻より後。DD-I（得点確定の実装） | 回答を受け付けられませんでした。もう一度押してください |

回答を受けなかったとき、会場係は `reject` のあとに、いまの `participantState` を返す。想定外の例外のときも同じとする。画面は、その `canAnswer` に従ってボタンを戻す。

## 7. 図

```mermaid
stateDiagram-v2
  [*] --> beforeStart
  beforeStart --> tutorialIntro: startTutorial
  tutorialIntro --> sampleOpen: showSample
  sampleOpen --> sampleRanking: cutoff
  sampleRanking --> sampleRankingDone: finishRanking
  sampleRankingDone --> beforeStart: finishTutorial
  beforeStart --> beforeQuestion: start
  beforeQuestion --> questionOpen: showQuestion
  beforeQuestion --> minigameOpen: showQuestion
  beforeQuestion --> beforeQuestion: skip
  beforeQuestion --> beforeFinal: skip last
  beforeQuestion --> intermediate: showIntermediate
  intermediate --> beforeQuestion: finishIntermediate
  questionOpen --> questionRanking: cutoff
  minigameOpen --> minigameWaiting: cutoff
  minigameWaiting --> questionRanking: setMinigameCorrect
  questionRanking --> beforeQuestion: finishRanking
  questionRanking --> beforeFinal: finishRanking last
  beforeFinal --> afterFinal: showFinal
  afterFinal --> [*]: end
```

## 8. MVP と本リリースの差

MVP でも、開始前、出題前、出題中、各問ランキング、最終結果前、最終結果後、終了を持つ。MVP では、チュートリアル、見本、スキップ、中間発表、ミニゲームの遷移を持たない。

## 9. 要件との対応

| 要件 | 本資料での扱い |
| --- | --- |
| 進行状態の実装 | 第3章、第4章。AO-02（進行状態の実装） |
| 0問では開始できない。制限時間なし | 第4章 |
| 本番開始後は編集できない | 第4.3節 |
| 終了ボタンは最終結果のあと | 第4.2節、第5.1節 |
| スキップ、中間発表、ミニゲーム | 第4.2節 |
| チュートリアルの流れ | 第4.2節、第6章 |
| 参加者画面の表示 | 第6章 |

## 10. 未決

本資料の未決は無い。第5章で補った `tutorialFinished` と `canShowIntermediate`、第6.2節で補った `reason` は、前版の承認で確定した。全体の未決は DD-S（未決一覧） に置く。

## 11. 次の作業

1. 版 1.1 は草案である。全体レビュー 1 と全体レビュー 2 の指摘を反映した
2. 再承認は開発者が行う
3. 実装には進まない
