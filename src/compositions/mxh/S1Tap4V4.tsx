import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { useCue } from "../../paper/scene";
import { InvestorCharacter } from "../../characters/InvestorCharacter";
import { BigSlam, BookPage, CalendarCard, Camera, Kinetic, Snd, SourceLine, TrapTag, V4, makeV4, prog, useHit, useProg, useSpring, vnd } from "./v4/kit";
import { Apartment, MiniHome, PaperDoc, PiggyBank } from "./v4/nhaDat";

/**
 * Seri 1 Tập 4 "Nhà 2 tỷ cho thuê, vẫn âm 9 triệu mỗi tháng?" bản V4, dựng lại từ đầu 16/12/2026 theo phong cách Tập 3 V4.
 * Bản cũ giữ ở `S1Tap4.tsx` (`MXH-S1Tap4`) để đối chiếu. Kịch bản, số liệu, nguồn ở `scripts/mxh/s1-04-nha-dat-v4/`.
 * Căn hộ 2 tỷ và khoản vay 1,4 tỷ là ví dụ tự đặt. Seri 1 không ghi dòng "Giọng đọc AI" trên hình.
 *
 * `MXH-S1Tap4V4`: video. Âm thanh hiệu ứng dùng lại của Tập 3 V4.
 */

const D = "mxh/s1-04-nha-dat-v4";
const FX = "mxh/s1-03-vang-v4";
const FX0 = "mxh/nguoi-moi";
const KEYS = ["âm", "ưu", "đãi", "thả", "nổi", "gốc", "bốn", "nửa", "ký"];

const signed = (v: number) => `${v < 0 ? "−" : "+"}${vnd(Math.abs(v))}`;

const card: React.CSSProperties = {
  background: V4.white,
  border: `5px solid ${V4.ink}`,
  borderRadius: 24,
  boxShadow: "0 18px 30px -18px rgba(23,43,41,0.7)",
};

/* 01 CÚ SỐC ------------------------------------------------------------------------------------------------------- */

/** Dòng tiền đổi chiều ngay 0,8 giây đầu, trước cả lời đọc; đập lại đúng lúc đọc "âm chín triệu". */
const DROP = 24;

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const loss = cue("âm chín", 80);
  const why = cue("vì sao", 110);
  const hit = useHit(DROP, 12);
  const hit2 = useHit(loss, 8);
  const pulse = (at: number, peak: number) => interpolate(frame, [at - 2, at + 3, at + 16], [0, peak, 0.1 * peak], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const slam = Math.max(pulse(DROP, 1), pulse(loss, 0.7));
  const flow = 5_000_000 - 14_000_000 * prog(frame, DROP - 4, 8);
  const q = useSpring(why - 2);
  return (
    <BookPage tint={0.35 * prog(frame, DROP, 6)}>
      <Camera shots={[{ at: 0, scale: 1 }, { at: DROP - 3, scale: 1.1, x: 380, y: 900, d: 6 }]} shake={{ x: hit.x + hit2.x, y: hit.y + hit2.y }}>
        <div style={{ position: "absolute", top: 700, left: 600 }}>
          <Apartment width={260} sign="CHO THUÊ" />
        </div>
        <InvestorCharacter timeline={[{ at: -10, expression: "happy" }, { at: DROP, expression: "shocked" }]} enter={-30} height={640} x={20} y={680} />
      </Camera>
      <div style={{ position: "absolute", top: 305, left: 80, width: 700 }}>
        <Kinetic text="NHÀ 2 TỶ CHO THUÊ" at={-30} size={102} hi={["2", "TỶ"]} hiColor={V4.teal} />
      </div>
      <div style={{ position: "absolute", top: 530, left: 80, transform: `scale(${1 + 0.1 * slam}) translate(${hit.x + hit2.x}px, ${hit.y + hit2.y}px)`, transformOrigin: "0% 50%", filter: `drop-shadow(0 0 ${36 * slam}px rgba(220,38,38,${0.55 * slam}))` }}>
        <BigSlam at={DROP} size={120} rotate={-3} style={{ position: "relative" }}>
          −9.000.000đ
        </BigSlam>
      </div>
      <div style={{ position: "absolute", top: 300, left: 740, fontFamily: V4.serif, fontWeight: 900, fontSize: 230, lineHeight: 1, color: V4.red, opacity: frame < why - 2 ? 0 : Math.min(1, q * 2), transform: `rotate(10deg) scale(${0.6 + 0.4 * q})` }}>?</div>
      <div style={{ ...card, position: "absolute", top: 1120, left: 470, padding: "12px 26px" }}>
        <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 26, color: V4.inkSoft }}>Thu trừ chi mỗi tháng</div>
        <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 56, lineHeight: 1.05, color: flow < 0 ? V4.red : V4.emerald, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{signed(flow)}</div>
      </div>
      <SourceLine at={-20}>Ví dụ tự đặt: căn hộ 2 tỷ, vay 1,4 tỷ, lãi thả nổi 12%/năm. Cách tính ở phần sau</SourceLine>
      <Snd dir={FX} name="punch.wav" at={DROP - 4} volume={0.5} />
      <Snd dir={FX} name="mat-tien.wav" at={DROP + 2} volume={0.55} />
      <Snd dir={FX} name="punch.wav" at={loss - 3} volume={0.35} />
    </BookPage>
  );
};

