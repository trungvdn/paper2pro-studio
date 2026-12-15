import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, Sheet, Stamp, useImpact } from "../../paper/kit";
import { Sfx, WordCaption, useCue } from "../../paper/scene";
import { Chip, makeSeries } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";
import {
  BondIcon,
  CalendarFlip,
  Checklist,
  CommentBubble,
  Envelope,
  ExampleTag,
  HouseIcon,
  Hourglass,
  MinhCard,
  MoneyCols,
  NextEpisode,
  Piggy,
  RangeStrip,
  SaveCard,
  SplitBar,
  Thought,
  TowerIcon,
  useCounter,
} from "./s1story";
import { GoldBar } from "./dola/kit";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 4: Nhà đất (7 trang, khoảng 85 giây, TikTok). Bản đầu tiên theo khuôn Viral
 * Financial Storytelling (`templates/seri1-viral-story.md`): hook B "47 năm lương", Minh làm nhân vật chính, cú lật
 * lãi ưu đãi → thả nổi, thanh khoản, bài học đáng lưu, câu hỏi bình luận, chuyển sang Tập 5.
 * Kịch bản, số liệu, nguồn ở `scripts/mxh/s1-04-nha-dat/`. Căn hộ 2 tỷ của Minh là ví dụ tự đặt.
 *
 * `MXH-S1Tap4`: video. `MXH-S1Tap4-Mau`: từng trang không có giọng.
 */

const DIR = "mxh/s1-04-nha-dat";
const Page = makePage(4);

/* 1. Hook: 47 năm lương ---------------------------------------------------------------------------------------- */

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const start = cue("gần", 31);
  const years = cue("năm lương", 48);
  const flat = cue("căn hộ", 70);
  const why = cue("kiểu gì", 138);
  const shake = useImpact(why, 10);
  const n = useCounter(0, 47, start, Math.max(20, years - start + 10));
  const env = Math.round(n);
  const qp = useGrow(why - 4, 10);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        {/* 47 phong bì lương xếp lưới, đếm theo số năm */}
        <div style={{ position: "absolute", top: 150, left: 90, width: 560, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Array.from({ length: 47 }).map((_, i) => (
            <div key={i} style={{ opacity: i < env ? 1 : 0.12, transform: `rotate(${(i % 3) - 1}deg)` }}>
              <Envelope width={60} color={i < env ? PAPER.sheet : "#E4DCC8"} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 560, left: 90, width: 560 }}>
          <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 190, lineHeight: 0.9, color: PAPER.red, fontVariantNumeric: "tabular-nums" }}>{env}</div>
          <Hand size={46} color={PAPER.ink}>
            năm lương, không ăn không tiêu
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 160, left: 690, opacity: fade(frame, flat - 8, 10), transform: `translateY(${(1 - fade(frame, flat - 8, 10)) * 40}px)` }}>
          <TowerIcon width={210} lit={useGrow(flat, 30)} />
          <Hand size={34} color={PAPER.inkSoft} style={{ textAlign: "center", width: 210 }}>
            căn hộ 60 m²
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 640, left: 740, fontFamily: PAPER.serif, fontWeight: 900, fontSize: 260, color: PAPER.red, opacity: qp, transform: `rotate(10deg) translateY(${(1 - qp) * 40}px)`, textShadow: "0 6px 0 rgba(251,247,238,0.9)" }}>
          ?
        </div>
        <TitleBand top={990} size={64}>
          47 năm lương
          <br />
          cho một căn hộ Hà Nội?
        </TitleBand>
      </AbsoluteFill>
      <Hand size={25} color={PAPER.inkSoft} style={{ position: "absolute", top: 1365, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.2 }}>
        Tự tính: 60 m² × 86 triệu/m² (giá sơ cấp Hà Nội Q3/2026, CBRE) ÷ lương bình quân cả nước 9,2 triệu/tháng (Cục Thống kê)
      </Hand>
      <AbsoluteFill style={{ transform: "translateY(-260px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="cop.wav" at={why} volume={0.4} />
    </Page>
  );
};

/* 2. Kế hoạch của Minh ----------------------------------------------------------------------------------------- */

