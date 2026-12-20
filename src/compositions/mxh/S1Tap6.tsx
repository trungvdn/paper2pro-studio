import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, useProgress } from "../../paper/kit";
import { Sfx, WordCaption, useCue } from "../../paper/scene";
import { Arrow, Big, Chip, GoldBar, Milestones, makeSeries } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { Bowl, FollowButton, SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";
import { BondIcon, Envelope, ExampleTag, HouseIcon, MinhCard, MoneyCols, Piggy, SaveCard, ShareIcon, Thought, useCounter } from "./s1story";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 6 (tập cuối): Cổ phiếu, Sổ tay giấy (11 trang, TikTok). Nghịch lý: chỉ số giảm 7%
 * mà nhiều người lỗ 30-40%. Minh là nhân vật minh họa, dựa trên chuyện một nhà đầu tư kể với Báo Pháp luật (12/2026), số
 * tiền tự đặt. Kịch bản, phép tính, nguồn ở `scripts/mxh/s1-06-co-phieu/`. Không nêu mã cổ phiếu. Cột, giá chạy thì để im.
 */

const DIR = "mxh/s1-06-co-phieu";
const Page = makePage(6);
const PAPER_BG = "rgba(251,247,238,0.92)";
const TAG = "Minh là nhân vật minh họa, dựa trên chuyện một nhà đầu tư kể với Báo Pháp luật (12/2026); số tiền tự đặt";

const BowlIcon: React.FC<{ width?: number }> = ({ width = 260 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={width} height={width * 0.86} viewBox="-100 -195 400 345" style={{ overflow: "visible" }}>
      <Bowl x={0} y={0} bob={Math.sin(frame / 12) * 4} />
    </svg>
  );
};

/* 1. Hook: chỉ số giảm nhẹ, tài khoản rơi sâu ------------------------------------------------------------------------ */

const FallCard: React.FC<{ title: string; rate: string; sub: string; color: string; bg: string; d: string; p: number }> = ({ title, rate, sub, color, bg, d, p }) => (
  <div style={{ width: 360, boxSizing: "border-box", background: bg, border: `5px solid ${PAPER.ink}`, borderRadius: 14, padding: "22px 10px 22px", textAlign: "center", boxShadow: "0 20px 30px -20px rgba(40,25,5,0.65)" }}>
    <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 40, color: PAPER.ink, whiteSpace: "nowrap" }}>{title}</div>
    <svg width={300} height={190} style={{ margin: "14px auto 0", display: "block", overflow: "visible" }}>
      <path d="M6 6 L 6 184 L 296 184" fill="none" stroke={PAPER.inkSoft} strokeWidth={4} />
      <InkPath d={d} progress={p} color={color} width={10} />
    </svg>
    <Big size={104} color={color}>
      {rate}
    </Big>
    <Hand size={36} color={PAPER.ink}>
      {sub}
    </Hand>
  </div>
);

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const ask = cue("vậy sao", 80);
  const deep = cue("lỗ tới", 100);
  const shake = useImpact(deep, 12);
  const pulse = 1 + 0.04 * Math.sin(frame / 6);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <div style={{ position: "absolute", top: 190, left: 105, transform: `rotate(-3deg) scale(${frame < ask ? pulse : 1})` }}>
          <FallCard title="CHỈ SỐ CHUNG" rate="−7%" sub="từ đầu năm 2026" color={PAPER.blue} bg="#E3ECF5" d="M14 40 L 70 30 L 130 52 L 190 44 L 240 62 L 290 58" p={1} />
        </div>
        <div style={{ position: "absolute", top: 190, left: 535, transform: `rotate(3deg) scale(${frame >= ask ? pulse : 1})` }}>
          <FallCard title="TÀI KHOẢN" rate="−40%" sub="của nhiều người" color={PAPER.red} bg={PAPER.sheet} d="M14 24 L 60 44 L 100 34 L 150 96 L 190 88 L 235 150 L 290 170" p={0.35 + 0.65 * useGrow(6, Math.max(20, deep - 6))} />
        </div>
        <Stamp at={deep} size={150} rotate={-8} style={{ left: 455, top: 735, border: "none", padding: 0 }}>
          ?
        </Stamp>
        <TitleBand top={930} size={60}>
          Chứng khoán giảm 7%,
          <br />
          sao nhiều người lỗ tới 40%?
        </TitleBand>
      </AbsoluteFill>
      <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1375, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.25 }}>
        VN-Index đến 16/12/2026 (CafeF, VOV). Lỗ 30% đến gần 50%: ghi nhận của Báo Pháp luật 12/12/2026, không phải khảo sát. Đường vẽ minh họa
      </Hand>
      <AbsoluteFill style={{ transform: "translateY(-240px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="cop.wav" at={deep} volume={0.45} />
    </Page>
  );
};

/* 2. Minh muốn làm chủ ----------------------------------------------------------------------------------------------- */

