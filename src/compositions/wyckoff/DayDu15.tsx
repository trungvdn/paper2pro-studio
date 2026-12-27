import React from "react";
import { ArrowRight, Ban, Brain, CircleHelp, ClipboardList, CloudRain, Eye, Gavel, Layers, Lightbulb, ListOrdered, MessageCircle, Percent, PauseCircle, Scale, Search, ShieldAlert, ShoppingCart, TrendingDown, TrendingUp, TriangleAlert } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { PauseAndTry } from "../../components/ban-phan-tich/visuals";
import { AppPath, SplitBar, StepList } from "../../components/ban-phan-tich/visuals2";
import type { Bar } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, TwoCol } from "../co-ban/Chuong2";
import { ChainRow, ChartCard, Level, Note, PARTS_WYCKOFF, Pill, Quote, SketchCard, card, goalsScene, mythScene, on, practiceScene, quizPair, ramp, strict, summaryScene, Row, Chips } from "./dayDuKit";
import DATA from "../../../public/wyckoff/day-du-1-5/data/bieu-do.json";

/**
 * Khóa Phương pháp Wyckoff, bài 1.5 Tư duy theo bằng chứng và xác suất, bản giảng đầy đủ.
 * Dàn ý `episodes/wyckoff/1-5.md`, lời đọc `scripts/wyckoff/day-du-1-5/`, biểu đồ mô phỏng `scripts/wyckoff/day-du/ohlcv_chuong1.py`.
 */

const GIAM = DATA.giam.bars as Bar[];
const G = DATA.giam.at;
const NHANH = DATA.nhanh.bars as Bar[];
const N = DATA.nhanh.at;
const NHANH_B = [...NHANH, ...(DATA.nhanh.b as Bar[])];
const AMBER = "#B7791F";

const GiamChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => (
  <ChartCard bars={GIAM} replay={37} width={REPORT_W} height={510} from={8} to={39} pMin={35.6} pMax={43.4} {...p} />
);

const S1: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const drop = w("Một cổ phiếu vừa giảm");
  const says = [
    { who: "Người thứ nhất", t: "Bị phân phối rồi", at: w("Người thứ nhất nói") },
    { who: "Người thứ hai", t: "Cá mập đang bán ra", at: w("Người thứ hai") },
    { who: "Người thứ ba", t: "Xu hướng tăng kết thúc", at: w("Người thứ ba") },
    { who: "Người thứ tư", t: "Chỉ là điều chỉnh thôi", at: w("Người thứ tư") },
  ];
  return (
    <>
      <BpTitle kicker="Mở bài" title="Một phiên giảm, bốn lời giải thích" />
      <TwoCol
        left={
          <GiamChart
            replay={ramp(frame, [[0, 14], [drop, G.phien], [drop + 24, G.phien + 1]])}
            highlight={{ [G.phien]: on(frame, w("Nhưng cả bốn đang nhìn")) }}
            annotate={(s) => <Pill x={s.x(G.phien) - 110} y={s.y(38.2)} text="giảm 5%" color={BP.loss} o={on(frame, drop + 22)} />}
          />
        }
        right={
          <>
            {says.map((x) => (
              <Quote key={x.t} at={x.at} who={x.who} tone={BP.ink} size={29} text={x.t} style={{ padding: "12px 24px" }} />
            ))}
          </>
        }
      />
    </>
  );
};

const S2 = goalsScene(4, [
  ["Ba câu hỏi", "Đúng thứ tự, từ dữ kiện tới hành động", ListOrdered, "Một, đi qua ba câu hỏi"],
  ["Nhiều kịch bản", "Kèm xác suất, cập nhật khi có dữ liệu mới", Percent, "Hai, viết nhiều kịch bản"],
  ["Tự phản biện", "Bằng chứng nào sẽ chứng minh là tôi sai?", ShieldAlert, "Ba, hỏi được câu khó nhất"],
], "Đây là bài quan trọng nhất");

