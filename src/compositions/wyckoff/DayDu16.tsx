import React from "react";
import { Ban, Brain, Calculator, ClipboardList, Clock, Database, Droplets, Gauge, Layers, Lightbulb, ListOrdered, PieChart, Puzzle, Scale, Search, ShieldAlert, ShoppingBasket, Target, TrendingDown, TriangleAlert, Wallet } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, StepList } from "../../components/ban-phan-tich/visuals2";
import type { Bar } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, TwoCol } from "../co-ban/Chuong2";
import { ChainRow, ChartCard, Disclaimer, Level, LoopRing, Note, PARTS_WYCKOFF, Pill, Quote, card, goalsScene, mythScene, on, practiceScene, quizPair, strict, summaryScene, Row, Chips } from "./dayDuKit";
import DATA from "../../../public/wyckoff/day-du-1-1/data/bieu-do.json";

/**
 * Khóa Phương pháp Wyckoff, bài 1.6 Khung ra quyết định theo xác suất, bản giảng đầy đủ.
 * Dàn ý `episodes/wyckoff/1-6.md`, lời đọc `scripts/wyckoff/day-du-1-6/`, dùng lại biểu đồ mô phỏng của bài 1.1.
 */

const BARS = [...DATA.past, ...DATA.a] as Bar[];
const X = DATA.index;
const AMBER = "#B7791F";
const EIGHT = ["Dữ liệu thị\u00a0trường", "Trích xuất bằng\u00a0chứng", "Cập nhật giả\u00a0thuyết", "Đánh giá độ\u00a0tin\u00a0cậy", "Phân bổ danh\u00a0mục", "Quản trị rủi\u00a0ro", "Quyết định", "Đánh giá kết\u00a0quả"];

const S1: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const back = w("An làm đủ mọi việc");
  const right = w("Bài này đưa ra");
  const label: React.CSSProperties = { fontSize: 21, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 };
  return (
    <>
      <BpTitle kicker="Mở bài" title="Mua trước, nghĩ sau" />
      <Full gap={34}>
        <div>
          <div style={{ ...label, color: BP.loss }}>Cách của An</div>
          <ChainRow tone={BP.loss} steps={["Mua lúc 10 giờ", "Đọc tin", "Xem biểu đồ", "Tìm lý do"]} at={[w("Bạn An mua"), w("đọc tin"), w("xem biểu đồ"), w("và tìm lý do")]} />
        </div>
        <Row zoom={1}>
          <Quote style={{ flex: 1 }} at={w("lý do nào cũng có vẻ")} tone={BP.loss} text="Mua xong, lý do nào cũng có vẻ hợp lý" />
          <Quote style={{ flex: 1 }} at={back} tone={BP.loss} text="Đủ mọi việc, chỉ là ngược thứ tự" />
        </Row>
        <div style={{ opacity: on(frame, right) }}>
          <div style={{ ...label, color: BP.teal }}>Khung của bài này</div>
          <ChainRow tone={BP.teal} steps={["Xem biểu đồ, dữ liệu", "Tìm lý do, phản biện", "Tính tiền và rủi ro", "Quyết định"]} at={[right, right + 10, right + 20, w("để quyết định nằm gần cuối")]} />
        </div>
      </Full>
    </>
  );
};

const S2 = goalsScene(5, [
  ["Tám bước", "Kể được khung và nhiệm vụ từng bước", ListOrdered, "Một, kể được tám bước"],
  ["Số cổ phiếu tối đa", "Tính từ mức lỗ mà bạn chấp nhận", Calculator, "Hai, tính được số"],
  ["Tin cậy hay xác suất", "Hai thứ rất nhiều người nhầm lẫn", Gauge, "Ba, phân biệt độ tin cậy"],
], "Bốn bài trước");

