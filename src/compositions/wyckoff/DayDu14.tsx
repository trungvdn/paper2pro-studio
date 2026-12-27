import React from "react";
import { Activity, Banknote, Brain, Building2, ChartCandlestick, CircleCheck, CircleHelp, CircleX, Droplets, Eye, Fuel, Landmark, Layers, Link2, PiggyBank, Scale, Search, Shield, TrendingDown, TrendingUp, UserRound, Users, Wallet } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson, useAppear } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, PauseAndTry } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, StepList } from "../../components/ban-phan-tich/visuals2";
import type { Bar } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, TwoCol } from "../co-ban/Chuong2";
import { ChartCard, Level, Note, Pill, Quote, TwoCharts, card, goalsScene, mythScene, on, practiceScene, quizPair, ramp, strict, summaryScene, Row, Chips } from "./dayDuKit";
import DATA from "../../../public/wyckoff/day-du-1-4/data/bieu-do.json";

/**
 * Khóa Phương pháp Wyckoff, bài 1.4 Phía sau giá: cung cầu và dòng vốn lớn, bản giảng đầy đủ.
 * Dàn ý `episodes/wyckoff/1-4.md`, lời đọc `scripts/wyckoff/day-du-1-4/`, biểu đồ mô phỏng `scripts/wyckoff/day-du/ohlcv_chuong1.py`.
 */

const PARTS = ["Mở bài", "Khái niệm", "Làm mẫu", "Dòng vốn lớn", "Câu hỏi", "Áp dụng", "Tóm tắt"] as const;

const TANG = DATA.tang.bars as Bar[];
const A = DATA.tang.at;
const NGANG = DATA.ngang.bars as Bar[];
const B = DATA.ngang.at;

const winT = { from: -2, to: 50, pMin: 19.2, pMax: 29.4 };
const winN = { from: 3, to: 57, pMin: 13.4, pMax: 15.9 };
const UPS: number[] = [A.t1, A.t2, A.t3];
const LOWS: [number, string][] = [[B.t1, "1,6 lần"], [B.t2, "1,0 lần"], [B.t3, "0,6 lần"]];

const S1: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const l = w("Cổ phiếu bên trái tăng");
  const r = w("Cổ phiếu bên phải đi ngang");
  return (
    <>
      <BpTitle kicker="Mở bài" title="Cổ phiếu nào khỏe hơn?" />
      <Full>
        <TwoCharts
          left={{ bars: TANG, ...winT, title: "Cổ phiếu 1", replay: ramp(frame, [[0, 4], [l, 6], [l + 90, A.cao + 1]]), annotate: (s) => <Pill x={s.x(13)} y={s.y(26.6)} text="20 → hơn 27, sáu tuần" color={BP.teal} size={23} o={on(frame, l + 70)} /> }}
          right={{ bars: NGANG, ...winN, title: "Cổ phiếu 2", zone: [14, 15.2], range: on(frame, r), replay: ramp(frame, [[0, 8], [r, 12], [r + 90, 56]]), annotate: (s) => <Pill x={s.x(30)} y={s.y(15.5)} text="đi ngang hơn hai tháng" color={BP.ink} size={23} o={on(frame, r + 60)} /> }}
        />
      </Full>
    </>
  );
};

const S2 = goalsScene(3, [
  ["Chuỗi phía sau giá", "Điều gì xảy ra trước khi giá chạy", Link2, "Một, kể lại chuỗi"],
  ["Khỏe hay yếu", "Tăng chưa chắc khỏe, đi ngang chưa chắc yếu", Activity, "Hai, nhận ra khi nào"],
  ["Composite Man", "Hiểu đúng khái niệm, không phải thế lực bí ẩn", UserRound, "Ba, hiểu đúng khái niệm"],
], "Bài trước, ta đã học");

