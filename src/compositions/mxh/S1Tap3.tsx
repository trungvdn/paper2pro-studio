import React from "react";
import { AbsoluteFill, Html5Audio, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, Sheet, Stamp, useImpact } from "../../paper/kit";
import { Sfx, WordCaption, useCue } from "../../paper/scene";
import { Big, Chip, makeSeries } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { FollowButton, SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 3: Vàng (5 trang, khoảng 55 giây, TikTok). Kế hoạch seri ở
 * `docs/tiktok-series.md`; lời đọc, kịch bản (bản 3: năm nay, vì sao chuộng vàng, ba rủi ro), nguồn ở `scripts/mxh/s1-03-vang/`.
 * Khung 0 là ảnh thỏi vàng thật (Wikimedia Commons, `public/mxh/s1-03-vang/anh/nguon-anh.json`) và câu hỏi trên dải
 * xanh, trùng câu đọc đầu tiên. Không khuyến nghị mua bán, không nói vàng sẽ tăng hay giảm.
 *
 * `MXH-S1Tap3`: video. `MXH-S1Tap3-Mau`: từng trang không có giọng.
 */

const DIR = "mxh/s1-03-vang";
const Page = makePage(3);

const Hook: React.FC = () => {
  const cue = useCue();
  const q = cue("lời hay", 105);
  const shake = useImpact(q, 10);
  const s = useDrift(1.02, 1.08, 160);
  const qp = useGrow(q - 6, 10);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <div style={{ position: "absolute", top: 230, left: 90, width: 820, height: 600, overflow: "hidden", borderRadius: 18, transform: "rotate(-2deg)", boxShadow: "0 26px 40px -24px rgba(40,25,5,0.7)", border: `10px solid ${PAPER.sheet}` }}>
          <Img src={staticFile(`${DIR}/anh/goldbar.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%", transform: `scale(${s})` }} />
        </div>
        <Sheet at={4} rotate={4} color={PAPER.sticky} style={{ position: "absolute", top: 180, left: 560, width: 330, padding: "12px 20px", textAlign: "center" }}>
          <Hand size={34} color={PAPER.ink}>
            Mua đầu năm 2026
          </Hand>
          <Hand size={40} color={PAPER.red} style={{ fontWeight: 700 }}>
            Giờ bán: lời hay lỗ?
          </Hand>
        </Sheet>
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 720,
            fontFamily: PAPER.serif,
            fontWeight: 900,
            fontSize: 300,
            color: PAPER.red,
            opacity: qp,
            transform: `rotate(10deg) translateY(${(1 - qp) * 40}px)`,
            textShadow: "0 6px 0 rgba(251,247,238,0.9)",
          }}
        >
          ?
        </div>
        <TitleBand top={990} size={62}>
          Mua vàng đầu năm 2026,
          <br />
          giờ lời hay lỗ?
        </TitleBand>
      </AbsoluteFill>
      <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1365, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.2 }}>
        Ảnh: Ank Kumar, CC BY-SA 4.0, Wikimedia Commons
      </Hand>
      <AbsoluteFill style={{ transform: "translateY(-260px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="cop.wav" at={q} volume={0.4} />
    </Page>
  );
};

/** Người que nhỏ chen mua (minh họa đám đông). */
const Person: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`} stroke={PAPER.ink} strokeWidth={4} strokeLinecap="round" fill="none">
    <circle cx={0} cy={-46} r={13} fill={c} />
    <path d="M0 -33 L 0 -6 M0 -6 L -12 18 M0 -6 L 12 18 M0 -24 L -16 -8 M0 -24 L 18 -36" />
  </g>
);

const DuongGia: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const hot = cue("tăng nóng", 40);
  const peak = cue("đỉnh", 110);
  const fall = cue("rơi dần", 140);
  const third = cue("một phần ba", 230);
  const s = useDrift(1, 1.03, 380);
  const shake = useImpact(fall, 8);
  // Ba mốc giá thật (triệu đồng/lượng): 152,8 bán ra 31/12/2025, 190,3 bán ra 29/01/2026, 132 tiệm mua lại 14/12/2026.
  const X0 = 140, X1 = 300, X2 = 860, Y = (v: number) => 860 - (v - 120) * 7;
  const up = useGrow(hot, Math.max(20, peak - hot));
  const down = useGrow(fall - 4, Math.max(30, third - fall));
  const px = X0 + (X1 - X0) * up, py = Y(152.8) + (Y(190.3) - Y(152.8)) * up;
  const qx = X1 + (X2 - X1) * down, qy = Y(190.3) + (Y(132) - Y(190.3)) * down;
  const crowd = fade(frame, hot + 10, 12) * (1 - 0.5 * fade(frame, fall, 16));
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Vàng miếng năm 2026" size={78}>
          Lên nóng, rồi rơi
        </Top>
        <svg width={1080} height={1000} style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
          <line x1={X0 - 20} y1={Y(120)} x2={X2 + 20} y2={Y(120)} stroke={PAPER.inkSoft} strokeWidth={3} />
          <path d={`M ${X0} ${Y(152.8)} L ${px} ${py}`} stroke={PAPER.teal} strokeWidth={10} strokeLinecap="round" fill="none" filter="url(#ink-line)" />
          {down > 0 ? <path d={`M ${X1} ${Y(190.3)} L ${qx} ${qy}`} stroke={PAPER.red} strokeWidth={10} strokeLinecap="round" fill="none" filter="url(#ink-line)" /> : null}
          <circle cx={X0} cy={Y(152.8)} r={12} fill={PAPER.teal} opacity={fade(frame, hot - 6)} />
          <text x={X0 - 30} y={Y(120) + 50} fontFamily={PAPER.hand} fontSize={32} fill={PAPER.inkSoft}>
            đầu năm
          </text>
          <g opacity={fade(frame, peak - 4)}>
            <circle cx={X1} cy={Y(190.3)} r={14} fill={PAPER.red} />
            <text x={X1 + 24} y={Y(190.3) - 14} fontFamily={PAPER.serif} fontWeight={900} fontSize={46} fill={PAPER.ink}>
              Đỉnh hơn 190 triệu
            </text>
            <text x={X1 + 24} y={Y(190.3) - 62} fontFamily={PAPER.hand} fontSize={30} fill={PAPER.inkSoft}>
              cuối tháng 1
            </text>
          </g>
          <g opacity={crowd}>
            <g transform={`translate(0 ${Y(150)}) scale(1.6) translate(0 ${-Y(150)})`}>
              <Person x={130} y={Y(150) + 60} c={PAPER.sticky} />
              <Person x={175} y={Y(150) + 66} c={PAPER.tealAccent} />
              <Person x={220} y={Y(150) + 60} c="#E8C35A" />
            </g>
            <text x={380} y={Y(150) + 90} fontFamily={PAPER.hand} fontSize={36} fill={PAPER.red}>
              sợ mua chậm là lỡ
            </text>
          </g>
          <text x={X2 - 120} y={Y(120) + 50} fontFamily={PAPER.hand} fontSize={32} fill={PAPER.inkSoft} opacity={fade(frame, fall + 20)}>
            tháng 12
          </text>
        </svg>
        <Stamp at={third} size={58} rotate={-8} style={{ left: 560, top: 420, background: "rgba(251,247,238,0.9)" }}>
          Mất gần ⅓
        </Stamp>
      </AbsoluteFill>
      <SafeSource>Vàng miếng SJC (triệu đồng/lượng): bán ra 152,8 ngày 31/12/2025 (24hMoney), 190,3 sáng 29/01/2026 (24h, Viettimes); tiệm mua lại 132 ngày 14/12/2026 (Doanh nghiệp Kinh tế Xanh). Nối 3 mốc, không phải đường giá từng ngày</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={fall} volume={0.45} />
    </Page>
  );
};

