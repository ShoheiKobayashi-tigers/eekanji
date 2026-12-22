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

export default function Release1NeonAffinity() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Neon 無料枠の親和性と、気づかない停止</H1>
        <Text tone="secondary">
          別アプリで Neon 無料枠を使っている前提。公開先は Cloudflare。照合日 2026-12-22。公式の基本設計文書ではない。
        </Text>
      </Stack>

      <Callout tone="warning" title="結論">
        Neon 自体の親和性が悪いわけではない。名簿や主催者アカウントには向く。当日の同時回答の正にすると、会場係の役割が抜けて親和性が落ちる。無料枠である限り、Cloudflare
        も Neon も、上限到達で止まりうる。Neon 無料枠の計算時間切れは、翌月まで戻らない。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="名簿向き" label="Neon を D1 の代わりに使う場合" tone="success" />
        <Stat value="当日は不足" label="Neon だけでクイズ進行する場合" tone="warning" />
        <Stat value="翌月まで" label="Neon 無料枠の計算時間切れ" tone="danger" />
        <Stat value="別プロジェクト" label="既存アプリと分ける" />
      </Row>

      <H2>Neon とは</H2>
      <Text>
        Neon は、インターネット上で借りる PostgreSQL です。SQLite より大きく、主催者アカウントや出欠表のような、長く残す表に向きます。Cloudflare
        の外にあるので、Workers からは Hyperdrive という接続口を通して使います。
      </Text>

      <H2>親和性</H2>
      <Table
        headers={["使い方", "親和性", "理由"]}
        rows={[
          [
            "Neon を、長く残す名簿として使う",
            "悪くない",
            "主催者、宴会、出欠、回答者の追加項目は PostgreSQL の表で持てる。開発者が既に触っている",
          ],
          [
            "Neon だけで当日の回答も受ける",
            "落ちる",
            "同時回答の確定、未回答数、会場との常時接続は、会場係（Durable Object）の仕事。Neon は表の保管庫",
          ],
          [
            "既存アプリと同じ Neon プロジェクトに相乗りする",
            "悪い",
            "片方の利用で計算時間や保存容量を使い切ると、もう片方も止まる",
          ],
          [
            "eekanji 専用の Neon プロジェクトを作る",
            "許容できる",
            "計算時間はプロジェクトごと。既存アプリと停止を分けられる",
          ],
        ]}
        rowTone={["success", "warning", "danger", "info"]}
      />

      <H2>置き方の候補</H2>
      <Table
        headers={["案", "名簿", "当日進行", "停止リスク", "判定"]}
        rows={[
          [
            "今の推奨",
            "D1",
            "Durable Object",
            "Cloudflare 無料枠の日次上限",
            "公開先と一体。監視が要る",
          ],
          [
            "Neon を名簿にする",
            "Neon 専用プロジェクト",
            "Durable Object",
            "Cloudflare の日次上限に加え、Neon の月次停止",
            "使える。停止点が増える",
          ],
          [
            "全部 Neon",
            "Neon",
            "Neon",
            "同時回答の正しさと、無料枠停止の両方",
            "採らない",
          ],
        ]}
        rowTone={["success", "warning", "danger"]}
      />

      <H2>気づかないうちに止まる条件</H2>
      <Text tone="secondary">
        出典: Neon Free plan の公式制限（2026-12 更新）、Cloudflare Workers / D1 / Durable Objects の無料枠。
      </Text>
      <Table
        headers={["場所", "止まるきっかけ", "止まったあと", "データ"]}
        rows={[
          [
            "Cloudflare 無料枠",
            "その日のリクエストや書き込み上限",
            "その日の処理が失敗する。翌日 UTC 0時に戻る",
            "残る",
          ],
          [
            "Neon 無料枠の計算時間",
            "1プロジェクトあたり月 100 CU-hours を使い切る",
            "計算が止まり、翌月か有料化まで戻らない",
            "残る。接続はできない",
          ],
          [
            "Neon 無料枠の転送量",
            "月 5 GB を使い切る",
            "計算が止まる",
            "残る",
          ],
          [
            "Neon 無料枠の保存容量",
            "1プロジェクト 1 GB",
            "書き込みだけ失敗する。読み出しはできる",
            "残る",
          ],
          [
            "Neon の休眠",
            "無料枠は 5分操作が無いと眠る。切れない",
            "完全停止ではない。次の操作で数百ミリ秒で起きる",
            "残る",
          ],
        ]}
        rowTone={["warning", "danger", "danger", "warning", "info"]}
      />

      <Card>
        <CardHeader>休眠と、完全停止は別物</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              5分で眠るのは、電気を消して待つ状態です。次に主催者が画面を開くと起きます。宴会中は操作が続くので、通常は眠りません。
            </Text>
            <Text>
              計算時間を使い切った状態は、ブレーカーが落ちた状態です。無料枠では、翌月まで自分では戻せません。監視が無いと、宴会当日に初めて気づきます。
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Callout tone="danger" title="やってはいけない起こし方">
        眠らせないために、5分おきに Neon へ問い合わせると、計算時間が減り続けます。無料枠の 100
        CU-hours は、最小構成でも月の大半を起こしっぱなしにすると足りなくなります。起こし続ける監視は、停止を早めることがあります。
      </Callout>

      <H2>完全停止を避けるためにできること</H2>
      <Table
        headers={["策", "効果", "無料の範囲か"]}
        rows={[
          [
            "既存アプリと Neon プロジェクトを分ける",
            "別アプリの利用で eekanji が止まるのを防ぐ",
            "無料枠のプロジェクト数の範囲",
          ],
          [
            "利用量を毎日見る。上限の手前で知らせる",
            "気づかない停止を減らす。停止そのものは防げない",
            "できる",
          ],
          [
            "宴会の前日と当日朝に、会場作成と回答の通し確認をする",
            "止まっていれば事前に分かる",
            "できる",
          ],
          [
            "無料枠のままにする",
            "費用は 0 円。上限到達時は止まる",
            "要件どおり",
          ],
          [
            "有料枠へ上げる",
            "上限到達での即停止を避けやすい",
            "「公開も無料」と衝突する。要件の見直しが要る",
          ],
        ]}
      />

      <H2>推奨</H2>
      <Text>
        当日進行は Durable Object のままにする。名簿を Neon にするかは選べる。Neon
        を使うなら、既存アプリとは別プロジェクトにする。完全停止を確実に避ける手段は、無料枠の監視と、必要なら有料枠への切り替えである。
      </Text>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        参照: neon.com/docs/introduction/plans 、 neon.com/faqs/free-plan-limits-and-quotas
      </Text>
    </Stack>
  );
}