const KeHoach: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const minh = cue("minh", 39);
  const save = cue("sáu trăm", 69);
  const house = cue("hai tỷ", 123);
  const loan = cue("cứ vay", 194);
  const promise = cue("tiền thuê sẽ", 251);
  const s = useDrift(1, 1.03, 300);
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Nhiều người chọn vay" size={84}>
          Kế hoạch của Minh
        </Top>
        <MinhCard beats={[{ at: minh, asset: "thac_mac" }, { at: house, asset: "vui" }, { at: promise, asset: "y_tuong" }]} x={100} y={360} width={290} rotate={-3} />
        <div style={{ position: "absolute", top: 360, left: 450, opacity: fade(frame, save - 6), transform: `scale(${0.8 + 0.2 * useGrow(save - 6, 12)})` }}>
          <Piggy width={220} text="600 tr" />
          <Hand size={30} color={PAPER.inkSoft} style={{ width: 220, textAlign: "center" }}>
            cả nhà gom góp
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 340, left: 690, opacity: fade(frame, house - 6), transform: `translateY(${(1 - useGrow(house - 6, 12)) * 30}px)` }}>
          <HouseIcon width={210} label="2 tỷ" />
        </div>
        <div style={{ position: "absolute", top: 720, left: 100, opacity: fade(frame, loan - 8) }}>
          <Hand size={34} color={PAPER.ink} style={{ marginBottom: 8 }}>
            Căn hộ 2 tỷ =
          </Hand>
          <SplitBar width={SAFE_R - 100} a={{ pct: 0.3, label: "600 tr", color: PAPER.green, at: loan - 6 }} b={{ label: "vay 1,4 tỷ (70%)", color: PAPER.red, at: loan + 4 }} />
        </div>
        <Thought at={promise} x={140} y={850} width={620} tail="left" color={PAPER.sticky}>
          <Hand size={36} color={PAPER.ink}>
            “Cho thuê, tiền thuê sẽ trả nợ giúp bạn”
          </Hand>
          <Hand size={26} color={PAPER.inkSoft}>
            lời môi giới
          </Hand>
        </Thought>
        <ExampleTag at={house} style={{ top: 290, left: 700 }} />
      </AbsoluteFill>
      <SafeSource>Nhân vật và số tiền của Minh là ví dụ tự đặt</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={save - 6} volume={0.3} />
      <Sfx name="lat-the.wav" at={house - 6} volume={0.3} />
    </Page>
  );
};

/* 3. Kỳ vọng: hai năm ưu đãi -------------------------------------------------------------------------------------- */

const KyVong: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const lai = cue("tiền lãi", 113);
  const thue = cue("tiền thuê", 163);
  const hut = cue("chỉ hụt", 194);
  const ok = cue("bù được", 247);
  const stop = cue("khựng lại", 325);
  const s = useDrift(1, 1.03, 360);
  const curl = useGrow(stop - 6, 12);
  const hutP = useGrow(hut, 12);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Minh lấy sổ ra tính" size={84}>
          Năm 1–2: ưu đãi 8%
        </Top>
        <MinhCard beats={[{ at: 0, asset: "laptop" }, { at: ok - 10, asset: "dong_y" }, { at: stop, asset: "ngac_nhien" }]} enter={2} x={600} y={350} width={290} rotate={3} />
        <Sheet at={lai - 8} rotate={-1.5} color={PAPER.sticky} style={{ position: "absolute", top: 360, left: 100, width: 460, padding: "18px 26px" }}>
          <Hand size={34} color={PAPER.ink} at={lai - 4}>
            Lãi: 1,4 tỷ × 8% ÷ 12
          </Hand>
          <Hand size={46} color={PAPER.red} at={lai + 10} style={{ fontWeight: 700 }}>
            ≈ 9,3 triệu/tháng
          </Hand>
          <Hand size={34} color={PAPER.ink} at={thue} style={{ marginTop: 10 }}>
            Tiền thuê:
          </Hand>
          <Hand size={46} color={PAPER.green} at={thue + 6} style={{ fontWeight: 700 }}>
            + 5 triệu/tháng
          </Hand>
          <div style={{ borderTop: `4px solid ${PAPER.ink}`, marginTop: 10, paddingTop: 6, opacity: hutP }}>
            <span style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 58, color: PAPER.red, fontVariantNumeric: "tabular-nums", border: `5px solid ${PAPER.red}`, borderRadius: 999, padding: "0 18px" }}>
              −4,3 triệu
            </span>
          </div>
        </Sheet>
        <div style={{ position: "absolute", top: 700, left: 600 }}>
          <MoneyCols
            max={20}
            height={220}
            colW={130}
            gap={40}
            font={30}
            cols={[
              { name: "thuê", segs: [{ v: 5, color: PAPER.green, at: thue }], total: "5" },
              { name: "lãi", segs: [{ v: 9.33, color: PAPER.red, at: lai + 8 }], total: "9,3" },
            ]}
          />
        </div>
        <Hand size={42} color={PAPER.green} at={ok - 6} style={{ position: "absolute", top: 820, left: 110, width: 420 }}>
          “Hụt chút, mình bù được!”
        </Hand>
        {/* góc giấy lật lên: sang trang sau */}
        <div
          style={{
            position: "absolute",
            right: -30,
            top: 900,
            width: 180 * curl,
            height: 180 * curl,
            background: `linear-gradient(225deg, ${PAPER.paper} 50%, #D9CFB8 50%)`,
            boxShadow: "-10px 10px 20px rgba(40,25,5,0.35)",
          }}
        />
        <ExampleTag at={lai} style={{ top: 270, left: 640 }} />
      </AbsoluteFill>
      <SafeSource>Lãi ưu đãi vay mua nhà phổ biến 6,5–9%/năm giai đoạn đầu (CafeF 15/10/2026). Thuê ≈ 3%/năm giá nhà (Batdongsan.com.vn, Báo Xây dựng 08/10/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="khoanh.wav" at={hut} volume={0.35} />
    </Page>
  );
};

