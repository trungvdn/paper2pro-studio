import React from "react";
import { Activity, ArrowDownUp, BadgeCheck, Brain, Clock, CloudRain, Droplets, FileText, Gauge, Layers, Lightbulb, ListChecks, PieChart, Search, Shapes, ShieldAlert, Tag, TrendingUp, TriangleAlert, Users } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson, useAppear } from "../../components/ban-phan-tich/BanPhanTich";
import { PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, StepList } from "../../components/ban-phan-tich/visuals2";
import type { Bar } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, RIGHT_W, TwoCol } from "../co-ban/Chuong2";
import { ChainRow, ChartCard, Disclaimer, Level, Note, PARTS_WYCKOFF, Pill, Quote, SketchCard, card, goalsScene, mythScene, on, practiceScene, quizPair, ramp, strict, summaryScene, Row, Chips } from "./dayDuKit";
import DATA from "../../../public/wyckoff/day-du-1-2/data/bieu-do.json";

/**
 * Khóa Phương pháp Wyckoff, bài 1.2 Vì sao nhận diện mô hình là chưa đủ, bản giảng đầy đủ.
 * Dàn ý `episodes/wyckoff/1-2.md`, lời đọc `scripts/wyckoff/day-du-1-2/`, biểu đồ mô phỏng `scripts/wyckoff/day-du/ohlcv_chuong1.py`.
 */

const HAI = DATA.haiDay.bars as Bar[];
const H = DATA.haiDay.at;
const VUOT = DATA.vuot.bars as Bar[];
const V = DATA.vuot.at;

