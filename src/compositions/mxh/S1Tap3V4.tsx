import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { useCue } from "../../paper/scene";
import { InvestorCharacter } from "../../characters/InvestorCharacter";
import {
  Banknote,
  Basket,
  BigSlam,
  BookPage,
  CalendarCard,
  Camera,
  CrowdPerson,
  EpisodeContext,
  GoldBar,
  HouseArt,
  IllusTag,
  InflationWave,
  Kinetic,
  MineCart,
  MoneyCounter,
  NewsPop,
  Printer,
  Safe,
  Shield,
  ShopCounter,
  Snd,
  SourceLine,
  TrapTag,
  V4,
  Wallet,
  makeV4,
  prog,
  useHit,
  useProg,
  useSpring,
} from "./v4/kit";

/**
 * Seri 1 Tập 3 "Vàng — kênh trú ẩn hay bẫy đu đỉnh?" bản V4 (Premium Financial Illustrated Notebook, kể chuyện theo
 * nhân vật Minh). V3 giữ nguyên ở `S1Tap3.tsx` (`MXH-S1Tap3`) để đối chiếu. Lời đọc, kiểm số liệu, báo cáo chất lượng ở
 * `scripts/mxh/s1-03-vang-v4/`. Số 100 triệu / 97 triệu là số minh họa, không phải giá vàng thị trường.
 *
 * `MXH-S1Tap3V4`: video hook C (người dùng chọn 15/12/2026). `MXH-S1Tap3V4-HookA`, `-HookB`: preview hook A, B (cảnh hook + cảnh 2).
 * `MXH-S1Tap3V4-Thumb`: thumbnail 1080×1920.
 */

const D = "mxh/s1-03-vang-v4";
const KEYS = ["lỗ", "chênh", "lệch", "hữu", "đuổi.", "kẹt.", "lãi,", "phòng", "thủ.", "âm"];

/* 01 THE SHOCK --------------------------------------------------------------------------------------------------- */

const HOOKS = {
  a: { headline: "GIÁ VÀNG CHƯA GIẢM", hi: ["CHƯA", "GIẢM"], loss: "lỗ ba", fallback: 84 },
  b: { headline: "MINH VỪA MUA VÀNG", hi: ["VÀNG"], loss: "ba triệu", fallback: 49 },
  c: { headline: "MUA VÀNG CHỐNG LẠM PHÁT", hi: ["LẠM", "PHÁT"], loss: "lỗ ngay", fallback: 78, day: "ngày đầu", size: 80 },
} as const;

/** Khung số tiền rơi (0,8 giây): trong 1,5 giây đầu như review đề xuất. */
const DROP = 24;

