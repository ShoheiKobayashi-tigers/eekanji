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

export default function Release1MvpUndecided() {
  const theme = useHostTheme();

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>MVP 振り分けの回答</H1>
        <Text tone="secondary">
          承認済み要件のあとで増えた要素について、開発者が答えた MVP と Release 1 の振り分け。MVP
          に含めないものも、必ず Release 1 本リリースには含める。公式の基本設計文書ではない。照合日 2026-12-22。
        </Text>
      </Stack>

      <Callout tone="success" title="回答済み">
        主催者アカウント、管理画面、会場 URL の毎回送信停止、予定日、予定参加人数、開始時刻、各問ランキングは MVP
        に含める。アカウント確認が終わるまで使えない。95 通制限、再設定の残枠優先、開発者アラート、有料化は MVP
        に含めない。含めないものも Release 1 本リリースには含める。
      </Callout>

      <Row gap={24} wrap>
        <Stat value="含める" label="アカウント、日付、人数、時刻、ランキング" tone="success" />
        <Stat value="使えない" label="確認完了前のアカウント" tone="warning" />
        <Stat value="本リリース" label="95通、再設定優先、アラート、有料化" />
        <Stat value="未改訂" label="承認済み要件定義書" tone="danger" />
      </Row>

      <H2>M-01〜M-12</H2>
      <Table
        headers={["ID", "要素", "MVP", "Release 1 本リリース"]}
        rows={[
          ["M-01", "主催者アカウント作成、ログイン、再設定", "含む", "含む"],
          ["M-02", "イベント管理画面。URL を常時表示する", "含む", "含む"],
          ["M-03", "会場 URL の毎回メール送信をやめる", "含む", "含む"],
          ["M-04", "アカウント確認前でも使えるか", "使えない。確認完了まで使えない", "同じ"],
          ["M-05", "Resend 利用者向け 95 通で止める。超過時は 2〜3 日以内に送る", "含めない", "必ず含める"],
          ["M-06", "パスワード再設定を残枠から優先する", "含めない", "必ず含める"],
          ["M-07", "予定日の入力", "含める", "含む"],
          ["M-08", "おおよそ予定参加人数の入力", "含める", "含む"],
          ["M-09", "開始時刻の入力", "含める", "含む"],
          ["M-10", "開発者への上限接近メール", "含めない", "必ず含める"],
          ["M-11", "アラート後の開発者有料化", "含めない", "必ず含める"],
          [
            "M-12",
            "各問ランキング。正解者全員、投影のみ、スクロールして最終的にトップ 5〜10。細部は画面設計",
            "含む",
            "含む",
          ],
        ]}
        rowTone={[
          "success",
          "success",
          "success",
          "warning",
          "info",
          "info",
          "success",
          "success",
          "success",
          "info",
          "info",
          "success",
        ]}
        striped
      />

      <H2>残る注意</H2>
      <Text>
        承認済み要件は、アカウントなし、会場 URL のメール送信のままである。今回の振り分けを正とするには、要件定義の改訂が要る。
      </Text>
      <Text>
        MVP にアカウント確認が入る。確認完了まで使えない。送信用ドメインが無いと、任意の主催者へ確認メールを送れない。Issue
        #28 は MVP 公開前の作業になる。
      </Text>
      <Text>
        本リリースで M-05 の遅延送信を入れるとき、確認完了まで使えないと、メールが遅れた主催者はその間使えない。MVP
        では遅延送信を入れないので、確認メールはその場で送る前提になる。
      </Text>
      <Text>
        MVP 公開中は、開発者への上限接近メールと有料化運用を含めない。同じ日の複数会場リスクは、本リリースまでのあいだ残る。
      </Text>

      <Divider />
      <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
        入力: 開発者の言葉。原文は `docs/04-ai-log/2026-12-22/048-mvp-split-answers.md`。
      </Text>
    </Stack>
  );
}
