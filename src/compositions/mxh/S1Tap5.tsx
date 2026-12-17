import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, useProgress } from "../../paper/kit";
import { Sfx, WordCaption, useCue } from "../../paper/scene";
import { Arrow, Big, Chip, makeSeries, vn } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { SAFE_R, SafeCaption, SafeSource, TitleBand, Top, fade, makePage, useDrift, useGrow } from "./s1kit";
import { BondIcon, Envelope, ExampleTag, MinhCard, MoneyCols, NextEpisode, SaveCard, ShareIcon, Thought, HouseIcon, TowerIcon, useCounter } from "./s1story";

/**
 * Seri 1 "Tiền của bạn nên đi đâu?", Tập 5: Trái phiếu, Sổ tay giấy (10 trang, TikTok). Minh là nhân vật minh họa, dựng
 * theo lời kể của trái chủ Vạn Thịnh Phát trên Báo Đầu tư (2023): ra ngân hàng gửi tiết kiệm, được mời mua trái phiếu một
 * ngày trước khi vụ án vỡ lở. Kịch bản, phép tính, nguồn ở `scripts/mxh/s1-05-trai-phieu/`. Cột, thanh chạy thì để im.
 */

const DIR = "mxh/s1-05-trai-phieu";
const Page = makePage(5);
const PAPER_BG = "rgba(251,247,238,0.92)";
const TAG = "Minh là nhân vật minh họa, dựa trên lời kể của trái chủ trên Báo Đầu tư (2023)";

/* 1. Hook: 5,4% cạnh 12% ------------------------------------------------------------------------------------------- */

const RateCard: React.FC<{ title: string; rate: string; sub: string; color: string; bg: string }> = ({ title, rate, sub, color, bg }) => (
  <div style={{ width: 350, boxSizing: "border-box", background: bg, border: `5px solid ${PAPER.ink}`, borderRadius: 14, padding: "26px 10px 24px", textAlign: "center", boxShadow: "0 20px 30px -20px rgba(40,25,5,0.65)" }}>
    <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 40, color: PAPER.ink, whiteSpace: "nowrap" }}>{title}</div>
    <div style={{ height: 4, background: PAPER.inkSoft, opacity: 0.5, margin: "14px 30px 12px" }} />
    <Hand size={38} color={PAPER.inkSoft}>
      lãi một năm
    </Hand>
    <Big size={116} color={color}>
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
  const bond = cue("mua trái", 70);
  const ask = cue("vậy sao", 150);
  const leave = cue("bỏ hết", 165);
  const shake = useImpact(ask, 12);
  const pulse = 1 + 0.04 * Math.sin(frame / 6);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <div style={{ position: "absolute", top: 200, left: 110, transform: `rotate(-3deg) scale(${frame < bond ? pulse : 1})` }}>
          <RateCard title="TIẾT KIỆM" rate="5,4%" sub="gửi ngân hàng" color={PAPER.blue} bg="#E3ECF5" />
        </div>
        <div style={{ position: "absolute", top: 200, left: 550, transform: `rotate(3deg) scale(${frame >= bond ? pulse : 1})` }}>
          <RateCard title="TRÁI PHIẾU" rate="12%" sub="cho công ty vay" color={PAPER.red} bg={PAPER.sheet} />
        </div>
        <svg width={760} height={200} style={{ position: "absolute", top: 735, left: 120, overflow: "visible" }}>
          <Arrow d="M130 6 C 160 214, 560 214, 612 24" progress={useGrow(leave - 4, 20)} color={PAPER.teal} head={[578, 40, 614, 16, 630, 58]} />
        </svg>
        <Stamp at={ask} size={150} rotate={-8} style={{ left: 448, top: 722, border: "none", padding: 0 }}>
          ?
        </Stamp>
        <TitleBand top={930} size={60}>
          Lãi cao hơn ngân hàng,
          <br />
          sao nhiều người mất tiền?
        </TitleBand>
      </AbsoluteFill>
      <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1375, left: 100, width: SAFE_R - 100, textAlign: "center", lineHeight: 1.25 }}>
        Gửi 12 tháng: Vietcombank, 12/2026. Trái phiếu bất động sản khoảng 11–12%/năm (Diễn đàn Doanh nghiệp 11/12/2026)
      </Hand>
      <AbsoluteFill style={{ transform: "translateY(-240px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="cop.wav" at={ask} volume={0.45} />
      <Sfx name="vuot-giay.wav" at={leave} volume={0.3} />
    </Page>
  );
};

/* 2. Ra ngân hàng, trái phiếu là gì ---------------------------------------------------------------------------------- */

