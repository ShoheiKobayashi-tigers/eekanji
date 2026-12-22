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
  Link,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useHostTheme,
} from "cursor/canvas";

export default function Release1TechSelection() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Release 1 技術選定の提案（見直し）</H1>
        <Text tone="secondary">
          開発者の指摘（同時到着データ、SQL と NoSQL の併用、画面は React
          必須ではない、バックエンド言語）を反映した確認用。公式の基本設計文書ではない。照合日
          2026-12-22。
        </Text>
      </Stack>

      <Callout tone="info" title="指摘への結論">
        同時に届くのは「大量の種類のデータ」ではなく、同じ会場への短い回答が一度に集まることです。必要なのは
        NoSQL 製品の追加より、会場単位で回答を一件ずつ受け付けることです。前回案の Durable
        Objects がその役割です。保存形式は SQL（SQLite）のままで足ります。画面は React
        必須ではありません。バックエンドは TypeScript を第一候補とします。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="約200件" label="1問あたりの同時回答の目安" />
        <Stat value="1会場1担当" label="回答を直列化する単位" />
        <Stat value="TypeScript" label="バックエンドの第一候補" />
        <Stat value="未決" label="画面の枠組みとメール手段" tone="warning" />
      </Row>

      <H2>同時到着と、SQL / NoSQL</H2>
      <Text>
        調べた内容のうち、「登録情報は置いておき、本番回答だけ別系統で受ける」はデータ設計として妥当です。分ける基準は
        SQL か NoSQL かではなく、更新のしかたが違うかどうかです。
      </Text>
      <Table
        headers={["データ", "更新のしかた", "置き場の第一候補", "理由"]}
        rows={[
          [
            "問題文、選択肢、正解、画像",
            "開始前に書き、開始後は変えない",
            "会場 Durable Object の SQLite。索引だけ D1",
            "関係のある項目が多く、開始後は読み取り中心",
          ],
          [
            "合言葉から会場を探す索引",
            "会場作成時に1回書く",
            "D1（SQLite）",
            "参加者入口と主催者入口を分ける",
          ],
          [
            "本番の回答、押下時刻、受付結果",
            "出題直後に最大約200件が集中する",
            "同じ会場 Durable Object",
            "正解順、一度きり、表示名の重複を会場単位で決める",
          ],
          [
            "進行位置、締切、未回答数",
            "司会操作のたびに変わる",
            "同じ会場 Durable Object",
            "切断後も同じ会場を開き直して続行する",
          ],
        ]}
      />

      <H3>製品ごとの向き不向き</H3>
      <Table
        headers={["候補", "種類", "同時回答への向き", "判定"]}
        rows={[
          [
            "MySQL / PostgreSQL を別サーバで持つ",
            "SQL",
            "同時書き込みは扱える。公開先は Cloudflare 無料枠、という承認と合わない",
            "採らない",
          ],
          [
            "D1 だけ",
            "SQL（SQLite）",
            "書き込みは1本に並ぶ。会場の進行状態と WebSocket は別に持つ必要がある",
            "索引向き。当日の正にはしない",
          ],
          [
            "Durable Objects + SQLite",
            "会場ごとの担当処理 + SQL 保存",
            "1会場の処理が単一スレッド。200件の回答を順番に確定できる",
            "当日データの第一候補",
          ],
          [
            "Workers KV",
            "NoSQL（キーと値）",
            "結果整合。無料枠の書き込みは 1,000 件/日。200人×複数問で超えうる",
            "回答の正にしない",
          ],
          [
            "登録は SQL、回答だけ KV",
            "併用",
            "回答の確定順と締切直後の未回答判定が遅れうる。無料枠の書き込み上限にも当たる",
            "採らない",
          ],
        ]}
        rowTone={["danger", "warning", "success", "danger", "danger"]}
      />

      <Callout tone="warning" title="NoSQL を足す条件">
        回答の正を KV などの結果整合ストアへ出すと、得点の誤りとクイズ続行不可に近づきます。NoSQL
        を併用するなら、会場 Durable Object の中で「進行中の状態」をキーと値で持ち、確定した回答は
        SQLite に残す、という同じ担当処理の中の使い分けまでにします。別製品の NoSQL
        は、Release 1 では足しません。
      </Callout>

      <H2>見直した推奨構成</H2>
      <Table
        headers={["層", "推奨", "前回からの変更"]}
        rows={[
          [
            "画面",
            "TypeScript。枠組みは React / Vue / Svelte / 素の TypeScript から選ぶ",
            "React 必須を外した。言語は TypeScript を勧める",
          ],
          [
            "バックエンド",
            "TypeScript on Cloudflare Workers",
            "今回追加。言語の比較は下表",
          ],
          [
            "公開",
            "Cloudflare Workers + Static Assets",
            "変更なし",
          ],
          [
            "登録データ",
            "会場 Durable Object の SQLite。合言葉索引は D1",
            "「登録は SQL」を明示した",
          ],
          [
            "本番回答",
            "同じ会場 Durable Object が一件ずつ受け、SQLite に確定保存する",
            "NoSQL 製品への切り出しはしない、と明示した",
          ],
          [
            "当日通信",
            "会場 Durable Object への WebSocket。Hibernation を使う",
            "変更なし",
          ],
          [
            "画像",
            "会場 Durable Object の SQLite BLOB",
            "変更なし",
          ],
          [
            "メール",
            "Resend 無料枠が第一候補。未決",
            "変更なし。Cloudflare 無料枠だけでは任意宛先へ送れない",
          ],
          [
            "xlsx",
            "本リリースでブラウザ側生成",
            "変更なし",
          ],
        ]}
      />

      <H2>バックエンドの言語</H2>
      <Text>
        Cloudflare Workers の第一級言語は JavaScript、TypeScript、Python、Rust
        です。学習コストは見ず、要件との親和性で比べます。Python は 2026-09-21 に正式対応となり、Durable
        Objects と WebSocket も使えます。
      </Text>
      <Table
        headers={["言語", "当日進行との親和性", "制約", "判定"]}
        rows={[
          [
            "TypeScript",
            "Workers、Durable Objects、WebSocket、Hibernation の公式例が最も揃う。得点計算の型も固定しやすい",
            "Workers Free の CPU 10 ms は共通",
            "第一候補",
          ],
          [
            "Python",
            "同じ Cloudflare 構成は組める。FastAPI なども載る",
            "実行は WebAssembly 上の Python。起動とメモリが重い。threading は使えない。公式例は TypeScript より少ない",
            "選べるが、親和性は TypeScript が上",
          ],
          [
            "Rust",
            "速度は足りる。この規模の同時回答では差が出にくい",
            "WebSocket と会場状態の実装量が増える。宴会アプリの得点規則を追いづらい",
            "採らない",
          ],
          [
            "JavaScript（型なし）",
            "実行環境は TypeScript と同じ",
            "得点、同着、押下時刻の取り違えを型で止められない",
            "採らない",
          ],
        ]}
        rowTone={["success", "warning", undefined, "danger"]}
      />

      <H2>画面の枠組み</H2>
      <Text>
        参加者画面は第N問と 1234 だけなので、枠組みなしでも作れます。司会者画面は問題提示、未回答数、正解者ランキング、会場投影があり、状態の更新が多いです。学習コストは見ないので、司会者画面の作りやすさで選びます。
      </Text>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader trailing="第一候補">React + TypeScript</CardHeader>
          <CardBody>
            <Text>
              司会者画面の状態更新と、本リリースの見た目調整に向く。開発者が以前挙げた候補でもある。必須ではない。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Vue または Svelte + TypeScript</CardHeader>
          <CardBody>
            <Text>
              同じ Web 要件は満たせる。Cloudflare 上でも配信できる。React を外す場合の代替。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>素の TypeScript + HTML/CSS</CardHeader>
          <CardBody>
            <Text>
              参加者画面には足りる。司会者画面の投影と順位表示まで同じ方式で持つと、更新処理が増える。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>MVP だけ HTML、本リリースで枠組み</CardHeader>
          <CardBody>
            <Text>
              要件上は可能。画面の作り直しが発生する。親和性では、最初から同じ枠組みがよい。
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <H2>無料枠で足りるか（回答の書き込み）</H2>
      <Text tone="secondary">
        出典: Cloudflare Workers / Durable Objects / KV の公式制限。1会場 200 人、問題 10
        問前後を想定。
      </Text>
      <Table
        headers={["置き場", "無料枠の書き込み", "1会場の概算", "判定"]}
        rows={[
          [
            "Durable Objects SQLite",
            "100,000 行 / 日",
            "参加、回答、締切、進行。数千行以内",
            "足りる見込み",
          ],
          [
            "D1",
            "100,000 行 / 日",
            "会場作成時の索引が中心",
            "足りる見込み",
          ],
          [
            "Workers KV",
            "1,000 件 / 日",
            "200人×10問の回答だけで 2,000 件",
            "1会場で超えうる",
          ],
        ]}
        rowTone={["success", "success", "danger"]}
      />

      <H2>メールの選択肢（前回から継続）</H2>
      <Table
        headers={["案", "費用", "任意宛先", "推奨"]}
        rows={[
          ["A. Resend 無料枠", "0円。100通/日、3,000通/月", "送れる", "第一候補"],
          ["B. Workers Paid + Cloudflare Email", "月額最低 5 USD", "送れる", "費用を許容する場合"],
          ["C. Cloudflare Free のまま", "0円", "検証済み宛先だけ", "採用しない"],
          ["D. 要件を変える", "0円", "メールをやめる", "A と B が不可のとき"],
        ]}
        rowTone={["success", "warning", "danger", "warning"]}
      />

      <H2>開発者に確認したい項目</H2>
      <Stack gap={12}>
        <Card>
          <CardHeader trailing="必須">T-01 メール送信</CardHeader>
          <CardBody>
            <Text>A（Resend 無料枠）、B（Workers Paid）、D（要件変更）のどれにするか。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing="必須">T-02 データの置き場</CardHeader>
          <CardBody>
            <Text>
              登録も本番回答も会場 Durable Object に置き、合言葉索引だけ D1
              にする案でよいか。回答だけ別の NoSQL 製品へ出す案は勧めない。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing="必須">T-03 バックエンド言語</CardHeader>
          <CardBody>
            <Text>TypeScript でよいか。Python を選ぶ場合は、その理由を聞きたい。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing="必須">T-04 画面</CardHeader>
          <CardBody>
            <Text>
              React、Vue、Svelte、素の TypeScript のどれにするか。言語は TypeScript を勧める。
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing="確認">T-05 独自ドメイン</CardHeader>
          <CardBody>
            <Text>
              メール送信には送信ドメインが要る。取得済みか。無い場合、取得費用を無料の範囲に含めるか。
            </Text>
          </CardBody>
        </Card>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H3>この提案のあと</H3>
        <Text>
          回答を受けてから、画面、データ、構成、外部IF の基本設計文書を書く。実装には入らない。
        </Text>
        <Text tone="secondary">
          参照:{" "}
          <Link href="https://developers.cloudflare.com/workers/languages/">
            Workers の対応言語
          </Link>
          {" · "}
          <Link href="https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/">
            Durable Objects
          </Link>
          {" · "}
          <Link href="https://developers.cloudflare.com/kv/platform/limits/">
            KV の制限
          </Link>
          {" · "}
          <Link href="https://blog.cloudflare.com/python-workers-ga/">
            Python Workers の正式対応
          </Link>
        </Text>
        <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
          入力: 承認済み要件 REQ-001 と、2026-12-22 の開発者指摘。
        </Text>
      </Stack>
    </Stack>
  );
}