const S3: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Nhận định chỉ là giả thuyết" />
      <Full gap={26}>
        <ChainRow tone={BP.teal} steps={["Nhận định", "Trình bằng chứng", "Nghe phản biện", "Kết luận"]} at={[w("Bốn câu nói lúc nãy"), w("Người ta phải trình chứng cứ"), w("nghe bên phản biện"), w("rồi mới kết luận")]} />
        <Row>
          <Note style={{ flex: 1 }} label="Nguyên tắc" icon={Scale} at={w("không quyết định chỉ dựa")} lines={[{ t: "Dựa trên bằng chứng", at: w("mà dựa trên bằng chứng"), b: "✓" }, { t: "Không chỉ dựa trên quan điểm cá nhân", at: w("không quyết định chỉ dựa"), b: "✕" }]} />
          <Note style={{ flex: 1 }} label="Như một phiên tòa" icon={Gavel} tone="ink" at={w("Giống như trong một phiên tòa")} lines={[{ t: "Lời buộc tội không phải là bản án", at: w("lời buộc tội không phải") }]} />
        </Row>
        <Quote at={w("Với cổ phiếu")} tone={AMBER} size={32} text="Với cổ phiếu, bạn vừa là người buộc tội, vừa là người bào chữa" />
      </Full>
    </>
  );
};

const THREE = ["Điều gì đã xảy ra?", "Tại sao điều đó có thể xảy ra?", "Tôi nên làm gì?"];