const LaGi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const house = cue("mua nhà", 20);
  const paid = cue("trả hết", 70);
  const have = cue("còn 300", 115);
  const bank = cue("ra ngân", 215);
  const save = cue("chỉ định", 250);
  const invite = cue("nhân viên", 340);
  const firm = cue("cho một", 400);
  const give = cue("vay tiền họ", 420);
  const back = cue("đưa lại", 440);
  const rate = cue("lãi bao", 480);
  const day = cue("ngày nào", 510);
  const s = useDrift(1, 1.03, 560);
  const go = useGrow(give, 26);
  const ret = useGrow(back, 26);
  return (
    <Page n={2}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Đầu tháng 10/2022, Minh ra ngân hàng" size={84}>
          Trái phiếu là gì?
        </Top>
        <MinhCard beats={[{ at: 0, asset: "lo_lang" }, { at: bank, asset: "vui" }, { at: invite, asset: "thac_mac" }]} enter={2} x={100} y={345} width={240} rotate={-3} />
        <div style={{ position: "absolute", top: 325, left: 560, opacity: fade(frame, house) * (1 - fade(frame, paid + 10)) }}>
          <HouseIcon width={260} sign="LỖ" />
        </div>
        <div style={{ position: "absolute", top: 380, left: 620, width: 270, opacity: fade(frame, bank - 4) * (1 - fade(frame, firm - 14)) }}>
          <div style={{ background: PAPER.teal, border: `5px solid ${PAPER.ink}`, borderRadius: "14px 14px 0 0", padding: "16px 0", textAlign: "center" }}>
            <Hand size={44} color="#FFFFFF">
              <b>NGÂN HÀNG</b>
            </Hand>
          </div>
          <div style={{ background: PAPER.sheet, border: `5px solid ${PAPER.ink}`, borderTop: "none", height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Hand size={38} color={PAPER.inkSoft}>
              quầy giao dịch
            </Hand>
          </div>
        </div>
        <div style={{ position: "absolute", top: 330, left: 730, opacity: fade(frame, firm - 4) }}>
          <TowerIcon width={150} />
          <Hand size={36} color={PAPER.ink} style={{ width: 170, marginLeft: -10, textAlign: "center" }}>
            công ty
          </Hand>
        </div>
        <svg width={360} height={250} style={{ position: "absolute", top: 360, left: 365, overflow: "visible" }}>
          <Arrow d="M6 106 L 340 106" progress={go} color={PAPER.green} head={[318, 88, 344, 106, 318, 124]} />
          <Arrow d="M340 250 L 6 250" progress={ret} color={PAPER.red} head={[28, 232, 2, 250, 28, 268]} />
        </svg>
        <div style={{ position: "absolute", top: 355, left: 365 + go * 190, opacity: fade(frame, have - 6) }}>
          <Envelope width={150} text="300 tr" color="#DDEFE6" />
        </div>
        <div style={{ position: "absolute", top: 520, left: 590 - ret * 190, opacity: fade(frame, back - 2) }}>
          <div style={{ width: 130, background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, borderRadius: 8, padding: "12px 0", textAlign: "center" }}>
            <Hand size={34} color={PAPER.red}>
              tờ giấy
            </Hand>
          </div>
        </div>
        <div style={{ position: "absolute", top: 650, left: 100, display: "flex", gap: 18, alignItems: "center" }}>
          <Chip at={save} kind="info" size={36}>
            Chỉ định gửi tiết kiệm
          </Chip>
          <Chip at={invite} kind="con" size={36}>
            Được mời mua
          </Chip>
        </div>
        <Sheet at={invite + 18} rotate={-0.8} style={{ position: "absolute", top: 755, left: 100, width: 800, boxSizing: "border-box", padding: "22px 34px 18px", border: `4px solid ${PAPER.ink}` }}>
          <div style={{ height: 66, display: "flex", justifyContent: "center" }}>
            <Big size={60} color={PAPER.red}>
              <Marker progress={useProgress(invite + 30, 16)}>TRÁI PHIẾU</Marker>
            </Big>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
            <Hand size={42} color={PAPER.ink} at={rate}>
              ✓ Lãi <b>bao nhiêu</b>
            </Hand>
            <Hand size={42} color={PAPER.ink} at={day}>
              ✓ <b>Ngày nào</b> trả gốc
            </Hand>
          </div>
          <Hand size={34} color={PAPER.inkSoft} at={day + 10} style={{ textAlign: "center", marginTop: 4 }}>
            gốc = số tiền đã cho vay
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>{TAG}</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={invite + 18} volume={0.3} />
      <Sfx name="da-quang.wav" at={invite + 30} volume={0.35} />
      <Sfx name="vuot-giay.wav" at={give} volume={0.3} />
    </Page>
  );
};

/* 3. Lời mời -------------------------------------------------------------------------------------------------------- */

const LoiMoi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const like = cue("cũng giống", 140);
  const sure = cue("có ngân", 185);
  const nine = cue("lãi hơn", 270);
  const gain = cue("28 triệu", 350);
  const more = cue("hơn gửi", 370);
  const five = cue("chừng 5", 395);
  const think = cue("minh cứ", 430);
  const sign = cue("đặt bút", 510);
  const s = useDrift(1, 1.03, 570);
  const shake = useImpact(sign, 10);
  const turn = fade(frame, think - 8);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="“Tôi không biết gì về trái phiếu...”" size={76}>
          Lời mời ở quầy
        </Top>
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: gain, asset: "ngac_nhien" }, { at: think, asset: "dong_y" }]} enter={2} x={100} y={345} width={260} rotate={-3} />
        <div style={{ position: "absolute", top: 380, left: 520, opacity: fade(frame, 14) * (1 - fade(frame, nine - 14)) }}>
          <BondIcon width={330} />
        </div>
        <div style={{ position: "absolute", top: 330, left: 470, opacity: fade(frame, nine - 6) }}>
          <Hand size={34} color={PAPER.inkSoft} style={{ textAlign: "center", width: 420 }}>
            Lãi sau một năm (triệu đồng)
          </Hand>
          <MoneyCols
            max={30}
            height={260}
            colW={165}
            gap={90}
            font={34}
            cols={[
              { name: "tiết kiệm 7,55%", segs: [{ v: 22.65, color: PAPER.blue, at: more - 4 }], total: "+22,7" },
              { name: "trái phiếu 9,2%", segs: [{ v: 27.6, color: PAPER.red, at: gain - 10 }], total: "+27,6" },
            ]}
          />
        </div>
        <div style={{ position: "absolute", top: 670, left: 100 }}>
          <Chip at={five} kind="pro" size={34}>
            chỉ hơn <b>5 triệu</b>
          </Chip>
        </div>
        <AbsoluteFill style={{ opacity: 1 - turn }}>
          <Thought at={like} x={180} y={800} width={710} tail="right" color={PAPER.sticky}>
            <Hand size={40} color={PAPER.ink}>
              “Giống như gửi tiết kiệm thôi anh,
            </Hand>
            <Hand size={46} color={PAPER.red} at={sure}>
              <b>có ngân hàng đảm bảo!”</b>
            </Hand>
          </Thought>
        </AbsoluteFill>
        <Sheet at={think - 4} rotate={-0.8} tape={false} style={{ position: "absolute", top: 800, left: 100, width: 800, boxSizing: "border-box", padding: "24px 34px", border: `4px solid ${PAPER.ink}` }}>
          <Hand size={40} color={PAPER.inkSoft}>
            Minh tưởng:
          </Hand>
          <Hand size={46} color={PAPER.blue}>
            <b>trái phiếu của ngân hàng</b>
          </Hand>
        </Sheet>
        <Stamp at={sign} size={58} rotate={-8} style={{ left: 655, top: 828, background: PAPER_BG, whiteSpace: "nowrap" }}>
          ĐÃ KÝ
        </Stamp>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />Tự tính: 300 × 9,2% = 27,6; 300 × 7,55% = 22,65 triệu (SCB 12 tháng, trước 8/10/2022, Báo Đầu tư)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={like - 2} volume={0.3} />
      <Sfx name="lat-the.wav" at={think - 4} volume={0.3} />
      <Sfx name="cop.wav" at={sign} volume={0.4} />
    </Page>
  );
};