/* 4. Cao trào: năm 3, thả nổi ------------------------------------------------------------------------------------- */

const CaoTrao: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const range = cue("từ mười", 125);
  const pick = cue("lấy mười", 176);
  const lai = cue("mười bốn", 222);
  const thue = cue("tiền thuê vẫn", 249);
  const hut = cue("hụt chín", 290);
  const goc = cue("tiền gốc", 365);
  const luong = cue("hai tháng", 451);
  const ratio = cue("gấp bốn", 621);
  const third = cue("hà nội", 525);
  const shake = useImpact(hut, 14);
  const stripOut = fade(frame, lai - 4, 10);
  const stampOut = fade(frame, third - 8, 10);
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Top kicker="Hết ưu đãi, lãi thả nổi" size={84}>
          Năm 3: hụt 9 triệu
        </Top>
        <div style={{ position: "absolute", top: 640, left: 600, transform: "rotate(4deg)", opacity: 1 - fade(frame, lai - 6, 8) }}>
          <CalendarFlip from="Năm 2" to="Năm 3" at={8} width={220} />
        </div>
        {/* dải lãi suất thả nổi của các ngân hàng */}
        <div style={{ position: "absolute", top: 370, left: 120, opacity: 1 - stripOut }}>
          <RangeStrip from={10} to={15} at={range} pick={12} pickAt={pick} width={760} label="Lãi thả nổi vay mua nhà, 10/2026" />
        </div>
        {/* tỷ lệ thuê / lãi vay thay chỗ dải lãi suất */}
        <div style={{ position: "absolute", top: 380, left: 100, width: SAFE_R - 100, textAlign: "center", opacity: fade(frame, third - 4, 10) }}>
          <Chip at={third} kind="info" size={38}>
            Thuê ≈ 3%/năm giá nhà
          </Chip>
          <div style={{ height: 14 }} />
          <Chip at={ratio - 4} kind="con" size={38}>
            Lãi vay 12% = gấp 4 lần
          </Chip>
        </div>
        <div style={{ position: "absolute", top: 560, left: 90 }}>
          <MoneyCols
            max={22}
            height={340}
            colW={170}
            gap={46}
            font={32}
            cols={[
              { name: "thuê", segs: [{ v: 5, color: PAPER.green, at: thue - 4, label: "5" }], total: "5 tr" },
              {
                name: "phải trả",
                segs: [
                  { v: 14, color: PAPER.red, at: lai, label: "lãi 14" },
                  { v: 5.83, color: "#8E2A22", at: goc - 6, label: "gốc 5,8" },
                ],
                total: frame >= goc ? "≈ 19,8 tr" : "14 tr",
                totalAt: lai + 10,
              },
            ]}
          />
        </div>
        {/* hai phong bì lương bình quân */}
        <div style={{ position: "absolute", top: 640, left: 560, opacity: fade(frame, luong - 6), transform: `translateX(${(1 - useGrow(luong - 6, 12)) * 60}px)` }}>
          <Envelope width={170} text="9,2 tr" />
          <div style={{ height: 10 }} />
          <Envelope width={170} text="9,2 tr" />
          <Hand size={32} color={PAPER.ink} style={{ width: 190, marginTop: 8 }}>
            2 tháng lương vẫn chưa đủ
          </Hand>
        </div>
        <MinhCard beats={[{ at: hut, asset: "lo_lang" }]} x={770} y={720} width={170} rotate={5} name={false} />
        <AbsoluteFill style={{ opacity: 1 - stampOut }}>
          <Stamp at={hut} size={84} rotate={-7} style={{ left: 150, top: 380, background: "rgba(251,247,238,0.92)" }}>
            −9 TRIỆU/THÁNG
          </Stamp>
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeSource>Lãi thả nổi 10–15%/năm (CafeF 15/10/2026). Thuê ≈ 3%/năm giá nhà ở Hà Nội (Báo Xây dựng 08/10/2026). Lương bình quân Q3/2026: 9,2 triệu (Cục Thống kê). Ví dụ tự đặt, gốc trả đều 20 năm, ân hạn gốc 2 năm đầu</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={hut} volume={0.45} />
      <Sfx name="lat-the.wav" at={luong - 6} volume={0.3} />
    </Page>
  );
};

