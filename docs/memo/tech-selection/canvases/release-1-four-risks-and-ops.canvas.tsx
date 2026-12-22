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

export default function Release1FourRisksAndOps() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>運用方針と、4つのリスクの原因と対処</H1>
        <Text tone="secondary">
          開発者だけが有料化する方針、開発者への自動メール、Resend 95 通制限、出先での有料化準備を受けた整理。あわせて、得点のずれ、問い合わせ方式、重い回答処理、名簿と会場係の片方だけ更新を扱う。公式の基本設計文書ではない。照合日
          2026-12-22。
        </Text>
      </Stack>

      <Callout tone="success" title="4リスクへの対応は採用済み">
        開発者は、提案したリスク対応を採用した。画像クイズは出題者の投影画面にのみ表示し、回答者の端末には表示しない。画像の保管は R2
        を使う。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="開発者のみ" label="有料化の範囲。利用者は無料" tone="success" />
        <Stat value="95 通" label="Resend の利用者向け上限" />
        <Stat value="回避" label="問い合わせ方式" tone="success" />
        <Stat value="R2" label="画像の保管場所" tone="success" />
      </Row>

      <H2>今回決めた運用</H2>
      <Table
        headers={["項目", "扱い"]}
        rows={[
          ["有料化", "開発者の限定的な有料化に留める。利用者への請求はしない"],
          ["アラート", "見落としを避けるため、開発者へメールを自動送信する"],
          ["Resend", "利用者向けは 95 通で止める。残りは開発者向けに残す"],
          ["出先の有料化", "支払い方法、ログイン、画面のブックマークを事前に用意する"],
        ]}
        rowTone={["success", "success", "warning", "info"]}
      />
      <Text>
        現行要件は「利用者は無料。公開も無料でできる範囲」である。開発者だけが払う案は、利用者無料は守れる。公開費用を 0
        円に保つ読み方とは分けて、要件へ書く必要がある。
      </Text>

      <H2>Resend 95 通と、開発者メール</H2>
      <Text>
        無料枠は 1日 100 通である。利用者向けを 95 通で止めれば、開発者へのアラート用に枠が残る。アラートは予約見込み、実利用量、送信失敗などで複数回来うるので、残り枠は開発者向けに優先する。
      </Text>
      <Table
        headers={["種類", "95 通の扱い", "理由"]}
        rows={[
          ["新規アカウント確認", "利用者向け。95 通で止め、遅延送信の対象にする", "確認前でも使える設計なら待てる"],
          ["パスワード再設定", "利用者向けだが、残枠から優先して出す", "止まると主催者が会場を開けない"],
          ["開発者への上限アラート", "95 通の外側。残枠を使う", "見落とし防止が目的"],
        ]}
        rowTone={["warning", "danger", "success"]}
      />
      <Text>
        送信用ドメインが無くても、Resend はアカウント本人のアドレスへは送れる。開発者へのアラートは、ドメイン確保前でも本人宛なら試せる。利用者への確認メールは、ドメイン確保後でないと送れない。
      </Text>

      <H2>出先で有料化するための事前準備</H2>
      <Text>
        Workers Paid への上げは、ダッシュボードから行える。上げるとすぐリクエスト上限が外れる。CPU
        制限を広げるには再デプロイが要る。出先で急ぐのは、まず1日 10 万回の停止を外すことである。
      </Text>
      <Table
        headers={["準備", "内容"]}
        rows={[
          ["支払い方法", "Cloudflare にカード等を登録しておく"],
          ["ログイン", "スマートフォンで入れる。二要素認証の手段を端末に持つ"],
          ["画面", "https://dash.cloudflare.com/workers/plans をブックマークする"],
          ["アラートメール", "本文に同じ有料化画面の URL を載せる"],
          ["再デプロイ", "CPU を広げる作業は、戻ってからでもよいと手順に書く"],
        ]}
      />

      <H2>4つのリスク</H2>
      <Table
        headers={["リスク", "主な原因", "扱い", "対処"]}
        rows={[
          [
            "得点のずれ",
            "同時回答の順、二重受付、締切後の受付、丸めた値の合計、押し直し時刻",
            "回避が基本。端末時刻のずれは低減",
            "会場係が一件ずつ確定する。一度きり。締切後は受けない。合計は丸める前の値",
          ],
          [
            "問い合わせ方式",
            "画面が短い間隔で「今の問題は何か」を取りにいく",
            "回避",
            "当日通信は WebSocket にする。問い合わせ方式は採らない",
          ],
          [
            "重い回答処理",
            "回答の受付に画像変換、集計、xlsx を載せる。無料枠 CPU は 10 ms",
            "回避",
            "回答処理は選択と時刻の記録に限る。画像配信と集計は別経路",
          ],
          [
            "名簿と会場係の片方だけ更新",
            "作成や削除が2か所に分かれ、途中で失敗する",
            "回避を第一。失敗そのものは低減",
            "両方成功するまで作成完了にしない。削除は両方消す。残りは掃除で拾う",
          ],
        ]}
        rowTone={["warning", "success", "success", "warning"]}
      />

      <H2>得点のずれ</H2>
      <Card>
        <CardHeader>原因</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>200人が同時に押すと、保存先が1件ずつ処理しない限り、正解順が入れ替わる。</Text>
            <Text>同じ人が二重に届くと、一度きりの回答が2件になる。</Text>
            <Text>締切後に届いた回答を受け付けると、未回答扱いと食い違う。</Text>
            <Text>各問の表示値を足すと、要件の「丸める前の値を足す」と違う合計になる。</Text>
            <Text>要件は、速さを回答ボタンが押された時刻で決める。端末の時計がずれていると、押した順と記録が食い違う。</Text>
            <Text>押し直しは、あとから押した時刻を使う。最初の押下時刻が残ると誤る。</Text>
          </Stack>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>対処</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>回避: 回答の正はその会場の Durable Object に置き、一件ずつ確定する。</Text>
            <Text>回避: 同じ表示名の回答は一度きり。締切後は受けない。</Text>
            <Text>回避: 合計は丸める前の値を足し、表示のときだけ小数第2位で四捨五入する。</Text>
            <Text>回避: 押し直しは、サーバに届く前なら未回答のまま残し、届いたあとの押し直し時刻を使う。</Text>
            <Text>
              低減: 端末の押下時刻を記録しつつ、サーバ到着時刻も残す。押下時刻がサーバ到着より後、または出題前なら受け付けない。時計ずれをゼロにはできない。
            </Text>
            <Text>受容しない: 得点の誤りは、宴会当日に起きてほしくないことである。</Text>
          </Stack>
        </CardBody>
      </Card>

      <H2>問い合わせ方式</H2>
      <Card>
        <CardHeader>原因</CardHeader>
        <CardBody>
          <Text>
            参加者画面が、1秒ごとなどに「第N問か」「締め切ったか」を取りにいく作りだと、200人で1秒あたり約200回になる。Workers
            の1日 10 万回に、少ない会場数で届く。届くとその日の全会場が止まる。
          </Text>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>対処</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>回避: 当日の進行は WebSocket で届ける。Hibernation を使い、待ち時間の稼働を抑える。</Text>
            <Text>回避: 参加者画面は、1234 のボタンと第N問の表示に留める。進行の問い合わせを繰り返さない。</Text>
            <Text>受容しない: 問い合わせ方式そのものを採らない。</Text>
          </Stack>
        </CardBody>
      </Card>

      <H2>重い回答処理</H2>
      <Card>
        <CardHeader>原因</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>Workers Free の CPU は1回 10 ms である。超えるとその回答は失敗する。</Text>
            <Text>回答受付の中で画像を読む、縮小する、順位を全員分計算する、xlsx を作る、をすると 10 ms を超えやすい。</Text>
            <Text>画像を会場係の SQLite に置くと、回答と同じ係が画像の読み出しも担い、処理が混ざりやすい。</Text>
          </Stack>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>対処</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>回避: 回答処理は、選択、押下時刻、受付結果の記録だけにする。</Text>
            <Text>回避: 各問のランキングは締切後に計算する。全体集計は最終発表と中間発表のときだけ行う。</Text>
            <Text>回避: xlsx は本リリースでブラウザ側が作る。サーバの回答経路に載せない。</Text>
            <Text>低減: 画像は回答経路から外す。置き場を別にすることもできる。</Text>
          </Stack>
        </CardBody>
      </Card>

      <H2>名簿と会場係の片方だけ更新</H2>
      <Card>
        <CardHeader>原因</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>合言葉から会場を探す索引は D1、当日の正は会場 Durable Object、という分担だと、作成と削除が2か所になる。</Text>
            <Text>D1 だけ書けて会場係が失敗すると、合言葉では見つかるが会場が無い。</Text>
            <Text>会場係だけ消えて D1 が残ると、入れない会場が残る。逆だと、個人情報が会場係に残る。</Text>
          </Stack>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>対処</CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>回避: 両方成功するまで、会場作成を完了にしない。失敗したらやり直す。</Text>
            <Text>回避: 1週間後の削除は、D1 と会場係と画像をまとめて消す。</Text>
            <Text>低減: 片方だけ残ったものを、定期処理で見つけて消す。</Text>
            <Text>受容しない: 入れない会場、残る個人情報を、対策なしで残すこと。</Text>
          </Stack>
        </CardBody>
      </Card>

      <H2>画像の保管場所</H2>
      <Text>
        画像クイズは MVP から入る。画像は出題者の投影画面にのみ出し、回答者の端末には出さない。保管は R2
        を使う。会場係には画像の場所だけを持つ。回答経路では画像を読まない。
      </Text>
      <Table
        headers={["項目", "扱い"]}
        rows={[
          ["置き場", "R2。会場係と D1 には画像本体を置かない"],
          ["表示", "出題者の投影画面のみ。回答者端末には出さない"],
          ["無料枠", "月 10 GB、書き込み 100 万回、読み取り 1,000 万回。転送料はかからない"],
          ["開始条件", "利用開始に支払い方法が要る。開発者の限定的な有料化と重なる"],
          ["削除", "会場終了後1週間で、D1、会場係、R2 の画像をまとめて消す"],
        ]}
        rowTone={["success", "success", "info", "warning", "warning"]}
      />

      <H2>残っている決定</H2>
      <Text>1. パスワード再設定を、95 通の残枠から優先してよいか。</Text>
      <Text>2. 開発者の限定的な有料化を、要件の「公開も無料」とどう書き分けるか。</Text>
      <Text>3. データベース配置とバックエンド言語。</Text>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        入力: 開発者の言葉。承認済みの配点と切断時の扱い。Cloudflare Workers / Durable Objects / R2 の公式制限。Resend 無料枠。
      </Text>
    </Stack>
  );
}
