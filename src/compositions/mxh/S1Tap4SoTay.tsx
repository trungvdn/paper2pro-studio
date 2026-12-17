import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, useProgress } from "../../paper/kit";
import { Sfx, WordCaption, useCue } from "../../paper/scene";
import { Big, Chip, GoldBar, TURN, makeSeries, vn } from "./dola/kit";
import { AIHost, AIHostSpace, AI_HOST_LEFT, hostBeats } from "../../components/AIHost";
import type { AIHostCue } from "../../components/AIHost";
import type { SeriesVideoProps } from "./dola/kit";
import { SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";
import { BondIcon, Envelope, ExampleTag, Hourglass, HouseIcon, MinhCard, MoneyCols, NextEpisode, Piggy, SaveCard, SplitBar, Thought, useCounter } from "./s1story";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 4: Nhà đất, bản Sổ tay giấy (12 trang, TikTok). Phong cách như Tập 1
 * (`S1Tap1.tsx`); Minh là nhân vật của tình huống giả định: vay 1,4 tỷ mua căn hộ 2 tỷ cho thuê, hết ưu đãi thì hụt
 * tiền, bán lỗ, rồi ba nguyên tắc trước khi vay. Kịch bản (bản 6), phép tính, nguồn ở
 * `scripts/mxh/s1-04-nha-dat-so-tay/`. Cột, thanh chạy thì để im.
 *
 * `MXH-S1Tap4SoTayHost`: giọng kể chuyện, thêm AI Host góc dưới bên phải.
 * `MXH-S1Tap4SoTay`: giọng Aoede. `MXH-S1Tap4SoTayKe`: giọng kể chuyện theo cảm xúc.
 */

const DIR = "mxh/s1-04-nha-dat-so-tay";
const Page = makePage(4);
const PAPER_BG = "rgba(251,247,238,0.92)";
const TAG = "Tình huống giả định";

type Line = { at: number; label: string; value: string; color?: string; sum?: boolean };

/** Giấy ghi phép tính: mỗi dòng nhãn bên trái, số bên phải, hiện theo lời đọc; dòng `sum` có gạch ngang phía trên. */
const Calc: React.FC<{ at: number; x: number; y: number; width: number; lines: Line[]; size?: number; rotate?: number; color?: string; title?: string }> = ({
  at,
  x,
  y,
  width,
  lines,
  size = 36,
  rotate = -1,
  color = PAPER.sticky,
  title,
}) => {
  const frame = useCurrentFrame();
  return (
    <Sheet at={at} rotate={rotate} color={color} tape={false} style={{ position: "absolute", left: x, top: y, width, padding: "16px 24px 18px" }}>
      {title ? (
        <Hand size={size * 0.86} color={PAPER.inkSoft}>
          {title}
        </Hand>
      ) : null}
      {lines.map((l) => (
        <div
          key={l.label}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, opacity: fade(frame, l.at - 4), borderTop: l.sum ? `4px solid ${PAPER.ink}` : undefined, marginTop: l.sum ? 8 : 0, paddingTop: l.sum ? 6 : 4 }}
        >
          <Hand size={size} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
            {l.label}
          </Hand>
          <span style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: size * (l.sum ? 1.4 : 1.15), color: l.color ?? PAPER.ink, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{l.value}</span>
        </div>
      ))}
    </Sheet>
  );
};

/** Khối hiện dần và trượt lên ở khung `at`. */
const Rise: React.FC<{ at: number; x: number; y: number; width?: number; children: React.ReactNode; out?: number }> = ({ at, x, y, width, children, out }) => {
  const frame = useCurrentFrame();
  const p = useGrow(at - 6, 12);
  const gone = out === undefined ? 0 : fade(frame, out - 6, 10);
  return <div style={{ position: "absolute", left: x, top: y, width, opacity: Math.min(1, p * 1.5) * (1 - gone), transform: `translateY(${(1 - p) * 30}px)` }}>{children}</div>;
};

/* 1. Cú sốc ------------------------------------------------------------------------------------------------------ */