/** Xấp tiền giấy vẽ tay nhân lên dần. */
const Bills: React.FC<{ n: number }> = ({ n }) => (
  <svg width={340} height={200} viewBox="0 0 340 200" style={{ display: "block", overflow: "visible" }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i} opacity={Math.max(0, Math.min(1, n - i))} transform={`translate(${30 + (i % 3) * 92} ${110 - Math.floor(i / 3) * 70}) rotate(${(i % 2 ? 4 : -5)})`}>
        <rect x={0} y={0} width={130} height={68} rx={6} fill="#B9D7B0" stroke={PAPER.ink} strokeWidth={4} />
        <circle cx={65} cy={34} r={18} fill="none" stroke={PAPER.ink} strokeWidth={3} />
      </g>
    ))}
  </svg>
);

/** Ổ khóa vẽ tay. */
const Lock: React.FC = () => (
  <svg width={90} height={100} viewBox="0 0 90 100" style={{ overflow: "visible" }}>
    <path d="M22 45 L 22 28 C 22 4, 68 4, 68 28 L 68 45" fill="none" stroke={PAPER.ink} strokeWidth={8} strokeLinecap="round" />
    <rect x={10} y={42} width={70} height={52} rx={8} fill={PAPER.teal} stroke={PAPER.ink} strokeWidth={5} />
  </svg>
);