const makeHook = (variant: keyof typeof HOOKS): React.FC => {
  const H = HOOKS[variant];
  const Hook: React.FC = () => {
    const cue = useCue();
    const loss = cue(H.loss, H.fallback);
    // review ChatGPT: hook phải chuyển động ngay, số tiền rơi trong 1,5 giây đầu (trước cả lời đọc), rồi đập lại lúc đọc "lỗ"
    const drop = Math.min(DROP, loss);
    const hit = useHit(drop, 12);
    const hit2 = useHit(loss, 8);
    const frame = useCurrentFrame();
    const pulse = (at: number, peak: number) => interpolate(frame, [at - 2, at + 3, at + 16], [0, peak, 0.1 * peak], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const slam = loss - drop > 12 ? Math.max(pulse(drop, 1), pulse(loss, 0.7)) : pulse(loss, 1);
    const day = "day" in H ? cue(H.day, loss + 10) : null;
    return (
      <BookPage tint={0.35 * prog(frame, drop, 6)}>
        <Camera shots={[{ at: 0, scale: 1 }, { at: drop - 3, scale: 1.2, x: 380, y: 400, d: 6 }]} shake={{ x: hit.x + hit2.x, y: hit.y + hit2.y }}>
          <div style={{ position: "absolute", top: 310, left: 80, width: 840 }}>
            <Kinetic text={H.headline} at={-30} size={"size" in H ? H.size : 98} hi={[...H.hi]} hiColor={V4.gold} />
          </div>
          <InvestorCharacter timeline={[{ at: -10, action: "holdGold" }, { at: drop, expression: "shocked" }]} enter={-30} height={720} x={30} y={600} />
        </Camera>
        {/* con số lỗ có ngay từ khung đầu, đập lại đúng lúc đọc "lỗ ba triệu" */}
        <div style={{ position: "absolute", top: 520, left: 80, transform: `scale(${1 + 0.16 * slam}) rotate(${-3 * slam}deg) translate(${hit.x + hit2.x}px, ${hit.y + hit2.y}px)`, transformOrigin: "0% 50%", filter: `drop-shadow(0 0 ${36 * slam}px rgba(220,38,38,${0.55 * slam}))` }}>
          <BigSlam at={drop} size={124} rotate={-3} style={{ position: "relative" }}>
            −3.000.000đ
          </BigSlam>
        </div>
        <MoneyCounter keys={[{ at: 0, v: 100_000_000 }, { at: drop - 4, v: 97_000_000 }]} label="Tài sản của Minh" size={54} style={{ position: "absolute", top: 1110, left: 540 }} d={8} />
        {day !== null ? (
          <div style={{ position: "absolute", top: 890, left: 820, opacity: useProg(day - 2, 6), transform: `rotate(6deg) scale(${0.7 + 0.3 * useSpring(day - 2)})` }}>
            <CalendarCard width={140} text="Ngày 1" />
          </div>
        ) : null}
        <IllusTag style={{ top: 1040, left: 560 }}>Số liệu minh họa</IllusTag>
        <Snd dir={D} name="punch.wav" at={drop - 4} volume={0.5} />
        <Snd dir={D} name="mat-tien.wav" at={drop + 2} volume={0.6} />
        {loss - drop > 12 ? <Snd dir={D} name="punch.wav" at={loss - 3} volume={0.35} /> : null}
      </BookPage>
    );
  };
  return Hook;
};

/* 02 FLASHBACK --------------------------------------------------------------------------------------------------- */

const Flashback: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const erode = cue("mất dần", 25);
  const decide = cue("quyết định", 71);
  const gold = cue("sang vàng", 89);
  const ask = cue("đúng không", 148);
  const shrink = prog(frame, erode, 40);
  const g = useSpring(gold - 4);
  const q = useProg(ask - 6, 10);
  return (
    <BookPage>
      <div style={{ position: "absolute", top: 300, left: 80, fontFamily: V4.hand, fontSize: 40, color: V4.teal }}>Trước đó…</div>
      <div style={{ position: "absolute", top: 350, left: 80, width: 840, opacity: 1 - q }}>
        <Kinetic text="TIỀN MẤT SỨC MUA" at={2} size={80} hi={["SỨC", "MUA"]} hiColor={V4.red} />
      </div>
      <div style={{ position: "absolute", top: 350, left: 80, width: 840, opacity: q }}>
        <Kinetic text="VÀNG LÀ GIẢI PHÁP?" at={ask - 6} size={80} hi={["VÀNG"]} hiColor={V4.gold} />
      </div>
      <InvestorCharacter
        timeline={[{ at: 0, action: "checkWallet", expression: "worried" }, { at: decide, expression: "confident" }, { at: gold + 20, action: "holdGold" }]}
        enter={2}
        height={680}
        x={20}
        y={640}
      />
      {/* sức mua bị bào mòn */}
      <div style={{ position: "absolute", top: 560, left: 560, opacity: 1 - prog(frame, gold - 6, 10) }}>
        <div style={{ transform: `scale(${1 - 0.3 * shrink})`, transformOrigin: "50% 50%", filter: `saturate(${1 - 0.7 * shrink})` }}>
          <Banknote width={360} text="TIẾT KIỆM" />
        </div>
        <div style={{ marginTop: 26, fontFamily: V4.sans, fontWeight: 700, fontSize: 30, color: V4.ink }}>Sức mua</div>
        <div style={{ width: 320, height: 34, background: V4.paper2, border: `4px solid ${V4.ink}`, borderRadius: 999, overflow: "hidden" }}>
          <div style={{ width: `${100 - 45 * shrink}%`, height: "100%", background: shrink > 0.5 ? V4.red : V4.emerald }} />
        </div>
        <div style={{ fontFamily: V4.hand, fontSize: 30, color: V4.red, marginTop: 6, opacity: shrink }}>lạm phát bào mòn dần</div>
      </div>
      {/* thỏi vàng xuất hiện như lời giải */}
      <div style={{ position: "absolute", top: 620, left: 560 + (1 - g) * 300, opacity: Math.min(1, g * 2), transform: `rotate(${-6 + g * 6}deg)` }}>
        <GoldBar width={330} shine={prog(frame, gold + 6, 30)} />
      </div>
      <div style={{ position: "absolute", top: 860, left: 700, fontFamily: V4.serif, fontWeight: 900, fontSize: 220, color: V4.gold, opacity: q, transform: `scale(${0.6 + 0.4 * q}) rotate(8deg)` }}>?</div>
      <Snd dir={D} name="gd-vang.wav" at={gold - 2} volume={0.35} />
    </BookPage>
  );
};

/* 03 SPREAD TRAP ------------------------------------------------------------------------------------------------- */