const S1: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const d1 = w("tạo một đáy ở 22");
  const d2 = w("rồi tạo đáy thứ hai");
  const up = w("Sau đó giá vượt 24,3");
  const buy = w("Nhiều người sẽ mua ở đây");
  const fail = w("Nhưng vài phiên sau");
  return (
    <>
      <BpTitle kicker="Mở bài" title="Hai đáy rất đẹp, rồi thất bại" />
      <TwoCol
        left={
          <ChartCard
            bars={HAI}
            width={REPORT_W}
            height={510}
            from={-2}
            to={62}
            pMin={20.8}
            pMax={26.9}
            replay={ramp(frame, [[0, 8], [d1 + 12, H.day1 + 1], [d2, H.day1 + 12], [d2 + 34, H.day2 + 1], [up + 24, H.vuot + 1], [buy, H.tin + 1], [fail, H.tin + 1], [fail + 100, 61]])}
            annotate={(s) => (
              <g>
                <Level s={s} price={24.3} text="" color={BP.teal} o={on(frame, up, 14)} />
                <Pill x={s.x(H.day1)} y={s.y(21.45)} text="đáy 1: 22,0" color={BP.ink} size={22} o={on(frame, d1 + 12)} />
                <Pill x={s.x(H.day2)} y={s.y(21.45)} text="đáy 2: 22,1" color={BP.ink} size={22} o={on(frame, d2 + 34)} />
                <Pill x={s.x(H.vuot) - 20} y={s.y(25.4)} text="vượt 24,3" color={BP.teal} size={22} o={on(frame, up + 20)} />
                <Pill x={s.x(54)} y={s.y(24.95)} text="quay đầu" color={BP.loss} size={22} o={on(frame, fail + 30)} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Theo sách" icon={FileText} at={up} lines={[{ t: "Đủ hai đáy, vượt đường nối đỉnh", at: up, b: "✓" }, { t: "Nhiều người mua ở đây", at: buy, b: "→" }]} />
            <Note label="Thực tế" icon={TriangleAlert} tone="loss" at={fail} lines={[{ t: "Quay đầu, thủng cả hai đáy", at: w("rồi thủng luôn cả hai đáy"), b: "✕" }]} />
            <Quote at={w("Vậy mô hình sai")} tone={BP.ink} text="Mô hình sai, hay cách ta dùng nó sai?" />
          </>
        }
      />
    </>
  );
};

const S2 = goalsScene(1, [
  ["Vì sao thất bại", "Mô hình đẹp vẫn có thể cho kết quả ngược lại", Shapes, "Một, giải thích"],
  ["Thành giả thuyết", "Biến kết luận thành thứ kiểm tra được", Lightbulb, "Hai, biến một mô hình"],
  ["Năm câu hỏi", "Của người quản lý danh mục, trước khi bỏ tiền", ListChecks, "Ba, đặt được năm câu hỏi"],
], "Ở bài trước");

const S3: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const name = w("hai câu đầu là gọi tên");
  const guess = w("ba câu sau là đoán giá");
  const miss = w("Không câu nào hỏi");
  const qs = [
    { t: "Đây có phải là Spring không?", at: w("Đây có phải là Spring không") },
    { t: "Đang tích lũy hay phân phối?", at: w("Cổ phiếu đang tích lũy") },
    { t: "Có nên mua ngay bây giờ không?", at: w("Có nên mua ngay") },
    { t: "Giá có tiếp tục tăng không?", at: w("Giá có tiếp tục tăng") },
    { t: "Khi nào nên bán?", at: w("Và khi nào nên bán") },
  ];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Những câu hỏi quen thuộc" />
      <TwoCol
        left={
          <div style={{ ...card, padding: "14px 30px" }}>
            {qs.map((q, i) => {
              const t = i < 2 ? on(frame, name) : on(frame, guess);
              const color = i < 2 ? BP.teal : BP.loss;
              return (
                <div key={q.t} style={{ display: "flex", alignItems: "center", gap: 20, height: 94, borderTop: i ? `1.5px dashed ${BP.border}` : "none", opacity: on(frame, q.at) }}>
                  <div style={{ width: 46, height: 46, borderRadius: 23, background: BP.paperDeep, display: "grid", placeItems: "center", fontSize: 25, fontWeight: 900 }}>{i + 1}</div>
                  <div style={{ flex: 1, fontSize: 32, fontWeight: 700 }}>{q.t}</div>
                  <div style={{ padding: "7px 18px", borderRadius: 10, fontSize: 21, fontWeight: 900, background: i < 2 ? BP.tealSoft : BP.lossSoft, color, opacity: t }}>{i < 2 ? "GỌI TÊN" : "ĐOÁN GIÁ"}</div>
                </div>
              );
            })}
          </div>
        }
        right={<Note label="Chưa ai hỏi" icon={Search} tone="ink" at={miss} lines={[{ t: "Tôi có bằng chứng gì?", at: w("tôi có bằng chứng gì"), b: "?" }, { t: "Nếu tôi sai thì sao?", at: w("và nếu tôi sai thì sao"), b: "?" }]} />}
      />
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const l1 = w("Thấy vai đầu vai");
  const l2 = w("Thấy hai đáy");
  const label: React.CSSProperties = { fontSize: 21, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 };
  const a1 = useAppear(l1);
  const a2 = useAppear(l2);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Lối đi ba bước" />
      <Full gap={22}>
        <ChainRow tone={BP.ink} steps={["Nhận diện mô hình", "Dự đoán diễn biến giá", "Thực hiện giao dịch"]} at={[w("Nhận diện mô hình"), w("dự đoán diễn biến giá"), w("rồi thực hiện giao dịch")]} />
        <div style={a1}>
          <div style={{ ...label, color: BP.loss }}>Ví dụ 1</div>
          <ChainRow tone={BP.loss} steps={["Vai đầu vai", "Dự đoán giá giảm", "Bán"]} at={[l1, w("thì dự đoán giá giảm"), w("nên bán")]} />
        </div>
        <div style={a2}>
          <div style={{ ...label, color: BP.teal }}>Ví dụ 2</div>
          <ChainRow tone={BP.teal} steps={["Hai đáy", "Dự đoán giá tăng", "Mua"]} at={[l2, w("thì dự đoán giá tăng"), w("nên mua")]} />
        </div>
        <Quote at={w("Ở giữa không có chỗ nào")} tone="#B7791F" size={30} text="Ở giữa không có chỗ dừng lại để hỏi: khả năng còn lại là gì?" />
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bốn cách một mô hình thất bại" />
      <Full gap={12}>
        <div style={{ display: "flex", gap: 22 }}>
          <SketchCard height={478} at={w("Một, mô hình hai đáy")} tag="1" color={BP.loss} title="Hai đáy rồi thủng" text="Áp lực bán vẫn còn lớn" path="M10 30 L70 130 L125 60 L180 130 L225 66 L262 96 L330 180" />
          <SketchCard height={478} at={w("Hai, mô hình vai đầu vai")} tag="2" color={BP.teal} title="Vai đầu vai không giảm" text="Mô hình hiện ra, giá không giảm như dự kiến" path="M8 150 L50 88 L84 122 L140 40 L190 122 L232 84 L262 124 L330 30" />
          <SketchCard height={478} at={w("Ba, cổ phiếu vượt kháng cự")} tag="3" color={BP.loss} band={[60, 130]} title="Vượt rồi quay lại" text="Vượt kháng cự, nhanh chóng trở về vùng" path="M8 70 L50 122 L96 66 L142 124 L188 70 L226 26 L262 38 L300 92 L332 118" />
          <SketchCard height={478} at={w("Bốn, trong một xu hướng tăng")} tag="4" color={BP.teal} title="Giảm mạnh, vẫn tăng" text="Phiên giảm mạnh chưa chắc là phân phối" path="M8 168 L70 118 L104 134 L160 74 L180 132 L230 84 L268 98 L332 26" />
        </div>
        <Foot at={w("Một, mô hình hai đáy")} />
      </Full>
    </>
  );
};

