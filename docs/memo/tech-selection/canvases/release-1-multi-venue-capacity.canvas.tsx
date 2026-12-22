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

export default function Release1MultiVenueCapacity() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>同じ日に複数会場がある場合の上限</H1>
        <Text tone="secondary">
          1日1会場とは限らない、という前提で見直した見立て。公開後は複数主催者が同じ日に使える。数字は基本設計前の概算。
        </Text>
      </Stack>

      <Callout tone="warning" title="見直しの結論">
        1日1会場なら上限は遠い、という見立ては公開後の前提として使えない。Workers
        の1日10万回が先に効く。1会場あたりの処理を多めに見ると、同じ日に十数会場で上限に届きうる。これは対策付き放置ではなく、受容判断をやり直す対象である。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="10万回" label="Workers の1日上限" />
        <Stat value="12会場前後" label="1会場8,000回と見たときの目安" tone="warning" />
        <Stat value="100通" label="Resend 無料枠の1日上限" tone="warning" />
        <Stat value="全会場" label="上限到達時の影響範囲" tone="danger" />
      </Row>

      <H2>1会場あたりの概算（再掲）</H2>
      <Text>
        前提: 参加者 200 人、問題 15 問前後、WebSocket、D1 は合言葉索引、画面は静的配信。再接続を多めに見る。
      </Text>
      <Table
        headers={["対象", "少なめ", "多め", "1日上限"]}
        rows={[
          ["Workers 処理回数", "2,000 回", "8,000 回", "100,000 回"],
          ["Durable Object 処理回数", "1,000 回", "5,000 回", "100,000 回"],
          ["Durable Object 書き込み", "2,000 行", "5,000 行", "100,000 行"],
          ["D1 書き込み", "20 行", "50 行", "100,000 行"],
          ["会場作成メール", "1 通", "やり直し含め数通", "Resend 100 通 / 日"],
        ]}
      />

      <H2>同じ日の会場数と、上限への届きやすさ</H2>
      <Table
        headers={["同じ日の会場数", "Workers 多め見積", "起きやすさ", "影響"]}
        rows={[
          ["1 会場", "8,000 回。上限の 8%", "低い", "その会場"],
          ["5 会場", "40,000 回。上限の 40%", "低い〜中", "その日の全会場"],
          ["10 会場", "80,000 回。上限の 80%", "中", "その日の全会場"],
          ["13 会場", "104,000 回。上限超過", "高い", "以降の処理が失敗。続行不可"],
          ["50 会場", "少なめ見積でも上限付近", "高い", "公開後に利用が伸びたとき"],
        ]}
        rowTone={["success", "success", "warning", "danger", "danger"]}
      />
      <Text tone="secondary">
        会場の人数が 200 人未満なら、1会場あたりの回数は減る。逆に、問い合わせ方式や大量の再接続があると、もっと少ない会場数で上限に届く。
      </Text>

      <H2>製品ごとの、複数会場での効き方</H2>
      <Card>
        <CardHeader>Workers</CardHeader>
        <CardBody>
          <Text>
            複数会場で最初に当たりやすい。上限はアカウント全体の1日回数なので、会場が違っても合算される。1会場が止まると、同じ日の他会場も止まる。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>Durable Object</CardHeader>
        <CardBody>
          <Text>
            処理回数と書き込みは、多め見積でも十数会場までは余裕がある見込み。稼働時間は、複数会場が同時に長時間つながると近づく。休眠を使えば下がる。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>D1</CardHeader>
        <CardBody>
          <Text>
            合言葉索引だけなら、複数会場でも上限到達は起きにくい。回答まで D1 に置くと、会場数に比例して書き込みが増える。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>Resend 無料枠</CardHeader>
        <CardBody>
          <Text>
            会場作成のたびに1通送る。やり直しを含めると、1日 100 通が Workers より先に尽きることがある。メール上限でも会場作成が失敗する。
          </Text>
        </CardBody>
      </Card>

      <H2>受容判断のやり直し</H2>
      <Table
        headers={["項目", "前回の扱い", "複数会場前提での扱い"]}
        rows={[
          [
            "無料枠上限",
            "1日1会場なら起きやすさは低い。対策付きで受容",
            "公開後は会場数が読めない。上限到達は続行不可なので、監視だけでは足りない。受容条件を厳しくする",
          ],
          [
            "影響範囲",
            "その日の全会場",
            "変わらない。自分の宴会中に、他人の会場利用で止まることもありうる",
          ],
          [
            "対策",
            "シミュレーションと当日朝確認",
            "加えて、1日あたりの会場数目安、利用量の常時確認、上限手前での扱いを決める必要がある",
          ],
          [
            "有料枠",
            "無料要件と衝突するため後回し",
            "複数会場で無料枠が足りないなら、要件へ戻す候補になる",
          ],
        ]}
        rowTone={["danger", "danger", "warning", "warning"]}
      />

      <Callout tone="danger" title="受容できない状態">
        公開後に同じ日の会場数が読めないまま、「1会場なら大丈夫」として無料枠を受容することはできない。自分の結婚式当日に、他会場の利用で上限に届く可能性を残すことになる。
      </Callout>

      <H2>次に決めること</H2>
      <Text>1. 無料枠のまま、1日に受け付ける会場数の目安を置くか。</Text>
      <Text>2. 上限の手前で新規会場作成を止めるか。進行中の会場を優先するか。</Text>
      <Text>3. 利用が増えたら Workers 有料枠へ上げるか。上げるなら「公開も無料」との関係を要件で見直すか。</Text>
      <Text>4. Resend の1日 100 通を、会場作成の上限として扱うか。</Text>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        入力: 開発者の言葉「1日1会場とは限らない。」と、前回の1会場概算。
      </Text>
    </Stack>
  );
}
