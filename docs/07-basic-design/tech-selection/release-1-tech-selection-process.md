# Release 1 技術選定の過程

| 項目 | 内容 |
| --- | --- |
| 文書ID | DES-002 |
| 版 | 1.0 |
| 状態 | 承認 |
| 作成日 | 2026-12-22 |
| 更新日 | 2026-12-22 |
| 親文書 | `docs/07-basic-design/tech-selection/release-1-tech-selection.md` |
| 対象 | Release 1 の技術選定 |

本資料は、基本設計の技術選定で、開発者がこの技術に至るまでに何を疑い、何を比べ、どこで方針を変えたかを残す。決定事項は技術選定書 DES-001 を正とする。2026-12-22、開発者が承認した。

選定の基準は、要件実現との親和性を最優先し、学習コストは考慮しない、である。宴会当日に起きてほしくないことは、クイズ続行不可と得点の誤りである。

当時チャット横で確認した比較資料は、本線とは別の `docs/memo/tech-selection/canvases/` に置く。

## 1. 公式文書の前に提案を出した

開発者は、基本設計の技術選定に進むとき、先に提案資料を求めた。原文は `docs/04-ai-log/2026-12-22/028-basic-design-tech-proposal.md`。

当時の前提は次のとおりだった。

- 公開先は Cloudflare
- 利用者は無料
- 画面は要件定義で React と TypeScript に言及があった
- メールは会場 URL を自動送信する要件だった

提案は canvas `docs/memo/tech-selection/canvases/release-1-tech-selection.canvas.tsx` に置いた。この時点では、公式の基本設計文書は書いていない。

## 2. 同時到着と NoSQL、画面、言語を問い直した

開発者は、一度に大量のデータが届くなら SQL だけでなく NoSQL も併用した方がよいのではないか、と自分で調べた結果を出した。登録情報は置き、本番の回答だけ NoSQL へ送る案にも触れた。画面は React でなくてもよい、バックエンド言語も決めたい、とも述べた。原文は `docs/04-ai-log/2026-12-22/029-tech-proposal-nosql-and-language.md`。

ここで分けた論点は次のとおり。

- 同時到着への対処と、製品が SQL か NoSQL かは別である
- 回答の正をどこに置くかが先である
- バックエンド言語は TypeScript を第一候補にした

## 3. 画面とメールを先に固定し、置き方の比較を求めた

開発者は「フロントはReactでよい。」と述べた。データベースの置き方を先に決めたいので、候補ごとの違いと利害の比較を求めた。送信用アドレスは持っておらず、Resend 無料枠を使う、とも述べた。原文は `docs/04-ai-log/2026-12-22/030-database-placement-comparison.md`。

比較 canvas は `docs/memo/tech-selection/canvases/release-1-database-placement.canvas.tsx`。第一候補は、合言葉索引を D1、会場の正を Durable Object とする案C だった。この時点では採否は未決のまま残した。

## 4. 用語から学び直した

候補の多くが初耳で、NoSQL も調べて出てきただけで使ったことがない、と開発者は述べた。D1、Durable Object、SQLite、Workers KV、NoSQL が何かを、初心者向けに具体例で説明してほしい、という依頼だった。原文は `docs/04-ai-log/2026-12-22/031-storage-terms-for-beginners.md`。

説明 canvas は `docs/memo/tech-selection/canvases/release-1-storage-terms.canvas.tsx`。採否の決定ではなく、比較へ戻るための理解の段階だった。

## 5. 後続リリースでも同じセットで足りるかを見た

開発者は、出欠確認や受付で主催者アカウントを持ち、回答者情報もテーブルとして広げる可能性、Release 3 以降の拡張でもこのセットで大丈夫かを確認した。原文は `docs/04-ai-log/2026-12-22/032-storage-future-expansion.md`。

そのあと、今のセットで起こりうる今後のリスク、推奨セットのリスクの起きやすさと影響、受容できるかの見極めを求めた。関連 canvas は次のとおり。

- `docs/memo/tech-selection/canvases/release-1-storage-risks.canvas.tsx`
- `docs/memo/tech-selection/canvases/release-1-neon-affinity.canvas.tsx`
- `docs/memo/tech-selection/canvases/release-1-free-tier-likelihood.canvas.tsx`
- `docs/memo/tech-selection/canvases/release-1-recommended-set-risk-acceptance.canvas.tsx`

Neon は、開発者が別アプリで無料枠を使っていた。親和性と、知らない間の完全停止を避ける観点で見た。当日の正には採らなかった。別アプリとも共有しない。

## 6. 1日1会場ではない、と前提を直した

無料枠の見立てが1日1会場に寄っていたため、開発者は「1日1会場とは限らない。」と訂正した。原文は `docs/04-ai-log/2026-12-22/037-multi-venue-not-assumed.md`。

複数会場の容量 canvas は `docs/memo/tech-selection/canvases/release-1-multi-venue-capacity.canvas.tsx`。同じ日に複数会場がありうる前提で、上限の起きやすさを見直した。

## 7. 主催者アカウントを Release 1 へ前倒しした