/* 02 LỜI MỜI ------------------------------------------------------------------------------------------------------ */

const Plan: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const save = cue("sáu trăm", 15);
  const flat = cue("căn hộ", 45);
  const agent = cue("môi giới", 75);
  const loan = cue("vay thêm", 100);
  const rent = cue("tiền thuê", 120);
  const dream = cue("nghe như", 165);
  const top = prog(frame, agent - 6, 10);
  const swap = prog(frame, dream - 6, 10);
  const H = 400;
  const own = prog(frame, flat + 6, 14);
  const debt = prog(frame, loan - 4, 20);
  return (
    <BookPage>
      <div style={{ position: "absolute", top: 300, left: 80, width: 840, opacity: 1 - swap }}>
        <Kinetic text="KẾ HOẠCH CỦA MINH" at={2} size={76} hi={["KẾ", "HOẠCH"]} hiColor={V4.teal} />
      </div>
      <div style={{ position: "absolute", top: 300, left: 80, width: 840 }}>
        <Kinetic text="NGƯỜI THUÊ TRẢ NỢ HỘ?" at={dream - 4} size={76} hi={["TRẢ", "NỢ", "HỘ"]} hiColor={V4.gold} />
      </div>
      <InvestorCharacter timeline={[{ at: 0, expression: "confident" }, { at: agent, expression: "curious" }, { at: dream, action: "idea" }]} enter={2} height={560} x={0} y={730} />
      <div style={{ position: "absolute", top: 510, left: 130, opacity: Math.min(1, useSpring(save - 4) * 2) * (1 - top), transform: `scale(${0.7 + 0.3 * useSpring(save - 4)})` }}>
        <PiggyBank width={250} text="600TR" />
      </div>
      <div style={{ position: "absolute", top: 490, left: 640, opacity: Math.min(1, useSpring(flat - 4) * 2) * (1 - top), transform: `scale(${0.7 + 0.3 * useSpring(flat - 4)})` }}>
        <Apartment width={185} sign="2 TỶ" signColor={V4.ink} />
      </div>
      {/* lời môi giới thay chỗ heo đất và tòa nhà */}
      <div style={{ ...card, position: "absolute", top: 500, left: 80, width: 820, boxSizing: "border-box", padding: "18px 30px 22px", opacity: top, transform: `translateY(${(1 - top) * -40}px)` }}>
        <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 28, color: V4.inkSoft }}>Môi giới nói:</div>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.15, color: V4.ink }}>
          “Cứ vay thêm, <span style={{ color: V4.emerald, opacity: frame >= rent ? 1 : 0.15 }}>tiền thuê sẽ trả nợ giúp</span>”
        </div>
      </div>
      {/* cột vốn của căn hộ: 30% tự có, 70% vay */}
      <div style={{ position: "absolute", top: 790, left: 570, width: 330, height: H, boxSizing: "border-box", border: `5px dashed ${V4.inkSoft}`, borderRadius: 14, opacity: own }} />
      <div style={{ position: "absolute", top: 790 + H * 0.7, left: 570, width: 330, height: H * 0.3, boxSizing: "border-box", opacity: own, background: V4.emerald, border: `5px solid ${V4.ink}`, borderRadius: "0 0 14px 14px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: V4.sans, fontWeight: 800, fontSize: 36, color: V4.white }}>Vốn 600 triệu</div>
      {debt > 0 ? (
        <div style={{ position: "absolute", top: 790 + H * 0.7 * (1 - debt), left: 570, width: 330, height: H * 0.7 * debt + 5, boxSizing: "border-box", overflow: "hidden", background: V4.red, border: `5px solid ${V4.ink}`, borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: V4.serif, fontWeight: 900, fontSize: 56, lineHeight: 1.05, color: V4.white }}>
          <div style={{ opacity: prog(frame, loan + 8, 8) }}>
            VAY
            <br />
            1,4 tỷ
          </div>
        </div>
      ) : null}
      <SourceLine>Nhân vật và số tiền là ví dụ tự đặt, không phải giá trung bình ở Hà Nội</SourceLine>
      <Snd dir={FX0} name="lat-the.wav" at={save - 4} volume={0.35} />
      <Snd dir={FX0} name="lat-the.wav" at={flat - 4} volume={0.35} />
      <Snd dir={FX0} name="lat-the.wav" at={agent - 6} volume={0.35} />
    </BookPage>
  );
};