const LamChu: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const lend = cue("không muốn", 60);
  const own = cue("muốn làm", 100);
  const money = cue("100 triệu", 190);
  const buy = cue("đi mua", 210);
  const def = cue("cổ phiếu là", 240);
  const few = cue("vài trăm", 320);
  const holder = cue("cổ đông", 370);
  const boss = cue("người chủ", 400);
  const s = useDrift(1, 1.03, 450);
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Đầu năm 2026, sau vụ trái phiếu" size={84}>
          Minh làm chủ
        </Top>
        <MinhCard beats={[{ at: 0, asset: "buc_xuc" }, { at: own, asset: "quyet_tam" }, { at: def, asset: "thac_mac" }, { at: holder, asset: "vui" }]} enter={2} x={100} y={345} width={270} rotate={-3} />
        <div style={{ position: "absolute", top: 345, left: 450, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start", opacity: 1 - fade(frame, money - 14) }}>
          <Chip at={lend} kind="con" size={40}>
            Cho vay: chỉ nhận lãi
          </Chip>
          <Chip at={own} kind="pro" size={40}>
            Làm chủ: cùng lớn lên
          </Chip>
        </div>
        <div style={{ position: "absolute", top: 365, left: 440, opacity: fade(frame, money - 8) }}>
          <Piggy width={210} text="100 tr" />
        </div>
        <svg width={80} height={60} style={{ position: "absolute", top: 420, left: 660, overflow: "visible" }}>
          <Arrow d="M2 30 L 56 30" progress={useGrow(buy, 12)} head={[40, 14, 60, 30, 40, 46]} />
        </svg>
        <div style={{ position: "absolute", top: 385, left: 735, opacity: fade(frame, buy + 4) }}>
          <ShareIcon width={175} />
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: 1 - fade(frame, def - 12) }}>
          <Thought at={lend} x={150} y={715} width={700} tail="left" color={PAPER.sticky}>
            <Hand size={46} color={PAPER.ink}>
              “Không cho ai vay nữa.”
            </Hand>
            <Hand size={52} color={PAPER.teal} at={own}>
              <b>“Mình muốn làm chủ!”</b>
            </Hand>
          </Thought>
        </div>
        <Sheet at={def - 4} rotate={-0.8} style={{ position: "absolute", top: 660, left: 100, width: 800, boxSizing: "border-box", padding: "22px 30px 16px", textAlign: "center" }}>
          <Big size={56}>
            Cổ phiếu = <Marker progress={useProgress(def + 14, 18)}>một phần doanh nghiệp</Marker>
          </Big>
          <Hand size={38} color={PAPER.teal} at={holder} style={{ marginTop: 10 }}>
            Người có cổ phiếu = <b>cổ đông</b>
            <span style={{ opacity: fade(frame, boss - 4) }}> = người chủ nhỏ</span>
          </Hand>
        </Sheet>
        <Sheet at={few - 4} rotate={0.8} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 905, left: 100, width: 800, boxSizing: "border-box", padding: "14px 24px", textAlign: "center" }}>
          <Hand size={42} color={PAPER.ink}>
            Ví dụ: 10 cổ phiếu × 20.000 = <b style={{ color: PAPER.red }}>200.000 đồng</b>
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />Lô lẻ từ 1 đến 99 cổ phiếu (Báo Pháp luật, 12/2026). Chưa tính phí, thuế</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={def - 4} volume={0.3} />
      <Sfx name="da-quang.wav" at={def + 14} volume={0.35} />
      <Sfx name="lat-the.wav" at={few - 4} volume={0.3} />
    </Page>
  );
};

/* 3. Quán phở chia phần ---------------------------------------------------------------------------------------------- */

const QuanPho: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const worth = cue("trị giá", 30);
  const split = cue("chia thành", 65);
  const each = cue("10 nghìn", 130);
  const profit = cue("quán lãi", 180);
  const per = cue("tính ra", 225);
  const good = cue("quán đông", 300);
  const bad = cue("quán ế", 390);
  const s = useDrift(1, 1.03, 480);
  const row = (at: number, a: string, b: string, c: string, atC: number, color: string) => (
    <div style={{ display: "flex", alignItems: "baseline", gap: 14, opacity: fade(frame, at - 4), whiteSpace: "nowrap" }}>
      <Hand size={40} color={PAPER.ink}>
        {a} ÷ {b} =
      </Hand>
      <Big size={54} color={color} style={{ opacity: fade(frame, atC - 4) }}>
        {c}
      </Big>
    </div>
  );
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Hiểu cổ phiếu qua một ví dụ" size={80}>
          Chia nhỏ quán phở
        </Top>
        <div style={{ position: "absolute", top: 330, left: 115 }}>
          <BowlIcon width={300} />
          <Hand size={40} color={PAPER.ink} at={worth} style={{ textAlign: "center", width: 300, marginTop: 4 }}>
            cả quán: <b>1 tỷ</b>
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 350, left: 500, width: 400, display: "flex", flexWrap: "wrap", gap: 6, opacity: fade(frame, split - 6) }}>
          {Array.from({ length: 60 }, (_, i) => {
            const mine = i === 24 && frame >= each - 4;
            return <div key={i} style={{ width: 34, height: 34, boxSizing: "border-box", border: `3px solid ${PAPER.ink}`, borderRadius: 5, background: mine ? PAPER.red : "#F3E2B8", opacity: fade(frame, split + i * 0.5) }} />;
          })}
          <Hand size={36} color={PAPER.inkSoft} style={{ width: 400, textAlign: "center", marginTop: 2 }}>
            100.000 phần bằng nhau
          </Hand>
        </div>
        <Sheet at={each - 10} rotate={-0.6} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 675, left: 100, width: 800, boxSizing: "border-box", padding: "16px 28px 14px" }}>
          {row(each - 6, "Giá: 1 tỷ", "100.000", "10.000 đồng", each, PAPER.ink)}
          {row(profit, "Lãi năm: 120 triệu", "100.000", "1.200 đồng", per + 20, PAPER.green)}
        </Sheet>
        <div style={{ position: "absolute", top: 865, left: 100, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
          <Chip at={good} kind="pro" size={36}>
            Quán đông, lãi nhiều lên → phần của bạn đáng giá hơn
          </Chip>
          <Chip at={bad} kind="con" size={36}>
            Quán ế → phần của bạn mất giá theo
          </Chip>
        </div>
        <ExampleTag at={worth} style={{ left: 690, top: 290 }} />
      </AbsoluteFill>
      <SafeSource>Quán phở là ví dụ tự đặt. 1 tỷ ÷ 100.000 = 10.000 đồng; 120 triệu ÷ 100.000 = 1.200 đồng mỗi phần mỗi năm</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={each - 10} volume={0.3} />
      <Sfx name="buoc-1.wav" at={good} volume={0.35} />
      <Sfx name="buoc-2.wav" at={bad} volume={0.35} />
    </Page>
  );
};

/* 4. Cơn sốt ---------------------------------------------------------------------------------------------------------- */

