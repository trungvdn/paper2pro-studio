import React from "react";
import { ArrowLeftRight, BarChart3, BookOpen, ChartCandlestick, CircleHelp, Clock, Eye, Layers, MapPin, MoveVertical, Ruler, Scale, Search, TrendingDown, TrendingUp, Users } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson, useAppear } from "../../components/ban-phan-tich/BanPhanTich";
import { PauseAndTry } from "../../components/ban-phan-tich/visuals";
import { AppPath, StepList } from "../../components/ban-phan-tich/visuals2";
import { Bar, DOWN, UP } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, TwoCol } from "../co-ban/Chuong2";
import { ChartCard, Note, PARTS_WYCKOFF, Pill, Quote, TwoCharts, card, goalsScene, mythScene, on, practiceScene, quizPair, ramp, strict, summaryScene, Row, Chips } from "./dayDuKit";
import DATA from "../../../public/wyckoff/day-du-1-3/data/bieu-do.json";

/**
 * Khóa Phương pháp Wyckoff, bài 1.3 Giá, khối lượng và thời gian là bằng chứng, bản giảng đầy đủ.
 * Dàn ý `episodes/wyckoff/1-3.md`, lời đọc `scripts/wyckoff/day-du-1-3/`, biểu đồ mô phỏng `scripts/wyckoff/day-du/ohlcv_chuong1.py`.
 */

const GIAM = DATA.sauGiam.bars as Bar[];
const TANG = DATA.sauTang.bars as Bar[];
const D = DATA.sauGiam.at.phien; // cùng chỉ số ở hai biểu đồ
const BA = DATA.baLan.bars as Bar[];
const T = DATA.baLan.at;

const winG = { from: -2, to: 54, pMin: 30.8, pMax: 46.8 };
const winT = { from: -2, to: 54, pMin: 22.8, pMax: 35.4 };

const S1: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const same = w("phiên mới nhất giống hệt nhau");
  const left = w("Bên trái, phiên này");
  const right = w("Bên phải, nó xuất hiện");
  const replay = ramp(frame, [[0, 20], [same, D], [same + 26, D + 1]]);
  const hl = { [D]: on(frame, same + 20) };
  return (
    <>
      <BpTitle kicker="Mở bài" title="Cùng một phiên, hai câu chuyện" />
      <Full>
        <TwoCharts
          left={{ bars: GIAM, replay, ...winG, title: "Biểu đồ 1", highlight: hl, annotate: (s) => (
            <g>
              <Pill x={s.x(43)} y={s.y(35.6)} text="giảm 5%" color={BP.loss} size={22} o={on(frame, same + 26)} />
              <Pill x={s.x(43)} y={s.plot.volTop + 26} text="khối lượng 2,5 lần" color={BP.loss} size={22} o={on(frame, same + 26)} />
              <Pill x={s.x(16)} y={s.y(33.6)} text="sau đợt giảm dài" color={BP.ink} size={24} o={on(frame, left)} />
            </g>
          ) }}
          right={{ bars: TANG, replay, ...winT, title: "Biểu đồ 2", highlight: hl, annotate: (s) => (
            <g>
              <Pill x={s.x(43)} y={s.y(30.4)} text="giảm 5%" color={BP.loss} size={22} o={on(frame, same + 26)} />
              <Pill x={s.x(43)} y={s.plot.volTop + 26} text="khối lượng 2,5 lần" color={BP.loss} size={22} o={on(frame, same + 26)} />
              <Pill x={s.x(12)} y={s.y(32.6)} text="sau đợt tăng dài" color={BP.ink} size={24} o={on(frame, right)} />
            </g>
          ) }}
        />
      </Full>
    </>
  );
};

const S2 = goalsScene(2, [
  ["Quan sát gì", "Ở giá, ở khối lượng và ở thời gian", Eye, "Một, biết cần quan sát"],
  ["Ghép lại", "Đọc ba thứ cùng nhau, không đọc riêng", Layers, "Hai, ghép ba thứ"],
  ["Một phiên, hai nghĩa", "Vì sao bối cảnh làm đổi ý nghĩa", ArrowLeftRight, "Ba, giải thích được"],
], "Ở bài 1.2");

