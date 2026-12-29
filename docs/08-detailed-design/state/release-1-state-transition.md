# Release 1 状態遷移

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-015 |
| 版 | 0.1 |
| 状態 | 草案 |
| 作成日 | 2026-12-30 |
| 更新日 | 2026-12-30 |
| 親文書 | `docs/08-detailed-design/release-1-detailed-design.md` |
| Issue | [#49 状態遷移](https://github.com/ShoheiKobayashi-tigers/eekanji/issues/49) |
| 対象 | Release 1 クイズアプリ。MVP を含む |

本資料は、詳細設計の成果物 DD-G（状態遷移） および C-01（設計書）、C-02（図） である。進行状態の実装を固定する。構成設計 AO-02（進行状態の実装） を受け取る。画面の意味は DD-C（画面処理詳細）、進行値は DD-D（HTTP API 仕様）、電文は DD-E（WebSocket 電文仕様）、保存は DD-F（物理データ設計） を正とする。実装は、詳細設計の承認後に行う。

## 1. 目的

実装者が、いまの進行でどの操作を受け、次にどの進行へ進むかを判断できるようにする。

詳細設計で変えないもの:

- 終了ボタンは、最終結果を出したあとだけ出す
- 会場終了は、終了ボタンを押したときとする
- 出題中は、締め切る前に次の問題を出せない
- スキップは出題前のみ。スキップした問題は出題せず、得点を付けない
- チュートリアルは0問でも出せる。開始は、問題が1問以上あり、チュートリアルを終えたあと

## 2. 入力

- 詳細設計書 DES-009 版 1.0。承認済み
- 画面処理詳細 DES-011 版 1.0。承認済み
- HTTP API 仕様 DES-012 版 1.0。承認済み
- WebSocket 電文仕様 DES-013 版 1.0。承認済み
- 物理データ設計 DES-014 版 1.0。承認済み
- 画面設計 DES-003 版 2.1。承認済み
- 構成設計 DES-006 版 1.1。承認済み
- 要件定義 REQ-001 版 3.1。承認済み

## 3. 進行値

`progress` の値は、DD-D（HTTP API 仕様） の H-17（進行の最初の読み出し） と同じとする。保存は DD-F（物理データ設計） の `progress` 表とする。作成直後は `beforeStart` とする。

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

会場終了後は、進行用の接続を受けない。`progress` は `afterFinal` のまま残してよい。終了したことは `ended_at` で見る。

## 4. 操作と遷移

主催者操作の `type` は、DD-E（WebSocket 電文仕様） と同じとする。条件を満たさない操作は受けず、`reject` を返す。

| いまの `progress` | 受ける操作 | 次の `progress` | 保存の更新 |
| --- | --- | --- | --- |
| `beforeStart` | `startTutorial`。本リリース。チュートリアルあり | `tutorialIntro` | なし |
| `beforeStart` | `start`。問題が1問以上。チュートリアルありなら `tutorial_finished` が `1` | `beforeQuestion` | D1 の `status` を `inProgress`。`started_at` を入れる。`question_number` を `1` |
| `tutorialIntro` | `showSample` | `sampleOpen` | なし |
| `sampleOpen` | `cutoff` | `sampleRanking` | 見本を締め切る。見本の得点を確定する。本番の合計には入れない |
| `sampleRanking` | `finishRanking` | `sampleRankingDone` | なし |
| `sampleRankingDone` | `finishTutorial` | `beforeStart` | `tutorial_finished` を `1` |
| `beforeQuestion` | `showQuestion` | 次の問題がミニゲームなら `minigameOpen`。それ以外は `questionOpen` | `question_number` をいま出す問題にする |
| `beforeQuestion` | `skip`。本リリース。最後でない | `beforeQuestion` | その問題の `skipped` を `1`。`question_number` を次へ |
| `beforeQuestion` | `skip`。本リリース。最後 | `beforeFinal` | その問題の `skipped` を `1` |
| `beforeQuestion` | `showIntermediate`。本リリース。1問以上締め切ったあと | `intermediate` | 見本を除く合計を更新する |
| `intermediate` | `finishIntermediate` | `beforeQuestion` | なし |
| `questionOpen` | `cutoff` | `questionRanking` | その問題の `cutoff` を `1`。得点を確定する |
| `minigameOpen` | `cutoff` | `minigameWaiting` | その問題の `cutoff` を `1`。得点はまだ確定しない |
| `minigameWaiting` | `setMinigameCorrect` | `questionRanking` | `correct` を入れる。得点を確定する |
| `questionRanking` | `finishRanking`。最後でない | `beforeQuestion` | `question_number` を次へ |
| `questionRanking` | `finishRanking`。最後 | `beforeFinal` | なし |
| `beforeFinal` | `showFinal` | `afterFinal` | 見本を除く合計を更新する。`final_shown` を `1` |
| `afterFinal` | `end` | 進行用には使わない | D1 の `status` を `endedWithinWeek`。`ended_at` と `delete_at` を入れる。会場の `ended_at` も入れる |

出題中、見本出題中、ミニゲーム出題中は、`showQuestion` も `skip` も受けない。ミニゲーム正解待ちでは、正解を入れるまで進行しない。最後の問題とは、スキップしていない残りの最後ではなく、登録した最後の問題番号とする。最後をスキップしたときは `beforeFinal` へ進む。

開始と終了は、D1 と会場係が揃うまで完了にしない。取り消しは DD-O（障害時の実装） とする。

## 5. 参加者の見え方

参加者の `view` と `canAnswer` は、DD-E（WebSocket 電文仕様） と同じとする。進行が変わったら、接続中の参加者へ `participantState` を返す。

| `progress` | 未回答の参加者 | 回答済みの参加者 |
| --- | --- | --- |
| `beforeStart`、`tutorialIntro`、`sampleRankingDone` | `waitStart` | `waitStart` |
| `sampleOpen` | `sample`。`canAnswer` は真 | `accepted` または `answered` |
| `beforeQuestion` | `question`。`canAnswer` は偽 | `question`。`canAnswer` は偽 |
| `questionOpen`、`minigameOpen` | `question`。`canAnswer` は真 | `accepted` |
| 締切後のランキング、中間発表、正解待ち、最終結果前後 | 回答済みなら `answered`。未回答なら `closed` | `answered` |
| 会場終了後 | `ended` | `ended` |

見本締切後、チュートリアル終了前は、第N問を出さない。

## 6. 図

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

MVP では、チュートリアル、見本、スキップ、中間発表、ミニゲームの遷移を持たない。

## 7. MVP と本リリースの差

MVP でも、開始前、出題前、出題中、各問ランキング、最終結果前、最終結果後、終了を持つ。MVP では `start` のあと `beforeQuestion` へ進む。

## 8. 要件との対応

| 要件 | 本資料での扱い |
| --- | --- |
| 進行状態の実装 | 第3章、第4章。AO-02（進行状態の実装） |
| 終了ボタンは最終結果のあと | 第4章 |
| スキップは出題前のみ | 第4章 |
| チュートリアルの流れ | 第4章、第5章 |

## 9. 未決

本資料の未決は無い。全体の未決は DD-S（未決一覧） に置く。

## 10. 次の作業

1. 本資料は草案のまま、セルフレビューを続ける
2. 同じまとめ作成の対象は DD-H（認証とログイン状態） 以降とする
3. 実装には進まない