const ConSot: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const board = cue("chỉ nhìn", 40);
  const ten = cue("10 nghìn", 80);
  const twenty = cue("20 nghìn", 130);
  const friends = cue("bạn bè", 160);
  const crowd = cue("hội nhóm", 190);
  const fear = cue("sợ lỡ", 235);
  const all = cue("dồn cả", 265);
  const forgot = cue("minh quên", 320);
  const ask = cue("vậy quán", 420);
  const price = useCounter(10, 20, ten + 8, Math.max(20, twenty - ten));
  const g = useGrow(ten, Math.max(24, twenty - ten + 8));
  const s = useDrift(1, 1.03, 500);
  const shake = useImpact(all, 12);
  const end = fade(frame, forgot - 6);
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Minh không nhìn quán, chỉ nhìn bảng giá" color={PAPER.red} size={84}>
          Sợ lỡ chuyến tàu
        </Top>
        <MinhCard beats={[{ at: 0, asset: "laptop" }, { at: twenty, asset: "ngac_nhien" }, { at: friends, asset: "hao_hung" }, { at: forgot, asset: "thac_mac" }]} enter={2} x={100} y={345} width={270} rotate={-3} />
        <div style={{ position: "absolute", top: 330, left: 450, width: 450, opacity: fade(frame, board) }}>
          <Hand size={34} color={PAPER.inkSoft}>
            Giá một cổ phiếu
          </Hand>
          <Big size={92} color={PAPER.green}>
            {(Math.round(price * 10) * 100).toLocaleString("vi-VN")} đ
          </Big>
          <svg width={450} height={200} style={{ overflow: "visible" }}>
            <path d="M4 0 L 4 190 L 440 190" fill="none" stroke={PAPER.inkSoft} strokeWidth={4} />
            <InkPath d="M14 170 L 80 150 L 120 160 L 200 110 L 240 122 L 320 62 L 355 72 L 430 14" progress={g} color={PAPER.green} width={9} />
          </svg>
        </div>
        <ExampleTag at={board} style={{ left: 715, top: 318 }} />
        <AbsoluteFill style={{ opacity: 1 - end }}>
          <Thought at={friends} x={100} y={715} width={390} tail="left" color="#DDEFE6">
            <Hand size={42} color={PAPER.ink}>
              “Tôi lãi gấp đôi rồi!”
            </Hand>
          </Thought>
          <Thought at={crowd} x={510} y={715} width={390} tail="right" color={PAPER.sticky}>
            <Hand size={42} color={PAPER.red}>
              <b>“Còn lên nữa!”</b>
            </Hand>
          </Thought>
          <Hand size={42} color={PAPER.ink} at={fear} style={{ position: "absolute", top: 900, left: 130 }}>
            Cả 100 triệu, đúng một mã
          </Hand>
          <Stamp at={all} size={60} rotate={-6} style={{ left: 600, top: 868, background: PAPER_BG, whiteSpace: "nowrap" }}>
            DỒN HẾT
          </Stamp>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: end }}>
          <Sheet at={forgot - 4} rotate={-0.8} tape={false} style={{ position: "absolute", top: 705, left: 100, width: 800, height: 265, boxSizing: "border-box", padding: "20px 30px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Hand size={42} color={PAPER.ink}>
                  Giá cổ phiếu: <b style={{ color: PAPER.green, fontFamily: PAPER.serif, fontSize: 54 }}>gấp đôi</b>
                </Hand>
                <Hand size={42} color={PAPER.ink} at={ask} style={{ marginTop: 16 }}>
                  Số bát phở bán ra:
                </Hand>
                <Big size={58} color={PAPER.red} style={{ opacity: fade(frame, ask + 14) }}>
                  <Marker progress={useProgress(ask + 22, 16)}>có thêm bát nào?</Marker>
                </Big>
              </div>
              <div style={{ marginTop: 10 }}>
                <BowlIcon width={220} />
              </div>
            </div>
          </Sheet>
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />Giá cổ phiếu là ví dụ tự đặt, đường giá vẽ minh họa</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={friends} volume={0.3} />
      <Sfx name="lat-the.wav" at={crowd} volume={0.3} />
      <Sfx name="cop.wav" at={all} volume={0.45} />
      <Sfx name="da-quang.wav" at={ask + 22} volume={0.35} />
    </Page>
  );
};

/* 5. Cú rơi (cao trào) ------------------------------------------------------------------------------------------------- */

const CuRoi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const p20 = cue("20 nghìn", 45);
  const p16 = cue("xuống 16", 70);
  const p12 = cue("rồi xuống", 95);
  const left = cue("100 triệu còn", 140);
  const sixty = cue("60 triệu", 165);
  const lost = cue("mất 40", 190);
  const pay = cue("4 tháng", 235);
  const hurt = cue("đau hơn", 300);
  const same = cue("thì tăng", 370);
  const back = cue("từ 60", 430);
  const need = cue("67 phần", 510);
  const s = useDrift(1, 1.03, 560);
  const shake = useImpact(lost, 14);
  const swap = fade(frame, hurt - 8, 10);
  const steps = [
    { at: p20, v: "20.000", y: 0, c: PAPER.ink },
    { at: p16, v: "16.000", y: 46, c: PAPER.red },
    { at: p12, v: "12.000", y: 92, c: PAPER.red },
  ];
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Rồi giá quay đầu" color={PAPER.red} size={84}>
          Mất 40 triệu
        </Top>
        <MinhCard beats={[{ at: 0, asset: "hao_hung" }, { at: p16, asset: "cang_thang" }, { at: lost, asset: "hoi_tiec" }, { at: need, asset: "kiet_suc" }]} enter={2} x={100} y={345} width={240} rotate={-3} />
        {steps.map((k, i) => (
          <div key={k.v} style={{ position: "absolute", top: 335 + k.y, left: 400 + i * 172, opacity: fade(frame, k.at - 4) }}>
            <div style={{ width: 156, boxSizing: "border-box", background: PAPER.sheet, border: `4px solid ${k.c}`, borderRadius: 10, padding: "8px 0", textAlign: "center" }}>
              <Big size={38} color={k.c}>
                {k.v}
              </Big>
            </div>
          </div>
        ))}
        <ExampleTag at={p20} style={{ left: 400, top: 510 }} />
        <Hand size={34} color={PAPER.inkSoft} at={p12} style={{ position: "absolute", top: 530, left: 640, width: 260, textAlign: "right" }}>
          đồng một cổ phiếu
        </Hand>
        <AbsoluteFill style={{ opacity: 1 - swap }}>
          <div style={{ position: "absolute", top: 625, left: 130 }}>
            <MoneyCols
              max={100}
              height={230}
              colW={150}
              gap={50}
              font={36}
              cols={[
                { name: "bỏ vào", segs: [{ v: 100, color: PAPER.blue, at: left - 4 }], total: "100 tr" },
                { name: "còn lại", segs: [{ v: 60, color: PAPER.red, at: sixty - 8 }], total: "60 tr" },
              ]}
            />
          </div>
          <Stamp at={lost} size={60} rotate={-6} style={{ left: 525, top: 655, background: PAPER_BG, whiteSpace: "nowrap" }}>
            −40 TRIỆU
          </Stamp>
          <div style={{ position: "absolute", top: 815, left: 540, width: 360, opacity: fade(frame, pay - 8) }}>
            <div style={{ display: "flex", gap: 8 }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{ opacity: fade(frame, pay - 4 + i * 5) }}>
                  <Envelope width={82} text="9,2" color={PAPER.sticky} />
                </div>
              ))}
            </div>
            <Hand size={38} color={PAPER.ink} style={{ marginTop: 10, textAlign: "center" }}>
              hơn <b>4 tháng lương</b>
            </Hand>
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: swap }}>
          <Sheet at={hurt - 6} rotate={-0.8} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 660, left: 100, width: 800, height: 240, boxSizing: "border-box", padding: "22px 34px" }}>
            <Hand size={40} color={PAPER.ink} at={same - 10}>
              60 triệu tăng 40% = <b style={{ fontFamily: PAPER.serif, fontSize: 48 }}>84 triệu</b> <span style={{ color: PAPER.red }}>✗ chưa hòa</span>
            </Hand>
            <div style={{ height: 3, background: PAPER.inkSoft, opacity: 0.4, margin: "16px 0 14px" }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", opacity: fade(frame, back - 4) }}>
              <div>
                <Hand size={38} color={PAPER.ink}>
                  Muốn về lại 100 triệu, phải tăng
                </Hand>
                <Hand size={34} color={PAPER.inkSoft}>
                  (100 − 60) ÷ 60
                </Hand>
              </div>
              <Big size={96} color={PAPER.red} style={{ opacity: fade(frame, need - 6) }}>
                67%
              </Big>
            </div>
          </Sheet>
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />Thu nhập bình quân quý III/2026: 9,2 triệu/tháng (Cục Thống kê)</SafeSource>
      <SafeCaption />
      <Sfx name="cop.wav" at={lost} volume={0.45} />
      <Sfx name="lat-the.wav" at={hurt - 6} volume={0.3} />
    </Page>
  );
};