const S3: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const one = w("Cách nhìn thứ nhất");
  const two = w("Cách nhìn thứ hai");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Hai cách nhìn giá" />
      <Full gap={24}>
        <Row>
          <Note style={{ flex: 1 }} label="Cách nhìn thứ nhất" icon={Banknote} tone="loss" at={one} lines={[{ t: "Giá tăng thì lãi, giá giảm thì lỗ", at: w("giá tăng thì có lợi nhuận") }, { t: "Đúng về kết quả", at: w("Cách này đúng về kết quả"), b: "✓" }, { t: "Không nói gì về nguyên nhân", at: w("nhưng không nói gì"), b: "✕" }]} />
          <Note style={{ flex: 1 }} label="Cách nhìn thứ hai" icon={Search} at={two} lines={[{ t: "Vì sao giá tăng được?", at: w("vì sao giá tăng được"), b: "?" }, { t: "Sức tăng đó còn không?", at: w("và sức tăng đó còn không"), b: "?" }]} />
        </Row>
        <Row>
          <Quote style={{ flex: 1 }} at={w("giá là tốc độ")} who="Giá" tone={BP.ink} size={36} text="Tốc độ của chiếc xe" />
          <Quote style={{ flex: 1 }} at={w("còn cung cầu mới là")} who="Cung cầu" tone={BP.teal} size={36} text="Bình xăng" />
        </Row>
        <Note label="Chiếc xe đang lên dốc" icon={Fuel} tone="ink" at={w("Giống như nhìn một chiếc xe")} lines={[{ t: "Người thứ hai nhìn thêm kim xăng", at: w("Người thứ hai nhìn thêm"), b: "→" }]} />
      </Full>
    </>
  );
};

const CHAIN = ["Thanh khoản và nguồn cung", "Xây dựng vị thế", "Tích lũy hoặc phân phối", "Cán cân cung cầu thay đổi", "Giá biến động", "Cơ hội lợi nhuận"];

const S4: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const at = [w("Bắt đầu từ thanh khoản"), w("Tiếp theo là quá trình"), w("Rồi tới quá trình"), w("Từ đó, cán cân"), w("Sau cùng, giá mới"), w("và cơ hội lợi nhuận")];
  const hot = w("Để ý vị trí của giá");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Chuỗi sự việc phía sau giá" />
      <Full gap={24}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
          {CHAIN.map((t, i) => {
            const price = i === 4 && frame >= hot;
            return (
              <div key={t} style={{ ...card, height: 158, boxSizing: "border-box", padding: "20px 26px", display: "flex", alignItems: "center", gap: 22, background: price ? BP.marker : BP.card, border: `2.5px solid ${i === 4 ? BP.loss : BP.teal}`, opacity: on(frame, at[i]), transform: `translateY(${(1 - on(frame, at[i])) * 14}px)` }}>
                <div style={{ fontFamily: BP.serif, fontSize: 60, fontWeight: 700, color: i === 4 ? BP.loss : BP.teal }}>{i + 1}</div>
                <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.25 }}>{t}</div>
              </div>
            );
          })}
        </div>
        <Quote at={w("Khi giá chạy mạnh")} tone={BP.loss} size={32} text="Khi giá chạy mạnh, nhiều việc quan trọng đã xảy ra từ trước" />
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const div = w("5 triệu chia cho 50 nghìn");
  const a = useAppear(w("Giả sử một quỹ"));
  const days = useCurrentFrame();
  const fill = ramp(days, [[div, 0], [div + 70, 100]]);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vì sao phải mua dần" />
      <TwoCol
        left={
          <div style={{ ...card, width: REPORT_W, height: 510, boxSizing: "border-box", padding: "26px 34px", ...a }}>
            <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 3, color: BP.teal }}>PHÉP TÍNH GIẢ ĐỊNH</div>
            <div style={{ marginTop: 18 }}>
              <FormulaLine size={31} at={[w("mua 5 triệu cổ phiếu"), div, div, w("bằng 100 phiên"), w("bằng 100 phiên")]} terms={[{ text: "5.000.000" }, { text: "÷", kind: "op" }, { text: "50.000 mỗi phiên" }, { text: "=", kind: "op" }, { text: "100 phiên", kind: "result" }]} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: 7, marginTop: 30 }}>
              {Array.from({ length: 100 }, (_, i) => (
                <div key={i} style={{ height: 40, borderRadius: 7, background: i < fill ? BP.teal : BP.paperDeep }} />
              ))}
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: BP.muted, marginTop: 20, opacity: on(days, w("bằng 100 phiên")) }}>Mỗi ô là một phiên giao dịch, 100 ô là gần năm tháng</div>
          </div>
        }
        right={
          <>
            <Note label="Giả định" icon={Wallet} tone="ink" at={w("Giả sử một quỹ")} lines={[{ t: "Muốn mua 5 triệu cổ phiếu", at: w("mua 5 triệu cổ phiếu") }, { t: "Thị trường: 500 nghìn mỗi ngày", at: w("còn mỗi ngày thị trường") }]} />
            <Note label="Mua hết một ngày" icon={TrendingUp} tone="loss" at={w("Nếu mua hết trong một ngày")} lines={[{ t: "Tự đẩy giá lên rất cao", at: w("họ sẽ tự đẩy giá") }]} />
            <Note label="Mua một phần mười" icon={Layers} at={w("Nên họ chỉ mua")} lines={[{ t: "50 nghìn mỗi ngày, để lại dấu vết", at: w("tức 50 nghìn cổ phiếu") }]} />
          </>
        }
      />
    </>
  );
};

const TangChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => <ChartCard bars={TANG} width={REPORT_W} height={510} {...winT} replay={49} title="Cổ phiếu 1" {...p} />;
const NgangChart: React.FC<Partial<React.ComponentProps<typeof ChartCard>>> = (p) => <ChartCard bars={NGANG} width={REPORT_W} height={510} {...winN} replay={56} title="Cổ phiếu 2" zone={[14, 15.2]} {...p} />;

const S6: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const top = w("giá lên tới vùng 28");
  const three = w("Rồi ba lần liền");
  const vol = w("với khối lượng gấp khoảng hai");
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tăng mạnh chưa chắc khỏe" />
      <TwoCol
        left={
          <TangChart
            replay={ramp(frame, [[0, A.cao + 1], [three, A.cao + 1], [three + 120, 49]])}
            highlight={Object.fromEntries(UPS.map((i, k) => [i, on(frame, three + 20 + k * 40)]))}
            annotate={(s) => (
              <g>
                <Level s={s} price={28} text="vùng 28" color={BP.loss} o={on(frame, top, 16)} />
                {UPS.map((i, k) => <Pill key={i} x={s.x(i)} y={s.y(29)} text={`lần ${k + 1}`} color={BP.loss} size={21} o={on(frame, three + 24 + k * 40)} />)}
                <Pill x={s.x(A.t2)} y={s.y(24.6)} text="khối lượng khoảng 2 lần" color={BP.ink} size={22} o={on(frame, vol)} />
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Nhìn thấy" icon={Eye} at={three} lines={[{ t: "Ba lần chạm trên 28", at: three, b: "✓" }, { t: "Đều đóng cửa thấp hơn 28", at: w("nhưng đều đóng cửa"), b: "✓" }, { t: "Khối lượng khoảng hai lần", at: vol, b: "✓" }]} />
            <Note label="Có thể" icon={CircleHelp} tone="ink" at={w("Ai đó đang sẵn sàng bán")} lines={[{ t: "Nguồn cung đang gia tăng", at: w("Vì vậy cần xem xét"), b: "?" }]} />
            <Quote at={w("Chưa thể kết luận")} tone="#B7791F" size={28} text="Chưa kết luận là phân phối" />
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const at = [w("Lần thứ nhất"), w("Lần thứ hai"), w("Lần thứ ba")];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đi ngang chưa chắc yếu" />
      <TwoCol
        left={
          <NgangChart
            highlight={Object.fromEntries(LOWS.map(([i], k) => [i, on(frame, at[k])]))}
            annotate={(s) => (
              <g>
                {LOWS.map(([i, t], k) => (
                  <g key={i}>
                    <Pill x={s.x(i)} y={s.y(13.7)} text={`lần ${k + 1}`} color={BP.ink} size={22} o={on(frame, at[k])} />
                    <Pill x={s.x(i) + (k ? 0 : 14)} y={s.plot.volTop + 24} text={t} color={BP.teal} size={21} o={on(frame, at[k] + 14)} />
                  </g>
                ))}
              </g>
            )}
          />
        }
        right={
          <>
            <Note label="Nhìn thấy" icon={Eye} at={at[0]} lines={[{ t: "Khối lượng ở đáy nhỏ dần", at: at[2], b: "✓" }, { t: "Giá vẫn giữ được trên 14", at: w("Và giá vẫn giữ được"), b: "✓" }]} />
            <Note label="Có thể" icon={CircleHelp} tone="ink" at={w("Có thể quá trình hấp thụ")} lines={[{ t: "Quá trình hấp thụ cung: lượng bán ra đang được mua hết dần", at: w("tức là lượng bán ra"), b: "?" }]} />
            <Quote at={w("Một cổ phiếu buồn tẻ")} tone={BP.teal} size={28} text="Buồn tẻ, nhưng chưa chắc yếu" />
          </>
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bốn điều cần phân biệt" />
      <Full gap={24}>
        <Chips
          cols={2}
          height={170}
          chips={[
            { title: "1. Giá", text: "Đang tăng hay giảm?", icon: ChartCandlestick, at: w("Một, giá đang tăng"), tone: "ink" },
            { title: "2. Cung và cầu", text: "Đang thay đổi thế nào?", icon: Scale, at: w("Hai, cung và cầu") },
            { title: "3. Thanh khoản", text: "Đang được hấp thụ, hay được phân phối ra?", icon: Droplets, at: w("Ba, thanh khoản") },
            { title: "4. Cấu trúc", text: "Đang được củng cố hay suy yếu?", icon: Layers, at: w("Bốn, cấu trúc") },
          ]}
        />
        <Quote at={w("Phần lớn mọi người chỉ")} tone={BP.loss} size={31} text="Phần lớn chỉ trả lời câu 1. Ba câu sau mới cho biết sức khỏe thật." />
      </Full>
    </>
  );
};

const S9: SceneRenderer = ({ cue, speechFrames }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đọc hai cổ phiếu" />
      <Full gap={16}>
        <TwoCharts
          height={296}
          left={{ bars: TANG, ...winT, replay: 49, title: "Cổ phiếu 1" }}
          right={{ bars: NGANG, ...winN, replay: 56, title: "Cổ phiếu 2", zone: [14, 15.2] }}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <Note style={{ flex: 1 }} label="Mỗi cổ phiếu, hai câu" icon={Brain} tone="ink" at={w("hãy viết một câu về giá")} lines={[{ t: "Một câu về giá", at: w("hãy viết một câu về giá"), b: "1" }, { t: "Một câu về cung cầu: “có thể...”", at: w("và một câu về cung cầu"), b: "2" }]} />
          <div style={{ flex: 1 }}>
            <PauseAndTry at={w("Bạn hãy dừng lại")} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự viết" prompt="Giá nói gì, cung cầu nói gì?" />
          </div>
        </div>
      </Full>
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const l = w("Cổ phiếu bên trái");
  const r = w("Cổ phiếu bên phải");
  const col = (name: string, tone: string, at: number, rows: [string, string, number][]) => (
    <div style={{ ...card, flex: 1, borderTop: `8px solid ${tone}`, padding: "20px 30px 24px", opacity: on(frame, at) }}>
      <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700 }}>{name}</div>
      {rows.map(([k, t, f]) => (
        <div key={k} style={{ display: "flex", gap: 18, alignItems: "center", minHeight: 78, borderTop: `1.5px dashed ${BP.border}`, marginTop: 8, paddingTop: 8, opacity: on(frame, f) }}>
          <div style={{ flex: "none", width: 132, textAlign: "center", padding: "6px 0", borderRadius: 9, fontSize: 19, fontWeight: 900, background: BP.paperDeep, color: BP.muted }}>{k}</div>
          <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>{t}</div>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án: giá và cung cầu" />
      <Full gap={22}>
        <div style={{ display: "flex", gap: 28 }}>
          {col("Cổ phiếu 1", BP.loss, l, [["GIÁ", "Tăng mạnh", w("giá tăng mạnh")], ["BẰNG CHỨNG", "Ba lần thất bại ở 28, khối lượng lớn", w("nhưng ba lần thất bại")], ["CÓ THỂ", "Nguồn cung đang tăng", w("nên có thể nguồn cung đang tăng")]])}
          {col("Cổ phiếu 2", BP.teal, r, [["GIÁ", "Đi ngang", w("giá đi ngang")], ["BẰNG CHỨNG", "Khối lượng ở đáy vùng nhỏ dần", w("nhưng khối lượng ở đáy")], ["CÓ THỂ", "Nguồn cung đang cạn", w("nên có thể nguồn cung đang cạn")]])}
        </div>
        <Quote at={w("đây vẫn là hai giả thuyết")} tone="#B7791F" size={30} text="Vẫn là giả thuyết: cổ phiếu 1 có thể vượt 28, cổ phiếu 2 có thể thủng 14" />
      </Full>
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Dòng vốn lớn" title="Ai đứng sau dòng vốn lớn" />
      <Full gap={22}>
        <ChipGrid
          cols={4}
          height={96}
          chips={[
            { title: "Quỹ tương hỗ", text: "", icon: Users, at: w("quỹ tương hỗ") },
            { title: "Quỹ hưu trí", text: "", icon: PiggyBank, at: w("quỹ hưu trí") },
            { title: "Công ty bảo hiểm", text: "", icon: Shield, at: w("công ty bảo hiểm") },
            { title: "Quỹ ETF", text: "", icon: Layers, at: w("quỹ ETF") },
            { title: "Quỹ phòng hộ", text: "", icon: Scale, at: w("quỹ phòng hộ") },
            { title: "Bộ phận tự doanh", text: "", icon: ChartCandlestick, at: w("bộ phận tự doanh") },
            { title: "Ngân hàng", text: "", icon: Landmark, at: w("ngân hàng") },
            { title: "Tổ chức khác", text: "", icon: Building2, at: w("và các tổ chức tài chính") },
          ]}
        />
        <Row>
          <Note style={{ flex: 1 }} label="Mỗi bên một khác" icon={Users} tone="ink" at={w("Mỗi bên có mục tiêu riêng")} lines={[{ t: "Mục tiêu, quy mô vốn, thời gian, rủi ro", at: w("Mỗi bên có mục tiêu riêng") + 10 }, { t: "Cùng một ngày: quỹ này mua, quỹ kia bán", at: w("Cùng một ngày") }]} />
          <Note style={{ flex: 1 }} label="Để ý" icon={CircleHelp} tone="loss" at={w("Họ không ngồi chung")} lines={[{ t: "Họ không ngồi chung để bàn nhau", at: w("Họ không ngồi chung") }, { t: "Ta không biết chính xác ai làm gì", at: w("và ta cũng không biết") }]} />
        </Row>
      </Full>
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const is = w("Đây là một mô hình tư duy");
  const not = w("Composite Man không phải một cá nhân");
  const head = useAppear(w("gọi là Composite Man"));
  return (
    <>
      <BpTitle kicker="Dòng vốn lớn" title="Composite Man là gì" />
      <Full gap={22}>
        <div style={{ background: BP.ink, color: "#fff", borderRadius: 22, padding: "22px 36px", display: "flex", alignItems: "center", gap: 28, ...head }}>
          <UserRound size={62} color="#FFD24A" strokeWidth={2.2} style={{ flex: "none" }} />
          <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, lineHeight: 1.28 }}>
            <span style={{ color: "#FFD24A" }}>Composite Man:</span> tưởng tượng toàn bộ dòng vốn lớn như một người duy nhất
          </div>
        </div>
        <Row>
          <Note style={{ flex: 1 }} label="Là" icon={CircleCheck} at={is} lines={[{ t: "Một mô hình tư duy", at: is, b: "✓" }, { t: "Về hành vi tổng hợp của dòng vốn lớn", at: w("về hành vi tổng hợp"), b: "✓" }]} />
          <Note style={{ flex: 1.25 }} label="Không phải" icon={CircleX} tone="loss" at={not} lines={[{ t: "Một cá nhân", at: not, b: "✕" }, { t: "Một tổ chức cụ thể điều khiển thị trường", at: w("không phải một tổ chức cụ thể"), b: "✕" }, { t: "Mọi giao dịch đều có phối hợp", at: w("Và cũng không có nghĩa"), b: "✕" }]} />
        </Row>
        <Quote at={w("Giống như ta nói")} tone="#B7791F" size={28} text="Như câu “thị trường đang lo lắng”: không ai tên là thị trường" style={{ padding: "13px 26px" }} />
      </Full>
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Dòng vốn lớn" title="Năm câu hỏi Composite Man gợi ra" />
      <TwoCol
        left={
          <StepList
            size={29}
            gap={12}
            dimPast
            items={[
              { title: "Dòng vốn lớn có đang tích lũy không?", at: w("Dòng vốn lớn có đang") },
              { title: "Nguồn cung được hấp thụ hay gia tăng?", at: w("Nguồn cung đang được") },
              { title: "Có dấu hiệu phân phối ở vùng cao không?", at: w("Có dấu hiệu phân phối") },
              { title: "Thanh khoản đang được sử dụng thế nào?", at: w("Thanh khoản đang được") },
              { title: "Cán cân cung cầu có đang đổi không?", at: w("Và hành vi giá") },
            ]}
          />
        }
        right={
          <>
            <Note label="Trả lời bằng" icon={Eye} at={w("cả năm câu đều được")} lines={[{ t: "Giá, khối lượng và thời gian", at: w("bằng giá, khối lượng"), b: "✓" }]} />
            <Note label="Không cần" icon={CircleX} tone="loss" at={w("Không câu nào cần tin đồn")} lines={[{ t: "Tin đồn", at: w("Không câu nào cần tin đồn"), b: "✕" }, { t: "Tên một ông lớn nào", at: w("hay cần biết tên"), b: "✕" }]} />
          </>
        }
      />
    </>
  );
};

const [S14, S15] = quizPair({
  question: "Composite Man là gì?",
  answer: "B",
  revealPhrase: "Đáp án là B",
  options: [
    { key: "A", text: "Một quỹ lớn đang điều khiển thị trường", ask: "A, một quỹ lớn", why: "Hiểu nhầm phổ biến nhất: thua lỗ đổ cho bàn tay vô hình", whyPhrase: "Đáp án A là" },
    { key: "B", text: "Một mô hình tư duy về hành vi chung của dòng vốn lớn", ask: "B, một mô hình", why: "Công cụ để đặt câu hỏi về cung và cầu", whyPhrase: "Composite Man là một công cụ" },
    { key: "C", text: "Tên của một chỉ báo kỹ thuật", ask: "C, tên của", why: "Không đường vẽ nào mang tên Composite Man", whyPhrase: "Đáp án C cũng sai" },
  ],
});

const S16 = mythScene([
  ["Khối lượng lớn là cá mập đang gom", "Chỉ cho biết có nhiều giao dịch, không cho biết ai mua, ai bán", "Hiểu nhầm thứ nhất", "Khối lượng chỉ cho biết"],
  ["Đi ngang lâu thì chắc chắn tăng", "Cũng có thể là phân phối, và kết thúc bằng một đợt giảm", "Hiểu nhầm thứ hai", "Đi ngang cũng có thể"],
  ["Cứ theo dòng vốn lớn là thắng", "Tổ chức cũng có lúc sai, và ta có thể nhận ra dấu vết quá muộn", "Hiểu nhầm thứ ba", "Các tổ chức cũng có lúc sai"],
]);

const S17: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Xem trên app" />
      <Full gap={26}>
        <AppPath steps={[{ label: "Phương pháp Wyckoff", at: w("bạn mở trang") }, { label: "Nhập một mã", at: w("nhập một mã") }, { label: "Tab Tổng quan", at: w("rồi chọn tab Tổng quan") }]} />
        <Chips
          cols={3}
          height={150}
          chips={[
            { title: "Đang ủng hộ", text: "Bằng chứng cho nhận định", icon: TrendingUp, at: w("những gì đang ủng hộ") },
            { title: "Phản biện", text: "Bằng chứng chống lại", icon: TrendingDown, at: w("những gì phản biện"), tone: "loss" },
            { title: "Cần theo dõi", text: "Điều chưa rõ, chờ thêm", icon: Eye, at: w("và những gì cần theo dõi"), tone: "ink" },
          ]}
        />
        <Note label="Việc của bạn" icon={Search} at={w("Hãy tìm các dòng")} lines={[{ t: "Tìm các dòng nói về khối lượng", at: w("Hãy tìm các dòng"), b: "1" }, { t: "Quay lên biểu đồ, tự kiểm tra xem có đúng không", at: w("Rồi quay lên biểu đồ"), b: "2" }]} />
      </Full>
    </>
  );
};