const Foot: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  return <div style={{ fontSize: 20, fontStyle: "italic", fontWeight: 600, color: BP.muted, opacity: on(frame, at) }}>Đường phác minh họa, không phải giá thật.</div>;
};

const S6: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const rain = w("Hãy nghĩ tới dự báo thời tiết");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vì sao mô hình không đảm bảo" />
      <TwoCol
        left={
          <Chips
            cols={2}
            height={236}
            zoom={1.12}
            chips={[
              { title: "Lực cung", text: "Bao nhiêu người muốn bán, ở giá nào", icon: ArrowDownUp, at: w("lực cung") },
              { title: "Lực cầu", text: "Bao nhiêu người sẵn sàng mua", icon: TrendingUp, at: w("lực cầu") },
              { title: "Thanh khoản", text: "Mua bán có dễ dàng không", icon: Droplets, at: w("thanh khoản") },
              { title: "Hành vi người tham gia", text: "Sợ hãi, hưng phấn, chờ đợi", icon: Users, at: w("và hành vi của những người") },
            ]}
          />
        }
        right={
          <>
            <Note label="Mô hình" icon={Shapes} tone="ink" at={w("Vì mô hình chỉ là dấu vết")} lines={[{ t: "Dấu vết của những gì đã xảy ra", at: w("Vì mô hình chỉ là dấu vết") }]} />
            <Note label="Như dự báo thời tiết" icon={CloudRain} at={rain} lines={[{ t: "Mây đen: dấu hiệu tốt để đoán mưa", at: w("Mây đen là dấu hiệu tốt") }, { t: "Mây đen chưa phải là mưa", at: w("Chỉ là mây đen") }]} />
            <Quote at={w("nó cho ta một khả năng")} tone={BP.teal} size={30} text="Một khả năng, không phải một lời hứa" />
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const a = w("Dùng như một kết luận");
  const b = w("Dùng như một giả thuyết");
  const both = w("Cùng một hình vẽ");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Kết luận hay giả thuyết" />
      <Full gap={26}>
        <Row>
          <Note style={{ flex: 1 }} label="Dùng như kết luận" icon={BadgeCheck} tone="loss" at={a} lines={[{ t: "Đây là hai đáy", at: w("đây là hai đáy") }, { t: "Giá sẽ tăng", at: w("giá sẽ tăng") }, { t: "Mua thôi", at: w("mua thôi") }]} />
          <Note style={{ flex: 1.25 }} label="Dùng như giả thuyết" icon={Lightbulb} at={b} lines={[{ t: "Đây có thể là hai đáy", at: w("đây có thể là hai đáy") }, { t: "Cần xem thêm điều gì để tin hơn?", at: w("tôi cần xem thêm điều gì"), b: "?" }, { t: "Điều gì cho tôi biết mình nhầm?", at: w("và điều gì sẽ cho tôi biết"), b: "?" }]} />
        </Row>
        <Row>
          <Quote style={{ flex: 1 }} at={both} who="Thêm thứ nhất" tone={BP.teal} text="Bằng chứng cần kiểm tra" />
          <Quote style={{ flex: 1 }} at={w("và điều kiện để bỏ cuộc")} who="Thêm thứ hai" tone={BP.teal} text="Điều kiện để bỏ cuộc" />
        </Row>
      </Full>
    </>
  );
};

