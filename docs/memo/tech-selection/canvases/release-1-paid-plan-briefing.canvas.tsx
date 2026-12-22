import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  H1,
  H2,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useHostTheme,
} from "cursor/canvas";

export default function Release1PaidPlanBriefing() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>有料枠の事前説明</H1>
        <Text tone="secondary">
          Workers Paid を中心に、料金、切り替え、事前検知、「その月だけ課金」の可否をまとめる。公式の基本設計文書ではない。照合日
          2026-12-22。
        </Text>
      </Stack>

      <Callout tone="info" title="先に知っておくこと">
        Workers Paid はアカウントあたり月額最低 5 USD の継続課金です。上げるとすぐ有料枠になります。無料へ戻すのは、その請求期間の終わりです。無料枠の上限は日次なので、「その月だけ」は方針としてあり得ますが、自動では切り替わりません。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="$5 / 月" label="Workers Paid の最低料金" />
        <Stat value="即時" label="無料から有料へ上げる" tone="success" />
        <Stat value="期間末" label="有料から無料へ戻す" tone="warning" />
        <Stat value="手動" label="上限接近の検知と切替" />
      </Row>

      <H2>無料枠と有料枠の違い</H2>
      <Table
        headers={["項目", "Workers Free", "Workers Paid"]}
        rows={[
          ["最低料金", "0 USD", "月額最低 5 USD"],
          ["Workers 処理回数", "100,000 回 / 日。超えると失敗", "月 1,000 万回まで含む。以降 100 万回あたり 0.30 USD"],
          ["CPU 時間", "1回 10 ms", "既定 30 秒。最大 5 分"],
          ["Durable Object 処理回数", "100,000 回 / 日", "月 100 万回まで含む。以降 100 万回あたり 0.15 USD"],
          ["D1 書き込み", "100,000 行 / 日", "月 5,000 万行まで含む"],
          ["D1 読み取り", "500 万行 / 日", "月 250 億行まで含む"],
          ["上限超過時", "その日の処理が止まる", "止まらず、超過分が課金される"],
          ["Cloudflare Email の任意宛先", "送れない", "月 3,000 通まで含む"],
        ]}
      />
      <Text tone="secondary">
        出典: Cloudflare Workers / D1 / Durable Objects / Email Service の公式料金。利用者への請求はしない。払うのは開発者側である。
      </Text>

      <H2>この規模での料金感</H2>
      <Text>
        前回の概算では、200人会場 1つあたり Workers 処理は多めに見て 8,000 回前後だった。同じ日に 10
        会場でも 8 万回前後で、有料枠の月 1,000 万回には遠い。宴会用途なら、有料枠に上げても最低料金の 5
        USD に収まる見込みが高い。Durable Object と D1 も、同じ規模なら含む量の内側に収まりやすい。
      </Text>

      <H2>「超えそうならその月だけ課金」はできるか</H2>
      <Table
        headers={["操作", "いつ効くか", "料金"]}
        rows={[
          [
            "無料から有料へ上げる",
            "すぐに有料枠になる。日次上限は外れる",
            "その請求期間の残り日数分が日割りされる、というのが公式のアップグレード説明",
          ],
          [
            "有料から無料へ戻す",
            "すぐには戻らない。請求期間の終わりまで有料のまま",
            "残り期間の返金は無い",
          ],
          [
            "何もしない",
            "有料枠は毎月自動更新される",
            "解約するまで毎月かかる",
          ],
        ]}
        rowTone={["success", "warning", "warning"]}
      />
      <Text>
        方針としてはあり得る。ただし「その月だけ」は、月初や上限接近時に自分で上げ、翌月に戻す操作が要る。戻しても、その請求期間が終わるまでは有料料金が残る。無料枠の上限は日次なので、忙しい日の朝に上げる、という使い方の方が実態に近い。
      </Text>

      <H2>事前検知</H2>
      <Card>
        <CardHeader>できること</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>Cloudflare の画面で、Workers、D1、Durable Object の利用量を見られる。</Text>
            <Text>無料アカウントでは、週次の利用まとめメールが使える。</Text>
            <Text>有料枠では、使いすぎのメール通知や、金額上限で止める設定ができる。</Text>
          </Stack>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>標準では足りないこと</CardHeader>
        <CardBody>
          <Text>
            無料枠の「1日 10 万回に近づいた」を、標準機能だけで確実に知らせる仕組みは弱い。宴会当日に気づく運用だと遅い。方針にするなら、毎日見る、または上限の手前で知らせる監視を別途置く必要がある。
          </Text>
        </CardBody>
      </Card>

      <Callout tone="warning" title="上げるときの注意">
        有料へ上げたあと、CPU 制限を広げるには再デプロイが要る、と公式制限ページにある。支払い方法の登録が要る。有料枠の金額上限を低くしすぎると、今度は有料側で処理が止まりうる。
      </Callout>

      <H2>要件との関係</H2>
      <Text>
        現行要件は「利用者は無料。公開も無料でできる範囲」である。開発者だけが 5 USD
        を払う案は、利用者無料は守れる。公開費用を 0 円に保つ、という読み方とは衝突しうる。採るなら要件の見直しが要る。
      </Text>
      <Text>
        有料枠にすると、Cloudflare Email で任意宛先へ送れる。Resend を使う方針とは別案になる。送信用ドメインは、どちらでも要る。
      </Text>

      <H2>方針の候補</H2>
      <Table
        headers={["案", "内容", "向いている点", "残る点"]}
        rows={[
          [
            "A. 無料のまま",
            "上限手前で新規作成を抑える",
            "公開費用 0 円",
            "複数会場で止まりうる",
          ],
          [
            "B. 超えそうな月だけ有料",
            "検知したら上げ、期間末に戻す",
            "必要な月だけ払う",
            "手動。戻しは期間末。検知漏れがありうる",
          ],
          [
            "C. 公開後は常時有料",
            "最初から Workers Paid",
            "日次停止を避けやすい",
            "毎月最低 5 USD。要件見直し",
          ],
        ]}
        rowTone={["warning", "info", "success"]}
      />

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        参照: developers.cloudflare.com/workers/platform/pricing/ 、 developers.cloudflare.com/billing/understand/how-billing-works/
      </Text>
    </Stack>
  );
}