/* 4. Một ngày sau ----------------------------------------------------------------------------------------------------- */

const LaiNgung: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const arrest = cue("bị bắt", 55);
  const read = cue("minh đọc", 80);
  const text = cue("minh nhắn", 210);
  const cancel = cue("hủy hợp", 260);
  const error = cue("hệ thống", 340);
  const freeze = cue("đóng băng", 400);
  const who = cue("người vay", 430);
  const firm = cue("là một", 500);
  const s = useDrift(1, 1.03, 580);
  const shake = useImpact(freeze, 12);
  const marks = [
    { at: 8, m: "6/10", v: "ký mua", color: PAPER.green },
    { at: arrest, m: "7/10", v: "vỡ lở", color: PAPER.red },
    { at: text, m: "8/10", v: "đòi hủy", color: PAPER.blue },
    { at: freeze, m: "sau đó", v: "kẹt", color: PAPER.red },
  ];
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Tháng 10/2022" color={PAPER.red} size={80}>
          Chỉ một ngày sau
        </Top>
        <svg width={800} height={40} style={{ position: "absolute", top: 420, left: 100, overflow: "visible" }}>
          <InkPath d="M0 20 L 800 20" progress={useGrow(6, 40)} color={PAPER.ink} width={6} />
        </svg>
        {marks.map((k, i) => (
          <div key={k.m} style={{ position: "absolute", top: 335, left: 100 + i * 200, width: 200, textAlign: "center", opacity: fade(frame, k.at - 6) }}>
            <Hand size={38} color={PAPER.inkSoft} style={{ height: 80 }}>
              {k.m}
            </Hand>
            <div style={{ width: 44, height: 44, margin: "3px auto 0", borderRadius: 22, background: k.color, border: `5px solid ${PAPER.ink}`, boxSizing: "border-box" }} />
            <Big size={44} color={k.color} style={{ marginTop: 16, whiteSpace: "nowrap" }}>
              {k.v}
            </Big>
          </div>
        ))}
        <MinhCard beats={[{ at: 0, asset: "vui" }, { at: read, asset: "ngac_nhien" }, { at: error, asset: "lo_lang" }]} enter={2} x={100} y={610} width={290} rotate={-3} />
        <div style={{ position: "absolute", top: 610, left: 450, width: 450, opacity: fade(frame, arrest) * (1 - fade(frame, text - 10)) }}>
          <div style={{ background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, padding: "18px 24px 24px", transform: "rotate(1.5deg)", boxShadow: "0 14px 22px -16px rgba(40,25,5,0.6)" }}>
            <Hand size={34} color={PAPER.inkSoft}>
              TIN NÓNG
            </Hand>
            <div style={{ height: 4, background: PAPER.ink, margin: "8px 0 14px" }} />
            <Big size={46} style={{ lineHeight: 1.15 }}>
              Chủ tịch Vạn Thịnh Phát bị bắt
            </Big>
          </div>
        </div>
        <Thought at={cancel - 4} x={450} y={590} width={450} tail="left" color="#DDEFE6">
          <Hand size={40} color={PAPER.ink}>
            “Hủy hợp đồng giúp tôi!”
          </Hand>
        </Thought>
        <div style={{ position: "absolute", top: 735, left: 520, opacity: fade(frame, error - 4) * (1 - fade(frame, freeze, 4)) }}>
          <div style={{ width: 380, boxSizing: "border-box", background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, borderRadius: 30, padding: "16px 20px", textAlign: "center" }}>
            <Hand size={40} color={PAPER.ink}>
              “Hệ thống đang lỗi.”
            </Hand>
          </div>
        </div>
        <Stamp at={freeze} size={54} rotate={-6} style={{ left: 520, top: 728, background: PAPER_BG, whiteSpace: "nowrap" }}>
          ĐÓNG BĂNG
        </Stamp>
        <div style={{ position: "absolute", top: 862, left: 450, width: 450, opacity: fade(frame, who - 4) }}>
          <Hand size={38} color={PAPER.ink}>
            Người vay: <span style={{ textDecoration: "line-through", textDecorationColor: PAPER.red, textDecorationThickness: 5 }}>ngân hàng</span>
          </Hand>
          <Hand size={44} color={PAPER.red} at={firm}>
            <b>một công ty xa lạ</b>
          </Hand>
        </div>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />Khởi tố, bắt tạm giam ngày 7/10/2022 (Báo Đầu tư)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={arrest} volume={0.35} />
      <Sfx name="lat-the.wav" at={cancel - 4} volume={0.3} />
      <Sfx name="lat-the.wav" at={error - 4} volume={0.3} />
      <Sfx name="cop.wav" at={freeze} volume={0.45} />
    </Page>
  );
};

