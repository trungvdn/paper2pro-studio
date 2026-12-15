import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, Marker, Sheet, Stamp, useImpact, useProgress } from "../../paper/kit";
import { Sfx, Splatter, WordCaption, useCue } from "../../paper/scene";
import { Big, Chip, Milestones, Page, Photo, makeSeries } from "./dola/kit";
import type { Pt } from "./dola/kit";
import { GH, GW, PriceAxes, RingBox, gx, gy } from "./Pnj";

/**
 * Bản thử TikTok của video PNJ, phần 1 (khoảng 60 giây, 6 trang). Khác bản dài `Pnj.tsx`: khung 0 đã đủ −87% và đường
 * giá (TikTok lấy khung đầu làm ảnh xem trước, người xem quyết định trong 1–2 giây); đọc nhanh hơn (1,18); nội dung,
 * phụ đề, dòng nguồn nằm trong vùng an toàn: không dùng khoảng 25% dưới (mô tả, tên kênh) và 15% mép phải (nút thích,
 * bình luận); kết bằng câu treo sang phần 2. Lời đọc `scripts/mxh/pnj-ngan/`, số và nguồn `scripts/mxh/pnj/nghien-cuu.md`.
 *
 * `MXH-PnjNgan`: video. `MXH-PnjNgan-Mau`: từng trang không có giọng.
 */

const anh = (name: string) => staticFile(`mxh/pnj/anh/${name}.jpg`);
/** Mép phải của vùng an toàn (px). */
const SAFE_R = 900;

/** Phụ đề kéo lên khỏi vùng mô tả của TikTok. */
const SafeCaption: React.FC = () => (
  <AbsoluteFill style={{ transform: "translateY(-420px)" }}>
    <WordCaption />
  </AbsoluteFill>
);

/** Dòng nguồn ngay dưới phụ đề, vẫn trong vùng an toàn. */
const SafeSource: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1300, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.25 }}>
    {children}
  </Hand>
);

/** Tiêu đề trang gọn, hiện sẵn ngay khung 0 (không bay vào). */
const Top: React.FC<{ kicker: string; color?: string; children: React.ReactNode; size?: number }> = ({ kicker, color = PAPER.red, children, size = 88 }) => (
  <div style={{ position: "absolute", top: 140, left: 100, width: SAFE_R - 100 }}>
    <Hand size={40} color={color}>
      {kicker}
    </Hand>
    <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: size, lineHeight: 1.02, color: PAPER.ink, letterSpacing: "-0.03em", marginTop: 6 }}>{children}</div>
  </div>
);

/** Phóng nhẹ cả trang theo thời gian để hình không đứng yên. */
const useDrift = (from = 1, to = 1.04, frames = 240) => interpolate(useCurrentFrame(), [0, frames], [from, to], { extrapolateRight: "clamp" });

/* ------------------------------------------------------------------------------------------------------------------ */

const Hook: React.FC = () => {
  const cue = useCue();
  const promise = cue("lời hứa", 50);
  const s = useDrift(1, 1.05, 150);
  const pts: Pt[] = [
    { x: gx(30), y: gy(84628), label: "84.628", at: -30, below: true },
    { x: gx(194), y: gy(43850), at: -26, color: PAPER.red },
    { x: gx(273), y: gy(26600), at: -22, color: PAPER.red },
    { x: gx(303), y: gy(15650), at: -18, color: PAPER.red },
    { x: gx(342), y: gy(11100), label: "11.100", at: -14, color: PAPER.red, below: true },
  ];
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "40% 35%" }}>
        <Top kicker="Cổ phiếu PNJ · 2026" size={96}>
          10 tháng mất
        </Top>
        <Stamp at={-10} size={210} rotate={-7} style={{ left: 110, top: 300 }}>
          −87%
        </Stamp>
        <div style={{ position: "absolute", top: 640, left: 40, transform: "scale(0.88)", transformOrigin: "0 0" }}>
          <svg width={GW} height={GH} viewBox={`0 0 ${GW} ${GH}`} style={{ overflow: "visible" }}>
            <PriceAxes at={-20} />
            <Milestones pts={pts} />
          </svg>
        </div>
        <Hand size={64} color={PAPER.ink} at={promise - 6} style={{ position: "absolute", top: 960, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          Thủ phạm: <Marker progress={useProgress(promise, 12)}>một lời hứa</Marker>
        </Hand>
      </AbsoluteFill>
      <SafeSource>Giá đã điều chỉnh: đỉnh 84.628 (CafeBiz 30/09/2026), 11.100 ngày 8/12 (FiLi 08/12/2026); −87% tự tính</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={0} volume={0.6} />
      <Sfx name="da-quang.wav" at={promise} volume={0.4} />
    </Page>
  );
};

