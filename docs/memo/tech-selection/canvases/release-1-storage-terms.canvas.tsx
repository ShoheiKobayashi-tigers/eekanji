import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Stack,
  Table,
  Text,
  useHostTheme,
} from "cursor/canvas";

export default function Release1StorageTerms() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>保存先の用語説明</H1>
        <Text tone="secondary">
          データベース配置を決める前の用語説明。公式の基本設計文書ではない。例は eekanji
          のクイズ当日に合わせている。
        </Text>
      </Stack>

      <Callout tone="info" title="先に覚える区別">
        SQLite は「表でデータをしまう箱」です。D1 と Durable Object は、その箱を Cloudflare
        上でどう置くかの違いです。Workers KV は表ではなく、「名前を付けると中身が返るロッカー」です。NoSQL
        は製品名ではなく、表以外のしまい方の総称です。
      </Callout>

      <H2>たとえ話</H2>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader>SQLite</CardHeader>
          <CardBody>
            <Text>
              Excel のブックに近い。シートが表で、行が1件のデータ。ファイル1つで動く小さなデータベース。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>D1</CardHeader>
          <CardBody>
            <Text>
              Cloudflare が預かる SQLite。アプリ全体で使う、共有の事務机。合言葉から会場を探す名簿向き。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Durable Object</CardHeader>
          <CardBody>
            <Text>
              会場ごとに1人いる係。その係だけが、その会場の回答を順番に受け付ける。手元のメモ帳が SQLite。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Workers KV</CardHeader>
          <CardBody>
            <Text>
              番号札つきロッカー。キーを渡すと値が出る。書いた直後は、別の場所から古い中身が見えることがある。
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <H2>1. SQLite とは</H2>
      <Text>
        SQLite は、データを表で扱うデータベースです。MySQL や PostgreSQL
        と同じく SQL という問い合わせ言語を使います。違いは大きさです。SQLite
        はサーバを別に立てず、1つのファイル、またはそれに近い小さな保存領域で動きます。
      </Text>
      <H3>クイズでの例</H3>
      <Table
        headers={["表の名前", "1行が表すもの", "列の例"]}
        rows={[
          ["questions", "1問", "問題文、選択肢1〜4、正解"],
          ["players", "参加者1人", "表示名、参加時刻"],
          ["answers", "1人の1問への回答", "表示名、選んだ番号、押下時刻"],
        ]}
      />
      <Text>
        「第3問の未回答は何人か」は、参加者の表と回答の表を突き合わせて数えられます。表同士の関係を扱うのが
        SQL の得意分野です。
      </Text>

      <H2>2. D1 とは</H2>
      <Text>
        D1 は、Cloudflare が運用する SQLite です。自分でデータベースサーバを用意しなくてよい、という点が
        MySQL との大きな違いです。アプリの Worker から「この合言葉の会場はどれか」と問い合わせます。
      </Text>
      <H3>クイズでの例</H3>
      <Text>
        参加者は会場 URL を知りません。入口で合言葉「WEDDING2027」を入れます。D1
        の名簿に「WEDDING2027 → 会場 abc123」と書いておけば、アプリはその会場へ案内できます。
      </Text>
      <Text>
        一方、200人が同時に回答する処理を D1 だけに任せると、問い合わせが1本の列に並びます。別会場の操作も同じ列に入ります。名簿向きであり、当日の受付係向きではありません。
      </Text>

      <H2>3. Durable Object とは</H2>
      <Text>
        Durable Object は、データベース製品というより「担当者」です。会場 abc123
        専用の係が1人いて、その会場への参加、回答、締切は、必ずその係を通ります。係は一度に1つの仕事だけをします。だから、同じ表示名の同時登録や、同じ問題への二重回答を防げます。
      </Text>
      <H3>クイズでの例</H3>
      <Text>
        第1問が出た直後、AさんとBさんが同時に「2」を押したとします。会場係は、先に届いた方を1番目、次を2番目としてメモ帳（SQLite）に書きます。司会者が締め切ると、係は未回答者を確定し、司会者画面へ人数を伝えます。
      </Text>
      <Text>
        名前の Durable は「止まっても残る」という意味です。司会者のパソコンが切れても、係のメモ帳に進行位置が残るので、同じ会場を開き直せます。
      </Text>
      <Callout tone="neutral" title="Durable Object と SQLite の関係">
        Durable Object の中に SQLite が入っています。「Durable Object か SQLite
        か」の二択ではありません。係がいて、その係が SQLite の表に書く、という組み合わせです。
      </Callout>

      <H2>4. Workers KV とは</H2>
      <Text>
        KV は Key-Value の略です。キー（名前）を渡すと、値（中身）が返ります。表の結合や「未回答を数える」は、自分で組み立てます。Cloudflare
        の Workers KV は、世界中にコピーを置くので読み出しは速い一方、書いた直後は古い値が見えることがあります。これを結果整合といいます。
      </Text>
      <H3>クイズでの例</H3>
      <Text>
        キーを `会場abc123:第1問:たろう`、値を `choice=2 と押下時刻` と置けます。Aさんの回答を保存した直後に司会者画面が未回答数を読むと、まだ Aさんを未回答のまま数えることがあります。締切の瞬間には、このずれが得点の誤りになります。
      </Text>
      <Text>
        無料枠の書き込みは 1日 1,000 件です。200人が10問答えると、回答だけで 2,000 件になります。
      </Text>

      <H2>5. NoSQL とは</H2>
      <Text>
        SQL は、表と表の関係を問い合わせるやり方です。NoSQL は「SQL
        だけではない」保存の総称です。特定の商品名ではありません。よくある種類は次のとおりです。
      </Text>
      <Table
        headers={["種類", "しまい方", "向いている例", "向かない例"]}
        rows={[
          [
            "キーと値",
            "名前を付けると中身が返る",
            "ログイン状態、一時キャッシュ、設定値",
            "締切直後の未回答数、正解順の確定",
          ],
          [
            "文書",
            "1件を JSON のようなひとまとまりで持つ",
            "記事、プロフィール、形がよく変わるデータ",
            "会場全体の厳密な順位付け",
          ],
          [
            "列指向・大規模分散",
            "大量の書き込みを多くの機械で受ける",
            "ログ、計測、巨大なアクセス履歴",
            "1会場 200人のクイズ。規模が合わない",
          ],
        ]}
      />
      <H3>NoSQL が向いている場面</H3>
      <Text>
        「この人の最新の設定をすぐ返す」「秒間何万件もの閲覧ログを落とさず書く」のように、1件ずつ独立していて、少し遅れても困らない仕事です。形が頻繁に変わるデータにも使われます。
      </Text>
      <H3>このクイズで NoSQL を急がなくてよい理由</H3>
      <Text>
        同時に届くのは、短い回答が最大およそ 200 件です。件数としては大きくありません。難しいのは件数より、「誰が何番目に正解したか」「締切時点で誰が未回答か」を食い違わず決めることです。これは表と、会場ごとの受付係の仕事です。
      </Text>
      <Text>
        Workers KV は NoSQL の一種です。調べものの「同時書き込みには NoSQL」は、巨大サービス向けの話として出てくることが多いです。eekanji
        の当日進行に、そのまま当てはめる必要はありません。
      </Text>

      <H2>4つの関係</H2>
      <Table
        headers={["名前", "何者か", "中身の形", "eekanji での役割候補"]}
        rows={[
          ["SQLite", "小さな表のデータベース", "SQL の表", "データのしまい方そのもの"],
          ["D1", "Cloudflare 上の SQLite", "SQL の表", "合言葉から会場を探す名簿"],
          [
            "Durable Object",
            "会場ごとの担当処理",
            "中に SQLite を持てる",
            "回答、締切、進行位置の確定",
          ],
          ["Workers KV", "Cloudflare 上のキーと値", "NoSQL", "今回の回答の正には使わない"],
        ]}
      />

      <H2>推奨案を、たとえで言い直す</H2>
      <Text>
        受付で合言葉を聞く係が D1 の名簿を見ます。会場に入ったあとの回答は、その会場の係（Durable
        Object）だけが受け、メモ帳（SQLite）に書きます。ロッカー（KV）は使いません。
      </Text>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        この説明のあと、データベース配置の比較資料へ戻って案を選べます。
      </Text>
    </Stack>
  );
}