/** Một dòng của phép tính: nhãn nhỏ bên trái, số lớn canh phải, bật lên ở `at`. */
const EqRow: React.FC<{ at: number; label: string; value: string; sign?: string }> = ({ at, label, value, sign }) => {
  const p = useSpring(at - 2);
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * 40}px)` }}>
      <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 26, color: V4.inkSoft, whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 48, color: sign ? V4.ink : V4.ink, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
        {sign ? <span style={{ color: V4.red, marginRight: 10 }}>{sign}</span> : null}
        {value}
      </div>
    </div>
  );
};

const Spread: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const buy = cue("một trăm", 38);
  const sell = cue("bán ngay", 84);
  const back = cue("chín mươi", 120);
  const gone = cue("ba triệu", 162);
  const hit = useHit(gone, 10);
  const pay = prog(frame, buy - 6, 14); // tiền sang quầy
  const getGold = prog(frame, buy + 8, 14); // vàng sang Minh
  const ret = prog(frame, sell, 14); // vàng về quầy
  const fly = prog(frame, gone, 26);
  return (
    <BookPage>
      <Camera shots={[{ at: 0, scale: 1 }, { at: gone - 2, scale: 1.06, x: 600, y: 600, d: 10 }]} shake={hit}>
        <div style={{ position: "absolute", top: 300, left: 80 }}>
          <TrapTag n={1} name="CHÊNH LỆCH MUA BÁN" at={2} />
        </div>
        <div style={{ position: "absolute", top: 400, left: 90 }}>
          <ShopCounter width={820} />
        </div>
        {/* tiền và vàng qua lại quầy */}
        <div style={{ position: "absolute", top: 900 - pay * 220, left: 300 + pay * 40, opacity: pay > 0 && pay < 1 ? 1 : 0 }}>
          <Banknote width={180} text="100TR" />
        </div>
        <div style={{ position: "absolute", top: 640 + (getGold - ret) * 260, left: 290 - (getGold - ret) * 40, transform: `rotate(${(getGold - ret) * -10}deg)`, zIndex: 2 }}>
          <GoldBar width={200} text="1 LƯỢNG" shine={prog(frame, buy + 22, 24)} />
        </div>
        <InvestorCharacter
          timeline={[{ at: 0, action: "buy", expression: "happy" }, { at: buy + 18, expression: "happy" }, { at: sell, expression: "curious" }, { at: gone, expression: "shocked" }]}
          enter={2}
          height={590}
          x={-20}
          y={710}
        />
      </Camera>
      {/* phép tính lớn: từng số hiện đúng lúc đọc */}
        <div style={{ position: "absolute", top: 925, left: 400, width: 560, background: V4.white, border: `5px solid ${V4.ink}`, borderRadius: 24, padding: "16px 24px 18px", boxShadow: "0 18px 30px -18px rgba(23,43,41,0.7)", opacity: useProg(buy - 4, 8), transform: `translate(${hit.x}px, ${(1 - useSpring(buy - 4)) * 50 + hit.y}px)`, zIndex: 3 }}>
          <EqRow at={buy} label="Giá mua" value="100.000.000đ" />
          <EqRow at={back - 2} label="Bán lại ngay" value="97.000.000đ" sign="−" />
          <div style={{ height: 6, background: V4.ink, borderRadius: 3, margin: "8px 0 6px", transform: `scaleX(${useProg(gone - 6, 8)})`, transformOrigin: "100% 50%" }} />
          <div style={{ textAlign: "right", fontFamily: V4.serif, fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: V4.red, fontVariantNumeric: "tabular-nums", opacity: Math.min(1, useSpring(gone, 10) * 2), transform: `scale(${1.5 - 0.5 * useSpring(gone, 10)})`, transformOrigin: "100% 50%", whiteSpace: "nowrap" }}>
            = −3.000.000đ
          </div>
        </div>
      <div style={{ position: "absolute", top: 1150 - fly * 300, left: 700 + fly * 160, zIndex: 4, opacity: fly > 0 ? 1 - Math.max(0, fly - 0.7) / 0.3 : 0, transform: `rotate(${fly * 30}deg)` }}>
        <Banknote width={160} text="3TR" color="#F87171" />
      </div>
      <IllusTag style={{ top: 860, left: 650 }}>Số liệu minh họa</IllusTag>
      <SourceLine>Thực tế 14/12/2026: vàng miếng SJC tiệm mua vào 132, bán ra 136 triệu/lượng, chênh 4 triệu (Doanh nghiệp Kinh tế Xanh)</SourceLine>
      <Snd dir={D} name="gd-vang.wav" at={buy + 8} volume={0.55} />
      <Snd dir={D} name="gd-vang.wav" at={sell + 4} volume={0.35} />
      <Snd dir={D} name="mat-tien.wav" at={gone} volume={0.65} />
    </BookPage>
  );
};

/* 04 WHY GOLD HAS VALUE ------------------------------------------------------------------------------------------ */

const Value: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const supply = cue("nguồn cung", 52);
  const so = cue("vì vậy", 143);
  const protect = cue("bảo vệ", 187);
  const split = prog(frame, supply - 6, 12) * (1 - prog(frame, so - 6, 12));
  const intro = 1 - prog(frame, supply - 6, 10);
  const build = prog(frame, so, 30);
  const wave = prog(frame, so + 10, 40);
  return (
    <BookPage>
      <div style={{ position: "absolute", top: 310, left: 80, width: 840, opacity: 1 - prog(frame, so - 6, 8) }}>
        <Kinetic text="NGUỒN CUNG HỮU HẠN" at={supply} size={92} hi={["HỮU", "HẠN"]} hiColor={V4.gold} />
      </div>
      <div style={{ position: "absolute", top: 310, left: 80, width: 840 }}>
        <Kinetic text="BẢO VỆ SỨC MUA DÀI HẠN" at={protect - 4} size={86} hi={["BẢO", "VỆ"]} hiColor={V4.emerald} />
      </div>
      {/* mở cảnh: thỏi vàng lớn */}
      <div style={{ position: "absolute", top: 640, left: 230, opacity: intro, transform: `scale(${1 + 0.05 * Math.sin(frame / 12)})` }}>
        <GoldBar width={620} shine={prog(frame, 6, 36)} />
      </div>
      {/* chia đôi: máy in tiền và mỏ vàng */}
      <div style={{ position: "absolute", top: 560, left: 70, width: 400, textAlign: "center", opacity: split, transform: `translateX(${(1 - split) * -60}px)` }}>
        <Printer width={360} speed={2} />
        {/* xấp tiền in ra dày dần */}
        <div style={{ position: "relative", height: 150, marginTop: -6 }}>
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: 90 + (i % 2) * 8, bottom: i * 9, opacity: prog(frame, supply - 4 + i * 5, 4), transform: `rotate(${(i % 3) - 1}deg)` }}>
              <div style={{ width: 210, height: 28, background: "#5FB89A", border: `4px solid ${V4.ink}`, borderRadius: 6 }} />
            </div>
          ))}
        </div>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 36, color: V4.red }}>Tiền giấy: in thêm được</div>
      </div>
      <div style={{ position: "absolute", top: 560, left: 520, width: 400, textAlign: "center", opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
        <div style={{ transform: `translateX(${Math.sin(frame / 9) * 3}px)` }}>
          <MineCart width={340} fill={prog(frame, supply + 10, 110)} />
        </div>
        <div style={{ height: 150, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ fontFamily: V4.hand, fontSize: 36, color: V4.inkSoft }}>chậm, có giới hạn…</div>
        </div>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 36, color: V4.gold }}>Vàng: khai thác có hạn</div>
      </div>
      <div style={{ position: "absolute", top: 560, left: 495, width: 6, height: 700, background: V4.ink, opacity: split * 0.6 }} />
      {/* khiên vàng che giỏ hàng trước sóng lạm phát */}
      <div style={{ position: "absolute", top: 520, left: 430, opacity: prog(frame, so - 4, 8) }}>
        <Shield size={330} build={build} glow={prog(frame, protect, 14)} />
      </div>
      <div style={{ position: "absolute", top: 880, left: 700, opacity: prog(frame, so + 4, 10) }}>
        <Basket width={220} />
      </div>
      <div style={{ position: "absolute", top: 1150 - wave * 60, left: 80, opacity: prog(frame, so + 8, 10) }}>
        <InflationWave width={840} level={wave} />
      </div>
      {frame >= so ? <InvestorCharacter timeline={[{ at: so, expression: "confident" }]} height={560} x={20} y={640} /> : null}
      <div style={{ position: "absolute", top: 520, left: 80, width: 360, fontFamily: V4.hand, fontSize: 36, color: V4.teal, opacity: prog(frame, protect + 12, 10) }}>
        “có thể”: không có nghĩa vàng luôn tăng giá
      </div>
      <Snd dir="mxh/nguoi-moi" name="may-in.wav" at={supply} volume={0.25} />
      <Snd dir={D} name="ket-sat.wav" at={so + 24} volume={0.3} />
    </BookPage>
  );
};

/* 05 FOMO TRAP --------------------------------------------------------------------------------------------------- */

/** Đường giá minh họa: tăng mạnh tới đỉnh rồi quay đầu. Tọa độ trong khung 840×560. */
const UP = [
  [0, 470], [80, 450], [150, 420], [220, 400], [290, 330], [360, 300], [420, 220], [480, 170], [540, 90], [590, 40],
];
const DOWN = [
  [590, 40], [630, 120], [670, 200], [720, 250], [780, 330], [840, 380],
];
const along = (pts: number[][], t: number) => {
  const n = pts.length - 1;
  const f = Math.min(n - 1e-6, Math.max(0, t * n));
  const i = Math.floor(f);
  const k = f - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
};
const pathTo = (pts: number[][], t: number) => {
  const n = pts.length - 1;
  const f = Math.max(0, Math.min(n, t * n));
  const out = pts.slice(0, Math.floor(f) + 1).map((p) => `${p[0]},${p[1]}`);
  const head = along(pts, t);
  out.push(`${head[0]},${head[1]}`);
  return `M ${out.join(" L ")}`;
};

const Fomo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const rise = cue("tăng mạnh", 77);
  const fear = cue("sợ bỏ", 98);
  const chase = cue("mua đuổi", 127);
  const turn = cue("quay đầu", 173);
  const stuck = cue("mắc kẹt", 203);
  const up = prog(frame, rise - 12, chase + 8 - (rise - 12));
  const down = prog(frame, turn - 6, 22);
  const OX = 120, OY = 760;
  const head = down > 0 ? along(DOWN, down) : along(UP, up);
  const minhAt = along(UP, Math.min(up, 1));
  const hit = useHit(turn, 8);
  return (
    <BookPage tint={0.5 * prog(frame, turn, 12)}>
      <Camera
        shots={[
          { at: 0, scale: 1 },
          { at: rise - 10, scale: 1.06, x: OX + 200, y: OY + 400, d: 20 },
          { at: chase - 4, scale: 1.25, x: OX + 560, y: OY + 120, d: 14 },
          { at: turn - 2, scale: 1.0, x: OX + 700, y: OY + 300, d: 10 },
        ]}
        shake={hit}
      >
        <svg width={840} height={560} viewBox="0 0 840 560" style={{ position: "absolute", left: OX, top: OY, overflow: "visible" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={0} y1={i * 120} x2={840} y2={i * 120} stroke={V4.paper2} strokeWidth={3} />
          ))}
          <path d={pathTo(UP, up)} fill="none" stroke={V4.emerald} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          {down > 0 ? <path d={pathTo(DOWN, down)} fill="none" stroke={V4.red} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /> : null}
          <circle cx={head[0]} cy={head[1]} r={14} fill={down > 0 ? V4.red : V4.emerald} stroke={V4.white} strokeWidth={5} />
          {/* điểm mua của Minh ở đỉnh */}
          <g opacity={prog(frame, chase + 6, 8)}>
            <line x1={590} y1={40} x2={840} y2={40} stroke={V4.red} strokeWidth={4} strokeDasharray="12 10" />
            <circle cx={590} cy={40} r={20} fill="none" stroke={V4.red} strokeWidth={6} />
            <text x={620} y={96} textAnchor="start" fontFamily={V4.sans} fontWeight={800} fontSize={34} fill={V4.red}>
              Minh mua
            </text>
          </g>
          {/* khoảng kẹt */}
          <g opacity={prog(frame, stuck - 4, 10)}>
            <line x1={820} y1={48} x2={820} y2={370} stroke={V4.red} strokeWidth={6} />
            <path d="M806 350 L 820 374 L 834 350" fill="none" stroke={V4.red} strokeWidth={6} />
            <text x={800} y={220} textAnchor="end" fontFamily={V4.hand} fontSize={42} fill={V4.red}>
              mắc kẹt
            </text>
          </g>
        </svg>
        {/* đám đông đổ xô theo đường giá */}
        <div style={{ position: "absolute", top: 1215, left: 60 + up * 300, display: "flex", gap: 6, opacity: prog(frame, rise - 4, 10) * (1 - 0.6 * down) * (1 - prog(frame, chase - 4, 8) + prog(frame, turn - 2, 8)) }}>
          {["#0F766E", "#D97706", "#64748B", "#10B981", "#B45309"].map((c, i) => (
            <div key={c} style={{ transform: `translateY(${Math.sin(frame / 4 + i) * 6}px)` }}>
              <CrowdPerson color={c} size={86} />
            </div>
          ))}
        </div>
        <InvestorCharacter
          timeline={[{ at: 0, expression: "curious" }, { at: rise, expression: "happy" }, { at: turn, expression: "shocked" }, { at: stuck, expression: "worried" }]}
          enter={2}
          height={270}
          x={OX + minhAt[0] - 135}
          y={OY + minhAt[1] - 275}
          fadeBottom={false}
        />
      </Camera>
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <TrapTag n={2} name="ĐU ĐỈNH" at={2} />
      </div>
      <div style={{ position: "absolute", top: 390, left: 80, width: 840 }}>
        <Kinetic text="SỢ BỎ LỠ CƠ HỘI" at={fear - 2} size={76} hi={["BỎ", "LỠ"]} hiColor={V4.red} />
      </div>
      <NewsPop at={rise + 4} title="Vàng lập đỉnh mới!" style={{ top: 520, left: 80, width: 460 }} />
      <NewsPop at={fear + 10} title="Người xếp hàng mua vàng" style={{ top: 650, left: 80, width: 460 }} />
      <IllusTag style={{ top: 306, left: 400 }}>Biểu đồ minh họa</IllusTag>
      <SourceLine>Thực tế năm 2026: vàng SJC bán ra đỉnh 190,3 triệu/lượng (29/01), giữa tháng 12 tiệm mua lại 132 triệu (24h, Doanh nghiệp Kinh tế Xanh)</SourceLine>
      <Snd dir={D} name="bien-dong.wav" at={rise - 8} volume={0.3} />
      <Snd dir={D} name="punch.wav" at={turn - 2} volume={0.45} />
      <Snd dir={D} name="mat-tien.wav" at={stuck} volume={0.35} />
    </BookPage>
  );
};

/* 06 CASH FLOW TRAP ---------------------------------------------------------------------------------------------- */

const CashFlow: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const noInt = cue("không trả", 37);
  const ten = cue("mười năm", 118);
  const same = cue("một chỉ", 146);
  const put = prog(frame, 4, 22);
  const close = prog(frame, 30, 10);
  const open = prog(frame, same - 4, 14);
  const door = Math.max(0, 1 - close) + open;
  // lịch lật từ năm 1 tới năm 10, xong đúng lúc đọc "mười năm"
  const yi = Math.max(1, Math.min(10, 1 + Math.floor(((frame - 50) / Math.max(1, ten - 50)) * 9.999)));
  const year = `Năm ${yi}`;
  const yp = frame < 50 ? 0 : 1;
  const yStart = 50 + ((yi - 1) / 9) * (ten - 50);
  const yearPop = frame >= 50 ? 1 + 0.1 * Math.max(0, 1 - (frame - yStart) / 4) : 0;
  return (
    <BookPage>
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <TrapTag n={3} prefix="HẠN CHẾ" color={V4.gold} name="KHÔNG TẠO DÒNG TIỀN" at={2} />
      </div>
      <div style={{ position: "absolute", top: 390, left: 80, width: 840, opacity: 1 - prog(frame, same + 20, 8) }}>
        <Kinetic text="KHÔNG LÃI · KHÔNG CỔ TỨC" at={noInt - 4} size={74} hi={["LÃI", "CỔ", "TỨC"]} hiColor={V4.red} />
      </div>
      <div style={{ position: "absolute", top: 390, left: 80, width: 840 }}>
        <Kinetic text="1 CHỈ → 10 NĂM → 1 CHỈ" at={same + 24} size={66} hi={["1", "CHỈ"]} hiColor={V4.gold} serif />
      </div>
      <div style={{ position: "absolute", top: 560, left: 440 }}>
        <Safe size={440} door={Math.min(1, door)}>
          <div style={{ opacity: put >= 1 ? 1 : 0 }}>
            <GoldBar width={180} text="1 CHỈ" shine={prog(frame, same + 4, 24)} />
          </div>
        </Safe>
      </div>
      {/* chỉ vàng từ tay Minh vào két */}
      <div style={{ position: "absolute", top: 860 - put * 140, left: 300 + put * 260, opacity: put > 0 && put < 1 ? 1 : 0 }}>
        <GoldBar width={160} text="1 CHỈ" />
      </div>
      <div style={{ position: "absolute", top: 1060, left: 780, opacity: yp, transform: `scale(${yearPop}) rotate(4deg)` }}>
        <CalendarCard width={170} text={year} />
      </div>
      <InvestorCharacter timeline={[{ at: 0, action: "holdGold" }, { at: 30, expression: "curious" }, { at: same, expression: "thinking" }]} enter={0} height={600} x={0} y={700} />
      <div style={{ position: "absolute", top: 1060, left: 440, width: 310, fontFamily: V4.hand, fontSize: 36, lineHeight: 1.12, color: V4.teal, opacity: prog(frame, same + 34, 10) }}>
        Số lượng không tự tăng; giá trị thị trường có thể lên hoặc xuống
      </div>
      <Snd dir={D} name="ket-sat.wav" at={32} volume={0.55} />
      <Snd dir={D} name="ket-sat.wav" at={same - 2} volume={0.35} />
    </BookPage>
  );
};

/* 07 LESSON ------------------------------------------------------------------------------------------------------ */

const Lesson: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const def = cue("phòng thủ", 63);
  const acc = cue("tích góp", 100);
  const loan = cue("không vay", 139);
  const surf = cue("lướt sóng", 176);
  const tint = interpolate(frame, [0, def, def + 30], [0.4, 0.4, -0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rules = [
    { at: def - 8, text: "Vàng để phòng thủ" },
    { at: acc - 4, text: "Tích góp dài hạn" },
    { at: loan - 4, text: "Không vay, không lướt sóng" },
  ];
  const active = rules.reduce((k, r, i) => (frame >= r.at ? i : k), -1);
  return (
    <BookPage tint={tint}>
      <div style={{ position: "absolute", top: 300, left: 80, width: 840 }}>
        <Kinetic text="BÀI HỌC CỦA MINH" at={0} size={92} hi={["BÀI", "HỌC"]} hiColor={V4.emerald} />
      </div>
      {rules.map((r, i) => (
        <RuleCard key={r.text} at={r.at} n={i + 1} text={r.text} top={520 + i * 136} on={active === i} />
      ))}
      {/* phần vàng nhỏ tích dần khi đọc "tích góp" */}
      <div style={{ position: "absolute", top: 1010, left: 560, display: "flex", alignItems: "flex-end", gap: 10 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ opacity: prog(frame, acc + 6 + i * 6, 6), transform: `translateY(${(1 - prog(frame, acc + 6 + i * 6, 6)) * -40}px)` }}>
            <GoldBar width={74} text="" />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1100, left: 560, fontFamily: V4.hand, fontSize: 34, color: V4.inkSoft, opacity: useProg(acc + 30, 8) }}>từng phần nhỏ, theo thời gian</div>
      <InvestorCharacter timeline={[{ at: 0, action: "idea" }, { at: def, expression: "confident" }, { at: surf + 10, action: "approve" }]} enter={0} height={390} x={40} y={940} />
      <IllusTag style={{ top: 1180, left: 450, width: 500 }}>Bài học của nhân vật, không phải khuyến nghị đầu tư</IllusTag>
      <Snd dir={D} name="bai-hoc.wav" at={def - 8} volume={0.5} />
      <Snd dir="mxh/nguoi-moi" name="buoc-2.wav" at={acc - 4} volume={0.5} />
      <Snd dir="mxh/nguoi-moi" name="buoc-3.wav" at={loan - 4} volume={0.5} />
    </BookPage>
  );
};

/** Thẻ nguyên tắc: số tròn, chữ lớn; thẻ đang được đọc viền xanh, phóng nhẹ. */
const RuleCard: React.FC<{ at: number; n: number; text: string; top: number; on: boolean }> = ({ at, n, text, top, on }) => {
  const p = useSpring(at);
  const frame = useCurrentFrame();
  if (frame < at - 1) return null;
  return (
    <div style={{ position: "absolute", top, left: 70, width: 940, display: "flex", alignItems: "center", gap: 24, background: V4.white, border: `5px solid ${on ? V4.emerald : V4.ink}`, borderRadius: 24, padding: "16px 26px", boxShadow: on ? "0 18px 30px -16px rgba(16,185,129,0.6)" : "0 12px 22px -16px rgba(23,43,41,0.6)", opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * 80}px) scale(${on ? 1.02 : 0.98})`, transformOrigin: "0% 50%" }}>
      <div style={{ width: 84, height: 84, borderRadius: 999, background: V4.emerald, color: V4.white, fontFamily: V4.serif, fontWeight: 900, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
      <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 54, color: V4.ink, lineHeight: 1.05 }}>{text}</div>
    </div>
  );
};

