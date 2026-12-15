import React from "react";
import { AbsoluteFill, Html5Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, PaperPage, Sheet, Stamp, useImpact, useProgress } from "../../paper/kit";
import { Sfx, Splatter, WordCaption, useCue } from "../../paper/scene";
import { Big, Chip, makeSeries, vn } from "./dola/kit";
import { Bowl, FollowButton, SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";
import type { SeriesVideoProps } from "./dola/kit";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 1: Lạm phát và sức mua (5 trang, khoảng 75 giây, TikTok). Kế hoạch seri ở
 * `docs/tiktok-series.md`; lời đọc, kịch bản (bản 5), nguồn ở `scripts/mxh/s1-01-lam-phat/`. Khung 0 là hình vẽ tay và
 * tiêu đề trên dải xanh ngọc (TikTok lấy làm ảnh xem trước). Nội dung, phụ đề, dòng nguồn trong vùng an toàn như
 * `PnjNgan.tsx`; biểu đồ chạy không tiếng, chỉ "ting" lúc giá phở nhảy và đồng xu rơi ở két; trang cuối chuyển sang Tập 2 và mời theo dõi kênh.
 *
 * `MXH-S1Tap1`: video. `MXH-S1Tap1-Mau`: từng trang không có giọng.
 */

const Page = makePage(1);

/* ------------------------------------------------------------------------------------------------------------------ */

/** Tờ 50.000 đồng vẽ tay (không chép mẫu tiền thật): khung, chữ số, hoa văn tròn. */
const Note50: React.FC<{ scale: number }> = ({ scale }) => (
  <g transform={`translate(250 250) scale(${scale}) rotate(-6) translate(-220 -105)`}>
    <rect x={0} y={0} width={440} height={210} rx={12} fill="#E9B7C9" stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
    <rect x={14} y={14} width={412} height={182} rx={8} fill="none" stroke={PAPER.ink} strokeWidth={2} strokeDasharray="5 7" />
    <circle cx={330} cy={105} r={62} fill="none" stroke={PAPER.ink} strokeWidth={3} filter="url(#ink-line)" />
    <circle cx={330} cy={105} r={40} fill="none" stroke={PAPER.ink} strokeWidth={2} strokeDasharray="3 5" />
    <text x={36} y={92} fontFamily={PAPER.serif} fontWeight={900} fontSize={70} fill={PAPER.ink}>
      50.000
    </text>
    <text x={40} y={150} fontFamily={PAPER.hand} fontSize={40} fill={PAPER.ink}>
      đồng
    </text>
  </g>
);

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const end = cue("cuối năm", 214);
  const up = cue("lên 50", 255);
  const short = cue("có khi", 332);
  const shrink = useGrow(end, Math.max(30, short - end));
  const shake = useImpact(short, 10);
  const bob = Math.sin(frame / 14) * 4;
  const s = useDrift(1, 1.03, 300);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 30%" }}>
          <svg width={860} height={820} viewBox="0 0 860 820" style={{ position: "absolute", top: 160, left: 70, overflow: "visible" }}>
            <Note50 scale={1.2 - 0.36 * shrink} />
            <text x={40} y={440} fontFamily={PAPER.hand} fontSize={38} fill={PAPER.inkSoft} opacity={shrink}>
              cuối năm, mua được ít hơn
            </text>
            <Bowl x={590} y={320} bob={bob} />
            <g transform="translate(230 500) rotate(-3)">
              <rect x={0} y={0} width={420} height={210} rx={12} fill={PAPER.sticky} stroke={PAPER.ink} strokeWidth={3} filter="url(#ink-line)" />
              <text x={22} y={56} fontFamily={PAPER.hand} fontSize={40} fill={PAPER.inkSoft}>
                Đầu năm: 40–45 nghìn
              </text>
              <line x1={14} y1={38} x2={14 + 380 * fade(frame, end, 10)} y2={40} stroke={PAPER.red} strokeWidth={5} strokeLinecap="round" />
              <text x={22} y={114} fontFamily={PAPER.hand} fontSize={38} fill={PAPER.red} opacity={fade(frame, up - 4)}>
                Cuối năm:
              </text>
              <text x={22} y={184} fontFamily={PAPER.serif} fontWeight={900} fontSize={66} fill={PAPER.red} opacity={fade(frame, up - 4)} style={{ fontVariantNumeric: "tabular-nums" }}>
                50–60 nghìn
              </text>
            </g>
          </svg>
        </AbsoluteFill>
        <Stamp at={short} size={60} rotate={-8} style={{ left: 600, top: 560, background: "rgba(251,247,238,0.9)" }}>
          Không đủ?
        </Stamp>
        <TitleBand top={990} size={64}>
          50 nghìn đầu năm
          <br />
          vs cuối năm 2026
        </TitleBand>
      </AbsoluteFill>
      <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1365, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.2 }}>
        Hình vẽ minh họa · Giá phở: 24h 17/03/2026, CafeBiz 09/11/2026 (khảo sát một số quán)
      </Hand>
      <AbsoluteFill style={{ transform: "translateY(-260px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="ting.wav" at={up} volume={0.55} />
      <Sfx name="cop.wav" at={short} volume={0.5} />
    </Page>
  );
};