/* 6. Giải nghịch lý: điểm trung bình của cả lớp ------------------------------------------------------------------------- */

const ChiSo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const tv = cue("mà tivi", 40);
  const who = cue("ai nói", 130);
  const none = cue("không ai", 160);
  const index = cue("của vn-index", 190);
  const avg = cue("điểm trung", 220);
  const big = cue("càng to", 280);
  const four = cue("4 cổ phiếu", 350);
  const lift = cue("đỡ điểm", 400);
  const drop = cue("bỏ 4", 440);
  const thir = cue("13 phần", 490);
  const land = cue("bất động", 540);
  const tech = cue("công nghệ", 590);
  const last = cue("chỉ số của", 660);
  const swap = fade(frame, drop - 8, 10);
  const up = useGrow(lift - 6, 22);
  const grow = useGrow(big - 4, 16);
  const s = useDrift(1, 1.03, 770);
  const kid = (x: number, w: number, color: string, key: string, dy: number) => (
    <g key={key} transform={`translate(${x} ${300 + dy})`}>
      <circle cx={0} cy={-w * 1.55} r={w * 0.42} fill={color} stroke={PAPER.ink} strokeWidth={4} />
      <path d={`M${-w * 0.5} 0 L ${-w * 0.42} ${-w} C ${-w * 0.3} ${-w * 1.2}, ${w * 0.3} ${-w * 1.2}, ${w * 0.42} ${-w} L ${w * 0.5} 0 Z`} fill={color} stroke={PAPER.ink} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
  const w4 = 52 + 34 * grow;
  return (
    <Page n={6}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Minh lỗ 40%, tivi báo giảm 7%" size={84}>
          Ai nói sai?
        </Top>
        <AbsoluteFill style={{ opacity: 1 - swap }}>
          <MinhCard beats={[{ at: 0, asset: "buc_xuc" }, { at: who, asset: "nghi_ngo" }]} enter={2} x={690} y={150} width={190} rotate={3} name={false} />
          <div style={{ position: "absolute", inset: 0, opacity: 1 - fade(frame, index - 14) }}>
            <Sheet at={2} rotate={-1.5} tape={false} style={{ position: "absolute", top: 430, left: 110, width: 350, height: 300, boxSizing: "border-box", padding: "30px 20px", textAlign: "center", border: `4px solid ${PAPER.ink}` }}>
              <Hand size={42} color={PAPER.ink}>
                Tài khoản của Minh
              </Hand>
              <Big size={98} color={PAPER.red} style={{ marginTop: 30 }}>
                −40%
              </Big>
            </Sheet>
            <svg width={400} height={340} viewBox="0 0 400 340" style={{ position: "absolute", top: 405, left: 500, overflow: "visible", opacity: fade(frame, tv - 4) }}>
              <path d="M150 40 L 110 -14 M220 40 L 262 -18 M110 322 L 90 350 M290 322 L 310 350" stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" />
              <rect x={6} y={40} width={388} height={284} rx={26} fill={PAPER.teal} stroke={PAPER.ink} strokeWidth={6} filter="url(#ink-line)" />
              <rect x={32} y={66} width={336} height={232} rx={14} fill="#E3ECF5" stroke={PAPER.ink} strokeWidth={4} />
              <text x={200} y={126} textAnchor="middle" fontFamily={PAPER.hand} fontSize={40} fill={PAPER.ink}>
                Từ đầu năm 2026
              </text>
              <text x={200} y={244} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={116} fill={PAPER.blue}>
                −7%
              </text>
            </svg>
            <Hand size={54} color={PAPER.teal} at={none} style={{ position: "absolute", top: 825, left: 100, width: 800, textAlign: "center" }}>
              <b>Không ai nói sai cả</b>
            </Hand>
          </div>
          <Sheet at={index - 6} rotate={-0.6} color="#E3ECF5" tape={false} style={{ position: "absolute", top: 375, left: 100, width: 800, boxSizing: "border-box", padding: "18px 28px" }}>
            <Big size={54} color={PAPER.blue}>
              VN-Index: −7%
            </Big>
            <Hand size={40} color={PAPER.ink} at={avg}>
              giống <b>điểm trung bình của cả lớp</b>
            </Hand>
          </Sheet>
          <svg width={800} height={330} style={{ position: "absolute", top: 560, left: 100, overflow: "visible", opacity: fade(frame, avg - 4) }}>
            <path d={`M0 ${120 - 34 * up} L 800 ${120 - 34 * up}`} stroke={PAPER.blue} strokeWidth={6} strokeDasharray="16 10" opacity={0.9} />
            {[0, 1, 2, 3].map((i) => kid(62 + i * 108, w4, frame >= four - 4 ? PAPER.green : "#E9DFC6", `b${i}`, -10 * up))}
            {Array.from({ length: 7 }, (_, i) => kid(480 + i * 50, 34, frame >= lift - 4 ? "#E3A59B" : "#E9DFC6", `s${i}`, 14 * up))}
            <path d="M-6 304 L 806 304" stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
          </svg>
          <Hand size={36} color={PAPER.green} at={four} style={{ position: "absolute", top: 885, left: 100, width: 420, textAlign: "center" }}>
            <b>4 cổ phiếu rất lớn: tăng mạnh</b>
          </Hand>
          <Hand size={36} color={PAPER.red} at={lift} style={{ position: "absolute", top: 885, left: 545, width: 355, textAlign: "center" }}>
            nhiều cổ phiếu khác: giảm
          </Hand>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: swap }}>
          <Hand size={38} color={PAPER.inkSoft} style={{ position: "absolute", top: 325, left: 100, width: 800, textAlign: "center" }}>
            Từ đầu năm 2026, giảm bao nhiêu?
          </Hand>
          <div style={{ position: "absolute", top: 375, left: 110 }}>
            <MoneyCols
              max={45}
              height={330}
              colW={160}
              gap={46}
              font={34}
              cols={[
                { name: "VN-Index", segs: [{ v: 7, color: PAPER.blue, at: drop }], total: "−7%" },
                { name: "bỏ 4 mã lớn", segs: [{ v: 13.4, color: PAPER.inkSoft, at: thir - 14 }], total: "−13,4%" },
                { name: "bất động sản", segs: [{ v: 36.9, color: PAPER.red, at: land }], total: "−36,9%" },
                { name: "công nghệ", segs: [{ v: 42.8, color: PAPER.red, at: tech }], total: "−42,8%" },
              ]}
            />
          </div>
          <Sheet at={last - 4} rotate={-0.8} tape={false} style={{ position: "absolute", top: 850, left: 100, width: 800, boxSizing: "border-box", padding: "22px 24px", textAlign: "center", border: `4px solid ${PAPER.ink}` }}>
            <Big size={48}>
              <Marker progress={useProgress(last + 10, 20)}>Chỉ số ≠ tài khoản của bạn</Marker>
            </Big>
          </Sheet>
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeSource>Chứng khoán MB, qua CafeF 15/12/2026. Bốn cổ phiếu lớn cùng một tập đoàn, nhóm này tăng 28,8%. Hình lớp học vẽ minh họa, không theo tỷ lệ</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={index - 6} volume={0.3} />
      <Sfx name="lat-the.wav" at={last - 4} volume={0.3} />
      <Sfx name="da-quang.wav" at={last + 10} volume={0.35} />
    </Page>
  );
};