/* 08 NEXT EPISODE ------------------------------------------------------------------------------------------------ */

const Next: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const price = cue("hai tỷ", 64);
  const debt = cue("mà mỗi", 88);
  const neg = cue("âm tiền", 114);
  const meet = cue("cùng tìm", 143);
  const end = meet + 46;
  const qp = useProg(neg + 6, 10);
  const outro = prog(frame, end, 10);
  return (
    <BookPage tint={0.3 * prog(frame, neg, 12)}>
      <Camera shots={[{ at: 0, scale: 1 }, { at: meet - 4, scale: 1.06, x: 640, y: 380, d: 16 }]}>
        <div style={{ position: "absolute", top: 300, left: 80 }}>
          <div style={{ display: "inline-block", fontFamily: V4.sans, fontWeight: 800, fontSize: 34, color: V4.white, background: V4.teal, borderRadius: 999, padding: "8px 24px" }}>TẬP 04 — NHÀ ĐẤT</div>
        </div>
        <div style={{ position: "absolute", top: 380, left: 80, width: 840 }}>
          <Kinetic text="NHÀ 2 TỶ VẪN ÂM TIỀN?" at={price - 4} size={88} hi={["ÂM", "TIỀN?"]} hiColor={V4.red} />
        </div>
        <div style={{ position: "absolute", top: 600, left: 440, transform: `scale(${0.9 + 0.1 * useSpring(2)})` }}>
          <HouseArt width={420} />
          <div style={{ position: "absolute", top: 120, left: 120, fontFamily: V4.serif, fontWeight: 900, fontSize: 64, color: V4.white, background: V4.ink, borderRadius: 14, padding: "2px 20px", opacity: useProg(price, 8), transform: `rotate(-4deg) scale(${0.8 + 0.2 * useProg(price, 10)})` }}>2 TỶ</div>
        </div>
        <div style={{ position: "absolute", top: 1000, left: 440, width: 440, opacity: useProg(debt, 10), transform: `translateY(${(1 - useProg(debt, 12)) * 40}px)` }}>
          <div style={{ background: V4.white, border: `4px solid ${V4.red}`, borderRadius: 16, padding: "10px 18px", fontFamily: V4.sans, fontWeight: 800, fontSize: 34, color: V4.ink }}>
            Nợ ngân hàng
            <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: 48, color: V4.red }}>Dòng tiền âm mỗi tháng</div>
          </div>
        </div>
        <div style={{ position: "absolute", top: 560, left: 760, fontFamily: V4.serif, fontWeight: 900, fontSize: 260, color: V4.red, opacity: qp, transform: `rotate(10deg) scale(${0.6 + 0.4 * qp})` }}>?</div>
        <InvestorCharacter timeline={[{ at: 0, expression: "happy" }, { at: debt, expression: "curious" }, { at: neg, expression: "shocked" }]} enter={0} height={590} x={-10} y={700} />
      </Camera>
      <div style={{ position: "absolute", top: 1226, left: 80, width: 840, textAlign: "center", opacity: useProg(meet + 6, 8) }}>
        <span style={{ display: "inline-block", fontFamily: V4.sans, fontWeight: 800, fontSize: 40, color: V4.white, background: V4.teal, borderRadius: 999, padding: "12px 40px", boxShadow: `0 8px 0 ${V4.emerald}` }}>+ THEO DÕI PAPER2PRO</span>
      </div>
      <SourceLine at={meet}>Giọng đọc AI · Nội dung giáo dục, không phải khuyến nghị đầu tư</SourceLine>
      {/* brand outro khoảng 1 giây */}
      <AbsoluteFill style={{ background: V4.paper, opacity: outro, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Img src={staticFile("brand/logo-paper2pro-wordmark-light.png")} style={{ width: 620, transform: `scale(${0.92 + 0.08 * outro})` }} />
      </AbsoluteFill>
      <Snd dir={D} name="punch.wav" at={meet - 4} volume={0.3} />
      <Snd dir="mxh/nguoi-moi" name="ting.wav" at={meet + 10} volume={0.5} />
    </BookPage>
  );
};

