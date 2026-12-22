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

export default function Release1HostAccountRisk() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>主催者アカウント前倒しのリスク低減</H1>
        <Text tone="secondary">
          Release 2 に送っていた主催者アカウントを Release 1 で作る場合の見立て。公式の基本設計文書ではない。承認済み要件では、Release
          1 に主催者アカウントを含めない。
        </Text>
      </Stack>

      <Callout tone="info" title="結論">
        総合的なリスク低減にはなりにくい。効くのは、会場の開き直し、主催者の取り違え、Release 2
        へのつなぎ、といった局所である。無料枠上限、複数会場、送信用ドメイン、得点の正しさは、アカウントだけでは下がらない。前倒しすると、Release
        1 の範囲と期限のリスクが増える。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="局所的" label="下がるリスクの範囲" />
        <Stat value="下がらない" label="無料枠上限と当日停止" tone="danger" />
        <Stat value="増える" label="Release 1 の範囲と期限" tone="warning" />
        <Stat value="要件変更" label="承認済みベースライン" tone="warning" />
      </Row>

      <H2>リスクごとの効き方</H2>
      <Table
        headers={["リスク", "アカウント前倒しの効果", "範囲"]}
        rows={[
          [
            "ブックマークを失い、会場を開き直せない",
            "下がる。ログインで自分の会場へ戻れる",
            "局所",
          ],
          [
            "メール不達で URL を受け取れない",
            "少し下がる。ただし確認メールにも送信手段が要る",
            "局所。ドメイン問題は残る",
          ],
          [
            "主催者 URL の取り違え、漏洩",
            "下がる。会場をアカウントに紐づけられる",
            "局所",
          ],
          [
            "同じ日に複数会場があり、無料枠上限に届く",
            "ほぼ下がらない。上限は会場数と操作回数で決まる",
            "総合リスクは残る",
          ],
          [
            "他人が会場を大量作成して枠を使う",
            "少し下がる。作成にログインを必須にすれば抑えやすい",
            "局所。捨てアカウントは作れる",
          ],
          [
            "Resend の1日 100 通",
            "下がらない。登録確認でもメールを使う",
            "残る。むしろ通数が増えうる",
          ],
          [
            "送信用ドメインが無い",
            "下がらない。アカウント確認にも送信が要る",
            "残る",
          ],
          [
            "得点の誤り、同時回答",
            "関係しない",
            "変わらない",
          ],
          [
            "Release 2 でアカウントを後付けする手間",
            "下がる。最初から主催者と会場を結べる",
            "後続の局所",
          ],
          [
            "Release 1 の期限と MVP 公開",
            "上がる。認証、再設定、個人情報が増える",
            "総合リスクが増える",
          ],
        ]}
        rowTone={[
          "success",
          "warning",
          "success",
          "danger",
          "warning",
          "danger",
          "danger",
          "neutral",
          "success",
          "warning",
        ]}
      />

      <H2>総合的に下がらない理由</H2>
      <Card>
        <CardHeader>無料枠の上限は、誰が作ったかでは増えない</CardHeader>
        <CardBody>
          <Text>
            Workers の1日上限は、アカウントの有無ではなく処理回数で決まる。ログイン必須にしても、正規の宴会が同じ日に重なれば上限に近づく。自分の結婚式当日に他会場で止まるリスクは、アカウントだけでは消えない。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>メールの問題は残る</CardHeader>
        <CardBody>
          <Text>
            今の要件は、URL をメールで送り、アドレスは保存しない。アカウントを作ると、登録確認や再設定でメールが要ることが多い。送信用ドメインが無い問題は残り、Resend
            の通数は増えうる。アドレス保存も、現行要件の変更になる。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>Release 1 で増えるもの</CardHeader>
        <CardBody>
          <Text>
            登録、ログイン、ログアウト、パスワード再設定、会場一覧、個人情報の保存期間が要る。MVP は 2027/1/14
            公開である。承認済み要件は、主催者アカウントを Release 2 で足す、としている。前倒しは要件変更になる。
          </Text>
        </CardBody>
      </Card>

      <H2>局所的に効くもの</H2>
      <Text>
        主催者が URL を失ったときの再開、会場と主催者の対応、Release 2 の出欠・受付へのつなぎには効く。無料で公開したあと、誰でも会場を作れる状態よりは、作成者を識別できる。ただし、それだけで無料枠リスクの総合対策にはならない。
      </Text>

      <H2>アカウント以外で総合リスクを下げる手</H2>
      <Table
        headers={["手", "効くリスク"]}
        rows={[
          ["同じ日の会場数と上限手前の扱いを決める", "無料枠到達、全会場停止"],
          ["利用量を見て、必要なら有料枠を要件へ戻す", "複数会場での停止"],
          ["送信用ドメインを用意する", "URL が届かない"],
          ["回答の正を Durable Object に置く", "得点の誤り"],
          ["作成と削除で D1 と会場係の両方を扱う", "開き直せない、個人情報が残る"],
        ]}
      />

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        入力: 承認済み要件 REQ-001、複数会場前提、推奨セットの受容判断。
      </Text>
    </Stack>
  );
}
