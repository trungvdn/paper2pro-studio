import React from "react";
import {
  BookOpen,
  Brain,
  ChartCandlestick,
  CircleCheck,
  CircleHelp,
  CircleX,
  ClipboardList,
  Eye,
  Gavel,
  Layers,
  ListOrdered,
  RefreshCw,
  Route,
  Scale,
  Search,
  ShieldCheck,
  Tag,
  Target,
  Thermometer,
  TriangleAlert,
} from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson, clamp, useAppear } from "../../components/ban-phan-tich/BanPhanTich";
import { NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ColumnCards, LessonStrip, QuizBoard, StepList } from "../../components/ban-phan-tich/visuals2";
import type { Bar, Scales } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, RIGHT_W, Stack, TwoCol } from "../co-ban/Chuong2";
import { ChainRow, ChartCard as KitChartCard, Cue, Disclaimer, LESSONS_C1, Level, LoopRing, MythRow, PARTS_WYCKOFF, Pill, ScenarioCard, card, on, ramp } from "./dayDuKit";
import CHART from "../../../public/wyckoff/day-du-1-1/data/bieu-do.json";

/**
 * Khóa Phương pháp Wyckoff, bài 1.1 Mục đích của khóa học, bản giảng đầy đủ phong cách "Bàn phân tích".
 * Dàn ý `episodes/wyckoff/1-1.md`, lời đọc `scripts/wyckoff/day-du-1-1/`, giọng `public/wyckoff/day-du-1-1/`.
 * Composition `Wyckoff-day-du-1-1` (bản ngắn nền tối vẫn là `Wyckoff-1-1` trong `Chuong1.tsx`).
 * Biểu đồ là dữ liệu mô phỏng, sinh bằng `scripts/wyckoff/day-du-1-1/ohlcv.py`.
 */

const PAST = CHART.past as Bar[];
const FUTURE_A = [...PAST, ...(CHART.a as Bar[])];
const FUTURE_B = [...PAST, ...(CHART.b as Bar[])];
const { lo: LO, hi: HI, spring: SPRING, springLow: SPRING_LOW, breakA: BREAK_A, breakB: BREAK_B } = CHART.index;

// ---------- Hình riêng của khóa Wyckoff ----------

const ChartCard: React.FC<React.ComponentProps<typeof KitChartCard>> = (p) => <KitChartCard zone={[LO, HI]} {...p} />;

/** Biểu đồ mẫu của bài: quá khứ chung 60 phiên, cửa sổ từ phiên 22 (vào vùng đi ngang). */
const SampleChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => (
  <ChartCard bars={PAST} replay={60} width={REPORT_W} height={510} from={22} to={61} pMin={17.5} pMax={21.3} {...p} />
);

// ----- Sơ đồ tên gọi (cảnh 3) -----

const SCHEMA: [number, number][] = [
  [20, 95], [90, 170], [120, 150], [230, 330], [340, 185], [440, 300], [535, 210], [650, 352], [745, 235], [850, 150], [945, 222],
  [1040, 160], [1080, 178], [1180, 105], [1275, 195], [1380, 72], [1475, 200], [1545, 130], [1690, 330],
];

type NameTag = { x: number; y: number; name: string; vi: string; at: number; color: string; to?: [number, number] };