const S3: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đổi câu hỏi" />
      <Full gap={24}>
        <Row>
          <Quote style={{ flex: 1 }} at={w("giá sẽ đi về đâu")} who="Câu quen thuộc" tone={BP.loss} size={38} text="Giá sẽ đi về đâu?" />
          <Quote style={{ flex: 1.5 }} at={w("Wyckoff gợi ý đổi")} who="Câu của Wyckoff" tone={BP.teal} size={34} text="Thị trường đang cho ta biết điều gì, qua giá, khối lượng và thời gian?" />
        </Row>
        <Row>
          <Note style={{ flex: 1 }} label="Đoán tương lai" icon={CircleHelp} tone="loss" at={w("Câu đầu bắt ta đoán")} lines={[{ t: "Thứ không ai nhìn thấy", at: w("thứ không ai nhìn thấy") }]} />
          <Note style={{ flex: 1.5 }} label="Mô tả hiện tại" icon={Eye} at={w("Câu sau bắt ta mô tả")} lines={[{ t: "Thứ đang nằm ngay trên biểu đồ", at: w("thứ đang nằm ngay") }]} />
        </Row>
        <Note label="Như người thám tử" icon={Search} tone="ink" at={w("Người thám tử giỏi")} lines={[{ t: "Bắt đầu bằng câu: ở hiện trường có gì?", at: w("Họ bắt đầu bằng câu"), b: "→" }]} />
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Giá: kết quả của cung và cầu" />
      <TwoCol
        left={
          <StepList
            size={26}
            gap={6}
            dimPast
            items={[
              { title: "Biên độ dao động", text: "Phiên đó giá chạy rộng hay hẹp", at: w("Biên độ dao động"), icon: Ruler },
              { title: "Vị trí đóng cửa của nến", text: "Gần đỉnh, giữa hay gần đáy phiên", at: w("Vị trí đóng cửa"), icon: MapPin },
              { title: "Mức độ tiến triển", text: "Sau mỗi phiên, giá đi được bao xa", at: w("Mức độ tiến triển"), icon: MoveVertical },
              { title: "Phản ứng tại hỗ trợ, kháng cự", text: "Giữ được, bật lại hay xuyên qua", at: w("Phản ứng của giá"), icon: Layers },
              { title: "Khả năng duy trì xu hướng", text: "Tăng hay giảm có bền không", at: w("Và khả năng duy trì"), icon: TrendingUp },
            ]}
          />
        }
        right={
          <>
            <Quote at={w("Bằng chứng thứ nhất")} tone={BP.teal} who="Bằng chứng 1" size={44} text="Giá" />
            <Note label="Cho thấy" icon={Scale} tone="ink" at={w("Giá cho thấy kết quả")} lines={[{ t: "Kết quả của cuộc gặp giữa cung và cầu tại một thời điểm", at: w("Giá cho thấy kết quả") }]} />
          </>
        }
      />
    </>
  );
};

/** Hai cây nến cùng mở, cao, thấp; khác giá đóng cửa. */
const CandlePair: React.FC<{ a: number; b: number; closeA: number; closeB: number }> = ({ a, b, closeA, closeB }) => {
  const frame = useCurrentFrame();
  const top = 70;
  const bot = 420;
  const open = 250;
  const one = (x: number, close: number, color: string, o: number, p: number, label: string) => (
    <g opacity={o}>
      <line x1={x} x2={x} y1={top} y2={bot} stroke={color} strokeWidth={8} />
      <rect x={x - 62} y={Math.min(open, open + (close - open) * p)} width={124} height={Math.max(6, Math.abs((close - open) * p))} rx={4} fill={color} />
      <line x1={x - 96} x2={x + 96} y1={close} y2={close} stroke={BP.ink} strokeWidth={5} opacity={p} />
      <text x={x + 112} y={close + 10} fontSize={29} fontWeight={900} fill={BP.ink} opacity={p}>{label}</text>
    </g>
  );
  return (
    <div style={{ ...card, width: REPORT_W, height: 510 }}>
      <svg width={REPORT_W} height={510} fontFamily={BP.sans}>
        {[[top, "cao nhất"], [open, "mở cửa"], [bot, "thấp nhất"]].map(([y, t]) => (
          <g key={t}>
            <line x1={150} x2={REPORT_W - 40} y1={y as number} y2={y as number} stroke={BP.border} strokeWidth={3} strokeDasharray="10 9" />
            <text x={26} y={(y as number) + 8} fontSize={23} fontWeight={700} fill={BP.muted}>{t}</text>
          </g>
        ))}
        {one(310, 92, UP, on(frame, a), on(frame, closeA, 20), "đóng cửa")}
        {one(700, 398, DOWN, on(frame, b), on(frame, closeB, 20), "đóng cửa")}
        <text x={REPORT_W - 24} y={488} textAnchor="end" fontSize={20} fontStyle="italic" fontWeight={600} fill={BP.muted}>Hình minh họa</text>
      </svg>
    </div>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const both = w("Hai cây nến này");
  const a = w("Nến bên trái đóng cửa");
  const b = w("Nến bên phải đóng cửa");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đọc vị trí đóng cửa" />
      <TwoCol
        left={<CandlePair a={both} b={both + 8} closeA={a} closeB={b} />}
        right={
          <>
            <Note label="Đóng cửa sát đỉnh" icon={TrendingUp} at={a} lines={[{ t: "Cuối phiên, bên mua vẫn chấp nhận trả giá cao", at: w("tới cuối phiên") }]} />
            <Note label="Đóng cửa sát đáy" icon={TrendingDown} tone="loss" at={b} lines={[{ t: "Giá từng lên cao nhưng không giữ được", at: w("giá từng lên cao") }]} />
            <Quote at={w("Nếu chỉ nhìn biên độ")} tone={BP.ink} size={30} text="Cùng biên độ, hai câu chuyện khác nhau" />
          </>
        }
      />
    </>
  );
};

