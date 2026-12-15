import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, usePop, useProgress } from "../../paper/kit";
import { Sfx, Splatter, WordCaption, useCue } from "../../paper/scene";
import { Arrow, Big, Chip, HBars, Head, Hi, Milestones, Page, Photo, Reason, Source, makeSeries, useCount, vn } from "./dola/kit";
import type { Pt } from "./dola/kit";

/**
 * "FPT: lãi tăng đều, vốn hóa mất 60%" (9:16, Sổ tay giấy, giọng Gemini Aoede, không nhạc nền, 13 trang): hội thoại hai
 * người bạn -> FPT kiếm tiền từ đâu -> cỗ máy tích sản -> bài hát "Tái sinh" -> năm 2026 -> nghịch lý lãi tăng -> khối
 * ngoại rút đi -> AI và giờ công -> khách hàng ép giá -> hợp đồng mới chậm lại -> FPT đặt cược vào AI -> định giá lại
 * -> câu hỏi mở. Số và nguồn ở `scripts/mxh/fpt/nghien-cuu.md`; lời đọc `scripts/mxh/fpt/sceneN.txt`; giọng
 * `public/mxh/fpt/`; ảnh thật Wikimedia Commons ở `public/mxh/fpt/anh/` (tác giả, giấy phép trong `nguon-anh.json`).
 * Biểu đồ dùng vốn hóa báo chí công bố, không dùng dữ liệu giá của app.
 *
 * `MXH-Fpt`: video đầy đủ. `MXH-Fpt-Mau`: từng trang không có giọng.
 */

const NUM: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };
const anh = (name: string) => staticFile(`mxh/fpt/anh/${name}.jpg`);

/* ------------------------------------------------------------------------------------------------------------------ */
/* Biểu đồ vốn hóa (tỷ đồng), dùng ở trang 3 và 5                                                                      */
/* ------------------------------------------------------------------------------------------------------------------ */

const CW = 940;
const CH = 560;
const cx = (t: number) => 70 + ((t - 2019) / 8) * 820;
const cy = (v: number) => CH - 50 - (v / 240000) * (CH - 110);

const CapAxes: React.FC<{ at: number }> = ({ at }) => {
  const p = useProgress(at, 14);
  return (
    <g opacity={Math.min(1, p * 2)}>
      <InkPath d={`M70 ${CH - 50} L ${CW - 20} ${CH - 50}`} progress={p} color={PAPER.inkSoft} width={3} />
      {[50000, 100000, 150000, 200000].map((v) => (
        <g key={v}>
          <line x1={70} x2={CW - 20} y1={cy(v)} y2={cy(v)} stroke={PAPER.inkSoft} strokeWidth={1.5} strokeDasharray="6 10" opacity={0.35} />
          <text x={60} y={cy(v) + 10} textAnchor="end" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.inkSoft} style={NUM}>
            {vn(v / 1000)}k
          </text>
        </g>
      ))}
      {[2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
        <text key={y} x={cx(y + 0.5)} y={CH - 14} textAnchor="middle" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.inkSoft} style={NUM}>
          {y}
        </text>
      ))}
      <text x={70} y={22} fontFamily={PAPER.hand} fontSize={28} fill={PAPER.inkSoft}>
        Vốn hóa FPT (tỷ đồng)
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 1: Hook, hội thoại hai người bạn ở quán cà phê                                                                */
/* ------------------------------------------------------------------------------------------------------------------ */

/** Mặt người vẽ tay: `mood` vui, buồn, ngơ ngác. */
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
  const face = <Face color={color} mood={mood} />;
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
      {face}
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
          maxWidth: 720,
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
  const l1 = cue("này", 10);
  const l2 = cue("về vùng", 110);
  const l3 = cue("công ty lỗ", 190);
  const l4 = cue("không, lãi", 230);
  const l5 = cue("lãi thế", 330);
  const l6 = cue("tớ cũng", 400);
  const sp = cue("sản", 460, 1);
  const crowd = cue("hơn 127", 520);
  const cap = cue("mất hơn", 610);
  const q = cue("chuyện gì", 720);
  const dim = interpolate(frame, [crowd - 6, crowd + 6], [1, 0.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = useImpact(cap + 8, 12);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <AbsoluteFill style={{ opacity: dim }}>
          <Photo src={anh("ca-phe")} at={0} width={900} height={330} rotate={-1.2} focus="50% 45%" caption="Ở một quán cà phê Hà Nội…" style={{ top: 160, left: 90 }} />
          <div style={{ position: "absolute", top: 610, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 18 }}>
            <Bubble at={l1} side="a">
              Cổ phiếu FPT cậu mua tích sản thế nào rồi?
            </Bubble>
            <Bubble at={l2} side="b" mood="sad">
              Về vùng thấp nhất hơn 3 năm rồi…
            </Bubble>
            <Bubble at={l3} side="a" mood="puzzled">
              Công ty lỗ à?
            </Bubble>
            <Bubble at={l4} side="b" mood="puzzled">
              Không, lãi gần 30 tỷ mỗi ngày.
            </Bubble>
            <Bubble at={l5} side="a" mood="puzzled">
              Lãi thế sao giá lại giảm?
            </Bubble>
            <Bubble at={l6} side="b" mood="sad">
              Tích mãi, mà <span style={{ color: PAPER.red, fontSize: 48 }}>sản</span> thì chưa thấy đâu!
            </Bubble>
          </div>
        </AbsoluteFill>
        <div style={{ position: "absolute", top: 1235, right: 120, opacity: dim > 0.5 ? 1 : 0, transform: "rotate(10deg)" }}>
          <Hand size={110} color={PAPER.red} at={sp}>
            ?
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 300, left: 90, width: 900, display: "flex", flexDirection: "column", gap: 26, opacity: frame >= crowd - 6 ? 1 : 0 }}>
          <Sheet at={crowd - 4} rotate={-1.4} style={{ padding: "26px 34px 18px" }}>
            <Hand size={36} color={PAPER.inkSoft}>
              Cổ đông FPT cuối năm 2025
            </Hand>
            <Big size={96}>127.488 người</Big>
          </Sheet>
          <div style={{ display: "flex", gap: 26, opacity: frame >= cap - 6 ? 1 : 0 }}>
            <Sheet at={cap - 4} rotate={1.4} style={{ padding: "26px 30px 18px", flex: 1 }}>
              <Hand size={34} color={PAPER.inkSoft}>
                Vốn hóa mất, chưa đầy 2 năm
              </Hand>
              <Big size={60} color={PAPER.red}>
                −130.000 tỷ
              </Big>
            </Sheet>
            <Sheet at={cap + 30} rotate={-1} style={{ padding: "26px 30px 18px", flex: 1 }}>
              <Hand size={34} color={PAPER.inkSoft}>
                Lợi nhuận
              </Hand>
              <Big size={60} color={PAPER.green}>
                năm nào cũng ↑
              </Big>
            </Sheet>
          </div>
        </div>
        <Splatter at={cap + 8} color={PAPER.red} cx={960} cy={920} />
        <Hand size={64} color={PAPER.ink} at={q} style={{ position: "absolute", top: 1120, left: 0, right: 0, textAlign: "center" }}>
          <Marker progress={useProgress(q + 4, 14)}>Chuyện gì đã xảy ra?</Marker>
        </Hand>
      </AbsoluteFill>
      <Source at={crowd}>Số cổ đông: báo cáo thường niên FPT 2025 (CafeF 09/04/2026) · Vốn hóa: VnBusiness 31/12/2024, CafeF 19/11/2026 · Ảnh: Radek Kucharski (CC BY 2.0)</Source>
      <WordCaption />
      {[l1, l2, l3, l4, l5, l6].map((a, i) => (
        <Sfx key={a} name={`go-${(i % 4) + 1}.wav`} dir="mxh/lam-phat" at={a - 2} volume={0.35} />
      ))}
      <Sfx name="vuot-giay.wav" at={crowd - 6} volume={0.4} />
      <Sfx name="cop.wav" at={cap + 5} volume={0.5} />
      <Sfx name="da-quang.wav" at={q + 4} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 2: FPT kiếm tiền từ đâu                                                                                       */