const S3: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const at = [w("Dữ liệu thị trường"), w("trích xuất bằng chứng"), w("cập nhật giả thuyết"), w("đánh giá độ tin cậy"), w("phân bổ danh mục"), w("quản trị rủi ro"), w("quyết định đầu tư"), w("rồi đánh giá kết quả")];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Toàn bộ khung tám bước" />
      <TwoCol
        left={<LoopRing labels={EIGHT} kicker="Khung tám bước" title={"Ra quyết\u00a0định theo xác\u00a0suất"} at={at} backAt={w("Sau đó quay lại từ đầu")} actFrom={4} />}
        right={
          <>
            <Note label="So với bài 1.1" icon={Puzzle} tone="ink" at={w("Nếu bạn nhớ tám bước")} lines={[{ t: "Phiên bản chi tiết hơn", at: w("thì đây là phiên bản") }]} />
            <Note label="Điểm khác quan trọng" icon={ShieldAlert} at={w("Điểm khác quan trọng")} lines={[{ t: "Vốn và rủi ro đứng trước quyết định", at: w("là phân bổ vốn và rủi ro"), b: "→" }, { t: "Biết mình bỏ bao nhiêu", at: w("bạn đã biết mình bỏ"), b: "✓" }, { t: "Biết có thể mất bao nhiêu", at: w("và có thể mất"), b: "✓" }]} />
          </>
        }
      />
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước 1 và 2: dữ liệu, bằng chứng" />
      <Full gap={24}>
        <Row>
          <Note style={{ flex: 1 }} label="1. Dữ liệu thị trường" icon={Database} tone="ink" at={w("Bước một, dữ liệu")} lines={[{ t: "Giá mở, cao, thấp, đóng", at: w("giá mở, cao") }, { t: "Khối lượng, lịch sử biến động", at: w("khối lượng, lịch sử") }, { t: "Các vùng hỗ trợ, kháng cự", at: w("các vùng hỗ trợ") }, { t: "Chỉ số chung, ngành, vĩ mô", at: w("chỉ số chung") }]} />
          <Note style={{ flex: 1 }} label="2. Trích xuất bằng chứng" icon={Search} at={w("Bước hai, trích xuất")} lines={[{ t: "Cấu trúc xu hướng", at: w("Cấu trúc xu hướng") }, { t: "Vùng đi ngang", at: w("vùng đi ngang") }, { t: "Sự kiện Wyckoff", at: w("sự kiện Wyckoff") }, { t: "Thay đổi biên độ, khối lượng", at: w("thay đổi của biên độ") }]} />
        </Row>
        <Row>
          <Quote style={{ flex: 1 }} at={w("Nhớ tách rõ")} tone={AMBER} size={29} text="Tách rõ: thứ quan sát được và nhận định suy ra" />
          <Note style={{ flex: 1 }} label="Như đi chợ" icon={ShoppingBasket} at={w("Dữ liệu giống như nguyên liệu")} lines={[{ t: "Bằng chứng là thứ bạn bỏ vào giỏ", at: w("Bằng chứng là những thứ") }]} />
        </Row>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước 3 và 4: giả thuyết, độ tin cậy" />
      <Full gap={22}>
        <Row>
          <Note style={{ flex: 1 }} label="3. Cập nhật giả thuyết" icon={Lightbulb} at={w("Bước ba, cập nhật")} lines={[{ t: "Đang tích lũy", at: w("đang tích lũy") }, { t: "Tái tích lũy", at: w("tái tích lũy") }, { t: "Phân phối", at: w("phân phối") }, { t: "Tái phân phối", at: w("tái phân phối") }, { t: "Xu hướng hiện tại tiếp tục", at: w("xu hướng hiện tại") }, { t: "Cấu trúc thất bại", at: w("hoặc cấu trúc thất bại") }]} />
          <Note style={{ flex: 1 }} label="4. Đánh giá độ tin cậy" icon={Gauge} tone="ink" at={w("Bước bốn, đánh giá")} lines={[{ t: "Có bao nhiêu bằng chứng?", at: w("Có bao nhiêu bằng chứng"), b: "1" }, { t: "Chất lượng ra sao?", at: w("Chất lượng ra sao"), b: "2" }, { t: "Có nhất quán không?", at: w("Chúng có nhất quán"), b: "3" }, { t: "Có bằng chứng trái chiều không?", at: w("Có bằng chứng trái chiều"), b: "4" }, { t: "Thị trường chung ủng hộ hay cản trở?", at: w("Và bối cảnh thị trường"), b: "5" }]} />
        </Row>
        <Quote at={w("Đừng cố ép")} tone={AMBER} size={30} text="Đừng ép mọi diễn biến vào một mô hình duy nhất" />
      </Full>
    </>
  );
};