const NhanVaCoPhieu: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const ring = cue("nhẫn kim", 20);
  const stock = cue("ai mua cổ", 90);
  const q = cue("vậy lời", 160);
  const shake = useImpact(stock + 20, 10);
  const s = useDrift(1, 1.03, 220);
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Đầu năm 2026, cùng một thương hiệu">Hai món đồ PNJ</Top>
        <Photo src={anh("nhan")} at={ring - 6} width={390} height={300} rotate={-2} focus="50% 50%" caption="Nhẫn kim cương" style={{ top: 420, left: 90 }} />
        <Hand size={46} color={PAPER.green} at={ring + 20} style={{ position: "absolute", top: 820, left: 90, width: 390, textAlign: "center" }}>
          vẫn sáng lấp lánh
        </Hand>
        <div style={{ position: "absolute", top: 440, left: 520, width: 370, opacity: frame >= stock - 6 ? 1 : 0 }}>
          <Sheet at={stock - 4} rotate={1.8} style={{ padding: "26px 26px", textAlign: "center" }}>
            <Hand size={36} color={PAPER.inkSoft}>
              Cổ phiếu
            </Hand>
            <Big size={110} color={PAPER.red}>
              −9/10
            </Big>
            <Hand size={30} color={PAPER.inkSoft}>
              giá trị
            </Hand>
          </Sheet>
        </div>
        <Splatter at={stock + 20} color={PAPER.red} cx={820} cy={700} />
        <Hand size={58} color={PAPER.ink} at={q} style={{ position: "absolute", top: 900, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          Lời hứa nào <Marker progress={useProgress(q + 16, 12)}>nguy hiểm</Marker> đến thế?
        </Hand>
      </AbsoluteFill>
      <SafeSource>Ảnh: Jeffrey Beall (CC BY-SA 2.0)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={ring - 6} volume={0.4} />
      <Sfx name="cop.wav" at={stock + 17} volume={0.5} />
      <Sfx name="da-quang.wav" at={q + 16} volume={0.35} />
    </Page>
  );
};

const LoiHua: React.FC = () => {
  const cue = useCue();
  const pct = cue("75", 70);
  const umb = cue("chiếc ô", 150);
  const rain = cue("trời mưa", 230);
  const s = useDrift(1, 1.03, 300);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Lời hứa của PNJ">Thu đổi kim cương</Top>
        <div style={{ position: "absolute", top: 400, left: 100, width: SAFE_R - 100 }}>
          <Sheet at={0} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "20px 28px", textAlign: "center" }}>
            <Hand size={38} color={PAPER.ink}>
              mang lại bất cứ lúc nào, được trả
            </Hand>
            <Big size={120} color={PAPER.blue}>
              <Marker progress={useProgress(pct, 12)}>75–95%</Marker>
            </Big>
            <Hand size={36} color={PAPER.inkSoft}>
              giá hóa đơn
            </Hand>
          </Sheet>
        </div>
        <Photo src={anh("mua")} at={umb - 6} width={360} height={260} rotate={-2.5} focus="50% 45%" caption="Ô chỉ cần khi mưa" style={{ top: 680, left: 100 }} />
        <Hand size={50} color={PAPER.ink} at={rain - 4} style={{ position: "absolute", top: 740, left: 500, width: SAFE_R - 500, lineHeight: 1.2 }}>
          Nếu trời mưa trên đầu <span style={{ color: PAPER.red }}>tất cả</span> cùng lúc?
        </Hand>
      </AbsoluteFill>
      <SafeSource>Dân Trí 08/12/2026 · Ảnh: M Huy Photography (CC BY 2.0)</SafeSource>
      <SafeCaption />
      <Sfx name="da-quang.wav" at={pct} volume={0.4} />
      <Sfx name="lat-the.wav" at={umb - 6} volume={0.4} />
      <Sfx name="vuot-giay.wav" at={rain - 4} volume={0.4} />
    </Page>
  );
};