/* 7. Nhìn dài hơn -------------------------------------------------------------------------------------------------------- */

const DaiHan: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const long = cue("nhìn dài", 60);
  const from = cue("từ cuối", 95);
  const three = cue("3 lần", 190);
  const cpi = cue("1,4", 235);
  const crash = cue("năm 2022", 310);
  const forty = cue("40 phần", 360);
  const peak = cue("đúng đỉnh", 400);
  const wait = cue("3 năm", 430);
  const single = cue("một cổ", 560);
  const s = useDrift(1, 1.03, 680);
  // Năm (thập phân) và điểm đóng cửa, chỉ các mốc có nguồn.
  const X = (y: number) => 40 + ((y - 2014.9) / 12.2) * 730;
  const Y = (v: number) => 350 - ((v - 400) / 1500) * 320;
  const pts = [
    { x: X(2015), y: Y(545.63), at: from, label: "546" },
    { x: X(2022.02), y: Y(1528.57), at: from + 34, label: "1.529" },
    { x: X(2022.87), y: Y(911.9), at: from + 48, label: "912", below: true, color: PAPER.red },
    { x: X(2025.56), y: Y(1531.1), at: from + 66 },
    { x: X(2026.0), y: Y(1784.49), at: from + 76, label: "1.784" },
    { x: X(2026.96), y: Y(1657.6), at: from + 88, label: "1.658", below: true },
  ];
  const lo = pts[2];
  return (
    <Page n={7}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Vậy cổ phiếu khác gì đánh bạc?" size={84}>
          Nhìn dài hơn
        </Top>
        <MinhCard beats={[{ at: 0, asset: "nghi_ngo" }, { at: long, asset: "phan_tich" }, { at: forty, asset: "lo_lang" }]} enter={2} x={715} y={135} width={175} rotate={3} name={false} />
        <Sheet at={2} rotate={0} tape={false} style={{ position: "absolute", top: 345, left: 100, width: 800, height: 430, boxSizing: "border-box", padding: 0 }}>
          <svg width={800} height={430} style={{ overflow: "visible" }}>
            <path d="M40 372 L 780 372" stroke={PAPER.inkSoft} strokeWidth={4} />
            {[2015, 2018, 2022, 2026].map((y) => (
              <text key={y} x={y === 2015 ? 88 : X(y)} y={412} textAnchor="middle" fontFamily={PAPER.hand} fontSize={30} fill={PAPER.inkSoft}>
                {y === 2015 ? "cuối 2014" : y}
              </text>
            ))}
            <text x={40} y={44} fontFamily={PAPER.hand} fontSize={34} fill={PAPER.blue}>
              VN-Index (điểm)
            </text>
            <Milestones pts={pts} color={PAPER.blue} />
            <InkPath d={`M${lo.x - 52} ${lo.y + 22} C ${lo.x - 62} ${lo.y - 40}, ${lo.x + 62} ${lo.y - 44}, ${lo.x + 54} ${lo.y + 24} C ${lo.x + 46} ${lo.y + 72}, ${lo.x - 46} ${lo.y + 74}, ${lo.x - 52} ${lo.y + 18}`} progress={useGrow(forty, 16)} color={PAPER.red} width={6} />
            <g opacity={fade(frame, wait - 4)}>
              <path d={`M${pts[1].x} ${pts[1].y} L ${pts[3].x} ${pts[3].y}`} stroke={PAPER.red} strokeWidth={5} strokeDasharray="12 9" />
              <text x={(pts[1].x + pts[3].x) / 2 + 6} y={pts[1].y - 18} textAnchor="middle" fontFamily={PAPER.hand} fontSize={30} fontWeight={700} fill={PAPER.red}>
                3 năm rưỡi
              </text>
            </g>
          </svg>
        </Sheet>
        <div style={{ position: "absolute", top: 800, left: 100, width: 800, display: "flex", justifyContent: "space-between" }}>
          <Chip at={three - 4} kind="info" size={38}>
            VN-Index: <b>×3</b>
          </Chip>
          <Chip at={cpi - 4} kind="info" size={38}>
            Giá cả: <b>×1,4</b>
          </Chip>
          <Chip at={crash} kind="con" size={38}>
            2022: <b>−40%</b>
          </Chip>
        </div>
        <div style={{ position: "absolute", top: 890, left: 100, width: 800, opacity: fade(frame, peak) * (1 - fade(frame, single - 10)) }}>
          <Hand size={40} color={PAPER.ink} style={{ textAlign: "center" }}>
            Mua đúng đỉnh: chờ khoảng <b style={{ color: PAPER.red }}>3 năm rưỡi</b> mới về mức cũ
          </Hand>
        </div>
        <Sheet at={single - 4} rotate={-0.8} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 880, left: 100, width: 800, boxSizing: "border-box", padding: "18px 20px", textAlign: "center" }}>
          <Hand size={40} color={PAPER.red}>
            <b>Một cổ phiếu riêng lẻ: có khi không bao giờ quay lại</b>
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>BSC, VnEconomy, Người Quan Sát, DNSE, VOV 17/12/2026; nối thẳng các mốc đóng cửa, chưa gồm cổ tức. Giá cả: tự tính từ CPI. Quá khứ không bảo đảm tương lai</SafeSource>
      <SafeCaption />
      <Sfx name="khoanh.wav" at={forty} volume={0.35} />
      <Sfx name="lat-the.wav" at={single - 4} volume={0.3} />
    </Page>
  );
};

