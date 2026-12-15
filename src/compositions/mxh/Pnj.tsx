import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, usePop, useProgress } from "../../paper/kit";
import { Sfx, Splatter, WordCaption, useCue } from "../../paper/scene";
import { Big, Chip, HBars, Head, Hi, Milestones, Page, Photo, Reason, Source, makeSeries, vn } from "./dola/kit";
import type { Pt } from "./dola/kit";

/**
 * "PNJ: khi lời hứa mua lại đến hạn" (9:16, Sổ tay giấy, giọng Gemini Aoede, không nhạc nền, 14 trang): hội thoại hai
 * người bạn -> PNJ đầu năm và lời hứa thu đổi -> chiếc ô -> sự cố P-Lab -> khách quay lại -> dòng tiền -> phép tính khó
 * -> chính sách đổi liên tục -> sổ sách -> thu gọn -> cần tiền mới -> kịch bản tích cực -> kịch bản tiêu cực -> câu hỏi mở.
 * Số và nguồn ở `scripts/mxh/pnj/nghien-cuu.md`; lời đọc `scripts/mxh/pnj/sceneN.txt`; giọng `public/mxh/pnj/`; ảnh thật
 * Wikimedia Commons ở `public/mxh/pnj/anh/` (tác giả, giấy phép trong `nguon-anh.json`). Giá cổ phiếu là giá đã điều
 * chỉnh do báo chí công bố, không dùng dữ liệu giá của app.
 *
 * `MXH-Pnj`: video đầy đủ. `MXH-Pnj-Mau`: từng trang không có giọng.
 */

const NUM: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };
const anh = (name: string) => staticFile(`mxh/pnj/anh/${name}.jpg`);

/* ------------------------------------------------------------------------------------------------------------------ */
/* Biểu đồ giá năm 2026 (đồng, giá đã điều chỉnh), dùng ở trang 4 và 14                                               */
/* ------------------------------------------------------------------------------------------------------------------ */

export const GW = 940;
export const GH = 380;
/** `d`: ngày thứ mấy trong năm 2026. */
export const gx = (d: number) => 80 + (d / 365) * 820;
export const gy = (p: number) => GH - 44 - (p / 90000) * (GH - 84);

