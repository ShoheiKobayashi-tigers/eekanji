import {
  Callout,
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

export default function Release1StackSufficiency() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>技術スタック決定の充足確認</H1>
        <Text tone="secondary">
          ここまでの採用と仮置きを、技術スタックとして閉じられるかで分けた確認用。公式の基本設計文書ではない。照合日
          2026-12-22。
        </Text>
      </Stack>

      <Callout tone="success" title="スタックの残り2件は採用済み">
        データベース配置は案C、バックエンド言語は TypeScript を採用した。技術スタックとしては閉じられる。承認済み要件と、いま考えている運用の食い違い、および
        MVP 振り分けは残っている。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="未充足" label="技術スタックの決定" tone="warning" />
        <Stat value="2件" label="スタックとして残る決定" tone="warning" />
        <Stat value="採用済み" label="React、Resend、R2、リスク対応" tone="success" />
        <Stat value="未改訂" label="承認済み要件との食い違い" tone="danger" />
      </Row>

      <H2>採用済み</H2>
      <Table
        headers={["項目", "決定", "根拠"]}
        rows={[
          ["公開先", "Cloudflare。利用者は無料。有料化は開発者に限る", "要件、D-128"],
          ["画面", "React", "D-116"],
          ["メール", "Resend 無料枠。利用者向けは 95 通で止める", "D-117、D-129"],
          ["画像", "R2。投影画面にのみ表示", "D-133、D-134"],
          ["当日通信", "問い合わせ方式は採らない。WebSocket 側の対応を採用", "D-132"],
          ["回答の正", "会場係が一件ずつ確定する、というリスク対応を採用", "D-132"],
          ["送信用ドメイン", "開発者が別で確保する", "D-127、Issue #28"],
        ]}
        rowTone={["success", "success", "success", "success", "success", "success", "info"]}
      />

      <H2>スタックとして残る決定</H2>
      <Table
        headers={["項目", "いまの状態", "足りない理由"]}
        rows={[
          [
            "データベース配置",
            "第一候補は、合言葉索引を D1、会場の正を Durable Object とする案C。正式採用の言葉はまだ無い",
            "比較資料のあと、置き方を決める、と止まっている。リスク対応は会場係を前提にしているが、案Cの採用そのものではない",
          ],
          [
            "バックエンド言語",
            "第一候補は TypeScript。Python も選べる、として比較した",
            "開発者の採用がまだ無い。画面の React だけでは、Workers 側の言語は決まらない",
          ],
        ]}
        rowTone={["warning", "warning"]}
      />

      <H2>スタック以外で、基本設計文書の前に残るもの</H2>
      <Table
        headers={["項目", "状態"]}
        rows={[
          ["主催者アカウントを Release 1 に入れる", "意向はある。承認済み要件はまだアカウントなし"],
          ["会場 URL の毎回送信をやめ、管理画面に出す", "見立て済み。要件はまだメール送信"],
          ["予定日と予定参加人数", "アラートに使える、と見立て済み。要件には無い"],
          ["公開も無料、と開発者の限定的な有料化", "書き分けがまだ要件に無い"],
          ["パスワード再設定を 95 通の残枠から優先するか", "提案済み。採否は未決"],
          ["xlsx をブラウザ側で作るか", "提案済み。明示の採用はまだ無い"],
        ]}
        rowTone={["danger", "danger", "warning", "warning", "warning", "info"]}
      />

      <H2>閉じるために必要なこと</H2>
      <Text>1. データベース配置を、案Cでよいか決める。</Text>
      <Text>2. バックエンド言語を、TypeScript でよいか決める。</Text>
      <Text>3. 承認済み要件と食い違う運用を、要件定義へ戻して改訂するか決める。</Text>
      <Text>
        この3つが揃えば、技術スタックとしては閉じられる。公式の基本設計文書は、その確認のあとで書く。
      </Text>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        入力: 決定ログ D-116〜D-134、技術選定提案、データベース配置の比較。
      </Text>
    </Stack>
  );
}