const Hook: React.FC = () => {
  const cue = useCue();
  const vay = cue("vay bạn", 110);
  const ban = cue("bán nhà", 170);
  const mat = cue("mất luôn", 200);
  const shake = useImpact(mat, 14);
  const frame = useCurrentFrame();
  const host = React.useContext(AIHostSpace);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <div style={{ position: "absolute", top: 190, left: 110, opacity: 1 - fade(frame, ban - 4, 6) }}>
          <HouseIcon width={400} label="2 tỷ" />
        </div>
        <div style={{ position: "absolute", top: 190, left: 110, opacity: fade(frame, ban - 4, 6) }}>
          <HouseIcon width={400} label="2 tỷ" sign="CẦN BÁN" />
        </div>
        <MinhCard beats={[{ at: 0, asset: "vui" }, { at: vay - 4, asset: "lo_lang" }]} enter={-20} x={640} y={150} width={250} rotate={3} />
        {["bạn bè", "bạn bè", "bố mẹ"].map((t, i) => (
          <div key={i} style={{ position: "absolute", left: 600 + i * 100, top: 575 + (i % 2) * 26, opacity: fade(frame, vay + i * 6, 6), transform: `rotate(${(i - 1) * 8}deg)` }}>
            <Envelope width={130} text="vay" color={PAPER.sticky} />
          </div>
        ))}
        <Hand size={60} color={PAPER.teal} style={{ position: "absolute", top: 770, left: 120, opacity: 1 - fade(frame, mat - 6, 6) }}>
          mua để <b>chống lạm phát</b>...
        </Hand>
        <Stamp at={mat} size={104} rotate={-6} style={{ left: 120, top: 740, background: PAPER_BG }}>
          −200 TRIỆU
        </Stamp>
        <TitleBand top={990} size={72}>
          Mua nhà 2 tỷ,
          <br />
          mất 200 triệu
        </TitleBand>
      </AbsoluteFill>
      <Hand size={28} color={PAPER.inkSoft} style={{ position: "absolute", top: host ? 1455 : 1375, left: 100, width: (host ? AI_HOST_LEFT : SAFE_R) - 100, textAlign: "center" }}>
        {TAG}
      </Hand>
      {/* Có AI Host: phụ đề gọn sang trái, hai dòng, dưới dải tiêu đề */}
      <AbsoluteFill style={host ? { transform: "translateY(-172px)", left: -40, width: AI_HOST_LEFT + 120, textWrap: "balance" } : { transform: "translateY(-260px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="cop.wav" at={mat} volume={0.5} />
    </Page>
  );
};

/* 2. Nỗi lo lạm phát ----------------------------------------------------------------------------------------------- */

const StockIcon: React.FC = () => (
  <svg width={170} height={130} viewBox="0 0 170 130" style={{ overflow: "visible" }}>
    <path d="M10 6 L 10 122 L 164 122" fill="none" stroke={PAPER.ink} strokeWidth={5} strokeLinecap="round" filter="url(#ink-line)" />
    <path d="M18 100 L 52 66 L 82 84 L 116 36 L 154 18" fill="none" stroke={PAPER.blue} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" filter="url(#ink-line)" />
  </svg>
);

const NoiLo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const save = cue("600", 130);
  const price = cue("giá cả", 170);
  const fear = cue("sợ", 210);
  const gold = cue("vàng", 290);
  const stock = cue("cổ phiếu", 305);
  const land = cue("nhà đất", 325);
  const pick = cue("chọn nhà", 365);
  const s = useDrift(1, 1.03, 420);
  const shrink = useGrow(fear, 40);
  const opts = [
    { at: gold, name: "Vàng", icon: <GoldBar width={150} /> },
    { at: stock, name: "Cổ phiếu", icon: <StockIcon /> },
    { at: land, name: "Nhà đất", icon: <HouseIcon width={150} /> },
  ];
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Chuyện bắt đầu từ đây" size={82}>
          Minh sợ tiền mất giá
        </Top>
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: fear, asset: "lo_lang" }, { at: pick, asset: "y_tuong" }]} enter={2} x={100} y={340} width={270} rotate={-3} />
        <div style={{ position: "absolute", top: 350, left: 440, opacity: fade(frame, save - 6), transform: `scale(${1 - 0.2 * shrink})`, transformOrigin: "50% 100%" }}>
          <Piggy width={270} text="600 tr" />
        </div>
        <Hand size={36} color={PAPER.ink} at={save} style={{ position: "absolute", top: 575, left: 440, width: 270, textAlign: "center" }}>
          nhiều năm dành dụm
        </Hand>
        <svg width={190} height={250} style={{ position: "absolute", top: 350, left: 730, overflow: "visible" }}>
          <InkPath d="M10 200 L 50 160 L 85 175 L 150 50" progress={useGrow(price - 4, 30)} color={PAPER.red} width={9} />
          <path d="M122 62 L 154 42 L 160 80" fill="none" stroke={PAPER.red} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={fade(frame, price + 22, 5)} />
          <text x={80} y={245} textAnchor="middle" fontFamily={PAPER.hand} fontSize={36} fill={PAPER.red} opacity={fade(frame, price)}>
            giá cả
          </text>
        </svg>
        {opts.map((o, i) => (
          <div key={o.name} style={{ position: "absolute", top: 690, left: 100 + i * 265, width: 240, height: 270, opacity: fade(frame, o.at - 4) * (i < 2 ? 1 - 0.6 * fade(frame, pick, 10) : 1) }}>
            <div style={{ height: "100%", boxSizing: "border-box", background: PAPER.sheet, border: `3px solid ${PAPER.inkSoft}`, borderRadius: 12, padding: "24px 10px 10px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
              {o.icon}
              <Hand size={42} color={PAPER.ink}>
                {o.name}
              </Hand>
            </div>
          </div>
        ))}
        <svg width={320} height={330} style={{ position: "absolute", top: 660, left: 590, overflow: "visible" }}>
          <InkPath d="M160 10 C 330 0, 350 320, 160 322 C -20 326, -20 14, 190 4" progress={useGrow(pick, 16)} color={PAPER.red} width={9} />
        </svg>
      </AbsoluteFill>
      <SafeSource>{TAG}</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={save - 6} volume={0.3} />
      <Sfx name="khoanh.wav" at={pick} volume={0.4} />
    </Page>
  );
};

/* 3. Lời mời hấp dẫn ----------------------------------------------------------------------------------------------- */

