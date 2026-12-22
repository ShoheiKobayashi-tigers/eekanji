import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  CollapsibleSection,
  Divider,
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

export default function Release1DatabasePlacement() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Release 1 データベース配置の比較</H1>
        <Text tone="secondary">
          技術選定のうち、データの置き方だけを先に決めるための比較資料。公式の基本設計文書ではない。入力は承認済み要件
          REQ-001。照合日 2026-12-22。
        </Text>
      </Stack>

      <Callout tone="info" title="この資料で決めること">
        会場、問題、回答、進行位置を、どの保存先に置くか。画面は React
        でよい、と決まっている。メールは Resend 無料枠を使う、と決まっている。送信用ドメインは未所持である。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="200人" label="1会場の性能担保" />
        <Stat value="一度きり" label="回答。正解順は押下時刻" />
        <Stat value="1週間" label="会場終了後の保存" />
        <Stat value="案C" label="比較後の第一候補" tone="success" />
      </Row>

      <H2>置き場所を決める要件</H2>
      <Table
        headers={["要件", "置き場所に求めること"]}
        rows={[
          ["表示名は会場内で重複不可", "同時参加でも、同じ名前を二人に付けない"],
          ["回答は一度きり", "同じ問題への二重受付を防ぐ"],
          ["速さはボタン押下時刻。正解順でボーナス", "同時到着でも、確定した順と時刻が残る"],
          ["締切後の未回答は 0 点", "締切時点の未回答が、直後に読める"],
          ["再入室後も回答と得点が残る", "切断しても、確定済みデータが消えない"],
          ["主催者切断後も同じ会場で続行", "進行位置がサーバに残る"],
          ["開始後は問題を編集できない", "登録データと本番データを分けて扱える"],
          ["参加者は合言葉で入る。主催者 URL は渡さない", "合言葉から会場を探す索引が要る"],
          ["画像クイズ", "画像を会場データとして保持できる"],
          ["201人目も参加できる", "人数上限で拒否しない"],
        ]}
      />

      <H2>候補の一覧</H2>
      <Table
        headers={["案", "置き方", "種類", "判定"]}
        rows={[
          ["A", "D1 だけに全部置く", "SQL", "索引向き。当日の正には不足"],
          ["B", "会場 Durable Object だけに全部置く", "会場担当 + SQL", "当日は強い。合言葉検索が弱い"],
          ["C", "合言葉索引は D1。会場の中身は Durable Object", "SQL の併用", "第一候補"],
          ["D", "Workers KV だけに全部置く", "NoSQL", "採らない"],
          ["E", "登録は D1。本番回答だけ KV", "SQL と NoSQL の併用", "採らない"],
          ["F", "登録は D1。本番は Durable Object", "SQL の役割分担", "次点。開始後の一体性が落ちる"],
          ["G", "外部の MySQL または PostgreSQL", "SQL", "採らない"],
        ]}
        rowTone={[
          "warning",
          "warning",
          "success",
          "danger",
          "danger",
          "info",
          "danger",
        ]}
      />

      <H2>横断比較</H2>
      <Text tone="secondary">
        出典: Cloudflare D1 / Durable Objects / KV / Hyperdrive の公式制限（2026-12-22）。
      </Text>
      <Table
        headers={[
          "観点",
          "A D1のみ",
          "B DOのみ",
          "C D1+DO",
          "D KVのみ",
          "E D1+KV",
          "F D1登録+DO本番",
          "G MySQL/PG",
        ]}
        rows={[
          [
            "同時回答の直列化",
            "DB 全体が1本待ち",
            "会場ごとに1本",
            "会場ごとに1本",
            "キー単位。会場全体は揃わない",
            "回答キーは分かれるが会場状態とずれる",
            "会場ごとに1本",
            "ロックで可能",
          ],
          [
            "締切直後の未回答",
            "読める",
            "読める",
            "読める",
            "結果整合で遅れる",
            "結果整合で遅れる",
            "読める",
            "読める",
          ],
          [
            "合言葉で会場検索",
            "得意",
            "全会場を横断しにくい",
            "得意",
            "キー設計次第",
            "得意",
            "得意",
            "得意",
          ],
          [
            "無料枠の書き込み",
            "10万行/日",
            "10万行/日",
            "それぞれ10万行/日",
            "1,000件/日",
            "KV が 1,000件/日",
            "10万行/日",
            "接続先次第。DB 本体は別費用になりやすい",
          ],
          [
            "画像 1件の上限",
            "2 MB",
            "8 MB",
            "会場側 8 MB",
            "25 MB",
            "登録画像は D1 の 2 MB",
            "登録画像は D1 の 2 MB",
            "製品次第",
          ],
          [
            "1週間後の削除",
            "行削除で足りる",
            "オブジェクト削除",
            "両方消す",
            "キー削除。漏れやすい",
            "二系統を消す",
            "二系統を消す",
            "運用が増える",
          ],
          [
            "Cloudflare 無料公開",
            "合う",
            "合う",
            "合う",
            "合うが上限が先に来る",
            "合うが上限が先に来る",
            "合う",
            "外部 DB が要る",
          ],
        ]}
        striped
      />

      <H2>候補ごとの特徴、メリット、デメリット</H2>

      <CollapsibleSection title="A. D1 だけに全部置く" defaultOpen>
        <Stack gap={8}>
          <Text>
            D1 は Cloudflare 上の SQLite です。会場、問題、参加者、回答、進行位置を、1つのリレーショナル DB
            に置けます。SQL で一覧や集計がしやすいです。
          </Text>
          <Table
            headers={["特徴", "内容"]}
            rows={[
              ["一貫性", "1つの D1 は単一スレッドで、問い合わせを1件ずつ処理する"],
              ["規模", "無料枠は 10 DB、1 DB あたり 500 MB、書き込み 10万行/日"],
              ["1回の Worker からの問い合わせ", "無料枠は 50 回。batch は1回扱い"],
              ["BLOB", "1行 2 MB まで"],
              ["向いている用途", "会場横断の索引、管理用の一覧"],
            ]}
          />
          <H3>メリット</H3>
          <Text>置き場が1つで、設計と削除が単純になる。</Text>
          <Text>合言葉検索、表示名一覧、xlsx 用の読み出しを SQL で書ける。</Text>
          <Text>Cloudflare 無料枠に載る。</Text>
          <H3>デメリット</H3>
          <Text>
            全会場が同じ D1 を使うと、別会場の回答も1本の待ち行列に入る。200人の同時回答と相性が悪い。
          </Text>
          <Text>
            当日の進行状態と WebSocket は D1 の外に持つ必要がある。置き場が実質2つになる。
          </Text>
          <Text>画像 2 MB 制限が、会場 Durable Object の 8 MB より厳しい。</Text>
          <Text>無料枠の1 Worker あたり問い合わせ 50 回は、締切時の集計で当たりやすい。</Text>
        </Stack>
      </CollapsibleSection>

      <CollapsibleSection title="B. 会場 Durable Object だけに全部置く" defaultOpen>
        <Stack gap={8}>
          <Text>
            Durable Object は、会場 ID ごとに1つの担当処理です。中の保存は SQLite
            です。回答、表示名、締切、進行位置を、その会場の担当が一件ずつ確定します。
          </Text>
          <Table
            headers={["特徴", "内容"]}
            rows={[
              ["一貫性", "同じ会場への操作は単一スレッド。強い一貫性"],
              ["規模", "無料枠は SQLite 合計 5 GB。1オブジェクトは 1 GB。書き込み 10万行/日"],
              ["通信", "同じオブジェクトで WebSocket を受けられる。Hibernation あり"],
              ["BLOB", "1値 8 MB まで"],
              ["向いている用途", "1会場の当日進行"],
            ]}
          />
          <H3>メリット</H3>
          <Text>同時回答、表示名の重複、一度きりの回答を、会場単位で確定できる。</Text>
          <Text>未回答数、出題、締切を、同じ担当から司会者画面へ送れる。</Text>
          <Text>主催者が切断しても、進行位置が会場オブジェクトに残る。</Text>
          <Text>画像上限が D1 より広い。</Text>
          <H3>デメリット</H3>
          <Text>
            参加者は合言葉で入る。会場 ID を知らない状態で、全 Durable Object を横断検索する用途には向かない。
          </Text>
          <Text>会場をまたぐ一覧や、将来の管理画面は作りにくい。</Text>
          <Text>合言葉索引をオブジェクト内に無理に置くと、入口の分離が崩れる。</Text>
        </Stack>
      </CollapsibleSection>

      <CollapsibleSection title="C. 合言葉索引は D1、会場の中身は Durable Object" defaultOpen>
        <Stack gap={8}>
          <Text>
            案A と案B の役割分担です。D1 には「この合言葉はどの会場か」だけを置きます。問題、画像、参加者、回答、進行位置は、その会場の
            Durable Object に置きます。
          </Text>
          <Table
            headers={["データ", "置き場"]}
            rows={[
              ["合言葉 → 会場 ID", "D1"],
              ["主催者 URL の照合に使う会場 ID", "D1 または URL 自体"],
              ["問題文、選択肢、正解、画像", "会場 Durable Object"],
              ["表示名、回答、押下時刻、得点の元データ", "会場 Durable Object"],
              ["進行位置、締切、未回答", "会場 Durable Object"],
            ]}
          />
          <H3>メリット</H3>
          <Text>合言葉検索と、当日の直列化を、それぞれの得意な置き場に分けられる。</Text>
          <Text>登録データと本番回答を、同じ会場オブジェクト内で開始前後に切り替えられる。</Text>
          <Text>別会場の回答待ちが、自分の会場を止めない。</Text>
          <Text>削除は、D1 の索引行と会場オブジェクトを消せば足りる。</Text>
          <H3>デメリット</H3>
          <Text>置き場が2つになる。作成時は D1 と Durable Object の両方を書く。</Text>
          <Text>片方だけ成功したときの失敗処理を、基本設計で決める必要がある。</Text>
          <Text>会場をまたぐ集計は、各オブジェクトを読む必要がある。Release 1 の要件には無い。</Text>
        </Stack>
      </CollapsibleSection>

      <CollapsibleSection title="D. Workers KV だけに全部置く">
        <Stack gap={8}>
          <Text>
            KV はキーと値の NoSQL です。結果整合で、書いた直後に別の場所から読むと古い値が見えることがあります。
          </Text>
          <Table
            headers={["特徴", "内容"]}
            rows={[
              ["一貫性", "結果整合。同じキーへの書き込みは 1秒に1回"],
              ["無料枠", "書き込み 1,000 件/日。読み取り 10万件/日。値 25 MB"],
              ["問い合わせ", "キー指定が中心。会場内の順位付けはアプリ側で組み立てる"],
            ]}
          />
          <H3>メリット</H3>
          <Text>単純なキー読み出しは速い。</Text>
          <Text>値のサイズ上限は画像向きに見える。</Text>
          <H3>デメリット</H3>
          <Text>締切直後の未回答判定が遅れ、得点の誤りにつながる。</Text>
          <Text>表示名の重複防止と、一度きりの回答を、結果整合のままでは保証しにくい。</Text>
          <Text>無料枠の書き込み 1,000 件/日は、200人×10問の回答だけで超える。</Text>
          <Text>同じキーへの書き込み制限が、会場状態の更新と衝突する。</Text>
        </Stack>
      </CollapsibleSection>

      <CollapsibleSection title="E. 登録は D1、本番回答だけ KV">
        <Stack gap={8}>
          <Text>
            調べた案です。問題などの登録情報は SQL に残し、同時に届く回答だけ NoSQL
            で受ける、という分け方です。更新のしかたが違う、という着眼は正しいです。
          </Text>
          <H3>メリット</H3>
          <Text>登録データの読み書きと、回答の書き込みを製品として分けられる。</Text>
          <Text>回答1件を1キーにすれば、キー同士の衝突は避けやすい。</Text>
          <H3>デメリット</H3>
          <Text>回答の正が結果整合になり、正解順と締切判定がずれる。</Text>
          <Text>未回答数は「参加者一覧」と「回答キー」の突き合わせになり、司会者画面が遅れやすい。</Text>
          <Text>KV の無料枠 1,000 書き込み/日が、1会場で先に尽きる。</Text>
          <Text>1週間後の削除が、D1 と KV の二系統になる。</Text>
          <Text>
            同時到着への本当の対策は、回答を一件ずつ確定する担当を置くことであり、KV へ出すことではない。
          </Text>
        </Stack>
      </CollapsibleSection>

      <CollapsibleSection title="F. 登録は D1、本番は Durable Object">
        <Stack gap={8}>
          <Text>
            案E の NoSQL を、会場 Durable Object に置き換えた形です。開始前の問題編集は D1、開始後の回答と進行は
            Durable Object にします。
          </Text>
          <H3>メリット</H3>
          <Text>登録は SQL、本番は会場担当、という役割が見えやすい。</Text>
          <Text>同時回答の直列化は案C と同じくできる。</Text>
          <Text>KV の書き込み上限と結果整合を避けられる。</Text>
          <H3>デメリット</H3>
          <Text>開始時に、問題データを D1 から Durable Object へ移す処理が要る。</Text>
          <Text>画像が D1 側にあると、1件 2 MB 制限を受ける。</Text>
          <Text>切断後の続行で、問題は D1、進行は Durable Object、と参照先が分かれる。</Text>
          <Text>案C より移動と同期の設計が増える。Release 1 では開始後に問題を変えないので、移す必然は薄い。</Text>
        </Stack>
      </CollapsibleSection>

      <CollapsibleSection title="G. 外部の MySQL または PostgreSQL">
        <Stack gap={8}>
          <Text>
            Workers から Hyperdrive 経由で、外部の MySQL / PostgreSQL に繋ぐ案です。Hyperdrive
            自体は無料枠でも使えます。1日 10万問い合わせまでです。
          </Text>
          <H3>メリット</H3>
          <Text>一般的な SQL、トランザクション、運用ツールが使える。</Text>
          <Text>将来、会場横断の帳票や Release 2 のアカウント管理には向く。</Text>
          <H3>デメリット</H3>
          <Text>データベース本体は Cloudflare の外に置く。無料で常時公開できる保証が、承認済みの公開方針より弱い。</Text>
          <Text>同時回答の直列化はできるが、会場ごとの担当処理と WebSocket は別に要る。</Text>
          <Text>接続、バックアップ、削除、障害対応が増える。最終リリースまで開発者一人で運用する方針と重い。</Text>
          <Text>Release 1 の規模では、D1 と Durable Object で足りる。</Text>
        </Stack>
      </CollapsibleSection>

      <H2>第一候補</H2>
      <Card>
        <CardHeader trailing="推奨">案C。索引は D1、会場の正は Durable Object</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              登録と本番回答は、どちらも会場 Durable Object に置く。開始前は問題を編集でき、開始後は編集できない、という要件を同じ場所で守れる。
            </Text>
            <Text>
              本番回答を別の NoSQL へ出さない。同時到着は、会場担当が一件ずつ確定することで扱う。
            </Text>
            <Text>
              次点は案F。登録を D1 に残したい場合の代替だが、開始時の移送と画像上限が増える。
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <H2>あわせて記録する決定と残り</H2>
      <Table
        headers={["項目", "状態", "内容"]}
        rows={[
          ["画面", "決定", "React でよい"],
          ["メール手段", "決定", "Resend 無料枠"],
          [
            "送信用アドレス",
            "未決",
            "未所持。Resend はドメイン未検証だと、アカウント本人以外へ送れない",
          ],
          ["データベース配置", "確認待ち", "案C を第一候補とする"],
          ["バックエンド言語", "未決", "前回提案の第一候補は TypeScript"],
        ]}
        rowTone={["success", "success", "warning", "info", undefined]}
      />

      <Callout tone="warning" title="Resend と送信用アドレス">
        Resend 無料枠は使える。ただし任意の主催者へ送るには、自分のドメインを Resend
        で検証する必要がある。ドメインが無い場合、`resend.dev` からは Resend
        アカウントのメールアドレスにしか届かない。一般の主催者への自動送信は、ドメイン取得後になる。ドメイン取得費用を無料の範囲に含めるかも、あわせて決める必要がある。
      </Callout>

      <Divider />

      <Stack gap={8}>
        <H3>確認したいこと</H3>
        <Text>データベース配置は案C でよいか。案F を選ぶ場合は、登録を D1 に残したい理由を聞きたい。</Text>
        <Text>送信用ドメインをこれから取得するか。取得費用を公開費用に含めるか。</Text>
        <Text tone="secondary">
          参照:{" "}
          <Link href="https://developers.cloudflare.com/d1/platform/limits/">D1 の制限</Link>
          {" · "}
          <Link href="https://developers.cloudflare.com/durable-objects/platform/limits/">
            Durable Objects の制限
          </Link>
          {" · "}
          <Link href="https://developers.cloudflare.com/kv/platform/limits/">KV の制限</Link>
          {" · "}
          <Link href="https://resend.com/docs/knowledge-base/403-error-resend-dev-domain">
            Resend のドメイン未検証時の制限
          </Link>
        </Text>
        <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
          入力: REQ-001 と、2026-12-22 の開発者回答（React、Resend 無料枠、送信用アドレスなし）。
        </Text>
      </Stack>
    </Stack>
  );
}