const NameSchema: React.FC<{ tags: NameTag[]; reveal: [number, number][]; zoneAt: number; rangeAt: number }> = ({ tags, reveal, zoneAt, rangeAt }) => {
  const frame = useCurrentFrame();
  const x = ramp(frame, reveal);
  const z = on(frame, zoneAt);
  const r = on(frame, rangeAt);
  const W = 1728;
  const H = 500;
  return (
    <div style={{ ...card, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fontFamily={BP.sans}>
        <defs>
          <clipPath id="schema-reveal">
            <rect x={0} y={0} width={x} height={H} />
          </clipPath>
        </defs>
        <text x={W - 24} y={H - 22} textAnchor="end" fontSize={20} fontStyle="italic" fontWeight={600} fill={BP.muted}>
          Sơ đồ minh họa, không phải giá thật
        </text>
        <rect x={225} y={185} width={550} height={145} rx={10} fill={BP.teal} fillOpacity={0.09 * r} stroke={BP.teal} strokeOpacity={0.55 * r} strokeWidth={3} strokeDasharray="12 9" />
        <text x={342} y={314} textAnchor="middle" fontSize={21} fontWeight={700} fill={BP.teal} opacity={r}>
          vùng đi ngang
        </text>
        <rect x={1140} y={100} width={440} height={108} rx={10} fill={BP.loss} fillOpacity={0.07 * z} stroke={BP.loss} strokeOpacity={0.7 * z} strokeWidth={3} strokeDasharray="12 9" />
        <g clipPath="url(#schema-reveal)">
          <polyline points={SCHEMA.map((p) => p.join(",")).join(" ")} fill="none" stroke={BP.ink} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        </g>
        {tags.map((t) => {
          const o = on(frame, t.at);
          return (
            <g key={t.name} opacity={o}>
              {t.to ? <circle cx={t.to[0]} cy={t.to[1]} r={11 + 5 * (1 - o)} fill={t.color} stroke={BP.card} strokeWidth={4} /> : null}
              <text x={t.x} y={t.y} textAnchor="middle" fontSize={27} fontWeight={900} fill={t.color} stroke={BP.card} strokeWidth={7} paintOrder="stroke">
                {t.name}
              </text>
              <text x={t.x} y={t.y + 30} textAnchor="middle" fontSize={23} fontWeight={600} fill={BP.muted} stroke={BP.card} strokeWidth={7} paintOrder="stroke">
                {t.vi}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ----- Vòng lặp tám bước (cảnh 7, 8) -----

const EIGHT = ["Dữ liệu thị\u00a0trường", "Cung và cầu", "Bằng chứng", "Giả thuyết", "Xác suất", "Quyết định", "Danh mục, rủi\u00a0ro", "Đánh giá lại"];

// ----- Dòng phân loại (cảnh 9, 10) -----

const STATEMENTS = ["Giá thủng đáy vùng 18,6", "Khối lượng gấp khoảng 2,6 lần", "Đây là một Spring", "Lực bán đã cạn"];

const StatementRow: React.FC<{ text: string; at: number; index: number }> = ({ text, at, index }) => {
  const a = useAppear(at, 12);
  return (
    <div style={{ ...card, borderRadius: 14, height: 62, display: "flex", alignItems: "center", gap: 16, padding: "0 20px", ...a }}>
      <div style={{ width: 38, height: 38, borderRadius: 19, background: BP.paperDeep, display: "grid", placeItems: "center", fontSize: 21, fontWeight: 900 }}>{index + 1}</div>
      <div style={{ flex: 1, fontSize: 28, fontWeight: 700 }}>{text}</div>
      <div style={{ fontSize: 30, fontWeight: 900, color: BP.faint }}>?</div>
    </div>
  );
};

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const frame = useCurrentFrame();
  const drop = cue("rồi một phiên thủng đáy", 5);
  const bounce = cue("và hôm sau bật trở lại", 8);
  const name = cue("chỗ này giống một Spring", 13);
  const replay = ramp(frame, [[0, 26], [drop - 4, SPRING], [drop + 26, SPRING + 1], [bounce, SPRING + 1], [bounce + 22, SPRING + 2], [name, 60]]);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Gọi đúng tên, rồi sao nữa?" />
      <TwoCol
        left={
          <SampleChart
            replay={replay}
            range={on(frame, cue("Giá đi ngang khoảng sáu tuần", 1.5))}
            annotate={(s) => (
              <g>
                <circle cx={s.x(SPRING)} cy={s.y(18.35)} r={48} fill="none" stroke={BP.loss} strokeWidth={5} opacity={on(frame, drop + 22)} />
                <Pill x={s.x(SPRING) - 128} y={s.y(18.0)} text="Spring?" color={BP.ink} size={30} o={on(frame, name)} />
              </g>
            )}
          />
        }
        right={
          <>
            <NoteCard label="Đã biết" icon={Tag} at={name}>
              <NoteLine at={name}>Tên gọi: giống một Spring</NoteLine>
            </NoteCard>
            <NoteCard label="Chưa biết" icon={CircleHelp} tone="loss" at={cue("Bạn sẽ làm gì", 17)}>
              <NoteLine at={cue("Bạn sẽ làm gì", 17)} bullet="?">
                Bạn sẽ làm gì?
              </NoteLine>
              <NoteLine at={cue("Bỏ vào bao nhiêu tiền", 18.5)} bullet="?">
                Bỏ vào bao nhiêu tiền?
              </NoteLine>
              <NoteLine at={cue("Và nếu sai thì khi nào dừng", 20)} bullet="?">
                Nếu sai thì khi nào dừng?
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S2: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Bài này học gì" />
    <Full gap={30}>
      <ColumnCards
        height={318}
        cards={[
          { title: "Tên gọi và quyết định", text: "Vì sao gọi đúng tên vẫn chưa phải là một quyết định", icon: Tag, at: cue("Một, giải thích", 2.5), tag: "1" },
          { title: "Tám bước", text: "Từ dữ liệu thị trường đến đánh giá lại", icon: ListOrdered, at: cue("Hai, kể được tám bước", 8), tag: "2" },
          { title: "Đặt câu hỏi", text: "Dùng các bước đó trước một biểu đồ", icon: CircleHelp, at: cue("Ba, dùng các bước đó", 12), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Chương 1 có bảy bài", 15)} current={0} lessons={LESSONS_C1} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const c = {
    sc: cue("Selling Climax là", 8),
    ar: cue("Automatic Rally là", 10.5),
    spring: cue("Spring là khi", 13),
    sos: cue("Sign of Strength là", 17),
    lps: cue("Last Point of Support là", 20),
    ut: cue("Upthrust là khi", 24),
    dist: cue("Còn Distribution là", 28),
  };
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Những cái tên bạn sẽ gặp" />
      <Full>
        <NameSchema
          zoneAt={c.dist}
          rangeAt={c.spring - 8}
          reveal={[[0, 20], [c.sc, 236], [c.ar, 346], [c.spring - 6, 540], [c.spring + 14, 656], [c.sos, 856], [c.lps, 951], [c.ut, 1386], [c.dist, 1550], [c.dist + 30, 1728]]}
          tags={[
            { x: 230, y: 382, name: "Selling Climax", vi: "cao trào bán", at: c.sc, color: BP.loss, to: [230, 330] },
            { x: 345, y: 122, name: "Automatic Rally", vi: "nhịp hồi tự động", at: c.ar, color: BP.teal, to: [340, 185] },
            { x: 650, y: 404, name: "Spring", vi: "xuyên thủng đáy rồi phục hồi", at: c.spring, color: BP.teal, to: [650, 352] },
            { x: 830, y: 84, name: "Sign of Strength", vi: "dấu hiệu sức mạnh", at: c.sos, color: BP.teal, to: [850, 150] },
            { x: 985, y: 276, name: "Last Point of Support", vi: "điểm hỗ trợ cuối cùng", at: c.lps, color: BP.teal, to: [945, 222] },
            { x: 1380, y: 30, name: "Upthrust", vi: "", at: c.ut, color: BP.loss, to: [1380, 72] },
            { x: 1360, y: 252, name: "Distribution", vi: "giai đoạn phân phối", at: c.dist, color: BP.loss },
          ]}
        />
      </Full>
      <UpthrustNote at={c.ut} />
    </>
  );
};

/** Nghĩa của Upthrust đặt bên phải nhãn (trên đỉnh không đủ chỗ cho dòng thứ hai). */
const UpthrustNote: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 96 + 1452, top: 262 + 8, fontSize: 23, fontWeight: 600, color: BP.muted, opacity: on(frame, at) }}>vượt kháng cự thất bại</div>
  );
};

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ba việc cần, nhưng chưa đủ" />
    <Full gap={24}>
      <ColumnCards
        height={286}
        cards={[
          { title: "Nhận diện mô hình", text: "Hình dạng của giá", icon: ChartCandlestick, at: cue("Thứ nhất, nhận diện", 5), tag: "1" },
          { title: "Xác định sự kiện", text: "Selling Climax, Spring, Upthrust...", icon: Tag, at: cue("Thứ hai, xác định", 7.5), tag: "2" },
          { title: "Phân loại giai đoạn", text: "Tích lũy, phân phối...", icon: Layers, at: cue("Thứ ba, phân loại", 10), tag: "3" },
        ]}
      />
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Đã trả lời" icon={CircleCheck} at={cue("Nhưng chúng cùng trả lời", 16)}>
            <NoteLine at={cue("đây là cái gì", 18)} bullet="✓">
              Đây là cái gì?
            </NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1.3 }}>
          <NoteCard label="Chưa trả lời" icon={CircleHelp} tone="loss" at={cue("Chúng chưa trả lời hai câu hỏi", 19)}>
            <NoteLine at={cue("tôi nên làm gì", 21)} bullet="?">
              Tôi nên làm gì?
            </NoteLine>
            <NoteLine at={cue("và khi nào thì tôi biết", 22.5)} bullet="?">
              Khi nào thì tôi biết mình sai?
            </NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue }) => {
  const frame = useCurrentFrame();
  const rows: { left: string; right: string; l: number; r: number }[] = [
    { left: "Nhiệt kế 39 độ: sốt", right: "\"Đây là Spring\"", l: cue("Nhiệt kế chỉ 39 độ", 2.5), r: cue("đây là Spring", 15.5) },
    { left: "Tìm nguyên nhân", right: "Có bằng chứng nào?", l: cue("Bác sĩ còn phải tìm nguyên nhân", 8), r: cue("bằng chứng nào", 19) },
    { left: "Cân nhắc các khả năng", right: "Có những khả năng nào?", l: cue("cân nhắc các khả năng", 10), r: cue("những khả năng nào", 20) },
    { left: "Chọn cách điều trị", right: "Làm gì, với bao nhiêu vốn?", l: cue("chọn cách điều trị", 11), r: cue("làm gì với bao nhiêu vốn", 21.5) },
    { left: "Hẹn ngày tái khám", right: "Điều gì khiến mình đổi ý?", l: cue("rồi hẹn ngày tái khám", 12), r: cue("và điều gì sẽ khiến mình đổi ý", 23) },
  ];
  const head: React.CSSProperties = { display: "flex", alignItems: "center", gap: 14, fontFamily: BP.serif, fontSize: 34, fontWeight: 700 };
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Gọi tên khác với quyết định" />
      <Full>
        <div style={{ ...card, padding: "18px 34px 16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, paddingBottom: 12, borderBottom: `2.5px solid ${BP.ink}` }}>
            <div style={head}>
              <Thermometer size={36} color={BP.teal} /> Đi khám bệnh
            </div>
            <div style={{ ...head, opacity: on(frame, cue("Với biểu đồ cũng vậy", 13.5)) }}>
              <ChartCandlestick size={36} color={BP.teal} /> Đọc biểu đồ
            </div>
          </div>
          {rows.map((r, i) => {
            const naming = i === 0;
            return (
              <div key={r.left} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, height: 82, alignItems: "center", borderTop: i ? `1.5px dashed ${BP.border}` : "none" }}>
                {[{ t: r.left, at: r.l }, { t: r.right, at: r.r }].map((c) => (
                  <div key={c.t} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 31, fontWeight: naming ? 700 : 800, opacity: on(frame, c.at), transform: `translateX(${(1 - on(frame, c.at)) * -14}px)` }}>
                    <div style={{ width: 152, flex: "none", padding: "5px 0", borderRadius: 9, textAlign: "center", fontSize: 19, fontWeight: 900, background: naming ? BP.paperDeep : BP.tealSoft, color: naming ? BP.muted : BP.teal }}>{naming ? "GỌI TÊN" : "QUYẾT ĐỊNH"}</div>
                    {c.t}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const long = cue("Khóa học phát triển chuỗi ngắn này", 17);
  const goal = useAppear(cue("mục tiêu của khóa học", 0.6));
  const l2 = useAppear(long);
  const l1 = useAppear(cue("Nếu chỉ dùng Wyckoff", 6));
  const label: React.CSSProperties = { fontSize: 21, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 };
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Mục tiêu của khóa học" />
      <Full gap={30}>
        <div style={{ background: BP.ink, color: "#fff", borderRadius: 22, padding: "28px 38px", display: "flex", alignItems: "center", gap: 28, boxShadow: "0 20px 44px rgba(20,36,58,0.25)", ...goal }}>
          <Target size={64} color="#FFD24A" strokeWidth={2.2} style={{ flex: "none" }} />
          <div style={{ fontFamily: BP.serif, fontSize: 40, fontWeight: 700, lineHeight: 1.28 }}>
            Xây dựng <span style={{ color: "#FFD24A" }}>tư duy ra quyết định</span> đầu tư dựa trên phương pháp Wyckoff
          </div>
        </div>
        <div style={l1}>
          <div style={{ ...label, color: BP.loss }}>Chỉ đọc biểu đồ: ba bước</div>
          <ChainRow
            tone={BP.loss}
            steps={["Phân tích biểu đồ giá", "Nhận diện mô hình", "Xác định sự kiện Wyckoff"]}
            at={[cue("phân tích biểu đồ giá", 9), cue("nhận diện mô hình", 11), cue("xác định sự kiện Wyckoff", 12.5)]}
            stopAt={cue("Rồi dừng lại ở đó", 14.5)}
          />
        </div>
        <div style={l2}>
          <div style={{ ...label, color: BP.teal }}>Hệ thống ra quyết định: tám bước</div>
          <ChainRow tone={BP.teal} steps={EIGHT} at={EIGHT.map((_, i) => long + 14 + i * 9)} hot={{ index: 2, at: cue("nhưng chỉ là một phần", 24) }} />
        </div>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const at = [cue("Bước một, dữ liệu", 3.5), cue("Bước hai, phân tích", 7.5), cue("Bước ba, thu thập", 12.5), cue("Bước bốn, xây dựng", 17), cue("Bước năm, đánh giá", 23)];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Năm bước đầu: để hiểu" />
      <TwoCol
        left={<LoopRing labels={EIGHT} kicker="Năm bước để hiểu" title={"Hệ thống ra quyết\u00a0định"} at={[...at, 1e6, 1e6, 1e6]} />}
        right={
          <StepList
            size={26}
            gap={9}
            dimPast
            items={[
              { title: "Dữ liệu thị trường", text: "Giá, khối lượng, lịch sử biến động", at: at[0] },
              { title: "Phân tích cung và cầu", text: "Lực bán, lực mua thay đổi ra sao", at: at[1] },
              { title: "Thu thập bằng chứng", text: "Có dấu hiệu của các sự kiện như Spring", at: at[2] },
              { title: "Xây dựng giả thuyết", text: "Các kịch bản, thường nhiều hơn một", at: at[3] },
              { title: "Đánh giá xác suất", text: "Kịch bản nào được ủng hộ nhiều hơn", at: at[4] },
            ]}
          />
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const at = [cue("Bước sáu, ra quyết định", 2.5), cue("Bước bảy, quản trị", 9), cue("Bước tám, đánh giá lại", 14)];
  const back = cue("Từ bước tám, ta quay về", 17);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Ba bước sau: để hành động" />
      <TwoCol
        left={<LoopRing labels={EIGHT} kicker="Ba bước để hành động" title={"Hệ thống ra quyết\u00a0định"} at={[-60, -60, -60, -60, -60, ...at]} backAt={back} />}
        right={
          <>
            <StepList
              size={29}
              gap={14}
              dimPast
              items={[
                { title: "Ra quyết định đầu tư", text: "Mua, bán, giữ, hoặc chờ thêm bằng chứng", at: at[0], tone: "ink", mark: "6" },
                { title: "Quản trị danh mục và rủi ro", text: "Bao nhiêu vốn, lỗ tối đa bao nhiêu", at: at[1], tone: "ink", mark: "7" },
                { title: "Đánh giá lại", text: "Khi có dữ liệu mới", at: at[2], tone: "ink", mark: "8" },
              ]}
            />
            <NoteCard label="Một vòng lặp" icon={RefreshCw} at={back}>
              <NoteLine at={cue("quyết định hôm nay luôn có thể", 21)} bullet="→">
                Có bằng chứng mới thì sửa quyết định cũ
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const S9: SceneRenderer = ({ cue, speechFrames }) => {
  const frame = useCurrentFrame();
  const drop = cue("Rồi một phiên giá xuống tới 17,9", 11);
  const vol = cue("với khối lượng gấp khoảng", 16);
  const back = cue("Phiên kế tiếp đóng cửa", 20);
  const list = cue("Bên phải có bốn câu", 25);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Nhìn thấy hay suy ra?" />
      <TwoCol
        left={
          <SampleChart
            range={on(frame, cue("Giá đi ngang giữa", 6))}
            highlight={{ [SPRING]: on(frame, drop), [SPRING + 1]: on(frame, back) }}
            annotate={(s) => (
              <g>
                <Pill x={s.x(24.6)} y={s.y(HI) - 24} text="20,4" color={BP.teal} o={on(frame, cue("Giá đi ngang giữa", 6))} />
                <Pill x={s.x(24.6)} y={s.y(LO) + 28} text="18,6" color={BP.teal} o={on(frame, cue("Giá đi ngang giữa", 6))} />
                <Pill x={s.x(SPRING) - 190} y={s.y(17.98)} text="thấp nhất 17,9 · đóng cửa 18,3" color={BP.loss} o={on(frame, drop)} size={22} />
                <Pill x={s.x(SPRING) - 118} y={s.plot.volTop + 24} text="≈ 2,6 lần TB 20 phiên" color={BP.ink} o={on(frame, vol)} size={20} />
                <Pill x={s.x(SPRING + 3)} y={s.y(20.05)} text="hôm sau 18,95" color={BP.teal} o={on(frame, back)} size={22} />
              </g>
            )}
          />
        }
        right={
          <Stack gap={12}>
            {STATEMENTS.map((t, i) => (
              <StatementRow key={t} index={i} text={t} at={list + i * 9} />
            ))}
            <PauseAndTry at={cue("Bạn hãy dừng lại", 32)} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự phân loại" prompt="Câu nào nhìn thấy, câu nào suy ra?" />
          </Stack>
        }
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const see = cue("Giá thủng đáy vùng", 1);
  const infer = cue("Còn đây là một Spring", 9);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và hai kịch bản" />
      <TwoCol
        left={
          <Stack gap={20}>
            <NoteCard label="Nhìn thấy" icon={Eye} at={see} style={{ height: 236, boxSizing: "border-box" }}>
              <NoteLine at={see} bullet="✓">
                {STATEMENTS[0]}
              </NoteLine>
              <NoteLine at={cue("khối lượng tăng vọt", 2.5)} bullet="✓">
                {STATEMENTS[1]} trung bình
              </NoteLine>
              <NoteLine at={cue("ai mở biểu đồ cũng đọc ra", 5)} bullet="→">
                Ai mở biểu đồ cũng đọc ra giống nhau
              </NoteLine>
            </NoteCard>
            <NoteCard label="Suy ra" icon={Brain} tone="ink" at={infer} style={{ height: 236, boxSizing: "border-box" }}>
              <NoteLine at={infer} bullet="?">
                {STATEMENTS[2]}
              </NoteLine>
              <NoteLine at={cue("lực bán đã cạn", 11)} bullet="?">
                {STATEMENTS[3]}
              </NoteLine>
              <NoteLine at={cue("có thể đúng, có thể sai", 13)} bullet="→">
                Có thể đúng, có thể sai
              </NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <ScenarioCard at={cue("Kịch bản A, đây là", 17)} tag="Kịch bản A" title="Spring thành công" text="Giá đi lên, vượt khỏi vùng" color={BP.teal} path="M6 70 L40 104 L72 66 L104 108 L128 146 L150 92 L176 76 L196 40 L222 14" />
            <ScenarioCard at={cue("Kịch bản B, Spring thất bại", 22)} tag="Kịch bản B" title="Spring thất bại" text="Lực bán quay lại, giá thủng đáy lần nữa" color={BP.loss} path="M6 70 L40 104 L72 66 L104 108 L128 146 L150 92 L172 80 L196 124 L222 162" />
          </>
        }
      />
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const frame = useCurrentFrame();
  const act = cue("Hành động hôm nay", 6);
  const ok = cue("Điều kiện xác nhận", 9);
  const no = cue("Điều kiện vô hiệu", 16);
  const cap = cue("Mức vốn", 21);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Viết thành một quyết định" />
      <TwoCol
        left={
          <SampleChart
            to={66}
            annotate={(s) => (
              <g>
                <Level s={s} price={HI} text="Xác nhận: đóng cửa trên 20,4" color={BP.teal} o={on(frame, ok, 16)} />
                <Level s={s} price={SPRING_LOW} text="Vô hiệu: đóng cửa dưới 17,9" color={BP.loss} o={on(frame, no, 16)} />
                <Pill x={s.x(62.3)} y={s.y(19.55) - 46} text="Hôm nay" color={BP.ink} size={22} o={on(frame, act)} />
              </g>
            )}
          />
        }
        right={
          <>
            <ReportCard
              title="Phiếu quyết định"
              subtitle="Ví dụ của một người thận trọng"
              column=""
              width={RIGHT_W}
              rowHeight={58}
              at={[0, act, ok, no, cap, cap + 40]}
              highlights={[
                { row: 1, from: act, to: ok },
                { row: 2, from: ok, to: no },
                { row: 3, from: no, to: cap },
                { row: 4, from: cap },
              ]}
              rows={[
                { label: "Giả thuyết chính", value: "Kịch bản A" },
                { label: "Hôm nay", value: "Chờ, chưa mua" },
                { label: "Xác nhận", value: "Trên 20,4, KL tăng" },
                { label: "Vô hiệu", value: "Dưới 17,9", minus: true },
                { label: "Vốn tối đa", value: "... % danh mục" },
                { label: "Lỗ chấp nhận", value: "... đồng" },
              ]}
            />
            <Disclaimer at={cue("không phải lời khuyên mua bán", 3)} />
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "An gọi đúng tên Spring và mua ngay bằng toàn bộ số tiền. An đã bỏ qua điều gì?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Tên tiếng Việt của sự kiện", at: cue("A, tên tiếng Việt", 10), why: "Thêm tên vẫn chưa biết khi nào mình sai" },
  { key: "B", text: "Giả thuyết ngược lại, xác suất, quản trị rủi ro", at: cue("B, giả thuyết ngược lại", 13), why: "An nhảy từ bước 3 sang bước 6" },
  { key: "C", text: "Thêm vài chỉ báo kỹ thuật nữa", at: cue("C, thêm vài chỉ báo", 17), why: "Thêm chỉ báo cũng chưa biết khi nào mình sai" },
  { key: "D", text: "Không bỏ qua gì cả, vì đã gọi đúng tên", at: cue("D, không bỏ qua", 20), why: "Hiểu nhầm mà bài này muốn sửa" },
];

const S12: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="B" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S13: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        dense
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="B"
        revealAt={cue("Đáp án là B", 0.2)}
        whyAt={{ B: cue("An nhảy thẳng", 1.5), A: cue("A và C không giải quyết", 14), C: cue("A và C không giải quyết", 14), D: cue("Còn D chính là", 21) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Áp dụng ----------

const HALF = (1728 - 28) / 2;

const S14: SceneRenderer = ({ cue }) => {
  const frame = useCurrentFrame();
  const a = cue("Bên trái, giá vượt", 8);
  const b = cue("Bên phải, giá quay đầu", 13);
  const same = cue("Hãy để ý phần trước vạch dọc", 19);
  const base = { width: HALF, height: 510, from: 34, to: 81, pMin: 16.1, pMax: 22.3 };
  const day = (s: Scales) => (
    <g opacity={on(frame, 12)}>
      <rect x={0} y={0} width={s.x(59.5)} height={s.plot.volTop + s.plot.volHeight} fill="#FFD24A" opacity={0.2 * on(frame, same)} />
      <line x1={s.x(59.5)} x2={s.x(59.5)} y1={0} y2={s.plot.volTop + s.plot.volHeight} stroke={BP.ink} strokeWidth={4} strokeDasharray="10 8" />
      <Pill x={s.x(59.5) - 116} y={24} text="Ngày quyết định" color={BP.ink} size={21} o={1} />
      <Pill x={s.x(47)} y={s.y(17.0)} text="Quá khứ giống hệt nhau" color="#8A6410" size={21} o={on(frame, same)} />
    </g>
  );
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Một quá khứ, hai tương lai" />
      <Full>
        <div style={{ display: "flex", gap: 28 }}>
          <ChartCard
            {...base}
            bars={FUTURE_A}
            title="Kịch bản A được củng cố"
            titleColor={BP.teal}
            replay={ramp(frame, [[0, 60], [a, 60], [a + 78, 80]])}
            annotate={(s) => (
              <g>
                {day(s)}
                <Pill x={s.x(BREAK_A + 6.5)} y={s.y(19.0)} text="vượt 20,4, KL tăng" color={BP.teal} size={21} o={on(frame, a + 34)} />
              </g>
            )}
          />
          <ChartCard
            {...base}
            bars={FUTURE_B}
            title="Kịch bản B: Spring thất bại"
            titleColor={BP.loss}
            replay={ramp(frame, [[0, 60], [b, 60], [b + 78, 80]])}
            annotate={(s) => (
              <g>
                {day(s)}
                <Level s={s} price={SPRING_LOW} text="" color={BP.loss} o={on(frame, b + 34)} />
                <Pill x={s.x(BREAK_B + 3)} y={s.y(20.95)} text="đóng cửa dưới 17,9" color={BP.loss} size={21} o={on(frame, b + 40)} />
              </g>
            )}
          />
        </div>
      </Full>
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const frame = useCurrentFrame();
  const one = cue("Người chỉ gọi tên đã mua", 2.5);
  const two = cue("Người có quy trình thì đã viết", 12);
  const cost = cue("Còn nếu rơi vào bên trái", 21);
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Hai người, hai cách phản ứng" />
      <TwoCol
        left={
          <ChartCard
            bars={FUTURE_B}
            width={REPORT_W}
            height={510}
            from={42}
            to={81}
            pMin={16.1}
            pMax={21.1}
            title="Kịch bản B: Spring thất bại"
            titleColor={BP.loss}
            replay={80}
            annotate={(s) => (
              <g>
                <Pill x={s.x(59)} y={s.y(20.65)} text="mua vì tin chắc" color={BP.ink} size={22} o={on(frame, one)} />
                <Level s={s} price={SPRING_LOW} text="Vô hiệu: 17,9" color={BP.loss} o={on(frame, two, 16)} below />
                <circle cx={s.x(BREAK_B)} cy={s.y(17.85)} r={24} fill="none" stroke={BP.loss} strokeWidth={5} opacity={on(frame, cue("đóng cửa dưới 17,9 là giả thuyết sai", 15))} />
                <Pill x={s.x(BREAK_B + 5)} y={s.y(18.95)} text="biết mình sai" color={BP.loss} size={22} o={on(frame, cue("đóng cửa dưới 17,9 là giả thuyết sai", 15))} />
              </g>
            )}
          />
        }
        right={
          <Stack gap={14}>
            <NoteCard label="Chỉ gọi tên" icon={Tag} tone="loss" at={one} style={{ padding: "16px 24px" }}>
              <NoteLine at={cue("họ không có sẵn điều kiện", 7)}>Không có sẵn điều kiện để dừng</NoteLine>
              <NoteLine at={cue("nên rất dễ giữ tiếp", 9)}>Dễ giữ tiếp và hy vọng</NoteLine>
            </NoteCard>
            <NoteCard label="Có quy trình" icon={ListOrdered} at={two} style={{ padding: "16px 24px" }}>
              <NoteLine at={cue("đã viết từ trước", 13)}>Đã viết trước điều kiện vô hiệu</NoteLine>
              <NoteLine at={cue("Họ không đoán giỏi hơn", 17)}>Không đoán giỏi hơn, chỉ nhận ra sai sớm hơn</NoteLine>
            </NoteCard>
            <NoteCard label="Cái giá của việc chờ" icon={Scale} tone="ink" at={cost} style={{ padding: "16px 24px" }}>
              <NoteLine at={cue("người chờ xác nhận sẽ phải mua", 23)}>Nếu là kịch bản A, phải mua ở giá cao hơn</NoteLine>
            </NoteCard>
          </Stack>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Áp dụng" title="Ba hiểu nhầm thường gặp" />
    <Full gap={24}>
      <MythRow at={cue("Hiểu nhầm thứ nhất", 3)} truthAt={cue("Thực ra là để", 6)} myth="Học Wyckoff để đoán trúng giá" truth="Để ra quyết định tốt hơn mỗi khi có bằng chứng mới" />
      <MythRow at={cue("Hiểu nhầm thứ hai", 10)} truthAt={cue("Không có phương pháp nào", 13.5)} myth="Đủ tám bước thì chắc chắn có lãi" truth="Không phương pháp nào đảm bảo lợi nhuận, đúng quy trình vẫn có lúc lỗ" />
      <MythRow at={cue("Hiểu nhầm thứ ba", 18.5)} truthAt={cue("Vẫn cần chứ", 21)} myth="Không cần học tên sự kiện nữa" truth="Vẫn cần, để mô tả bằng chứng gọn và thống nhất" />
    </Full>
  </>
);

const S17: SceneRenderer = ({ cue }) => {
  const frame = useCurrentFrame();
  const tab = cue("Hãy mở tab Kịch bản", 16);
  const dirs = [
    { name: "Tăng giá", color: BP.teal, at: cue("tăng giá, đi ngang", 19) },
    { name: "Đi ngang", color: "#B7791F", at: cue("đi ngang và giảm giá", 20) },
    { name: "Giảm giá", color: BP.loss, at: cue("và giảm giá", 21) },
  ];
  const fields = [
    { name: "Bằng chứng hiện tại", icon: Search, at: cue("Mỗi hướng ghi bằng chứng", 22.5) },
    { name: "Điều kiện xác nhận", icon: CircleCheck, at: cue("điều kiện xác nhận", 24.5) },
    { name: "Điều kiện vô hiệu", icon: TriangleAlert, at: cue("và điều kiện vô hiệu", 26) },
  ];
  const purposes = [
    { t: "Đọc thị trường", at: cue("Hệ thống giúp bạn đọc thị trường", 6) },
    { t: "Đánh giá các kịch bản", at: cue("đánh giá các kịch bản", 8) },
    { t: "Hỗ trợ quyết định phân bổ vốn", at: cue("hỗ trợ quyết định phân bổ", 9.5) },
  ];
  const board = useAppear(tab);
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Quy trình này trên app" />
      <Full gap={20}>
        <div style={{ display: "flex", gap: 18 }}>
          {purposes.map((p) => (
            <div key={p.t} style={{ ...card, borderRadius: 14, flex: 1, height: 70, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 28, fontWeight: 800, opacity: on(frame, p.at) }}>
              <ShieldCheck size={32} color={BP.teal} strokeWidth={2.4} /> {p.t}
            </div>
          ))}
        </div>
        <AppPath steps={[{ label: "Phương pháp Wyckoff", at: cue("Khi mở một mã", 11) }, { label: "Mở một mã", at: cue("Khi mở một mã", 11) + 6 }, { label: "Tab Kịch bản", at: tab }]} />
        <div style={{ ...card, padding: "16px 24px 14px", ...board }}>
          <div style={{ display: "flex", gap: 20 }}>
            {dirs.map((d) => (
              <div key={d.name} style={{ flex: 1, borderRadius: 14, border: `2px solid ${BP.border}`, borderTop: `8px solid ${d.color}`, padding: "12px 20px 14px", opacity: interpolate(on(frame, d.at), [0, 1], [0.25, 1]) }}>
                <div style={{ fontFamily: BP.serif, fontSize: 32, fontWeight: 700, color: d.color }}>{d.name}</div>
                {fields.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.name} style={{ display: "flex", alignItems: "center", gap: 12, height: 50, marginTop: 6, fontSize: 25, fontWeight: 700, opacity: on(frame, f.at) }}>
                      <Icon size={26} color={d.color} strokeWidth={2.5} /> {f.name}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 18, fontStyle: "italic", color: BP.muted, marginTop: 10 }}>Hình vẽ lại bố cục tab Kịch bản, không phải ảnh chụp màn hình.</div>
        </div>
      </Full>
    </>
  );
};

// ---------- Phần 6. Tóm tắt ----------

const S18: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={410}
        cards={[
          { title: "Tên gọi chưa đủ", text: "Cần gọi đúng tên, nhưng cái tên chưa nói phải làm gì", icon: Tag, at: cue("Thứ nhất", 2), tag: "1" },
          { title: "Vòng lặp tám bước", text: "Năm bước để hiểu, ba bước để hành động, rồi quay lại từ đầu", icon: RefreshCw, at: cue("Thứ hai", 8), tag: "2" },
          { title: "Viết trước khi làm", text: "Ít nhất hai kịch bản và một điều kiện cho biết mình sai", icon: Gavel, at: cue("Thứ ba", 15), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const next = cue("Bài sau, ta trả lời", 24);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Ghi ra giấy năm dòng"
            column="Loại"
            rowHeight={64}
            at={[cue("hai điều bạn nhìn thấy", 10), cue("hai điều bạn nhìn thấy", 10) + 10, cue("một điều bạn suy ra", 12), cue("một kịch bản ngược lại", 13.5), cue("và một điều kiện vô hiệu", 15)]}
            rows={[
              { label: "Điều nhìn thấy thứ nhất", value: "Quan sát" },
              { label: "Điều nhìn thấy thứ hai", value: "Quan sát" },
              { label: "Một điều suy ra", value: "Suy đoán" },
              { label: "Một kịch bản ngược lại", value: "Suy đoán" },
              { label: "Một điều kiện vô hiệu", value: "Quyết định", total: true },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app Paper2Pro", 1.5)}>
              <AppPath
                steps={[
                  { label: "Phương pháp Wyckoff", at: cue("bạn mở trang", 3) },
                  { label: "Mã DEMO", at: cue("nhập mã DEMO", 5) },
                  { label: "Tab Kịch bản", at: cue("rồi chọn tab Kịch bản", 7) },
                ]}
              />
            </NoteCard>
            <NoteCard label="Bài sau · 1.2" icon={BookOpen} at={next}>
              <NoteLine at={cue("vì sao mô hình nhìn rất đẹp", 27)} bullet="?">
                Vì sao mô hình rất đẹp mà vẫn thất bại?
              </NoteLine>
            </NoteCard>
            <Disclaimer at={next + 20} />
          </>
        }
      />
    </>
  );
};

export const DayDu11 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.1",
  partNames: PARTS_WYCKOFF,
  parts: {
    scene1: 0, scene2: 0,
    scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 1,
    scene9: 2, scene10: 2, scene11: 2,
    scene12: 3, scene13: 3,
    scene14: 4, scene15: 4, scene16: 4, scene17: 4,
    scene18: 5, scene19: 5,
  },
  host: {
    scene1: [["Bạn", "than_thien"], ["Nhưng gọi tên xong", "hoai_nghi"], ["Chào mừng", "vui"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Wyckoff", "than_thien"], ["Selling Climax", "nghiem_tuc"], ["Chương 5", "vui"]],
    scene4: [["Hiện", "nghiem_tuc"], ["Nhưng chúng cùng", "hoai_nghi"]],
    scene5: [["Hãy", "than_thien"], ["Nhưng sốt", "hoai_nghi"], ["Với biểu đồ", "nghiem_tuc"]],
    scene6: [["Vì", "nghiem_tuc"], ["Rồi dừng lại", "hoai_nghi"], ["Khóa học phát triển", "vui"]],
    scene7: [["Năm", "nghiem_tuc"]],
    scene8: [["Ba", "nghiem_tuc"], ["Chờ thêm bằng chứng", "than_thien"], ["Quy trình này", "vui"]],
    scene9: [["Giờ", "than_thien"], ["Rồi một phiên", "bat_ngo"], ["Phiên kế tiếp", "nghiem_tuc"], ["Câu nào là", "hoai_nghi"]],
    scene10: [["Đáp", "vui"], ["Còn đây là", "hoai_nghi"], ["Từ đó ta viết", "nghiem_tuc"], ["Người chỉ gọi tên", "lo_lang"]],
    scene11: [["Bây", "nghiem_tuc"], ["Điều quan trọng", "than_thien"]],
    scene12: [["Đến", "vui"], ["An đã bỏ qua", "hoai_nghi"]],
    scene13: [["Đáp", "vui"], ["An chưa viết", "lo_lang"], ["Còn D", "nghiem_tuc"]],
    scene14: [["Giờ", "nghiem_tuc"], ["Bên phải", "lo_lang"], ["Hãy để ý", "nghiem_tuc"], ["Cái tên không", "hoai_nghi"]],
    scene15: [["Giả", "nghiem_tuc"], ["Khi giá thủng", "lo_lang"], ["Người có quy trình", "than_thien"], ["Đó là cái giá", "nghiem_tuc"]],
    scene16: [["Có", "nghiem_tuc"], ["Hiểu nhầm thứ hai", "hoai_nghi"], ["Vẫn cần chứ", "than_thien"]],
    scene17: [["Quy", "than_thien"], ["Hãy mở tab", "nghiem_tuc"], ["Hệ thống trình bày", "than_thien"]],
    scene18: [["Tóm", "nghiem_tuc"]],
    scene19: [["Bài", "than_thien"], ["Bài sau", "hoai_nghi"], ["Hẹn gặp", "vui"]],
  },
  renderers: {
    scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10,
    scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17, scene18: S18, scene19: S19,
  },
});
