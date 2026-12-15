import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Sheet, Stamp, useImpact } from "../../paper/kit";
import { Sfx, WordCaption, useCue } from "../../paper/scene";
import { Big, Chip, makeSeries, vn } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { Bowl, FollowButton, SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 2: Gửi tiết kiệm có thắng được lạm phát? (5 trang, khoảng 78 giây, TikTok).
 * Kế hoạch seri ở `docs/tiktok-series.md`; lời đọc, kịch bản, nguồn ở `scripts/mxh/s1-02-tiet-kiem/`. Khung 0 nối bát
 * phở của Tập 1 sang sổ tiết kiệm, dải xanh ngọc làm ảnh xem trước. Thanh, phép tính chạy không tiếng "èo"; chỉ tiếng
 * bấm máy tính ở phép tính lãi thực và tiếng vuốt khi sang phần vàng. Trang cuối chuyển sang Tập 3 và mời theo dõi.
 *
 * `MXH-S1Tap2`: video. `MXH-S1Tap2-Mau`: từng trang không có giọng.
 */

const DIR = "mxh/s1-02-tiet-kiem";
const Page = makePage(2);

/** Sổ tiết kiệm vẽ tay, gốc ở góc trên trái. */
const Passbook: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(4)`}>
    <rect x={0} y={0} width={380} height={470} rx={16} fill={PAPER.teal} stroke={PAPER.ink} strokeWidth={6} filter="url(#ink-line)" />
    <rect x={26} y={26} width={328} height={418} rx={10} fill="none" stroke={PAPER.tealAccent} strokeWidth={3} strokeDasharray="6 8" />
    <text x={190} y={110} textAnchor="middle" fontFamily={PAPER.body} fontWeight={700} fontSize={40} fill="#FFFFFF">
      SỔ TIẾT KIỆM
    </text>
    <rect x={50} y={170} width={280} height={150} rx={10} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={4} />
    <text x={190} y={232} textAnchor="middle" fontFamily={PAPER.hand} fontSize={36} fill={PAPER.inkSoft}>
      Lãi suất
    </text>
    <text x={190} y={300} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={56} fill={PAPER.teal} style={{ fontVariantNumeric: "tabular-nums" }}>
      +6%/năm
    </text>
    <text x={190} y={400} textAnchor="middle" fontFamily={PAPER.hand} fontSize={34} fill="#FFFFFF">
      Kỳ hạn 12 tháng
    </text>
  </g>
);

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const bank = cue("vậy đem", 132);
  const q = cue("liệu", 231);
  const shake = useImpact(q, 10);
  const bob = Math.sin(frame / 14) * 4;
  const s = useDrift(1, 1.03, 280);
  const qp = useGrow(q - 4, 10);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 30%" }}>
          <svg width={860} height={820} viewBox="0 0 860 820" style={{ position: "absolute", top: 160, left: 70, overflow: "visible" }}>
            <g opacity={1 - 0.45 * fade(frame, bank, 14)}>
              <Bowl x={110} y={380} bob={bob} />
              <text x={30} y={560} fontFamily={PAPER.hand} fontSize={40} fill={PAPER.inkSoft}>
                Tập 1: bát phở 50 nghìn
              </text>
            </g>
            <Passbook x={430} y={90} />
            <text
              x={700}
              y={760}
              textAnchor="middle"
              fontFamily={PAPER.serif}
              fontWeight={900}
              fontSize={300}
              fill={PAPER.red}
              opacity={qp}
              transform={`rotate(8 700 660) translate(0 ${(1 - qp) * 40})`}
            >
              ?
            </text>
          </svg>
        </AbsoluteFill>
        <TitleBand top={990} size={62}>
          Gửi tiết kiệm 6%,
          <br />
          bạn lời thật bao nhiêu?
        </TitleBand>
      </AbsoluteFill>
      <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1365, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.2 }}>
        Hình vẽ minh họa · Lãi 12 tháng tại quầy 14/12/2026: 5,4–6,9%/năm (Doanh nhân Công lý)
      </Hand>
      <AbsoluteFill style={{ transform: "translateY(-260px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="cop.wav" at={q} volume={0.45} />
    </Page>
  );
};

/** Một dòng phép tính viết tay. */
const MathRow: React.FC<{ at: number; children: React.ReactNode; color?: string; size?: number }> = ({ at, children, color = PAPER.ink, size = 50 }) => {
  const frame = useCurrentFrame();
  const p = fade(frame, at - 4, 8);
  return (
    <Hand size={size} color={color} style={{ opacity: p, transform: `translateX(${(1 - p) * -16}px)`, fontVariantNumeric: "tabular-nums" }}>
      {children}
    </Hand>
  );
};

const PhepTinh: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const gui = cue("gửi 100", 81);
  const ve = cue("cầm về", 160);
  const gia = cue("giá cả", 232);
  const mua = cue("chỉ mua", 350);
  const end = cue("rưỡi", 415);
  const real = cue("lãi thực", 441);
  const g = useGrow(mua, Math.max(24, end - mua + 6));
  const s = useDrift(1, 1.03, 560);
  const full = 700;
  const kept = full * (101.49 / 106);
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Nghe thì có vẻ lời, thử tính xem" size={74}>
          Lãi thực bao nhiêu?
        </Top>
        <div style={{ position: "absolute", top: 370, left: 100, width: SAFE_R - 100, display: "flex", flexDirection: "column", gap: 6 }}>
          <MathRow at={gui}>Gửi 100 triệu, lãi 6%/năm</MathRow>
          <MathRow at={ve}>
            → cuối năm: <b style={{ color: PAPER.teal }}>106 triệu</b>
          </MathRow>
          <MathRow at={gia} color={PAPER.red}>
            Giá cả cũng tăng 4,44%
          </MathRow>
        </div>
        <div style={{ position: "absolute", top: 620, left: 100, width: SAFE_R - 100, opacity: fade(frame, mua - 6) }}>
          <Hand size={32} color={PAPER.ink}>
            106 triệu mua được lượng hàng của:
          </Hand>
          <div style={{ position: "relative", height: 92, marginTop: 10 }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: full, height: 84, border: `4px dashed ${PAPER.red}`, borderRadius: 8 }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: full - (full - kept) * g,
                height: 84,
                background: PAPER.teal,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                paddingLeft: 24,
                fontFamily: PAPER.serif,
                fontWeight: 900,
                fontSize: 46,
                color: "#FFFFFF",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              ~{vn(106 - 4.51 * g, 1)} triệu
            </div>
          </div>
        </div>
        <Sheet at={real - 4} rotate={-1.5} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 800, left: 130, width: 640, padding: "14px 24px", textAlign: "center" }}>
          <Hand size={36} color={PAPER.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
            Lãi thực ≈ 6% − 4,44%
          </Hand>
          <Big size={84} color={PAPER.teal}>
            ≈ 1,5%
          </Big>
          <Hand size={32} color={PAPER.inkSoft}>
            chừng 1,5 triệu
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>Tự tính: 106 ÷ 1,0444 ≈ 101,5 triệu; lãi thực 1,06 ÷ 1,0444 − 1 ≈ 1,49% · Lạm phát bình quân 11 tháng 2026: 4,44% (Cục Thống kê)</SafeSource>
      <SafeCaption />
      <Sfx name="bam-may.wav" dir={DIR} at={gui} volume={0.55} />
      <Sfx name="bam-may.wav" dir={DIR} at={ve} volume={0.55} />
      <Sfx name="bam-may.wav" dir={DIR} at={gia} volume={0.55} />
      <Sfx name="bam-may.wav" dir={DIR} at={real} volume={0.6} />
    </Page>
  );
};

/** Một thanh ngang theo phần trăm (thang 0–8%). */
const PctBar: React.FC<{ at: number; label: string; v: number; color: string; dashed?: boolean; top: number }> = ({ at, label, v, color, dashed, top }) => {
  const g = useGrow(at - 4, 16);
  const W = 640;
  const w = (W * v * g) / 8;
  return (
    <div style={{ position: "absolute", top, left: 100, width: SAFE_R - 100, opacity: Math.min(1, g * 3) }}>
      <Hand size={30} color={PAPER.ink}>
        {label}
      </Hand>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 4 }}>
        <div style={{ width: w, height: 46, background: dashed ? "transparent" : color, border: dashed ? `4px dashed ${color}` : "none", borderRadius: 6, opacity: 0.9 }} />
        <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 42, color, fontVariantNumeric: "tabular-nums" }}>{v === 7 && dashed ? "~7%" : `${vn(v, 2).replace(/,?0+$/, "")}%`}</div>
      </div>
    </div>
  );
};

const GocKhuat: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const avg = cue("mức trung", 74);
  const out = cue("ăn uống", 127);
  const home = cue("nhà ở", 193);
  const basket = cue("giỏ chi", 343);
  const neg = cue("sức mua", 467);
  const shake = useImpact(neg, 10);
  const s = useDrift(1, 1.03, 520);
  const x6 = 100 + (640 * 6) / 8;
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Chưa hết" size={78}>
          Giỏ chi tiêu của bạn
        </Top>
        <PctBar at={6} label="Lãi tiết kiệm" v={6} color={PAPER.teal} top={360} />
        <PctBar at={avg} label="Lạm phát trung bình cả nước" v={4.44} color={PAPER.inkSoft} top={480} />
        <PctBar at={out} label="Ăn uống ngoài gia đình" v={7.06} color={PAPER.red} top={600} />
        <PctBar at={home} label="Nhà ở, điện nước" v={6.64} color={PAPER.red} top={720} />
        <PctBar at={basket} label="Giỏ của bạn (giả định)" v={7} color={PAPER.red} dashed top={840} />
        <svg width={1080} height={1000} style={{ position: "absolute", top: 0, left: 0, overflow: "visible", opacity: fade(frame, 10) }}>
          <line x1={x6} y1={400} x2={x6} y2={970} stroke={PAPER.teal} strokeWidth={4} strokeDasharray="10 10" />
          <text x={x6 + 8} y={990} fontFamily={PAPER.hand} fontSize={28} fill={PAPER.teal}>
            mức lãi 6%
          </text>
        </svg>
        <Stamp at={neg} size={50} rotate={-7} style={{ left: 130, top: 950, background: "rgba(251,247,238,0.9)" }}>
          Sức mua âm
        </Stamp>
      </AbsoluteFill>
      <SafeSource>Cục Thống kê, bình quân 11 tháng 2026 (Mekong ASEAN, Vietstock 03/12/2026) · Giỏ 7%: giả định minh họa</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={neg} volume={0.5} />
    </Page>
  );
};

/** Khiên vẽ tay ghi quỹ dự phòng. */
const Shield: React.FC<{ g: number }> = ({ g }) => (
  <svg width={360} height={420} viewBox="0 0 360 420" style={{ position: "absolute", top: 380, left: 90, overflow: "visible", opacity: Math.min(1, g * 2), transform: `scale(${0.85 + 0.15 * g})` }}>
    <path d="M180 10 L 340 60 C 340 220, 280 340, 180 405 C 80 340, 20 220, 20 60 Z" fill={PAPER.tealAccent} fillOpacity={0.3} stroke={PAPER.teal} strokeWidth={8} strokeLinejoin="round" filter="url(#ink-line)" />
    <text x={180} y={170} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={44} fill={PAPER.ink}>
      Quỹ
    </text>
    <text x={180} y={220} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={44} fill={PAPER.ink}>
      dự phòng
    </text>
    <text x={180} y={280} textAnchor="middle" fontFamily={PAPER.hand} fontSize={32} fill={PAPER.ink}>
      3–6 tháng
    </text>
    <text x={180} y={318} textAnchor="middle" fontFamily={PAPER.hand} fontSize={32} fill={PAPER.ink}>
      chi tiêu
    </text>
  </svg>
);

const VaiTro: React.FC = () => {
  const cue = useCue();
  const quy = cue("quỹ dự", 110);
  const early = cue("dù rút", 262);
  const ins = cue("350", 403);
  const all = cue("nhưng dồn", 482);
  const s = useDrift(1, 1.03, 620);
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Vậy có nên gửi tiết kiệm?" size={74}>
          Có, nhưng đúng việc
        </Top>
        <Shield g={useGrow(quy - 6, 16)} />
        <div style={{ position: "absolute", top: 400, left: 490, width: SAFE_R - 490, display: "flex", flexDirection: "column", gap: 16 }}>
          <Chip at={quy + 30} kind="pro" size={32}>
            Ổn định, rút được khi cần
          </Chip>
          <Chip at={early} kind="con" size={32}>
            Rút trước hạn: lãi thấp
          </Chip>
        </div>
        <Stamp at={ins} size={44} rotate={-5} style={{ left: 480, top: 600, background: "rgba(251,247,238,0.9)" }}>
          Bảo hiểm tới
          <br />
          350 triệu/ngân hàng
        </Stamp>
        <div style={{ position: "absolute", top: 860, left: 100 }}>
          <Chip at={all} kind="con" size={34}>
            Dồn hết vào tiết kiệm: khó thắng lạm phát
          </Chip>
        </div>
      </AbsoluteFill>
      <SafeSource>Quỹ dự phòng 3–6 tháng: quy tắc thường gặp · Bảo hiểm 350 triệu (gốc và lãi, mỗi người tại mỗi ngân hàng) từ 13/7/2026, Thông tư 05/2026/TT-NHNN</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={quy - 6} volume={0.35} />
      <Sfx name="cop.wav" at={ins} volume={0.5} />
    </Page>
  );
};

/** Biểu tượng vẽ tay: thỏi vàng, giỏ quỹ, biểu đồ cổ phiếu (không có mũi tên đi lên). */
const ChannelIcon: React.FC<{ kind: "vang" | "quy" | "cp" }> = ({ kind }) => (
  <svg width={180} height={140} viewBox="0 0 180 140" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
    {kind === "vang" ? (
      <g filter="url(#ink-line)">
        <path d="M30 110 L 60 50 L 140 50 L 165 110 Z" fill="#E8C35A" stroke={PAPER.ink} strokeWidth={5} strokeLinejoin="round" />
        <path d="M60 50 L 75 30 L 125 30 L 140 50" fill="#F2D77E" stroke={PAPER.ink} strokeWidth={5} strokeLinejoin="round" />
      </g>
    ) : kind === "quy" ? (
      <g filter="url(#ink-line)">
        <path d="M25 60 L 155 60 L 140 120 L 40 120 Z" fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={60} cy={48} r={16} fill={PAPER.tealAccent} stroke={PAPER.ink} strokeWidth={4} />
        <circle cx={92} cy={40} r={18} fill="#E8C35A" stroke={PAPER.ink} strokeWidth={4} />
        <circle cx={124} cy={48} r={16} fill={PAPER.blue} stroke={PAPER.ink} strokeWidth={4} />
      </g>
    ) : (
      <g filter="url(#ink-line)">
        <rect x={20} y={20} width={150} height={105} rx={8} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} />
        <path d="M35 95 L 65 70 L 90 85 L 120 50 L 150 75" fill="none" stroke={PAPER.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
  </svg>
);

const Tap3: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const kenh = cue("các kênh", 71);
  const risk = cue("rủi ro", 137);
  const gold = cue("vàng", 240);
  const meet = cue("tập sau", 172);
  const follow = cue("follow", 267);
  const s = useDrift(1, 1.04, 330);
  const focus = fade(frame, gold - 6, 12);
  const items: { kind: "vang" | "quy" | "cp"; t: string }[] = [
    { kind: "vang", t: "Vàng" },
    { kind: "quy", t: "Quỹ ETF" },
    { kind: "cp", t: "Cổ phiếu" },
  ];
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Muốn tiền tăng nhanh hơn lạm phát" size={80}>
          Mỗi kênh một rủi ro
        </Top>
        {items.map((it, i) => {
          const p = fade(frame, kenh - 4 + i * 8, 10);
          const isGold = it.kind === "vang";
          const sc = isGold ? 1 + 0.35 * focus : 1 - 0.1 * focus;
          return (
            <div
              key={it.kind}
              style={{
                position: "absolute",
                top: 380,
                left: 100 + i * 270,
                width: 240,
                textAlign: "center",
                opacity: p * (isGold ? 1 : 1 - 0.6 * focus),
                transform: `scale(${sc})`,
                transformOrigin: "50% 30%",
              }}
            >
              <ChannelIcon kind={it.kind} />
              <Hand size={40} color={isGold && focus > 0.5 ? PAPER.red : PAPER.ink}>
                {it.t}
              </Hand>
            </div>
          );
        })}
        <div style={{ position: "absolute", top: 640, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          <Chip at={risk} kind="info" size={34}>
            Kênh nào cũng có rủi ro riêng
          </Chip>
        </div>
        <div style={{ position: "absolute", top: 780, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          <Hand size={48} color={PAPER.ink} at={meet}>
            Hẹn bạn ở <b style={{ color: PAPER.teal }}>Tập 3: Vàng</b>
          </Hand>
          <div style={{ marginTop: 18 }}>
            <FollowButton at={follow} />
          </div>
        </div>
      </AbsoluteFill>
      <SafeSource>Không phải khuyến nghị đầu tư</SafeSource>
      <SafeCaption />
      <Sfx name="vuot-giay.wav" at={gold - 6} volume={0.45} />
      <Sfx name="ting.wav" at={follow + 6} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "pheptinh", "gockhuat", "vaitro", "tap3"];
const SCENES: Record<string, React.FC> = { hook: Hook, pheptinh: PhepTinh, gockhuat: GocKhuat, vaitro: VaiTro, tap3: Tap3 };

const base = makeSeries(DIR, ORDER, SCENES, { hook: 14, pheptinh: 18, gockhuat: 18, vaitro: 18, tap3: 45 });

/** Video kèm nhạc nền tự soạn (`scripts/mxh/s1-01-lam-phat/nhac_nen.py`), nằm dưới giọng đọc. */
const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
  </AbsoluteFill>
);

export const S1Tap2 = { ...base, Video };