const FIVE = ["Bằng chứng", "Giả thuyết", "Độ tin cậy", "Phân bổ vốn", "Điều kiện vô hiệu"];

const S8: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Năm câu hỏi của nhà quản lý danh mục" />
      <TwoCol
        left={
          <StepList
            size={26}
            gap={6}
            dimPast
            items={[
              { title: FIVE[0], text: "Thị trường cho thấy gì về cung, cầu, dòng tiền?", at: w("Câu một, bằng chứng"), icon: Search },
              { title: FIVE[1], text: "Kịch bản nào có nhiều bằng chứng ủng hộ nhất?", at: w("Câu hai, giả thuyết"), icon: Lightbulb },
              { title: FIVE[2], text: "Tôi tin giả thuyết này tới mức nào?", at: w("Câu ba, độ tin cậy"), icon: Gauge },
              { title: FIVE[3], text: "Tăng, giảm hay giữ nguyên tỷ trọng?", at: w("Câu bốn, phân bổ vốn"), icon: PieChart },
              { title: FIVE[4], text: "Diễn biến nào chứng minh giả thuyết không còn đúng?", at: w("Câu năm, điều kiện vô hiệu"), icon: ShieldAlert },
            ]}
          />
        }
        right={<Quote at={w("không câu nào bắt họ phải")} tone={BP.teal} who="Để ý" text="Không câu nào bắt họ phải đoán trúng" />}
      />
    </>
  );
};

const VuotChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => (
  <ChartCard bars={VUOT} width={REPORT_W} height={510} from={4} to={49} pMin={29.2} pMax={34} replay={V.vuot + 1} zone={[30, 32.5]} {...p} />
);