/** Tỷ trọng theo độ tin cậy, có mức trần. */
const WeightBars: React.FC<{ low: number; high: number; cap: number }> = ({ low, high, cap }) => {
  const frame = useCurrentFrame();
  const bars: [string, number, number, string][] = [["Rất thấp", 4, low, BP.faint], ["Thấp", 46, low + 8, AMBER], ["Cao hơn", 128, high, BP.teal]];
  return (
    <div style={{ ...card, padding: "18px 24px" }}>
      <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: 3, color: BP.teal }}>TỶ TRỌNG THEO ĐỘ TIN CẬY</div>
      <svg width="100%" height={236} viewBox="0 0 600 236" fontFamily={BP.sans}>
        {bars.map(([t, h, f, c], i) => (
          <g key={t}>
            <rect x={60 + i * 180} y={196 - h * on(frame, f, 20)} width={120} height={h * on(frame, f, 20)} rx={8} fill={c} />
            <text x={120 + i * 180} y={226} textAnchor="middle" fontSize={24} fontWeight={800} fill={BP.muted} opacity={on(frame, f)}>{t}</text>
          </g>
        ))}
        <line x1={20} x2={580} y1={196} y2={196} stroke={BP.ink} strokeWidth={3} />
        <line x1={20} x2={20 + 560 * on(frame, cap, 18)} y1={48} y2={48} stroke={BP.loss} strokeWidth={5} strokeDasharray="14 9" />
        <text x={24} y={34} fontSize={25} fontWeight={900} fill={BP.loss} opacity={on(frame, cap + 8)}>mức trần</text>
      </svg>
    </div>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước 5: phân bổ danh mục" />
      <TwoCol
        left={
          <StepList
            size={30}
            gap={14}
            dimPast
            items={[
              { title: "Bao nhiêu phần trăm vốn cho ý tưởng này?", at: w("Bao nhiêu phần trăm vốn"), icon: Wallet },
              { title: "Có đang tập trung quá nhiều vào một mã, một ngành?", at: w("Danh mục có đang"), icon: PieChart },
              { title: "Còn chỗ để tăng thêm nếu giả thuyết mạnh lên?", at: w("Còn chỗ để tăng"), icon: Layers },
              { title: "So với cơ hội khác, ý tưởng này đứng thứ mấy?", at: w("Và so với các cơ hội"), icon: ListOrdered },
            ]}
          />
        }
        right={
          <>
            <WeightBars low={w("Độ tin cậy thấp")} high={w("Độ tin cậy cao hơn")} cap={w("nhưng luôn có mức trần")} />
            <Quote at={w("Không có ý tưởng nào")} tone={BP.loss} size={28} text="Không ý tưởng nào đáng để dồn hết tiền" />
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước 6: quản trị rủi ro" />
      <Full gap={24}>
        <Chips
          cols={3}
          height={172}
          chips={[
            { title: "Điều kiện vô hiệu", text: "Khi nào giả thuyết không còn đúng", icon: Ban, at: w("Điều kiện vô hiệu của"), tone: "loss" },
            { title: "Mức lỗ tối đa", text: "Mất bao nhiêu là chấp nhận được", icon: Target, at: w("Mức lỗ tối đa"), tone: "loss" },
            { title: "Thanh khoản", text: "Lúc muốn bán có bán được không", icon: Droplets, at: w("Rủi ro thanh khoản"), tone: "loss" },
            { title: "Thị trường chung", text: "Cả thị trường cùng đi xuống", icon: TrendingDown, at: w("Rủi ro thị trường chung"), tone: "loss" },
            { title: "Tập trung danh mục", text: "Quá nhiều vào một chỗ", icon: PieChart, at: w("Rủi ro tập trung"), tone: "loss" },
            { title: "Khác kỳ vọng", text: "Thực tế đi khác dự tính", icon: TriangleAlert, at: w("Và rủi ro khi thực tế"), tone: "loss" },
          ]}
        />
        <Quote at={w("Nhưng nó giống dây an toàn")} tone={BP.teal} text="Như dây an toàn: thắt trước khi xe chạy, không phải lúc sắp va chạm" />
      </Full>
    </>
  );
};

