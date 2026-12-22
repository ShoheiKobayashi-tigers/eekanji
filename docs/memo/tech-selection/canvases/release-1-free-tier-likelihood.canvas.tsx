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

export default function Release1FreeTierLikelihood() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Workers / D1 / Durable Object の上限到達の起きやすさ</H1>
        <Text tone="secondary">
          無料枠の日次上限に届く見込み。公式の基本設計文書ではない。制限の出典は Cloudflare
          公式（2026-12-22 照合）。通信量は設計前の概算。
        </Text>
      </Stack>

      <Callout tone="success" title="結論">
        結婚式の二次会のように、1日1会場・約200人なら、3つの上限に届く起きやすさは低いです。届きやすいのは、同じ日に会場が多いとき、回答を短い間隔の問い合わせで取りにいく作りにしたとき、開発中に同じ試験を何度も回したときです。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="低い" label="1日1会場・200人" tone="success" />
        <Stat value="中" label="同じ日に会場が重なる" tone="warning" />
        <Stat value="高い" label="1秒ごとの問い合わせ方式" tone="danger" />
        <Stat value="UTC 0時" label="上限は毎日戻る" />
      </Row>

      <H2>無料枠の上限</H2>
      <Table
        headers={["対象", "無料枠", "超えたとき"]}
        rows={[
          ["Workers の処理回数", "100,000 回 / 日", "その日の処理が失敗する"],
          ["Workers の静的ファイル配信", "回数上限の対象外", "画面ファイルの取得では当たりにくい"],
          ["Durable Object の処理回数", "100,000 回 / 日。受信メッセージは 20 通で 1 回扱い", "その日の会場処理が失敗する"],
          ["Durable Object の稼働時間", "13,000 GB-s / 日", "接続を起こしたままにすると減る"],
          ["Durable Object の書き込み", "100,000 行 / 日", "回答の保存が失敗する"],
          ["D1 の書き込み", "100,000 行 / 日", "名簿の書き込みが失敗する"],
          ["D1 の読み取り", "5,000,000 行 / 日", "名簿の読み取りが失敗する"],
        ]}
      />

      <H2>1会場あたりの概算</H2>
      <Text>
        前提: 参加者 200 人、司会 1、問題 15 問、回答は WebSocket、D1 は合言葉の索引だけ、画面ファイルは静的配信。再接続を多めに見込む。
      </Text>
      <Table
        headers={["対象", "1会場の概算", "上限に対する割合", "1日1会場での起きやすさ"]}
        rows={[
          ["Workers 処理回数", "2,000〜8,000 回", "上限の 2〜8%", "低い"],
          ["Durable Object 処理回数", "1,000〜5,000 回", "上限の 1〜5%", "低い"],
          ["Durable Object 書き込み", "参加者・回答・進行で数千行", "上限の数%", "低い"],
          ["D1 書き込み", "会場作成と索引で数十行", "ほぼ使わない", "低い"],
          ["D1 読み取り", "参加時の合言葉検索が中心", "ほぼ使わない", "低い"],
        ]}
        rowTone={["success", "success", "success", "success", "success"]}
      />

      <H2>起きやすさが上がる条件</H2>
      <Table
        headers={["条件", "何が起きるか", "起きやすさ"]}
        rows={[
          [
            "同じ日に 200人会場が 10 以上",
            "Workers と Durable Object の回数が積み上がる",
            "中。公開後に利用が増えたとき",
          ],
          [
            "参加者が 1秒ごとにサーバへ問い合わせる",
            "200人 × 2時間で Workers 上限を超えうる",
            "高い。作り方次第で起きる",
          ],
          [
            "WebSocket を休眠させない",
            "稼働時間が減る。1会場なら足りる見込み。複数会場の長時間接続で近づく",
            "中。Hibernation を使えば下がる",
          ],
          [
            "開発中に 200人試験を同じ日に何度も回す",
            "本番1回分が何回も加算される",
            "中。試験日は上限を意識する",
          ],
          [
            "D1 に当日の回答まで全部書く",
            "D1 の書き込みと、1回の処理あたり問い合わせ 50 回制限に近づく",
            "中。索引だけなら低い",
          ],
        ]}
        rowTone={["warning", "danger", "warning", "warning", "warning"]}
      />

      <H2>製品ごとの見立て</H2>
      <Card>
        <CardHeader>Workers</CardHeader>
        <CardBody>
          <Text>
            いちばん先に当たりやすいのは Workers の 1日 10万回です。ただし画面ファイルの配信は数えません。回答を都度取りにいく作りにすると急に近づきます。WebSocket
            なら、1会場では遠いです。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>Durable Object</CardHeader>
        <CardBody>
          <Text>
            1会場の回答と進行では、回数も書き込みも上限から遠いです。注意点は稼働時間です。接続を起こしたままにすると減ります。休眠を使えば、宴会1回では当たりにくいです。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>D1</CardHeader>
        <CardBody>
          <Text>
            合言葉の索引だけなら、上限到達は起きにくいです。D1 が危なくなるのは、回答や画像まで D1
            に置いたときです。
          </Text>
        </CardBody>
      </Card>

      <Callout tone="info" title="数字の読み方">
        上の回数は、基本設計前の概算です。実装後の 200
        人シミュレーションで実測します。上限は毎日 UTC 0時（日本時間 9時）に戻ります。宴会が日本の夜なら、その日の残り枠を使います。
      </Callout>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        入力: 承認済み要件の 200 人担保、Cloudflare Workers / Durable Objects / D1 の無料枠。
      </Text>
    </Stack>
  );
}
