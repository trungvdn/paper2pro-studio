import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, PaperPage, Sheet, Stamp, useImpact, usePop, useProgress } from "../../paper/kit";
import { Kicker, SceneTimingProvider, Sfx, Splatter, Title, WordCaption, useCue } from "../../paper/scene";
import type { WordTiming } from "../../lib/captions";
import { Photo } from "./dola/kit";

/**
 * Video mạng xã hội "Kinh tế Việt Nam: từ thiếu gạo đến mục tiêu 10%" (9:16, Sổ tay giấy, giọng Gemini Aoede, không nhạc
 * nền, 17 trang): hook -> kế hoạch hóa tập trung -> hậu quả -> Đổi Mới -> bốn thập kỷ tăng trưởng -> mục tiêu 10% của Quốc
 * hội -> chạy đua với thời gian -> động lực mới -> kết quả 2026 -> thương mại -> FDI -> nhập khẩu -> chuỗi cung ứng -> giá
 * trị giữ lại -> rủi ro bên ngoài -> rủi ro trong nước -> kết, câu hỏi mở.
 * Mọi con số và nguồn ở `scripts/mxh/kinh-te-viet-nam/nghien-cuu.md`; lời đọc `scripts/mxh/kinh-te-viet-nam/sceneN.txt`;
 * giọng và thời gian từng từ ở `public/mxh/kinh-te-viet-nam/`. Hiệu ứng âm thanh dùng chung `public/mxh/nguoi-moi/sfx/`.
 *
 * `MXH-KinhTeVietNam`: video đầy đủ. `MXH-KinhTeVietNam-Mau`: từng cảnh không có giọng (mốc hình dự phòng).
 */

export type KinhTeScene =
  | "hook"
  | "baocap"
  | "hauqua"
  | "doimoi"
  | "bonthapky"
  | "muctieu"
  | "chaydua"
  | "dongluc"
  | "ketqua"
  | "thuongmai"
  | "fdi"
  | "nhapkhau"
  | "chuoi"
  | "giulai"
  | "ruiro1"
  | "ruiro2"
  | "ket";
export type KinhTePreviewProps = { scene: KinhTeScene };

const ORDER: KinhTeScene[] = ["hook", "baocap", "hauqua", "doimoi", "bonthapky", "muctieu", "chaydua", "dongluc", "ketqua", "thuongmai", "fdi", "nhapkhau", "chuoi", "giulai", "ruiro1", "ruiro2", "ket"];
const TOTAL = ORDER.length;
const LOGO = "brand/logo-paper2pro-mark.png";
const DIR = "mxh/kinh-te-viet-nam";
const NUM: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };

/** Cờ quốc gia (ảnh Commons, public domain) ở `public/mxh/kinh-te-viet-nam/co/`. */
const Flag: React.FC<{ c: "vn" | "cn" | "kr" | "us" | "eu" | "th" | "my" | "in"; h?: number; style?: React.CSSProperties }> = ({ c, h = 30, style }) => (
  <Img
    src={staticFile(`${DIR}/co/${c}.png`)}
    style={{ height: h, width: "auto", display: "inline-block", verticalAlign: "middle", border: "1px solid rgba(40,25,5,0.35)", boxShadow: "0 3px 6px -3px rgba(40,25,5,0.5)", ...style }}
  />
);

const Page: React.FC<{ n: number; children: React.ReactNode; crumpled?: boolean }> = ({ n, children, crumpled }) => (
  <PaperPage crumpled={crumpled} logo={staticFile(LOGO)} page={`Sổ tay tài chính · ${n}/${TOTAL}`}>
    {children}
  </PaperPage>
);

/** Dòng nguồn nhỏ dưới phụ đề. */
const Source: React.FC<{ children: React.ReactNode; at?: number }> = ({ children, at = 6 }) => (
  <Hand size={27} color={PAPER.inkSoft} at={at} style={{ position: "absolute", bottom: 236, left: 110, right: 90, textAlign: "center", lineHeight: 1.25 }}>
    {children}
  </Hand>
);