/* 8. Câu 1: giá này có đắt không ------------------------------------------------------------------------------------------ */

const YearCoins: React.FC<{ years: number; at: number; d: number; color: string }> = ({ years, at, d, color }) => {
  const g = useCounter(0, years, at, d);
  return (
    <div style={{ display: "flex", gap: 6, height: 38 }}>
      {Array.from({ length: Math.ceil(years) }, (_, i) => {
        const on = Math.max(0, Math.min(1, years - i, g - i));
        return (
          <div key={i} style={{ width: 37, height: 37, boxSizing: "border-box", border: `3px solid ${PAPER.ink}`, borderRadius: 8, overflow: "hidden", background: PAPER.sheet, opacity: g > i ? 1 : 0.15 }}>
            <div style={{ width: `${on * 100}%`, height: "100%", background: color }} />
          </div>
        );
      })}
    </div>
  );
};

const Cau1: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const fee = cue("học phí", 30);
  const one = cue("một giá", 150);
  const per = cue("mỗi phần", 220);
  const ten = cue("mua giá", 290);
  const eight = cue("8 năm", 320);
  const twenty = cue("mua giá", 385, 1);
  const seven = cue("17 năm", 425);
  const same = cue("vẫn quán", 460);
  const twice = cue("đắt gấp", 560);
  const s = useDrift(1, 1.03, 650);
  const shake = useImpact(twice, 12);
  const main = fade(frame, one - 10);
  const row = (at: number, price: string, years: number, hit: number, res: string, color: string) => (
    <div style={{ opacity: fade(frame, at - 4), marginTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <Hand size={40} color={PAPER.ink}>
          Mua giá <b style={{ fontFamily: PAPER.serif, fontSize: 46 }}>{price}</b> ÷ 1.200
        </Hand>
        <Big size={58} color={color} style={{ opacity: fade(frame, hit - 4) }}>
          {res}
        </Big>
      </div>
      <YearCoins years={years} at={at + 4} d={Math.max(20, hit - at)} color={color} />
    </div>
  );
  return (
    <Page n={8}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <AbsoluteFill style={{ opacity: 1 - main }}>
          <Top kicker="Minh trả tiền, bạn nghe miễn phí" size={80}>
            Học phí: 40 triệu
          </Top>
          <MinhCard beats={[{ at: 0, asset: "hoi_tiec" }, { at: fee, asset: "nguong_ngung" }]} enter={2} x={120} y={370} width={340} rotate={-3} />
          <div style={{ position: "absolute", top: 385, left: 560, display: "flex", flexDirection: "column", gap: 34 }}>
            {["Đắt hay rẻ?", "Bao giờ cần tiền?", "Lỡ sai mất mấy?"].map((t, i) => (
              <Sheet key={t} at={fee + 22 + i * 8} rotate={i % 2 ? 1.4 : -1.4} color={PAPER.sticky} tape={false} style={{ width: 340, boxSizing: "border-box", padding: "18px 20px" }}>
                <Hand size={40} color={PAPER.ink}>
                  <b style={{ color: PAPER.teal }}>{i + 1}.</b> {t}
                </Hand>
              </Sheet>
            ))}
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: main }}>
          <Top kicker="Câu hỏi thứ nhất" size={76}>
            1. Giá có đắt không?
          </Top>
          <div style={{ position: "absolute", top: 345, left: 110 }}>
            <BowlIcon width={200} />
          </div>
          <Sheet at={per - 6} rotate={0.8} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 365, left: 370, width: 530, boxSizing: "border-box", padding: "18px 28px" }}>
            <Hand size={40} color={PAPER.ink}>
              Mỗi phần quán phở lãi
            </Hand>
            <Big size={58} color={PAPER.green}>
              1.200 đ một năm
            </Big>
          </Sheet>
          <ExampleTag at={per} style={{ left: 715, top: 516 }} />
          <Sheet at={ten - 8} rotate={0} tape={false} style={{ position: "absolute", top: 575, left: 100, width: 800, height: 315, boxSizing: "border-box", padding: "8px 28px" }}>
            {row(ten, "10.000", 8.33, eight, "hơn 8 năm", PAPER.green)}
            {row(twenty, "20.000", 16.67, seven, "gần 17 năm", PAPER.red)}
          </Sheet>
          <Hand size={36} color={PAPER.ink} at={same} style={{ position: "absolute", top: 915, left: 110 }}>
            Vẫn quán đó, vẫn nồi nước dùng đó
          </Hand>
          <Stamp at={twice} size={40} rotate={-6} style={{ left: 625, top: 900, background: PAPER_BG, whiteSpace: "nowrap" }}>
            ĐẮT GẤP ĐÔI
          </Stamp>
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeSource>Ví dụ tự đặt, giả định lãi không đổi: 10.000 ÷ 1.200 = 8,3 năm; 20.000 ÷ 1.200 = 16,7 năm. Mỗi ô là một năm tiền lãi</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={fee + 22} volume={0.3} />
      <Sfx name="buoc-1.wav" at={one} volume={0.4} />
      <Sfx name="cop.wav" at={twice} volume={0.45} />
    </Page>
  );
};

/* 9. Câu 2 và 3 ------------------------------------------------------------------------------------------------------------ */