const S4: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const jump = w("Phần lớn sai lầm");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Ba câu hỏi theo thứ tự" />
      <TwoCol
        left={
          <StepList
            size={34}
            gap={20}
            items={[
              { title: THREE[0], text: "Chỉ ghi dữ kiện đo được", at: w("Câu một"), icon: Eye },
              { title: THREE[1], text: "Viết các giả thuyết", at: w("Câu hai"), icon: Lightbulb },
              { title: THREE[2], text: "Dựa trên thông tin hiện có", at: w("Câu ba"), icon: ArrowRight },
            ]}
          />
        }
        right={
          <>
            <Note label="Sai lầm hay gặp" icon={TriangleAlert} tone="loss" at={jump} lines={[{ t: "Nhảy thẳng tới câu 3", at: jump, b: "✕" }, { t: "Giá đỏ thì bán, giá xanh thì mua", at: w("Thấy giá đỏ thì bán"), b: "✕" }]} />
            <Quote at={w("hành động luôn là bước cuối")} tone={BP.teal} who="Hãy nhớ" text="Hành động luôn là bước cuối cùng" />
          </>
        }
      />
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const at = [w("Giá giảm 5 phần trăm"), w("Khối lượng gấp đôi"), w("Giá đóng cửa gần mức"), w("Và giá phá vỡ")];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước một: chỉ ghi dữ kiện" />
      <TwoCol
        left={
          <GiamChart
            highlight={{ [G.phien]: on(frame, at[0]) }}
            annotate={(s) => (
              <g>
                <Level s={s} price={40} text="hỗ trợ: 40" color={BP.teal} o={on(frame, at[3], 16)} below />
                <Pill x={s.x(G.phien) - 150} y={s.y(38.3)} text="41 → 38,95" color={BP.loss} size={23} o={on(frame, at[0] + 10)} />
                <Pill x={s.x(G.phien) - 110} y={s.plot.volTop + 24} text="2 lần trung bình" color={BP.ink} size={21} o={on(frame, at[1])} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Điều gì đã xảy ra?" icon={ClipboardList} at={at[0]} lines={[{ t: "Giá giảm 5%, từ 41 xuống 38,95", at: at[0], b: "1" }, { t: "Khối lượng gấp đôi trung bình", at: at[1], b: "2" }, { t: "Đóng cửa gần mức thấp nhất", at: at[2], b: "3" }, { t: "Phá vỡ hỗ trợ ở mức 40", at: at[3], b: "4" }]} />
            <Quote at={w("Bốn dòng này không có")} tone={BP.teal} size={30} text="Không có chữ nào là ý kiến" />
          </>
        }
      />
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước hai: vì sao có thể xảy ra" />
      <Full gap={24}>
        <Chips
          cols={2}
          height={158}
          chips={[
            { title: "Áp lực cung gia tăng", text: "Có thể", icon: TrendingDown, at: w("Có thể áp lực cung") },
            { title: "Một lượng lớn được đưa ra bán", text: "Có thể", icon: Layers, at: w("Có thể một lượng lớn") },
            { title: "Nhu cầu mua không đủ", text: "Có thể không hấp thụ hết lượng cung", icon: ShoppingCart, at: w("Có thể nhu cầu mua") },
            { title: "Đang chuyển giai đoạn", text: "Từ tăng giá sang điều chỉnh, hay phân phối", icon: CircleHelp, at: w("Hoặc cổ phiếu đang chuyển") },
          ]}
        />
        <Quote at={w("Với mỗi giả thuyết")} tone={BP.teal} who="Hỏi thêm cho mỗi giả thuyết" text="Nếu nó đúng, những phiên tới tôi sẽ thấy gì?" />
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước ba: chọn hành động" />
      <TwoCol
        left={
          <StepList
            size={31}
            gap={12}
            items={[
              { title: "Giữ nguyên tỷ trọng", at: w("Giữ nguyên tỷ trọng"), icon: PauseCircle },
              { title: "Giảm tỷ trọng", at: w("Giảm tỷ trọng"), icon: TrendingDown },
              { title: "Thoát vị thế", at: w("Thoát vị thế"), icon: Ban },
              { title: "Chờ thêm xác nhận", at: w("Chờ thêm xác nhận"), icon: Eye },
              { title: "Tìm cơ hội mua, khi điều kiện phù hợp", at: w("Hoặc tìm cơ hội mua"), icon: Search },
            ]}
          />
        }
        right={
          <>
            <Note label="Nhiều người nghĩ" icon={TriangleAlert} tone="loss" at={w("Nhiều người nghĩ")} lines={[{ t: "Chỉ có hai nút: mua và bán", at: w("chỉ có hai nút"), b: "✕" }]} />
            <Note label="Còn tùy" icon={Scale} at={w("chọn cái nào còn tùy")} lines={[{ t: "Bạn đang nắm giữ bao nhiêu", at: w("chọn cái nào còn tùy") }, { t: "Giả thuyết nào đang mạnh hơn", at: w("và giả thuyết nào") }]} />
            <Quote at={w("hai người có thể chọn khác")} tone={BP.ink} size={28} text="Hai người chọn khác nhau, cả hai đều hợp lý" />
          </>
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const facts: [string, number][] = [["Cung cầu", w("Cung cầu")], ["Thanh khoản", w("thanh khoản")], ["Hành vi các tổ chức", w("hành vi của các tổ chức")], ["Tâm lý cá nhân", w("tâm lý nhà đầu tư")], ["Thông tin kinh tế", w("thông tin kinh tế")], ["Chính sách", w("chính sách")], ["Sự kiện bất ngờ", w("và cả những sự kiện")]];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vì sao phải nghĩ bằng xác suất" />
      <Full gap={24}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
          {facts.map(([t, f]) => (
            <div key={t} style={{ ...card, borderRadius: 16, padding: "18px 30px", fontSize: 32, fontWeight: 800, opacity: on(frame, f), transform: `scale(${0.92 + 0.08 * on(frame, f)})` }}>{t}</div>
          ))}
        </div>
        <Quote at={w("Nên đầu tư là một bài toán")} tone={BP.teal} size={36} text="Đầu tư là một bài toán xác suất" />
        <Row>
          <Note style={{ flex: 1 }} label="Người dự báo thời tiết" icon={CloudRain} at={w("Người dự báo thời tiết")} lines={[{ t: "Không nói: mai chắc chắn mưa", at: w("Người dự báo thời tiết"), b: "✕" }, { t: "Nói: khả năng mưa 70%", at: w("họ nói khả năng mưa"), b: "✓" }]} />
          <Note style={{ flex: 1 }} label="Còn bạn" icon={Brain} tone="ink" at={w("Và bạn mang theo áo mưa")} lines={[{ t: "Mang theo áo mưa, dù trời có thể nắng", at: w("Và bạn mang theo áo mưa"), b: "→" }]} />
        </Row>
      </Full>
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const a = w("Kịch bản A, giá tiếp tục");
  const b = w("Kịch bản B, giá quay lại");
  const c = w("Kịch bản C, cú vượt");
  const all = w("Cộng lại đúng 100");
  const frame = useCurrentFrame();
  const band: [number, number] = [90, 160];
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Ba kịch bản, ba xác suất" />
      <Full gap={16}>
        <div style={{ display: "flex", gap: 24 }}>
          <SketchCard height={342} at={a} tag="A · 65%" color={BP.teal} band={band} title="Giá tiếp tục tăng" text="" path="M8 110 L50 146 L95 102 L140 148 L185 72 L225 84 L265 44 L332 14" />
          <SketchCard height={342} at={b} tag="B · 25%" color={BP.ink} band={band} title="Quay lại vùng kiểm tra" text="" path="M8 110 L50 146 L95 102 L140 148 L185 58 L225 78 L262 92 L332 50" />
          <SketchCard height={342} at={c} tag="C · 10%" color={BP.loss} band={band} title="Vượt thất bại, giảm tiếp" text="" path="M8 110 L50 146 L95 102 L140 148 L185 64 L225 100 L265 142 L332 184" />
        </div>
        <div style={{ opacity: on(frame, all - 8) }}>
          <SplitBar at={all} width={1728} parts={[{ pct: 65, label: "A: tăng tiếp" }, { pct: 25, label: "B: quay lại vùng", tone: "ink" }, { pct: 10, label: "C: thất bại", tone: "loss" }]} />
        </div>
      </Full>
    </>
  );
};

const NhanhChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => (
  <ChartCard bars={NHANH_B} replay={48} width={REPORT_W} height={510} from={5} to={49} pMin={15.6} pMax={18.5} zone={[16, 17.5]} {...p} />
);

const S10: SceneRenderer = ({ cue, speechFrames }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const up = w("Sau phiên vượt");
  const back = w("giá lùi dần về sát");
  const vol = w("Nhưng khối lượng trong những phiên");
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Có dữ liệu mới" />
      <TwoCol
        left={
          <NhanhChart
            replay={ramp(frame, [[0, 30], [up, N.vuot + 1], [back, N.vuot + 1], [back + 90, 48]])}
            annotate={(s) => (
              <g>
                <Pill x={s.x(N.vuot) - 130} y={s.y(18.1)} text="vượt: 17,9" color={BP.teal} size={23} o={on(frame, up + 6)} />
                <Pill x={s.x(12)} y={s.y(17.5) - 24} text="mép trên: 17,5" color={BP.teal} size={22} o={on(frame, w("tức là mép trên"))} />
                <Pill x={s.x(42)} y={s.plot.volTop + 24} text="khối lượng giảm hẳn" color={BP.ink} size={21} o={on(frame, vol)} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Dữ liệu mới" icon={Eye} at={back} lines={[{ t: "Giá lùi về sát 17,5", at: back }, { t: "Khối lượng giảm hẳn", at: vol }, { t: "Chưa rơi vào trong vùng", at: w("Giá chưa rơi trở lại") }]} />
            <PauseAndTry at={w("Theo bạn")} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự chọn" prompt="A, B hay C mạnh lên?" />
          </>
        }
      />
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const at = [w("Nếu giá tiếp tục tăng"), w("Nếu giá lùi về vùng vượt"), w("Còn nếu giá giảm mạnh")];
  const frame = useCurrentFrame();
  const rows: [string, string, string, string][] = [
    ["A", "Tăng tiếp, biên độ rộng, khối lượng phù hợp", "A được củng cố", BP.teal],
    ["B", "Lùi về vùng vượt, khối lượng giảm", "B được củng cố", BP.ink],
    ["C", "Giảm mạnh vào trong vùng, không phục hồi", "Xem xét C nghiêm túc hơn", BP.loss],
  ];
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và ba hướng cập nhật" />
      <Full gap={18}>
        <Row zoom={1}>
          <Quote style={{ flex: 1 }} at={w("Kịch bản B mạnh lên")} who="Đáp án" tone={BP.ink} size={31} text="B mạnh lên: quay lại kiểm tra, khối lượng giảm" />
          <Quote style={{ flex: 1 }} at={w("Kịch bản A chưa bị loại")} who="Còn A" tone={BP.teal} size={31} text="Chưa bị loại: lực bán khi giá lùi khá yếu" />
        </Row>
        {rows.map(([k, seen, then, color], i) => (
          <div key={k} style={{ ...card, display: "flex", alignItems: "center", gap: 24, padding: "14px 28px", opacity: on(frame, at[i]) }}>
            <div style={{ width: 60, height: 60, borderRadius: 30, background: color, color: "#fff", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 900 }}>{k}</div>
            <div style={{ flex: 1.4, fontSize: 30, fontWeight: 700 }}>{seen}</div>
            <div style={{ fontSize: 36, color: BP.faint, fontWeight: 900 }}>→</div>
            <div style={{ flex: 1, fontFamily: BP.serif, fontSize: 32, fontWeight: 700, color }}>{then}</div>
          </div>
        ))}
        <Quote at={w("Không ai bắt bạn")} tone={BP.ink} size={30} text="Không cần đoán đúng từ đầu, chỉ cần đổi ý đúng lúc" style={{ padding: "12px 26px" }} />
      </Full>
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const rows: [string, string, string, number, string, number][] = [
    ["Cấp độ 3", "Phản biện", "Bằng chứng nào chứng minh nhận định của tôi là sai?", w("Cấp độ ba, phản biện"), BP.loss, 0],
    ["Cấp độ 2", "Tìm bằng chứng", "Những bằng chứng nào ủng hộ đây là Spring?", w("Cấp độ hai, tìm bằng chứng"), BP.teal, 110],
    ["Cấp độ 1", "Nhận diện", "Đây có phải là Spring không?", w("Cấp độ một, nhận diện"), BP.ink, 220],
  ];
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Ba cấp độ đặt câu hỏi" />
      <TwoCol
        left={
          <div style={{ display: "flex", flexDirection: "column", gap: 18, width: REPORT_W }}>
            {rows.map(([k, name, q, f, color, cut]) => (
              <div key={k} style={{ ...card, marginRight: 220 - cut, borderLeft: `10px solid ${color}`, padding: "20px 28px", minHeight: 146, boxSizing: "border-box", opacity: on(frame, f) }}>
                <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 2, color }}>{k.toUpperCase()} · {name.toUpperCase()}</div>
                <div style={{ fontFamily: BP.serif, fontSize: 32, fontWeight: 700, lineHeight: 1.25, marginTop: 8 }}>{q}</div>
              </div>
            ))}
          </div>
        }
        right={
          <>
            <Note label="Cấp độ 2 xem gì" icon={Search} at={w("Ở cấp độ này")} lines={[{ t: "Vị trí, cấu trúc vùng", at: w("ta xem vị trí") }, { t: "Giá và khối lượng", at: w("giá và khối lượng") }, { t: "Phản ứng sau khi thủng đáy", at: w("phản ứng sau khi thủng") }, { t: "Lần kiểm tra cung sau đó", at: w("và lần kiểm tra cung") }]} />
            <Quote at={w("Ai cũng thích được nghe")} tone={AMBER} size={28} text="Ai cũng thích được nghe là mình đúng" />
          </>
        }
      />
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tìm bằng chứng bác bỏ một Spring" />
      <TwoCol
        left={
          <StepList
            size={31}
            gap={16}
            items={[
              { title: "Giá không phục hồi sau khi thủng hỗ trợ", at: w("Một, giá không phục hồi"), tone: "loss" },
              { title: "Áp lực bán tiếp tục tăng", at: w("Hai, áp lực bán"), tone: "loss" },
              { title: "Phá luôn đáy Spring, lực cầu không đủ mạnh", at: w("Ba, giá phá vỡ"), tone: "loss" },
              { title: "Tiếp tục tạo những đáy thấp hơn", at: w("Bốn, thị trường"), tone: "loss" },
            ]}
          />
        }
        right={
          <>
            <Note label="Khi thấy" icon={TrendingDown} tone="loss" at={w("Khi thấy các dấu hiệu")} lines={[{ t: "Nghĩ tới khả năng giảm giá, hoặc kịch bản khác", at: w("hãy nghĩ tới khả năng"), b: "→" }]} />
            <Note label="Viết trước khi mua" icon={ClipboardList} at={w("Hãy viết danh sách đó")} lines={[{ t: "Mua rồi thì khó viết một cách công bằng", at: w("Sau khi mua rồi") }]} />
          </>
        }
      />
    </>
  );
};