要件定義の版 1.0 では、Release 1 に主催者アカウントを持たないとしていた。開発者は、アカウントをこちらで作って担保した方が総合的にリスクが下がるか、局所的かを確認した。原文は `docs/04-ai-log/2026-12-22/038-host-account-risk-scope.md`。canvas は `docs/memo/tech-selection/canvases/release-1-host-account-risk.canvas.tsx`。

続けて、有料枠を事前に知りたい、上限接近を検知できればその月だけ課金する方針もありうる、と述べた。原文は `docs/04-ai-log/2026-12-22/039-paid-plan-briefing.md`。canvas は `docs/memo/tech-selection/canvases/release-1-paid-plan-briefing.canvas.tsx`。

さらに、アカウント作成、イベント作成、予定日、おおよその予定参加人数から事前アラートを出せるかを考えた。原文は `docs/04-ai-log/2026-12-22/040-prealert-from-booking.md`。canvas は `docs/memo/tech-selection/canvases/release-1-prealert-from-booking.canvas.tsx`。

そのうえで、主催者アカウント作成を Release 1 に入れる、と決めた。イベント管理画面で URL を常時見られれば、会場 URL の毎回送信は不要になる。アカウント作成時のメールは残る。1日 100 人の新規は考えにくいが、起きたら 2〜3 日以内に送ると画面に残す、という運用案も出た。原文は `docs/04-ai-log/2026-12-22/041-host-account-and-mail.md`。canvas は `docs/memo/tech-selection/canvases/release-1-host-account-and-mail.canvas.tsx`。

## 8. 運用を開発者の限定的な有料化に絞った

送信用ドメインは、開発者のタスクとして別で確保することにした。Issue #28。原文は `docs/04-ai-log/2026-12-22/042-current-ops-risk.md`。canvas は `docs/memo/tech-selection/canvases/release-1-current-ops-risk.canvas.tsx`。

その後、開発者は次を決めた。

- 有料化は開発者の限定的な有料化に留める
- アラート見落としを避けるため、開発者へメールを自動送信する
- そのために Resend は利用者向けを 95 通で止める
- 出先でも有料化できる事前準備をする。Issue #29
- 得点のずれ、問い合わせ方式、重い回答処理、名簿と会場係の片方だけ更新について、回避・低減・受容を分ける
- 画像の保管場所は別の場所も視野に入れる

原文は `docs/04-ai-log/2026-12-22/043-four-risks-and-ops.md`。canvas は `docs/memo/tech-selection/canvases/release-1-four-risks-and-ops.canvas.tsx`。

提案したリスク対応は採用された。画像は出題者の投影画面にのみ出し、回答者の端末には出さない。原文は `docs/04-ai-log/2026-12-22/044-adopt-four-risk-responses.md`。

画像の置き場は R2 にした。会場係は画像の場所だけを持つ。原文は `docs/04-ai-log/2026-12-22/045-r2-for-images.md`。

## 9. まだ足りないものを確認し、第一候補を採った

開発者は「ここまでくくれた技術スタックの決定としては十分ですか？」と確認した。原文は `docs/04-ai-log/2026-12-22/046-stack-sufficiency.md`。canvas は `docs/memo/tech-selection/canvases/release-1-stack-sufficiency.canvas.tsx`。

残っていたのは、データベース配置とバックエンド言語だった。開発者は「1.2ともに第1候補を採用。」と述べた。案C と TypeScript である。あわせて、MVP に含めるかが未決な要素を出すよう求めた。原文は `docs/04-ai-log/2026-12-22/047-adopt-stack-and-mvp-undecided.md`。canvas は `docs/memo/tech-selection/canvases/release-1-mvp-undecided.canvas.tsx`。

MVP 振り分けの回答では、MVP に含めないものも必ず Release 1 本リリースには含める、とした。原文は `docs/04-ai-log/2026-12-22/048-mvp-split-answers.md`。

## 10. 公式文書へ一度書き、備忘録へ置き、公式文書へ戻した

開発者は、技術選定の資料を GitHub に残し、変わった要件と計画を版 2.0 にするよう求めた。その時点では技術選定書を草案として置いた。原文は `docs/04-ai-log/2026-12-22/049-tech-docs-and-baseline-update.md`。

その後、版 2.0 は承認された。いったん、技術選定資料は本線の工程成果物ではなく、試行錯誤の説明と備忘録として残すことになった。canvas も `docs/` 配下の本線とは別ディレクトリへ置いた。原文は `docs/04-ai-log/2026-12-22/051-v2-approval-and-tech-memo.md`。

続けて、技術選定は基本設計の工程であり、公式文書として決定事項と過程が見えていた方がよい、と開発者が述べた。本資料と技術選定書を、基本設計の公式文書として置き直した。原文は `docs/04-ai-log/2026-12-22/052-tech-selection-as-basic-design.md`。canvas は、前回の依頼どおり本線とは別ディレクトリに残す。

## 11. 出典

- 決定事項: `docs/07-basic-design/tech-selection/release-1-tech-selection.md`
- AI ログ: `docs/04-ai-log/2026-12-22/028-basic-design-tech-proposal.md` から `docs/04-ai-log/2026-12-22/052-tech-selection-as-basic-design.md` までの技術選定関連
- canvas: `docs/memo/tech-selection/canvases/`
- 決定ログ: D-114 以降