const VOLS = [0.8, 1.1, 0.7, 0.9, 1.3, 1.0, 0.85, 1.05, 2.3, 1.2, 0.9, 0.6];

const VolBars: React.FC<{ at: number; avgAt: number }> = ({ at, avgAt }) => {
  const frame = useCurrentFrame();
  const base = 400;
  const k = 128;
  return (
    <div style={{ ...card, width: REPORT_W, height: 510 }}>
      <svg width={REPORT_W} height={510} fontFamily={BP.sans}>
        {VOLS.map((v, i) => {
          const h = v * k * on(frame, at + i * 3, 14);
          const big = v > 2;
          return <rect key={i} x={50 + i * 76} y={base - h} width={52} height={h} rx={6} fill={big && frame >= avgAt ? BP.teal : "#A9CFC4"} />;
        })}
        <line x1={40} x2={40 + 930 * on(frame, avgAt, 20)} y1={base - k} y2={base - k} stroke={BP.loss} strokeWidth={5} strokeDasharray="14 9" />
        <text x={48} y={base - k - 18} fontSize={27} fontWeight={900} fill={BP.loss} opacity={on(frame, avgAt + 12)} stroke={BP.card} strokeWidth={8} paintOrder="stroke">trung bình 20 phiên</text>
        <text x={50 + 8 * 76 + 26} y={base - 2.3 * k - 14} textAnchor="middle" fontSize={27} fontWeight={900} fill={BP.teal} opacity={on(frame, avgAt + 20)}>gấp 2,3 lần</text>
        <line x1={36} x2={974} y1={base} y2={base} stroke={BP.ink} strokeWidth={3} />
        <text x={REPORT_W - 24} y={488} textAnchor="end" fontSize={20} fontStyle="italic" fontWeight={600} fill={BP.muted}>Cột khối lượng minh họa</text>
      </svg>
    </div>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Khối lượng: mức độ tham gia" />
      <TwoCol
        left={<VolBars at={w("Bằng chứng thứ hai")} avgAt={w("Mốc hay dùng là")} />}
        right={
          <StepList
            size={26}
            gap={10}
            dimPast
            items={[
              { title: "Đang tăng hay đang giảm", at: w("Khối lượng đang tăng"), icon: BarChart3 },
              { title: "Phiên tăng so với phiên giảm", at: w("Phiên tăng và phiên giảm"), icon: ArrowLeftRight },
              { title: "Có tương xứng với biên độ giá", at: w("Khối lượng có tương xứng"), icon: Ruler },
              { title: "Phản ứng ở vùng giá quan trọng", at: w("Và ở những vùng giá"), icon: MapPin },
            ]}
          />
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const m = w("Một triệu cổ phiếu khớp lệnh");
  const box = (t: string, sub: string, color: string, at: number) => (
    <div style={{ ...card, flex: 1, padding: "24px 30px", textAlign: "center", borderTop: `8px solid ${color}`, opacity: on(frame, at) }}>
      <div style={{ fontFamily: BP.serif, fontSize: 46, fontWeight: 700, color }}>{t}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: BP.muted, marginTop: 4 }}>{sub}</div>
    </div>
  );
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Khối lượng không nói ai thắng" />
      <Full gap={26}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          {box("1 triệu", "cổ phiếu được mua", BP.teal, m)}
          <div style={{ fontSize: 70, fontWeight: 900, color: BP.ink, opacity: on(frame, m + 10) }}>=</div>
          {box("1 triệu", "cổ phiếu được bán", BP.loss, m + 14)}
        </div>
        <Row>
          <Note style={{ flex: 1 }} label="Khối lượng lớn, giá đi xa" icon={TrendingUp} at={w("Khối lượng lớn, giá tăng rộng")} lines={[{ t: "Giá tăng rộng, đóng cửa cao", at: w("Khối lượng lớn, giá tăng rộng") }, { t: "Bên mua có vẻ chủ động hơn", at: w("bên mua có vẻ chủ động"), b: "→" }]} />
          <Note style={{ flex: 1 }} label="Khối lượng lớn, giá đứng yên" icon={Scale} tone="ink" at={w("Khối lượng lớn mà giá")} lines={[{ t: "Hai bên đang giằng co", at: w("hai bên đang giằng co") }, { t: "Cần xem tiếp", at: w("và ta cần xem tiếp"), b: "→" }]} />
        </Row>
      </Full>
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const a = w("Một vùng đi ngang kéo dài");
  const b = w("Giá nhiều lần kiểm tra");
  const c = w("Còn sau một nhịp giảm mạnh");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Thời gian: bằng chứng hay bị quên" />
      <Full gap={24}>
        <StepList
          size={31}
          gap={16}
          items={[
            { title: "Vùng đi ngang kéo dài", text: "Có thể là quá trình tích lũy hoặc phân phối", at: a, icon: Clock },
            { title: "Nhiều lần về hỗ trợ mà không giảm sâu", text: "Có thể nguồn cung đang yếu đi", at: b, icon: Layers },
            { title: "Giảm mạnh rồi rất lâu mới hồi", text: "Có thể vì thiếu người muốn mua", at: c, icon: TrendingDown },
          ]}
        />
        <Quote at={w("Để ý chữ có thể")} tone="#B7791F" size={32} text="Để ý chữ “có thể”: thời gian gợi ý, không tự kết luận" />
      </Full>
    </>
  );
};

const BaChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => (
  <ChartCard bars={BA} width={REPORT_W} height={510} from={2} to={47} pMin={23.4} pMax={27} replay={46} zone={[24, 26.5]} {...p} />
);

const TESTS: [number, string][] = [[T.t1, "1,8 lần"], [T.t2, "1,1 lần"], [T.t3, "0,6 lần"]];

const S9: SceneRenderer = ({ cue, speechFrames }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const at = [w("Lần thứ nhất"), w("Lần thứ hai"), w("Lần thứ ba")];
  const r = w("Giá đi ngang khoảng tám tuần");
  const q = w("Bạn hãy dừng lại");
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Ba lần kiểm tra đáy" />
      <TwoCol
        left={
          <BaChart
            replay={ramp(frame, [[0, 9], [r, T.t1 - 1], [at[0] + 6, T.t1 + 1], [at[1] - 36, T.t1 + 7], [at[1] + 10, T.t2 + 1], [at[2] - 36, T.t2 + 7], [at[2] + 10, T.t3 + 1], [at[2] + 60, 46]])}
            range={on(frame, r)}
            highlight={Object.fromEntries(TESTS.map(([i], k) => [i, on(frame, at[k] + (k === 2 ? 0 : 0))]))}
            annotate={(s) => (
              <g>
                {TESTS.map(([i, t], k) => (
                  <g key={i}>
                    <Pill x={s.x(i)} y={s.y(23.7)} text={`lần ${k + 1}`} color={BP.ink} size={22} o={on(frame, at[k] + (k ? 14 : 8))} />
                    <Pill x={s.x(i)} y={s.plot.volTop + 24} text={t} color={BP.teal} size={21} o={on(frame, at[k] + 24)} />
                  </g>
                ))}
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Viết ba dòng" icon={BookOpen} tone="ink" at={q} lines={[{ t: "Giá nói gì?", at: w("giá nói gì"), b: "1" }, { t: "Khối lượng nói gì?", at: w("khối lượng nói gì"), b: "2" }, { t: "Thời gian nói gì?", at: w("và thời gian nói gì"), b: "3" }]} />
            <PauseAndTry at={w("và thời gian nói gì")} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự đọc" prompt="Ba bằng chứng nói gì?" />
          </>
        }
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const p = w("Giá nói: cả ba lần");
  const v = w("Khối lượng nói: mỗi lần");
  const t = w("Thời gian nói: chuyện này");
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Ghép ba bằng chứng" />
      <TwoCol
        left={
          <BaChart
            highlight={Object.fromEntries(TESTS.map(([i]) => [i, on(frame, p)]))}
            annotate={(s) => (
              <g>
                <polyline points={TESTS.map(([i]) => `${s.x(i)},${s.y(BA[i].l) + 12}`).join(" ")} fill="none" stroke={BP.teal} strokeWidth={6} strokeLinecap="round" opacity={on(frame, p + 10)} />
                <Pill x={s.x(18)} y={s.y(23.68)} text="đáy nhích lên dần" color={BP.teal} size={22} o={on(frame, p + 16)} />
                {TESTS.map(([i, l]) => <Pill key={i} x={s.x(i)} y={s.plot.volTop + 24} text={l} color={BP.ink} size={21} o={on(frame, v)} />)}
                <Pill x={s.x(28)} y={s.y(26.75)} text="tám tuần" color="#B7791F" size={24} o={on(frame, t)} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Ba bằng chứng" icon={Layers} at={p} lines={[{ t: "Giá: ba lần giữ trên 24", at: p, b: "✓" }, { t: "Khối lượng: nhỏ dần mỗi lần", at: v, b: "✓" }, { t: "Thời gian: lặp lại suốt tám tuần", at: t, b: "✓" }]} />
            <Note label="Giả thuyết" icon={CircleHelp} tone="ink" at={w("Ghép cả ba, ta có")} lines={[{ t: "Nguồn cung ở đáy có thể đang cạn dần", at: w("nguồn cung ở vùng đáy"), b: "?" }]} />
            <Quote at={w("Nhưng vẫn là giả thuyết")} tone="#B7791F" size={28} text="Chưa kết luận: giá chưa rời khỏi vùng" />
          </>
        }
      />
    </>
  );
};

const [S11, S12] = quizPair({
  question: "Một phiên giảm mạnh với khối lượng lớn có nghĩa là gì?",
  answer: "A",
  revealPhrase: "Đáp án là A",
  options: [
    { key: "A", text: "Còn tùy vị trí, bối cảnh và những phiên tiếp theo", ask: "A, còn tùy", why: "Một phiên chỉ là một dữ kiện", whyPhrase: "Một phiên giảm mạnh" },
    { key: "B", text: "Chắc chắn là phân phối", ask: "B, chắc chắn", why: "Có thể đúng, nếu ở vùng cao và giá tiếp tục yếu", whyPhrase: "Đáp án B có thể đúng" },
    { key: "C", text: "Chắc chắn là cao trào bán", ask: "C, chắc chắn", why: "Có thể đúng, nếu ở cuối đợt giảm và lực bán cạn dần", whyPhrase: "Đáp án C cũng có thể" },
  ],
});

const S13: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const a = w("Bên trái, sau đợt giảm dài");
  const b = w("Bên phải, sau đợt tăng dài");
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Mở tiếp hai biểu đồ đầu bài" />
      <Full>
        <TwoCharts
          left={{ bars: GIAM, ...winG, title: frame < a + 60 ? "Sau đợt giảm dài" : "Sau đợt giảm dài: giữ được", titleColor: BP.teal, highlight: { [D]: 1 }, replay: ramp(frame, [[0, D + 1], [a, D + 1], [a + 40, D + 2], [a + 130, 52]]), annotate: (s) => (
            <g>
              <Pill x={s.x(41)} y={s.y(39.2)} text="bật lên, giữ được" color={BP.teal} size={22} o={on(frame, a + 60)} />
              <Pill x={s.x(17)} y={s.y(33.2)} text="bán ra lần cuối?" color={BP.ink} size={23} o={on(frame, w("có thể là lúc nhiều người"))} />
            </g>
          ) }}
          right={{ bars: TANG, ...winT, title: frame < b + 70 ? "Sau đợt tăng dài" : "Sau đợt tăng dài: yếu dần", titleColor: BP.loss, highlight: { [D]: 1 }, replay: ramp(frame, [[0, D + 1], [b, D + 1], [b + 130, 52]]), annotate: (s) => (
            <g>
              <Pill x={s.x(42)} y={s.y(34.7)} text="hồi yếu, giảm tiếp" color={BP.loss} size={22} o={on(frame, b + 70)} />
              <Pill x={s.x(38)} y={s.y(26.8)} text="nguồn cung xuất hiện?" color={BP.ink} size={23} o={on(frame, w("có thể là dấu hiệu nguồn cung"))} />
            </g>
          ) }}
        />
      </Full>
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const ctx = useAppear(w("Còn bối cảnh quyết định"));
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Bối cảnh quyết định cách đọc" />
      <Full gap={22}>
        <Chips
          cols={3}
          height={112}
          zoom={1.02}
          chips={[
            { title: "Giá", text: "là bằng chứng", icon: ChartCandlestick, at: w("Giá là bằng chứng") },
            { title: "Khối lượng", text: "là bằng chứng", icon: BarChart3, at: w("Khối lượng là bằng chứng") },
            { title: "Thời gian", text: "là bằng chứng", icon: Clock, at: w("Thời gian là bằng chứng") },
          ]}
        />
        <div style={{ background: BP.ink, color: "#fff", borderRadius: 20, padding: "22px 34px", fontFamily: BP.serif, fontSize: 36, fontWeight: 700, ...ctx }}>
          <span style={{ color: "#FFD24A" }}>Bối cảnh</span> quyết định cách diễn giải
        </div>
        <Chips
          cols={3}
          height={164}
          chips={[
            { title: "Nằm ở đâu?", text: "Vùng cao hay vùng thấp", icon: MapPin, at: w("Phiên này nằm ở đâu"), tone: "ink" },
            { title: "Trước đó ra sao?", text: "Xu hướng đang tăng, giảm hay đi ngang", icon: TrendingUp, at: w("Trước đó xu hướng"), tone: "ink" },
            { title: "Sau đó thế nào?", text: "Những phiên tiếp theo phản ứng ra sao", icon: Search, at: w("Và những phiên tiếp theo"), tone: "ink" },
          ]}
        />
        <Quote at={w("Thiếu bối cảnh")} tone="#B7791F" size={27} text="Thiếu bối cảnh: nghe một câu nói mà không biết ai nói, lúc nào" style={{ padding: "12px 26px" }} />
      </Full>
    </>
  );
};

const S15 = mythScene([
  ["Khối lượng lớn ở phiên tăng luôn là tốt", "Xem giá có tiến xa tương xứng không, và phiên đó nằm ở đâu", "Hiểu nhầm thứ nhất", "Còn phải xem giá"],
  ["Khối lượng thấp là không ai quan tâm", "Khối lượng thấp khi giá về đáy vùng có thể là tin tốt: ít người còn muốn bán", "Hiểu nhầm thứ hai", "Khối lượng thấp khi giá"],
  ["Một phiên là đủ để kết luận", "Mỗi phiên chỉ giúp tin hơn, hoặc bớt tin, vào giả thuyết", "Hiểu nhầm thứ ba", "Mỗi phiên chỉ giúp"],
]);

const S16: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const find = w("Hãy tìm một phiên");
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Xem trên app" />
      <TwoCol
        left={
          <BaChart
            title="Biểu đồ giá, bên dưới là khối lượng"
            highlight={{ [T.t1]: on(frame, find) }}
            annotate={(s) => (
              <g>
                <Pill x={s.x(24)} y={s.y(26.75)} text="biểu đồ giá" color={BP.ink} size={23} o={on(frame, w("Phía trên là biểu đồ giá"))} />
                <Pill x={s.x(33)} y={s.plot.volTop + 26} text="cột khối lượng" color={BP.ink} size={23} o={on(frame, w("phía dưới là các cột"))} />
                <Pill x={s.x(T.t1) + 90} y={s.y(23.7)} text="cột cao hẳn" color={BP.teal} size={23} o={on(frame, find)} />
              </g>
            )}
          />
        }
        right={
          <>
            <AppPath steps={[{ label: "Phương pháp Wyckoff", at: w("bạn mở trang") }, { label: "Nhập một mã", at: w("và nhập một mã") }]} />
            <Note label="Hỏi theo thứ tự" icon={Search} at={w("Rồi hỏi theo đúng thứ tự")} lines={[{ t: "Đóng cửa ở đâu trong phiên?", at: w("giá đóng cửa ở đâu"), b: "1" }, { t: "Vùng cao hay vùng thấp?", at: w("phiên đó nằm ở vùng cao"), b: "2" }, { t: "Các phiên sau phản ứng ra sao?", at: w("và các phiên sau"), b: "3" }]} />
          </>
        }
      />
    </>
  );
};