const ViSaoChuong: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const paper = cue("tiền giấy", 30);
  const weak = cue("sức mua", 80);
  const gold = cue("còn vàng", 130);
  const fam = cue("nhiều gia", 230);
  const s = useDrift(1, 1.03, 380);
  const n = interpolate(frame, [paper, paper + 40], [1, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shrink = useGrow(weak, 30);
  const g = useGrow(gold - 4, 14);
  const f = useGrow(fam - 4, 14);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Vậy sao người Việt" size={80}>
          vẫn chuộng vàng?
        </Top>
        <div style={{ position: "absolute", top: 380, left: 100, width: 380, opacity: fade(frame, paper - 6) }}>
          <Hand size={44} color={PAPER.ink} style={{ fontWeight: 700 }}>
            Tiền giấy
          </Hand>
          <Hand size={32} color={PAPER.red}>
            in thêm được
          </Hand>
          <Bills n={n} />
          <div style={{ marginTop: 14, opacity: fade(frame, weak - 4) }}>
            <Hand size={28} color={PAPER.inkSoft}>
              sức mua
            </Hand>
            <div style={{ width: 340 - 120 * shrink, height: 30, background: PAPER.red, borderRadius: 6, opacity: 0.85 }} />
            <Hand size={24} color={PAPER.inkSoft} style={{ marginTop: 6 }}>
              lạm phát 2026: 4,44%
            </Hand>
          </div>
        </div>
        <div style={{ position: "absolute", top: 380, left: 540, width: 360, opacity: Math.min(1, g * 2), transform: `translateY(${(1 - g) * 30}px)` }}>
          <Hand size={44} color={PAPER.ink} style={{ fontWeight: 700 }}>
            Vàng
          </Hand>
          <Hand size={32} color={PAPER.teal}>
            có hạn, không in thêm
          </Hand>
          <svg width={300} height={200} viewBox="0 0 300 200" style={{ display: "block", overflow: "visible" }}>
            <path d="M40 170 L 85 80 L 215 80 L 255 170 Z" fill="#E8C35A" stroke={PAPER.ink} strokeWidth={6} strokeLinejoin="round" filter="url(#ink-line)" />
            <path d="M85 80 L 105 50 L 195 50 L 215 80" fill="#F2D77E" stroke={PAPER.ink} strokeWidth={6} strokeLinejoin="round" />
          </svg>
          <div style={{ marginTop: -10, marginLeft: 105 }}>
            <Lock />
          </div>
        </div>
        <Sheet at={fam} rotate={-1.5} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 790, left: 130, width: 680, padding: "14px 24px", textAlign: "center", opacity: f }}>
          <Hand size={36} color={PAPER.ink}>
            Từng thấy tiền mất giá nhanh,
          </Hand>
          <Big size={52} color={PAPER.teal}>
            quen cất vàng giữ của
          </Big>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>Lạm phát bình quân 11 tháng 2026: 4,44% (Cục Thống kê). Hình vẽ minh họa</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={gold - 4} volume={0.3} />
    </Page>
  );
};

/** Một thẻ rủi ro: số thứ tự, tiêu đề, một dòng giải thích. */
const RiskCard: React.FC<{ at: number; n: number; title: string; sub: string; top: number }> = ({ at, n, title, sub, top }) => {
  const p = useGrow(at - 4, 12);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 100,
        width: SAFE_R - 100,
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "18px 24px",
        background: PAPER.sheet,
        borderLeft: `14px solid ${PAPER.red}`,
        borderRadius: 10,
        boxShadow: "0 16px 26px -18px rgba(40,25,5,0.6)",
        opacity: Math.min(1, p * 2),
        transform: `translateX(${(1 - p) * 60}px) rotate(${n % 2 ? -0.8 : 0.8}deg)`,
      }}
    >
      <div style={{ flex: "0 0 auto", width: 74, height: 74, borderRadius: 37, background: PAPER.red, color: "#FFFFFF", fontFamily: PAPER.serif, fontWeight: 900, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {n}
      </div>
      <div>
        <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 44, color: PAPER.ink, lineHeight: 1.05 }}>{title}</div>
        <Hand size={32} color={PAPER.inkSoft}>
          {sub}
        </Hand>
      </div>
    </div>
  );
};