const LoiMoi: React.FC = () => {
  const cue = useCue();
  const house = cue("2 tỷ", 50);
  const own = cue("600", 120);
  const loan = cue("1 tỷ", 145);
  const rent = cue("5 triệu", 235);
  const help = cue("có người", 260);
  const nghe = cue("nghe cũng", 320);
  const s = useDrift(1, 1.03, 420);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Lời mời hấp dẫn" size={82}>
          “Chỉ cần 600 triệu”
        </Top>
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: rent, asset: "ngac_nhien" }, { at: nghe, asset: "dong_y" }]} enter={2} x={100} y={340} width={270} rotate={-3} />
        <Rise at={house} x={440} y={330}>
          <HouseIcon width={290} label="2 tỷ" sign="CHO THUÊ" signColor={PAPER.teal} />
        </Rise>
        <div style={{ position: "absolute", top: 675, left: 100 }}>
          <SplitBar width={SAFE_R - 100} height={92} a={{ pct: 0.3, label: "Minh 600 tr", color: PAPER.green, at: own - 6 }} b={{ label: "Ngân hàng cho vay 1,4 tỷ", color: PAPER.red, at: loan - 4 }} />
        </div>
        <Rise at={rent} x={690} y={810} width={210}>
          <Envelope width={190} text="+5 tr" color="#DDEFE6" />
          <Hand size={32} color={PAPER.green} style={{ textAlign: "center", width: 190 }}>
            tiền thuê/tháng
          </Hand>
        </Rise>
        <Thought at={help} x={100} y={800} width={540} tail="left" color={PAPER.sticky}>
          <Hand size={42} color={PAPER.ink}>
            “Có người trả nợ giúp anh rồi!”
          </Hand>
          <Hand size={30} color={PAPER.inkSoft}>
            lời môi giới
          </Hand>
        </Thought>
      </AbsoluteFill>
      <SafeSource>{TAG}. Tiền thuê 5 triệu/tháng ≈ 3%/năm giá nhà, mức ở Hà Nội (Báo Xây dựng 08/10/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={house - 6} volume={0.3} />
      <Sfx name="lat-the.wav" at={rent - 6} volume={0.3} />
    </Page>
  );
};

/* 4. Bài toán tưởng như hoàn hảo ------------------------------------------------------------------------------------ */

const BaiToan: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const luong = cue("lương 18", 25);
  const song = cue("sinh hoạt", 55);
  const du7 = cue("dư 7", 95);
  const uudai = cue("ưu đãi", 130);
  const goc = cue("hai năm", 195);
  const def = cue("tức là", 265);
  const lai = cue("tiền lãi", 310);
  const thue = cue("trừ 5", 360);
  const bu = cue("bù 5", 400);
  const du = cue("vẫn còn", 440);
  const s = useDrift(1, 1.03, 560);
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Minh lấy sổ ra tính" size={82}>
          Nghe như hoàn hảo
        </Top>
        <Calc
          at={luong - 8}
          x={100}
          y={335}
          width={385}
          title="Mỗi tháng"
          lines={[
            { at: luong, label: "Lương", value: "18 tr" },
            { at: song, label: "Sinh hoạt", value: "−11 tr", color: PAPER.red },
            { at: du7, label: "Còn dư", value: "7 tr", color: PAPER.green, sum: true },
          ]}
        />
        <Calc
          at={lai - 8}
          x={515}
          y={335}
          width={385}
          rotate={1}
          color={PAPER.sheet}
          title="Căn nhà, năm đầu"
          lines={[
            { at: lai, label: "Tiền lãi", value: "10,5 tr", color: PAPER.red },
            { at: thue, label: "Tiền thuê", value: "−5 tr", color: PAPER.green },
            { at: bu, label: "Minh bù", value: "5,5 tr", color: PAPER.red, sum: true },
          ]}
        />
        <div style={{ position: "absolute", top: 625, left: 100, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
          <Chip at={uudai} kind="pro" size={35}>
            Năm đầu: lãi ưu đãi 9%/năm
          </Chip>
          <Chip at={goc} kind="pro" size={35}>
            Hai năm đầu: chỉ trả lãi, chưa trả gốc
          </Chip>
          <Chip at={def} kind="info" size={35}>
            Gốc = số tiền đã vay (1,4 tỷ)
          </Chip>
        </div>
        <div style={{ position: "absolute", top: 872, left: 100, width: 560, opacity: fade(frame, du - 4) }}>
          <Hand size={38} color={PAPER.ink}>
            7 − 5,5 =
          </Hand>
          <Big size={92} color={PAPER.green}>
            <Marker progress={useProgress(du + 8, 14)}>dư 1,5 triệu</Marker>
          </Big>
        </div>
        <MinhCard beats={[{ at: du, asset: "dong_y" }]} x={700} y={770} width={185} rotate={4} name={false} />
      </AbsoluteFill>
      <SafeSource>{TAG}. Lãi: 1,4 tỷ × 9% ÷ 12 = 10,5 triệu. Ưu đãi 9%/năm cố định 12 tháng: Vietcombank, BIDV (CafeF 02/12/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={luong - 8} volume={0.3} />
      <Sfx name="lat-the.wav" at={lai - 8} volume={0.3} />
      <Sfx name="da-quang.wav" at={du + 8} volume={0.35} />
    </Page>
  );
};

/* 5. Bẫy lãi suất thả nổi -------------------------------------------------------------------------------------------- */

const ThaNoi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const noi = cue("thả nổi", 95);
  const def = cue("tức là", 115);
  const up = cue("tăng từ", 165);
  const lai = cue("tiền lãi", 225);
  const thue = cue("tiền thuê", 275);
  const bu = cue("bù 9", 320);
  const luong = cue("lương chỉ", 355);
  const thieu = cue("thiếu 2", 395);
  const s = useDrift(1, 1.03, 520);
  const rate = useCounter(9, 12, up, 40);
  const shake = useImpact(thieu, 14);
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Một năm sau, hết ưu đãi" size={82}>
          Bẫy lãi thả nổi
        </Top>
        <div style={{ position: "absolute", top: 325, left: 100, width: 360 }}>
          <Hand size={36} color={PAPER.inkSoft}>
            Lãi suất một năm
          </Hand>
          <Big size={150} color={rate > 9.5 ? PAPER.red : PAPER.green}>
            {Math.round(rate)}%
          </Big>
        </div>
        <div style={{ position: "absolute", top: 345, left: 450, width: 450, opacity: fade(frame, noi - 4) }}>
          <svg width={430} height={90} style={{ overflow: "visible" }}>
            <InkPath d="M6 60 C 50 0, 90 0, 130 46 C 170 92, 210 90, 250 44 C 290 0, 330 0, 420 30" progress={useGrow(noi, 40)} color={PAPER.red} width={8} />
          </svg>
          <Hand size={36} color={PAPER.ink} at={def}>
            Thả nổi = lên xuống
            <br />
            theo thị trường
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 575, left: 110 }}>
          <MoneyCols
            max={15}
            height={320}
            colW={130}
            gap={28}
            font={34}
            cols={[
              { name: "tiền lãi", segs: [{ v: 10.5, color: PAPER.red, at: 4 }, { v: 3.5, color: "#8E2A22", at: lai }], total: frame >= lai + 10 ? "14" : "10,5", totalAt: 14 },
              { name: "tiền thuê", segs: [{ v: 5, color: PAPER.green, at: thue - 4 }], total: "5" },
              { name: "lương dư", segs: [{ v: 7, color: PAPER.blue, at: luong - 4 }], total: "7" },
            ]}
          />
        </div>
        <Calc
          at={bu - 8}
          x={610}
          y={560}
          width={290}
          rotate={1.5}
          size={34}
          lines={[
            { at: bu - 4, label: "14 − 5", value: "bù 9", color: PAPER.red },
            { at: luong, label: "Lương dư", value: "7", color: PAPER.blue },
            { at: thieu, label: "Thiếu", value: "2 tr", color: PAPER.red, sum: true },
          ]}
        />
        <Stamp at={thieu} size={42} rotate={-6} style={{ left: 562, top: 830, background: PAPER_BG }}>
          THIẾU 2 TRIỆU
          <br />
          MỖI THÁNG
        </Stamp>
      </AbsoluteFill>
      <SafeSource>{TAG}. 1,4 tỷ × 12% ÷ 12 = 14 triệu, chưa trả gốc. Lãi thả nổi trung bình 12–15%/năm (CafeF 19/11/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={bu - 8} volume={0.3} />
      <Sfx name="cop.wav" at={thieu} volume={0.45} />
    </Page>
  );
};