const [S14, S15] = quizPair({
  question: "Ở cấp độ cao nhất, nhà đầu tư đặt câu hỏi nào?",
  answer: "A",
  revealPhrase: "Đáp án là A",
  options: [
    { key: "A", text: "Bằng chứng nào có thể chứng minh là tôi sai?", ask: "A, bằng chứng", why: "Chủ động tìm thứ chống lại chính mình", whyPhrase: "Câu này khó" },
    { key: "B", text: "Đây có phải là Spring không?", ask: "B, đây có phải", why: "Cấp độ một: cần thiết, nhưng mới là nhận diện", whyPhrase: "Đáp án B là" },
    { key: "C", text: "Giá sẽ tăng thêm bao nhiêu phần trăm?", ask: "C, giá sẽ tăng", why: "Đòi một con số mà không ai biết trước", whyPhrase: "Đáp án C thì" },
  ],
});

const S16 = mythScene([
  ["65% nghĩa là gần như chắc thắng", "Cứ 100 lần như vậy, vẫn có khoảng 35 lần đi hướng khác", "Hiểu nhầm thứ nhất", "nghĩa là cứ một trăm"],
  ["Đổi ý là thiếu lập trường", "Đổi ý khi có bằng chứng mới là đúng quy trình", "Hiểu nhầm thứ hai", "Đổi ý khi có bằng chứng"],
  ["Kết quả tốt nghĩa là quyết định tốt", "Mua bừa vẫn có lúc lãi. Hãy chấm điểm cách bạn quyết định", "Hiểu nhầm thứ ba", "Mua bừa vẫn có lúc"],
]);