const S9: SceneRenderer = ({ cue, speechFrames }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const r = w("Giá đi ngang khoảng bảy tuần");
  const up = w("Hôm nay, giá đóng cửa ở 33");
  const vol = w("với khối lượng gấp khoảng 1,8");
  const q = w("Còn bạn, hãy dừng lại");
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Một cú vượt kháng cự" />
      <TwoCol
        left={
          <VuotChart
            range={on(frame, r)}
            replay={ramp(frame, [[0, 14], [r + 70, V.vuot], [up, V.vuot], [up + 24, V.vuot + 1]])}
            highlight={{ [V.vuot]: on(frame, up + 24) }}
            annotate={(s) => (
              <g>
                <Pill x={s.x(7.2)} y={s.y(32.5) - 24} text="32,5" color={BP.teal} size={22} o={on(frame, r)} />
                <Pill x={s.x(26)} y={s.y(30) + 26} text="30,0" color={BP.teal} size={22} o={on(frame, r)} />
                <Pill x={s.x(V.vuot) - 130} y={s.y(33.25)} text="đóng cửa 33,0" color={BP.ink} size={22} o={on(frame, up + 20)} />
                <Pill x={s.x(V.vuot) - 128} y={s.plot.volTop + 24} text="≈ 1,8 lần trung bình" color={BP.ink} size={20} o={on(frame, vol)} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Lối ba bước" icon={Tag} tone="loss" at={w("Sách gọi đây là vượt")} lines={[{ t: "Vượt kháng cự, mua ngay", at: w("Người đi lối ba bước"), b: "→" }]} />
            <Note label="Tự trả lời" icon={Brain} tone="ink" at={q} lines={[{ t: "Điều gì làm bạn tin hơn?", at: w("điều gì sẽ làm bạn tin"), b: "?" }, { t: "Điều gì cho biết nó thất bại?", at: w("và điều gì sẽ cho bạn biết"), b: "?" }]} />
            <PauseAndTry at={w("và điều gì sẽ cho bạn biết") + 20} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự viết" prompt="Hai câu trả lời của bạn?" />
          </>
        }
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const at = [w("Bằng chứng: giá đóng cửa"), w("Giả thuyết: kịch bản chính"), w("Độ tin cậy: mới ở mức"), w("Phân bổ vốn: trong ví dụ"), w("Điều kiện vô hiệu: giá đóng cửa")];
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Trả lời năm câu hỏi trên biểu đồ" />
      <TwoCol
        left={
          <VuotChart
            annotate={(s) => (
              <g>
                <Level s={s} price={32.5} text="Trên 32,5: có bằng chứng" color={BP.teal} o={on(frame, at[0], 16)} />
                <Level s={s} price={32} text="Vô hiệu: 32" color={BP.loss} o={on(frame, at[4], 16)} tx={305} below />
              </g>
            )}
          />
        }
        right={
          <>
            <ReportCard
              title="Phiếu năm câu hỏi"
              subtitle="Ví dụ của một người thận trọng"
              column=""
              width={RIGHT_W}
              rowHeight={64}
              at={[0, 0, 0, 0, 0]}
              highlights={at.map((f, i) => ({ row: i, from: f, to: at[i + 1] }))}
              rows={[
                { label: FIVE[0], value: "Trên 32,5, KL tăng", valueAt: at[0] },
                { label: FIVE[1], value: "Vượt thật / quay lại", valueAt: at[1] },
                { label: FIVE[2], value: "Vừa phải: 1 phiên", valueAt: at[2] },
                { label: FIVE[3], value: "Chờ, hoặc phần nhỏ", valueAt: at[3] },
                { label: "Vô hiệu", value: "Đóng cửa dưới 32", valueAt: at[4], minus: true },
              ]}
            />
            <Disclaimer at={w("Mỗi người có thể chọn")} />
          </>
        }
      />
    </>
  );
};

const [S11, S12] = quizPair({
  question: "Vấn đề thật sự của việc dùng mô hình kỹ thuật là gì?",
  answer: "C",
  revealPhrase: "Đáp án là C",
  options: [
    { key: "A", text: "Mô hình kỹ thuật hoàn toàn vô dụng", ask: "A, mô hình kỹ thuật", why: "Vẫn có ích: gợi ý một giả thuyết để bắt đầu", whyPhrase: "Đáp án A sai" },
    { key: "B", text: "Nhà đầu tư chưa thuộc đủ nhiều mô hình", ask: "B, nhà đầu tư", why: "Thuộc thêm mà dùng lối cũ thì vẫn tin chắc quá sớm", whyPhrase: "Đáp án B cũng sai" },
    { key: "C", text: "Dùng mô hình như kết luận chắc chắn, thay vì giả thuyết cần kiểm chứng", ask: "C, dùng mô hình", why: "Lỗi ở chỗ coi hình vẽ là lời khẳng định", whyPhrase: "Vấn đề không nằm ở hình vẽ" },
  ],
});

const S13: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const two = w("Hai phiên sau");
  const three = w("Phiên thứ ba");
  const end = w("Vài tuần sau");
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Diễn biến tiếp theo" />
      <TwoCol
        left={
          <VuotChart
            from={18}
            to={60}
            pMin={29}
            title="Một diễn biến có thể xảy ra"
            replay={ramp(frame, [[0, V.vuot + 1], [two, V.vuot + 1], [two + 40, V.sau2 + 1], [three, V.sau2 + 1], [three + 26, V.vohieu + 1], [end, V.vohieu + 1], [end + 60, 59]])}
            annotate={(s) => (
              <g>
                <Level s={s} price={32} text="Vô hiệu: 32" color={BP.loss} o={1} below />
                <Pill x={s.x(V.vuot) - 90} y={s.y(33.45)} text="vượt: 33,0" color={BP.teal} size={22} o={1} />
                <circle cx={s.x(V.vohieu)} cy={s.y(31.75)} r={26} fill="none" stroke={BP.loss} strokeWidth={5} opacity={on(frame, three + 24)} />
                <Pill x={s.x(V.vohieu) + 118} y={s.y(32.62)} text="đóng cửa 31,7" color={BP.loss} size={22} o={on(frame, three + 24)} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Theo dõi" icon={Clock} tone="ink" at={two} lines={[{ t: "Hai phiên sau: 32,4, khối lượng thấp", at: two }, { t: "Phiên thứ ba: 31,7, khối lượng tăng", at: three }]} />
            <Note label="Điều kiện vô hiệu đã xảy ra" icon={ShieldAlert} tone="loss" at={w("Điều kiện vô hiệu đã xảy ra")} lines={[{ t: "Đổi ý theo dòng đã viết", at: w("Điều kiện vô hiệu đã xảy ra") + 10, b: "→" }]} />
            <Note label="Xin nhớ" icon={TriangleAlert} at={w("Xin nhớ, đây chỉ là")} lines={[{ t: "Cũng biểu đồ đó, giá có thể đi lên", at: w("Cũng biểu đồ đó") }]} />
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const a = w("Người mới cố tìm");
  const b = w("Người có kinh nghiệm");
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Hai người, cùng một biểu đồ" />
      <Full gap={26}>
        <Row>
          <Note style={{ flex: 1, padding: "24px 30px" }} label="Người mới" icon={Tag} tone="loss" at={a} lines={[{ t: "Tìm một câu trả lời đúng: tăng hay giảm?", at: a }, { t: "Chọn tăng", at: w("Họ chọn tăng") }, { t: "Giá quay đầu: đi tìm lý do để tin mình vẫn đúng", at: w("họ đi tìm lý do"), b: "✕" }]} />
          <Note style={{ flex: 1, padding: "24px 30px" }} label="Người có kinh nghiệm" icon={Layers} at={b} lines={[{ t: "Viết sẵn nhiều giả thuyết, kèm bằng chứng", at: b }, { t: "Có phương án cho từng trường hợp", at: w("và phương án hành động") }, { t: "Giá quay đầu: làm theo dòng đã viết", at: w("họ chỉ mở tờ giấy"), b: "✓" }]} />
        </Row>
        <Quote at={w("Cả hai đều không biết")} tone="#B7791F" text="Cả hai đều không biết trước tương lai. Khác nhau ở chỗ ai đã chuẩn bị." />
      </Full>
    </>
  );
};

const S15 = mythScene([
  ["Mô hình thất bại nghĩa là phân tích sai", "Một giả thuyết hợp lý vẫn có lúc không xảy ra", "Hiểu nhầm thứ nhất", "Không hẳn, một giả thuyết"],
  ["Đợi nhiều dấu hiệu thì sẽ chắc chắn", "Không có chắc chắn tuyệt đối, đợi lâu thì giá mua có thể xấu đi", "Hiểu nhầm thứ hai", "Không có mức chắc chắn"],
  ["Có điều kiện vô hiệu là thiếu tự tin", "Đó là cách để một lần sai không thành mất quá nhiều", "Hiểu nhầm thứ ba", "Ngược lại, đó là cách"],
]);

const S16: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const three = w("Có ba hướng tăng giá");
  const cond = w("Mỗi hướng có điều kiện");
  const hide = w("hãy thử che đi hướng");
  const dirs = [["Tăng giá", BP.teal], ["Đi ngang", "#B7791F"], ["Giảm giá", BP.loss]];
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Xem trên app" />
      <Full gap={24}>
        <AppPath steps={[{ label: "Phương pháp Wyckoff", at: w("trang Phương pháp Wyckoff") }, { label: "Mở một mã", at: w("Mở một mã") }, { label: "Tab Kịch bản", at: w("rồi chọn tab Kịch bản") }]} />
        <div style={{ display: "flex", gap: 24 }}>
          {dirs.map(([n, c], i) => {
            const cover = i === 0 ? on(frame, hide, 14) : 0;
            return (
              <div key={n} style={{ ...card, position: "relative", flex: 1, height: 250, boxSizing: "border-box", borderTop: `8px solid ${c}`, padding: "22px 28px", overflow: "hidden", opacity: on(frame, three + i * 10) }}>
                <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, color: c }}>{n}</div>
                <div style={{ fontSize: 28, fontWeight: 700, marginTop: 18, opacity: on(frame, cond) }}>✓ Điều kiện xác nhận</div>
                <div style={{ fontSize: 28, fontWeight: 700, marginTop: 14, opacity: on(frame, w("và điều kiện vô hiệu")) }}>✕ Điều kiện vô hiệu</div>
                <div style={{ position: "absolute", inset: 0, background: BP.ink, color: "#fff", display: "grid", placeItems: "center", textAlign: "center", fontFamily: BP.serif, fontSize: 32, fontWeight: 700, padding: 24, transform: `translateY(${(1 - cover) * -110}%)` }}>Che hướng bạn thích nhất</div>
              </div>
            );
          })}
        </div>
        <Quote at={w("và đọc kỹ hai hướng")} tone={BP.teal} text="Đọc kỹ hai hướng còn lại trước, để đỡ yêu một mô hình quá sớm" />
        <div style={{ fontSize: 18, fontStyle: "italic", color: BP.muted, opacity: on(frame, three) }}>Hình vẽ lại bố cục tab Kịch bản, không phải ảnh chụp màn hình.</div>
      </Full>
    </>
  );
};