const PlanChart: React.FC<{ buy: number; stop: number; gap?: number }> = ({ buy, stop, gap }) => {
  const frame = useCurrentFrame();
  return (
    <ChartCard
      bars={BARS}
      replay={X.breakA + 1}
      width={REPORT_W}
      height={510}
      from={24}
      to={X.breakA + 6}
      pMin={17.4}
      pMax={21.5}
      zone={[X.lo, X.hi]}
      title="Biểu đồ của bài 1.1 · nến ngày"
      annotate={(s) => (
        <g>
          <Level s={s} price={20.7} text="Mua giả định: 20,7" color={BP.teal} o={on(frame, buy, 16)} />
          <Level s={s} price={17.9} text="Vô hiệu: 17,9" color={BP.loss} o={on(frame, stop, 16)} below />
          {gap === undefined ? null : (
            <g opacity={on(frame, gap)}>
              <line x1={s.x(X.breakA + 2)} x2={s.x(X.breakA + 2)} y1={s.y(20.7)} y2={s.y(17.9)} stroke={BP.ink} strokeWidth={5} />
              <Pill x={s.x(X.breakA + 2) - 110} y={s.y(19.1)} text="lỗ 2,8 / cổ phiếu" color={BP.ink} size={23} o={1} />
            </g>
          )}
        </g>
      )}
    />
  );
};