const S17 = summaryScene([
  ["Đọc cùng nhau", "Giá, khối lượng và thời gian là ba loại bằng chứng", Layers, "Thứ nhất"],
  ["Khối lượng: mức tham gia", "Không tự cho biết bên nào thắng", Users, "Thứ hai"],
  ["Bối cảnh đổi ý nghĩa", "Cùng một phiên, vị trí khác thì đọc khác", MapPin, "Thứ ba"],
]);

const S18 = practiceScene({
  subtitle: "Phiên khối lượng lớn nhất, ghi bốn dòng",
  column: "Bằng chứng",
  rows: [
    ["Giá đóng cửa ở đâu", "Giá", "giá đóng cửa ở đâu"],
    ["Khối lượng so với xung quanh", "Khối lượng", "khối lượng so với"],
    ["Phiên đó nằm ở vùng nào", "Bối cảnh", "phiên đó nằm ở vùng"],
    ["Ba phiên sau diễn ra thế nào", "Thời gian", "và ba phiên sau"],
  ],
  path: [["Phương pháp Wyckoff", "bạn mở trang"], ["Mã DEMO", "nhập mã DEMO"], ["Biểu đồ", "rồi tìm trên biểu đồ"]],
  next: { label: "Bài sau · 1.4", text: "Ai tạo ra những cột khối lượng đó?", phrase: "Bài sau, ta đi ra", textPhrase: "ai tạo ra những cột" },
});