const S17 = summaryScene([
  ["Không đảm bảo", "Không mô hình đơn lẻ nào đảm bảo giá, vì cung cầu thay đổi mỗi ngày", Activity, "Thứ nhất"],
  ["Là giả thuyết", "Điểm bắt đầu để kiểm tra, không phải điểm kết thúc", Lightbulb, "Thứ hai"],
  ["Đủ năm câu", "Bằng chứng, giả thuyết, độ tin cậy, phân bổ vốn, điều kiện vô hiệu", ListChecks, "Thứ ba"],
]);

const S18 = practiceScene({
  subtitle: "Viết ra giấy năm dòng",
  column: "Gợi ý",
  rows: [
    [FIVE[0], "Giá, khối lượng", "bằng chứng, giả thuyết"],
    [FIVE[1], "Một hướng bạn chọn", "giả thuyết, độ tin cậy"],
    [FIVE[2], "Thấp, vừa, cao", "độ tin cậy, phân bổ"],
    [FIVE[3], "Có thể ghi: chưa dùng", "phân bổ vốn, và"],
    [FIVE[4], "Một mức giá", "và điều kiện vô hiệu"],
  ],
  path: [["Phương pháp Wyckoff", "bạn mở trang"], ["Mã DEMO", "nhập mã DEMO"], ["Tab Kịch bản", "rồi chọn tab Kịch bản"]],
  next: { label: "Bài sau · 1.3", text: "Giá, khối lượng và thời gian nói được điều gì?", phrase: "Bài sau, ta mở", textPhrase: "giá, khối lượng và thời gian" },
});