const S17: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Xem trên app" />
      <Full gap={24}>
        <AppPath steps={[{ label: "Phương pháp Wyckoff", at: w("bạn mở trang") }, { label: "Nhập một mã", at: w("nhập một mã") }, { label: "Tab Hỏi Agent", at: w("rồi chọn tab Hỏi Agent") }]} />
        <Row>
          <Quote style={{ flex: 1 }} at={w("Đa số người dùng")} who="Đa số sẽ hỏi" tone={BP.loss} text="Mã này có tăng không?" />
          <Quote style={{ flex: 1.4 }} at={w("Bạn hãy thử hỏi")} who="Bạn thử hỏi" tone={BP.teal} text="Bằng chứng nào có thể bác bỏ nhận định hiện tại?" />
        </Row>
        <Note label="Sau đó" icon={MessageCircle} tone="ink" at={w("Rồi đối chiếu câu trả lời")} lines={[{ t: "Đối chiếu với cột Phản biện ở tab Tổng quan", at: w("Rồi đối chiếu câu trả lời"), b: "→" }, { t: "Là dữ liệu để suy nghĩ, không phải lời khuyên mua bán", at: w("Câu trả lời chỉ là dữ liệu"), b: "!" }]} />
      </Full>
    </>
  );
};

const S18 = summaryScene([
  ["Đi theo thứ tự", "Điều gì đã xảy ra, tại sao có thể xảy ra, rồi mới tới nên làm gì", ListOrdered, "Thứ nhất"],
  ["Nhiều kịch bản", "Gán mức tin cho từng kịch bản, cập nhật khi có dữ liệu mới", Percent, "Thứ hai"],
  ["Tự bác bỏ", "Chủ động tìm bằng chứng chống lại mình, viết ra trước khi bỏ tiền", ShieldAlert, "Thứ ba"],
]);