const BaRuiRo: React.FC = () => {
  const cue = useCue();
  const r1 = cue("một tiệm", 60);
  const r2 = cue("hai thấy", 200);
  const r3 = cue("ba vàng", 360);
  const us = cue("lãi suất ở", 470);
  const s = useDrift(1, 1.03, 640);
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Nhưng vàng không phải" size={80}>
          chiếc đũa thần
        </Top>
        <RiskCard at={r1} n={1} title="Mua bán chênh" sub="vừa ra khỏi tiệm đã lỗ vài triệu" top={380} />
        <RiskCard at={r2} n={2} title="Đổ xô theo tin" sub="dễ mua đúng đỉnh, như đầu năm nay" top={560} />
        <RiskCard at={r3} n={3} title="Không sinh lãi" sub="1 chỉ sau 10 năm vẫn là 1 chỉ" top={740} />
        <div style={{ position: "absolute", top: 930, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          <Chip at={us} kind="info" size={32}>
            Lãi suất Mỹ tăng: nhiều người bán vàng, chuyển sang kênh có lãi
          </Chip>
        </div>
      </AbsoluteFill>
      <SafeSource>SJC 14/12/2026: tiệm mua lại 132, bán ra 136 triệu/lượng (Doanh nghiệp Kinh tế Xanh). Fed tăng lãi suất lên 4–4,25% (Vietbao 12/12/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={r1 - 4} volume={0.35} />
      <Sfx name="lat-the.wav" at={r2 - 4} volume={0.35} />
      <Sfx name="lat-the.wav" at={r3 - 4} volume={0.35} />
    </Page>
  );
};

/** Ngôi nhà vẽ tay cho Tập 4. */
const House: React.FC = () => (
  <svg width={240} height={210} viewBox="0 0 240 210" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
    <g filter="url(#ink-line)" stroke={PAPER.ink} strokeWidth={6} strokeLinejoin="round">
      <path d="M20 100 L 120 20 L 220 100" fill="none" />
      <rect x={45} y={95} width={150} height={105} fill={PAPER.sheet} />
      <rect x={100} y={135} width={42} height={65} fill={PAPER.tealAccent} />
      <rect x={60} y={115} width={30} height={30} fill={PAPER.sticky} />
      <rect x={155} y={115} width={30} height={30} fill={PAPER.sticky} />
    </g>
  </svg>
);

const Tap4: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const meet = cue("tập sau", 120);
  const follow = cue("follow", 230);
  const s = useDrift(1, 1.04, 300);
  const swap = fade(frame, meet - 6, 14);
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Vì vậy, vàng hợp với" size={80}>
          Giữ của lâu dài
        </Top>
        <Hand size={44} color={PAPER.inkSoft} style={{ position: "absolute", top: 370, left: 100, opacity: fade(frame, cue("hơn là", 75) - 4), textDecoration: "line-through", textDecorationColor: PAPER.red, textDecorationThickness: 5 }}>
          hơn là lướt sóng theo tin nóng
        </Hand>
        <div style={{ position: "absolute", top: 470, left: 100, width: SAFE_R - 100, height: 260 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: 1 - swap, transform: `translateX(${-swap * 300}px)` }}>
            <svg width={220} height={150} viewBox="0 0 220 150" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
              <path d="M30 130 L 65 55 L 165 55 L 195 130 Z" fill="#E8C35A" stroke={PAPER.ink} strokeWidth={6} strokeLinejoin="round" filter="url(#ink-line)" />
            </svg>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: swap, transform: `translateX(${(1 - swap) * 300}px)` }}>
            <House />
          </div>
        </div>
        <div style={{ position: "absolute", top: 760, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          <Hand size={48} color={PAPER.ink} at={meet}>
            Hẹn bạn ở <b style={{ color: PAPER.teal }}>Tập 4: Nhà đất</b>
          </Hand>
          <div style={{ marginTop: 18 }}>
            <FollowButton at={follow} />
          </div>
        </div>
      </AbsoluteFill>
      <SafeSource>Không phải khuyến nghị đầu tư</SafeSource>
      <SafeCaption />
      <Sfx name="vuot-giay.wav" at={meet - 6} volume={0.45} />
      <Sfx name="ting.wav" at={follow + 6} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "duonggia", "visao", "ruiro", "tap4"];
const SCENES: Record<string, React.FC> = { hook: Hook, duonggia: DuongGia, visao: ViSaoChuong, ruiro: BaRuiRo, tap4: Tap4 };

const base = makeSeries(DIR, ORDER, SCENES, { hook: 10, duonggia: 16, visao: 16, ruiro: 16, tap4: 45 });

/** Video kèm nhạc nền tự soạn (`scripts/mxh/s1-01-lam-phat/nhac_nen.py`), nằm dưới giọng đọc. */
const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
  </AbsoluteFill>
);

export const S1Tap3 = { ...base, Video };
