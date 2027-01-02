import React from "react";
import { interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/IBMPlexMono";
import MOC from "../../../public/mxh/cay-nen-do-ngang/moc.json";
import BD from "../../../public/mxh/cay-nen-do-ngang/bieu-do.json";

/**
 * Biểu đồ màn Đặt lệnh vẽ lại bằng nét (128 nến đọc từ khung quay, `scripts/mxh/cay-nen-do/tach_nen.py`) để nến mới chạy tiếp ngay trên đó:
 * mỗi phiên mới đẩy biểu đồ sang trái một nến, trục giá tự co giãn như biểu đồ thật. Toạ độ là px CSS của trang, đặt chồng khít lên `cuoi.jpg`.
 */

const { fontFamily: MONO } = loadFont("normal", { weights: ["400", "500", "600"], subsets: ["latin"] });
const DO = "#F87171", NGOC = "#2DD4BF", NEN_TRANG = "#17181D", CHU = "#8F969E";
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TRAI = 236.5, TRUC = 1059, PHAI = 1121, TREN = 281, DAY = 830, DAY_KL = 802;
const CU = BD.nen as number[][], MAU = MOC.chuoi, GIA_MUA = 10.2;
const M = MOC.moc;
export const CHUOI0 = MAU[0].f;
export const HET_CHUOI = MAU[MAU.length - 1].f + MAU[MAU.length - 1].dai;

/** Một phiên đang khớp: nến đỏ nhích lên bóng trên trước rồi mới xuống, nến xanh thì ngược lại */
const dangChay = (n: number[], u: number) => {
  const [o, h, l, c] = n, diem = c < o ? [o, h, (h + l) / 2 + (h - l) * 0.12, (h + l) / 2 + (h - l) * 0.2, l, c] : [o, l, (h + l) / 2, (h + l) / 2 - (h - l) * 0.1, h, c];
  const moc = [0, 0.16, 0.42, 0.54, 0.86, 1], gia = (v: number) => interpolate(v, moc, diem, kep);
  const qua = diem.filter((_, i) => moc[i] <= u).concat(gia(u));
  return [o, Math.max(...qua), Math.min(...qua), gia(u)];
};
type Nen = { n: number[]; kl: number };
const nenO = (f: number): Nen[] => [
  ...CU.map((n) => ({ n, kl: n[4] })),
  ...MAU.filter((m) => m.f <= f).map((m) => { const u = Math.min(1, (f - m.f + 1) / m.dai); return { n: dangChay(m.n, u), kl: m.kl * Math.sqrt(u) }; }),
];
const ema = (ds: Nen[], ky: 20 | 50) => {
  const he = 2 / (ky + 1);
  let v = BD.ema[`${ky}`];
  return ds.map((d, i) => (i ? (v += (d.n[3] - v) * he) : v));
};

/** Trục giá và độ trượt của từng khung: đuổi theo giá trị đúng có quán tính, nên mỗi cú rơi lún xuống trước rồi biểu đồ mới kịp co lại */
type Thang = { dich: number; tren: number; duoi: number; yDuoi: number };
const Y_TREN = BD.day - BD.moi * Math.max(BD.ema["50"], ...CU.map((n) => n[1])), Y_DUOI = BD.day - BD.moi * Math.min(...CU.map((n) => n[2]));
const THANG: Thang[] = (() => {
  const ra: Thang[] = [];
  let t: Thang = { dich: 0, tren: (BD.day - Y_TREN) / BD.moi, duoi: (BD.day - Y_DUOI) / BD.moi, yDuoi: Y_DUOI };
  for (let f = CHUOI0; f <= M.nhich; f++) {
    const ds = nenO(f), dau = Math.ceil(t.dich), thay = ds.slice(dau);
    const tren = Math.max(ema(ds, 50)[dau], ...thay.map((d) => d.n[1])), duoi = Math.min(...thay.map((d) => d.n[2]));
    t = { dich: t.dich + (ds.length - CU.length - t.dich) * 0.34, tren: t.tren + (tren - t.tren) * 0.1, duoi: t.duoi + (duoi - t.duoi) * 0.13, yDuoi: interpolate(f, [CHUOI0, HET_CHUOI], [Y_DUOI, 740], kep) };
    ra.push(t);
  }
  return ra;
})();
const thangO = (f: number) => THANG[Math.max(0, Math.min(f, M.nhich) - CHUOI0)];
const moiO = (t: Thang) => (t.yDuoi - Y_TREN) / (t.tren - t.duoi);
const yO = (t: Thang, gia: number) => Y_TREN + (t.tren - gia) * moiO(t);

/** Chỗ cây nến cao trào mở ra: ô kế tiếp, tại giá đóng cửa cuối chuỗi */
const CUOI = THANG[THANG.length - 1], GIA_CUOI = MAU[MAU.length - 1].n[3];
export const NEN = { x: BD.xCuoi + BD.buoc * (1 + MAU.length - CUOI.dich), y: yO(CUOI, GIA_CUOI), rong: 5 };

const Nhan: React.FC<{ y: number; gia: number; mau: string; chu: string }> = ({ y, gia, mau, chu }) => (
  <g><rect x={TRUC} y={y - 8.3} width={48} height={16.6} rx={1.5} fill={mau} /><text x={TRUC + 10} y={y + 3.9} fontSize={11} fontWeight={500} fill={chu}>{gia.toFixed(2)}</text></g>
);

/** `sau`: cây nến cao trào đã rơi bao nhiêu px CSS (0 khi chưa mở); `xNhan`: nhãn lệnh mua dời về đâu để chừa chỗ cho nến */
export const BieuDoRoi: React.FC<{ f: number; sau: number; xNhan?: number }> = ({ f, sau, xNhan = 640 }) => {
  const t = thangO(f), ds = nenO(f), y = (g: number) => yO(t, g);
  const x = (i: number) => BD.xCuoi + (i - (CU.length - 1) - t.dich) * BD.buoc;
  const cuoi = ds[ds.length - 1].n, gia = sau ? GIA_CUOI - sau / moiO(t) : cuoi[3], mau = sau || cuoi[3] < cuoi[0] ? DO : NGOC;
  const yGia = Math.min(y(gia), DAY_KL - 9), yMua = y(GIA_MUA);
  const de = 17 - Math.abs(yGia - yMua), lech = de > 0 ? de : 0;                      // hai nhãn giá không đè nhau: nhãn lệnh nhường lên trên
  const nhanMua = interpolate(f, [CHUOI0 - 6, CHUOI0 + 16], [894, xNhan], { ...kep, easing: (u) => u * u * (3 - 2 * u) });     // nhãn lệnh tránh sang trái, chừa chỗ cho nến
  const duong = (ky: 20 | 50) => ema(ds, ky).map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join("");
  const moc = Array.from({ length: 50 }, (_, i) => i / 2).filter((g) => y(g) > TREN + 4 && y(g) < DAY_KL - 2);
  return (
    <svg width={1680} height={872} style={{ position: "absolute", left: 0, top: 0, fontFamily: MONO }}>
      <defs><clipPath id="khungNen"><rect x={TRAI} y={TREN} width={TRUC - TRAI} height={DAY_KL - TREN} /></clipPath></defs>
      <rect x={TRAI} y={TREN} width={PHAI - TRAI} height={DAY - TREN} fill={NEN_TRANG} />
      <rect x={TRUC} y={264} width={PHAI - TRUC} height={TREN - 264} fill={NEN_TRANG} />
      {moc.map((g) => <React.Fragment key={g}><path d={`M${TRAI} ${y(g)}H${TRUC}`} stroke="#1E2127" /><text x={TRUC + 10} y={y(g) + 3.9} fontSize={11} fill={CHU}>{g.toFixed(2)}</text></React.Fragment>)}
      <g clipPath="url(#khungNen)">
        {ds.map((d, i) => <rect key={i} x={x(i) - 2.5} y={DAY_KL - d.kl} width={5} height={d.kl} fill={d.n[3] < d.n[0] ? "#6F3334" : "#216F67"} />)}
        <path d={duong(50)} stroke="#A47AC8" strokeWidth={1} fill="none" /><path d={duong(20)} stroke="#4E90C6" strokeWidth={1} fill="none" />
        {ds.map((d, i) => {
          const [o, h, l, c] = d.n, m = c < o ? DO : NGOC, a = y(Math.max(o, c)), b = y(Math.min(o, c));
          return <g key={i} fill={m}><rect x={x(i) - 0.5} y={y(h)} width={1} height={y(l) - y(h)} /><rect x={x(i) - 2.5} y={a} width={5} height={Math.max(1, b - a)} /></g>;
        })}
        {y(gia) < DAY_KL && <path d={`M${TRAI} ${y(gia)}H${TRUC}`} stroke={mau} strokeWidth={1} strokeDasharray="2 2" />}
        <path d={`M${TRAI} ${yMua}H${TRUC}`} stroke={NGOC} strokeWidth={2} />
      </g>
      <g transform={`translate(${nhanMua} ${yMua - 13})`}>
        <rect width={158} height={26} rx={6} fill={NGOC} />
        {[0, 1, 2].flatMap((a) => [0, 1].map((b) => <circle key={`${a}${b}`} cx={11 + a * 4.4} cy={10.8 + b * 4.4} r={1.3} fill="#0B2B28" />))}
        <text x={28} y={17.2} fontSize={12} fontWeight={600} fill="#0B2B28" xmlSpace="preserve">Mua 1.000 @ 10.20</text>
      </g>
      {[["T10/26", 63], ["T11/26", 85], ["T12/26", 105], ["18/12", 118]].map(([ten, i]) => <text key={ten} x={x(i as number)} y={818} fontSize={11} fontWeight={ten === "18/12" ? 400 : 600} fill={CHU} textAnchor="middle">{ten}</text>)}
      <Nhan y={yMua - lech} gia={GIA_MUA} mau={NGOC} chu="#0B2B28" /><Nhan y={yGia} gia={gia} mau={mau} chu={mau === DO ? "#3A0C0D" : "#0B2B28"} />
    </svg>
  );
};