const Cau23: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const two = cue("hai tiền", 4);
  const wed = cue("tiền cưới", 70);
  const no = cue("đừng mang", 120);
  const fund = cue("để riêng", 165);
  const rest = cue("phần còn", 230);
  const three = cue("ba lỡ", 260);
  const all = cue("dồn 100", 310);
  const m40 = cue("mất 40", 380);
  const ten = cue("chỉ đặt", 410);
  const m4 = cue("mất 4", 445);
  const again = cue("vẫn còn", 470);
  const split = cue("chia nhỏ", 500);
  const alive = cue("nhưng một", 580);
  const s = useDrift(1, 1.02, 720);
  const x = fade(frame, no, 6);
  const pile = (at: number, text: string, sub: string, color: string, cross?: number) => (
    <div style={{ position: "relative", width: 180, opacity: fade(frame, at - 4), textAlign: "center" }}>
      <Envelope width={150} text={text} color={color} />
      <Hand size={30} color={PAPER.ink} style={{ marginTop: 2, whiteSpace: "nowrap" }}>
        {sub}
      </Hand>
      {cross ? (
        <svg width={150} height={94} style={{ position: "absolute", left: 15, top: 0, overflow: "visible" }}>
          <path d="M10 8 L 140 86 M140 8 L 10 86" stroke={PAPER.red} strokeWidth={9} strokeLinecap="round" opacity={cross} />
        </svg>
      ) : null}
    </div>
  );
  const bar = (at: number, hit: number, w: number, name: string, v: string, color: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10, opacity: fade(frame, at - 6) }}>
      <Hand size={36} color={PAPER.ink} style={{ width: 250, whiteSpace: "nowrap" }}>
        {name}
      </Hand>
      <div style={{ width: w * fade(frame, hit - 8, 14), height: 38, background: color, border: `4px solid ${PAPER.ink}`, borderRadius: 8, boxSizing: "border-box" }} />
      <b style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 42, color, whiteSpace: "nowrap", opacity: fade(frame, hit - 4) }}>{v}</b>
    </div>
  );
  return (
    <Page n={9}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Câu hỏi thứ hai, thứ ba" size={80}>
          Trước khi mua
        </Top>
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: fund, asset: "y_tuong" }, { at: m40, asset: "cang_thang" }, { at: again, asset: "nhe_nhom" }]} enter={2} x={735} y={125} width={160} rotate={3} name={false} />
        <Sheet at={two} rotate={-0.5} tape={false} style={{ position: "absolute", top: 325, left: 100, width: 800, height: 260, boxSizing: "border-box", padding: "16px 24px" }}>
          <Hand size={44} color={PAPER.teal}>
            <b>2. Tiền này bao giờ cần dùng?</b>
          </Hand>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
            {pile(wed, "cưới", "sang năm", PAPER.sheet, x)}
            {pile(wed + 14, "học", "sang năm", PAPER.sheet, x)}
            {pile(fund, "để riêng", "3–6 tháng chi", "#DDEFE6")}
            {pile(rest, "còn dư", "mới tính tiếp", PAPER.sticky)}
          </div>
        </Sheet>
        <Sheet at={three} rotate={0.5} tape={false} style={{ position: "absolute", top: 605, left: 100, width: 800, height: 235, boxSizing: "border-box", padding: "16px 28px" }}>
          <Hand size={44} color={PAPER.teal}>
            <b>3. Lỡ sai thì mất bao nhiêu?</b>
          </Hand>
          <Hand size={32} color={PAPER.inkSoft} at={all} style={{ marginTop: 2 }}>
            Nếu mã đó giảm 40%:
          </Hand>
          {bar(all, m40, 270, "dồn 100 triệu", "−40 triệu", PAPER.red)}
          {bar(ten, m4, 30, "chỉ đặt 10 triệu", "−4 triệu", PAPER.green)}
        </Sheet>
        <ExampleTag at={all} style={{ left: 705, top: 622 }} />
        <div style={{ position: "absolute", top: 858, left: 100, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
          <Chip at={split} kind="con" size={36}>
            Cả thị trường cùng giảm: chia nhỏ vẫn lỗ
          </Chip>
          <Chip at={alive} kind="pro" size={36}>
            Một lần sai: không gục, <b>còn sức làm lại</b>
          </Chip>
        </div>
      </AbsoluteFill>
      <SafeSource>Mức 10 triệu là ví dụ tự đặt, không phải khuyến nghị. Chưa tính phí, thuế</SafeSource>
      <SafeCaption />
      <Sfx name="buoc-2.wav" at={two} volume={0.4} />
      <Sfx name="buoc-3.wav" at={three} volume={0.4} />
      <Sfx name="lat-the.wav" at={split} volume={0.3} />
      <Sfx name="lat-the.wav" at={alive} volume={0.3} />
    </Page>
  );
};

/* 10. Bảng đáng lưu: năm kênh, năm vai ------------------------------------------------------------------------------------- */