/** Một dòng trên hóa đơn: tên món bên trái, mức tăng bên phải. */
const BillRow: React.FC<{ at: number; name: string; value: string }> = ({ at, name, value }) => {
  const frame = useCurrentFrame();
  const p = fade(frame, at - 4, 8);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `2px dashed ${PAPER.inkSoft}`, padding: "12px 0", opacity: p, transform: `translateY(${(1 - p) * 12}px)` }}>
      <Hand size={36} color={PAPER.ink}>
        {name}
      </Hand>
      <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 44, whiteSpace: "nowrap", color: PAPER.red, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
};

const DoiSong: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const sang = cue("ăn sáng", 29);
  const com = cue("suất cơm", 89);
  const ngoai = cue("giá ăn", 295);
  const lp = cue("lạm phát", 379);
  const s = useDrift(1, 1.03, 480);
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Không phải cảm giác của riêng bạn">Hóa đơn năm nay</Top>
        <Sheet at={sang - 8} rotate={-1} color={PAPER.sheet} style={{ position: "absolute", top: 360, left: 100, width: 780, padding: "16px 30px 20px" }}>
          <BillRow at={sang} name="Ăn sáng (phở, bún)" value="+5–10 nghìn" />
          <BillRow at={com} name="Cơm trưa văn phòng" value="50 → 55 nghìn" />
        </Sheet>
        <div style={{ position: "absolute", top: 640, left: 110, width: 680, opacity: fade(frame, ngoai - 4), transform: `scale(${0.92 + 0.08 * fade(frame, ngoai - 4)})` }}>
          <Hand size={36} color={PAPER.inkSoft}>
            Giá ăn uống ngoài gia đình, 11 tháng 2026
          </Hand>
          <Big size={130} color={PAPER.red}>
            +7,06%
          </Big>
        </div>
        <Stamp at={lp} size={50} rotate={-5} style={{ left: 130, top: 860, background: "rgba(251,247,238,0.9)" }}>
          Lạm phát 4,44%
          <br />
          cao nhất 13 năm
        </Stamp>
      </AbsoluteFill>
      <SafeSource>24h 17/03/2026, Afamily 11/04/2026 (khảo sát một số quán) · Cục Thống kê qua Mekong ASEAN 03/12/2026</SafeSource>
      <SafeCaption />
      <Sfx name="ting.wav" at={sang} volume={0.5} />
      <Sfx name="ting.wav" at={com} volume={0.5} />
      <Sfx name="cop.wav" at={lp} volume={0.5} />
    </Page>
  );
};