/* 03 BẪY 01: ƯU ĐÃI ------------------------------------------------------------------------------------------------ */

const Row: React.FC<{ at: number; label: string; sub: string; value: string; color: string }> = ({ at, label, sub, value, color }) => {
  const p = useSpring(at - 2);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * 50}px)`, marginBottom: 12 }}>
      <div>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: V4.ink }}>{label}</div>
        <div style={{ fontFamily: V4.sans, fontWeight: 600, fontSize: 27, color: V4.inkSoft }}>{sub}</div>
      </div>
      <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 56, color, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{value}</div>
    </div>
  );
};

const Fact: React.FC<{ at: number; label: string; value: string; color: string }> = ({ at, label, value, color }) => {
  const p = useSpring(at - 3);
  return (
    <div style={{ ...card, flex: 1, padding: "24px 10px 30px", textAlign: "center", opacity: Math.max(0, Math.min(1, p * 2)), transform: `translateY(${(1 - p) * 50}px)` }}>
      <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 36, color: V4.inkSoft }}>{label}</div>
      <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 110, lineHeight: 1.1, color, whiteSpace: "nowrap" }}>{value}</div>
    </div>
  );
};

const Promo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const first = cue("năm đầu", 62);
  const nine = cue("chín phần", 80);
  const loan = cue("vay một", 47);
  const pay = cue("mười triệu", 115);
  const rent = cue("tiền thuê", 150);
  const five = cue("năm triệu", 172);
  const sum = five + 14;
  const hit = useHit(sum, 8);
  const swap = prog(frame, five - 6, 8);
  const r = useSpring(sum, 10);
  return (
    <BookPage tint={0.3 * prog(frame, sum, 10)}>
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <TrapTag n={1} name="LÃI ƯU ĐÃI" at={2} />
      </div>
      <div style={{ position: "absolute", top: 390, left: 80, width: 840, opacity: 1 - swap }}>
        <Kinetic text="NĂM ĐẦU CHỈ 9%" at={first - 4} size={82} hi={["9%"]} hiColor={V4.emerald} />
      </div>
      <div style={{ position: "absolute", top: 390, left: 80, width: 840 }}>
        <Kinetic text="NĂM ĐẦU ĐÃ HỤT" at={five - 2} size={78} hi={["HỤT"]} hiColor={V4.red} />
      </div>
      <div style={{ ...card, position: "absolute", top: 530, left: 80, width: 820, boxSizing: "border-box", minHeight: 340, padding: "24px 30px", transform: `translate(${hit.x}px, ${hit.y}px)`, opacity: prog(frame, pay - 8, 8) }}>
        <Row at={pay} label="Tiền lãi" sub="1,4 tỷ × 9% ÷ 12 tháng" value="−10.500.000đ" color={V4.red} />
        <Row at={rent} label="Tiền thuê" sub="2 tỷ × 3% ÷ 12 tháng" value="+5.000.000đ" color={V4.emerald} />
        <div style={{ height: 6, background: V4.ink, borderRadius: 3, transform: `scaleX(${useProg(sum - 8, 8)})`, transformOrigin: "100% 50%" }} />
        <div style={{ textAlign: "right", marginTop: 8, fontFamily: V4.serif, fontWeight: 900, fontSize: 84, lineHeight: 1.05, color: V4.red, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", opacity: frame < sum ? 0 : Math.min(1, r * 2), transform: `scale(${1.4 - 0.4 * r})`, transformOrigin: "100% 50%" }}>−5.500.000đ</div>
      </div>
      {/* trước phép tính: khoản vay và mức lãi */}
      <div style={{ position: "absolute", top: 560, left: 80, width: 820, display: "flex", gap: 24, opacity: 1 - prog(frame, pay - 12, 6) }}>
        <Fact at={loan} label="Vay ngân hàng" value="1,4 tỷ" color={V4.red} />
        <Fact at={nine} label="Lãi năm đầu" value="9%" color={V4.emerald} />
      </div>
      <InvestorCharacter timeline={[{ at: 0, action: "calculate" }, { at: five, expression: "worried" }]} enter={0} height={400} x={60} y={890} />
      <div style={{ position: "absolute", top: 930, left: 620, opacity: useProg(first - 4, 8), transform: `rotate(4deg) scale(${0.7 + 0.3 * useSpring(first - 4)})` }}>
        <CalendarCard width={220} text="Năm 1" />
      </div>
      <div style={{ position: "absolute", top: 1165, left: 590, opacity: useProg(nine, 8), fontFamily: V4.hand, fontSize: 42, color: V4.teal, whiteSpace: "nowrap" }}>lãi ưu đãi 9%/năm</div>
      <SourceLine>Ví dụ tự đặt, chưa tính gốc. Vietcombank, BIDV: 9%/năm cố định 12 tháng (CafeF 02/12/2026). Tiền thuê khoảng 3%/năm giá nhà ở Hà Nội (Báo Xây dựng 08/10/2026)</SourceLine>
      <Snd dir={FX0} name="lat-the.wav" at={pay - 2} volume={0.35} />
      <Snd dir={FX0} name="lat-the.wav" at={rent - 2} volume={0.35} />
      <Snd dir={FX} name="punch.wav" at={sum - 2} volume={0.45} />
    </BookPage>
  );
};

/* 04 BẪY 02: THẢ NỔI (cao trào) ------------------------------------------------------------------------------------ */

const BASE = 1160;
const PX = 29; // px mỗi triệu

const Bar: React.FC<{ x: number; v: number; color: string; name: string }> = ({ x, v, color, name }) => (
  <>
    <div style={{ position: "absolute", left: x, top: BASE - v * PX, width: 160, height: v * PX, boxSizing: "border-box", background: color, border: `5px solid ${V4.ink}`, borderRadius: "12px 12px 0 0" }} />
    <div style={{ position: "absolute", left: x - 40, top: BASE - v * PX - 66, width: 240, textAlign: "center", fontFamily: V4.serif, fontWeight: 900, fontSize: 50, color, fontVariantNumeric: "tabular-nums" }}>{v.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}</div>
    <div style={{ position: "absolute", left: x - 40, top: BASE + 10, width: 240, textAlign: "center", fontFamily: V4.sans, fontWeight: 800, fontSize: 32, color: V4.ink }}>{name}</div>
  </>
);

const Floating: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const end = cue("hết ưu", 8);
  const twelve = cue("mười hai", 55);
  const pay = cue("mười bốn", 90);
  const rent = cue("tiền thuê", 108);
  const neg = cue("âm chín", 135);
  const wage = cue("gần trọn", 155);
  const goc = cue("mà chưa", 200);
  const hit = useHit(neg, 14);
  const v = 10.5 + 3.5 * prog(frame, twelve, Math.max(14, pay - twelve + 6));
  const drain = prog(frame, wage + 8, 26);
  const rentPop = 1 + 0.08 * Math.sin(Math.PI * Math.min(1, Math.max(0, (frame - rent) / 14)));
  const w = useSpring(wage - 4);
  return (
    <BookPage tint={0.2 + 0.6 * prog(frame, neg, 8)}>
      <Camera shots={[{ at: 0, scale: 1 }, { at: neg - 3, scale: 1.03, x: 480, y: 600, d: 6 }]} shake={hit}>
        <div style={{ position: "absolute", top: 300, left: 80 }}>
          <TrapTag n={2} name="LÃI THẢ NỔI" at={2} />
        </div>
        <div style={{ position: "absolute", top: 390, left: 80, width: 840, opacity: 1 - prog(frame, neg - 4, 4) }}>
          <Kinetic text="LÃI 9% → 12%" at={twelve - 6} size={104} hi={["12%"]} hiColor={V4.red} />
        </div>
        <BigSlam at={neg} size={124} rotate={-3} style={{ top: 400, left: 80 }}>
          −9.000.000đ
        </BigSlam>
        <div style={{ position: "absolute", left: 80, top: BASE, width: 410, height: 6, background: V4.ink, borderRadius: 3 }} />
        <div style={{ position: "absolute", inset: 0, transform: `scale(${rentPop})`, transformOrigin: `180px ${BASE}px` }}>
          <Bar x={100} v={5} color={V4.emerald} name="Tiền thuê" />
        </div>
        <Bar x={300} v={v} color={V4.red} name="Tiền lãi" />
        <div style={{ position: "absolute", left: 80, top: 610, fontFamily: V4.sans, fontWeight: 700, fontSize: 28, color: V4.inkSoft }}>triệu đồng/tháng</div>
        {/* khoảng hụt 9 triệu giữa hai cột */}
        <div style={{ position: "absolute", left: 100, top: BASE - 14 * PX, width: 160, height: 9 * PX - 74, boxSizing: "border-box", border: `5px dashed ${V4.red}`, borderRadius: 12, opacity: prog(frame, neg, 8), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: V4.serif, fontWeight: 900, fontSize: 60, color: V4.red }}>−9</div>
        <InvestorCharacter timeline={[{ at: 0, expression: "curious" }, { at: twelve, expression: "worried" }, { at: neg, expression: "shocked" }]} enter={0} height={400} x={510} y={840} />
        <div style={{ position: "absolute", top: 600, left: 660, opacity: 1 - prog(frame, wage - 8, 6), transform: `rotate(4deg) scale(${0.85 + 0.15 * useSpring(end)})` }}>
          <CalendarCard width={210} text={frame >= end ? "Năm 2" : "Năm 1"} />
        </div>
        {/* lương bình quân bị rút gần cạn */}
        <div style={{ ...card, position: "absolute", top: 580, left: 510, width: 390, boxSizing: "border-box", padding: "14px 22px 18px", opacity: frame < wage - 4 ? 0 : Math.min(1, w * 2), transform: `translateX(${(1 - w) * 60}px)` }}>
          <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 28, color: V4.inkSoft }}>Lương bình quân</div>
          <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 50, lineHeight: 1.05, color: V4.ink, whiteSpace: "nowrap" }}>9,2 triệu</div>
          <div style={{ height: 34, marginTop: 8, boxSizing: "border-box", background: V4.paper2, border: `4px solid ${V4.ink}`, borderRadius: 999, overflow: "hidden" }}>
            <div style={{ width: `${100 - 97.8 * drain}%`, height: "100%", background: V4.emerald }} />
          </div>
          <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 28, color: V4.red, marginTop: 6, opacity: drain }}>bù xong còn 0,2 triệu</div>
        </div>
        <div style={{ position: "absolute", top: 1170, left: 510, width: 390, textAlign: "center", opacity: useProg(goc, 8), transform: `scale(${0.8 + 0.2 * useSpring(goc)})` }}>
          <span style={{ display: "inline-block", fontFamily: V4.sans, fontWeight: 800, fontSize: 36, color: V4.white, background: V4.red, borderRadius: 999, padding: "8px 26px", whiteSpace: "nowrap" }}>CHƯA TRẢ GỐC!</span>
        </div>
      </Camera>
      <SourceLine>Ví dụ tự đặt: dư nợ 1,4 tỷ, chưa tính gốc, phí, thuế và giá nhà tăng hay giảm. Lãi thả nổi trung bình 12–15% (One Mount, CafeF 19/11/2026). Thu nhập bình quân quý III: Cục Thống kê</SourceLine>
      <Snd dir={FX} name="punch.wav" at={neg - 3} volume={0.5} />
      <Snd dir={FX} name="mat-tien.wav" at={neg + 2} volume={0.6} />
      <Snd dir={FX0} name="lat-the.wav" at={wage - 4} volume={0.35} />
      <Snd dir={FX0} name="cop.wav" at={goc} volume={0.35} />
    </BookPage>
  );
};

/* 05 VÌ SAO -------------------------------------------------------------------------------------------------------- */

const Why: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const three = cue("ba phần", 75);
  const loan = cue("lãi vay", 115);
  const four = cue("gấp bốn", 130);
  const down = prog(frame, loan - 2, 16);
  const tilt = 13 * down - 5 * prog(frame, three - 6, 10) * (1 - down);
  const hit = useHit(loan + 12, 10);
  const rad = (tilt * Math.PI) / 180;
  const CX = 490;
  const CY = 1010;
  const L = 270;
  const weight = (side: -1 | 1, size: number, color: string, big: string, small: string, at: number) => {
    const p = prog(frame, at - 6, 12);
    const x = CX + side * L * Math.cos(rad);
    const y = CY + side * L * Math.sin(rad);
    return (
      <div style={{ position: "absolute", left: x - size / 2, top: y - size * 0.8 - 12 - (1 - p) * 200, width: size, height: size * 0.8, boxSizing: "border-box", opacity: p, background: color, border: `5px solid ${V4.ink}`, borderRadius: 22, color: V4.white, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `rotate(${tilt}deg)`, transformOrigin: "50% 100%" }}>
        <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: size * 0.34, lineHeight: 1 }}>{big}</div>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: Math.max(30, size * 0.14), whiteSpace: "nowrap", marginTop: 6 }}>{small}</div>
      </div>
    );
  };
  return (
    <BookPage tint={0.3 * prog(frame, four, 10)}>
      <div style={{ position: "absolute", top: 300, left: 80, width: 840 }}>
        <Kinetic text="VÌ SAO LỆCH THẾ?" at={2} size={72} hi={["LỆCH"]} hiColor={V4.red} />
      </div>
      <InvestorCharacter timeline={[{ at: 0, expression: "curious" }, { at: loan + 10, expression: "shocked" }]} enter={0} height={400} x={290} y={440} />
      <Camera shots={[{ at: 0, scale: 1 }]} shake={hit}>
        <div style={{ position: "absolute", left: CX - 340, top: CY - 12, width: 680, height: 24, boxSizing: "border-box", background: "#8A5A36", border: `5px solid ${V4.ink}`, borderRadius: 14, transform: `rotate(${tilt}deg)` }} />
        <svg width={240} height={200} viewBox="0 0 240 200" style={{ position: "absolute", left: CX - 120, top: CY + 12, overflow: "visible" }}>
          <path d="M120 0 L 220 190 L 20 190 Z" fill={V4.teal} stroke={V4.ink} strokeWidth={5} strokeLinejoin="round" />
        </svg>
        {weight(-1, 200, V4.emerald, "3%", "Tiền thuê", three)}
        {weight(1, 260, V4.red, "12%", "Lãi vay", loan)}
      </Camera>
      <BigSlam at={four} size={170} rotate={8} style={{ top: 480, left: 680 }}>
        ×4
      </BigSlam>
      <div style={{ position: "absolute", top: 500, left: 80, width: 180, fontFamily: V4.hand, fontSize: 40, lineHeight: 1.1, color: V4.teal, opacity: useProg(three + 10, 8) }}>một năm, so với giá nhà</div>
      <SourceLine>Tiền thuê khoảng 3%/năm giá nhà: Batdongsan.com.vn (Báo Xây dựng 08/10/2026). 12%/năm là mức lãi dùng trong ví dụ, tính trên tiền vay. Chưa tính giá nhà tăng hay giảm</SourceLine>
      <Snd dir={FX0} name="lat-the.wav" at={three - 4} volume={0.35} />
      <Snd dir={FX} name="ket-sat.wav" at={loan + 6} volume={0.45} />
      <Snd dir={FX} name="punch.wav" at={four - 2} volume={0.4} />
    </BookPage>
  );
};

/* 06 BẪY 03: KHÓ BÁN ------------------------------------------------------------------------------------------------ */

const HardToSell: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const no = cue("không dễ", 25);
  const deal = cue("giao dịch", 62);
  const half = cue("giảm gần", 110);
  const price = cue("giá rao", 165);
  const pct = cue("mười ba", 205);
  const tag = useSpring(price - 2);
  const fall = prog(frame, half, 30);
  const sold = 3900 - 1800 * fall;
  return (
    <BookPage tint={0.25 * prog(frame, half, 20)}>
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <TrapTag n={3} name="KHÓ BÁN GẤP" at={2} />
      </div>
      <div style={{ position: "absolute", top: 390, left: 80, width: 840 }}>
        <Kinetic text="BÁN ĐI? KHÔNG DỄ" at={Math.max(4, no - 12)} size={72} hi={["KHÔNG", "DỄ"]} hiColor={V4.red} />
      </div>
      <div style={{ position: "absolute", top: 510, left: 100 }}>
        <Apartment width={230} sign="CẦN BÁN" signColor={V4.red} />
      </div>
      <InvestorCharacter timeline={[{ at: 0, expression: "curious" }, { at: half, expression: "worried" }]} enter={0} height={320} x={340} y={520} />
      {/* thẻ giá rao */}
      <div style={{ position: "absolute", top: 570, left: 650, width: 250, boxSizing: "border-box", background: V4.goldLight, border: `5px solid ${V4.ink}`, borderRadius: 20, padding: "18px 6px", textAlign: "center", opacity: frame < price - 2 ? 0 : Math.min(1, tag * 2), transform: `rotate(5deg) scale(${0.7 + 0.3 * tag})` }}>
        <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 30, color: V4.ink, whiteSpace: "nowrap" }}>Giá rao so đỉnh</div>
        <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 84, lineHeight: 1.1, color: V4.red, opacity: frame >= pct - 2 ? 1 : 0.1 }}>−13%</div>
      </div>
      {/* mỗi ngôi nhà là 100 căn bán lại được */}
      <div style={{ position: "absolute", top: 862, left: 80, width: 820, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: prog(frame, deal - 6, 10) }}>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 34, color: V4.ink }}>Chung cư bán lại · {fall > 0 ? "Quý 3" : "Quý 2"}</div>
        <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 54, color: fall > 0 ? V4.red : V4.teal, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{Math.round(sold).toLocaleString("vi-VN")} căn</div>
      </div>
      <div style={{ position: "absolute", top: 940, left: 80, width: 832, display: "flex", flexWrap: "wrap", rowGap: 6, columnGap: 7.5, opacity: prog(frame, deal - 2, 10) }}>
        {Array.from({ length: 39 }).map((_, i) => (
          <MiniHome key={i} on={i < 21 ? 1 : 1 - prog(frame, half + (38 - i) * 1.4, 6)} />
        ))}
      </div>
      <div style={{ position: "absolute", top: 1160, left: 80, width: 820, textAlign: "center", fontFamily: V4.hand, fontSize: 38, color: V4.teal, opacity: prog(frame, half + 40, 10) }}>Tháng 10 nhích lại: khoảng 750 căn, +23% so với tháng 9</div>
      <SourceLine>Hà Nội, mỗi hình nhà là 100 căn. Quý II khoảng 3.900 căn, quý III khoảng 2.100 căn; giá rao quý III thấp hơn đỉnh quý IV/2025 khoảng 13% (One Mount, CafeF 19/11/2026)</SourceLine>
      <Snd dir={FX} name="punch.wav" at={no - 2} volume={0.3} />
      <Snd dir={FX0} name="lat-the.wav" at={price - 2} volume={0.35} />
      <Snd dir={FX0} name="khoanh.wav" at={pct} volume={0.35} />
    </BookPage>
  );
};

/* 07 BÀI HỌC ------------------------------------------------------------------------------------------------------- */

const AskCard: React.FC<{ at: number; n: number; text: string; top: number; on: boolean }> = ({ at, n, text, top, on }) => {
  const p = useSpring(at);
  const frame = useCurrentFrame();
  if (frame < at - 1) return null;
  return (
    <div style={{ position: "absolute", top, left: 80, width: 820, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20, background: V4.white, border: `5px solid ${on ? V4.emerald : V4.ink}`, borderRadius: 24, padding: "14px 20px", boxShadow: on ? "0 18px 30px -16px rgba(16,185,129,0.6)" : "0 12px 22px -16px rgba(23,43,41,0.6)", opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * 80}px) scale(${on ? 1.02 : 0.98})`, transformOrigin: "0% 50%" }}>
      <div style={{ width: 76, height: 76, borderRadius: 999, background: V4.emerald, color: V4.white, fontFamily: V4.serif, fontWeight: 900, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
      <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 40, color: V4.ink, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

const Lesson: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const unsigned = cue("chưa ký", 18);
  const before = cue("trước khi", 35);
  const asks = [
    { at: cue("hết ưu", 80) - 4, text: "Hết ưu đãi, trả bao nhiêu?" },
    { at: cue("cho thuê", 120) - 4, text: "Cho thuê thật, được bao nhiêu?" },
    { at: cue("kẹt tiền", 160) - 4, text: "Kẹt tiền, bao lâu bán được?" },
  ];
  const active = asks.reduce((k, r, i) => (frame >= r.at ? i : k), -1);
  const swap = prog(frame, before - 6, 8);
  // hợp đồng mở cảnh thật lớn rồi thu về góc khi ba câu hỏi hiện ra
  const small = prog(frame, asks[0].at - 12, 14);
  const stamp = useSpring(unsigned, 10);
  return (
    <BookPage tint={-0.7 * prog(frame, unsigned, 20)}>
      <div style={{ position: "absolute", top: 300, left: 80, width: 840, opacity: 1 - swap }}>
        <Kinetic text="MINH CHƯA KÝ" at={0} size={96} hi={["CHƯA", "KÝ"]} hiColor={V4.emerald} />
      </div>
      <div style={{ position: "absolute", top: 300, left: 80, width: 840 }}>
        <Kinetic text="3 CÂU HỎI TRƯỚC KHI VAY" at={before - 4} size={88} hi={["3", "CÂU", "HỎI"]} hiColor={V4.emerald} />
      </div>
      {asks.map((r, i) => (
        <AskCard key={r.text} at={r.at} n={i + 1} text={r.text} top={510 + i * 130} on={active === i} />
      ))}
      <div style={{ position: "absolute", top: 560 + 375 * small, left: 430 + 80 * small, transform: `scale(${1.15 - 0.35 * small}) rotate(2deg)`, transformOrigin: "0% 0%" }}>
        <PaperDoc width={400} title="HỢP ĐỒNG VAY">
          <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 26, color: V4.inkSoft, marginTop: 26, height: 60 }}>Chữ ký: …………………</div>
        </PaperDoc>
        <div style={{ position: "absolute", top: 110, left: 50, border: `8px solid ${V4.emerald}`, borderRadius: 14, color: V4.emerald, background: "rgba(255,253,248,0.9)", fontFamily: V4.serif, fontWeight: 900, fontSize: 60, padding: "0 18px", whiteSpace: "nowrap", opacity: frame < unsigned ? 0 : Math.min(1, stamp * 2), transform: `rotate(-10deg) scale(${1.6 - 0.6 * stamp})` }}>CHƯA KÝ</div>
      </div>
      <InvestorCharacter timeline={[{ at: 0, expression: "confident" }, { at: before, action: "idea" }, { at: asks[2].at + 30, action: "approve" }]} enter={0} height={560 - 220 * small} x={60 * small} y={700 + 220 * small} />
      <div style={{ position: "absolute", top: 1200, left: 490, opacity: useProg(asks[2].at + 14, 8) }}>
        <span style={{ display: "inline-block", fontFamily: V4.sans, fontWeight: 800, fontSize: 34, color: V4.white, background: V4.teal, borderRadius: 999, padding: "8px 26px", whiteSpace: "nowrap" }}>Lưu lại trước khi vay</span>
      </div>
      <SourceLine>Lựa chọn của nhân vật, không phải khuyến nghị</SourceLine>
      <Snd dir={FX0} name="cop.wav" at={unsigned} volume={0.4} />
      <Snd dir={FX0} name="buoc-1.wav" at={asks[0].at} volume={0.5} />
      <Snd dir={FX0} name="buoc-2.wav" at={asks[1].at} volume={0.5} />
      <Snd dir={FX0} name="buoc-3.wav" at={asks[2].at} volume={0.5} />
    </BookPage>
  );
};