const PLab: React.FC = () => {
  const cue = useCue();
  const smug = cue("vụ buôn", 40);
  const lab = cue("cựu giám", 110);
  const police = cue("công an", 190);
  const trust = cue("nhưng niềm", 260);
  const s = useDrift(1, 1.03, 320);
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Đầu tháng 7/2026">Trời đổ mưa</Top>
        <Photo src={anh("kim-cuong")} at={0} width={330} height={300} rotate={-2.5} focus="50% 50%" caption="Kim cương (minh họa)" style={{ top: 400, left: 100 }} />
        <div style={{ position: "absolute", top: 410, left: 470, width: SAFE_R - 470 }}>
          <Big size={92} color={PAPER.red}>
            ~28.000
          </Big>
          <Hand size={36} color={PAPER.ink} at={smug}>
            viên kim cương lậu
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 790, left: 100, width: SAFE_R - 100, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
          <Chip at={lab} kind="info" size={36}>
            Liên quan cựu giám đốc P-Lab
          </Chip>
          <Chip at={police} kind="pro" size={36}>
            Công an: PNJ không liên quan buôn lậu
          </Chip>
          <Chip at={trust} kind="con" size={40}>
            Nhưng niềm tin đã sứt mẻ
          </Chip>
        </div>
      </AbsoluteFill>
      <SafeSource>VnEconomy 14/07/2026 · CafeF 29/09/2026 · Ảnh: Stephen Durham (CC BY 2.0)</SafeSource>
      <SafeCaption />
      <Sfx name="buoc-1.wav" at={lab} volume={0.35} />
      <Sfx name="buoc-2.wav" at={police} volume={0.35} />
      <Sfx name="buoc-3.wav" at={trust} volume={0.4} />
    </Page>
  );
};

const QuayLai: React.FC = () => {
  const cue = useCue();
  const run = cue("khách ồ", 0);
  const big = cue("gần 6", 70);
  const year = cue("gần bằng", 110);
  const s = useDrift(1, 1.04, 200);
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Khách ồ ạt quay lại">Mang kim cương trả</Top>
        <div style={{ position: "absolute", top: 400, left: 100, width: SAFE_R - 100, height: 180 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <RingBox key={i} at={run + i * 4} x={i * 130} />
          ))}
        </div>
        <div style={{ position: "absolute", top: 640, left: 100, width: SAFE_R - 100 }}>
          <Sheet at={big - 4} rotate={-1.2} style={{ padding: "22px 30px", textAlign: "center" }}>
            <Hand size={36} color={PAPER.inkSoft}>
              Giá trị mua lại, riêng tháng 7
            </Hand>
            <Big size={120} color={PAPER.red}>
              ~6.000 tỷ
            </Big>
            <Hand size={40} color={PAPER.ink} at={year}>
              ≈ gần bằng cả năm 2025
            </Hand>
          </Sheet>
        </div>
      </AbsoluteFill>
      <SafeSource>CafeBiz 23/11/2026</SafeSource>
      <SafeCaption />
      {Array.from({ length: 6 }, (_, i) => (
        <Sfx key={i} name={`go-${(i % 4) + 1}.wav`} dir="mxh/lam-phat" at={run + i * 4} volume={0.22} />
      ))}
      <Sfx name="lat-the.wav" at={big - 4} volume={0.45} />
    </Page>
  );
};

const PhanHai: React.FC = () => {
  const cue = useCue();
  const p2 = cue("phần hai", 60);
  const s = useDrift(1, 1.05, 150);
  return (
    <Page n={6}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Hand size={56} color={PAPER.ink} at={0} style={{ position: "absolute", top: 260, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.2 }}>
          Con số đáng sợ nhất
          <br />
          <span style={{ color: PAPER.red }}>chưa phải ở đây…</span>
        </Hand>
        <div style={{ position: "absolute", top: 520, left: 130, width: SAFE_R - 160 }}>
          <Sheet at={p2 - 4} rotate={-1.5} color={PAPER.sticky} tape={false} style={{ padding: "28px 30px", textAlign: "center" }}>
            <Big size={110}>Phần 2</Big>
            <Hand size={50} color={PAPER.ink}>
              PNJ còn bao nhiêu <Marker progress={useProgress(p2 + 20, 12)}>tiền mặt</Marker>?
            </Hand>
          </Sheet>
        </div>
        <Hand size={40} color={PAPER.inkSoft} at={p2 + 30} style={{ position: "absolute", top: 960, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
          Theo dõi để xem tiếp ↓
        </Hand>
      </AbsoluteFill>
      <SafeSource>Quan điểm cá nhân, không phải khuyến nghị đầu tư · Giọng đọc AI</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={p2 - 4} volume={0.45} />
      <Sfx name="ting.wav" at={p2 + 30} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "nhan", "loihua", "plab", "quaylai", "phanhai"];
const SCENES: Record<string, React.FC> = { hook: Hook, nhan: NhanVaCoPhieu, loihua: LoiHua, plab: PLab, quaylai: QuayLai, phanhai: PhanHai };

export const PnjNgan = makeSeries("mxh/pnj-ngan", ORDER, SCENES, { hook: 8, nhan: 10, loihua: 10, plab: 10, quaylai: 10, phanhai: 45 });