const ViSao: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const xang = cue("tháng 3", 103);
  const nl = cue("nguyên liệu", 181);
  const nc = cue("nhân công", 195);
  const mb = cue("mặt bằng", 210);
  const le = cue("không tăng", 263);
  const five = cue("luôn 5", 311);
  const down = cue("xăng có", 379);
  const flat = cue("nhưng giá", 414);
  const s = useDrift(1, 1.03, 480);
  const costs = [
    { at: xang, t: "Xăng > 30 nghìn/lít (tháng 3)" },
    { at: nl, t: "Nguyên liệu" },
    { at: nc, t: "Nhân công" },
    { at: mb, t: "Mặt bằng" },
  ];
  // Biểu đồ nhỏ: xăng lên rồi xuống, giá phở bậc thang rồi đứng yên.
  const gx = useGrow(down - 6, 30);
  const gp = useGrow(flat - 6, 24);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Vì sao giá phở tăng?">Tăng là tăng luôn</Top>
        <div style={{ position: "absolute", top: 360, left: 100, display: "flex", flexDirection: "column", gap: 14 }}>
          {costs.map((c) => (
            <Chip key={c.t} at={c.at} kind="con" size={34}>
              {c.t}
            </Chip>
          ))}
        </div>
        <svg width={1080} height={700} style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
          <InkPath d="M600 470 C 640 470, 650 470, 690 470" progress={useProgress(mb + 6, 10)} color={PAPER.ink} width={7} />
          <path d="M676 452 L 698 470 L 676 488" fill="none" stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={useProgress(mb + 14, 4)} />
        </svg>
        <Sheet at={le - 4} rotate={2} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 380, left: 710, width: 200, padding: "14px 12px", textAlign: "center" }}>
          <Hand size={30} color={PAPER.ink}>
            Bát phở
          </Hand>
          <div style={{ position: "relative", display: "inline-block" }}>
            <Big size={50} color={PAPER.inkSoft}>
              +2k
            </Big>
            <svg width={120} height={60} style={{ position: "absolute", left: -10, top: 0, overflow: "visible" }}>
              <InkPath d="M0 32 L 110 22" progress={useGrow(five - 6, 8)} color={PAPER.red} width={6} />
            </svg>
          </div>
          <Big size={64} color={PAPER.red} style={{ opacity: fade(frame, five) }}>
            +5k
          </Big>
        </Sheet>
        <svg width={800} height={300} style={{ position: "absolute", top: 690, left: 100, overflow: "visible", opacity: fade(frame, down - 8) }}>
          <line x1={0} y1={260} x2={760} y2={260} stroke={PAPER.inkSoft} strokeWidth={3} />
          <InkPath d="M10 230 L 180 200 L 330 60 L 470 130 L 610 220 L 740 230" progress={gx} color={PAPER.blue} width={8} />
          <InkPath d="M10 180 L 300 180 L 300 90 L 740 90" progress={gp} color={PAPER.red} width={9} />
          <text x={620} y={70} fontFamily={PAPER.hand} fontSize={34} fill={PAPER.red} opacity={gp}>
            giá phở
          </text>
          <text x={620} y={205} fontFamily={PAPER.hand} fontSize={34} fill={PAPER.blue} opacity={gx}>
            giá xăng
          </text>
        </svg>
      </AbsoluteFill>
      <SafeSource>CafeBiz 09/11/2026: quán tăng 5.000 đồng từ tháng 3/2026; xăng có lúc giảm, giá phở không giảm · Biểu đồ minh họa</SafeSource>
      <SafeCaption />
      <Sfx name="ting.wav" at={five} volume={0.5} />
    </Page>
  );
};

/** Két sắt vẽ tay có xấp 10 triệu. */
const Safe: React.FC = () => (
  <svg width={340} height={340} viewBox="0 0 340 340" style={{ position: "absolute", top: 370, left: 100, overflow: "visible" }}>
    <rect x={10} y={10} width={320} height={300} rx={18} fill="#9AA5A3" stroke={PAPER.ink} strokeWidth={6} filter="url(#ink-line)" />
    <rect x={34} y={34} width={272} height={252} rx={10} fill="#C9D0CE" stroke={PAPER.ink} strokeWidth={4} />
    <rect x={60} y={150} width={200} height={100} rx={6} fill={PAPER.tealAccent} fillOpacity={0.45} stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
    <text x={160} y={212} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={44} fill={PAPER.ink}>
      10 triệu
    </text>
    <circle cx={240} cy={90} r={34} fill="none" stroke={PAPER.ink} strokeWidth={5} />
    <path d="M240 64 L 240 116 M214 90 L 266 90" stroke={PAPER.ink} strokeWidth={4} />
    <rect x={40} y={310} width={40} height={20} fill={PAPER.ink} />
    <rect x={260} y={310} width={40} height={20} fill={PAPER.ink} />
  </svg>
);