const S18 = summaryScene([
  ["Giá ở gần cuối chuỗi", "Phía trước là thanh khoản, vị thế và cán cân cung cầu", Link2, "Thứ nhất"],
  ["Nhìn thêm khối lượng", "Tăng mạnh chưa chắc khỏe, đi ngang chưa chắc yếu", Activity, "Thứ hai"],
  ["Mô hình tư duy", "Composite Man để đặt câu hỏi, không phải nhân vật có thật", UserRound, "Thứ ba"],
]);

const S19 = practiceScene({
  subtitle: "Ghi ra giấy bốn dòng",
  rows: [
    ["Giá", "Tăng hay giảm?", "giá đang tăng hay giảm"],
    ["Cung cầu", "Thay đổi ra sao?", "cung cầu đang thay đổi"],
    ["Bằng chứng ủng hộ", "Một dòng", "một bằng chứng ủng hộ"],
    ["Bằng chứng phản biện", "Một dòng", "và một bằng chứng phản biện"],
  ],
  path: [["Phương pháp Wyckoff", "bạn mở trang"], ["Mã DEMO", "nhập mã DEMO"], ["Tab Tổng quan", "rồi chọn tab Tổng quan"]],
  next: { label: "Bài sau · 1.5", text: "Sống chung với bằng chứng trái nhau: tư duy xác suất", phrase: "Bài sau, ta học", textPhrase: "bằng tư duy xác suất" },
});