export const DayDu12 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.2",
  partNames: PARTS_WYCKOFF,
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 1, scene9: 2, scene10: 2, scene11: 3, scene12: 3, scene13: 4, scene14: 4, scene15: 4, scene16: 4, scene17: 5, scene18: 5 },
  host: {
    scene1: [["Bạn", "than_thien"], ["Nhưng vài phiên sau", "bat_ngo"], ["Vậy mô hình sai", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Trước", "than_thien"], ["Không câu nào hỏi", "hoai_nghi"]],
    scene4: [["Phân", "nghiem_tuc"], ["Vấn đề là", "hoai_nghi"]],
    scene5: [["Thị", "nghiem_tuc"], ["Bốn tình huống", "than_thien"]],
    scene6: [["Vì", "hoai_nghi"], ["Hãy nghĩ tới", "than_thien"]],
    scene7: [["Nói", "than_thien"], ["Dùng như một kết luận", "hoai_nghi"], ["Dùng như một giả thuyết", "vui"]],
    scene8: [["Người", "nghiem_tuc"], ["Hãy để ý", "vui"]],
    scene9: [["Giờ", "than_thien"], ["Hôm nay", "bat_ngo"], ["Còn bạn", "hoai_nghi"]],
    scene10: [["Ta", "nghiem_tuc"], ["Nhưng phải chọn trước", "than_thien"]],
    scene11: [["Đến", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"], ["Đáp án A sai", "nghiem_tuc"]],
    scene13: [["Quay", "nghiem_tuc"], ["Phiên thứ ba", "lo_lang"], ["Xin nhớ", "than_thien"]],
    scene14: [["Hãy", "nghiem_tuc"], ["họ đi tìm lý do", "lo_lang"], ["Người có kinh nghiệm", "than_thien"]],
    scene15: [["Có", "nghiem_tuc"], ["Hiểu nhầm thứ hai", "hoai_nghi"], ["Ngược lại", "than_thien"]],
    scene16: [["Trên", "than_thien"], ["Đó là một thói quen", "vui"]],
    scene17: [["Tóm", "nghiem_tuc"]],
    scene18: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
  },
  renderers: { scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10, scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17, scene18: S18 },
});