export const PriceAxes: React.FC<{ at: number }> = ({ at }) => {
  const p = useProgress(at, 14);
  return (
    <g opacity={Math.min(1, p * 2)}>
      <InkPath d={`M80 ${GH - 44} L ${GW - 20} ${GH - 44}`} progress={p} color={PAPER.inkSoft} width={3} />
      {[20000, 40000, 60000, 80000].map((v) => (
        <g key={v}>
          <line x1={80} x2={GW - 20} y1={gy(v)} y2={gy(v)} stroke={PAPER.inkSoft} strokeWidth={1.5} strokeDasharray="6 10" opacity={0.35} />
          <text x={70} y={gy(v) + 9} textAnchor="end" fontFamily={PAPER.hand} fontSize={25} fill={PAPER.inkSoft} style={NUM}>
            {vn(v / 1000)}k
          </text>
        </g>
      ))}
      {[1, 3, 5, 7, 9, 11].map((m) => (
        <text key={m} x={gx((m - 1) * 30.4 + 15)} y={GH - 12} textAnchor="middle" fontFamily={PAPER.hand} fontSize={25} fill={PAPER.inkSoft} style={NUM}>
          T{m}
        </text>
      ))}
      <text x={80} y={18} fontFamily={PAPER.hand} fontSize={27} fill={PAPER.inkSoft}>
        Giá cổ phiếu PNJ năm 2026 (đồng, đã điều chỉnh)
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 1: Hook, hai người bạn                                                                                         */
/* ------------------------------------------------------------------------------------------------------------------ */

const Face: React.FC<{ color: string; mood: "happy" | "sad" | "puzzled" }> = ({ color, mood }) => (
  <svg width={78} height={78} viewBox="0 0 80 80" style={{ flexShrink: 0 }}>
    <circle cx={40} cy={40} r={34} fill={PAPER.sheet} stroke={color} strokeWidth={4} filter="url(#ink-line)" />
    <circle cx={29} cy={34} r={3.5} fill={PAPER.ink} />
    <circle cx={51} cy={34} r={3.5} fill={PAPER.ink} />
    {mood === "happy" ? <path d="M27 50 Q 40 60, 53 50" fill="none" stroke={PAPER.ink} strokeWidth={3.5} strokeLinecap="round" /> : null}
    {mood === "sad" ? <path d="M27 57 Q 40 46, 53 57" fill="none" stroke={PAPER.ink} strokeWidth={3.5} strokeLinecap="round" /> : null}
    {mood === "puzzled" ? <path d="M29 54 L 51 51" fill="none" stroke={PAPER.ink} strokeWidth={3.5} strokeLinecap="round" /> : null}
  </svg>
);

const Bubble: React.FC<{ at: number; side: "a" | "b"; mood?: "happy" | "sad" | "puzzled"; children: React.ReactNode }> = ({ at, side, mood = "happy", children }) => {
  const p = usePop(at - 2, 13);
  const color = side === "a" ? PAPER.blue : PAPER.red;
  return (
    <div
      style={{
        display: "flex",
        gap: 14,
        alignItems: "center",
        flexDirection: side === "a" ? "row" : "row-reverse",
        opacity: Math.min(1, p * 2),
        transform: `scale(${0.8 + 0.2 * p})`,
        transformOrigin: side === "a" ? "left center" : "right center",
      }}
    >
      <Face color={color} mood={mood} />
      <div
        style={{
          background: side === "a" ? PAPER.sheet : PAPER.sticky,
          border: `3px solid ${color}`,
          borderRadius: 26,
          padding: "10px 24px",
          fontFamily: PAPER.hand,
          fontSize: 40,
          color: PAPER.ink,
          lineHeight: 1.15,
          maxWidth: 740,
          boxShadow: "0 8px 14px -10px rgba(60,40,10,0.45)",
          ...NUM,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const l1 = cue("này", 4);
  const l2 = cue("nhẫn vẫn", 163);
  const l3 = cue("còn cổ", 200);
  const l4 = cue("thế người", 276);
  const l5 = cue("cái đó", 313);
  const joke = cue("đùa chút", 351);
  const peak = cue("từ gần", 408);
  const now = cue("chỉ còn", 505);
  const q = cue("một công", 604);
  const dim = interpolate(frame, [joke - 4, joke + 8], [1, 0.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = useImpact(now + 30, 12);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <AbsoluteFill style={{ opacity: dim }}>
          <Photo src={anh("nhan")} at={0} width={900} height={330} rotate={-1.2} focus="50% 50%" caption="Một chiếc nhẫn kim cương…" style={{ top: 160, left: 90 }} />
          <div style={{ position: "absolute", top: 610, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 18 }}>
            <Bubble at={l1} side="a">
              Tớ mua cổ phiếu PNJ, cậu mua nhẫn kim cương PNJ. Giờ ai lời hơn?
            </Bubble>
            <Bubble at={l2} side="b">
              Nhẫn vẫn sáng lấp lánh!
            </Bubble>
            <Bubble at={l3} side="a" mood="sad">
              Cổ phiếu của tớ mất gần 87%…
            </Bubble>
            <Bubble at={l4} side="b" mood="puzzled">
              Thế người yêu tớ còn không?
            </Bubble>
            <Bubble at={l5} side="a" mood="puzzled">
              Cái đó tớ không dám hỏi!
            </Bubble>
          </div>
        </AbsoluteFill>
        <div style={{ position: "absolute", top: 330, left: 90, width: 900, display: "flex", gap: 26, opacity: frame >= peak - 6 ? 1 : 0 }}>
          <Sheet at={peak - 4} rotate={-1.4} style={{ padding: "24px 30px 18px", flex: 1 }}>
            <Hand size={34} color={PAPER.inkSoft}>
              Đỉnh, cuối tháng 1/2026
            </Hand>
            <Big size={70}>84.628 đ</Big>
          </Sheet>
          <div style={{ flex: 1, opacity: frame >= now - 6 ? 1 : 0 }}>
            <Sheet at={now - 4} rotate={1.4} style={{ padding: "24px 30px 18px" }}>
              <Hand size={34} color={PAPER.inkSoft}>
                Ngày 8/12/2026
              </Hand>
              <Big size={70} color={PAPER.red}>
                ~11.100 đ
              </Big>
            </Sheet>
          </div>
        </div>
        <Splatter at={now + 30} color={PAPER.red} cx={880} cy={780} />
        <Stamp at={now + 30} size={110} rotate={-8} style={{ left: 560, top: 640 }}>
          −87%
        </Stamp>
        <Hand size={28} color={PAPER.inkSoft} at={now + 36} style={{ position: "absolute", top: 800, left: 560, width: 420, textAlign: "center" }}>
          (tự tính: 11.100 / 84.628)
        </Hand>
        <Hand size={60} color={PAPER.ink} at={q} style={{ position: "absolute", top: 1000, left: 60, right: 60, textAlign: "center", lineHeight: 1.2 }}>
          Bán vàng bạc đá quý,
          <br />
          <Marker progress={useProgress(q + 30, 14)}>sao lại hụt hơi?</Marker>
        </Hand>
      </AbsoluteFill>
      <Source at={peak}>Đỉnh: CafeBiz 30/09/2026 · Giá 8/12: FiLi 08/12/2026 · Ảnh: Jeffrey Beall (CC BY-SA 2.0)</Source>
      <WordCaption />
      {[l1, l2, l3, l4, l5].map((a, i) => (
        <Sfx key={a} name={`go-${(i % 4) + 1}.wav`} dir="mxh/lam-phat" at={a - 2} volume={0.35} />
      ))}
      <Sfx name="vuot-giay.wav" at={joke - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={peak - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={now - 4} volume={0.4} />
      <Sfx name="cop.wav" at={now + 27} volume={0.5} />
      <Sfx name="da-quang.wav" at={q + 30} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 2: PNJ đầu năm và lời hứa thu đổi                                                                              */
/* ------------------------------------------------------------------------------------------------------------------ */

const DauNam: React.FC = () => {
  const cue = useCue();
  const chain = cue("chuỗi trang", 90);
  const s400 = cue("400", 150);
  const top = cue("lập đỉnh", 221);
  const cap = cue("vốn hóa", 240);
  const promise = cue("một lời", 324);
  const pct = cue("75", 505);
  return (
    <Page n={2}>
      <Head kicker="Đầu năm 2026" size={88}>
        Chuỗi trang sức
        <br />
        <Hi at={chain}>lớn bậc nhất</Hi>
      </Head>
      <Photo src={anh("cua-hang")} at={chain - 6} width={560} height={380} rotate={-2} focus="50% 50%" caption="Một cửa hàng PNJ ở Hà Nội" style={{ top: 470, left: 70 }} />
      <div style={{ position: "absolute", top: 480, left: 670, width: 350, display: "flex", flexDirection: "column", gap: 22 }}>
        <Sheet at={s400 - 2} rotate={1.5} style={{ padding: "18px 22px" }}>
          <Big size={64}>400+</Big>
          <Hand size={32} color={PAPER.inkSoft}>
            cửa hàng
          </Hand>
        </Sheet>
        <Sheet at={cap - 2} rotate={-1.2} style={{ padding: "18px 22px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            Vốn hóa ở đỉnh
          </Hand>
          <Big size={54} color={PAPER.green}>
            ~43.000 tỷ
          </Big>
          <Hand size={24} color={PAPER.inkSoft}>
            tự tính: 84.628 đ × 511 triệu cp
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 960, left: 110, width: 860 }}>
        <Sheet at={promise} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "24px 32px", textAlign: "center" }}>
          <Hand size={40} color={PAPER.ink}>
            Lời hứa: mua kim cương ở đây, khi cần mang lại thu đổi theo mức cố định
          </Hand>
          <Big size={84} color={PAPER.blue} style={{ marginTop: 10 }}>
            <Hi at={pct}>75–95%</Hi>
          </Big>
          <Hand size={34} color={PAPER.inkSoft}>
            giá trị hóa đơn
          </Hand>
        </Sheet>
      </div>
      <Source>CafeBiz 30/09/2026 · VietTimes 31/10/2026 · Dân Trí 08/12/2026 · Ảnh: Phan Minh Tuấn (CC BY-SA 4.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={chain - 6} volume={0.4} />
      <Sfx name="lat-the.wav" at={s400 - 2} volume={0.4} />
      <Sfx name="lat-the.wav" at={cap - 2} volume={0.4} />
      <Sfx name="vuot-giay.wav" at={promise} volume={0.4} />
      <Sfx name="da-quang.wav" at={pct} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 3: Lời hứa như chiếc ô                                                                                         */
/* ------------------------------------------------------------------------------------------------------------------ */

const Receipt: React.FC<{ at: number; i: number }> = ({ at, i }) => {
  const p = usePop(at, 10);
  return (
    <div
      style={{
        position: "absolute",
        left: 40 + (i % 2) * 12,
        bottom: i * 46,
        width: 300,
        height: 40,
        background: PAPER.sheet,
        border: `2px solid ${PAPER.inkSoft}`,
        borderRadius: 4,
        transform: `rotate(${(i % 3) - 1}deg) scale(${p})`,
        opacity: Math.min(1, p * 2),
        fontFamily: PAPER.hand,
        fontSize: 24,
        color: PAPER.inkSoft,
        paddingLeft: 14,
        lineHeight: "38px",
      }}
    >
      lời hứa thu đổi #{i + 1}
    </div>
  );
};

const ChiecO: React.FC = () => {
  const cue = useCue();
  const sun = cue("ngày nắng", 59);
  const each = cue("mỗi viên", 163);
  const more = cue("bán càng", 269);
  const rain = cue("cùng lúc", 406);
  return (
    <Page n={3}>
      <Head kicker="Hình dung đơn giản" size={92}>
        Lời hứa là
        <br />
        một <Hi at={4}>chiếc ô</Hi>
      </Head>
      <Photo src={anh("mua")} at={6} width={460} height={430} rotate={-2.5} focus="50% 45%" caption="Ô chỉ cần khi trời mưa" style={{ top: 470, left: 70 }} />
      <Hand size={44} color={PAPER.green} at={sun} style={{ position: "absolute", top: 500, left: 580, right: 60, transform: "rotate(-2deg)" }}>
        Ngày nắng: chẳng ai dùng, trông như không tốn gì
      </Hand>
      <div style={{ position: "absolute", top: 700, left: 590, width: 420, height: 380 }}>
        {Array.from({ length: 8 }, (_, i) => (
          <Receipt key={i} i={i} at={i < 2 ? each + i * 8 : more + (i - 2) * 6} />
        ))}
      </div>
      <Hand size={34} color={PAPER.inkSoft} at={more + 30} style={{ position: "absolute", top: 1100, left: 590, width: 420, textAlign: "center" }}>
        bán càng nhiều, lời hứa càng dày
      </Hand>
      <div style={{ position: "absolute", top: 1180, left: 110, width: 860 }}>
        <Sheet at={rain - 4} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "22px 30px", textAlign: "center" }}>
          <Hand size={46} color={PAPER.ink}>
            Nếu trời mưa <span style={{ color: PAPER.red }}>cùng lúc</span> trên đầu mọi người?
          </Hand>
        </Sheet>
      </div>
      <Source>Ảnh: M Huy Photography (CC BY 2.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={6} volume={0.4} />
      <Sfx name="da-quang.wav" at={4} volume={0.3} />
      {Array.from({ length: 8 }, (_, i) => (
        <Sfx key={i} name={`go-${(i % 4) + 1}.wav`} dir="mxh/lam-phat" at={i < 2 ? each + i * 8 : more + (i - 2) * 6} volume={0.25} />
      ))}
      <Sfx name="vuot-giay.wav" at={rain - 4} volume={0.4} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 4: Sự cố P-Lab, cổ phiếu bị cưa đôi                                                                            */
/* ------------------------------------------------------------------------------------------------------------------ */

const PLab: React.FC = () => {
  const cue = useCue();
  const ring = cue("một đường", 79);
  const lab = cue("cựu giám", 185);
  const police = cue("theo thông", 298);
  const trust = cue("nhưng niềm", 419);
  const d13 = cue("ngày 13", 468);
  const halve = cue("cưa đôi", 586);
  const price = cue("43.850", 511);
  // Đoạn giá đi xuống vẽ trong 16 khung, kết thúc ngay sau khi đọc "43.850"; tiếng bút chì chạy đúng 16 khung đó.
  const pts: Pt[] = [
    { x: gx(30), y: gy(84628), label: "84.628", at: d13, below: true },
    { x: gx(194), y: gy(43850), label: "43.850", at: price + 14, color: PAPER.red, below: true },
  ];
  return (
    <Page n={4}>
      <Head kicker="Đầu tháng 7/2026" size={92}>
        Trời <Hi at={8}>đổ mưa</Hi>
      </Head>
      <Photo src={anh("kim-cuong")} at={ring - 4} width={330} height={300} rotate={-2.5} focus="50% 50%" caption="Kim cương (ảnh minh họa)" style={{ top: 440, left: 70 }} />
      <div style={{ position: "absolute", top: 450, left: 450, width: 570, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
        <Chip at={ring} kind="info" size={34}>
          Đường dây buôn lậu ~28.000 viên kim cương
        </Chip>
        <Chip at={lab} kind="info" size={34}>
          Liên quan cựu giám đốc P-Lab
        </Chip>
        <Chip at={police} kind="pro" size={34}>
          Công an: PNJ không liên quan buôn lậu
        </Chip>
        <Chip at={trust} kind="con" size={34}>
          Nhưng niềm tin đã sứt mẻ
        </Chip>
      </div>
      <div style={{ position: "absolute", top: 820, left: 60 }}>
        <svg width={GW} height={GH} viewBox={`0 0 ${GW} ${GH}`} style={{ overflow: "visible" }}>
          <PriceAxes at={d13 - 34} />
          <Milestones pts={pts} />
        </svg>
      </div>
      <Stamp at={halve} size={76} rotate={-7} style={{ left: 600, top: 870 }}>
        cưa đôi
      </Stamp>
      <Hand size={28} color={PAPER.inkSoft} at={halve + 8} style={{ position: "absolute", top: 970, left: 600, width: 330, textAlign: "center" }}>
        −48% sau 6 tháng (tự tính)
      </Hand>
      <Source>VnEconomy 14/07/2026 · CafeF 13/07/2026, 29/09/2026 · CafeBiz 30/09/2026 · Ảnh: Stephen Durham (CC BY 2.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={ring - 4} volume={0.4} />
      <Sfx name="buoc-1.wav" at={ring} volume={0.35} />
      <Sfx name="buoc-2.wav" at={lab} volume={0.35} />
      <Sfx name="buoc-3.wav" at={police} volume={0.35} />
      <Sfx name="buoc-1.wav" at={trust} volume={0.35} />
      <Sfx name="but-chi.wav" at={d13 - 34} duration={14} volume={0.3} />
      <Sfx name="but-chi.wav" at={price} duration={16} volume={0.4} />
      <Sfx name="cop.wav" at={halve - 3} volume={0.5} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 5: Khách quay lại, rút tiền hàng loạt bằng hộp nhẫn                                                            */
/* ------------------------------------------------------------------------------------------------------------------ */

export const RingBox: React.FC<{ at: number; x: number }> = ({ at, x }) => {
  const p = usePop(at, 10);
  return (
    <svg width={120} height={170} viewBox="0 0 120 170" style={{ position: "absolute", left: x, top: 0, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)` }}>
      <circle cx={60} cy={34} r={24} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={3.5} filter="url(#ink-line)" />
      <path d="M60 58 L 60 118 M 60 118 L 40 160 M 60 118 L 80 160 M 60 78 L 92 96" stroke={PAPER.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <rect x={86} y={86} width={30} height={22} rx={4} fill={PAPER.red} stroke={PAPER.ink} strokeWidth={2.5} />
      <circle cx={101} cy={84} r={7} fill="none" stroke={GOLDEN} strokeWidth={3} />
    </svg>
  );
};
const GOLDEN = "#C99A1E";

const QuayLai: React.FC = () => {
  const cue = useCue();
  const back = cue("mang kim", 51);
  const july = cue("chỉ riêng", 100);
  const ceo = cue("tổng giám", 275);
  const run = cue("đây là", 398);
  const queue = cue("xếp hàng", 485);
  return (
    <Page n={5}>
      <Head kicker="Khách làm điều dễ hiểu nhất" size={90}>
        Mang kim cương
        <br />
        <Hi at={back}>quay lại</Hi>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 90, width: 900, display: "flex", gap: 26 }}>
        <Sheet at={july - 2} rotate={-1.4} style={{ padding: "22px 28px", flex: 1.2 }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Giá trị mua lại, riêng tháng 7/2026
          </Hand>
          <Big size={76} color={PAPER.red}>
            ~6.000 tỷ
          </Big>
          <Hand size={32} color={PAPER.ink}>
            ≈ gần bằng cả năm 2025
          </Hand>
        </Sheet>
        <div style={{ flex: 1, paddingTop: 30 }}>
          <Chip at={ceo} kind="info" size={32}>
            CEO xin lỗi, cam kết mua lại đủ
          </Chip>
        </div>
      </div>
      <Hand size={52} color={PAPER.ink} at={run} style={{ position: "absolute", top: 830, left: 0, right: 0, textAlign: "center" }}>
        Một cuộc <Hi at={run + 10}>rút tiền hàng loạt</Hi>…
      </Hand>
      <div style={{ position: "absolute", top: 940, left: 90, width: 900, height: 180 }}>
        {Array.from({ length: 7 }, (_, i) => (
          <RingBox key={i} at={queue + i * 5} x={i * 128} />
        ))}
      </div>
      <Hand size={38} color={PAPER.inkSoft} at={queue + 30} style={{ position: "absolute", top: 1140, left: 0, right: 0, textAlign: "center" }}>
        …chỉ khác là khách cầm hộp nhẫn
      </Hand>
      <Source>CafeBiz 23/11/2026 · Dân Trí 21/07/2026</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={july - 2} volume={0.4} />
      <Sfx name="buoc-1.wav" at={ceo} volume={0.35} />
      <Sfx name="da-quang.wav" at={run + 10} volume={0.35} />
      {Array.from({ length: 7 }, (_, i) => (
        <Sfx key={i} name={`go-${(i % 4) + 1}.wav`} dir="mxh/lam-phat" at={queue + i * 5} volume={0.22} />
      ))}
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 6: Dòng tiền                                                                                                   */
/* ------------------------------------------------------------------------------------------------------------------ */

const FlowBars: React.FC<{ aAt: number; bAt: number }> = ({ aAt, bAt }) => {
  const frame = useCurrentFrame();
  const g = (at: number) => interpolate(frame, [at, at + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  const base = 230;
  const k = 0.085;
  const ga = g(aAt);
  const gb = g(bAt);
  return (
    <svg width={420} height={370} viewBox="0 0 420 370" style={{ overflow: "visible" }}>
      <line x1={20} x2={400} y1={base} y2={base} stroke={PAPER.inkSoft} strokeWidth={3} />
      <g opacity={Math.min(1, ga * 3)}>
        <rect x={60} y={base - 1714 * k * ga} width={110} height={1714 * k * ga} fill={PAPER.green} opacity={0.86} rx={4} filter="url(#ink-line)" />
        <text x={115} y={base - 1714 * k * ga - 12} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={38} fill={PAPER.green} style={NUM}>
          +1.714
        </text>
        <text x={115} y={base + 36} textAnchor="middle" fontFamily={PAPER.hand} fontSize={28} fill={PAPER.ink}>
          9T/2025
        </text>
      </g>
      <g opacity={Math.min(1, gb * 3)}>
        <rect x={250} y={base} width={110} height={883 * k * gb} fill={PAPER.red} opacity={0.86} rx={4} filter="url(#ink-line)" />
        <text x={305} y={base + 883 * k * gb + 40} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={38} fill={PAPER.red} style={NUM}>
          −883
        </text>
        <text x={305} y={base - 14} textAnchor="middle" fontFamily={PAPER.hand} fontSize={28} fill={PAPER.ink}>
          9T/2026
        </text>
      </g>
    </svg>
  );
};

const DongTien: React.FC = () => {
  const cue = useCue();
  const neg = cue("âm hơn", 141);
  const pos = cue("cùng kỳ", 208);
  const cash = cue("tiền mặt", 333);
  const inv = cue("hàng tồn", 415);
  const dia = cue("hơn một", 566);
  const lack = cue("thiếu tiền", 672);
  return (
    <Page n={6}>
      <Head kicker="Và đây là chỗ" size={92}>
        <Hi at={8}>Dòng tiền</Hi> lên tiếng
      </Head>
      <div style={{ position: "absolute", top: 430, left: 70, width: 470 }}>
        <Sheet at={neg - 6} rotate={-1.2} style={{ padding: "18px 22px 8px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            Dòng tiền kinh doanh, 9 tháng (tỷ đồng)
          </Hand>
          <FlowBars aAt={pos} bAt={neg} />
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 440, left: 580, width: 430 }}>
        <Sheet at={cash - 2} rotate={1.4} style={{ padding: "18px 22px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            Tiền mặt, cuối tháng 9
          </Hand>
          <Big size={64} color={PAPER.blue}>
            1.242 tỷ
          </Big>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 900, left: 70, width: 940 }}>
        <Sheet at={inv - 4} rotate={-0.6} style={{ padding: "22px 24px 8px" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            So sánh cuối tháng 9 (tỷ đồng)
          </Hand>
          <HBars
            max={18855}
            width={470}
            row={76}
            labelW={190}
            font={36}
            rows={[
              { name: "Tiền mặt", v: 1242, label: "1.242", color: PAPER.blue, at: inv },
              { name: "Tồn kho", v: 18855, label: "18.855", color: PAPER.inkSoft, at: inv + 10 },
            ]}
          />
          <Hand size={30} color={PAPER.ink} at={dia} style={{ marginTop: 4 }}>
            tồn kho = 83% tổng tài sản, hơn một nửa là kim cương
          </Hand>
        </Sheet>
      </div>
      <Hand size={50} color={PAPER.ink} at={lack - 20} style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center" }}>
        Nhiều đá quý, <Hi at={lack}>thiếu tiền mặt</Hi>
      </Hand>
      <Source>VietTimes 31/10/2026 · Vietstock 03/11/2026 (báo cáo tài chính quý 3/2026)</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={neg} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={pos} volume={0.35} />
      <Sfx name="lat-the.wav" at={cash - 2} volume={0.4} />
      <Sfx name="ke-thuoc.wav" at={inv + 10} volume={0.35} />
      <Sfx name="da-quang.wav" at={lack} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 7: Phép tính khó nhất                                                                                          */
/* ------------------------------------------------------------------------------------------------------------------ */

const PhepTinh: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const ob = cue("nghĩa vụ", 95);
  const inv = cue("hàng tồn", 196);
  const loss = cue("mỗi tháng", 272);
  const chair = cue("chủ tịch", 374);
  const urgent = cue("khẩn cấp", 556);
  const shake = useImpact(urgent + 4, 12);
  const dim = interpolate(frame, [urgent, urgent + 6], [1, 0.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Page n={7}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Head kicker="Cuối tháng 11/2026" size={92}>
          Phép tính <Hi at={6}>khó nhất</Hi>
        </Head>
        <AbsoluteFill style={{ opacity: dim }}>
          <div style={{ position: "absolute", top: 440, left: 70, width: 940 }}>
            <Sheet at={ob - 4} rotate={-0.8} style={{ padding: "22px 24px 8px" }}>
              <Hand size={32} color={PAPER.inkSoft}>
                Tỷ đồng
              </Hand>
              <HBars
                max={26000}
                width={440}
                row={80}
                labelW={250}
                font={36}
                rows={[
                  { name: "Nghĩa vụ thu đổi", v: 26000, label: "~26.000", color: PAPER.red, at: ob + 20 },
                  { name: "Tồn kho dùng được", v: 8300, label: "~8.300", color: PAPER.blue, at: inv + 16 },
                ]}
              />
            </Sheet>
          </div>
          <div style={{ position: "absolute", top: 760, left: 70, width: 940, display: "flex", gap: 26 }}>
            <Sheet at={loss - 2} rotate={-1.6} color={PAPER.sticky} tape={false} style={{ padding: "20px 24px", flex: 1 }}>
              <Hand size={32} color={PAPER.inkSoft}>
                Lỗ mỗi tháng
              </Hand>
              <Big size={60} color={PAPER.red}>
                120–150 tỷ
              </Big>
            </Sheet>
            <Sheet at={chair - 2} rotate={1.4} style={{ padding: "20px 24px", flex: 1 }}>
              <Hand size={32} color={PAPER.inkSoft}>
                Chủ tịch cho công ty vay
              </Hand>
              <Big size={60}>700 tỷ</Big>
              <Hand size={30} color={PAPER.ink}>
                lãi 10%/năm
              </Hand>
            </Sheet>
          </div>
        </AbsoluteFill>
        <Splatter at={urgent} color={PAPER.red} cx={760} cy={1120} />
        <Stamp at={urgent} size={96} rotate={-7} style={{ left: 260, top: 1060 }}>
          HẾT SỨC KHẨN CẤP
        </Stamp>
      </AbsoluteFill>
      <Source>Dân Trí 08/12/2026 (CEO ngày 2/12) · Vietstock 03/11/2026 · CafeBiz 23/11/2026</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={ob + 20} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={inv + 16} volume={0.35} />
      <Sfx name="lat-the.wav" at={loss - 2} volume={0.4} />
      <Sfx name="lat-the.wav" at={chair - 2} volume={0.4} />
      <Sfx name="cop.wav" at={urgent - 3} volume={0.55} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 8: Chính sách thu đổi đổi liên tục                                                                             */
/* ------------------------------------------------------------------------------------------------------------------ */

const ChinhSach: React.FC = () => {
  const cue = useCue();
  const t1 = cue("tháng bảy", 79);
  const t2 = cue("cuối tháng", 175);
  const t3 = cue("từ đầu", 280);
  const t4 = cue("và từ", 389);
  const joke = cue("kim cương thì", 601);
  const exp = cue("hạn dùng", 683);
  return (
    <Page n={8}>
      <Head kicker="Chính sách thu đổi" size={92}>
        <Hi at={8}>Đổi liên tục</Hi>
      </Head>
      <div style={{ position: "absolute", top: 410, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 18 }}>
        <Reason n="21/7" at={t1} color={PAPER.blue}>
          <Hand size={36} color={PAPER.ink}>
            Cam kết mua lại đủ, trả sau khi kiểm định
          </Hand>
        </Reason>
        <Reason n="21/11" at={t2} color={PAPER.blue}>
          <Hand size={36} color={PAPER.ink}>
            Trả tiền chia 5 đợt, trong tối đa 120 ngày
          </Hand>
        </Reason>
        <Reason n="1/12" at={t3} color={PAPER.blue}>
          <Hand size={36} color={PAPER.ink}>
            Hàng mua mới: thu đổi theo giá thị trường
          </Hand>
        </Reason>
        <Reason n="8/12" at={t4} color={PAPER.red}>
          <Hand size={36} color={PAPER.ink}>
            Hóa đơn cũ: thành giá trị mua hàng mới hoặc nâng cấp, <span style={{ color: PAPER.red }}>không nhắc tiền mặt</span>
          </Hand>
        </Reason>
      </div>
      <div style={{ position: "absolute", top: 1110, left: 110, width: 860 }}>
        <Sheet at={joke - 4} rotate={-1.2} color={PAPER.sticky} tape={false} style={{ padding: "20px 30px", textAlign: "center" }}>
          <Hand size={42} color={PAPER.ink}>
            Kim cương: vĩnh cửu.
            <br />
            Chính sách thu đổi: <Hi at={exp}>có hạn dùng</Hi>.
          </Hand>
        </Sheet>
      </div>
      <Source>Dân Trí 21/07/2026, 08/12/2026 · CafeBiz 23/11/2026 · CafeF 01/12/2026</Source>
      <WordCaption />
      <Sfx name="buoc-1.wav" at={t1} volume={0.35} />
      <Sfx name="buoc-2.wav" at={t2} volume={0.35} />
      <Sfx name="buoc-3.wav" at={t3} volume={0.35} />
      <Sfx name="buoc-1.wav" at={t4} volume={0.35} />
      <Sfx name="vuot-giay.wav" at={joke - 4} volume={0.4} />
      <Sfx name="da-quang.wav" at={exp} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 9: Sổ sách                                                                                                     */
/* ------------------------------------------------------------------------------------------------------------------ */

const PlanBars: React.FC<{ aAt: number; bAt: number }> = ({ aAt, bAt }) => {
  const frame = useCurrentFrame();
  const g = (at: number) => interpolate(frame, [at, at + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  const mid = 350;
  const k = 0.042;
  const ga = g(aAt);
  const gb = g(bAt);
  return (
    <svg width={880} height={190} viewBox="0 0 880 190" style={{ overflow: "visible" }}>
      <line x1={mid} x2={mid} y1={0} y2={180} stroke={PAPER.inkSoft} strokeWidth={3} />
      <g opacity={Math.min(1, ga * 3)}>
        <text x={mid - 300} y={52} fontFamily={PAPER.hand} fontSize={32} fill={PAPER.ink}>
          Kế hoạch cũ
        </text>
        <rect x={mid} y={22} width={3409 * k * ga} height={48} fill={PAPER.green} opacity={0.86} rx={4} filter="url(#ink-line)" />
        <text x={mid + 3409 * k * ga + 12} y={58} fontFamily={PAPER.serif} fontWeight={900} fontSize={36} fill={PAPER.green} style={NUM}>
          +3.409
        </text>
      </g>
      <g opacity={Math.min(1, gb * 3)}>
        <rect x={mid - 6271 * k * gb} y={110} width={6271 * k * gb} height={48} fill={PAPER.red} opacity={0.86} rx={4} filter="url(#ink-line)" />
        <text x={mid + 14} y={146} fontFamily={PAPER.serif} fontWeight={900} fontSize={36} fill={PAPER.red} style={NUM}>
          −6.271 (kế hoạch mới)
        </text>
      </g>
    </svg>
  );
};

const SoSach: React.FC = () => {
  const cue = useCue();
  const rev = cue("doanh thu", 87);
  const gm = cue("biên lợi", 133);
  const loss = cue("lỗ gần", 231);
  const prov = cue("khoản dự", 323);
  const plan = cue("kế hoạch", 439);
  const neg = cue("thành lỗ", 545);
  const ex = cue("nếu không", 615);
  return (
    <Page n={9}>
      <Head kicker="Những lời hứa giờ hiện lên" size={92}>
        Trong <Hi at={8}>sổ sách</Hi>
      </Head>
      <div style={{ position: "absolute", top: 420, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 16 }}>
        <Chip at={rev} kind="con" size={34}>
          Doanh thu quý 3: −14%
        </Chip>
        <Chip at={gm} kind="con" size={34}>
          Biên gộp: 19,5% → 9,8%
        </Chip>
        <Chip at={loss} kind="con" size={34}>
          Lỗ quý 3: ~258 tỷ
        </Chip>
      </div>
      <div style={{ position: "absolute", top: 640, left: 140, width: 800 }}>
        <Sheet at={prov - 2} rotate={1.2} color={PAPER.sticky} tape={false} style={{ padding: "18px 26px", textAlign: "center" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Dự phòng cho nghĩa vụ thu đổi
          </Hand>
          <Big size={72} color={PAPER.red}>
            7.071 tỷ
          </Big>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 930, left: 70, width: 940 }}>
        <Sheet at={plan - 4} rotate={-0.6} style={{ padding: "20px 24px 8px" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Lợi nhuận sau thuế năm 2026 (tỷ đồng)
          </Hand>
          <PlanBars aAt={plan} bAt={neg} />
        </Sheet>
      </div>
      <Hand size={40} color={PAPER.green} at={ex} style={{ position: "absolute", top: 1270, left: 0, right: 0, textAlign: "center" }}>
        Không có khoản dự phòng này: vẫn lãi ~800 tỷ
      </Hand>
      <Source>VietTimes 31/10/2026 · Thời báo Tài chính 21/10/2026 · VnEconomy 14/07/2026</Source>
      <WordCaption />
      <Sfx name="buoc-1.wav" at={rev} volume={0.35} />
      <Sfx name="buoc-2.wav" at={gm} volume={0.35} />
      <Sfx name="buoc-3.wav" at={loss} volume={0.35} />
      <Sfx name="lat-the.wav" at={prov - 2} volume={0.4} />
      <Sfx name="ke-thuoc.wav" at={plan} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={neg} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 10: Thu gọn                                                                                                    */
/* ------------------------------------------------------------------------------------------------------------------ */

const ThuGon: React.FC = () => {
  const cue = useCue();
  const r1 = cue("quý ba", 68);
  const r2 = cue("nhân sự", 134);
  const r3 = cue("bốn giám", 266);
  const r4 = cue("cổ tức", 329);
  return (
    <Page n={10}>
      <Head kicker="Để đứng dậy" size={92}>
        PNJ <Hi at={8}>thu gọn</Hi>
      </Head>
      <Photo src={anh("chi-nhanh")} at={4} width={330} height={340} rotate={-2.5} focus="50% 55%" caption="Một chi nhánh PNJ" style={{ top: 430, left: 680 }} />
      <div style={{ position: "absolute", top: 440, left: 70, width: 580, display: "flex", flexDirection: "column", gap: 18 }}>
        <Reason n="1" at={r1}>
          <Hand size={34} color={PAPER.ink}>
            Quý 3: đóng 38 cửa hàng, mở 10
          </Hand>
        </Reason>
        <Reason n="2" at={r2}>
          <Hand size={34} color={PAPER.ink}>
            −1.041 nhân sự từ đầu năm; mục tiêu −30% chi phí nhân sự
          </Hand>
        </Reason>
      </div>
      <div style={{ position: "absolute", top: 870, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 18 }}>
        <Reason n="3" at={r3}>
          <Hand size={34} color={PAPER.ink}>
            4 giám đốc cấp cao rời đi trong tháng 11
          </Hand>
        </Reason>
        <Reason n="4" at={r4}>
          <Hand size={34} color={PAPER.ink}>
            Cổ tức 2026: 0 · thoái vốn mảng cầm đồ mới lập
          </Hand>
        </Reason>
      </div>
      <Source>VietTimes 31/10/2026 · CafeBiz 23/11/2026 · VietnamBiz 23/11/2026 · Ảnh: Phương Huy (CC BY-SA 4.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={4} volume={0.4} />
      <Sfx name="buoc-1.wav" at={r1} volume={0.35} />
      <Sfx name="buoc-2.wav" at={r2} volume={0.35} />
      <Sfx name="buoc-3.wav" at={r3} volume={0.35} />
      <Sfx name="buoc-1.wav" at={r4} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 11: Cần tiền mới                                                                                               */
/* ------------------------------------------------------------------------------------------------------------------ */

const TienMoi: React.FC = () => {
  const cue = useCue();
  const plan = cue("kế hoạch", 87);
  const more = cue("nhiều hơn", 184);
  const raise = cue("huy động", 235);
  const none = cue("chưa có", 323);
  const q = cue("vậy pnj", 381);
  const two = cue("hai kịch", 475);
  const pa = useProgress(two, 14);
  return (
    <Page n={11}>
      <Head kicker="Thu gọn chưa đủ" size={92}>
        Cần <Hi at={8}>tiền mới</Hi>
      </Head>
      <Photo src={anh("hose")} at={plan - 6} width={380} height={260} rotate={-2} focus="50% 45%" caption="Sở GDCK TP.HCM" style={{ top: 440, left: 70 }} />
      <div style={{ position: "absolute", top: 450, left: 500, width: 510, display: "flex", flexDirection: "column", gap: 18 }}>
        <Sheet at={plan} rotate={1.2} style={{ padding: "18px 24px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            Phát hành riêng lẻ tối đa
          </Hand>
          <Big size={62}>550 triệu cp</Big>
          <Hand size={30} color={PAPER.red} at={more}>
            nhiều hơn số đang lưu hành (~511 triệu)
          </Hand>
        </Sheet>
        <Sheet at={raise - 2} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "14px 24px" }}>
          <Big size={52} color={PAPER.blue}>
            ≈ 8.000 tỷ đồng
          </Big>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 850, left: 70 }}>
        <Chip at={none} kind="con" size={36}>
          Tới đầu tháng 11: chưa nhà đầu tư nào cam kết
        </Chip>
      </div>
      <Hand size={52} color={PAPER.ink} at={q} style={{ position: "absolute", top: 960, left: 0, right: 0, textAlign: "center" }}>
        Vượt qua được không?
      </Hand>
      <svg width={1080} height={260} viewBox="0 0 1080 260" style={{ position: "absolute", top: 1040, left: 0 }}>
        <InkPath d="M540 10 C 520 90, 380 120, 260 200" progress={pa} color={PAPER.green} width={7} />
        <InkPath d="M540 10 C 560 90, 700 120, 820 200" progress={pa} color={PAPER.red} width={7} />
        <text x={210} y={250} fontFamily={PAPER.hand} fontSize={40} fill={PAPER.green} opacity={pa}>
          tích cực
        </text>
        <text x={740} y={250} fontFamily={PAPER.hand} fontSize={40} fill={PAPER.red} opacity={pa}>
          tiêu cực
        </text>
      </svg>
      <Source>CafeBiz 30/09/2026 · Vietstock 03/11/2026 · Ảnh: Ngô Trung (CC BY-SA 3.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={plan - 6} volume={0.4} />
      <Sfx name="lat-the.wav" at={plan} volume={0.4} />
      <Sfx name="lat-the.wav" at={raise - 2} volume={0.4} />
      <Sfx name="buoc-1.wav" at={none} volume={0.35} />
      <Sfx name="but-chi.wav" at={two} duration={16} volume={0.4} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 12, 13: Hai kịch bản                                                                                           */
/* ------------------------------------------------------------------------------------------------------------------ */

const Point: React.FC<{ at: number; color: string; mark: string; children: React.ReactNode }> = ({ at, color, mark, children }) => {
  const p = useProgress(at - 4, 10);
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "stretch", opacity: p, transform: `translateX(${(1 - p) * 30}px)` }}>
      <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 56, color, width: 50, flexShrink: 0, textAlign: "center" }}>{mark}</div>
      <div style={{ flex: 1 }}>
        <Sheet at={at - 4} rotate={0} tape={false} style={{ padding: "14px 22px", borderLeft: `6px solid ${color}` }}>
          {children}
        </Sheet>
      </div>
    </div>
  );
};

const TichCuc: React.FC = () => {
  const cue = useCue();
  const p1 = cue("thứ nhất", 54);
  const p2 = cue("thứ hai", 363);
  const p3 = cue("thứ ba", 643);
  const p4 = cue("nếu tìm", 776);
  const cond = cue("với điều", 995);
  return (
    <Page n={12}>
      <Head kicker="Kịch bản tích cực" color={PAPER.green} size={92}>
        Nếu mọi thứ <Hi at={8}>thuận</Hi>
      </Head>
      <div style={{ position: "absolute", top: 430, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 30 }}>
        <Point at={p1} color={PAPER.green} mark="+">
          <Hand size={38} color={PAPER.ink}>
            ~95% khách chọn <b>đổi hàng</b> thay vì lấy tiền (cuối tháng 7, ước tính của AAS): dùng tồn kho, không dùng tiền mặt
          </Hand>
        </Point>
        <Point at={p2} color={PAPER.green} mark="+">
          <Hand size={38} color={PAPER.ink}>
            Mỗi 100 đồng mua lại chỉ mất ~29 đồng (AAS): cần ~24.500 tỷ kim cương quay lại mới dùng hết dự phòng
          </Hand>
        </Point>
        <Point at={p3} color={PAPER.green} mark="+">
          <Hand size={38} color={PAPER.ink}>
            Bỏ khoản dự phòng ra: năm 2026 vẫn lãi ~800 tỷ
          </Hand>
        </Point>
        <Point at={p4} color={PAPER.green} mark="+">
          <Hand size={38} color={PAPER.ink}>
            Vietcap dự báo 2027 lãi ~120 tỷ
            <span style={{ color: PAPER.inkSoft }}> (nếu có nhà đầu tư, cắt được chi phí)</span>
          </Hand>
          <Hand size={30} color={PAPER.red} at={cond}>
            điều kiện: không phải dự phòng thêm
          </Hand>
        </Point>
      </div>
      <Source>AAS (Chứng khoán SmartInvest) qua Vietstock 01/10/2026 · Thời báo Tài chính 21/10/2026 · Index.vn 25/11/2026 (Vietcap)</Source>
      <WordCaption />
      <Sfx name="buoc-1.wav" at={p1} volume={0.35} />
      <Sfx name="buoc-2.wav" at={p2} volume={0.35} />
      <Sfx name="buoc-3.wav" at={p3} volume={0.35} />
      <Sfx name="buoc-1.wav" at={p4} volume={0.35} />
    </Page>
  );
};

const TieuCuc: React.FC = () => {
  const cue = useCue();
  const p1 = cue("nghĩa vụ", 57);
  const gold = cue("phần tồn", 212);
  const p3 = cue("gọi vốn", 352);
  const p4 = cue("và việc", 596);
  const p5 = cue("nếu khách", 820);
  return (
    <Page n={13}>
      <Head kicker="Kịch bản tiêu cực" size={92}>
        Nếu mọi thứ <Hi at={8}>ngược</Hi>
      </Head>
      <div style={{ position: "absolute", top: 420, left: 70, width: 600, display: "flex", flexDirection: "column", gap: 18 }}>
        <Point at={p1} color={PAPER.red} mark="−">
          <Hand size={33} color={PAPER.ink}>
            Nghĩa vụ ~26.000 tỷ, “vượt xa nguồn lực hiện có” (lời công ty)
          </Hand>
        </Point>
        <Point at={gold} color={PAPER.red} mark="−">
          <Hand size={33} color={PAPER.ink}>
            Tồn kho còn lại, chủ yếu vàng: đang là tài sản bảo đảm khoản vay
          </Hand>
        </Point>
      </div>
      <Photo src={anh("vang")} at={gold - 4} width={320} height={330} rotate={2.5} focus="50% 50%" caption="Trang sức vàng (minh họa)" style={{ top: 430, left: 700 }} />
      <div style={{ position: "absolute", top: 840, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 18 }}>
        <Point at={p3} color={PAPER.red} mark="−">
          <Hand size={33} color={PAPER.ink}>
            Gọi 8.000 tỷ ở giá 15.000 đ: cần ~533 triệu cổ phiếu mới, pha loãng mạnh (AAS)
          </Hand>
        </Point>
        <Point at={p4} color={PAPER.red} mark="−">
          <Hand size={33} color={PAPER.ink}>
            Bán lẻ yếu đi: −15% năm 2026, thêm ~−10% năm 2027 (Vietcap dự báo)
          </Hand>
        </Point>
        <Point at={p5} color={PAPER.red} mark="−">
          <Hand size={33} color={PAPER.ink}>
            Khách quay lại đồng loạt lần nữa, hoặc không ai mua cổ phiếu mới: lỗ 120–150 tỷ mỗi tháng bào mòn dần
          </Hand>
        </Point>
      </div>
      <Source>FiLi 08/12/2026 · AAS qua Vietstock 01/10/2026 · Index.vn 25/11/2026 (Vietcap) · Ảnh: Hoiguea SanmYreo PPooya (CC0)</Source>
      <WordCaption />
      <Sfx name="buoc-1.wav" at={p1} volume={0.35} />
      <Sfx name="buoc-2.wav" at={gold} volume={0.35} />
      <Sfx name="lat-the.wav" at={gold - 4} volume={0.4} />
      <Sfx name="buoc-3.wav" at={p3} volume={0.35} />
      <Sfx name="buoc-1.wav" at={p4} volume={0.35} />
      <Sfx name="buoc-2.wav" at={p5} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 14: Bài học và câu hỏi mở                                                                                      */
/* ------------------------------------------------------------------------------------------------------------------ */

const Ket: React.FC = () => {
  const cue = useCue();
  const lesson = cue("một lời", 76);
  const f1 = cue("ai rót", 385);
  const f2 = cue("bao nhiêu", 412);
  const f3 = cue("và khoản", 452);
  const q = cue("còn bạn", 527);
  const cmt = cue("kể cho", 612);
  // Đường giá vẽ liền một nét: mỗi đoạn 16 khung nối tiếp nhau (Milestones vẽ đoạn tới mốc i trong [at - 14, at + 2]),
  // tiếng bút chì chạy đúng từ đầu đoạn đầu tới cuối đoạn cuối.
  const s0 = 30;
  const seg = (i: number) => s0 + 14 + 16 * (i - 1);
  const pts: Pt[] = [
    { x: gx(30), y: gy(84628), label: "84.628", at: s0, below: true },
    { x: gx(194), y: gy(43850), at: seg(1) },
    { x: gx(195), y: gy(46900), label: "trần 14/7", at: seg(2), color: PAPER.green },
    { x: gx(273), y: gy(26600), label: "26.600", at: seg(3), color: PAPER.red },
    { x: gx(303), y: gy(15650), at: seg(4), color: PAPER.red },
    { x: gx(324), y: gy(13500), at: seg(5), color: PAPER.red },
    { x: gx(342), y: gy(11100), label: "11.100", at: seg(6), color: PAPER.red, below: true },
  ];
  return (
    <Page n={14}>
      <Head kicker="Bài học đắt giá" size={72}>
        Lời hứa mua lại =
        <br />
        <Hi at={lesson + 40}>nợ chưa đến hạn</Hi>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 60 }}>
        <svg width={GW} height={GH} viewBox={`0 0 ${GW} ${GH}`} style={{ overflow: "visible" }}>
          <PriceAxes at={14} />
          <Milestones pts={pts} />
        </svg>
      </div>
      <div style={{ position: "absolute", top: 860, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
        <Hand size={34} color={PAPER.inkSoft} at={f1 - 20}>
          Kịch bản nào thắng phụ thuộc vào:
        </Hand>
        <Reason n="1" at={f1} color={PAPER.blue}>
          <Hand size={34} color={PAPER.ink}>
            Ai rót tiền?
          </Hand>
        </Reason>
        <Reason n="2" at={f2} color={PAPER.blue}>
          <Hand size={34} color={PAPER.ink}>
            Bao nhiêu khách chọn đổi hàng?
          </Hand>
        </Reason>
        <Reason n="3" at={f3} color={PAPER.blue}>
          <Hand size={34} color={PAPER.ink}>
            Lỗ mỗi tháng có thu hẹp lại không?
          </Hand>
        </Reason>
      </div>
      <div style={{ position: "absolute", top: 1290, left: 110, width: 860 }}>
        <Sheet at={q - 2} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "16px 30px", textAlign: "center" }}>
          <Hand size={44} color={PAPER.ink}>
            PNJ sẽ đi theo kịch bản nào? <Marker progress={useProgress(cmt, 12)}>Bình luận nhé</Marker> ↓
          </Hand>
        </Sheet>
      </div>
      <Source at={20}>Giá: CafeBiz, CafeF, VnEconomy, Vietstock, VietnamBiz, FiLi · Quan điểm cá nhân, không phải khuyến nghị đầu tư · Giọng đọc AI</Source>
      <WordCaption />
      <Sfx name="but-chi.wav" at={s0} duration={seg(6) + 2 - s0} volume={0.35} />
      <Sfx name="da-quang.wav" at={lesson + 40} volume={0.35} />
      <Sfx name="buoc-1.wav" at={f1} volume={0.35} />
      <Sfx name="buoc-2.wav" at={f2} volume={0.35} />
      <Sfx name="buoc-3.wav" at={f3} volume={0.35} />
      <Sfx name="ting.wav" at={cmt} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "daunam", "chieco", "plab", "quaylai", "dongtien", "pheptinh", "chinhsach", "sosach", "thugon", "tienmoi", "tichcuc", "tieucuc", "ket"];
const SCENES: Record<string, React.FC> = {
  hook: Hook,
  daunam: DauNam,
  chieco: ChiecO,
  plab: PLab,
  quaylai: QuayLai,
  dongtien: DongTien,
  pheptinh: PhepTinh,
  chinhsach: ChinhSach,
  sosach: SoSach,
  thugon: ThuGon,
  tienmoi: TienMoi,
  tichcuc: TichCuc,
  tieucuc: TieuCuc,
  ket: Ket,
};

export const Pnj = makeSeries("mxh/pnj", ORDER, SCENES, { hook: 20, pheptinh: 24, ket: 75 });