/* 6. Khách trả phòng ------------------------------------------------------------------------------------------------- */

const TraPhong: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const out = cue("trả phòng", 45);
  const gone = cue("biến mất", 95);
  const seven = cue("thiếu tới", 125);
  const start = cue("18 triệu", 195);
  const three = cue("chưa đầy", 215);
  const dry = cue("cạn", 250);
  const s = useDrift(1, 1.03, 340);
  const fall = useGrow(gone - 4, 18);
  const step = Math.max(8, Math.round((dry - three) / 2));
  return (
    <Page n={6}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Chưa kịp xoay xở" size={82}>
          Khách trả phòng
        </Top>
        <div style={{ position: "absolute", top: 335, left: 110, opacity: 1 - fade(frame, out, 6) }}>
          <HouseIcon width={260} />
        </div>
        <div style={{ position: "absolute", top: 335, left: 110, opacity: fade(frame, out, 6) }}>
          <HouseIcon width={260} sign="TRỐNG" />
        </div>
        <div style={{ position: "absolute", top: 370 + fall * 120, left: 460, opacity: 1 - 0.75 * fall, transform: `rotate(${fall * 24}deg)` }}>
          <Envelope width={180} text="+5 tr" color="#DDEFE6" />
        </div>
        <Rise at={seven} x={560} y={360} width={340}>
          <Hand size={38} color={PAPER.ink} style={{ textAlign: "right" }}>
            14 − 7 = thiếu
          </Hand>
          <Big size={92} color={PAPER.red} style={{ textAlign: "right", whiteSpace: "nowrap" }}>
            7 triệu
          </Big>
          <Hand size={38} color={PAPER.ink} style={{ textAlign: "right" }}>
            mỗi tháng
          </Hand>
        </Rise>
        <Hand size={38} color={PAPER.ink} at={start - 10} style={{ position: "absolute", top: 635, left: 100, width: 800 }}>
          Tiền dành dụm cả năm đầu:
        </Hand>
        <div style={{ position: "absolute", top: 685, left: 110, opacity: fade(frame, start - 10) }}>
          <MoneyCols
            max={19}
            height={200}
            colW={160}
            gap={46}
            font={34}
            cols={[
              { name: "ban đầu", segs: [{ v: 18, color: PAPER.green, at: start - 6 }], total: "18 tr" },
              { name: "sau 1 tháng", segs: [{ v: 11, color: PAPER.green, at: three }], total: "11 tr" },
              { name: "sau 2 tháng", segs: [{ v: 4, color: PAPER.red, at: three + step }], total: "4 tr" },
              { name: "tháng thứ 3", segs: [{ v: 0, color: PAPER.red, at: dry }], total: "hết", totalAt: dry },
            ]}
          />
        </div>
      </AbsoluteFill>
      <SafeSource>{TAG}. Năm đầu dư 1,5 triệu × 12 tháng = 18 triệu</SafeSource>
      <SafeCaption />
      <Sfx name="vuot-giay.wav" at={gone - 4} volume={0.35} />
    </Page>
  );
};

/* 7. Áp lực trả nợ ---------------------------------------------------------------------------------------------------- */