const BangLuu: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const save = cue("bạn lưu", 55);
  const a1 = cue("tiết kiệm", 100);
  const a2 = cue("vàng", 160);
  const a3 = cue("nhà đất", 240);
  const a4 = cue("trái phiếu", 310);
  const a5 = cue("cổ phiếu", 390);
  const none = cue("không có", 500);
  const s = useDrift(1, 1.02, 700);
  const rows = [
    { at: a1, name: "Tiết kiệm", text: "phòng lúc cần gấp", icon: <Piggy width={100} />, c: PAPER.blue },
    { at: a2, name: "Vàng", text: "giữ của, không đẻ ra tiền", icon: <GoldBar width={108} />, c: "#9A7410" },
    { at: a3, name: "Nhà đất", text: "vốn lớn, khó bán vội", icon: <HouseIcon width={86} />, c: PAPER.teal },
    { at: a4, name: "Trái phiếu", text: "người vay lấy gì trả mình?", icon: <BondIcon width={110} />, c: PAPER.red },
    { at: a5, name: "Cổ phiếu", text: "mua doanh nghiệp, đừng mua con số", icon: <ShareIcon width={110} />, c: PAPER.green },
  ];
  return (
    <Page n={10}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Seri 1, gói trong một trang" size={76}>
          Tiền <Marker progress={useProgress(save, 16)}>nên đi đâu?</Marker>
        </Top>
        <div style={{ position: "absolute", top: 325, left: 100, width: 800, boxSizing: "border-box", background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, borderRadius: 14, padding: "4px 24px", boxShadow: "0 18px 28px -18px rgba(40,25,5,0.6)" }}>
          {rows.map((r, i) => {
            const now = frame >= r.at - 4 && frame < (rows[i + 1]?.at ?? none) - 4;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 22, height: 100, borderTop: i ? "3px dashed rgba(60,40,10,0.25)" : "none", opacity: 0.12 + 0.88 * fade(frame, r.at - 4), background: now ? "rgba(255,226,120,0.35)" : "transparent" }}>
                <div style={{ width: 120, height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>{r.icon}</div>
                <div>
                  <Big size={42} color={r.c}>
                    {r.name}
                  </Big>
                  <Hand size={38} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
                    {r.text}
                  </Hand>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", top: 858, left: 100 }}>
          <SaveCard at={none} size={38}>
            Không có kênh tốt nhất, chỉ có kênh bạn hiểu rõ
          </SaveCard>
        </div>
      </AbsoluteFill>
      <SafeSource>Tóm tắt sáu tập của Seri 1. Nội dung giáo dục, không phải khuyến nghị đầu tư</SafeSource>
      <SafeCaption />
      <Sfx name="da-quang.wav" at={save} volume={0.3} />
      {rows.map((r) => (
        <Sfx key={r.name} name="lat-the.wav" at={r.at - 4} volume={0.28} />
      ))}
      <Sfx name="da-quang.wav" at={none + 8} volume={0.35} />
    </Page>
  );
};

/* 11. Khép nghịch lý, sang Seri 2 -------------------------------------------------------------------------------------------- */

const SeriBook: React.FC<{ width?: number }> = ({ width = 330 }) => (
  <svg width={width} height={width * 0.85} viewBox="0 0 300 255" style={{ overflow: "visible" }}>
    <rect x={20} y={8} width={260} height={238} rx={12} fill={PAPER.teal} stroke={PAPER.ink} strokeWidth={6} filter="url(#ink-line)" />
    <rect x={62} y={30} width={196} height={92} rx={6} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={4} />
    <text x={160} y={92} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={50} fill={PAPER.ink}>
      SERI 2
    </text>
    <path d="M70 218 L 112 182 L 150 200 L 196 154 L 248 140" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" filter="url(#ink-line)" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M8 ${40 + i * 44} L 36 ${40 + i * 44}`} stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" />
    ))}
  </svg>
);

const Ket: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const me = cue("minh lỗ", 45);
  const why = cue("vì minh", 90);
  const pick = cue("chọn doanh", 140);
  const order = cue("đặt lệnh", 175);
  const next = cue("seri sau", 230);
  const step = cue("từng bước", 280);
  const follow = cue("follow", 315);
  const s = useDrift(1, 1.03, 420);
  const swap = fade(frame, next - 8, 10);
  return (
    <Page n={11}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <AbsoluteFill style={{ opacity: 1 - swap }}>
          <Top kicker="Lời giải của câu đầu tiên" size={80}>
            Giảm 7, sao lỗ 40?
          </Top>
          <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: me, asset: "nguong_ngung" }]} enter={2} x={110} y={360} width={310} rotate={-3} />
          <div style={{ position: "absolute", top: 360, left: 500, width: 400 }}>
            <Hand size={38} color={PAPER.inkSoft}>
              Thị trường
            </Hand>
            <Big size={92} color={PAPER.blue}>
              −7%
            </Big>
            <Hand size={38} color={PAPER.inkSoft} at={me - 4}>
              Minh
            </Hand>
            <Big size={128} color={PAPER.red} style={{ opacity: fade(frame, me - 4) }}>
              −40%
            </Big>
          </div>
          <Sheet at={why - 4} rotate={-0.8} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 765, left: 100, width: 800, boxSizing: "border-box", padding: "20px 24px", textAlign: "center" }}>
            <Big size={48}>
              <Marker progress={useProgress(why + 8, 18)}>Vì mua thứ mình chưa hiểu</Marker>
            </Big>
          </Sheet>
          <div style={{ position: "absolute", top: 895, left: 100, width: 800, display: "flex", justifyContent: "space-between" }}>
            <Chip at={pick} kind="info" size={36}>
              Chọn doanh nghiệp?
            </Chip>
            <Chip at={order} kind="info" size={36}>
              Đặt lệnh đầu tiên?
            </Chip>
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: swap }}>
          <Top kicker="Seri sau, Minh học lại từ đầu" size={80}>
            Từng bước một
          </Top>
          <MinhCard beats={[{ at: next - 8, asset: "quyet_tam" }, { at: step, asset: "doc_sach" }, { at: follow, asset: "vui" }]} x={120} y={365} width={320} rotate={-3} />
          <div style={{ position: "absolute", top: 385, left: 530, transform: `translateX(${(1 - swap) * 260}px) rotate(3deg)` }}>
            <SeriBook width={340} />
          </div>
          <div style={{ position: "absolute", top: 765, left: 100, width: 800, textAlign: "center" }}>
            <Hand size={48} color={PAPER.ink} at={next + 6}>
              Hẹn bạn ở <b style={{ color: PAPER.teal }}>Seri 2: Nhập môn cổ phiếu</b>
            </Hand>
            <div style={{ marginTop: 22 }}>
              <FollowButton at={follow} />
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={why - 4} volume={0.3} />
      <Sfx name="da-quang.wav" at={why + 8} volume={0.35} />
      <Sfx name="vuot-giay.wav" at={next - 8} volume={0.45} />
      <Sfx name="ting.wav" at={follow + 6} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "lamchu", "quanpho", "consot", "curoi", "chiso", "daihan", "cau1", "cau23", "bangluu", "ket"];
const SCENES: Record<string, React.FC> = {
  hook: Hook,
  lamchu: LamChu,
  quanpho: QuanPho,
  consot: ConSot,
  curoi: CuRoi,
  chiso: ChiSo,
  daihan: DaiHan,
  cau1: Cau1,
  cau23: Cau23,
  bangluu: BangLuu,
  ket: Ket,
};

// Trang có số đau và trang đáng lưu giữ hình lâu hơn sau lời đọc để người xem kịp đọc, kịp chụp.
const TAILS = { hook: 16, curoi: 26, chiso: 24, cau1: 20, cau23: 22, bangluu: 45, ket: 45 };

const base = makeSeries(DIR, ORDER, SCENES, TAILS);

const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
  </AbsoluteFill>
);

/** Giọng kể chuyện như Tập 4, 5 (`tts_cam_xuc.py`, `phong-cach.json`, giọng vi-vn-tutor-8). */
export const S1Tap6 = { ...base, Video };