const S8: SceneRenderer = ({ cue, speechFrames }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Mua tối đa bao nhiêu cổ phiếu?" />
      <TwoCol
        left={<PlanChart buy={w("Giả sử mua ở")} stop={w("và điều kiện vô hiệu là")} />}
        right={
          <>
            <Note label="Đề bài (giả định)" icon={Calculator} tone="ink" at={w("Vốn là 100 triệu")} lines={[{ t: "Vốn: 100 triệu đồng", at: w("Vốn là 100 triệu") }, { t: "Lỗ tối đa 1%: 1 triệu đồng", at: w("Bạn chấp nhận lỗ") }, { t: "Mua 20,7 · vô hiệu 17,9", at: w("Giả sử mua ở") }]} />
            <PauseAndTry at={w("Vậy được mua tối đa")} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự tính" prompt="Gợi ý: lỗ mỗi cổ phiếu?" />
            <Disclaimer at={w("Đây là ví dụ giả định")} />
          </>
        }
      />
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const at = [w("Nếu sai, mỗi cổ phiếu"), w("Lấy 1 triệu chia"), w("Trên sàn HOSE"), w("Tiền mua là"), w("Nếu giả thuyết sai")];
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Giải từng bước" />
      <TwoCol
        left={
          <ReportCard
            title="Phép tính số cổ phiếu"
            subtitle="Ví dụ giả định, chưa tính phí và thuế"
            column="Kết quả"
            rowHeight={76}
            at={at}
            highlights={at.map((f, i) => ({ row: i, from: f, to: at[i + 1] }))}
            rows={[
              { label: "Lỗ mỗi cổ phiếu: 20,7 − 17,9", value: "2,8 nghìn", valueAt: w("bằng 2,8 nghìn đồng") },
              { label: "1 triệu ÷ 2.800 đồng", value: "≈ 357 cổ phiếu", valueAt: w("được khoảng 357") },
              { label: "Làm tròn xuống theo lô 100", value: "300 cổ phiếu", valueAt: w("nên làm tròn xuống") },
              { label: "Tiền mua: 300 × 20.700", value: "6,21 triệu (6,2%)", valueAt: w("bằng 6 triệu 210") },
              { label: "Lỗ nếu giả thuyết sai", value: "≈ 840 nghìn", valueAt: w("lỗ khoảng 840"), minus: true },
            ]}
          />
        }
        right={
          <>
            <Note label="Không bắt đầu bằng" icon={Ban} tone="loss" at={w("ta không bắt đầu bằng câu")} lines={[{ t: "Muốn lãi bao nhiêu?", at: w("ta không bắt đầu bằng câu"), b: "✕" }]} />
            <Note label="Bắt đầu bằng" icon={ShieldAlert} at={w("Ta bắt đầu bằng câu")} lines={[{ t: "Chịu lỗ được bao nhiêu?", at: w("Ta bắt đầu bằng câu"), b: "✓" }]} />
          </>
        }
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Giới hạn của phép tính" />
      <Full gap={24}>
        <StepList
          size={31}
          gap={16}
          items={[
            { title: "Giá mở cửa thấp hơn hẳn mức vô hiệu", text: "Lỗ thực tế lớn hơn dự tính", at: w("Giá có thể mở cửa thấp"), icon: TrendingDown, tone: "loss" },
            { title: "Giảm sàn và không có người mua", text: "Muốn bán cũng không bán được", at: w("hoặc giảm sàn"), icon: Droplets, tone: "loss" },
            { title: "Cổ phiếu mới mua phải chờ về tài khoản", text: "Mấy ngày đầu chưa thể thoát ngay", at: w("cổ phiếu vừa mua phải chờ"), icon: Clock, tone: "loss" },
          ]}
        />
        <Quote at={w("con số 300 cổ phiếu")} tone={AMBER} text="300 cổ phiếu là mức tối đa, không phải mức nên mua" />
      </Full>
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Bước 7 và 8: quyết định, đánh giá lại" />
      <Full gap={24}>
        <Row>
          <Note style={{ flex: 1 }} label="7. Quyết định đầu tư" icon={Target} tone="ink" at={w("Bước bảy, quyết định")} lines={[{ t: "Mua, bán, hoặc giữ", at: w("mua, bán, giữ") }, { t: "Tăng hoặc giảm tỷ trọng", at: w("tăng, giảm tỷ trọng") }, { t: "Chờ thêm bằng chứng", at: w("hoặc chờ thêm") }, { t: "Thường rất ngắn, vì sáu bước trước đã xong", at: w("Vì sáu bước trước"), b: "→" }]} />
          <Note style={{ flex: 1.15 }} label="8. Đánh giá lại" icon={ClipboardList} at={w("Bước tám, đánh giá")} lines={[{ t: "Giả thuyết ban đầu có đúng không?", at: w("Giả thuyết ban đầu"), b: "1" }, { t: "Có bằng chứng mới không?", at: w("Có bằng chứng mới"), b: "2" }, { t: "Quyết định có hợp với dữ liệu lúc đó?", at: w("Quyết định có phù hợp"), b: "3" }, { t: "Rủi ro có được kiểm soát không?", at: w("Rủi ro có được"), b: "4" }, { t: "Có cần điều chỉnh gì không?", at: w("Và có cần điều chỉnh"), b: "5" }]} />
        </Row>
        <Quote at={w("ta quay lại bước một")} tone={BP.teal} text="Rồi quay lại bước một: khung này là một vòng lặp" />
      </Full>
    </>
  );
};

const [S12, S13] = quizPair({
  question: "Theo khung này, độ tin cậy cao nghĩa là gì?",
  answer: "C",
  revealPhrase: "Đáp án là C",
  options: [
    { key: "A", text: "Kịch bản đó chắc chắn sẽ xảy ra", ask: "A, kịch bản đó", why: "Bằng chứng mạnh vẫn có lúc sai", whyPhrase: "Đáp án A sai" },
    { key: "B", text: "Nên dồn hết vốn vào ý tưởng đó", ask: "B, nên dồn hết", why: "Nguy hiểm nhất: một lần sai có thể không còn tiền làm lại", whyPhrase: "Đáp án B nguy hiểm" },
    { key: "C", text: "Bằng chứng ủng hộ mạnh, nhưng chưa phải một xác suất chính xác", ask: "C, bằng chứng đang", why: "Muốn thành xác suất phải kiểm định trên dữ liệu lịch sử", whyPhrase: "Độ tin cậy cho biết" },
  ],
});