export const DayDu14 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.4",
  partNames: PARTS,
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 1, scene9: 2, scene10: 2, scene11: 3, scene12: 3, scene13: 3, scene14: 4, scene15: 4, scene16: 5, scene17: 5, scene18: 6, scene19: 6 },
  host: {
    scene1: [["Bạn", "than_thien"], ["Nếu phải chọn", "hoai_nghi"], ["Nhưng giá chỉ là", "nghiem_tuc"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Cách", "nghiem_tuc"], ["Giống như nhìn", "than_thien"]],
    scene4: [["Ta", "nghiem_tuc"], ["Để ý vị trí", "vui"]],
    scene5: [["Vì", "hoai_nghi"], ["Giả sử", "nghiem_tuc"], ["Con số này", "than_thien"]],
    scene6: [["Trở", "nghiem_tuc"], ["Rất nhiều cổ phiếu", "bat_ngo"], ["Chưa thể kết luận", "hoai_nghi"]],
    scene7: [["Còn", "nghiem_tuc"], ["Một cổ phiếu buồn tẻ", "vui"]],
    scene8: [["Vậy", "nghiem_tuc"], ["Phần lớn", "hoai_nghi"]],
    scene9: [["Bây", "than_thien"], ["Bạn hãy dừng", "hoai_nghi"]],
    scene10: [["Ta", "vui"], ["Nhưng hãy nhớ", "nghiem_tuc"]],
    scene11: [["Vậy", "hoai_nghi"], ["Đó là nhiều", "nghiem_tuc"]],
    scene12: [["Để", "than_thien"], ["Composite Man không phải", "nghiem_tuc"], ["Giống như ta nói", "vui"]],
    scene13: [["Lợi", "than_thien"], ["Dòng vốn lớn", "nghiem_tuc"], ["Hãy để ý", "vui"]],
    scene14: [["Đến", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene15: [["Đáp", "vui"], ["Đáp án A là", "nghiem_tuc"]],
    scene16: [["Có", "nghiem_tuc"], ["Hiểu nhầm thứ hai", "hoai_nghi"], ["Dấu vết là", "than_thien"]],
    scene17: [["Trên", "than_thien"]],
    scene18: [["Tóm", "nghiem_tuc"]],
    scene19: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
  },
  renderers: { scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10, scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17, scene18: S18, scene19: S19 },
});