/* 5. Chuyện thật (cao trào) ---------------------------------------------------------------------------------------------- */

const ChuyenThat: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const cane = cue("có bà", 115);
  const teacher = cue("có cô", 150);
  const soldier = cue("có người", 185);
  const same = cue("chỉ định", 270);
  const people = cue("43 nghìn", 235);
  const money = cue("30 nghìn", 275);
  const four = cue("bốn năm", 305);
  const pct = cue("46 phần", 360);
  const such = cue("300 triệu", 590);
  const got = cue("139", 445);
  const n = useCounter(0, 43108, people - 4, 30);
  const m = useCounter(0, 30081, money - 4, 30);
  const g = useGrow(four, Math.max(20, pct - four + 10));
  const shake = useImpact(got, 12);
  const crowd = [
    { at: cane, t: "bà bán nước mía" },
    { at: teacher, t: "cô giáo về hưu" },
    { at: soldier, t: "bộ đội về hưu" },
  ];
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Top kicker="Chuyện có thật, năm 2022" color={PAPER.red} size={80}>
          Vụ Vạn Thịnh Phát
        </Top>
        <AbsoluteFill style={{ opacity: 1 - fade(frame, people - 12, 8) }}>
          <MinhCard beats={[{ at: 0, asset: "lo_lang" }]} enter={2} x={110} y={380} width={300} rotate={-3} />
          {crowd.map((c, i) => (
            <div key={c.t} style={{ position: "absolute", top: 365 + i * 118, left: 490 + (i % 2) * 26, opacity: fade(frame, c.at - 4), transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)` }}>
              <div style={{ width: 380, boxSizing: "border-box", background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, borderRadius: 10, padding: "18px 24px", boxShadow: "0 14px 22px -16px rgba(40,25,5,0.6)" }}>
                <Hand size={44} color={PAPER.ink}>
                  {c.t}
                </Hand>
              </div>
            </div>
          ))}
          <Sheet at={same - 4} rotate={-1} color="#E3ECF5" tape={false} style={{ position: "absolute", top: 785, left: 100, width: 800, boxSizing: "border-box", padding: "24px 26px", textAlign: "center" }}>
            <Hand size={48} color={PAPER.blue}>
              Chỉ định ra ngân hàng <b>gửi tiết kiệm</b>
            </Hand>
          </Sheet>
        </AbsoluteFill>
        <div style={{ position: "absolute", top: 335, left: 100, width: 800, display: "flex", justifyContent: "space-between" }}>
          <div style={{ opacity: fade(frame, people - 4) }}>
            <Big size={108} color={PAPER.ink}>
              {vn(n)}
            </Big>
            <Hand size={40} color={PAPER.inkSoft}>
              người chờ bồi hoàn
            </Hand>
          </div>
          <div style={{ opacity: fade(frame, money - 4), textAlign: "right" }}>
            <Big size={108} color={PAPER.red}>
              {vn(m)}
            </Big>
            <Hand size={40} color={PAPER.inkSoft}>
              tỷ đồng phải trả
            </Hand>
          </div>
        </div>
        <div style={{ position: "absolute", top: 545, left: 100, width: 800, opacity: fade(frame, four - 6) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <Hand size={40} color={PAPER.ink}>
              Sau 4 năm, 11 đợt trả
            </Hand>
            <Big size={80} color={PAPER.green} style={{ opacity: fade(frame, pct - 4) }}>
              46%
            </Big>
          </div>
          <div style={{ position: "relative", height: 78, marginTop: 6, border: `4px solid ${PAPER.ink}`, borderRadius: 10, background: `repeating-linear-gradient(45deg, #F3D3CE, #F3D3CE 14px, ${PAPER.sheet} 14px, ${PAPER.sheet} 26px)`, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${46.3 * g}%`, background: PAPER.green, borderRight: `4px solid ${PAPER.ink}` }} />
            <Hand size={40} color={PAPER.red} at={pct + 6} style={{ position: "absolute", right: 90, top: 12 }}>
              <b>vẫn đang chờ</b>
            </Hand>
          </div>
        </div>
        <Sheet at={such - 4} rotate={-1} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 775, left: 100, width: 800, boxSizing: "border-box", padding: "20px 34px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <Hand size={36} color={PAPER.ink}>
                Minh cho vay
              </Hand>
              <Big size={72}>300 triệu</Big>
            </div>
            <svg width={90} height={60} style={{ overflow: "visible" }}>
              <Arrow d="M4 30 L 80 30" progress={useGrow(got - 16, 12)} color={PAPER.ink} head={[62, 12, 86, 30, 62, 48]} />
            </svg>
            <div style={{ opacity: fade(frame, got - 4) }}>
              <Hand size={36} color={PAPER.ink}>
                đến nay về chừng
              </Hand>
              <Big size={72} color={PAPER.red}>
                139 triệu
              </Big>
            </div>
          </div>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />SGGP 30/10/2026: đã trả 13.921 trên 30.081 tỷ, bằng 46,3% (tự tính); 300 × 46,3% = 139</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={such - 4} volume={0.3} />
      <Sfx name="cop.wav" at={got} volume={0.4} />
    </Page>
  );
};

/* 6. Lãi là giá của rủi ro ------------------------------------------------------------------------------------------------ */

const GiaRuiRo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const def = cue("lãi suất chính", 45);
  const gov = cue("nhà nước", 110);
  const four = cue("4,3", 165);
  const bank = cue("ngân hàng", 195);
  const nine = cue("9 phần", 235);
  const land = cue("công ty", 260);
  const twelve = cue("gần 12", 290);
  const rule = cue("người cho", 325);
  const must = cue("càng phải", 375);
  const s = useDrift(1, 1.03, 480);
  return (
    <Page n={6}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Vậy lãi cao từ đâu ra?" size={84}>
          Lãi = <Marker progress={useProgress(def + 14, 18)}>giá của rủi ro</Marker>
        </Top>
        <Hand size={38} color={PAPER.inkSoft} at={gov - 6} style={{ position: "absolute", top: 325, left: 100, width: 800, textAlign: "center" }}>
          Ai đi vay, phải trả lãi bao nhiêu một năm?
        </Hand>
        <div style={{ position: "absolute", top: 385, left: 125 }}>
          <MoneyCols
            max={12.5}
            height={350}
            colW={210}
            gap={60}
            font={40}
            cols={[
              { name: "Nhà nước", segs: [{ v: 4.33, color: PAPER.green, at: gov }], total: "4,3%", totalAt: four - 4 },
              { name: "Ngân hàng", segs: [{ v: 9.2, color: PAPER.blue, at: bank }], total: "9,2%", totalAt: nine - 4 },
              { name: "Bất động sản", segs: [{ v: 11.8, color: PAPER.red, at: land }], total: "11,8%", totalAt: twelve - 4 },
            ]}
          />
        </div>
        <Sheet at={rule - 4} rotate={-1} color={PAPER.sticky} tape={false} style={{ position: "absolute", top: 885, left: 100, width: 800, boxSizing: "border-box", padding: "18px 26px", textAlign: "center" }}>
          <Hand size={44} color={PAPER.ink}>
            Càng lo mất tiền <span style={{ color: PAPER.red, opacity: fade(frame, must) }}>→ lãi phải trả càng cao</span>
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>Trái phiếu Chính phủ 10 năm, 02/12/2026 (TC Tài chính Tiền tệ); trái phiếu mới tháng 11/2026, VIS Rating (Dân trí 14/12/2026). Kỳ hạn khác nhau</SafeSource>
      <SafeCaption />
      <Sfx name="da-quang.wav" at={def + 14} volume={0.35} />
      <Sfx name="lat-the.wav" at={rule - 4} volume={0.3} />
    </Page>
  );
};

/* 7. Được gì, mất gì ------------------------------------------------------------------------------------------------------- */

const DuocMat: React.FC = () => {
  const cue = useCue();
  const gain = cue("chừng 5", 75);
  const lose = cue("300 triệu", 125);
  const ins = cue("350", 225);
  const no = cue("còn trái", 255);
  const bear = cue("công ty không", 400);
  const s = useDrift(1, 1.03, 440);
  const a = useGrow(gain - 4, 18);
  const b = useGrow(lose - 2, 26);
  const tilt = -7 * a + 19 * b; // độ: âm là lệch về bên được, dương là lệch về bên mất
  const r = (tilt * Math.PI) / 180;
  const arm = 270;
  const pan = (side: -1 | 1) => ({ x: 400 + side * arm * Math.cos(r), y: 80 + side * arm * Math.sin(r) });
  const pl = pan(-1);
  const pr = pan(1);
  const hang = (p: { x: number; y: number }, o: number, t1: string, t2: string, color: string) => (
    <g>
      <path d={`M${p.x} ${p.y} L ${p.x - 105} ${p.y + 130} M${p.x} ${p.y} L ${p.x + 105} ${p.y + 130}`} stroke={PAPER.ink} strokeWidth={4} />
      <g opacity={o}>
        <rect x={p.x - 98} y={p.y + 52} width={196} height={78} rx={10} fill={color} stroke={PAPER.ink} strokeWidth={4} />
        <text x={p.x} y={p.y + 106} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={42} fill="#FFFFFF">
          {t1}
        </text>
      </g>
      <path d={`M${p.x - 125} ${p.y + 130} C ${p.x - 70} ${p.y + 172}, ${p.x + 70} ${p.y + 172}, ${p.x + 125} ${p.y + 130} Z`} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
      <text x={p.x} y={p.y + 206} textAnchor="middle" fontFamily={PAPER.hand} fontSize={36} fill={PAPER.ink} opacity={o}>
        {t2}
      </text>
    </g>
  );
  return (
    <Page n={7}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Giờ Minh mới tính lại" size={84}>
          Được gì, mất gì?
        </Top>
        <svg width={800} height={420} style={{ position: "absolute", top: 345, left: 100, overflow: "visible" }}>
          <path d="M400 80 L 400 380 M320 384 L 480 384" stroke={PAPER.ink} strokeWidth={10} strokeLinecap="round" filter="url(#ink-line)" />
          <path d={`M${pl.x} ${pl.y} L ${pr.x} ${pr.y}`} stroke={PAPER.ink} strokeWidth={10} strokeLinecap="round" />
          <circle cx={400} cy={80} r={15} fill={PAPER.ink} />
          {hang(pl, a, "+5 tr", "được thêm mỗi năm", PAPER.green)}
          {hang(pr, b, "300 tr", "4 năm mới về 46%", PAPER.red)}
        </svg>
        <div style={{ position: "absolute", top: 805, left: 100, width: 800, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
          <Chip at={ins - 10} kind="pro" size={37}>
            Tiền gửi: bảo hiểm tối đa <b>350 triệu</b>
          </Chip>
          <Chip at={no} kind="con" size={37}>
            Trái phiếu doanh nghiệp: nhà nước không bảo đảm
          </Chip>
          <Hand size={42} color={PAPER.red} at={bear} style={{ marginLeft: 8 }}>
            <b>Công ty không trả được, người cho vay chịu</b>
          </Hand>
        </div>
      </AbsoluteFill>
      <SafeSource>{TAG}<br />27,6 − 22,65 ≈ 5 triệu. Bảo hiểm tiền gửi: gốc và lãi, mỗi người tại mỗi ngân hàng, từ 13/7/2026. Nghị định 200/2026 (LSVN 07/07/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={ins - 10} volume={0.3} />
      <Sfx name="lat-the.wav" at={no} volume={0.3} />
    </Page>
  );
};

/* 8. Điều 1: có được bán cho mình không --------------------------------------------------------------------------------------- */

const Dieu1: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const one = cue("một loại", 75);
  const rieng = cue("riêng lẻ", 130);
  const two = cue("2 tỷ", 225);
  const only = cue("minh chỉ", 250);
  const quote = cue("cũng giống", 400);
  const leave = cue("đứng dậy", 340);
  const s = useDrift(1, 1.03, 440);
  const g2 = useGrow(two - 4, 22);
  const g3 = useGrow(only, 14);
  const shake = useImpact(leave, 12);
  const bars = [
    { g: g2, w: 800, c: PAPER.teal, l: "Điều kiện: danh mục chứng khoán từ", v: "2 tỷ", at: two },
    { g: g3, w: 120, c: PAPER.red, l: "Minh có", v: "300 triệu", at: only },
  ];
  return (
    <Page n={8}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${s})` }}>
        <Top kicker="Nếu được làm lại, Minh kiểm tra ba điều" size={74}>
          1. Có được bán cho mình không?
        </Top>
        <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: one, asset: "phan_tich" }, { at: leave, asset: "quyet_tam" }]} enter={2} x={100} y={400} width={210} rotate={-3} />
        <Sheet at={rieng - 6} rotate={0.8} tape={false} style={{ position: "absolute", top: 400, left: 360, width: 540, boxSizing: "border-box", padding: "20px 28px" }}>
          <Hand size={42} color={PAPER.teal}>
            <b>Trái phiếu riêng lẻ</b>
          </Hand>
          <Hand size={36} color={PAPER.ink} at={rieng + 18}>
            = không chào bán rộng rãi,
            <br />
            người mua phải đủ điều kiện
          </Hand>
        </Sheet>
        <div style={{ position: "absolute", top: 665, left: 100, width: 800 }}>
          {bars.map((b) => (
            <div key={b.v} style={{ opacity: fade(frame, b.at - 8), marginBottom: 10 }}>
              <Hand size={36} color={PAPER.ink}>
                {b.l} <b style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 46, color: b.c }}>{b.v}</b>
              </Hand>
              <div style={{ width: b.w * b.g, height: 36, background: b.c, border: `4px solid ${PAPER.ink}`, borderRadius: 8, boxSizing: "border-box" }} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 905, left: 100, opacity: fade(frame, quote - 2) }}>
          <div style={{ background: PAPER.sticky, border: `4px solid ${PAPER.ink}`, borderRadius: 40, padding: "12px 28px" }}>
            <Hand size={34} color={PAPER.ink}>
              “Giống như gửi tiết kiệm thôi”
            </Hand>
          </div>
        </div>
        <Stamp at={leave} size={50} rotate={-6} style={{ left: 550, top: 890, background: PAPER_BG, whiteSpace: "nowrap" }}>
          ĐI VỀ NGAY
        </Stamp>
      </AbsoluteFill>
      <SafeSource>Nghị định 200/2026/NĐ-CP, Điều 9: bình quân ít nhất 180 ngày, không tính tiền vay (Luật sư Việt Nam 07/07/2026)</SafeSource>
      <SafeCaption />
      <Sfx name="buoc-1.wav" at={one} volume={0.4} />
      <Sfx name="lat-the.wav" at={rieng - 6} volume={0.3} />
      <Sfx name="cop.wav" at={leave} volume={0.45} />
    </Page>
  );
};

/* 9. Điều 2 và 3 ---------------------------------------------------------------------------------------------------------------- */

const Dieu23: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const two = cue("hai công", 4);
  const make = cue("50 tỷ", 85);
  const owe = cue("80 tỷ", 130);
  const ponzi = cue("vay người", 165);
  const three = cue("ba đừng", 215);
  const have = cue("300 triệu", 250);
  const cap = cue("30 triệu", 300);
  const lost = cue("mất trắng", 325);
  const years = cue("hai năm", 385);
  const s = useDrift(1, 1.03, 520);
  const gMake = useGrow(make - 4, 18);
  const gOwe = useGrow(owe - 4, 18);
  const bar = (g: number, w: number, c: string, name: string, v: string, at: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 8, opacity: fade(frame, at - 8) }}>
      <Hand size={34} color={PAPER.ink} style={{ width: 170, whiteSpace: "nowrap" }}>
        {name}
      </Hand>
      <div style={{ width: w * g, height: 36, background: c, border: `4px solid ${PAPER.ink}`, borderRadius: 8, boxSizing: "border-box" }} />
      <b style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 40, color: c, whiteSpace: "nowrap" }}>{v}</b>
    </div>
  );
  return (
    <Page n={9}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Top kicker="Lưu lại trước khi cho vay" size={80}>
          Hai điều nữa
        </Top>
        <Sheet at={two} rotate={-0.6} tape={false} style={{ position: "absolute", top: 330, left: 100, width: 800, boxSizing: "border-box", padding: "16px 28px 18px" }}>
          <Hand size={42} color={PAPER.teal}>
            <b>2. Công ty lấy tiền đâu trả mình?</b>
          </Hand>
          {bar(gMake, 275, PAPER.green, "làm ra/năm", "50 tỷ", make)}
          {bar(gOwe, 440, PAPER.red, "lãi phải trả", "80 tỷ", owe)}
          <Hand size={37} color={PAPER.red} at={ponzi} style={{ marginTop: 10 }}>
            Dễ phải vay người sau trả người trước
          </Hand>
        </Sheet>
        <ExampleTag at={make - 6} style={{ left: 690, top: 262 }} />
        <Sheet at={three} rotate={0.6} tape={false} style={{ position: "absolute", top: 655, left: 100, width: 800, boxSizing: "border-box", padding: "16px 28px 18px" }}>
          <Hand size={42} color={PAPER.teal}>
            <b>3. Đừng dồn hết cho một nơi</b>
          </Hand>
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            {Array.from({ length: 10 }, (_, i) => {
              const hit = i === 0 && frame >= cap;
              return (
                <div key={i} style={{ position: "relative", width: 64, height: 64, border: `4px solid ${PAPER.ink}`, borderRadius: 8, boxSizing: "border-box", background: hit ? PAPER.red : "#DDEFE6", opacity: fade(frame, have + i * 2), display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Hand size={32} color={hit ? "#FFFFFF" : PAPER.ink}>
                    30
                  </Hand>
                  {i === 0 ? (
                    <svg width={64} height={64} style={{ position: "absolute", left: -4, top: -4, overflow: "visible" }}>
                      <path d="M2 2 L 62 62 M62 2 L 2 62" stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" opacity={fade(frame, lost)} />
                    </svg>
                  ) : null}
                </div>
              );
            })}
          </div>
          <Hand size={38} color={PAPER.ink} at={cap} style={{ marginTop: 12 }}>
            Một công ty: tối đa <b style={{ color: PAPER.red }}>30 triệu</b>
          </Hand>
          <Hand size={38} color={PAPER.ink} at={years - 6}>
            Lỡ mất: khoảng <Marker progress={useProgress(years + 4, 14)}>2 năm tiền lãi tiết kiệm</Marker> bù được
          </Hand>
        </Sheet>
      </AbsoluteFill>
      <SafeSource>Mức 30 triệu do Minh tự đặt, không phải quy định. 270 triệu × 5,4% = 14,6 triệu/năm; 30 ÷ 14,6 ≈ 2 năm</SafeSource>
      <SafeCaption />
      <Sfx name="buoc-2.wav" at={two} volume={0.4} />
      <Sfx name="buoc-3.wav" at={three} volume={0.4} />
      <Sfx name="da-quang.wav" at={years + 4} volume={0.35} />
    </Page>
  );
};

/* 10. Kết, sang Tập 6 ----------------------------------------------------------------------------------------------------------- */

const Ket: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const before = cue("lãi bao", 60);
  const ask = cue("người vay", 95);
  const only = cue("mà cho", 140);
  const next = cue("tập sau", 200);
  const own = cue("làm chủ", 245);
  const stock = cue("cổ phiếu", 290);
  const follow = cue("follow", 315);
  const s = useDrift(1, 1.03, 420);
  const swap = fade(frame, next - 8, 10);
  return (
    <Page n={10}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <AbsoluteFill style={{ opacity: 1 - swap }}>
          <Top kicker="Điều Minh rút ra" size={74}>
            Trái phiếu không xấu
          </Top>
          <MinhCard beats={[{ at: 0, asset: "thac_mac" }, { at: ask, asset: "y_tuong" }]} enter={2} x={110} y={350} width={270} rotate={-3} />
          <div style={{ position: "absolute", top: 370, left: 480, opacity: fade(frame, 10) }}>
            <BondIcon width={380} />
          </div>
          <Hand size={42} color={PAPER.inkSoft} at={before - 6} style={{ position: "absolute", top: 700, left: 110 }}>
            Khoan hỏi: “Lãi bao nhiêu?”
          </Hand>
          <div style={{ position: "absolute", top: 780, left: 100 }}>
            <SaveCard at={ask} size={43}>
              Người vay lấy gì để trả mình?
            </SaveCard>
          </div>
          <Hand size={38} color={PAPER.blue} at={only} style={{ position: "absolute", top: 930, left: 110 }}>
            Cho vay: nhiều nhất cũng chỉ nhận được lãi
          </Hand>
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: swap }}>
          <Top kicker="Tập sau, Minh thử vai khác" size={80}>
            Cho vay → làm chủ
          </Top>
          <div style={{ position: "absolute", top: 355, left: 100, display: "flex", gap: 18 }}>
            <Chip at={next} kind="info" size={36}>
              Tập này: nhận lãi
            </Chip>
            <Chip at={own} kind="pro" size={36}>
              Tập sau: làm chủ một phần
            </Chip>
          </div>
          <NextEpisode meet={stock} follow={follow} ep={6} title="Cổ phiếu" from={<BondIcon width={360} />} to={<ShareIcon width={360} />} top={470} />
        </AbsoluteFill>
      </AbsoluteFill>
      <SafeCaption />
    </Page>
  );
};

const ORDER = ["hook", "lagi", "loimoi", "laingung", "chuyenthat", "giaruiro", "duocmat", "dieu1", "dieu23", "ket"];
const SCENES: Record<string, React.FC> = {
  hook: Hook,
  lagi: LaGi,
  loimoi: LoiMoi,
  laingung: LaiNgung,
  chuyenthat: ChuyenThat,
  giaruiro: GiaRuiRo,
  duocmat: DuocMat,
  dieu1: Dieu1,
  dieu23: Dieu23,
  ket: Ket,
};

// Trang số thật (cao trào) giữ hình lâu hơn sau lời đọc để người xem kịp ghi nhớ.
const TAILS = { hook: 16, laingung: 20, chuyenthat: 50, dieu1: 20, dieu23: 26, ket: 45 };

const base = makeSeries(DIR, ORDER, SCENES, TAILS);

const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
  </AbsoluteFill>
);

/** Giọng kể chuyện như Tập 4 (`tts_cam_xuc.py`, `phong-cach.json`, giọng vi-vn-tutor-8). */
export const S1Tap5 = { ...base, Video };