/* Video, preview hook, thumbnail ---------------------------------------------------------------------------------- */

const LABEL = "Vàng · Tập 3/6";
const MUSIC = { file: "nhac-nen.wav", volume: 0.38, pause: 0.7 };
const REST = [
  { key: "flashback", file: "scene2", Comp: Flashback, tail: 24 },
  { key: "spread", file: "scene3", Comp: Spread, tail: 30 },
  { key: "value", file: "scene4", Comp: Value, tail: 30 },
  { key: "fomo", file: "scene5", Comp: Fomo, tail: 30 },
  { key: "cashflow", file: "scene6", Comp: CashFlow, tail: 30 },
  { key: "lesson", file: "scene7", Comp: Lesson, tail: 30 },
  { key: "next", file: "scene8", Comp: Next, tail: 32 },
];

export const S1Tap3V4 = makeV4(D, [{ key: "hook", file: "hookc", Comp: makeHook("c"), tail: 18 }, ...REST], LABEL, KEYS, MUSIC);
export const S1Tap3V4HookA = makeV4(D, [{ key: "hook", file: "scene1", Comp: makeHook("a"), tail: 18 }, REST[0]], LABEL, KEYS, MUSIC);
export const S1Tap3V4HookB = makeV4(D, [{ key: "hook", file: "hookb", Comp: makeHook("b"), tail: 18 }, REST[0]], LABEL, KEYS, MUSIC);