/** Tiêu đề trang: dòng nhỏ viết tay rồi tiêu đề chữ có chân, trượt vào. */
const Head: React.FC<{ kicker: string; color?: string; size?: number; children: React.ReactNode }> = ({ kicker, color, size = 92, children }) => {
  const p = usePop(0, 16);
  return (
    <div style={{ position: "absolute", top: 170, left: 140, right: 80, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 34}px)` }}>
      <Kicker color={color}>{kicker}</Kicker>
      <div style={{ height: 14 }} />
      <Title size={size}>{children}</Title>
    </div>
  );
};

/** Số lớn chữ có chân. */
const Big: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 96, color = PAPER.ink, style }) => (
  <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: size, color, lineHeight: 1, letterSpacing: "-0.03em", ...NUM, ...style }}>{children}</div>
);

/** Thẻ tốt (+, xanh), xấu (−, đỏ) hoặc trung tính (•, xanh dương), hiện ở khung `at`. */
const Chip: React.FC<{ at: number; kind?: "pro" | "con" | "info"; children: React.ReactNode; size?: number }> = ({ at, kind = "con", children, size = 34 }) => {
  const p = usePop(at - 2, 14);
  const color = kind === "pro" ? PAPER.green : kind === "con" ? PAPER.red : PAPER.blue;
  const sign = kind === "pro" ? "+" : kind === "con" ? "−" : "•";
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: PAPER.sheet,
        border: `3px solid ${color}`,
        borderRadius: 10,
        padding: "8px 18px",
        fontFamily: PAPER.hand,
        fontSize: size,
        color: PAPER.ink,
        lineHeight: 1.15,
        boxShadow: "0 8px 14px -10px rgba(60,40,10,0.45)",
        transform: `scale(${p}) rotate(${kind === "pro" ? -0.8 : 0.8}deg)`,
        transformOrigin: "left center",
        opacity: Math.min(1, p * 2),
        ...NUM,
      }}
    >
      <b style={{ color, fontFamily: PAPER.serif, fontSize: size * 1.1 }}>{sign}</b>
      <span>{children}</span>
    </div>
  );
};

/** Thẻ lý do đánh số. */
const Reason: React.FC<{ at: number; n: number | string; color?: string; title: React.ReactNode; note?: React.ReactNode; rotate?: number }> = ({ at, n, color = PAPER.blue, title, note, rotate = 0 }) => {
  const p = useProgress(at - 4, 10);
  return (
    <div style={{ display: "flex", gap: 22, alignItems: "center", opacity: p, transform: `translateX(${(1 - p) * 30}px) rotate(${rotate}deg)` }}>
      <div
        style={{
          width: 74,
          height: 74,
          flexShrink: 0,
          borderRadius: "50%",
          border: `4px solid ${color}`,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: PAPER.serif,
          fontWeight: 900,
          fontSize: 42,
          background: PAPER.sheet,
        }}
      >
        {n}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: PAPER.serif, fontWeight: 800, fontSize: 46, color: PAPER.ink, lineHeight: 1.05, ...NUM }}>{title}</div>
        {note ? (
          <Hand size={32} color={color} style={NUM}>
            {note}
          </Hand>
        ) : null}
      </div>
    </div>
  );
};

/** Thanh ngang có nhãn, dài dần từ khung `at`. */
const HBar: React.FC<{ at: number; label: string; value: number; max: number; text: string; color: string; width?: number; labelWidth?: number }> = ({
  at,
  label,
  value,
  max,
  text,
  color,
  width = 520,
  labelWidth = 230,
}) => {
  const g = useProgress(at, 16);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: Math.min(1, g * 3) }}>
      <Hand size={36} color={PAPER.ink} style={{ width: labelWidth, textAlign: "right", flexShrink: 0 }}>
        {label}
      </Hand>
      <div style={{ width: (value / max) * width * g, height: 52, background: color, opacity: 0.85, borderRadius: 5, filter: "url(#ink-rough)" }} />
      <Big size={44} color={color}>
        {text}
      </Big>
    </div>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 1: Hook. 2 tỷ USD/ngày, gần 10% một quý, 8/10 đồng xuất khẩu từ FDI, 40 năm trước thiếu gạo, giá ×9.          */
/* ----------------------------------------------------------------------------------------------------------------- */

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const ty = cue("2", 30);
  const gdp = cue("gần", 100);
  const coins = cue("cứ", 170);
  const eight = cue("8", 210);
  const old = cue("bốn mươi", 280);
  const nine = cue("chín", 350);
  const story = cue("câu chuyện", 410);
  const shake = useImpact(nine, 16);
  const dim = interpolate(frame, [nine + 5, nine + 14], [1, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Hand size={46} color={PAPER.red} at={0} style={{ position: "absolute", top: 180, left: 140, transform: "rotate(-2deg)" }}>
          <Flag c="vn" h={38} style={{ marginRight: 14, transform: "rotate(-2deg)" }} />
          Kinh tế Việt Nam, năm 2026
        </Hand>
        <div style={{ position: "absolute", top: 270, left: 90, width: 470 }}>
          <Sheet at={ty - 6} rotate={-2.2} style={{ padding: "34px 30px 24px" }}>
            <Hand size={36} color={PAPER.inkSoft}>
              Xuất khẩu mỗi ngày
            </Hand>
            <Big size={84}>
              <Marker progress={useProgress(ty + 4, 12)}>&gt;2 tỷ USD</Marker>
            </Big>
          </Sheet>
        </div>
        <div style={{ position: "absolute", top: 290, left: 590, width: 400 }}>
          <Sheet at={gdp - 6} rotate={2} style={{ padding: "34px 30px 24px" }}>
            <Hand size={36} color={PAPER.inkSoft}>
              GDP quý 3
            </Hand>
            <Big size={84} color={PAPER.green}>
              9,95%
            </Big>
          </Sheet>
        </div>
        <div style={{ position: "absolute", top: 600, left: 90, width: 900 }}>
          <Sheet at={coins - 4} rotate={-0.8} style={{ padding: "30px 34px 22px" }}>
            <Hand size={40} color={PAPER.ink}>
              Cứ 10 đồng hàng xuất khẩu:
            </Hand>
            <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
              {Array.from({ length: 10 }, (_, i) => {
                const p = usePop(coins + i * 3, 12);
                const red = i < 8 && frame >= eight;
                return (
                  <svg key={i} width={70} height={70} viewBox="0 0 70 70" style={{ transform: `scale(${p})`, opacity: Math.min(1, p * 2) }}>
                    <circle cx={35} cy={35} r={30} fill={red ? PAPER.red : "#E3C774"} stroke={PAPER.ink} strokeWidth={3} filter="url(#ink-line)" />
                    <text x={35} y={46} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={30} fill={red ? PAPER.sheet : PAPER.ink}>
                      đ
                    </text>
                  </svg>
                );
              })}
            </div>
            <Hand size={36} color={PAPER.red} at={eight} style={{ marginTop: 10 }}>
              8 đồng từ doanh nghiệp vốn nước ngoài (81,6%)
            </Hand>
          </Sheet>
        </div>
        <div style={{ position: "absolute", top: 940, left: 150, width: 780, opacity: dim }}>
          <Sheet at={old - 4} rotate={1.4} color="#E6D6AE" style={{ padding: "30px 36px" }}>
            <Hand size={40} color={PAPER.inkSoft}>
              40 năm trước, cùng nền kinh tế này:
            </Hand>
            <Hand size={52} color={PAPER.ink} at={cue("thiếu", 315)}>
              thiếu gạo ăn
            </Hand>
          </Sheet>
        </div>
        <Splatter at={nine} color={PAPER.red} cx={540} cy={1230} />
        <Stamp at={nine} size={72} rotate={-5} style={{ left: 190, top: 1170, width: 700, whiteSpace: "nowrap" }}>
          GIÁ ×9 / NĂM
        </Stamp>
        <Hand size={50} color={PAPER.ink} at={story} style={{ position: "absolute", top: 1345, left: 0, right: 0, textAlign: "center" }}>
          <Marker progress={useProgress(story + 6, 14)}>câu chuyện ít người kể hết</Marker>
        </Hand>
      </AbsoluteFill>
      <Source>Nguồn: Cục Thống kê (03/10, 03/12/2026); Báo Chính phủ 15/01/2026 (lạm phát 774% cuối 1986, tự quy ra ×8,74)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={ty - 6} volume={0.5} />
      <Sfx name="da-quang.wav" at={ty + 4} volume={0.35} />
      <Sfx name="lat-the.wav" at={gdp - 6} volume={0.5} />
      <Sfx name="lat-the.wav" at={coins - 4} volume={0.45} />
      {Array.from({ length: 10 }, (_, i) => (
        <Sfx key={i} name="bop.wav" dir="mxh/lam-phat" at={coins + i * 3} volume={0.3} />
      ))}
      <Sfx name="lat-the.wav" at={old - 4} volume={0.5} />
      <Sfx name="cop.wav" at={nine + 4} />
      <Sfx name="da-quang.wav" at={story + 6} volume={0.4} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 2: Cơ chế kế hoạch hóa tập trung: nhà nước định giá, hợp tác xã, tem phiếu 13–19 kg gạo, cấm chợ tự do.         */
/* ----------------------------------------------------------------------------------------------------------------- */

const BaoCap: React.FC = () => {
  const cue = useCue();
  const plan = cue("nhà nước", 90);
  const price = cue("định giá", 160);
  const coop = cue("hợp tác", 220);
  const tem = cue("tem", 290);
  const kg = cue("13", 330);
  const cho = cue("chợ tự do", 420);
  const cross = useProgress(cue("bất hợp pháp", 450), 10);
  return (
    <Page n={2}>
      <Head kicker="Sau ngày thống nhất" size={84}>
        Kinh tế kế hoạch hóa
        <br />
        <Marker progress={useProgress(cue("kế hoạch", 40), 14)}>tập trung</Marker>
      </Head>
      <div style={{ position: "absolute", top: 520, left: 120, right: 80, display: "flex", flexDirection: "column", gap: 34 }}>
        <Reason at={plan} n={1} title="Nhà nước quyết định" note="sản xuất cái gì, bao nhiêu" />
        <Reason at={price} n={2} title="Nhà nước định giá" note="thấp hơn nhiều lần giá trị thật" color={PAPER.red} />
        <Reason at={coop} n={3} title="Hợp tác xã" note="làm chung, hưởng chung" />
        <Reason at={tem} n={4} title="Phân phối bằng tem phiếu" note="mua theo định lượng" />
      </div>
      <Photo
        src={staticFile(`${DIR}/anh/tem-phieu.jpg`)}
        at={kg - 4}
        width={420}
        height={250}
        rotate={-3}
        focus="30% 40%"
        caption={<span style={NUM}>Tem phiếu: 13–19 kg gạo/công nhân/tháng</span>}
        style={{ left: 100, top: 1060 }}
      />
      <div style={{ position: "absolute", top: 1120, left: 570, width: 420, opacity: useProgress(cho - 4, 10) }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <Big size={58}>Chợ tự do</Big>
          <svg width={360} height={80} viewBox="0 0 360 80" style={{ position: "absolute", left: -10, top: -6, overflow: "visible" }}>
            <InkPath d="M0 70 L 350 4" progress={cross} color={PAPER.red} width={8} />
            <InkPath d="M0 4 L 350 70" progress={cross} color={PAPER.red} width={8} />
          </svg>
        </div>
        <Hand size={36} color={PAPER.red} style={{ marginTop: 10, opacity: cross }}>
          bị coi là bất hợp pháp
        </Hand>
      </div>
      <Source>Nguồn: Wikipedia tiếng Việt "Thời bao cấp" (định lượng gạo); ảnh tem phiếu: Myra Siason, Wikimedia Commons, CC BY-SA 2.0</Source>
      <WordCaption />
      {[plan, price, coop, tem].map((a, i) => (
        <Sfx key={a} name={`buoc-${(i % 3) + 1}.wav`} at={a - 4} volume={0.4} />
      ))}
      <Sfx name="cop.wav" at={kg} volume={0.5} />
      <Sfx name="gach.wav" at={cue("bất hợp pháp", 450)} volume={0.5} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 3: Hậu quả. Lượt 1 chuyện đời thường (đặt gạch xếp hàng, cơm độn 7/3, hơn 1 cân thịt, mất sổ gạo); lượt 2 số   */
/* liệu (nhập lương thực, 125–200 USD, đổi tiền, lạm phát 774%).                                                       */
/* ----------------------------------------------------------------------------------------------------------------- */

/** Hàng người trước cửa hàng mậu dịch, hai chỗ đầu hàng là viên gạch giữ chỗ. */
const Queue: React.FC<{ at: number; brick: number }> = ({ at, brick }) => {
  const p = useProgress(at, 20);
  const bp = useProgress(brick, 10);
  return (
    <svg width={860} height={220} viewBox="0 0 860 220" style={{ overflow: "visible" }}>
      <rect x={680} y={60} width={160} height={130} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
      <text x={760} y={50} textAnchor="middle" fontFamily={PAPER.hand} fontSize={28} fill={PAPER.inkSoft}>
        mậu dịch
      </text>
      <text x={760} y={138} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={30} fill={PAPER.red} opacity={useProgress(at + 50, 8)}>
        HẾT HÀNG
      </text>
      {Array.from({ length: 8 }, (_, i) => {
        const x = 620 - i * 78;
        const o = interpolate(p, [i / 8, (i + 1) / 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        if (i < 2)
          return (
            <g key={i} opacity={bp} filter="url(#ink-line)">
              <rect x={x - 26} y={170} width={52} height={28} fill="#B5532F" stroke={PAPER.ink} strokeWidth={3} rx={3} transform={`rotate(${i ? 4 : -3} ${x} 184)`} />
            </g>
          );
        return (
          <g key={i} opacity={o} filter="url(#ink-line)">
            <circle cx={x} cy={88} r={20} fill="none" stroke={PAPER.ink} strokeWidth={4} />
            <path d={`M${x} 108 L ${x} 160 M${x - 24} 128 L ${x + 24} 128 M${x} 160 L ${x - 20} 200 M${x} 160 L ${x + 20} 200`} stroke={PAPER.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <text x={582} y={150} textAnchor="middle" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.red} opacity={bp}>
        gạch giữ chỗ
      </text>
    </svg>
  );
};

/** Bát cơm độn: phần nâu là khoai, sắn; phần trắng là gạo. */
const Bowl: React.FC<{ at: number; split: number }> = ({ at, split }) => {
  const p = usePop(at - 2, 14);
  const q = useProgress(split, 14);
  const dots = Array.from({ length: 10 }, (_, i) => i);
  return (
    <svg width={340} height={240} viewBox="0 0 340 240" style={{ overflow: "visible", transform: `scale(${p})`, opacity: Math.min(1, p * 2) }}>
      {dots.map((i) => {
        const x = 60 + (i % 5) * 55;
        const y = 70 - (i < 5 ? 0 : 38) + Math.abs(2 - (i % 5)) * 8;
        const brown = i < 7 && q > i / 10;
        return <circle key={i} cx={x} cy={y} r={30} fill={brown ? "#B98A4E" : "#F7F2E4"} stroke={PAPER.ink} strokeWidth={3} filter="url(#ink-line)" />;
      })}
      <path d="M20 100 L 320 100 C 310 190, 250 220, 170 222 C 90 220, 30 190, 20 100 Z" fill="#7FA7B8" stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
      <path d="M40 130 L 300 130" stroke={PAPER.sheet} strokeWidth={5} opacity={0.6} />
      <rect x={120} y={222} width={100} height={14} rx={4} fill="#7FA7B8" stroke={PAPER.ink} strokeWidth={3} />
    </svg>
  );
};

/** Sổ gạo bị gạch chéo. */
const RiceBook: React.FC<{ at: number }> = ({ at }) => {
  const p = usePop(at - 2, 14);
  const x = useProgress(at + 10, 10);
  return (
    <div style={{ position: "relative", width: 230, height: 280, transform: `rotate(5deg) scale(${p})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", inset: 0, background: "#C96F4A", border: `4px solid ${PAPER.ink}`, borderRadius: 8, boxShadow: "0 14px 20px -12px rgba(40,25,5,0.6)" }} />
      <div style={{ position: "absolute", left: 22, right: 22, top: 40, padding: "14px 6px", background: PAPER.sheet, textAlign: "center", border: `2px solid ${PAPER.ink}` }}>
        <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 40, color: PAPER.ink }}>SỔ GẠO</div>
        <Hand size={24} color={PAPER.inkSoft}>
          mua lương thực
        </Hand>
      </div>
      <svg width={230} height={280} viewBox="0 0 230 280" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <InkPath d="M10 20 L 220 260" progress={x} color={PAPER.red} width={9} />
        <InkPath d="M220 20 L 10 260" progress={x} color={PAPER.red} width={9} />
      </svg>
    </div>
  );
};