export const DayDu13 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.3",
  partNames: PARTS_WYCKOFF,
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 1, scene9: 2, scene10: 2, scene11: 3, scene12: 3, scene13: 4, scene14: 4, scene15: 4, scene16: 4, scene17: 5, scene18: 5 },
  host: {
    scene1: [["Bạn", "than_thien"], ["Cùng một cây nến", "hoai_nghi"], ["Muốn trả lời", "vui"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Nhà", "hoai_nghi"], ["Wyckoff gợi ý", "nghiem_tuc"], ["Người thám tử", "vui"]],
    scene4: [["Bằng", "nghiem_tuc"]],
    scene5: [["Hãy", "than_thien"], ["Nến bên phải", "lo_lang"], ["Nếu chỉ nhìn", "nghiem_tuc"]],
    scene6: [["Bằng", "nghiem_tuc"], ["Muốn biết", "than_thien"]],
    scene7: [["Có", "hoai_nghi"], ["Muốn biết bên nào", "nghiem_tuc"]],
    scene8: [["Bằng", "nghiem_tuc"], ["Để ý chữ", "than_thien"]],
    scene9: [["Giờ", "than_thien"], ["Lần thứ nhất", "nghiem_tuc"], ["Bạn hãy dừng", "hoai_nghi"]],
    scene10: [["Ta", "nghiem_tuc"], ["Ghép cả ba", "vui"], ["Nhưng vẫn là", "nghiem_tuc"]],
    scene11: [["Đến", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"], ["Sai ở hai chữ", "nghiem_tuc"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Bên phải", "lo_lang"], ["Cùng một phiên", "than_thien"]],
    scene14: [["Vì", "nghiem_tuc"], ["Thiếu bối cảnh", "hoai_nghi"]],
    scene15: [["Có", "nghiem_tuc"], ["Hiểu nhầm thứ hai", "hoai_nghi"], ["Mỗi phiên", "than_thien"]],
    scene16: [["Trên", "than_thien"], ["Chỉ cần ba câu", "vui"]],
    scene17: [["Tóm", "nghiem_tuc"]],
    scene18: [["Bài", "than_thien"], ["Bài sau", "hoai_nghi"], ["Hẹn gặp", "vui"]],
  },
  renderers: { scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10, scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17, scene18: S18 },
});