/* ------------------------------------------------------------------------------------------------------------------ */

const KiemTien: React.FC = () => {
  const cue = useCue();
  const net = cue("mạng", 90);
  const uni = cue("trường", 120);
  const total = cue("năm ngoái", 200);
  const sw = cue("mảng lớn nhất", 250);
  const jp = cue("riêng thị trường", 340);
  const tel = cue("viễn thông", 420);
  const edu = cue("giáo dục", 470);
  const gc = cue("giờ công", 820);
  return (
    <Page n={2}>
      <Head kicker="Muốn trả lời" size={88}>
        FPT kiếm tiền
        <br />
        <Hi at={total}>từ đâu?</Hi>
      </Head>
      <Photo src={anh("vien-thong")} at={net - 4} width={300} height={210} rotate={-2.5} focus="50% 40%" caption="Viễn thông FPT" style={{ top: 470, left: 70 }} />
      <Photo src={anh("dai-hoc-fpt")} at={uni - 4} width={300} height={210} rotate={2} focus="50% 50%" caption="Đại học FPT" style={{ top: 480, left: 390 }} />
      <Photo src={anh("fville")} at={sw - 4} width={300} height={210} rotate={-1.5} focus="50% 55%" caption="Khu làm việc phần mềm" style={{ top: 470, left: 710 }} />
      <div style={{ position: "absolute", top: 800, left: 70, width: 960 }}>
        <Sheet at={total - 4} rotate={-0.8} style={{ padding: "26px 26px 10px" }}>
          <Hand size={34} color={PAPER.inkSoft} style={NUM}>
            Doanh thu năm 2025: 70.113 tỷ đồng, theo mảng (tỷ đồng)
          </Hand>
          <HBars
            max={35382}
            width={380}
            row={72}
            labelW={330}
            font={34}
            rows={[
              { name: "Phần mềm nước ngoài", v: 35382, label: "35.382", color: PAPER.blue, at: sw },
              { name: "Viễn thông", v: 18702, label: "18.702", color: PAPER.inkSoft, at: tel },
              { name: "CNTT trong nước", v: 9093, label: "9.093", color: PAPER.inkSoft, at: tel + 8 },
              { name: "Giáo dục", v: 7009, label: "7.009", color: PAPER.inkSoft, at: edu },
            ]}
          />
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1210, left: 110, width: 420 }}>
        <Sheet at={jp - 2} rotate={-2} color={PAPER.sticky} tape={false} style={{ padding: "16px 22px" }}>
          <Hand size={34} color={PAPER.ink} style={NUM}>
            ~15.000 kỹ sư phục vụ thị trường Nhật
          </Hand>
        </Sheet>
      </div>
      <Hand size={46} color={PAPER.ink} at={gc - 30} style={{ position: "absolute", top: 1230, left: 580, right: 60, textAlign: "center", transform: "rotate(-2deg)" }}>
        bán chất xám,
        <br />
        tính theo <Hi at={gc}>giờ công</Hi>
      </Hand>
      <Source>Nhà Đầu Tư 27/01/2026, 24hmoney (KQKD 2025) · VnEconomy 22/04/2025 · Ảnh: Diane Selwyn (CC BY-SA 3.0), Mickey Đại Phát (CC0), FSO.MCP (CC BY-SA 4.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={net - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={uni - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={sw - 4} volume={0.4} />
      <Sfx name="ke-thuoc.wav" at={sw} volume={0.4} />
      <Sfx name="da-quang.wav" at={gc} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 3: Cỗ máy tích sản (2019 -> cuối 2024)                                                                        */
/* ------------------------------------------------------------------------------------------------------------------ */

const TichSan: React.FC = () => {
  const cue = useCue();
  const a = cue("năm 2019", 40);
  const b = cue("phiên cuối", 205);
  const up = cue("lên", 272);
  const x8 = cue("gấp gần", 220);
  const y24 = cue("riêng năm", 260);
  const fo = cue("khối ngoại", 420);
  const ts = cue("tích sản", 520);
  const pts: Pt[] = [
    { x: cx(2019.3), y: cy(29000), label: "~29.000", at: a + 10 },
    { x: cx(2024.16), y: cy(137800), label: "137.800", at: b + 20, color: PAPER.green, below: true },
    { x: cx(2024.5), y: cy(188000), label: "188.000", at: (b + 20 + up + 6) / 2, color: PAPER.green },
    { x: cx(2024.99), y: cy(225000), label: "225.000", at: up + 6, color: PAPER.green },
  ];
  return (
    <Page n={3}>
      <Head kicker="Thị trường từng rất yêu" size={88}>
        Cỗ máy <Hi at={ts}>tích sản</Hi>
      </Head>
      <div style={{ position: "absolute", top: 400, left: 60 }}>
        <svg width={CW} height={CH} viewBox={`0 0 ${CW} ${CH}`} style={{ overflow: "visible" }}>
          <CapAxes at={a - 10} />
          <Milestones pts={pts} />
        </svg>
      </div>
      <div style={{ position: "absolute", top: 560, left: 200, width: 330 }}>
        <Sheet at={x8} rotate={-2} color={PAPER.sticky} tape={false} style={{ padding: "14px 22px" }}>
          <Big size={70} color={PAPER.green}>
            ×7,8
          </Big>
          <Hand size={28} color={PAPER.inkSoft}>
            2019 → cuối 2024 (tự tính)
          </Hand>
        </Sheet>
      </div>
      <Photo src={anh("hose")} at={y24 - 4} width={400} height={240} rotate={-2} focus="50% 45%" caption="Sở Giao dịch Chứng khoán TP.HCM" style={{ top: 1010, left: 80 }} />
      <div style={{ position: "absolute", top: 1020, left: 540, width: 470, display: "flex", flexDirection: "column", gap: 16 }}>
        <Sheet at={y24} rotate={1.2} style={{ padding: "18px 24px" }}>
          <Big size={58} color={PAPER.green}>
            2024: +85%
          </Big>
          <Hand size={32} color={PAPER.ink} style={NUM}>
            42 phiên đóng cửa cao nhất mọi thời đại
          </Hand>
        </Sheet>
        <Chip at={fo} kind="info" size={32}>
          Khối ngoại bán · cá nhân mua
        </Chip>
      </div>
      <Source>VietNamNet 15/07/2024 · VnBusiness 29/02/2024, 31/12/2024 · Ảnh: Ngô Trung (CC BY-SA 3.0)</Source>
      <WordCaption />
      <Sfx name="but-chi.wav" at={a - 10} duration={16} volume={0.3} />
      <Sfx name="but-chi.wav" at={b + 6} duration={up + 8 - (b + 6)} volume={0.4} />
      <Sfx name="lat-the.wav" at={x8} volume={0.4} />
      <Sfx name="lat-the.wav" at={y24} volume={0.4} />
      <Sfx name="da-quang.wav" at={ts} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 4: Bài hát "Tái sinh", số cổ đông tăng gấp đôi                                                                */
/* ------------------------------------------------------------------------------------------------------------------ */

const Note: React.FC<{ x: number; y: number; at: number; ch: string }> = ({ x, y, at, ch }) => {
  const frame = useCurrentFrame();
  const p = useProgress(at, 10);
  const bob = Math.sin((frame - at) / 7) * 10;
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, fontFamily: PAPER.serif, fontWeight: 900, fontSize: 74, color: PAPER.blue, opacity: p, transform: `rotate(${(x % 3) * 6 - 6}deg)` }}>
      {ch}
    </div>
  );
};

const TaiSinh: React.FC = () => {
  const cue = useCue();
  const song = cue("hát vang", 90);
  const joke = cue("chỉ có", 160);
  const drop = cue("khoảng tám", 250);
  const odd = cue("điều lạ", 330);
  const s58 = cue("58", 420);
  const s127 = cue("127", 470);
  const gom = cue("gom", 650);
  return (
    <Page n={4}>
      <Head kicker="Khai xuân 2025" size={92}>
        Bài hát <Hi at={song}>“Tái sinh”</Hi>
      </Head>
      <Photo src={anh("truong-gia-binh")} at={song - 30} width={460} height={420} rotate={-2} focus="38% 30%" caption="Chủ tịch Trương Gia Bình" style={{ top: 440, left: 70 }} />
      <Note x={600} y={470} at={song} ch="♪" />
      <Note x={720} y={430} at={song + 8} ch="♫" />
      <Note x={850} y={480} at={song + 16} ch="♪" />
      <Hand size={44} color={PAPER.ink} at={joke} style={{ position: "absolute", top: 590, left: 580, right: 60, transform: "rotate(-2deg)" }}>
        Bài hát rất sôi động…
        <br />
        <span style={{ color: PAPER.red }}>giá cổ phiếu thì không hát theo</span>
      </Hand>
      <div style={{ position: "absolute", top: 780, left: 600, width: 400 }}>
        <Sheet at={drop - 2} rotate={2} style={{ padding: "18px 24px" }}>
          <Big size={72} color={PAPER.red}>
            −33%
          </Big>
          <Hand size={30} color={PAPER.inkSoft}>
            sau khoảng 8 tháng
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1020, left: 70, width: 940 }}>
        <Sheet at={odd - 4} rotate={-0.8} color={PAPER.sticky} tape={false} style={{ padding: "20px 26px 6px" }}>
          <Hand size={36} color={PAPER.ink}>
            Càng giảm, người mua càng đông. Số cổ đông:
          </Hand>
          <HBars
            max={127488}
            width={420}
            row={72}
            labelW={220}
            font={36}
            rows={[
              { name: "Cuối 2024", v: 58429, label: "58.429", color: PAPER.inkSoft, at: s58 },
              { name: "Cuối 2025", v: 127488, label: "127.488 (×2,2)", color: PAPER.blue, at: s127 },
            ]}
          />
        </Sheet>
      </div>
      <Hand size={40} color={PAPER.blue} at={gom} style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center" }}>
        “Giảm thì gom thêm”
      </Hand>
      <Source>CafeF 09/04/2026 (báo cáo thường niên FPT 2025), CafeF 16/10/2025 · Ảnh: FSO.MCP (CC BY-SA 4.0)</Source>
      <WordCaption />
      <Sfx name="ting.wav" at={song} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={s58} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={s127} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 5: Năm 2026, nhịp giảm chưa dừng                                                                              */
/* ------------------------------------------------------------------------------------------------------------------ */

const Nam2026: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const agm = cue("tháng 4", 80);
  const v126 = cue("126", 210);
  const v107 = cue("107", 346);
  const v86 = cue("86,2", 430);
  const peak = cue("từ đỉnh", 470);
  const sixty = cue("60", 540);
  const shake = useImpact(sixty, 14);
  const pts: Pt[] = [
    { x: cx(2019.3), y: cy(29000), at: 0 },
    { x: cx(2024.16), y: cy(137800), at: 0 },
    { x: cx(2024.5), y: cy(188000), at: 0 },
    { x: cx(2024.99), y: cy(225000), label: "225.000", at: 0 },
    { x: cx(2026.29), y: cy(126229), label: "126.229", at: v126, color: PAPER.red },
    { x: cx(2026.57), y: cy(107000), at: v107, color: PAPER.red },
    { x: cx(2026.88), y: cy(86200), label: "86.200", at: v86, color: PAPER.red, below: true },
  ];
  const ring = useProgress(peak, 14);
  const dash = useProgress(v86 + 30, 12);
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Head kicker="Năm 2026, nhịp giảm" size={88}>
          <Hi at={v86}>Chưa dừng lại</Hi>
        </Head>
        <div style={{ position: "absolute", top: 400, left: 60 }}>
          <svg width={CW} height={CH} viewBox={`0 0 ${CW} ${CH}`} style={{ overflow: "visible" }}>
            <CapAxes at={0} />
            <Milestones pts={pts} />
            <path
              d={`M${cx(2026.88)} ${cy(86200)} L ${cx(2026.95)} ${cy(89800)}`}
              stroke={PAPER.red}
              strokeWidth={5}
              strokeDasharray="8 8"
              opacity={dash}
            />
            <circle cx={cx(2024.99)} cy={cy(225000)} r={44} fill="none" stroke={PAPER.red} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} filter="url(#ink-line)" />
          </svg>
        </div>
        <div style={{ position: "absolute", top: 1000, left: 70, width: 470 }}>
          <Sheet at={agm - 4} rotate={-1.6} color={PAPER.sticky} tape={false} style={{ padding: "18px 24px" }}>
            <Hand size={32} color={PAPER.inkSoft}>
              Đại hội cổ đông, tháng 4:
            </Hand>
            <Hand size={40} color={PAPER.ink}>
              “FPT thật sự đang tái sinh”
            </Hand>
          </Sheet>
        </div>
        <div style={{ position: "absolute", top: 1010, left: 590, width: 420, opacity: frame >= sixty - 30 ? 0.12 : 1 }}>
          <Sheet at={v86 + 30} rotate={1.4} style={{ padding: "16px 22px" }}>
            <Hand size={30} color={PAPER.inkSoft}>
              11/12/2026: giá 47.600 đ
            </Hand>
            <Hand size={30} color={PAPER.inkSoft}>
              ≈ 90.000 tỷ (tự tính)
            </Hand>
          </Sheet>
        </div>
        <Hand size={36} color={PAPER.red} at={peak} style={{ position: "absolute", top: 1250, left: 80, right: 80, textAlign: "center", ...NUM }}>
          225.000 → 86.200 tỷ: mất 138.800 tỷ, −62% (tự tính)
        </Hand>
        <Splatter at={sixty} color={PAPER.red} cx={900} cy={1060} />
        <Stamp at={sixty} size={92} rotate={-8} style={{ left: 640, top: 1040 }}>
          −60%
        </Stamp>
      </AbsoluteFill>
      <Source>Nông nghiệp và Môi trường 16/04/2026 · VnBusiness 27/07/2026 · CafeF 19/11/2026 · Giá 11/12: fpt.com (IR)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={agm - 4} volume={0.4} />
      {[v126, v107, v86].map((t) => (
        <Sfx key={t} name="but-chi.wav" at={t - 14} duration={16} volume={0.4} />
      ))}
      <Sfx name="khoanh.wav" at={peak} volume={0.4} />
      <Sfx name="cop.wav" at={sixty} volume={0.55} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 6: Nghịch lý, lãi tăng mà giá giảm                                                                            */
/* ------------------------------------------------------------------------------------------------------------------ */

const NghichLy: React.FC = () => {
  const cue = useCue();
  const k = cue("lợi nhuận trước", 80);
  const k25 = cue("13", 160);
  const ten = cue("mười tháng", 220);
  const day = cue("tính ra", 290);
  const half = cue("bốc hơi", 420);
  const ask = cue("vậy ai", 500);
  const up = useProgress(half - 20, 14);
  const down = useProgress(half, 14);
  return (
    <Page n={6}>
      <Head kicker="Nghịch lý" size={90}>
        Lãi tăng, <Hi at={half}>giá giảm</Hi>
      </Head>
      <div style={{ position: "absolute", top: 450, left: 70, width: 940 }}>
        <Sheet at={k - 4} rotate={-0.8} style={{ padding: "24px 26px 8px" }}>
          <Hand size={34} color={PAPER.inkSoft}>
            Lợi nhuận trước thuế (tỷ đồng)
          </Hand>
          <HBars
            max={13039}
            width={440}
            row={76}
            labelW={260}
            font={36}
            rows={[
              { name: "2023", v: 9203, label: "9.203", color: PAPER.green, at: k },
              { name: "2024", v: 11070, label: "~11.070*", color: PAPER.green, at: k + 20 },
              { name: "2025", v: 13039, label: "13.039", color: PAPER.green, at: k25 },
            ]}
          />
          <Hand size={26} color={PAPER.inkSoft}>
            * tự tính từ mức tăng 17,8% của năm 2025
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 860, left: 70, width: 460 }}>
        <Chip at={ten} kind="pro" size={36}>
          10 tháng 2026: +16,8%
        </Chip>
        <Hand size={26} color={PAPER.inkSoft} at={ten + 10} style={{ marginTop: 10 }}>
          (từ 2026 không hợp nhất toàn bộ FPT Telecom)
        </Hand>
      </div>
      <div style={{ position: "absolute", top: 850, left: 560, width: 450 }}>
        <Sheet at={day - 2} rotate={1.6} color={PAPER.sticky} tape={false} style={{ padding: "16px 22px" }}>
          <Big size={60} color={PAPER.green}>
            ~29 tỷ/ngày
          </Big>
          <Hand size={28} color={PAPER.inkSoft}>
            tự tính: 8.836 tỷ lãi cổ đông mẹ ÷ 304 ngày
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 0, right: 0 }}>
        <svg width={1080} height={200} viewBox="0 0 1080 200">
          <Arrow d="M260 180 L 260 30" progress={up} color={PAPER.green} head={[230, 62, 260, 26, 290, 62]} />
          <text x={300} y={110} fontFamily={PAPER.serif} fontWeight={900} fontSize={52} fill={PAPER.green} opacity={up}>
            Lãi
          </text>
          <Arrow d="M700 20 L 700 170" progress={down} color={PAPER.red} head={[670, 138, 700, 174, 730, 138]} />
          <text x={740} y={110} fontFamily={PAPER.serif} fontWeight={900} fontSize={52} fill={PAPER.red} opacity={down}>
            Vốn hóa
          </text>
        </svg>
      </div>
      <Hand size={50} color={PAPER.ink} at={ask} style={{ position: "absolute", top: 1300, left: 0, right: 0, textAlign: "center" }}>
        Ai đang bán?
      </Hand>
      <Source>VnBusiness 29/02/2024 · Nhà Đầu Tư 27/01/2026 · Index.vn, Znews 18/11/2026</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={k} volume={0.35} />
      <Sfx name="lat-the.wav" at={ten} volume={0.4} />
      <Sfx name="lat-the.wav" at={day} volume={0.4} />
      <Sfx name="but-chi.wav" at={half - 20} duration={30} volume={0.4} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 7: Khối ngoại rút đi, lần đầu nói tới AI                                                                       */