const HauQua: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const brick = cue("viên gạch", 70);
  const line = cue("xếp hàng", 100);
  const black = cue("chợ đen", 190);
  const don = cue("độn", 260);
  const seven = cue("bảy phần", 300);
  const give = cue("nhường", 360);
  const meat = cue("một cân", 420);
  const fat = cue("mỡ", 460);
  const book = cue("mất sổ", 520);
  const face = cue("mặt như", 580);
  const food = cue("nhập lương", 640);
  const inc = cue("125", 760);
  const swap = cue("đổi tiền", 900);
  const hyper = cue("774", 1040);
  const shake = useImpact(hyper, 18);
  const dim = interpolate(frame, [hyper + 5, hyper + 14], [1, 0.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = 1 - useProgress(food - 14, 12);
  const into = useProgress(food - 4, 12);
  const sevenP = useProgress(seven, 10);
  const swapP = useProgress(swap - 4, 10);
  return (
    <Page n={3} crumpled>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <AbsoluteFill style={{ opacity: dim }}>
          <Head kicker="Hậu quả" size={92}>
            Thiếu thốn
            <br />
            <Marker progress={useProgress(cue("kéo dài", 40), 14)}>kéo dài</Marker>
          </Head>
          {out > 0 ? (
            <AbsoluteFill style={{ opacity: out }}>
              <div style={{ position: "absolute", top: 440, left: 110 }}>
                <Queue at={line} brick={brick} />
              </div>
              <Hand size={30} color={PAPER.inkSoft} at={brick + 6} style={{ position: "absolute", top: 410, left: 560 }}>
                từ tối hôm trước
              </Hand>
              <div style={{ position: "absolute", top: 690, left: 110 }}>
                <Chip at={black} size={32}>chợ đen, giá cao hơn nhiều</Chip>
              </div>
              <div style={{ position: "absolute", top: 790, left: 100 }}>
                <Bowl at={don} split={seven - 6} />
              </div>
              <div style={{ position: "absolute", top: 800, left: 480, right: 70 }}>
                <Big size={56} style={{ opacity: sevenP }}>
                  <span style={{ color: "#9A6A32" }}>7 phần độn</span>
                  <br />
                  <span style={{ fontSize: 44 }}>3 phần gạo</span>
                </Big>
                <Hand size={32} color={PAPER.red} at={give} style={{ marginTop: 12 }}>
                  cơm trắng nhường người già, con nhỏ
                </Hand>
              </div>
              <div style={{ position: "absolute", top: 1090, left: 100, width: 520 }}>
                <Sheet at={meat - 4} rotate={-1.5} style={{ padding: "22px 26px 18px" }}>
                  <Hand size={32} color={PAPER.inkSoft}>
                    Cả nhà, mỗi tháng
                  </Hand>
                  <Big size={54}>hơn 1 cân thịt</Big>
                  <Hand size={30} color={PAPER.red} at={fat} style={{ marginTop: 6 }}>
                    mua mỡ thay thịt: 1 phiếu = gấp đôi
                  </Hand>
                </Sheet>
              </div>
              <div style={{ position: "absolute", top: 1060, left: 700 }}>
                <RiceBook at={book} />
              </div>
              <div style={{ position: "absolute", top: 1300, left: 610, width: 400 }}>
                <Sheet at={face} rotate={-3} color={PAPER.sticky} tape={false} style={{ padding: "12px 20px", textAlign: "center" }}>
                  <Hand size={38} color={PAPER.ink}>
                    “mặt như mất sổ gạo”
                  </Hand>
                </Sheet>
              </div>
            </AbsoluteFill>
          ) : null}
          {into > 0 ? (
            <AbsoluteFill style={{ opacity: into }}>
              <div style={{ position: "absolute", top: 480, left: 110, right: 70, display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
                <Chip at={food}>nước nông nghiệp phải nhập lương thực</Chip>
                <Chip at={cue("lúa mì", 680)} size={30}>vay lúa mì <Flag c="in" h={24} /> Ấn Độ, mua gạo <Flag c="th" h={24} /> Thái Lan bằng tiền mặt</Chip>
                <Chip at={inc}>thu nhập 125–200 USD/người/năm</Chip>
                <Chip at={cue("hai mươi", 820)} size={30}>nhóm 20 nước nghèo nhất thế giới</Chip>
              </div>
              <div style={{ position: "absolute", top: 1180, left: 140, opacity: swapP }}>
                <Hand size={44} color={PAPER.ink}>
                  Đổi tiền: <b>10 đồng cũ → 1 đồng mới</b>
                </Hand>
              </div>
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
        <Splatter at={hyper} color={PAPER.red} cx={540} cy={980} seed={3} />
        <Stamp at={hyper} size={150} rotate={-8} style={{ left: 170, top: 860, width: 740 }}>
          774%
          <div style={{ fontSize: 50, marginTop: 8 }}>lạm phát cuối 1986</div>
        </Stamp>
      </AbsoluteFill>
      <Source>Nguồn: Tuổi Trẻ 16/05/2026; hồi ký Vũ Công Chiến (Znews 29/12/2023); Báo Nghệ An 2017; Wikipedia "Thời bao cấp"; Báo Chính phủ 15/01/2026; Tạp chí Công Thương 2023</Source>
      <WordCaption />
      <Sfx name="bop.wav" dir="mxh/lam-phat" at={brick} volume={0.4} />
      <Sfx name="but-chi.wav" at={line} duration={24} volume={0.3} />
      <Sfx name="lat-the.wav" at={black - 2} volume={0.35} />
      <Sfx name="bop.wav" dir="mxh/lam-phat" at={don - 2} volume={0.35} />
      <Sfx name="da-quang.wav" at={seven} volume={0.3} />
      <Sfx name="lat-the.wav" at={meat - 4} volume={0.4} />
      <Sfx name="danh-x.wav" at={book + 10} volume={0.45} />
      <Sfx name="lat-the.wav" at={face} volume={0.35} />
      <Sfx name="vuot-giay.wav" at={food - 14} volume={0.35} />
      {[food, inc].map((a) => (
        <Sfx key={a} name="lat-the.wav" at={a - 2} volume={0.35} />
      ))}
      <Sfx name="but-chi.wav" at={swap - 4} duration={14} volume={0.3} />
      <Sfx name="cop.wav" at={hyper + 4} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 4: Đổi Mới: ba quyết định, xuất khẩu 1,74 -> 505,66 tỷ USD (thang log), gạo, lạm phát một con số, TN trung bình cao. */
/* ----------------------------------------------------------------------------------------------------------------- */

const EXPORTS: [number, number][] = [
  [1986, 1.74],
  [1995, 6.8],
  [2000, 16.81],
  [2007, 54.59],
  [2015, 174.47],
  [2025, 505.66],
];

const DoiMoi: React.FC = () => {
  const cue = useCue();
  const turn = cue("xoay chuyển", 200);
  const ex0 = cue("xuất khẩu từ", 470);
  const ex1 = cue("505", 540);
  const x290 = cue("ba trăm", 570);
  const X = (yr: number) => 60 + ((yr - 1986) / 39) * 760;
  const Y = (v: number) => 300 - (Math.log10(v) / Math.log10(600)) * 270;
  const pts = EXPORTS.map(([yr, v], i) => ({ x: X(yr), y: Y(v), yr, v, at: ex0 + ((ex1 - ex0) * i) / (EXPORTS.length - 1) }));
  const frame = useCurrentFrame();
  return (
    <Page n={4}>
      <Head kicker="Và rồi, một con đường khác" color={PAPER.green} size={104}>
        <Marker progress={useProgress(cue("đổi mới", 40), 14)}>Đổi Mới</Marker>
      </Head>
      <Stamp at={turn} size={50} rotate={8} color={PAPER.green} style={{ left: 600, top: 250 }}>
        BƯỚC NGOẶT
      </Stamp>
      <div style={{ position: "absolute", top: 420, left: 110, right: 70, display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Chip at={cue("thừa nhận", 70)} kind="pro" size={32}>thừa nhận thị trường</Chip>
        <Chip at={cue("nông dân", 100)} kind="pro" size={32}>nông dân làm ruộng khoán</Chip>
        <Chip at={cue("mở cửa", 150)} kind="pro" size={32}>mở cửa đón vốn, hàng hóa</Chip>
      </div>
      <div style={{ position: "absolute", top: 610, left: 70, width: 940 }}>
        <Sheet at={ex0 - 8} rotate={-0.6} style={{ padding: "34px 30px 14px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            Xuất khẩu hàng hóa và dịch vụ, tỷ USD (thang log)
          </Hand>
          <svg width={880} height={350} viewBox="0 0 880 350" style={{ overflow: "visible" }}>
            <InkPath d="M40 10 L 40 304 L 860 304" progress={useProgress(ex0 - 6, 10)} width={3} color={PAPER.inkSoft} />
            {pts.slice(1).map((b, i) => {
              const a = pts[i];
              const p = interpolate(frame, [b.at - 12, b.at + 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return <InkPath key={i} d={`M${a.x} ${a.y} L ${b.x} ${b.y}`} progress={p} color={PAPER.green} width={6} />;
            })}
            {pts.map((pt) => {
              const o = interpolate(frame, [pt.at, pt.at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <g key={pt.yr} opacity={o}>
                  <circle cx={pt.x} cy={pt.y} r={9} fill={PAPER.green} />
                  <text x={pt.x} y={pt.y - 20} textAnchor="middle" fontFamily={PAPER.hand} fontSize={32} fill={PAPER.ink}>
                    {pt.v.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}
                  </text>
                  <text x={pt.x} y={340} textAnchor="middle" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.inkSoft}>
                    {pt.yr === 2007 ? "2007 · WTO" : pt.yr}
                  </text>
                </g>
              );
            })}
          </svg>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 700, left: 230, opacity: useProgress(x290, 8) }}>
        <Sheet at={x290} rotate={4} color={PAPER.sticky} tape={false} style={{ padding: "12px 24px" }}>
          <Big size={64} color={PAPER.green}>
            ×290
          </Big>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1090, left: 110, right: 70, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        <Chip at={cue("xuất khẩu gạo", 300)} kind="pro" size={32}>từ nhập lương thực → xuất khẩu gạo hàng đầu</Chip>
        <Chip at={cue("một con số", 400)} kind="pro" size={32}>lạm phát: hàng trăm % → một con số</Chip>
        <Chip at={cue("trung bình cao", 700)} kind="pro" size={32}>thu nhập trung bình cao · 5.066 USD/người</Chip>
      </div>
      <Source>Nguồn: World Bank (xuất khẩu, GDP/người 2025, xếp hạng 7/2026); WTO (thành viên 11/01/2007); Vietnamnet 25/02/2026; Wikipedia "Đổi Mới"</Source>
      <WordCaption />
      <Sfx name="da-quang.wav" at={cue("đổi mới", 40)} volume={0.35} />
      <Sfx name="cop-xanh.wav" at={turn + 4} volume={0.6} />
      <Sfx name="but-chi.wav" at={ex0} duration={Math.max(20, ex1 - ex0)} volume={0.28} />
      <Sfx name="lat-the.wav" at={x290} volume={0.45} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 5: Bốn thập kỷ tăng trưởng 1990–2025 (World Bank), độ mở thương mại 23% -> 190% GDP, đều đặn -> tăng tốc.       */
/* ----------------------------------------------------------------------------------------------------------------- */

const GROWTH = [
  5.1, 5.96, 8.65, 8.07, 8.84, 9.54, 9.34, 8.15, 5.76, 4.77, 6.79, 6.19, 6.32, 6.9, 7.54, 7.55, 6.98, 7.13, 5.66, 5.4, 6.42, 6.41, 5.5, 5.55, 6.42, 6.99, 6.69,
  6.94, 7.47, 7.36, 2.87, 2.55, 8.54, 4.98, 7.04, 8.02,
];

const BonThapKy: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const draw = cue("bốn thập kỷ", 30);
  const peak = cue("thập niên", 110);
  const band = cue("6 đến", 210);
  const crisis = cue("khủng hoảng", 290);
  const covid = cue("đại dịch", 370);
  const open1 = cue("một phần tư", 470);
  const open2 = cue("gấp đôi", 520);
  const avg = cue("6,3", 820);
  const speed = cue("sang tăng", 1080);
  const H = 260;
  const k = H / 12;
  const step = 23;
  return (
    <Page n={5}>
      <Head kicker="Bốn thập kỷ tăng trưởng" size={84}>
        Nhanh, nhưng
        <br />
        <Marker progress={useProgress(cue("chưa đủ", 990), 14)}>chưa đủ nhanh</Marker>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 70, width: 940 }}>
        <Sheet at={draw - 6} rotate={-0.6} style={{ padding: "34px 30px 14px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            GDP tăng mỗi năm (%), 1990–2025
          </Hand>
          <svg width={880} height={H + 50} viewBox={`0 0 880 ${H + 50}`} style={{ overflow: "visible" }}>
            <rect x={30} y={H + 4 - 7 * k} width={840} height={k} fill={PAPER.green} opacity={0.14 * useProgress(band, 10)} />
            <text x={866} y={H + 4 - 7 * k - 8} textAnchor="end" fontFamily={PAPER.hand} fontSize={28} fill={PAPER.green} opacity={useProgress(band, 10)}>
              6–7%
            </text>
            {GROWTH.map((v, i) => {
              const yr = 1990 + i;
              const g = interpolate(frame, [draw + i * 1.6, draw + i * 1.6 + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const red = ((yr === 2008 || yr === 2009) && frame >= crisis) || ((yr === 2020 || yr === 2021) && frame >= covid);
              const hi = (yr === 1995 || yr === 1996) && frame >= peak;
              const x = 34 + i * step;
              return (
                <g key={yr}>
                  <rect x={x} y={H + 4 - v * k * g} width={17} height={v * k * g} fill={red ? PAPER.red : hi ? PAPER.green : PAPER.inkSoft} opacity={0.85} rx={2} filter="url(#ink-line)" />
                  {yr % 10 === 0 || yr === 2025 ? (
                    <text x={x + 8} y={H + 38} textAnchor="middle" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.inkSoft}>
                      {yr}
                    </text>
                  ) : null}
                </g>
              );
            })}
            <text x={34 + 5.5 * step} y={H + 4 - 10.2 * k} textAnchor="middle" fontFamily={PAPER.hand} fontSize={30} fill={PAPER.green} opacity={useProgress(peak, 10)}>
              &gt;9%
            </text>
            <text x={34 + 18.5 * step} y={H + 4 - 8.4 * k} textAnchor="middle" fontFamily={PAPER.hand} fontSize={28} fill={PAPER.red} opacity={useProgress(crisis, 10)}>
              khủng hoảng
            </text>
            <text x={34 + 30.5 * step} y={H + 4 - 9.6 * k} textAnchor="middle" fontFamily={PAPER.hand} fontSize={28} fill={PAPER.red} opacity={useProgress(covid, 10)}>
              đại dịch
            </text>
          </svg>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 900, left: 90, right: 70 }}>
        <Hand size={32} color={PAPER.inkSoft} at={open1 - 6}>
          Tổng xuất nhập khẩu so với GDP
        </Hand>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
          <HBar at={open1} label="lúc khởi đầu" value={23} max={200} text="23%" color={PAPER.inkSoft} width={560} labelWidth={200} />
          <HBar at={open2} label="năm 2025" value={190} max={200} text="190%" color={PAPER.blue} width={560} labelWidth={200} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1150, left: 110, width: 860 }}>
        <Sheet at={avg - 4} rotate={-1.2} color={PAPER.sticky} tape={false} style={{ padding: "18px 30px", display: "flex", alignItems: "center", gap: 26 }}>
          <div>
            <Hand size={34} color={PAPER.ink}>
              5 năm gần nhất
            </Hand>
            <Big size={56}>≈6,3%/năm</Big>
          </div>
          <svg width={330} height={110} viewBox="0 0 330 110" style={{ overflow: "visible" }}>
            <InkPath d="M10 90 L 150 82" progress={useProgress(avg + 10, 14)} color={PAPER.inkSoft} width={6} />
            <InkPath d="M150 82 L 300 12" progress={useProgress(speed - 6, 14)} color={PAPER.green} width={8} />
            <InkPath d="M272 10 L 302 10 L 296 40" progress={useProgress(speed + 6, 8)} color={PAPER.green} width={7} />
          </svg>
        </Sheet>
      </div>
      <Hand size={44} color={PAPER.ink} at={speed} style={{ position: "absolute", top: 1340, left: 0, right: 0, textAlign: "center" }}>
        <Marker progress={useProgress(speed + 4, 14)}>từ đều đặn sang tăng tốc</Marker>
      </Hand>
      <Source>Nguồn: World Bank (tăng trưởng GDP, thương mại/GDP, cập nhật 11/11/2026); Nhân Dân 27/9/2026 (bình quân 2021–2025)</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={draw} duration={60} volume={0.25} />
      <Sfx name="khoanh.wav" at={crisis} volume={0.4} />
      <Sfx name="khoanh.wav" at={covid} volume={0.4} />
      <Sfx name="ke-thuoc.wav" at={open1} duration={16} volume={0.3} />
      <Sfx name="ke-thuoc.wav" at={open2} duration={16} volume={0.3} />
      <Sfx name="lat-the.wav" at={avg - 4} volume={0.45} />
      <Sfx name="but-chi.wav" at={speed - 6} duration={16} volume={0.3} />
      <Sfx name="da-quang.wav" at={speed + 4} volume={0.4} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 6: Quốc hội đặt mục tiêu ≥10%/năm 2026–2030 và các chỉ tiêu; giọng hình nghiêm (mực đậm, ít màu).               */
/* ----------------------------------------------------------------------------------------------------------------- */

const Target: React.FC<{ at: number; value: string; label: string }> = ({ at, value, label }) => {
  const p = usePop(at - 3, 14);
  return (
    <div
      style={{
        border: `3px solid ${PAPER.ink}`,
        borderRadius: 8,
        padding: "16px 20px",
        background: PAPER.sheet,
        transform: `scale(${p})`,
        opacity: Math.min(1, p * 2),
      }}
    >
      <Big size={54} color={PAPER.blue}>
        {value}
      </Big>
      <Hand size={30} color={PAPER.ink} style={{ marginTop: 6 }}>
        {label}
      </Hand>
    </div>
  );
};

const MucTieu: React.FC = () => {
  const cue = useCue();
  const all = cue("toàn bộ", 150);
  const ten = cue("10", 230);
  const never = cue("chưa từng", 620);
  return (
    <Page n={6}>
      <Head kicker="Kế hoạch 5 năm 2026–2030" color={PAPER.ink} size={86}>
        Quyết tâm
        <br />
        bằng <Marker progress={useProgress(cue("con số", 30), 14)}>con số</Marker>
      </Head>
      <div style={{ position: "absolute", top: 480, left: 90, width: 900 }}>
        <Sheet at={cue("quốc hội", 80) - 6} rotate={0} style={{ padding: "34px 40px 30px", border: `3px double ${PAPER.ink}` }}>
          <Hand size={34} color={PAPER.inkSoft} style={{ textAlign: "center" }}>
            Nghị quyết của Quốc hội khóa mới · 24/4/2026
          </Hand>
          <Hand size={34} color={PAPER.ink} at={all} style={{ textAlign: "center" }}>
            100% đại biểu có mặt tán thành
          </Hand>
          <div style={{ textAlign: "center", marginTop: 14, opacity: useProgress(ten - 4, 10) }}>
            <Hand size={36} color={PAPER.inkSoft}>
              tăng trưởng GDP bình quân
            </Hand>
            <Big size={150} style={{ marginTop: 4 }}>
              ≥10%/năm
            </Big>
          </div>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 930, left: 100, right: 80, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Target at={cue("8.500", 330)} value="8.500 USD" label="GDP/người năm 2030" />
        <Target at={cue("28", 420)} value="28% GDP" label="chế biến, chế tạo" />
        <Target at={cue("8,5", 500)} value="+8,5%/năm" label="năng suất lao động" />
        <Target at={cue("2 triệu", 560)} value="2 triệu" label="doanh nghiệp" />
      </div>
      <Hand size={36} color={PAPER.ink} at={never} style={{ position: "absolute", top: 1320, left: 120, right: 80, textAlign: "center" }}>
        5 năm liền tốt nhất từng có: <Marker progress={useProgress(never + 4, 12)}>≈8,9%/năm</Marker> (1992–1996)
      </Hand>
      <Source>Nguồn: Nghị quyết 25/2026/QH16 qua VnEconomy, VietnamPlus, Mekong ASEAN (24/4–08/5/2026); 8,9%: tự tính từ World Bank</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={cue("quốc hội", 80) - 6} volume={0.45} />
      <Sfx name="cop.wav" at={ten} volume={0.5} />
      {["8.500", "28", "8,5", "2 triệu"].map((w, i) => (
        <Sfx key={w} name={`buoc-${(i % 3) + 1}.wav`} at={cue(w, 330 + i * 80) - 3} volume={0.4} />
      ))}
      <Sfx name="da-quang.wav" at={never + 4} volume={0.35} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 7: Chạy đua với thời gian: dân số vàng còn ~10 năm, 20.000 USD năm 2045, 10% gấp đôi sau 7 năm, 7% sau 10 năm.  */
/* ----------------------------------------------------------------------------------------------------------------- */

const Hourglass: React.FC<{ at: number }> = ({ at }) => {
  const p = useProgress(at, 40);
  return (
    <svg width={120} height={170} viewBox="0 0 120 170" style={{ overflow: "visible" }}>
      <path d="M14 6 L 106 6 M14 164 L 106 164 M24 6 C 24 60, 96 60, 96 6 M24 164 C 24 110, 96 110, 96 164 M24 6 C 24 60, 56 70, 56 85 C 56 100, 24 110, 24 164 M96 6 C 96 60, 64 70, 64 85 C 64 100, 96 110, 96 164" fill="none" stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
      <path d={`M${40 + p * 14} ${30 + p * 34} L ${80 - p * 14} ${30 + p * 34} L 60 80 Z`} fill="#D9A93A" opacity={0.9} />
      <path d={`M30 160 L 90 160 L ${60 + 22 * p} ${160 - 34 * p} L ${60 - 22 * p} ${160 - 34 * p} Z`} fill="#D9A93A" opacity={0.9} />
    </svg>
  );
};

const ChayDua: React.FC = () => {
  const cue = useCue();
  const gold = cue("mười năm", 130);
  const old = cue("dân số già", 200);
  const line20 = cue("20.000", 330);
  const seven = cue("7 phần trăm", 380);
  const ten = cue("10 phần trăm", 470);
  const thai = cue("thái lan", 620);
  const korea = cue("hàn quốc", 760);
  const risk = cue("già trước", 880);
  const W = 560;
  const H = 260;
  const Y = (v: number) => H - (v / 32000) * H;
  const curve = (r: number) => Array.from({ length: 20 }, (_, t) => `${t === 0 ? "M" : "L"}${(t / 19) * W} ${Y(5000 * Math.pow(1 + r, t))}`).join(" ");
  return (
    <Page n={7}>
      <Head kicker="Vì sao phải nhanh đến vậy" size={84}>
        Chạy đua với
        <br />
        <Marker progress={useProgress(cue("thời gian", 40), 14)}>thời gian</Marker>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 110, right: 70, display: "flex", alignItems: "center", gap: 30, opacity: useProgress(gold - 30, 10) }}>
        <Hourglass at={gold - 30} />
        <div>
          <Hand size={36} color={PAPER.inkSoft}>
            Dân số vàng khép lại sau
          </Hand>
          <Big size={72}>~10 năm</Big>
          <Hand size={32} color={PAPER.red} at={old}>
            rồi bước vào dân số già
          </Hand>
        </div>
      </div>
      <div style={{ position: "absolute", top: 700, left: 70, width: 940 }}>
        <Sheet at={line20 - 8} rotate={0.6} style={{ padding: "30px 30px 14px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            Thu nhập mỗi người từ 5.000 USD, minh họa tự tính (2026 → 2045)
          </Hand>
          <svg width={880} height={H + 40} viewBox={`0 0 880 ${H + 40}`} style={{ overflow: "visible" }}>
            <g transform="translate(40 10)">
              <InkPath d={`M0 0 L 0 ${H} L ${W} ${H}`} progress={useProgress(line20 - 6, 10)} width={3} color={PAPER.inkSoft} />
              <InkPath d={`M0 ${Y(20000)} L ${W} ${Y(20000)}`} progress={useProgress(line20, 14)} width={4} color={PAPER.ink} dash="14 10" />
              <text x={W + 14} y={Y(20000) + 10} fontFamily={PAPER.hand} fontSize={30} fill={PAPER.ink} opacity={useProgress(line20, 10)}>
                ~20.000 USD
              </text>
              <InkPath d={curve(0.07)} progress={useProgress(seven, 24)} width={6} color={PAPER.red} />
              <text x={W + 14} y={Y(18000) + 40} fontFamily={PAPER.hand} fontSize={30} fill={PAPER.red} opacity={useProgress(seven + 20, 10)}>
                7%: gấp đôi sau 10 năm
              </text>
              <InkPath d={curve(0.1)} progress={useProgress(ten, 24)} width={6} color={PAPER.green} />
              <text x={W - 20} y={Y(30600) + 6} textAnchor="end" fontFamily={PAPER.hand} fontSize={30} fill={PAPER.green} opacity={useProgress(ten + 20, 10)}>
                10%: gấp đôi sau 7 năm
              </text>
              <text x={W} y={H + 34} textAnchor="end" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.inkSoft}>
                2045
              </text>
            </g>
          </svg>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1100, left: 110, right: 70, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        <Chip at={thai} size={32}><Flag c="th" h={28} /> <Flag c="my" h={28} /> Thái Lan, Malaysia: 5–7%/năm, kẹt hàng chục năm</Chip>
        <Chip at={korea} kind="pro" size={32}><Flag c="kr" h={28} /> Hàn Quốc: gần 10%/năm suốt 3 thập kỷ</Chip>
      </div>
      <Stamp at={risk} size={64} rotate={-5} style={{ left: 190, top: 1250, width: 700, whiteSpace: "nowrap" }}>
        GIÀ TRƯỚC KHI GIÀU?
      </Stamp>
      <Source>Nguồn: Cục Thống kê và UNFPA (Tuổi Trẻ 27/01/2026, VietNamNet 14/7/2026); Nhân Dân 27/9/2026 (20.000 USD, 7% và 10%, các nước)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={gold - 30} volume={0.4} />
      <Sfx name="but-chi.wav" at={line20} duration={14} volume={0.28} />
      <Sfx name="but-chi.wav" at={seven} duration={24} volume={0.28} />
      <Sfx name="but-chi.wav" at={ten} duration={24} volume={0.28} />
      <Sfx name="lat-the.wav" at={thai - 2} volume={0.35} />
      <Sfx name="lat-the.wav" at={korea - 2} volume={0.35} />
      <Sfx name="cop.wav" at={risk + 4} volume={0.8} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 8: Động lực mới: 65–70% tăng trưởng từ vốn, lao động; ba trụ cột; R&D 0,43% -> 2%, kinh tế số 14% -> 30% GDP.    */
/* ----------------------------------------------------------------------------------------------------------------- */

const Goal: React.FC<{ at: number; label: string; now: number; goal: number; max: number; nowText: string; goalText: string }> = ({ at, label, now, goal, max, nowText, goalText }) => {
  const p = useProgress(at, 16);
  const q = useProgress(at + 18, 16);
  const W = 560;
  return (
    <div style={{ opacity: Math.min(1, p * 3) }}>
      <Hand size={36} color={PAPER.ink}>
        {label}
      </Hand>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 6 }}>
        <div style={{ position: "relative", width: W, height: 46 }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: (goal / max) * W * q, border: `3px dashed ${PAPER.green}`, borderRadius: 6 }} />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: (now / max) * W * p, background: PAPER.inkSoft, opacity: 0.85, borderRadius: 6, filter: "url(#ink-rough)" }} />
        </div>
        <Hand size={34} color={PAPER.ink} style={NUM}>
          {nowText} → <b style={{ color: PAPER.green, opacity: q }}>{goalText}</b>
        </Hand>
      </div>
    </div>
  );
};

const DongLuc: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const share = cue("65", 110);
  const rd = cue("nghiên cứu", 420);
  const ds = cue("kinh tế số", 560);
  const dn = cue("doanh nghiệp", 680);
  const pie = useProgress(share, 20);
  const a = 0.675 * pie * Math.PI * 2;
  const arc = `M90 90 L 90 10 A 80 80 0 ${a > Math.PI ? 1 : 0} 1 ${90 + 80 * Math.sin(a)} ${90 - 80 * Math.cos(a)} Z`;
  return (
    <Page n={8}>
      <Head kicker="Con đường cũ không đủ" size={92}>
        <Marker progress={useProgress(cue("động lực", 230), 14)}>Động lực mới</Marker>
      </Head>
      <div style={{ position: "absolute", top: 410, left: 110, right: 70, display: "flex", alignItems: "center", gap: 34, opacity: useProgress(share - 6, 10) }}>
        <svg width={180} height={180} viewBox="0 0 180 180" style={{ overflow: "visible" }}>
          <circle cx={90} cy={90} r={80} fill={PAPER.green} opacity={0.75} filter="url(#ink-line)" />
          {frame >= share ? <path d={arc} fill={PAPER.inkSoft} filter="url(#ink-line)" /> : null}
        </svg>
        <div>
          <Big size={68} color={PAPER.inkSoft}>
            65–70%
          </Big>
          <Hand size={34} color={PAPER.ink}>
            tăng trưởng từ đổ thêm vốn, lao động
          </Hand>
          <Hand size={32} color={PAPER.green} at={cue("hiệu quả", 200)}>
            phần còn lại từ làm việc hiệu quả hơn
          </Hand>
        </div>
      </div>
      <div style={{ position: "absolute", top: 660, left: 120, right: 80, display: "flex", flexDirection: "column", gap: 22 }}>
        <Reason at={cue("khoa học", 270)} n={1} color={PAPER.green} title="Khoa học công nghệ" />
        <Reason at={cue("đổi mới sáng", 320)} n={2} color={PAPER.green} title="Đổi mới sáng tạo" />
        <Reason at={cue("chuyển đổi", 370)} n={3} color={PAPER.green} title="Chuyển đổi số" />
      </div>
      <div style={{ position: "absolute", top: 1000, left: 120, right: 70, display: "flex", flexDirection: "column", gap: 22 }}>
        <Goal at={rd} label="Chi nghiên cứu, phát triển (% GDP)" now={0.43} goal={2} max={2.2} nowText="0,43%" goalText="2%" />
        <Goal at={ds} label="Kinh tế số (% GDP)" now={14} goal={30} max={33} nowText="14%" goalText="30%" />
      </div>
      <Hand size={44} color={PAPER.ink} at={dn} style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center" }}>
        <Marker progress={useProgress(dn + 4, 14)}>doanh nghiệp Việt phải lớn nhanh hơn</Marker>
      </Hand>
      <Source>Nguồn: Dân trí 29/01/2026 (World Bank, ADB: 65–70% giai đoạn 2011–2020; R&D 0,43% năm 2023; kinh tế số 14,02% năm 2025; mục tiêu 2030)</Source>
      <WordCaption />
      <Sfx name="but-chi.wav" at={share} duration={20} volume={0.28} />
      {["khoa học", "đổi mới sáng", "chuyển đổi"].map((w, i) => (
        <Sfx key={w} name={`buoc-${i + 1}.wav`} at={cue(w, 270 + i * 50) - 4} volume={0.4} />
      ))}
      <Sfx name="ke-thuoc.wav" at={rd} duration={30} volume={0.28} />
      <Sfx name="ke-thuoc.wav" at={ds} duration={30} volume={0.28} />
      <Sfx name="da-quang.wav" at={dn + 4} volume={0.35} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 9: Kết quả 2026: GDP quý 8,15 / 8,81 / 9,95, vạch mục tiêu 10%, 9 tháng 9,01%, CN–XD +12,5%, IIP +12,3%.          */
/* ----------------------------------------------------------------------------------------------------------------- */

const KetQua: React.FC = () => {
  const cue = useCue();
  const q = [
    { label: "quý 1", v: 8.15, at: cue("8,15", 70) },
    { label: "quý 2", v: 8.81, at: cue("8,81", 120) },
    { label: "quý 3", v: 9.95, at: cue("9,95", 170) },
  ];
  const nine = cue("9,01", 240);
  const target = cue("mục tiêu", 330);
  const H = 340;
  const k = H / 11;
  return (
    <Page n={9}>
      <Head kicker="Năm đầu tiên của kế hoạch" color={PAPER.green} size={92}>
        Kết quả
        <br />
        <Marker progress={useProgress(cue("hiện ra", 40), 14)}>hiện ra</Marker>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 90, width: 560 }}>
        <Sheet at={q[0].at - 8} rotate={-0.8} style={{ padding: "34px 24px 14px" }}>
          <Hand size={30} color={PAPER.inkSoft}>
            GDP 2026 (%)
          </Hand>
          <svg width={510} height={H + 50} viewBox={`0 0 510 ${H + 50}`} style={{ overflow: "visible" }}>
            {q.map((b, i) => {
              const g = useProgress(b.at, 14);
              const x = 30 + i * 160;
              const top = i === 2;
              return (
                <g key={b.label}>
                  <rect x={x} y={H - b.v * k * g} width={120} height={b.v * k * g} fill={top ? PAPER.green : PAPER.blue} opacity={0.82} rx={4} filter="url(#ink-line)" />
                  <text x={x + 60} y={H - b.v * k * g + 56} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={42} fill={PAPER.sheet} opacity={g}>
                    {b.v.toLocaleString("vi-VN")}
                  </text>
                  <text x={x + 60} y={H + 40} textAnchor="middle" fontFamily={PAPER.hand} fontSize={32} fill={PAPER.ink}>
                    {b.label}
                  </text>
                </g>
              );
            })}
            <InkPath d={`M10 ${H - 10 * k} L 500 ${H - 10 * k}`} progress={useProgress(target, 14)} color={PAPER.red} width={4} dash="12 9" />
            <text x={500} y={H - 10 * k - 14} textAnchor="end" fontFamily={PAPER.hand} fontSize={30} fill={PAPER.red} opacity={useProgress(target, 10)}>
              mục tiêu 10%
            </text>
          </svg>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 560, left: 680, width: 320 }}>
        <Sheet at={nine - 4} rotate={2.4} color={PAPER.sticky} tape={false} style={{ padding: "22px 24px" }}>
          <Hand size={34} color={PAPER.ink}>
            9 tháng
          </Hand>
          <Big size={76} color={PAPER.green}>
            9,01%
          </Big>
          <Hand size={28} color={PAPER.inkSoft} style={{ marginTop: 6 }}>
            cao hơn mọi năm từ 1997 (đỉnh cũ 8,54%)
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1010, left: 110, right: 70, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <Chip at={cue("công nghiệp và", 400)} kind="pro">công nghiệp, xây dựng +12,5%, đóng góp 51,57%</Chip>
        <Chip at={cue("sản xuất", 520)} kind="pro">sản xuất công nghiệp 9 tháng +12,3%</Chip>
        <Hand size={30} color={PAPER.inkSoft} at={cue("trước đại", 600)} style={{ marginLeft: 20 }}>
          mạnh nhất kể từ trước đại dịch (2019)
        </Hand>
      </div>
      <Source>Nguồn: Cục Thống kê, họp báo quý III/2026 (03/10/2026); so với các năm: World Bank, tự so sánh 9 tháng với cả năm</Source>
      <WordCaption />
      {q.map((b) => (
        <Sfx key={b.label} name="ke-thuoc.wav" at={b.at} duration={14} volume={0.3} />
      ))}
      <Sfx name="lat-the.wav" at={nine - 4} volume={0.45} />
      <Sfx name="but-chi.wav" at={target} duration={14} volume={0.3} />
      <Sfx name="lat-the.wav" at={cue("công nghiệp và", 400) - 2} volume={0.3} />
      <Sfx name="lat-the.wav" at={cue("sản xuất", 520) - 2} volume={0.3} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 10: Thương mại 11 tháng 1.137 tỷ USD; tháng 11 XK 65,32, NK 61,08; NK +39,5% > XK +31%; nhập siêu 7,81 tỷ.        */
/* ----------------------------------------------------------------------------------------------------------------- */

const ThuongMai: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const total = cue("1.137", 110);
  const nov = cue("65,32", 200);
  const imp = cue("39,5", 330);
  const exp = cue("31", 380);
  const deficit = cue("7,81", 470);
  const prev = cue("20,63", 560);
  const shake = useImpact(deficit, 14);
  const dim = interpolate(frame, [deficit + 5, deficit + 14], [1, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Page n={10}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Head kicker="Sức kéo năm nay" size={84}>
          Kỷ lục
          <br />
          <Marker progress={useProgress(total, 14)}>thương mại</Marker>
        </Head>
        <AbsoluteFill style={{ opacity: dim }}>
          <div style={{ position: "absolute", top: 480, left: 90, width: 900 }}>
            <Sheet at={total - 6} rotate={-0.8} style={{ padding: "30px 34px 24px" }}>
              <Hand size={34} color={PAPER.inkSoft}>
                Tổng xuất nhập khẩu 11 tháng 2026
              </Hand>
              <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
                <Big size={104}>1.137 tỷ USD</Big>
                <Big size={48} color={PAPER.green}>
                  +35%
                </Big>
              </div>
            </Sheet>
          </div>
          <div style={{ position: "absolute", top: 780, left: 90, right: 70 }}>
            <Hand size={34} color={PAPER.inkSoft} at={nov - 6}>
              Riêng tháng 11
            </Hand>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
              <HBar at={nov} label="xuất khẩu" value={65.32} max={70} text="65,32 tỷ" color={PAPER.green} width={460} labelWidth={190} />
              <HBar at={nov + 12} label="nhập khẩu" value={61.08} max={70} text="61,08 tỷ" color={PAPER.blue} width={460} labelWidth={190} />
            </div>
            <Hand size={36} color={PAPER.ink} at={cue("mỗi ngày", 270)} style={{ marginTop: 10, marginLeft: 208 }}>
              ≈ <Marker progress={useProgress(cue("mỗi ngày", 270) + 4, 10)}>2,18 tỷ USD xuất khẩu mỗi ngày</Marker>
            </Hand>
          </div>
          <div style={{ position: "absolute", top: 1100, left: 110, right: 70, display: "flex", gap: 40 }}>
            <div style={{ opacity: useProgress(imp - 4, 10) }}>
              <Hand size={34} color={PAPER.inkSoft}>
                nhập khẩu 11 tháng
              </Hand>
              <Big size={70} color={PAPER.red}>
                +39,5% ↑
              </Big>
            </div>
            <div style={{ opacity: useProgress(exp - 4, 10) }}>
              <Hand size={34} color={PAPER.inkSoft}>
                xuất khẩu 11 tháng
              </Hand>
              <Big size={70} color={PAPER.green}>
                +31% ↑
              </Big>
            </div>
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: dim }}>
        <Photo
          src={staticFile(`${DIR}/anh/tau-hai-phong.jpg`)}
          at={cue("cảng biển", 60)}
          width={380}
          height={220}
          rotate={3}
          focus="60% 60%"
          caption="Cảng Hải Phòng"
          style={{ left: 630, top: 165 }}
        />
        </AbsoluteFill>
        <Splatter at={deficit} color={PAPER.red} cx={540} cy={1130} seed={2} />
        <Stamp at={deficit} size={74} rotate={-5} style={{ left: 150, top: 1030, width: 780, whiteSpace: "nowrap" }}>
          NHẬP SIÊU 7,81 TỶ USD
          <div style={{ fontSize: 38, marginTop: 8 }}>11 tháng</div>
        </Stamp>
        <Hand size={38} color={PAPER.ink} at={prev} style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center" }}>
          cùng kỳ năm trước: <b style={{ color: PAPER.green }}>xuất siêu 20,63 tỷ</b>
        </Hand>
      </AbsoluteFill>
      <Source>Nguồn: Cục Thống kê 03/12/2026 (VietnamPlus, Thời báo Tài chính); 2,18 tỷ/ngày: tự tính 65,32 ÷ 30; ảnh: Nathan.cima, Wikimedia Commons, CC BY-SA 4.0</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={total - 6} volume={0.45} />
      <Sfx name="da-quang.wav" at={total} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={nov} duration={16} volume={0.3} />
      <Sfx name="ke-thuoc.wav" at={nov + 12} duration={16} volume={0.3} />
      <Sfx name="but-chi.wav" at={imp - 4} duration={12} volume={0.3} />
      <Sfx name="but-chi.wav" at={exp - 4} duration={12} volume={0.3} />
      <Sfx name="cop.wav" at={deficit + 4} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 11: Ai xuất khẩu: FDI 461,02 tỷ (81,6%, +37,3%), trong nước 103,66 tỷ (18,4%, +9%); cán cân theo khu vực, tự tính. */
/* ----------------------------------------------------------------------------------------------------------------- */

const Fdi: React.FC = () => {
  const cue = useCue();
  const fdi = cue("461", 120);
  const dom = cue("103,7", 260);
  const calc = cue("tính từ", 380);
  const pf = useProgress(fdi, 18);
  const pd = useProgress(dom, 14);
  return (
    <Page n={11}>
      <Head kicker="Tách theo người bán" size={92}>
        Ai đang
        <br />
        <Marker progress={useProgress(cue("xuất khẩu", 40), 14)}>xuất khẩu?</Marker>
      </Head>
      <div style={{ position: "absolute", top: 480, left: 90, width: 900 }}>
        <Sheet at={fdi - 8} rotate={0.6} style={{ padding: "34px 34px 26px" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Xuất khẩu 11 tháng 2026: 564,68 tỷ USD
          </Hand>
          <div style={{ display: "flex", height: 120, marginTop: 14, borderRadius: 8, overflow: "hidden", border: `3px solid ${PAPER.ink}` }}>
            <div style={{ width: `${81.6 * pf}%`, background: PAPER.red, opacity: 0.82, display: "flex", alignItems: "center", paddingLeft: 24 }}>
              <Big size={60} color={PAPER.sheet} style={{ opacity: pf }}>
                FDI 81,6%
              </Big>
            </div>
            <div style={{ width: `${18.4 * pd}%`, background: PAPER.green, opacity: 0.82 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
            <div style={{ opacity: pf }}>
              <Big size={52} color={PAPER.red}>
                461 tỷ
              </Big>
              <Hand size={32} color={PAPER.ink}>
                vốn nước ngoài, +37,3%
              </Hand>
            </div>
            <div style={{ opacity: pd, textAlign: "right" }}>
              <Big size={52} color={PAPER.green}>
                103,7 tỷ
              </Big>
              <Hand size={32} color={PAPER.ink}>
                doanh nghiệp Việt, <Marker progress={useProgress(cue("chỉ tăng", 300), 10)}>+9%</Marker>
              </Hand>
            </div>
          </div>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 960, left: 110, width: 860 }}>
        <Sheet at={calc - 4} rotate={-1.2} color={PAPER.sticky} tape={false} style={{ padding: "26px 34px" }}>
          <Hand size={34} color={PAPER.inkSoft}>
            Cán cân theo khu vực (tự tính: xuất − nhập)
          </Hand>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
            <div style={{ opacity: useProgress(cue("35", 420), 10) }}>
              <Hand size={34} color={PAPER.ink}>
                Khu vực FDI
              </Hand>
              <Big size={58} color={PAPER.green}>
                +34,9 tỷ
              </Big>
            </div>
            <div style={{ opacity: useProgress(cue("42,7", 480), 10), textAlign: "right" }}>
              <Hand size={34} color={PAPER.ink}>
                Doanh nghiệp trong nước
              </Hand>
              <Big size={58} color={PAPER.red}>
                −42,7 tỷ
              </Big>
            </div>
          </div>
        </Sheet>
      </div>
      <Source>Nguồn: Cục Thống kê 03/12/2026 (VietnamPlus, Thời báo Tài chính); cán cân: tự tính 461,02 − 426,12 và 103,66 − 146,37</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={fdi} duration={18} volume={0.3} />
      <Sfx name="ke-thuoc.wav" at={dom} duration={14} volume={0.3} />
      <Sfx name="da-quang.wav" at={cue("chỉ tăng", 300)} volume={0.35} />
      <Sfx name="lat-the.wav" at={calc - 4} volume={0.45} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 12: Nhập để làm hàng: 94% tư liệu sản xuất; máy tính, điện tử, linh kiện 161,6 tỷ (+68%, 8 tháng); nhập siêu 65,15. */
/* ----------------------------------------------------------------------------------------------------------------- */

const Chipset: React.FC<{ at: number; label: string }> = ({ at, label }) => {
  const p = usePop(at - 2, 13);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${p})`, opacity: Math.min(1, p * 2), width: 150 }}>
      <svg width={84} height={84} viewBox="0 0 84 84" style={{ overflow: "visible" }}>
        <rect x={16} y={16} width={52} height={52} rx={6} fill={PAPER.ink} opacity={0.86} filter="url(#ink-line)" />
        <rect x={30} y={30} width={24} height={24} rx={3} fill="#D9A93A" />
        {[24, 36, 48, 60].map((v) => (
          <path key={v} d={`M${v} 4 L ${v} 16 M${v} 68 L ${v} 80 M4 ${v} L 16 ${v} M68 ${v} L 80 ${v}`} stroke={PAPER.ink} strokeWidth={4} />
        ))}
      </svg>
      <Hand size={30} color={PAPER.ink} style={{ textAlign: "center" }}>
        {label}
      </Hand>
    </div>
  );
};

const NhapKhau: React.FC = () => {
  const cue = useCue();
  const tlsx = cue("94", 60);
  const big = cue("161,6", 260);
  const price = cue("giá chip", 520);
  const net = cue("65,15", 610);
  const parts = [
    { w: "chip", label: "chip" },
    { w: "bộ nhớ", label: "bộ nhớ" },
    { w: "bộ xử", label: "bộ xử lý" },
    { w: "màn hình", label: "màn hình" },
    { w: "bảng mạch", label: "bảng mạch" },
  ];
  return (
    <Page n={12}>
      <Head kicker="Không phải hàng tiêu dùng" size={92}>
        Nhập để
        <br />
        <Marker progress={useProgress(cue("sản xuất", 90), 14)}>làm hàng</Marker>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 110, right: 70, display: "flex", alignItems: "center", gap: 30, opacity: useProgress(tlsx - 4, 10) }}>
        <Big size={130} color={PAPER.blue}>
          94%
        </Big>
        <Hand size={38} color={PAPER.ink}>
          hàng nhập 11 tháng là
          <br />
          máy móc, nguyên liệu sản xuất
        </Hand>
      </div>
      <div style={{ position: "absolute", top: 670, left: 90, width: 900 }}>
        <Sheet at={big - 8} rotate={-0.6} style={{ padding: "30px 30px 22px" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Máy vi tính, điện tử và linh kiện, 8 tháng đầu năm
          </Hand>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <Big size={84}>161,6 tỷ USD</Big>
            <Big size={50} color={PAPER.red}>
              +68%
            </Big>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
            {parts.map((p, i) => (
              <Chipset key={p.w} at={cue(p.w, 360 + i * 25)} label={p.label} />
            ))}
          </div>
          <Hand size={30} color={PAPER.blue} at={cue("lắp ráp", 500)} style={{ marginTop: 8, textAlign: "center" }}>
            → lắp ráp rồi xuất khẩu (Bộ Công Thương)
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1170, left: 110, right: 70, display: "flex", alignItems: "center", gap: 26, flexWrap: "wrap" }}>
        <Chip at={price} kind="info" size={32}>một phần do giá chip, ổ cứng tăng</Chip>
      </div>
      <div style={{ position: "absolute", top: 1260, left: 150, right: 90, opacity: useProgress(net - 4, 10) }}>
        <div style={{ position: "relative", display: "inline-block", padding: "8px 30px" }}>
          <Hand size={44} color={PAPER.ink}>
            nhóm này nhập siêu <b style={{ color: PAPER.red }}>65,15 tỷ USD</b> (11 tháng)
          </Hand>
          <svg width={820} height={110} viewBox="0 0 820 110" style={{ position: "absolute", left: -10, top: -20, overflow: "visible" }}>
            <ellipse cx={410} cy={55} rx={420} ry={58} fill="none" stroke={PAPER.red} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - useProgress(net + 4, 14)} filter="url(#ink-line)" />
          </svg>
        </div>
      </div>
      <Source>Nguồn: Cục Thống kê 03/12/2026 (94,1%, 65,15 tỷ); Tạp chí Thuế Hải quan 10/09/2026 (161,63 tỷ, Bộ Công Thương); Báo Đầu tư 20/10/2026 (giá chip)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={tlsx - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={big - 8} volume={0.45} />
      {parts.map((p, i) => (
        <Sfx key={p.w} name="bop.wav" dir="mxh/lam-phat" at={cue(p.w, 360 + i * 25) - 2} volume={0.3} />
      ))}
      <Sfx name="lat-the.wav" at={price - 2} volume={0.35} />
      <Sfx name="khoanh.wav" at={net + 4} volume={0.5} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 13: Xưởng giữa chuỗi cung ứng: nhập siêu TQ 149,5, HQ 54,4 -> Việt Nam -> xuất siêu Mỹ 157,7, châu Âu 45,1.       */
/* ----------------------------------------------------------------------------------------------------------------- */

const Node: React.FC<{ x: number; y: number; label: string; at: number; color?: string; w?: number; flag: React.ComponentProps<typeof Flag>["c"]; below?: boolean }> = ({ x, y, label, at, color = PAPER.ink, w = 220, flag, below }) => {
  const p = usePop(at - 4, 13);
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - 44,
        width: w,
        height: 88,
        borderRadius: 14,
        border: `4px solid ${color}`,
        background: PAPER.sheet,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: PAPER.serif,
        fontWeight: 800,
        fontSize: 38,
        whiteSpace: "nowrap",
        color,
        transform: `scale(${p})`,
        opacity: Math.min(1, p * 2),
        boxShadow: "0 10px 16px -12px rgba(60,40,10,0.5)",
      }}
    >
      {label}
      <Flag c={flag} h={46} style={{ position: "absolute", left: "50%", marginLeft: -35, top: below ? 98 : -58 }} />
    </div>
  );
};

const Chuoi: React.FC = () => {
  const cue = useCue();
  const cn = cue("trung quốc", 90);
  const kr = cue("hàn quốc", 170);
  const us = cue("mỹ", 250);
  const eu = cue("châu âu", 320);
  const work = cue("xưởng", 380);
  const arrow = (d: string, at: number, color: string) => <InkPath d={d} progress={useProgress(at, 14)} color={color} width={7} />;
  const label = (x: number, y: number, text: string, at: number, color: string) => (
    <text x={x} y={y} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={40} fill={color} opacity={useProgress(at + 6, 10)} style={NUM}>
      {text}
    </text>
  );
  return (
    <Page n={13}>
      <Head kicker="Nối các dòng hàng" size={88}>
        Xưởng giữa
        <br />
        <Marker progress={useProgress(work + 6, 14)}>chuỗi cung ứng</Marker>
      </Head>
      <AbsoluteFill>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {arrow("M250 610 C 380 640, 420 760, 500 820", cn, PAPER.red)}
          {arrow("M250 1010 C 380 980, 420 900, 500 860", kr, PAPER.red)}
          {arrow("M600 820 C 680 760, 720 640, 830 610", us, PAPER.green)}
          {arrow("M600 860 C 680 900, 720 980, 830 1010", eu, PAPER.green)}
          {label(330, 760, "149,5", cn, PAPER.red)}
          {label(330, 940, "54,4", kr, PAPER.red)}
          {label(750, 760, "157,7", us, PAPER.green)}
          {label(750, 940, "45,1", eu, PAPER.green)}
        </svg>
        <Node x={215} y={560} label="Trung Quốc" at={cn} w={250} flag="cn" />
        <Node x={215} y={1060} label="Hàn Quốc" at={kr} w={250} flag="kr" below />
        <Node x={545} y={840} label="Việt Nam" at={cn - 20} color={PAPER.blue} w={230} flag="vn" />
        <Node x={890} y={560} label="Mỹ" at={us} w={180} flag="us" />
        <Node x={890} y={1060} label="châu Âu" at={eu} w={200} flag="eu" below />
        <Hand size={32} color={PAPER.red} at={cn} style={{ position: "absolute", top: 1170, left: 80, width: 300, textAlign: "center" }}>
          nhập siêu linh kiện, tỷ USD
        </Hand>
        <Hand size={32} color={PAPER.green} at={us} style={{ position: "absolute", top: 1170, left: 700, width: 300, textAlign: "center" }}>
          xuất siêu thành phẩm, tỷ USD
        </Hand>
      </AbsoluteFill>
      <Hand size={40} color={PAPER.ink} at={cue("nhận linh", 430)} style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center" }}>
        châu Á → Việt Nam lắp ráp → phương Tây
      </Hand>
      <Source>Nguồn: Cục Thống kê 03/12/2026, cán cân 11 tháng 2026 (VietnamPlus, Thời báo Tài chính)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={cn - 24} volume={0.4} />
      {[cn, kr, us, eu].map((a) => (
        <Sfx key={a} name="but-chi.wav" at={a} duration={14} volume={0.3} />
      ))}
      <Sfx name="da-quang.wav" at={work + 6} volume={0.4} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 14: Giữ lại bao nhiêu: GDP = giá trị tạo thêm; giá trị nước ngoài trong xuất khẩu 36% -> 48% (OECD); quý 3.         */
/* ----------------------------------------------------------------------------------------------------------------- */

const GiuLai: React.FC = () => {
  const cue = useCue();
  const gdp = cue("gdp", 90);
  const a = cue("một phần ba", 260);
  const b = cue("một nửa", 290);
  const q3 = cue("quý 3", 330);
  return (
    <Page n={14}>
      <Head kicker="Kim ngạch nghìn tỷ đô" size={92}>
        Giữ lại
        <br />
        <Marker progress={useProgress(cue("giữ lại", 20), 14)}>bao nhiêu?</Marker>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 110, width: 860 }}>
        <Sheet at={gdp - 6} rotate={-1.4} color={PAPER.sticky} tape={false} style={{ padding: "24px 34px", textAlign: "center" }}>
          <Hand size={46} color={PAPER.ink}>
            GDP = <Marker progress={useProgress(gdp + 6, 12)}>giá trị tạo thêm</Marker>
          </Hand>
          <Hand size={36} color={PAPER.red}>
            không phải doanh thu
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 720, left: 90, width: 900 }}>
        <Sheet at={a - 30} rotate={0.6} style={{ padding: "30px 30px 26px" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Phần giá trị đến từ nước ngoài trong hàng xuất khẩu (OECD)
          </Hand>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
            <HBar at={a} label="2005" value={36} max={60} text="36%" color={PAPER.inkSoft} width={520} labelWidth={110} />
            <HBar at={b} label="2020" value={48} max={60} text="48%" color={PAPER.red} width={520} labelWidth={110} />
          </div>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1060, left: 110, right: 70 }}>
        <Hand size={34} color={PAPER.inkSoft} at={q3}>
          Quý 3/2026, sức đẩy đến nhiều từ trong nước:
        </Hand>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10 }}>
          <Chip at={cue("nhập khẩu còn", 360)} size={30}>nhập khẩu +28,8% &gt; xuất khẩu +23,3%</Chip>
          <Chip at={cue("21,4", 430)} kind="pro" size={30}>tích lũy tài sản +21,4%</Chip>
          <Chip at={cue("tiêu dùng", 470)} kind="pro" size={30}>tiêu dùng +9,0%</Chip>
        </div>
      </div>
      <Source>Nguồn: OECD TiVA qua Vietstock 04/11/2026 (PGS Trương Quang Thông); Cục Thống kê 03/10/2026 (sử dụng GDP quý III)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={gdp - 6} volume={0.45} />
      <Sfx name="da-quang.wav" at={gdp + 6} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={a} duration={16} volume={0.3} />
      <Sfx name="ke-thuoc.wav" at={b} duration={16} volume={0.3} />
      <Sfx name="lat-the.wav" at={cue("21,4", 430) - 2} volume={0.3} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 15: Rủi ro 1, bên ngoài: Mỹ 179 tỷ (31,7%), thuế 20% và 40% (2025), Tòa án Tối cao bác (2/2026), chu kỳ chip.     */
/* ----------------------------------------------------------------------------------------------------------------- */

const Step: React.FC<{ at: number; when: string; color: string; children: React.ReactNode }> = ({ at, when, color, children }) => {
  const p = useProgress(at - 4, 10);
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "center", opacity: p, transform: `translateX(${(1 - p) * 30}px)` }}>
      <Hand size={30} color={color} style={{ width: 160, flexShrink: 0, ...NUM }}>
        {when}
      </Hand>
      <div style={{ flex: 1 }}>
        <Sheet at={at - 4} rotate={0} tape={false} style={{ padding: "10px 20px", borderLeft: `6px solid ${color}` }}>
          {children}
        </Sheet>
      </div>
    </div>
  );
};

const RuiRo1: React.FC = () => {
  const cue = useCue();
  const us = cue("179", 120);
  const change = cue("đổi liên", 230);
  const y25 = cue("năm ngoái", 270);
  const court = cue("tòa án", 380);
  const glob = cue("toàn cầu", 480);
  const s301 = cue("tháng 7", 540);
  const prop = cue("đề xuất", 640);
  const chip = cue("chu kỳ", 740);
  return (
    <Page n={15}>
      <Head kicker="Rủi ro 1 · bên ngoài" size={92}>
        <Marker progress={useProgress(cue("phụ thuộc", 60), 14)}>Phụ thuộc</Marker>
        <br />
        bên ngoài
      </Head>
      <div style={{ position: "absolute", top: 460, left: 110, right: 70, display: "flex", alignItems: "center", gap: 26, opacity: useProgress(us - 4, 10) }}>
        <Flag c="us" h={70} style={{ transform: "rotate(-3deg)" }} />
        <Big size={110} color={PAPER.red}>
          31,7%
        </Big>
        <Hand size={36} color={PAPER.ink}>
          xuất khẩu đi Mỹ
          <br />
          179 tỷ USD trong 11 tháng
        </Hand>
      </div>
      <Hand size={36} color={PAPER.inkSoft} at={change} style={{ position: "absolute", top: 640, left: 140 }}>
        Thuế Mỹ với hàng Việt Nam đổi liên tục:
      </Hand>
      <div style={{ position: "absolute", top: 705, left: 140, right: 60, display: "flex", flexDirection: "column", gap: 12 }}>
        <Step at={y25} when="7/2025" color={PAPER.red}>
          <Hand size={31} color={PAPER.ink} style={NUM}>
            tuyên bố thuế 20%, hàng trung chuyển 40%
          </Hand>
        </Step>
        <Step at={court} when="20/2/2026" color={PAPER.blue}>
          <Hand size={31} color={PAPER.ink}>
            Tòa án Tối cao: không được dùng luật khẩn cấp để áp thuế
          </Hand>
        </Step>
        <Step at={glob} when="24/2/2026" color={PAPER.red}>
          <Hand size={31} color={PAPER.ink} style={NUM}>
            thuế toàn cầu 10%, tạm thời 150 ngày
          </Hand>
        </Step>
        <Step at={s301} when="24/7/2026" color={PAPER.red}>
          <Hand size={31} color={PAPER.ink} style={NUM}>
            thêm 12,5% sau một cuộc điều tra thương mại
          </Hand>
        </Step>
        <Step at={prop} when="25/11/2026" color={PAPER.red}>
          <Hand size={31} color={PAPER.ink} style={NUM}>
            đề xuất tới <b style={{ color: PAPER.red }}>35%</b>, chưa áp dụng
          </Hand>
        </Step>
      </div>
      <div style={{ position: "absolute", top: 1250, left: 110, right: 70 }}>
        <Chip at={chip} size={32}>chu kỳ chip, điện tử đảo chiều → xuất khẩu FDI chậm lại</Chip>
      </div>
      <Source>Nguồn: Cục Thống kê 03/12/2026; VnEconomy 03/07/2025, 25/02/2026; Vietnam Briefing 26/7/2026; Airlift USA tổng hợp USTR 12/2026; 31,7%: tự tính</Source>
      <WordCaption />
      <Sfx name="da-quang.wav" at={cue("phụ thuộc", 60)} volume={0.35} />
      <Sfx name="lat-the.wav" at={us - 4} volume={0.4} />
      {[y25, court, glob, s301, prop].map((a, i) => (
        <Sfx key={a} name={`buoc-${(i % 3) + 1}.wav`} at={a - 4} volume={0.4} />
      ))}
      <Sfx name="khoanh.wav" at={prop + 6} volume={0.4} />
      <Sfx name="lat-the.wav" at={chip - 2} volume={0.35} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 16: Rủi ro 2, trong nước: tín dụng 21,2 triệu tỷ (+14,4%) ≈ 155% GDP; lạm phát 4,44% so với 3,31%; DN Việt +9%.   */
/* ----------------------------------------------------------------------------------------------------------------- */

const CREDIT: [string, number][] = [
  ["2016", 18.25],
  ["2017", 18.28],
  ["2018", 13.89],
  ["2019", 13.65],
  ["2020", 12.13],
  ["2021", 13.6],
  ["2022", 14.5],
  ["2023", 13.71],
  ["2024", 15.08],
  ["2025", 19.01],
  ["11T/26", 14.4],
];

const RuiRo2: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const credit = cue("21,2", 110);
  const gdp = cue("155", 210);
  const loan = cue("vốn vay", 270);
  const press = cue("sức ép", 330);
  const cpi = cue("4,44", 450);
  const old = cue("3,31", 510);
  const dn = cue("doanh nghiệp trong", 560);
  const H = 170;
  const k = H / 20;
  const step = 76;
  return (
    <Page n={16}>
      <Head kicker="Rủi ro 2 · trong nước" size={92}>
        <Marker progress={useProgress(cue("tiền và", 50), 14)}>Tiền và giá</Marker>
      </Head>
      <div style={{ position: "absolute", top: 400, left: 70, width: 940 }}>
        <Sheet at={credit - 8} rotate={-0.6} style={{ padding: "28px 30px 14px" }}>
          <Hand size={32} color={PAPER.inkSoft}>
            Dư nợ tín dụng cuối tháng 11/2026
          </Hand>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, flexWrap: "wrap" }}>
            <Big size={64}>21,2 triệu tỷ đồng</Big>
            <Big size={42} color={PAPER.red}>
              +14,4%
            </Big>
            <Hand size={36} color={PAPER.ink} style={{ opacity: useProgress(gdp - 4, 10) }}>
              ≈ <Marker progress={useProgress(gdp + 4, 12)}><b style={{ color: PAPER.red, fontFamily: PAPER.serif, fontSize: 52 }}>155% GDP</b></Marker>
            </Hand>
          </div>
          <Hand size={28} color={PAPER.inkSoft} style={{ marginTop: 10 }}>
            Tín dụng tăng mỗi năm (%, cuối năm so với cuối năm trước)
          </Hand>
          <svg width={880} height={H + 96} viewBox={`0 0 880 ${H + 96}`} style={{ overflow: "visible" }}>
            <g transform="translate(14 60)">
              {CREDIT.map(([yr, v], i) => {
                const g = interpolate(frame, [credit + i * 3, credit + i * 3 + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                const last = i === CREDIT.length - 1;
                const top = yr === "2025";
                const color = top && frame >= loan ? PAPER.red : last ? PAPER.blue : PAPER.inkSoft;
                const x = i * step;
                return (
                  <g key={yr} opacity={g > 0 ? 1 : 0}>
                    <rect x={x} y={H - v * k * g} width={50} height={v * k * g} fill={color} opacity={last ? 0.55 : 0.85} rx={3} filter="url(#ink-line)" strokeDasharray={last ? "6 5" : undefined} stroke={last ? PAPER.blue : "none"} strokeWidth={3} />
                    <text x={x + 25} y={H - v * k * g - 10} textAnchor="middle" fontFamily={PAPER.hand} fontSize={25} fill={color} opacity={g} style={NUM}>
                      {v.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                    </text>
                    <text x={x + 25} y={H + 30} textAnchor="middle" fontFamily={PAPER.hand} fontSize={yr.length > 4 ? 21 : 24} fill={PAPER.inkSoft}>
                      {yr}
                    </text>
                  </g>
                );
              })}
              <text x={9 * step - 14} y={-18} textAnchor="end" fontFamily={PAPER.hand} fontSize={27} fill={PAPER.red} opacity={useProgress(loan, 10)}>
                2025: cao nhất 10 năm →
              </text>
            </g>
          </svg>
        </Sheet>
      </div>
      <Hand size={34} color={PAPER.red} at={press} style={{ position: "absolute", top: 990, left: 140, right: 80 }}>
        mục tiêu 10% → thêm sức ép bơm vốn
      </Hand>
      <div style={{ position: "absolute", top: 1050, left: 90, right: 70 }}>
        <Hand size={32} color={PAPER.inkSoft} at={cpi - 6}>
          Lạm phát bình quân
        </Hand>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
          <HBar at={old} label="năm 2025" value={3.31} max={5} text="3,31%" color={PAPER.inkSoft} width={480} labelWidth={220} />
          <HBar at={cpi} label="11 tháng 2026" value={4.44} max={5} text="4,44%" color={PAPER.red} width={480} labelWidth={220} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1255, left: 100 }}>
        <Chip at={dn} size={30}>doanh nghiệp Việt: xuất khẩu chỉ +9%</Chip>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 560, width: 450 }}>
        <Sheet at={dn + 10} rotate={2} color={PAPER.sticky} tape={false} style={{ padding: "10px 20px" }}>
          <Hand size={25} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
            Quan điểm cá nhân, không phải khuyến nghị
          </Hand>
        </Sheet>
      </div>
      <Source>Nguồn: NHNN qua Thời báo Tài chính 07/12/2026 và báo chí các năm (tín dụng); Cục Thống kê 03/12/2026; World Bank (CPI 2025)</Source>
      <WordCaption />
      <Sfx name="da-quang.wav" at={cue("tiền và", 50)} volume={0.35} />
      <Sfx name="lat-the.wav" at={credit - 8} volume={0.45} />
      <Sfx name="ke-thuoc.wav" at={credit} duration={36} volume={0.28} />
      <Sfx name="da-quang.wav" at={gdp + 4} volume={0.4} />
      <Sfx name="khoanh.wav" at={loan} volume={0.35} />
      <Sfx name="but-chi.wav" at={press} duration={14} volume={0.3} />
      <Sfx name="ke-thuoc.wav" at={old} duration={16} volume={0.3} />
      <Sfx name="ke-thuoc.wav" at={cpi} duration={16} volume={0.3} />
      <Sfx name="lat-the.wav" at={dn - 2} volume={0.35} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */
/* Trang 17: Kết: thành tựu năm nay, động cơ hiện tại, ba hướng đi, câu hỏi mở.                                         */
/* ----------------------------------------------------------------------------------------------------------------- */

const Check: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const p = useProgress(at, 10);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: Math.min(1, p * 2) }}>
      <svg width={44} height={44} viewBox="0 0 64 64" style={{ flexShrink: 0, overflow: "visible" }}>
        <InkPath d="M14 34 L 27 46 L 50 18" progress={p} color={PAPER.green} width={8} />
      </svg>
      <Hand size={32} color={PAPER.ink} style={NUM}>
        {children}
      </Hand>
    </div>
  );
};

const Ket: React.FC = () => {
  const cue = useCue();
  const done1 = cue("chín tháng", 90);
  const done2 = cue("1.100", 150);
  const done3 = cue("nhà máy", 200);
  const engine = cue("động cơ", 270);
  const d1 = cue("lớn lên", 390);
  const d2 = cue("thêm nhiều", 520);
  const d3 = cue("năng suất", 640);
  const q = cue("theo bạn", 740);
  return (
    <Page n={17}>
      <Head kicker="Bốn mươi năm sau Đổi Mới" size={84}>
        Giàu lên
        <br />
        <Marker progress={useProgress(cue("chín tháng", 90) - 20, 14)}>trước khi già đi</Marker>
      </Head>
      <div style={{ position: "absolute", top: 470, left: 90, display: "flex", gap: 24 }}>
        <div style={{ width: 470 }}>
          <Sheet at={done1 - 6} rotate={-1.2} style={{ padding: "26px 24px 20px" }}>
            <Hand size={30} color={PAPER.green}>
              Năm nay đạt được
            </Hand>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 6 }}>
              <Check at={done1}>9 tháng tăng 9,01%</Check>
              <Check at={done2}>XNK vượt 1.100 tỷ USD</Check>
              <Check at={done3}>công nghiệp mạnh nhất từ trước đại dịch</Check>
            </div>
          </Sheet>
        </div>
        <div style={{ width: 400 }}>
          <Sheet at={engine - 6} rotate={1.4} style={{ padding: "26px 24px 20px" }}>
            <Hand size={30} color={PAPER.red}>
              Động cơ chính vẫn là
            </Hand>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
              <Chip at={cue("khu vực fdi", 290)} size={30}>khu vực FDI</Chip>
              <Chip at={cue("linh kiện", 310)} size={30}>linh kiện nhập khẩu</Chip>
              <Chip at={cue("thị trường mỹ", 330)} size={30}>thị trường Mỹ <Flag c="us" h={24} /></Chip>
            </div>
          </Sheet>
        </div>
      </div>
      <div style={{ position: "absolute", top: 870, left: 120, right: 80, display: "flex", flexDirection: "column", gap: 20 }}>
        <Reason at={d1} n={1} color={PAPER.green} title="Lớn lên cùng FDI" note="doanh nghiệp Việt tự làm nhiều linh kiện hơn (mục tiêu nội địa hóa 40–45%)" />
        <Reason at={d2} n={2} color={PAPER.green} title="Thêm nhiều thị trường" note="không phụ thuộc một khách hàng lớn" />
        <Reason at={d3} n={3} color={PAPER.green} title="Năng suất, công nghệ" note="thay vì chỉ dựa vào vốn vay" />
      </div>
      <div style={{ position: "absolute", top: 1240, left: 110, width: 860 }}>
        <Sheet at={q - 4} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "20px 30px", textAlign: "center" }}>
          <Hand size={40} color={PAPER.ink}>
            Điều gì sẽ quyết định Việt Nam giữ được tốc độ ấy?
          </Hand>
          <Hand size={34} color={PAPER.blue} at={cue("bình luận", 820)}>
            <Marker progress={useProgress(cue("bình luận", 820) + 4, 12)}>Bình luận suy nghĩ của bạn</Marker> ↓
          </Hand>
        </Sheet>
      </div>
      <Source at={q}>Quan điểm cá nhân, không phải khuyến nghị · Nội địa hóa 40–45%: Nghị quyết 25/2026/QH16 (VietnamPlus) · Giọng đọc AI</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={done1 - 6} volume={0.4} />
      {[done1, done2, done3].map((a) => (
        <Sfx key={a} name="but-chi.wav" at={a} duration={10} volume={0.3} />
      ))}
      <Sfx name="lat-the.wav" at={engine - 6} volume={0.4} />
      {[d1, d2, d3].map((a, i) => (
        <Sfx key={`d${a}`} name={`buoc-${i + 1}.wav`} at={a - 4} volume={0.4} />
      ))}
      <Sfx name="ting.wav" at={q} volume={0.6} />
    </Page>
  );
};

/* ----------------------------------------------------------------------------------------------------------------- */

const SCENES: Record<KinhTeScene, React.FC> = {
  hook: Hook,
  baocap: BaoCap,
  hauqua: HauQua,
  doimoi: DoiMoi,
  bonthapky: BonThapKy,
  muctieu: MucTieu,
  chaydua: ChayDua,
  dongluc: DongLuc,
  ketqua: KetQua,
  thuongmai: ThuongMai,
  fdi: Fdi,
  nhapkhau: NhapKhau,
  chuoi: Chuoi,
  giulai: GiuLai,
  ruiro1: RuiRo1,
  ruiro2: RuiRo2,
  ket: Ket,
};

export const KinhTePreview: React.FC<KinhTePreviewProps> = ({ scene }) => {
  const Scene = SCENES[scene];
  return <Scene />;
};

/** Khung chồng lên nhau khi lật trang; khung giữ lại sau lời đọc. */
const TURN = 12;
const TAIL: Partial<Record<KinhTeScene, number>> = { ket: 90, hook: 20, hauqua: 24, thuongmai: 20, chaydua: 20 };

type LoadedScene = { key: KinhTeScene; audio: string; words: WordTiming[]; frames: number };
export type KinhTeVideoProps = { scenes: LoadedScene[] | null };

export const calculateKinhTeMetadata: CalculateMetadataFunction<KinhTeVideoProps> = async () => {
  const scenes: LoadedScene[] = [];
  for (const [i, key] of ORDER.entries()) {
    const audio = staticFile(`${DIR}/scene${i + 1}.mp3`);
    const seconds = await getAudioDurationInSeconds(audio);
    const res = await fetch(staticFile(`${DIR}/scene${i + 1}.json`));
    const words = ((await res.json()) as WordTiming[]).filter((w) => w.text.trim());
    const frames = Math.ceil(seconds * PAPER.fps) + (TAIL[key] ?? 16);
    scenes.push({ key, audio, words, frames });
  }
  const total = scenes.reduce((sum, s) => sum + s.frames, 0) - TURN * (scenes.length - 1);
  return { durationInFrames: total, props: { scenes } };
};

/** Trang mới lật vào từ mép trái như lật sổ. */
const PageTurn: React.FC<{ children: React.ReactNode; first: boolean }> = ({ children, first }) => {
  const frame = useCurrentFrame();
  const t = first ? 1 : interpolate(frame, [0, TURN], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 2) });
  if (t >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ perspective: 2600 }}>
      <AbsoluteFill style={{ transformOrigin: "left center", transform: `rotateY(${(1 - t) * -88}deg)`, boxShadow: `${-30 * (1 - t)}px 0 60px rgba(40,25,5,${0.45 * (1 - t)})` }}>
        {children}
        <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(40,25,5,${0.35 * (1 - t)}), transparent 60%)` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const KinhTeVideo: React.FC<KinhTeVideoProps> = ({ scenes }) => {
  if (!scenes) return null;
  let from = 0;
  return (
    <AbsoluteFill style={{ background: PAPER.paper }}>
      {scenes.map((s, i) => {
        const Scene = SCENES[s.key];
        const start = from;
        from += s.frames - TURN;
        return (
          <Sequence key={s.key} from={start} durationInFrames={s.frames}>
            <PageTurn first={i === 0}>
              <SceneTimingProvider value={{ words: s.words, offset: 0 }}>
                <Scene />
              </SceneTimingProvider>
            </PageTurn>
            <Html5Audio src={s.audio} />
            {i > 0 ? <Sfx name="lat-trang.wav" at={0} volume={0.5} /> : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