const ApLuc: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const cut = cue("cắt", 8);
  const ban = cue("vay bạn", 55);
  const bo = cue("mượn", 75);
  const day = cue("ngày ngân", 130);
  const ngu = cue("mất ngủ", 175);
  const pride = cue("niềm tự", 225);
  const worry = cue("nỗi lo", 260);
  const s = useDrift(1, 1.04, 340);
  const notes = [
    { at: cut, t: "Cắt chi tiêu" },
    { at: ban, t: "Vay bạn bè" },
    { at: bo, t: "Mượn bố mẹ" },
  ];
  return (
    <Page n={7}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Xoay đủ mọi cách" size={82}>
          Đêm mất ngủ
        </Top>
        <MinhCard beats={[{ at: 0, asset: "lo_lang" }]} enter={2} x={100} y={345} width={360} rotate={-3} />
        <div style={{ position: "absolute", top: 350, left: 540, display: "flex", flexDirection: "column", gap: 18 }}>
          {notes.map((n, i) => (
            <Sheet key={n.t} at={n.at - 4} rotate={i % 2 ? 2 : -2} color={PAPER.sticky} tape={false} style={{ width: 330, padding: "16px 24px" }}>
              <Hand size={44} color={PAPER.ink}>
                {n.t}
              </Hand>
            </Sheet>
          ))}
        </div>
        <Rise at={day} x={540} y={660} width={360}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 140, background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, borderRadius: 10, overflow: "hidden", textAlign: "center" }}>
              <div style={{ height: 34, background: PAPER.red }} />
              <Big size={66}>25</Big>
            </div>
            <Hand size={38} color={PAPER.red} style={{ lineHeight: 1.1 }}>
              ngân hàng
              <br />
              trừ 14 triệu
            </Hand>
          </div>
        </Rise>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 468 + i * 12, top: 420 - i * 46 + Math.sin((frame + i * 12) / 14) * 5, fontFamily: PAPER.hand, fontSize: 44 + i * 12, color: PAPER.blue, opacity: fade(frame, ngu + i * 5, 6) }}>
            z
          </div>
        ))}
        <div style={{ position: "absolute", top: 830, left: 100, width: 800, opacity: fade(frame, pride - 8) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <HouseIcon width={150} />
            <div style={{ position: "relative" }}>
              <Hand size={50} color={PAPER.inkSoft}>
                niềm tự hào
              </Hand>
              <svg width={260} height={60} style={{ position: "absolute", left: -6, top: 0, overflow: "visible" }}>
                <InkPath d="M0 36 L 250 26" progress={useGrow(worry - 8, 8)} color={PAPER.red} width={6} />
              </svg>
            </div>
            <Big size={72} color={PAPER.red} style={{ opacity: fade(frame, worry - 2) }}>
              nỗi lo
            </Big>
          </div>
        </div>
      </AbsoluteFill>
      <SafeSource>{TAG}</SafeSource>
      <SafeCaption />
      {notes.map((n) => (
        <Sfx key={n.t} name="lat-the.wav" at={n.at - 4} volume={0.3} />
      ))}
    </Page>
  );
};

/* 8. Bán nhà ------------------------------------------------------------------------------------------------------------ */