/* ------------------------------------------------------------------------------------------------------------------ */

const KhoiNgoai: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const y24 = cue("năm 2024", 50);
  const y25 = cue("năm 2025", 120);
  const y26 = cue("năm nay", 190);
  const own = cue("tỷ lệ", 270);
  const ai = cue("ai", 640);
  const o39 = useProgress(own, 12);
  const o25 = useProgress(own + 50, 12);
  const dim = interpolate(frame, [ai - 4, ai + 6], [1, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = useImpact(ai, 18);
  return (
    <Page n={7}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <AbsoluteFill style={{ opacity: dim }}>
          <Head kicker="Ai đang bán?" size={90}>
            Khối ngoại <Hi at={y26}>rút đi</Hi>
          </Head>
          <div style={{ position: "absolute", top: 450, left: 70, width: 940 }}>
            <Sheet at={y24 - 4} rotate={-1} style={{ padding: "24px 26px 8px" }}>
              <Hand size={34} color={PAPER.inkSoft}>
                Nhà đầu tư nước ngoài bán ròng FPT (tỷ đồng)
              </Hand>
              <HBars
                max={18400}
                width={430}
                row={78}
                labelW={250}
                font={36}
                rows={[
                  { name: "2024", v: 6000, label: "~6.000", color: PAPER.red, at: y24 },
                  { name: "2025", v: 11600, label: "~11.600", color: PAPER.red, at: y25 },
                  { name: "2026*", v: 18400, label: ">18.400", color: PAPER.red, at: y26 },
                ]}
              />
              <Hand size={26} color={PAPER.inkSoft}>
                * tới 19/11/2026
              </Hand>
            </Sheet>
          </div>
          <div style={{ position: "absolute", top: 900, left: 70, width: 940 }}>
            <Sheet at={own - 4} rotate={0.8} color={PAPER.sticky} tape={false} style={{ padding: "20px 28px" }}>
              <Hand size={34} color={PAPER.ink}>
                Tỷ lệ sở hữu của khối ngoại
              </Hand>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 60, marginTop: 10, height: 190 }}>
                <div style={{ textAlign: "center" }}>
                  <Big size={48}>39%</Big>
                  <div style={{ width: 120, height: 150 * o39, background: PAPER.blue, opacity: 0.85, margin: "6px auto 0", filter: "url(#ink-rough)" }} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <Big size={48} color={PAPER.red}>
                    &gt;25%
                  </Big>
                  <div style={{ width: 120, height: 98 * o25, background: PAPER.red, opacity: 0.85, margin: "6px auto 0", filter: "url(#ink-rough)" }} />
                </div>
                <Hand size={34} color={PAPER.inkSoft} style={{ flex: 1, paddingBottom: 10 }}>
                  cuối 2025 → 19/11/2026; room ngoại trống nhiều nhất từ trước tới nay
                </Hand>
              </div>
            </Sheet>
          </div>
        </AbsoluteFill>
        <Splatter at={ai} color={PAPER.red} cx={540} cy={820} />
        <Stamp at={ai} size={260} rotate={-6} style={{ left: 300, top: 640 }}>
          AI
        </Stamp>
        <Hand size={44} color={PAPER.ink} at={ai + 10} style={{ position: "absolute", top: 1090, left: 0, right: 0, textAlign: "center" }}>
          lý do được nhắc nhiều nhất
        </Hand>
      </AbsoluteFill>
      <Source>VnBusiness 27/07/2026 · CafeF 12/11/2026, 19/11/2026</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={y24} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={y26} volume={0.35} />
      <Sfx name="lat-the.wav" at={own - 4} volume={0.4} />
      <Sfx name="cop.wav" at={ai} volume={0.6} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 8: AI và mô hình bán giờ công                                                                                 */
/* ------------------------------------------------------------------------------------------------------------------ */

const People: React.FC<{ at: number; swap: number }> = ({ at, swap }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={460} height={420} viewBox="0 0 460 420">
      {Array.from({ length: 100 }, (_, i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        const x = 23 + col * 46;
        const y = 22 + row * 42;
        const show = frame >= at + i * 0.6;
        const robot = i >= 60 && frame >= swap + (i - 60) * 0.8;
        if (!show) return null;
        return robot ? (
          <g key={i}>
            <rect x={x - 13} y={y - 13} width={26} height={24} rx={4} fill={PAPER.blue} />
            <circle cx={x - 5} cy={y - 3} r={3} fill={PAPER.sheet} />
            <circle cx={x + 5} cy={y - 3} r={3} fill={PAPER.sheet} />
            <line x1={x} y1={y - 13} x2={x} y2={y - 19} stroke={PAPER.blue} strokeWidth={3} />
          </g>
        ) : (
          <g key={i}>
            <circle cx={x} cy={y - 8} r={7} fill={PAPER.ink} />
            <path d={`M${x - 11} ${y + 14} Q ${x} ${y - 6}, ${x + 11} ${y + 14} Z`} fill={PAPER.ink} />
          </g>
        );
      })}
    </svg>
  );
};