/** Thumbnail 1080×1920 khớp hook C: "Mua vàng chống lạm phát / lỗ ngay ngày đầu?", Minh sốc, lịch "Ngày 1", −3 triệu minh họa. */
export const S1Tap3V4Thumb: React.FC = () => (
  <EpisodeContext.Provider value={{ label: LABEL, tint: 0 }}>
    <BookPage tint={0.25}>
      <div style={{ position: "absolute", top: 310, left: 80, fontFamily: V4.serif, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1, whiteSpace: "nowrap" }}>
        <div style={{ fontSize: 60, color: V4.ink }}>
          MUA VÀNG <span style={{ color: V4.gold }}>CHỐNG LẠM PHÁT</span>
        </div>
        <div style={{ fontSize: 118, color: V4.red, marginTop: 18 }}>LỖ NGAY</div>
        <div style={{ fontSize: 118, color: V4.red, marginTop: 4 }}>NGÀY ĐẦU?</div>
      </div>
      <InvestorCharacter timeline={[{ at: -100, expression: "shocked" }]} enter={-100} idle={false} height={700} x={0} y={680} />
      <div style={{ position: "absolute", top: 700, left: 640, transform: "rotate(8deg)" }}>
        <CalendarCard width={250} text="Ngày 1" />
      </div>
      <div style={{ position: "absolute", top: 1010, left: 600, transform: "rotate(-8deg)" }}>
        <GoldBar width={330} shine={0.55} />
      </div>
      <div style={{ position: "absolute", top: 1215, left: 380, fontFamily: V4.serif, fontWeight: 900, fontSize: 92, color: V4.red, transform: "rotate(-4deg)", textShadow: `0 6px 0 ${V4.white}`, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>−3.000.000đ</div>
      <IllusTag at={-20} style={{ top: 1335, left: 640 }}>Số liệu minh họa</IllusTag>
    </BookPage>
  </EpisodeContext.Provider>
);