const S19 = practiceScene({
  subtitle: "Hỏi một câu, rồi viết ra giấy",
  rows: [
    ["Câu hỏi", "Bằng chứng nào bác bỏ?", "bằng chứng nào có thể bác bỏ"],
    ["Ba kịch bản", "A, B, C", "Sau đó viết ra giấy"],
    ["Tổng xác suất", "Đúng bằng 100", "sao cho tổng xác suất"],
    ["Dữ kiện khiến bạn đổi ý", "Một dòng", "và một dữ kiện"],
  ],
  path: [["Phương pháp Wyckoff", "bạn mở trang"], ["Mã DEMO", "nhập mã DEMO"], ["Tab Hỏi Agent", "rồi chọn tab Hỏi Agent"]],
  next: { label: "Bài sau · 1.6", text: "Ghép thành khung hoàn chỉnh, có bước tính số tiền", phrase: "Bài sau, ta ghép", textPhrase: "tất cả thành một khung" },
});

export const DayDu15 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.5",
  partNames: PARTS_WYCKOFF,
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 1, scene9: 2, scene10: 2, scene11: 2, scene12: 2, scene13: 2, scene14: 3, scene15: 3, scene16: 4, scene17: 4, scene18: 5, scene19: 5 },
  host: {
    scene1: [["Bạn", "than_thien"], ["Một cổ phiếu vừa giảm", "bat_ngo"], ["Vậy ta nên tin ai", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"], ["Đây là bài", "nghiem_tuc"]],
    scene3: [["Nguyên", "nghiem_tuc"], ["Với cổ phiếu", "vui"]],
    scene4: [["Mỗi", "than_thien"], ["Phần lớn sai lầm", "lo_lang"], ["Hãy nhớ", "nghiem_tuc"]],
    scene5: [["Ta", "nghiem_tuc"], ["Hai người ghét nhau", "vui"]],
    scene6: [["Bước", "hoai_nghi"], ["Với mỗi giả thuyết", "than_thien"]],
    scene7: [["Bước", "nghiem_tuc"], ["Nhiều người nghĩ", "hoai_nghi"], ["Cùng một biểu đồ", "than_thien"]],
    scene8: [["Vì", "hoai_nghi"], ["Nên đầu tư là", "nghiem_tuc"], ["Và bạn mang", "vui"]],
    scene9: [["Ví", "than_thien"], ["Những con số này", "nghiem_tuc"]],
    scene10: [["Giờ", "than_thien"], ["Theo bạn", "hoai_nghi"]],
    scene11: [["Kịch", "vui"], ["Ta so ba hướng", "nghiem_tuc"], ["Không ai bắt", "than_thien"]],
    scene12: [["Khi", "nghiem_tuc"], ["Ít người lên", "hoai_nghi"], ["Ai cũng thích", "vui"]],
    scene13: [["Ta", "nghiem_tuc"], ["Hãy viết danh sách", "than_thien"]],
    scene14: [["Đến", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene15: [["Đáp", "vui"], ["Trong đầu tư", "nghiem_tuc"]],
    scene16: [["Có", "nghiem_tuc"], ["Hiểu nhầm thứ hai", "hoai_nghi"], ["Hãy chấm điểm", "than_thien"]],
    scene17: [["Trên", "than_thien"], ["Câu trả lời chỉ là", "nghiem_tuc"]],
    scene18: [["Tóm", "nghiem_tuc"]],
    scene19: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
  },
  renderers: { scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10, scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17, scene18: S18, scene19: S19 },
});
