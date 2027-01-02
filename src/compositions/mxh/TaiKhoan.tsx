import { loadFont } from "@remotion/google-fonts/IBMPlexSans";
import React from "react";
import MOC from "../../../public/mxh/cay-nen-do-ngang/moc.json";

/**
 * Ô số dư và ảnh đại diện trên thanh trên cùng của trang, tọa độ px CSS của trang quay (1680×872). Lúc quay hai chỗ này được che
 * nên vẽ bù ở đây, đúng vị trí và kiểu chữ của app. Số dư là chữ số giả rồi mới làm mờ: không có số thật nào nằm dưới lớp mờ.
 * Mốc hiện, tối, dời chỗ do `ghep.py` đo trên khung quay (`thanh` trong moc.json).
 */

const { fontFamily } = loadFont("normal", { weights: ["400", "600"], subsets: ["latin", "vietnamese"] });
const CHU = "#E6EDF3", CHU_2 = "#C3CDD5", TIM = "#A78BFA";
const KHIEN = "M50 3L92 18 87 56 76 73 50 95 24 73 13 56 8 18Z";
// Huy hiệu "Cáo" trong bộ ảnh đại diện có sẵn của app (components/contests/month/Crest.tsx)
const CAO = "M16 24L37 35 50 32 63 35 84 24 75 55 50 78 25 55 36 57 50 70 64 57 75 55 58 57 50 65 42 57 25 55ZM28 43L43 47 45 53ZM72 43L57 47 55 53Z";

/** `f`: khung của bản quay; bỏ trống thì luôn hiện rõ (ảnh trang ở màn kết) */
export const TaiKhoan: React.FC<{ f?: number }> = ({ f }) => {
  const [, ro, doi] = f === undefined ? [0, 1, 0] : [...MOC.thanh].reverse().find((t) => t[0] <= f) ?? [0, 0, 0];
  if (!ro) return null;
  return (
    <div style={{ position: "absolute", left: -doi, top: 0, width: 1680, height: 112, fontFamily, opacity: ro, filter: ro < 1 ? "blur(3px)" : undefined }}>
      <div style={{ position: "absolute", left: 1374, top: 53, display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap" }}>
        <div style={{ width: 148 }}>
          <div style={{ fontSize: 12, lineHeight: "16px", color: CHU_2 }}>Giả lập · Tập luyện</div>
          <div style={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, color: CHU, marginTop: 2, display: "flex", gap: 8, filter: "blur(4.5px)" }}><span>88.888.888 đ</span><span>88,88%</span></div>
        </div>
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={CHU_2} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </div>
      <div style={{ position: "absolute", left: 1614, top: 54, width: 36, height: 36, boxSizing: "border-box", borderRadius: 18, border: "1.5px solid rgba(230,237,243,.6)", display: "grid", placeItems: "center" }}>
        <svg viewBox="0 0 100 100" width={27} height={27}>
          <linearGradient id="khien-cao" x1="0" y1="0" x2=".85" y2="1">
            <stop stopColor="#fff" /><stop offset=".24" stopColor={TIM} /><stop offset=".45" stopColor="#fff" /><stop offset=".54" stopColor={TIM} /><stop offset="1" stopColor={TIM} stopOpacity=".55" />
          </linearGradient>
          <path d={KHIEN} fill="#0E1118" stroke="url(#khien-cao)" strokeWidth="3" />
          <path d={KHIEN} fill={TIM} stroke={TIM} fillOpacity=".09" transform="translate(5 5) scale(.9)" />
          <path d="M50 9V87L72 68 82 54 86 22Z" fill={TIM} opacity=".1" />
          <path d={CAO} fillRule="evenodd" fill="url(#khien-cao)" />
        </svg>
      </div>
    </div>
  );
};