/* 08 TẬP SAU ------------------------------------------------------------------------------------------------------- */

const Next: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const offer = cue("có nơi", 38);
  const high = cue("lãi cao", 68);
  const trust = cue("có nên", 100);
  const meet = cue("cùng tìm", 125);
  const end = meet + 46;
  const swap = prog(frame, offer - 6, 14);
  const qp = useProg(trust, 10);
  const outro = prog(frame, end, 10);
  return (
    <BookPage tint={0.3 * prog(frame, trust, 12)}>
      <Camera shots={[{ at: 0, scale: 1 }, { at: meet - 4, scale: 1.04, x: 640, y: 500, d: 16 }]}>
        <div style={{ position: "absolute", top: 300, left: 80, opacity: useProg(offer, 8) }}>
          <div style={{ display: "inline-block", fontFamily: V4.sans, fontWeight: 800, fontSize: 34, color: V4.white, background: V4.teal, borderRadius: 999, padding: "8px 24px" }}>TẬP 05: TRÁI PHIẾU</div>
        </div>
        <div style={{ position: "absolute", top: 380, left: 80, width: 840, opacity: 1 - prog(frame, high - 8, 6) }}>
          <Kinetic text="KHÔNG ĐỦ TIỀN MUA NHÀ?" at={2} size={84} hi={["MUA", "NHÀ?"]} hiColor={V4.teal} />
        </div>
        <div style={{ position: "absolute", top: 380, left: 80, width: 840 }}>
          <Kinetic text="LÃI CAO HƠN NGÂN HÀNG?" at={high - 4} size={84} hi={["LÃI", "CAO"]} hiColor={V4.gold} />
        </div>
        <div style={{ position: "absolute", top: 660, left: 580 + swap * 420, opacity: 1 - swap }}>
          <Apartment width={290} />
        </div>
        <div style={{ position: "absolute", top: 660, left: 490 + (1 - swap) * 300, opacity: swap, transform: "rotate(4deg)" }}>
          <PaperDoc width={370} title="TRÁI PHIẾU" color={V4.gold}>
            <div style={{ marginTop: 22, display: "flex", gap: 10 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ flex: 1, textAlign: "center", border: `3px dashed ${V4.gold}`, borderRadius: 8, padding: "12px 0", fontFamily: V4.sans, fontWeight: 800, fontSize: 30, color: V4.gold, opacity: prog(frame, high + i * 6, 6) }}>lãi</div>
              ))}
            </div>
          </PaperDoc>
        </div>
        <div style={{ position: "absolute", top: 930, left: 690, fontFamily: V4.serif, fontWeight: 900, fontSize: 270, lineHeight: 1, color: V4.red, opacity: qp, transform: `rotate(10deg) scale(${0.6 + 0.4 * qp})`, textShadow: `0 6px 0 ${V4.white}` }}>?</div>
        <InvestorCharacter timeline={[{ at: 0, expression: "worried" }, { at: offer, expression: "curious" }, { at: high, expression: "happy" }, { at: trust, expression: "thinking" }]} enter={0} height={560} x={0} y={660} />
      </Camera>
      <div style={{ position: "absolute", top: 1226, left: 80, width: 820, textAlign: "center", opacity: useProg(meet + 6, 8) }}>
        <span style={{ display: "inline-block", fontFamily: V4.sans, fontWeight: 800, fontSize: 40, color: V4.white, background: V4.teal, borderRadius: 999, padding: "12px 40px", boxShadow: `0 8px 0 ${V4.emerald}` }}>+ THEO DÕI PAPER2PRO</span>
      </div>
      <AbsoluteFill style={{ background: V4.paper, opacity: outro, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Img src={staticFile("brand/logo-paper2pro-wordmark-light.png")} style={{ width: 620, transform: `scale(${0.92 + 0.08 * outro})` }} />
      </AbsoluteFill>
      <Snd dir={FX0} name="vuot-giay.wav" at={offer - 6} volume={0.4} />
      <Snd dir={FX0} name="ting.wav" at={meet + 10} volume={0.5} />
    </BookPage>
  );
};

export const S1Tap4V4 = makeV4(
  D,
  [
    { key: "hook", file: "scene1", Comp: Hook, tail: 18 },
    { key: "plan", file: "scene2", Comp: Plan, tail: 22 },
    { key: "promo", file: "scene3", Comp: Promo, tail: 34 },
    { key: "floating", file: "scene4", Comp: Floating, tail: 26 },
    { key: "why", file: "scene5", Comp: Why, tail: 26 },
    { key: "sell", file: "scene6", Comp: HardToSell, tail: 24 },
    { key: "lesson", file: "scene7", Comp: Lesson, tail: 30 },
    { key: "next", file: "scene8", Comp: Next, tail: 32 },
  ],
  "Nhà đất · Tập 4/6",
  KEYS,
  { file: "nhac-nen.wav", volume: 0.38, pause: 0.7 },
);