const BanNha: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const ban = cue("bán nhà", 45);
  const slow = cue("trầm lắng", 90);
  const buy = cue("mua 2", 115);
  const sell = cue("1 tỷ", 160);
  const pay = cue("trả ngân", 205);
  const left = cue("còn 400", 255);
  const debt = cue("tiền nợ", 290);
  const fee = cue("chi phí", 320);
  const s = useDrift(1, 1.03, 420);
  return (
    <Page n={8}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Không gồng nổi nữa" size={82}>
          Bán nhà giữa lúc ế
        </Top>
        <div style={{ position: "absolute", top: 340, left: 110, opacity: fade(frame, ban - 10) }}>
          <HouseIcon width={270} sign="CẦN BÁN" />
        </div>
        <Rise at={slow} x={600} y={345} out={buy}>
          <Hourglass size={170} />
          <Hand size={36} color={PAPER.inkSoft}>
            ít người mua
          </Hand>
        </Rise>
        <div style={{ position: "absolute", top: 345, left: 530, width: 370, opacity: fade(frame, buy - 2) }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <Hand size={54} color={PAPER.inkSoft}>
              Mua: 2 tỷ
            </Hand>
            <svg width={240} height={60} style={{ position: "absolute", left: -6, top: 4, overflow: "visible" }}>
              <InkPath d="M0 36 L 232 26" progress={useGrow(sell - 10, 8)} color={PAPER.red} width={6} />
            </svg>
          </div>
          <Hand size={40} color={PAPER.ink} at={sell - 4} style={{ marginTop: 12 }}>
            Có người trả:
          </Hand>
          <Big size={104} color={PAPER.red} style={{ opacity: fade(frame, sell - 2), whiteSpace: "nowrap" }}>
            1,8 tỷ
          </Big>
        </div>
        <Calc
          at={pay - 10}
          x={100}
          y={650}
          width={460}
          size={42}
          lines={[
            { at: pay - 6, label: "Bán được", value: "1.800 tr" },
            { at: pay, label: "Trả ngân hàng", value: "−1.400", color: PAPER.red },
            { at: left, label: "Minh còn", value: "400 tr", color: PAPER.ink, sum: true },
          ]}
        />
        <div style={{ position: "absolute", top: 690, left: 600, width: 300, display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
          <Hand size={36} color={PAPER.inkSoft} at={debt - 8}>
            Chưa trừ:
          </Hand>
          <Chip at={debt} kind="con" size={38}>
            nợ người thân
          </Chip>
          <Chip at={fee} kind="con" size={38}>
            chi phí khác
          </Chip>
        </div>
      </AbsoluteFill>
      <SafeSource>{TAG}. Thực tế: giá rao bán lại chung cư Hà Nội quý 3/2026 thấp hơn đỉnh quý 4/2025 khoảng 13% (CafeF 19/11/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={pay - 10} volume={0.3} />
    </Page>
  );
};

/* 9. Đòn bẩy (cao trào) -------------------------------------------------------------------------------------------------- */

/** Thanh đầy 100%, phần mất (đỏ, gạch chéo) tách ra bên phải từ khung `at`. */
const LossBar: React.FC<{ at: number; name: string; lost: number; text: string; y: number }> = ({ at, name, lost, text, y }) => {
  const g = useGrow(at, 24);
  const W = 800;
  return (
    <div style={{ position: "absolute", left: 100, top: y, width: W }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <Hand size={42} color={PAPER.ink}>
          {name}
        </Hand>
        <Big size={72} color={PAPER.red} style={{ opacity: g }}>
          {text}
        </Big>
      </div>
      <div style={{ position: "relative", height: 72, marginTop: 4, border: `4px solid ${PAPER.ink}`, borderRadius: 10, background: PAPER.teal, overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${lost * g * 100}%`, background: `repeating-linear-gradient(45deg, ${PAPER.red}, ${PAPER.red} 14px, #E9A59E 14px, #E9A59E 22px)`, borderLeft: `4px solid ${PAPER.ink}` }} />
      </div>
    </div>
  );
};

const DonBay: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const ten = cue("giảm 10", 20);
  const third = cue("một phần", 60);
  const interest = cue("chưa kể", 90);
  const debt = cue("nợ ngân", 125);
  const lose = cue("200 triệu", 180);
  const lever = cue("đòn bẩy", 260);
  const more = cue("vay càng", 350);
  const shake = useImpact(third, 12);
  const g1 = useGrow(debt - 4, 18);
  const g2 = useGrow(lose, 24);
  return (
    <Page n={9}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Top kicker="Mặt trái của đòn bẩy" size={80}>
          Nhà −10%, vốn −33%
        </Top>
        <LossBar at={ten} name="Giá nhà: 2 tỷ" lost={0.1} text="−10%" y={325} />
        <LossBar at={third} name="Vốn của Minh: 600 triệu" lost={1 / 3} text="−33%" y={495} />
        <div style={{ position: "absolute", top: 675, left: 100, width: 800, opacity: g1 }}>
          <Hand size={36} color={PAPER.ink}>
            Căn nhà 2 tỷ gồm:
          </Hand>
          <div style={{ position: "relative", display: "flex", height: 92, marginTop: 6, border: `4px solid ${PAPER.ink}`, borderRadius: 10, overflow: "hidden" }}>
            <div style={{ width: "70%", background: PAPER.inkSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Hand size={36} color="#FFFFFF">
                nợ 1,4 tỷ: vẫn phải trả đủ
              </Hand>
            </div>
            <div style={{ width: "30%", background: PAPER.teal, display: "flex", alignItems: "center", paddingLeft: 16, boxSizing: "border-box" }}>
              <Hand size={36} color="#FFFFFF">
                {vn(600 - 200 * g2)}
              </Hand>
            </div>
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${10 * g2}%`, background: PAPER.red, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Hand size={32} color="#FFFFFF">
                −200
              </Hand>
            </div>
          </div>
        </div>
        <Sheet at={lever - 6} rotate={-1} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 845, left: 100, width: 800, boxSizing: "border-box", padding: "14px 26px" }}>
          <Hand size={38} color={PAPER.ink}>
            <b>Đòn bẩy</b> = dùng tiền vay để mua tài sản lớn hơn vốn
          </Hand>
          <Hand size={42} color={PAPER.red} at={more}>
            <Marker progress={useProgress(more + 8, 18)}>Vay càng nhiều, vốn mất càng nhanh</Marker>
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>
        {TAG}. <span style={{ opacity: fade(frame, interest) }}>Chưa kể tiền lãi: riêng năm đầu Minh đã bù 5,5 × 12 = 66 triệu</span>
      </SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={third} volume={0.4} />
      <Sfx name="lat-the.wav" at={lever - 6} volume={0.3} />
      <Sfx name="da-quang.wav" at={more + 8} volume={0.35} />
    </Page>
  );
};

/* 10. Nguyên tắc 1 --------------------------------------------------------------------------------------------------------- */

const NguyenTac1: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const first = cue("đầu tiên", 95);
  const pct = cue("30 phần", 125);
  const luong = cue("lương 18", 195);
  const five = cue("5 triệu", 235);
  const rate = cue("ở mức", 280);
  const ok = cue("380", 375);
  const no = cue("không phải", 405);
  const s = useDrift(1, 1.03, 540);
  const a = useGrow(ok - 6, 20);
  const b = useGrow(no - 4, 24);
  const bar = (w: number, g: number, color: string, label: string, val: string, at: number) => (
    <div style={{ opacity: fade(frame, at - 8), marginBottom: 16 }}>
      <Hand size={36} color={PAPER.ink}>
        {label} <b style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 48, color, fontVariantNumeric: "tabular-nums" }}>{val}</b>
      </Hand>
      <div style={{ width: w * g, height: 52, background: color, border: `4px solid ${PAPER.ink}`, borderRadius: 8, boxSizing: "border-box" }} />
    </div>
  );
  return (
    <Page n={10}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Nếu được làm lại" size={76}>
          1. Trả nợ khoảng 30% thu nhập
        </Top>
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: first, asset: "y_tuong" }]} enter={2} x={100} y={400} width={230} rotate={-3} />
        <Calc
          at={pct - 8}
          x={390}
          y={400}
          width={510}
          rotate={1}
          size={40}
          title="Cả gốc lẫn lãi, mỗi tháng"
          lines={[
            { at: pct, label: "Giới hạn", value: "30%" },
            { at: luong, label: "Lương 18 tr × 30%", value: "" },
            { at: five, label: "Trả tối đa", value: "5,4 tr", color: PAPER.green, sum: true },
          ]}
        />
        <div style={{ position: "absolute", top: 715, left: 100, width: 800 }}>
          <Hand size={34} color={PAPER.inkSoft} at={rate} style={{ marginBottom: 8 }}>
            Lãi 12%/năm, trả trong 20 năm:
          </Hand>
          {bar(217, a, PAPER.green, "Nên vay khoảng", "380 triệu", ok)}
          {bar(800, b, PAPER.red, "Minh đã vay", "1,4 tỷ", no)}
        </div>
      </AbsoluteFill>
      <SafeSource>30% là mức Minh tự đặt, không phải quy định. 380 triệu: gốc 1,6 + lãi 3,8 = 5,4 triệu tháng đầu, gốc chia đều</SafeSource>
      <SafeCaption />
      <Sfx name="buoc-1.wav" at={first} volume={0.4} />
      <Sfx name="lat-the.wav" at={pct - 8} volume={0.3} />
    </Page>
  );
};

/* 11. Nguyên tắc 2 và 3 ---------------------------------------------------------------------------------------------------- */

const NguyenTac23: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const two = cue("thứ hai", 4);
  const fund = cue("150", 130);
  const zero = cue("dồn hết", 185);
  const three = cue("thứ ba", 225);
  const up = cue("lãi tăng", 275);
  const empty = cue("nhà lại", 315);
  const pay = cue("trả 14", 375);
  const left = cue("dư 7", 415);
  const cheap = cue("chọn căn", 465);
  const wait = cue("tích lũy", 490);
  const s = useDrift(1, 1.03, 600);
  return (
    <Page n={11}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Lưu lại trước khi ký" size={76}>
          Hai nguyên tắc nữa
        </Top>
        <Sheet at={two} rotate={-0.8} tape={false} style={{ position: "absolute", top: 400, left: 100, width: 800, boxSizing: "border-box", padding: "16px 28px" }}>
          <Hand size={42} color={PAPER.teal}>
            <b>2. Quỹ dự phòng 6 tháng</b>
          </Hand>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: fade(frame, fund - 4) }}>
            <Hand size={38} color={PAPER.ink}>
              (trả nợ 14 + sinh hoạt 11) × 6 =
            </Hand>
            <Big size={60} color={PAPER.green}>
              150 tr
            </Big>
          </div>
          <Hand size={36} color={PAPER.red} at={zero}>
            Minh lúc đó: dồn hết vào nhà, quỹ bằng 0
          </Hand>
        </Sheet>
        <Sheet at={three} rotate={0.8} tape={false} style={{ position: "absolute", top: 640, left: 100, width: 800, boxSizing: "border-box", padding: "16px 28px" }}>
          <Hand size={42} color={PAPER.teal}>
            <b>3. Tính trước lúc xấu nhất</b>
          </Hand>
          <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
            <Chip at={up} kind="con" size={34}>
              lãi lên 12%
            </Chip>
            <Chip at={empty} kind="con" size={34}>
              không có người thuê
            </Chip>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 10, whiteSpace: "nowrap" }}>
            <Hand size={38} color={PAPER.ink} at={pay}>
              Phải trả <b style={{ color: PAPER.red, fontFamily: PAPER.serif, fontSize: 52 }}>14 tr</b>
            </Hand>
            <Hand size={38} color={PAPER.ink} at={left}>
              mà chỉ dư <b style={{ color: PAPER.blue, fontFamily: PAPER.serif, fontSize: 52 }}>7 tr</b>
            </Hand>
          </div>
        </Sheet>
        <div style={{ position: "absolute", top: 905, left: 110, display: "flex", gap: 20 }}>
          <Chip at={cheap} kind="pro" size={40}>
            Chọn căn rẻ hơn
          </Chip>
          <Chip at={wait} kind="pro" size={40}>
            Tích lũy thêm
          </Chip>
        </div>
      </AbsoluteFill>
      <SafeSource>{TAG}. Mức 6 tháng là gợi ý, tính lúc nhà trống khách và chưa trả gốc</SafeSource>
      <SafeCaption />
      <Sfx name="buoc-2.wav" at={two} volume={0.4} />
      <Sfx name="buoc-3.wav" at={three} volume={0.4} />
    </Page>
  );
};

/* 12. Bài học, sang Tập 5 ---------------------------------------------------------------------------------------------------- */

const BaiHoc: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const price = cue("tăng giá", 115);
  const hold = cue("giữ được", 165);
  const role = cue("lần này", 215);
  const lend = cue("người cho", 300);
  const bond = cue("trái phiếu", 350);
  const follow = cue("follow", 375);
  const s = useDrift(1, 1.03, 460);
  const swap = fade(frame, role - 8, 10);
  return (
    <Page n={12}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <AbsoluteFill style={{ opacity: 1 - swap }}>
          <Top kicker="Điều Minh rút ra" size={80}>
            Giữ được bao lâu?
          </Top>
          <div style={{ position: "absolute", top: 350, left: 130 }}>
            <HouseIcon width={320} label="2 tỷ" />
          </div>
          <div style={{ position: "absolute", top: 355, left: 600, opacity: fade(frame, hold - 8) }}>
            <Hourglass size={290} />
          </div>
          <Hand size={42} color={PAPER.inkSoft} at={price - 6} style={{ position: "absolute", top: 685, left: 130 }}>
            Đừng chỉ tính nhà tăng giá bao nhiêu
          </Hand>
          <div style={{ position: "absolute", top: 775, left: 100 }}>
            <SaveCard at={hold} size={54}>
              Tính xem mình giữ được nó bao lâu
            </SaveCard>
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: swap }}>
          <Top kicker="Tập sau, Minh đổi vai" size={80}>
            Đi vay → cho vay
          </Top>
          <div style={{ position: "absolute", top: 355, left: 100, display: "flex", gap: 18 }}>
            <Chip at={role} kind="con" size={38}>
              Tập này: trả lãi
            </Chip>
            <Chip at={lend} kind="pro" size={38}>
              Tập sau: nhận lãi
            </Chip>
          </div>
          <NextEpisode meet={bond} follow={follow} ep={5} title="Trái phiếu" from={<HouseIcon width={290} />} to={<BondIcon width={360} />} top={470} />
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeCaption />
    </Page>
  );
};

const ORDER = ["hook", "noilo", "loimoi", "baitoan", "thanoi", "traphong", "apluc", "bannha", "donbay", "nt1", "nt23", "baihoc"];
const SCENES: Record<string, React.FC> = {
  hook: Hook,
  noilo: NoiLo,
  loimoi: LoiMoi,
  baitoan: BaiToan,
  thanoi: ThaNoi,
  traphong: TraPhong,
  apluc: ApLuc,
  bannha: BanNha,
  donbay: DonBay,
  nt1: NguyenTac1,
  nt23: NguyenTac23,
  baihoc: BaiHoc,
};

// Trang đòn bẩy giữ hình 2 giây sau lời đọc để người xem kịp ghi nhớ.
const TAILS = { hook: 16, baitoan: 18, thanoi: 18, donbay: 72, nt1: 20, nt23: 24, baihoc: 45 };

export { NoiLo as S1Tap4NoiLo, HOST as S1Tap4HostCues, DIR as S1Tap4Dir };

/** Cùng hình, khác thư mục giọng: mốc hình bám theo thời gian từng từ của giọng đó. */
const withVoice = (dir: string) => {
  const base = makeSeries(dir, ORDER, SCENES, TAILS);
  const Video: React.FC<SeriesVideoProps> = (props) => (
    <AbsoluteFill>
      <base.Video {...props} />
      <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
    </AbsoluteFill>
  );
  return { ...base, Video };
};

/** Giọng Aoede, một sắc thái (`tts_series.py`). */
export const S1Tap4SoTay = withVoice(DIR);
/** Giọng nữ trẻ miền Bắc kể chuyện, mỗi cảnh một sắc thái (`tts_cam_xuc.py`, `phong-cach.json`). */
export const S1Tap4SoTayKe = withVoice(`${DIR}/giong-2`);

/** Biểu cảm AI Host theo từng câu của lời đọc. */
const HOST: Record<string, AIHostCue[]> = {
  hook: [["Mua nhà", "vui"], ["Hơn một", "hoai_nghi"], ["vay bạn", "lo_lang"], ["mất luôn", "bat_ngo"]],
  noilo: [["Chuyện bắt", "than_thien"], ["Nhìn giá", "nghiem_tuc"], ["Minh sợ", "lo_lang"], ["Giữa vàng", "hoai_nghi"], ["lần này", "than_thien"]],
  loimoi: [["Minh nhắm", "vui"], ["Môi giới", "hoai_nghi"], ["Mỗi tháng", "vui"], ["Nghe cũng", "hoai_nghi"]],
  baitoan: [["Minh tính", "than_thien"], ["Ngân hàng", "vui"], ["tức là", "nghiem_tuc"], ["Vẫn còn", "vui"]],
  thanoi: [["Một năm", "nghiem_tuc"], ["Tiền lãi", "bat_ngo"], ["Minh phải", "lo_lang"], ["mà vẫn", "bat_ngo"]],
  traphong: [["Chưa kịp", "bat_ngo"], ["5 triệu", "lo_lang"]],
  apluc: [["Minh cắt", "lo_lang"], ["Căn nhà", "than_thien"], ["giờ thành", "lo_lang"]],
  bannha: [["Không gồng", "lo_lang"], ["Nhưng thị", "nghiem_tuc"], ["giờ chỉ", "bat_ngo"], ["Trả ngân", "nghiem_tuc"], ["chưa trừ", "lo_lang"]],
  donbay: [["Giá nhà", "hoai_nghi"], ["nhưng Minh", "bat_ngo"], ["Vì nợ", "nghiem_tuc"], ["Vay càng", "nghiem_tuc"]],
  nt1: [["Nếu được", "than_thien"], ["Đầu tiên", "nghiem_tuc"], ["không phải", "hoai_nghi"]],
  nt23: [["Thứ hai", "nghiem_tuc"], ["vậy mà", "lo_lang"], ["Thứ ba", "nghiem_tuc"], ["Không trả", "lo_lang"], ["thì chọn", "than_thien"]],
  baihoc: [["Nhà đất", "than_thien"], ["Nhưng trước", "nghiem_tuc"], ["Lần này", "hoai_nghi"], ["Tập sau", "vui"], ["Follow", "than_thien"]],
};

type HostProps = SeriesVideoProps & { mouth?: Record<string, number[]> };

/** Thêm AI Host phủ trên các trang: đứng yên khi trang lật, không sửa giọng, hình và chuyển cảnh. */
const withHost = (series: ReturnType<typeof withVoice>, dir: string) => {
  const Video: React.FC<HostProps> = (props) => {
    const { scenes, mouth } = props;
    const track = React.useMemo(() => {
      const open: number[] = [];
      let start = 0;
      const beats = (scenes ?? []).flatMap((s, i) => {
        (mouth?.[`scene${i + 1}`] ?? []).forEach((v, f) => (open[start + f] = Math.max(open[start + f] ?? 0, v)));
        const b = hostBeats(s.key, s.words, HOST[s.key], start, PAPER.fps);
        start += s.frames - TURN;
        return b;
      });
      return { beats, open };
    }, [scenes, mouth]);
    return (
      <AIHostSpace.Provider value>
        <series.Video {...props} />
        <AIHost beats={track.beats} mouth={track.open} />
      </AIHostSpace.Provider>
    );
  };
  const calculate: CalculateMetadataFunction<HostProps> = async (arg) => {
    const base = await series.calculate(arg);
    const mouth = (await (await fetch(staticFile(`${dir}/mieng.json`))).json()) as Record<string, number[]>;
    return { ...base, props: { scenes: base.props?.scenes ?? null, mouth } };
  };
  return { Video, calculate };
};

export const S1Tap4SoTayHost = withHost(S1Tap4SoTayKe, `${DIR}/giong-2`);