const TienDungYen: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const ten = cue("10 triệu", 73);
  const still = cue("con số", 127);
  const only = cue("chỉ còn", 177);
  const end = cue("570", 237);
  const luong = cue("lương", 290);
  const g = useGrow(only, Math.max(24, end - only + 10));
  const s = useDrift(1, 1.03, 420);
  const full = 700;
  const kept = full * 0.9575;
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Thử nhìn vào tiền của chính bạn">10 triệu trong két</Top>
        <div style={{ opacity: fade(frame, ten - 6) }}>
          <Safe />
        </div>
        <div style={{ position: "absolute", top: 400, left: 490, width: 410 }}>
          <Hand size={34} color={PAPER.inkSoft} at={still}>
            Con số trên tiền:
          </Hand>
          <Big size={76} style={{ opacity: fade(frame, still) }}>
            10 triệu
          </Big>
          <div style={{ marginTop: 18 }}>
            <Chip at={only - 6} kind="con" size={34}>
              Lạm phát 4,44%
            </Chip>
          </div>
        </div>
        <div style={{ position: "absolute", top: 760, left: 100, width: SAFE_R - 100, opacity: fade(frame, only - 6) }}>
          <Hand size={34} color={PAPER.ink}>
            Sau một năm, mua được lượng hàng của:
          </Hand>
          <div style={{ position: "relative", height: 96, marginTop: 10 }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: full, height: 88, border: `4px dashed ${PAPER.red}`, borderRadius: 8 }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: full - (full - kept) * g, height: 88, background: PAPER.teal, borderRadius: 8, display: "flex", alignItems: "center", paddingLeft: 24, fontFamily: PAPER.serif, fontWeight: 900, fontSize: 48, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
              ~{vn(10 - 0.43 * g, 2)} triệu
            </div>
          </div>
          <Hand size={34} color={PAPER.red} style={{ opacity: fade(frame, luong - 4), marginTop: 8 }}>
            Lương chưa kịp tăng, chi phí đã chạy trước
          </Hand>
        </div>
      </AbsoluteFill>
      <SafeSource>Sức mua tự tính: 10 ÷ 1,0444 ≈ 9,57 triệu (lạm phát bình quân 11 tháng 2026, Cục Thống kê)</SafeSource>
      <SafeCaption />
      <Sfx name="dong-xu.wav" dir="mxh/s1-01-lam-phat" at={ten} volume={0.6} />
    </Page>
  );
};

/** Mầm cây nhỏ mọc lên trên mỗi tập sau của seri. */
const Sprout: React.FC<{ g: number; hi: boolean }> = ({ g, hi }) => (
  <svg width={80} height={80} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
    <g transform={`translate(40 78) scale(${g}) translate(-40 -78)`}>
      <path d="M40 78 L 40 36" stroke={PAPER.green} strokeWidth={6} strokeLinecap="round" />
      <path d="M40 46 C 20 46, 10 30, 12 18 C 28 18, 40 30, 40 46 Z" fill={hi ? PAPER.green : "#8DBF8A"} stroke={PAPER.ink} strokeWidth={3} />
      <path d="M40 38 C 60 38, 70 22, 68 10 C 52 10, 40 22, 40 38 Z" fill={hi ? PAPER.green : "#8DBF8A"} stroke={PAPER.ink} strokeWidth={3} />
    </g>
  </svg>
);