const TenBox: React.FC<{ title: string; sub: string; at: number; fillAt: number; bought: number; color: string; note: string; noteAt: number }> = ({ title, sub, at, fillAt, bought, color, note, noteAt }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...card, flex: 1, borderTop: `8px solid ${color}`, padding: "22px 30px 26px", opacity: on(frame, at) }}>
      <div style={{ fontFamily: BP.serif, fontSize: 38, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: BP.muted, marginTop: 2 }}>{sub}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginTop: 18 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const buy = i < bought;
          const o = on(frame, fillAt + i * 3);
          return (
            <div key={i} style={{ height: 78, borderRadius: 12, display: "grid", placeItems: "center", fontSize: 25, fontWeight: 900, background: o < 0.5 ? BP.paperDeep : buy ? color : BP.card, color: o < 0.5 ? BP.faint : buy ? "#fff" : BP.muted, border: `2.5px solid ${o < 0.5 ? BP.border : buy ? color : BP.faint}` }}>{o < 0.5 ? `Mã ${i + 1}` : buy ? "MUA" : "CHỜ"}</div>
          );
        })}
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color, marginTop: 18, opacity: on(frame, noteAt) }}>{note}</div>
    </div>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const a = w("Người thứ nhất phân tích");
  const b = w("Người thứ hai phân tích");
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Không giao dịch cũng là quyết định" />
      <Full gap={24}>
        <div style={{ display: "flex", gap: 28 }}>
          <TenBox title="Người thứ nhất" sub="Phân tích mười mã" at={a} fillAt={w("và mua cả mười")} bought={10} color={BP.loss} note="Mua cả mười" noteAt={w("và mua cả mười") + 30} />
          <TenBox title="Người thứ hai" sub="Phân tích mười mã" at={b} fillAt={w("mua một, và ghi lại")} bought={1} color={BP.teal} note="Ghi lại lý do bỏ qua chín mã" noteAt={w("và ghi lại lý do")} />
        </div>
        <Quote at={w("họ đã ra mười quyết định")} tone={BP.teal} text="Mười quyết định, chín trong số đó là chờ" />
      </Full>
    </>
  );
};

const S15 = mythScene([
  ["Khung tám bước quá chậm", "Lần đầu thì chậm. Quen rồi chỉ cần điền một tờ giấy ngắn", "Hiểu nhầm thứ nhất", "Lần đầu thì chậm thật"],
  ["Có khung thì không cần suy nghĩ", "Khung nhắc bạn đừng bỏ sót, câu trả lời vẫn là của bạn", "Hiểu nhầm thứ hai", "Khung chỉ nhắc bạn"],
  ["Đánh giá lại chỉ làm khi lỗ", "Khi lãi cũng cần xem lại, vì có những lần lãi do may mắn", "Hiểu nhầm thứ ba", "Khi lãi cũng cần"],
]);

const S16: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Tập khung này trên app" />
      <Full gap={24}>
        <AppPath steps={[{ label: "Phương pháp Wyckoff", at: w("Phần phân tích nằm ở") }, { label: "Đầu tư giả lập", at: w("Phần hành động nằm ở") }]} />
        <Row>
          <Note style={{ flex: 1 }} label="Phần phân tích" icon={Search} at={w("Phần phân tích nằm ở")} lines={[{ t: "Tab Tổng quan: bằng chứng", at: w("tab Tổng quan") }, { t: "Tab Kịch bản: giả thuyết, vô hiệu", at: w("tab Kịch bản") }]} />
          <Note style={{ flex: 1 }} label="Phần hành động" icon={Wallet} tone="ink" at={w("Phần hành động nằm ở")} lines={[{ t: "Đặt lệnh bằng tiền ảo", at: w("bạn đặt lệnh bằng tiền ảo") }, { t: "Đặt trước một quy tắc bán", at: w("và có thể đặt trước") }]} />
        </Row>
        <Quote at={w("Hãy viết mức vô hiệu")} tone={BP.teal} who="Thói quen nhỏ" text="Viết mức vô hiệu ra trước, rồi mới đặt lệnh" />
      </Full>
    </>
  );
};