const GioCong: React.FC = () => {
  const cue = useCue();
  const t65 = cue("hơn 65", 60);
  const ai = cue("nay", 170);
  const mbs = cue("một ví dụ", 230);
  const s60 = cue("60 người", 320);
  const cost = cue("chi phí", 380);
  const may = cue("giống", 470);
  const ask = cue("khách sẽ", 680);
  return (
    <Page n={8}>
      <Head kicker="Mô hình bán giờ công" size={86}>
        AI làm <Hi at={ai}>nhanh hơn</Hi>
      </Head>
      <div style={{ position: "absolute", top: 450, left: 70, width: 520 }}>
        <Sheet at={t65 - 4} rotate={-1.2} style={{ padding: "22px 26px" }}>
          <Big size={86} color={PAPER.blue}>
            &gt;65%
          </Big>
          <Hand size={34} color={PAPER.ink}>
            doanh thu phần mềm nước ngoài tính theo thời gian và số người
          </Hand>
        </Sheet>
      </div>
      <Photo src={anh("lap-trinh")} at={ai - 4} width={380} height={270} rotate={2.4} focus="55% 50%" caption="Viết mã, kiểm thử, sửa lỗi" style={{ top: 470, left: 630 }} />
      <div style={{ position: "absolute", top: 830, left: 60 }}>
        <Hand size={32} color={PAPER.inkSoft} at={mbs}>
          Ví dụ của MBS: một dự án 100 người
        </Hand>
        <People at={mbs + 6} swap={s60} />
      </div>
      <div style={{ position: "absolute", top: 900, left: 580, width: 430, display: "flex", flexDirection: "column", gap: 18 }}>
        <Sheet at={s60} rotate={1.6} color={PAPER.sticky} tape={false} style={{ padding: "14px 22px" }}>
          <Hand size={36} color={PAPER.ink}>
            60 người + tác nhân AI
          </Hand>
          <Big size={54} color={PAPER.green} style={{ opacity: useProgress(cost, 8) }}>
            chi phí −20%
          </Big>
        </Sheet>
        <Sheet at={may} rotate={-1.4} style={{ padding: "14px 22px" }}>
          <Hand size={34} color={PAPER.ink}>
            ✂ Tiệm may tính tiền theo giờ, có thêm máy may siêu tốc…
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1290, left: 150, right: 90 }}>
        <Bubble at={ask} side="a" mood="puzzled">
          Sao tôi phải trả nhiều giờ như cũ?
        </Bubble>
      </div>
      <Source>The Investor 31/10/2026 (Kenno) · CafeF 19/11/2026 (MBS) · Ảnh: Crew (CC0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={t65 - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={ai - 4} volume={0.4} />
      <Sfx name="buoc-1.wav" at={s60} volume={0.4} />
      <Sfx name="lat-the.wav" at={may} volume={0.4} />
      <Sfx name="go-2.wav" dir="mxh/lam-phat" at={ask - 2} volume={0.4} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 9: Khách hàng đổi cách chi                                                                                     */
/* ------------------------------------------------------------------------------------------------------------------ */

const KhachHang: React.FC = () => {
  const cue = useCue();
  const india = cue("các công ty", 40);
  const r1 = cue("có khách", 200);
  const r2 = cue("tự làm", 290);
  const r3 = cue("dời", 320);
  const jp = cue("ở nhật", 380);
  const yen = cue("đồng yên", 520);
  return (
    <Page n={9}>
      <Head kicker="Khách hàng đổi cách chi" size={86}>
        <Hi at={r1}>Ép giá</Hi> bằng AI
      </Head>
      <Photo src={anh("infosys")} at={india - 4} width={440} height={270} rotate={-2} focus="50% 50%" caption="Infosys, đối thủ Ấn Độ" style={{ top: 450, left: 70 }} />
      <Photo src={anh("tokyo")} at={jp - 4} width={440} height={270} rotate={2} focus="60% 50%" caption="Tokyo: thị trường lớn nhất của FPT" style={{ top: 470, left: 570 }} />
      <div style={{ position: "absolute", top: 840, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 18 }}>
        <Reason n="1" at={r1}>
          <Hand size={36} color={PAPER.ink} style={NUM}>
            Cùng khối lượng việc, đòi giá thấp hơn 25–30%
          </Hand>
        </Reason>
        <Reason n="2" at={r2}>
          <Hand size={36} color={PAPER.ink}>
            Tự làm lấy bằng công cụ AI
          </Hand>
        </Reason>
        <Reason n="3" at={r3}>
          <Hand size={36} color={PAPER.ink}>
            Dời ngân sách sang dự án AI
          </Hand>
        </Reason>
      </div>
      <div style={{ position: "absolute", top: 1240, left: 70, right: 70, display: "flex", gap: 20, flexWrap: "wrap" }}>
        <Chip at={jp + 30} kind="con" size={32}>
          Doanh nghiệp Nhật hoãn chi CNTT
        </Chip>
        <Chip at={yen} kind="con" size={32}>
          Yên yếu
        </Chip>
      </div>
      <Source>The Investor 31/10/2026 (CEO Persistent, Infosys; HSC) · CafeF 12/11/2026 · Ảnh: L'Astorina (CC BY 4.0), David Kernan (CC BY 4.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={india - 4} volume={0.4} />
      <Sfx name="buoc-1.wav" at={r1 - 4} volume={0.4} />
      <Sfx name="buoc-2.wav" at={r2 - 4} volume={0.4} />
      <Sfx name="buoc-3.wav" at={r3 - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={jp - 4} volume={0.4} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 10: Hợp đồng mới chậm lại                                                                                     */
/* ------------------------------------------------------------------------------------------------------------------ */

const MonthBar: React.FC<{ at: number; label: string; v: number; text: string }> = ({ at, label, v, text }) => {
  const p = useProgress(at, 12);
  const h = Math.abs(v) * 4.5 * p;
  const neg = v < 0;
  const base = 200;
  return (
    <div style={{ width: 150, position: "relative", height: 300 }}>
      <div style={{ position: "absolute", left: 30, width: 90, top: neg ? base : base - h, height: h, background: neg ? PAPER.red : PAPER.green, opacity: 0.85, filter: "url(#ink-rough)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: neg ? base + h + 4 : base - h - 48, textAlign: "center", opacity: p }}>
        <Big size={38} color={neg ? PAPER.red : PAPER.green}>
          {text}
        </Big>
      </div>
      <Hand size={30} color={PAPER.inkSoft} style={{ position: "absolute", top: neg ? base - 40 : base + 6, left: 0, right: 0, textAlign: "center" }}>
        {label}
      </Hand>
    </div>
  );
};

const HopDong: React.FC = () => {
  const cue = useCue();
  const h1 = cue("nửa đầu", 50);
  const q3 = cue("sang quý", 140);
  const big = cue("số hợp đồng", 220);
  const m7 = cue("tháng 7", 300);
  const m9 = cue("tháng 9", 360);
  const rule = cue("hợp đồng ký hôm nay", 430);
  return (
    <Page n={10}>
      <Head kicker="Tín hiệu sớm" size={84}>
        Hợp đồng mới <Hi at={q3}>chậm lại</Hi>
      </Head>
      <div style={{ position: "absolute", top: 440, left: 70, width: 940 }}>
        <Sheet at={h1 - 4} rotate={-1} style={{ padding: "22px 26px 8px" }}>
          <Hand size={34} color={PAPER.inkSoft}>
            Giá trị hợp đồng mới ký ở nước ngoài, tăng so với cùng kỳ
          </Hand>
          <HBars
            max={32.3}
            width={420}
            row={78}
            labelW={260}
            font={38}
            rows={[
              { name: "Nửa đầu 2026", v: 32.3, label: "+32,3%", color: PAPER.green, at: h1 },
              { name: "Quý 3/2026", v: 3.6, label: "+3,6%", color: PAPER.red, at: q3 },
            ]}
          />
          <Hand size={26} color={PAPER.inkSoft}>
            Cả 10 tháng vẫn +20,8%
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 790, left: 70, width: 400 }}>
        <Sheet at={big - 2} rotate={-1.8} color={PAPER.sticky} tape={false} style={{ padding: "16px 22px" }}>
          <Hand size={32} color={PAPER.ink}>
            Hợp đồng &gt;10 triệu USD
          </Hand>
          <Big size={70} color={PAPER.red}>
            19 → 16
          </Big>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 780, left: 500, width: 520 }}>
        <Hand size={32} color={PAPER.inkSoft} at={m7 - 6}>
          Doanh thu từ Nhật, theo tháng
        </Hand>
        <div style={{ display: "flex", gap: 14, marginTop: 0 }}>
          <MonthBar at={m7} label="T7" v={30.9} text="+30,9%" />
          <MonthBar at={m7 + 30} label="T8" v={3.9} text="+3,9%" />
          <MonthBar at={m9} label="T9" v={-9.3} text="−9,3%" />
        </div>
      </div>
      <Hand size={42} color={PAPER.ink} at={rule} style={{ position: "absolute", top: 1250, left: 60, right: 60, textAlign: "center" }}>
        <Hi at={rule + 6}>Ký hôm nay = doanh thu những năm sau</Hi>
      </Hand>
      <Source>The Investor 31/10/2026 · CafeF 12/11/2026, 17/11/2026 · Index.vn 18/11/2026</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={h1} volume={0.35} />
      <Sfx name="ke-thuoc.wav" at={q3} volume={0.35} />
      <Sfx name="lat-the.wav" at={big - 2} volume={0.4} />
      <Sfx name="da-quang.wav" at={rule + 6} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 11: FPT đặt cược vào AI                                                                                        */
/* ------------------------------------------------------------------------------------------------------------------ */

const DatCuoc: React.FC = () => {
  const cue = useCue();
  const core = cue("ban lãnh đạo", 30);
  const fac = cue("fpt dựng", 100);
  const jp = cue("riêng trung tâm", 180);
  const rev = cue("doanh thu ai", 300);
  const tenth = cue("có điều", 400);
  const goal = cue("mục tiêu", 520);
  return (
    <Page n={11}>
      <Head kicker="FPT không đứng yên" size={88}>
        Đặt cược <Hi at={core}>vào AI</Hi>
      </Head>
      <Photo src={anh("h100")} at={fac - 4} width={400} height={250} rotate={2.2} focus="50% 50%" caption="Chip NVIDIA H100" style={{ top: 440, left: 620 }} />
      <div style={{ position: "absolute", top: 450, left: 70, width: 520, display: "flex", flexDirection: "column", gap: 18 }}>
        <Reason n="2" at={fac} color={PAPER.blue}>
          <Hand size={34} color={PAPER.ink}>
            nhà máy AI ở Việt Nam và Nhật
          </Hand>
        </Reason>
        <Reason n="$200tr" at={jp} color={PAPER.blue}>
          <Hand size={32} color={PAPER.ink}>
            trung tâm dữ liệu ở Nhật; Sumitomo, SBI góp 40%
          </Hand>
        </Reason>
      </div>
      <div style={{ position: "absolute", top: 840, left: 70, width: 940 }}>
        <Sheet at={rev - 4} rotate={-0.8} style={{ padding: "22px 26px 8px" }}>
          <Hand size={34} color={PAPER.inkSoft}>
            10 tháng 2026 (tỷ đồng)
          </Hand>
          <HBars
            max={32079}
            width={400}
            row={78}
            labelW={300}
            font={34}
            rows={[
              { name: "AI và dữ liệu", v: 3292, label: "3.292 (+50%)", color: PAPER.green, at: rev },
              { name: "Phần mềm nước ngoài", v: 32079, label: "32.079", color: PAPER.inkSoft, at: tenth },
            ]}
          />
          <Hand size={30} color={PAPER.red} at={tenth + 20}>
            AI mới bằng khoảng 1/10 (tự tính)
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 1215, left: 150, width: 780 }}>
        <Sheet at={goal - 2} rotate={1.2} color={PAPER.sticky} tape={false} style={{ padding: "16px 26px", textAlign: "center" }}>
          <Hand size={38} color={PAPER.ink} style={NUM}>
            Mục tiêu 2027: ≥40% dịch vụ “AI first” (2026: 27%)
          </Hand>
        </Sheet>
      </div>
      <Source>Báo Đầu Tư 17/04/2026 · VnEconomy 22/04/2025 · Index.vn, CafeF 11/2026 · Ảnh: 极客湾Geekerwan (CC BY 3.0)</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={fac - 4} volume={0.4} />
      <Sfx name="buoc-1.wav" at={fac} volume={0.4} />
      <Sfx name="buoc-2.wav" at={jp} volume={0.4} />
      <Sfx name="ke-thuoc.wav" at={rev} volume={0.35} />
      <Sfx name="lat-the.wav" at={goal - 2} volume={0.4} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 12: Định giá lại                                                                                               */
/* ------------------------------------------------------------------------------------------------------------------ */

const DinhGia: React.FC = () => {
  const cue = useCue();
  const pe5 = cue("năm năm", 40);
  const pe85 = cue("nay", 160);
  const vc = cue("vietcap", 260);
  const gr = cue("dự báo", 360);
  const belief = cue("niềm tin", 760);
  const v = useCount(19.5, 8.5, pe85 + 20, pe85 + 60);
  return (
    <Page n={12}>
      <Head kicker="Định giá lại" size={84}>
        Trả bao nhiêu
        <br />
        cho <Hi at={pe5}>1 đồng lãi?</Hi>
      </Head>
      <div style={{ position: "absolute", top: 520, left: 70, width: 940 }}>
        <Sheet at={pe5 - 4} rotate={-1} style={{ padding: "22px 26px 8px" }}>
          <Hand size={34} color={PAPER.inkSoft}>
            P/E của FPT (giá ÷ lợi nhuận mỗi cổ phiếu)
          </Hand>
          <HBars
            max={20}
            width={420}
            row={80}
            labelW={290}
            font={38}
            rows={[
              { name: "5 năm qua", v: 19.5, label: "19–20 lần", color: PAPER.blue, at: pe5 + 10 },
              { name: "Dự phóng 2027", v: 8.5, label: `~${vn(v, 1)} lần`, color: PAPER.red, at: pe85 + 10 },
            ]}
          />
          <Hand size={26} color={PAPER.inkSoft}>
            dự phóng theo lợi nhuận năm sau của BSC
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 900, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 18 }}>
        <Reason n="30→15" at={vc} color={PAPER.red}>
          <Hand size={34} color={PAPER.ink}>
            Vietcap: hệ số P/E mục tiêu mảng phần mềm nước ngoài
          </Hand>
        </Reason>
        <Reason n="22→14%" at={gr} color={PAPER.red}>
          <Hand size={34} color={PAPER.ink}>
            Tăng trưởng lợi nhuận mỗi năm: 2021–2024 so với dự báo 2026–2029
          </Hand>
        </Reason>
      </div>
      <Hand size={44} color={PAPER.ink} at={belief - 20} style={{ position: "absolute", top: 1280, left: 60, right: 60, textAlign: "center" }}>
        Giá phản ánh <Hi at={belief}>niềm tin vào ngày mai</Hi>
      </Hand>
      <Source>CafeF 19/11/2026 (BSC) · The Investor 31/10/2026, CafeF 02/11/2026 (Vietcap)</Source>
      <WordCaption />
      <Sfx name="ke-thuoc.wav" at={pe5 + 10} volume={0.35} />
      <Sfx name="buoc-1.wav" at={vc - 4} volume={0.4} />
      <Sfx name="buoc-2.wav" at={gr - 4} volume={0.4} />
      <Sfx name="da-quang.wav" at={belief} volume={0.35} />
    </Page>
  );
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Trang 13: Kết, câu hỏi mở                                                                                            */
/* ------------------------------------------------------------------------------------------------------------------ */

const Ket: React.FC = () => {
  const cue = useCue();
  const sum = cue("tóm lại", 10);
  const bad = cue("nếu ai", 150);
  const good = cue("nếu fpt", 280);
  const q = cue("theo bạn", 420);
  const cmt = cue("bình luận", 530);
  return (
    <Page n={13}>
      <Head kicker="Câu hỏi mở" size={86}>
        AI: <Hi at={q}>đối thủ</Hi> hay <Hi at={q + 20}>động cơ</Hi>?
      </Head>
      <Hand size={40} color={PAPER.ink} at={sum} style={{ position: "absolute", top: 440, left: 120, right: 80 }}>
        FPT vẫn lãi đều, nhưng mô hình bán giờ công đang bị đặt dấu hỏi.
      </Hand>
      <div style={{ position: "absolute", top: 600, left: 70, right: 70, display: "flex", gap: 26 }}>
        <Sheet at={bad - 4} rotate={-1.6} style={{ padding: "22px 24px", flex: 1, borderTop: `8px solid ${PAPER.red}` }}>
          <Hand size={34} color={PAPER.red}>
            Nếu AI kéo giá gia công rẻ mãi
          </Hand>
          <Hand size={38} color={PAPER.ink} style={{ marginTop: 10 }}>
            lợi thế đông kỹ sư mỏng dần
          </Hand>
        </Sheet>
        <Sheet at={good - 4} rotate={1.6} style={{ padding: "22px 24px", flex: 1, borderTop: `8px solid ${PAPER.green}` }}>
          <Hand size={34} color={PAPER.green}>
            Nếu bán được giải pháp AI
          </Hand>
          <Hand size={38} color={PAPER.ink} style={{ marginTop: 10 }}>
            có thể là lần tái sinh thật sự
          </Hand>
        </Sheet>
      </div>
      <div style={{ position: "absolute", top: 970, left: 110, width: 860 }}>
        <Sheet at={q - 2} rotate={-1} color={PAPER.sticky} tape={false} style={{ padding: "30px 34px", textAlign: "center" }}>
          <Hand size={54} color={PAPER.ink}>
            Theo bạn, AI sẽ là đối thủ hay động cơ mới của FPT?
          </Hand>
        </Sheet>
      </div>
      <Hand size={48} color={PAPER.ink} at={cmt} style={{ position: "absolute", top: 1270, left: 0, right: 0, textAlign: "center" }}>
        <Marker progress={useProgress(cmt + 4, 12)}>Bình luận suy nghĩ của bạn</Marker> ↓
      </Hand>
      <Source at={sum}>Quan điểm cá nhân, không phải khuyến nghị đầu tư · Giọng đọc AI</Source>
      <WordCaption />
      <Sfx name="lat-the.wav" at={bad - 4} volume={0.4} />
      <Sfx name="lat-the.wav" at={good - 4} volume={0.4} />
      <Sfx name="ting.wav" at={cmt} volume={0.6} />
    </Page>
  );
};

const ORDER = ["hook", "kiemtien", "tichsan", "taisinh", "nam2026", "nghichly", "khoingoai", "giocong", "khachhang", "hopdong", "datcuoc", "dinhgia", "ket"];
const SCENES: Record<string, React.FC> = {
  hook: Hook,
  kiemtien: KiemTien,
  tichsan: TichSan,
  taisinh: TaiSinh,
  nam2026: Nam2026,
  nghichly: NghichLy,
  khoingoai: KhoiNgoai,
  giocong: GioCong,
  khachhang: KhachHang,
  hopdong: HopDong,
  datcuoc: DatCuoc,
  dinhgia: DinhGia,
  ket: Ket,
};

export const Fpt = makeSeries("mxh/fpt", ORDER, SCENES, { hook: 20, nam2026: 24, khoingoai: 24, ket: 75 });