const NEXT = [
  { ep: 2, t: "Tiết kiệm" },
  { ep: 3, t: "Vàng" },
  { ep: 4, t: "Nhà đất" },
  { ep: 5, t: "Trái phiếu" },
  { ep: 6, t: "Cổ phiếu" },
];

const NextEp: React.FC<{ ep: number; t: string; at: number; hi: boolean; left: number }> = ({ ep, t, at, hi, left }) => {
  const g = useGrow(at, 14);
  return (
    <div style={{ position: "absolute", top: 360, left, width: 150, textAlign: "center", opacity: Math.min(1, g * 3) }}>
      <Sprout g={g} hi={hi} />
      <div style={{ marginTop: 4, border: `3px solid ${hi ? PAPER.teal : PAPER.inkSoft}`, background: hi ? PAPER.teal : PAPER.sheet, color: hi ? "#FFFFFF" : PAPER.ink, borderRadius: 10, padding: "6px 4px" }}>
        <div style={{ fontFamily: PAPER.hand, fontSize: 26 }}>Tập {ep}</div>
        <div style={{ fontFamily: PAPER.body, fontWeight: 700, fontSize: 24 }}>{t}</div>
      </div>
    </div>
  );
};

const Tap2: React.FC = () => {
  const cue = useCue();
  const save = cue("gửi tiết", 160);
  const rate = cue("lãi khoảng", 195);
  const q = cue("liệu", 260);
  const meet = cue("hẹn bạn", 327);
  const follow = cue("follow", 359);
  const s = useDrift(1, 1.04, 420);
  const frame = useCurrentFrame();
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Tiền phải tăng nhanh hơn lạm phát" size={80}>
          Để tiền ở đâu?
        </Top>
        {NEXT.map((n, i) => (
          <NextEp key={n.ep} {...n} at={20 + i * 10} hi={n.ep === 2 && frame >= save} left={100 + i * 160} />
        ))}
        <Sheet at={rate - 4} rotate={-1.5} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 540, left: 130, width: 640, padding: "18px 26px", textAlign: "center" }}>
          <Hand size={34} color={PAPER.ink}>
            Gửi tiết kiệm, lãi khoảng
          </Hand>
          <Big size={96} color={PAPER.teal}>
            5–7%/năm
          </Big>
          <Hand size={26} color={PAPER.inkSoft}>
            kỳ hạn 12 tháng, tháng 12/2026
          </Hand>
          <Hand size={42} color={PAPER.ink} at={q}>
            đủ thắng <Marker progress={useProgress(q + 20, 12)}>lạm phát</Marker> chưa?
          </Hand>
        </Sheet>
        <div style={{ position: "absolute", top: 830, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          <Hand size={48} color={PAPER.ink} at={meet}>
            Hẹn bạn ở <b style={{ color: PAPER.teal }}>Tập 2</b>
          </Hand>
          <div style={{ marginTop: 18 }}>
            <FollowButton at={follow} />
          </div>
        </div>
      </AbsoluteFill>
      <SafeSource>Lãi 12 tháng tại quầy 14/12/2026: 5,4–6,9% (Doanh nhân Công lý) · Không phải khuyến nghị</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={rate - 4} volume={0.4} />
      <Sfx name="da-quang.wav" at={q + 20} volume={0.35} />
      <Sfx name="ting.wav" at={follow + 6} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "doisong", "visao", "tien", "tap2"];
const SCENES: Record<string, React.FC> = { hook: Hook, doisong: DoiSong, visao: ViSao, tien: TienDungYen, tap2: Tap2 };

const base = makeSeries("mxh/s1-01-lam-phat", ORDER, SCENES, { hook: 14, doisong: 18, visao: 18, tien: 18, tap2: 45 });

/** Video kèm nhạc nền tự soạn (`scripts/mxh/s1-01-lam-phat/nhac_nen.py`, đỉnh -18 dBFS, nằm dưới giọng đọc). */
const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile("mxh/s1-01-lam-phat/nhac-nen.wav")} volume={0.6} />
  </AbsoluteFill>
);

export const S1Tap1 = { ...base, Video };