const S17 = summaryScene([
  ["Vốn và rủi ro đi trước", "Khung tám bước, quyết định nằm sau phân bổ vốn và quản trị rủi ro", ListOrdered, "Thứ nhất"],
  ["Tính từ mức lỗ", "Số cổ phiếu đến từ mức lỗ chấp nhận được, không từ mức lãi mong muốn", Calculator, "Thứ hai"],
  ["Tin cậy chưa phải chắc chắn", "Và không giao dịch cũng là một quyết định", Scale, "Thứ ba"],
]);

const S18 = practiceScene({
  subtitle: "Ghi ra giấy bốn số, rồi tính",
  rows: [
    ["1. Vốn", "...", "vốn, mức lỗ"],
    ["2. Mức lỗ tối đa chấp nhận", "...", "mức lỗ tối đa"],
    ["3. Giá mua", "...", "giá mua, và"],
    ["4. Mức vô hiệu", "...", "và mức vô hiệu"],
    ["Số cổ phiếu", "Làm tròn xuống", "Từ đó tính số"],
  ],
  path: [["Đầu tư giả lập", "bạn mở trang"], ["Chọn một mã", "chọn một mã"], ["Quy tắc bán", "hãy đặt trước một quy tắc"]],
  next: { label: "Bài sau · 1.7", text: "Khóa học không làm gì, tám chương tới có gì?", phrase: "Bài sau là bài cuối", textPhrase: "khóa học này không làm gì" },
});

export const DayDu16 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.6",
  partNames: PARTS_WYCKOFF,
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 2, scene9: 2, scene10: 2, scene11: 2, scene12: 3, scene13: 3, scene14: 4, scene15: 4, scene16: 4, scene17: 5, scene18: 5 },
  host: {
    scene1: [["Bạn", "than_thien"], ["Bạn thấy điều gì", "hoai_nghi"], ["Bài này đưa ra", "nghiem_tuc"]],
    scene2: [["Sau", "than_thien"], ["Hôm nay", "vui"]],
    scene3: [["Đây", "nghiem_tuc"], ["Nghĩa là trước khi", "than_thien"]],
    scene4: [["Bước", "nghiem_tuc"], ["Dữ liệu giống như", "vui"]],
    scene5: [["Bước", "nghiem_tuc"], ["Hãy hỏi năm câu", "hoai_nghi"]],
    scene6: [["Bước", "than_thien"], ["Độ tin cậy thấp", "nghiem_tuc"]],
    scene7: [["Bước", "nghiem_tuc"], ["Bước này thường", "lo_lang"], ["Nhưng nó giống", "than_thien"]],
    scene8: [["Giờ", "than_thien"], ["Bạn hãy dừng", "hoai_nghi"]],
    scene9: [["Ta", "nghiem_tuc"], ["Để ý nhé", "vui"]],
    scene10: [["Phép", "lo_lang"], ["Vì vậy", "nghiem_tuc"]],
    scene11: [["Bước", "nghiem_tuc"], ["Trả lời xong", "than_thien"]],
    scene12: [["Đến", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene13: [["Đáp", "vui"], ["Đáp án A sai", "nghiem_tuc"]],
    scene14: [["Một", "than_thien"], ["Người thứ hai trông", "hoai_nghi"], ["Nhưng thật ra", "vui"]],
    scene15: [["Có", "nghiem_tuc"], ["Hiểu nhầm thứ hai", "hoai_nghi"], ["Khi lãi cũng", "than_thien"]],
    scene16: [["Trên", "than_thien"], ["Hãy viết mức", "nghiem_tuc"]],
    scene17: [["Tóm", "nghiem_tuc"]],
    scene18: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
  },
  renderers: { scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10, scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17, scene18: S18 },
});