/* 5. Thanh khoản ------------------------------------------------------------------------------------------------- */

const ThanhKhoan: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const slow = cue("thị trường", 51);
  const sold = cue("ba nghìn", 137);
  const less = cue("ít hơn", 183);
  const gold = cue("như vàng", 303);
  const s = useDrift(1, 1.03, 330);
  const g = useGrow(gold - 10, 16);
  const Row: React.FC<{ n: number; at: number; label: string; sub: string; color: string }> = ({ n, at, label, sub, color }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, opacity: fade(frame, at - 6) }}>
      <div style={{ width: 210 }}>
        <Hand size={36} color={PAPER.ink} style={{ fontWeight: 700 }}>
          {label}
        </Hand>
        <Hand size={28} color={PAPER.inkSoft}>
          {sub}
        </Hand>
      </div>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} style={{ opacity: i < n ? fade(frame, at + i * 2, 6) : 0.15 }}>
          <svg width={62} height={62} viewBox="0 0 60 60">
            <path d="M6 28 L 30 8 L 54 28 L 54 54 L 6 54 Z" fill={i < n ? color : "none"} stroke={PAPER.ink} strokeWidth={4} strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  );
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Hụt quá thì bán nhà?" size={80}>
          Nhà không bán trong một buổi sáng
        </Top>
        <div style={{ position: "absolute", top: 370, left: 120, transform: "rotate(-2deg)" }}>
          <HouseIcon width={220} sign="CẦN BÁN GẤP" />
        </div>
        <div style={{ position: "absolute", top: 400, left: 560, opacity: 1 - g }}>
          <Hourglass size={150} />
          <Hand size={34} color={PAPER.inkSoft} at={slow}>
            thị trường đang chậm
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 680, left: 100, display: "flex", flexDirection: "column", gap: 18 }}>
          <Row n={9} at={sold - 12} label="Q3/2025" sub="≈ 11.500 căn" color={PAPER.inkSoft} />
          <Row n={3} at={sold} label="Q3/2026" sub="≈ 3.900 căn" color={PAPER.red} />
        </div>
        <Stamp at={less} size={60} rotate={-6} style={{ left: 520, top: 860, background: "rgba(251,247,238,0.9)" }}>
          ít hơn ⅔
        </Stamp>
        {/* vàng bán trong ngày, nhà thì chờ */}
        <div style={{ position: "absolute", top: 420, left: 560 + g * 260, opacity: g * (1 - fade(frame, gold + 14, 10)), transform: `rotate(${g * 20}deg)` }}>
          <GoldBar width={180} />
          <Hand size={30} color={PAPER.ink}>
            bán trong ngày
          </Hand>
        </div>
        <Hand size={26} color={PAPER.inkSoft} at={less + 20} style={{ position: "absolute", top: 860, left: 100, width: 400 }}>
          Giá sơ cấp nội đô Q3/2026: 102 triệu/m², −6% so với Q2
        </Hand>
      </AbsoluteFill>
      <SafeSource>Căn hộ mới bán được ở Hà Nội Q3/2026: trên 3.900 căn, −66% so với cùng kỳ (CBRE, Thời báo Tài chính VN 16/10/2026). Q3/2025 tự tính ngược ≈ 11.500 căn</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={less} volume={0.35} />
      <Sfx name="vuot-giay.wav" at={gold - 10} volume={0.35} />
    </Page>
  );
};

/* 6. Bài học, ba câu hỏi, bình luận ------------------------------------------------------------------------------- */

const BaiHoc: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const lesson = cue("tài sản", 95);
  const ask = cue("hết ưu", 229);
  const q2 = cue("tiền thuê thật", 281);
  const q3 = cue("cần bán", 332);
  const you = cue("còn bạn", 398);
  const s = useDrift(1, 1.03, 520);
  const top = fade(frame, you - 8, 10);
  return (
    <Page n={6}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Minh chưa ký" size={84}>
          Bài học Minh ghi lại
        </Top>
        <div style={{ opacity: 1 - top }}>
          <MinhCard beats={[{ at: 0, asset: "quyet_tam" }, { at: lesson, asset: "y_tuong" }]} enter={2} x={110} y={330} width={230} rotate={-3} />
          <Sheet at={4} rotate={2} style={{ position: "absolute", top: 350, left: 420, width: 430, height: 230, padding: "20px 26px" }}>
            <Hand size={34} color={PAPER.ink}>
              HỢP ĐỒNG VAY
            </Hand>
            <div style={{ borderBottom: `3px solid ${PAPER.inkSoft}`, margin: "16px 0", width: "90%" }} />
            <div style={{ borderBottom: `3px solid ${PAPER.inkSoft}`, margin: "16px 0", width: "70%" }} />
            <Hand size={28} color={PAPER.inkSoft}>
              Chữ ký: ____________
            </Hand>
          </Sheet>
          <Stamp at={10} size={62} rotate={-9} color={PAPER.blue} style={{ left: 520, top: 450 }}>
            CHƯA KÝ
          </Stamp>
        </div>
        <div style={{ position: "absolute", top: 340, left: 110, opacity: top }}>
          <CommentBubble at={you}>Lương bao nhiêu thì bạn dám vay mua nhà?</CommentBubble>
        </div>
        <div style={{ position: "absolute", top: 620, left: 100 }}>
          <SaveCard at={lesson} size={50}>
            Tài sản lớn chưa chắc dòng tiền khỏe
          </SaveCard>
        </div>
        <div style={{ position: "absolute", top: 820, left: 110 }}>
          <Hand size={32} color={PAPER.red} at={ask - 20}>
            Trước khi vay, hỏi 3 câu:
          </Hand>
          <Checklist
            size={36}
            items={[
              { text: "Hết ưu đãi, mỗi tháng trả bao nhiêu?", at: ask },
              { text: "Tiền thuê thật được bao nhiêu?", at: q2 },
              { text: "Cần bán gấp thì mất bao lâu?", at: q3 },
            ]}
          />
        </div>
      </AbsoluteFill>
      <SafeSource>Quan điểm cá nhân, không phải khuyến nghị</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={10} volume={0.3} />
      <Sfx name="da-quang.wav" at={lesson + 8} volume={0.35} />
      <Sfx name="lat-the.wav" at={you - 4} volume={0.3} />
    </Page>
  );
};

/* 7. Chuyển tập --------------------------------------------------------------------------------------------------- */

const Tap5: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const meet = cue("hẹn bạn", 166);
  const follow = cue("follow", 200);
  const q = cue("điều gì", 141);
  const s = useDrift(1, 1.04, 260);
  return (
    <Page n={7}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Không đủ tiền mua nhà?" size={80}>
          Cho vay, lãi cao hơn?
        </Top>
        <NextEpisode
          meet={meet}
          follow={follow}
          ep={5}
          title="Trái phiếu"
          top={400}
          from={<HouseIcon width={260} />}
          to={
            <div style={{ position: "relative" }}>
              <BondIcon width={320} />
              <div style={{ position: "absolute", right: -60, top: -40, fontFamily: PAPER.serif, fontWeight: 900, fontSize: 130, color: PAPER.red, opacity: fade(frame, q - 4) }}>?</div>
            </div>
          }
        />
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: meet, asset: "vui" }]} enter={4} x={110} y={380} width={190} rotate={-4} name={false} />
        <div style={{ position: "absolute", top: 1000, left: 100, width: SAFE_R - 100, textAlign: "center", opacity: fade(frame, meet) }}>
          <Hand size={28} color={PAPER.inkSoft}>
            Giọng đọc AI · Nội dung giáo dục, không phải khuyến nghị đầu tư
          </Hand>
        </div>
      </AbsoluteFill>
      <SafeCaption />
    </Page>
  );
};

const ORDER = ["hook", "kehoach", "kyvong", "caotrao", "thanhkhoan", "baihoc", "tap5"];
const SCENES: Record<string, React.FC> = { hook: Hook, kehoach: KeHoach, kyvong: KyVong, caotrao: CaoTrao, thanhkhoan: ThanhKhoan, baihoc: BaiHoc, tap5: Tap5 };

const base = makeSeries(DIR, ORDER, SCENES, { hook: 10, kehoach: 14, kyvong: 16, caotrao: 18, thanhkhoan: 14, baihoc: 16, tap5: 45 });

/** Video kèm nhạc nền tự soạn (`scripts/mxh/s1-01-lam-phat/nhac_nen.py`), nằm dưới giọng đọc. */
const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
  </AbsoluteFill>
);

export const S1Tap4 = { ...base, Video };
