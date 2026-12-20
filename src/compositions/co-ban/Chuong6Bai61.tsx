import React from "react";
import {
  Briefcase,
  Building2,
  CircleCheck,
  CircleHelp,
  CircleX,
  ClipboardList,
  Coins,
  Gem,
  HardHat,
  Landmark,
  Layers,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  TriangleAlert,
  Warehouse,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 6.1 Chọn chỉ số theo mô hình ngành, bản giảng đầy đủ "Bàn phân tích".
 * Lời đọc `scripts/co-ban/6-1/`, giọng `public/co-ban/6-1/`. Composition `CoBan-6-1`.
 * Chương 6 dùng MWG và PNJ: báo cáo hợp nhất 2025 đã kiểm toán, báo cáo thường niên 2025 của MWG,
 * báo cáo quý 2026 và văn bản giải trình của PNJ.
 */

export const LESSONS_C6 = [
  { code: "6.1", title: "Chỉ số theo ngành" },
  { code: "6.2", title: "Dấu hiệu cần điều tra" },
  { code: "6.3", title: "Hồ sơ phân tích" },
];

export const Src6: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{text}</div>
);

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC_DAYS =
  "Số ngày tồn kho = tồn kho cuối năm ÷ giá vốn × 365, năm 2025. MWG: 27.267 ÷ 124.926; PNJ: 15.835 ÷ 27.292 (tỷ đồng, hợp nhất đã kiểm toán).";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("hàng của Thế Giới Di Động nằm trong kho khoảng 80 ngày", 2.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Cùng bán lẻ, khác con số" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="Số ngày tồn kho · cuối năm 2025"
              at={a}
              max={240}
              labelWidth={130}
              barHeight={44}
              bars={[
                { label: "MWG", value: 80, text: "≈ 80 ngày", at: a },
                { label: "PNJ", value: 212, text: "≈ 212 ngày", at: cue("Của PNJ là khoảng 212 ngày", 6.0), tone: "ink" },
              ]}
            />
            <Src6 text={SRC_DAYS} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Ngân hàng" icon={Landmark} tone="ink" at={cue("Còn một ngân hàng", 12.0)}>
              <NoteLine at={cue("Còn một ngân hàng", 12.0)}>Gần như không có hàng tồn kho để tính</NoteLine>
            </NoteCard>
            <NoteCard label="Câu hỏi của bài" icon={CircleHelp} at={cue("Vậy một chỉ số tốt cho ngành này", 16.0)}>
              <NoteLine at={cue("Vậy một chỉ số tốt cho ngành này", 16.0)} bullet="?">
                Chỉ số nào cho ngành nào?
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S2: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Bài này học gì" />
    <Full gap={32}>
      <ColumnCards
        height={305}
        cards={[
          { title: "Ba câu hỏi trước", text: "Về mô hình kinh doanh", icon: CircleHelp, at: cue("Một, đặt ba câu hỏi", 3.0), tag: "1" },
          { title: "Chỉ số theo ngành", text: "Ngân hàng, bất động sản, bán lẻ, chứng khoán, bảo hiểm", icon: Layers, at: cue("Hai, chọn nhóm chỉ số", 8.0), tag: "2" },
          { title: "Không ngưỡng chung", text: "Vì sao không dùng một ngưỡng cho mọi ngành", icon: Store, at: cue("Ba, giải thích vì sao", 14.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài đầu tiên của chương 6", 18.0)} current={0} lessons={LESSONS_C6} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ba câu hỏi trước khi tính" />
    <Full gap={22}>
      <ColumnCards
        height={335}
        cards={[
          { title: "Kiếm tiền thế nào", text: "Bán hàng, cho vay hay thu phí", icon: Coins, at: cue("Câu thứ nhất", 2.0), tag: "1" },
          { title: "Tài sản nào tạo doanh thu", text: "Cửa hàng, nhà máy, dự án hay khoản cho vay", icon: Warehouse, at: cue("Câu thứ hai", 8.0), tag: "2" },
          { title: "Rủi ro lớn nhất ở đâu", text: "Hàng tồn, khách hàng vay hay tiến độ dự án", icon: TriangleAlert, at: cue("Câu thứ ba", 15.0), tag: "3" },
        ]}
      />
      <NoteCard label="Rồi mới tính" icon={ClipboardList} tone="ink" at={cue("Trả lời xong ba câu này", 22.0)}>
        <NoteLine at={cue("Trả lời xong ba câu này", 22.0)}>Danh sách chỉ số cần xem gần như tự hiện ra</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ngân hàng: nhóm chỉ số" />
    <Full gap={20}>
      <NoteCard label="Vì sao khác" icon={Landmark} tone="ink" at={cue("Với ngân hàng, tiền gửi của khách hàng", 0.5)}>
        <NoteLine at={cue("Với ngân hàng, tiền gửi của khách hàng", 0.5)}>Tiền gửi khách hàng là nguồn vốn hoạt động: D/E, CFO không so trực tiếp</NoteLine>
      </NoteCard>
      <ChipGrid
        cols={2}
        height={112}
        chips={[
          { title: "NIM · biên lãi thuần", text: "Thu nhập lãi thuần ÷ tài sản sinh lãi bình quân", icon: Coins, at: cue("NIM, biên lãi thuần", 9.0) },
          { title: "NPL · tỷ lệ nợ xấu", text: "Nợ xấu ÷ tổng dư nợ, theo định nghĩa báo cáo", icon: TriangleAlert, at: cue("NPL, tỷ lệ nợ xấu", 15.0), tone: "loss" },
          { title: "Tỷ lệ bao phủ nợ xấu", text: "Dự phòng rủi ro tín dụng ÷ nợ xấu", icon: ShieldCheck, at: cue("Tỷ lệ bao phủ nợ xấu", 20.0) },
          { title: "CASA", text: "Tỷ lệ tiền gửi không kỳ hạn", icon: Landmark, at: cue("Và CASA", 25.0) },
        ]}
      />
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ngân hàng: đọc cùng gì" />
    <Full gap={22}>
      <ChipGrid
        cols={4}
        height={120}
        chips={[
          { title: "Nhóm nợ", text: "Cơ cấu theo nhóm", icon: Layers, at: cue("Hãy đọc cùng cơ cấu nhóm nợ", 2.0) },
          { title: "Dự phòng", text: "Số dư dự phòng", icon: ShieldCheck, at: cue("số dư dự phòng", 4.0) },
          { title: "Tái cơ cấu", text: "Dư nợ được tái cơ cấu", icon: TriangleAlert, at: cue("dư nợ được tái cơ cấu", 6.0) },
          { title: "An toàn vốn", text: "Theo quy định đang áp dụng", icon: Landmark, at: cue("và mức an toàn vốn", 8.0) },
        ]}
      />
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Lưu ý về CASA" icon={Coins} tone="loss" at={cue("Một lưu ý về CASA", 12.0)}>
            <NoteLine at={cue("đây là nguồn vốn có chi phí tương đối thấp", 13.0)}>Chi phí tương đối thấp, không miễn phí</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Nhớ bài 5.2" icon={Landmark} tone="ink" at={cue("Và nhớ bài 5.2", 20.0)}>
            <NoteLine at={cue("Và nhớ bài 5.2", 20.0)}>Tài sản chủ yếu là tài chính: P/B hữu ích hơn</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bất động sản" />
    <Full gap={22}>
      <NoteCard label="Lợi nhuận theo kỳ bàn giao" icon={Building2} tone="ink" at={cue("doanh thu và lợi nhuận có thể dồn vào kỳ bàn giao", 1.0)}>
        <NoteLine at={cue("Một quý lãi lớn", 5.0)}>Một quý lãi lớn, vài quý gần như không có doanh thu: bình thường</NoteLine>
        <NoteLine at={cue("Vì vậy đừng chỉ nhìn lợi nhuận quý", 10.0)} bullet="!">
          Đừng chỉ nhìn lợi nhuận quý
        </NoteLine>
      </NoteCard>
      <ChipGrid
        cols={4}
        height={120}
        chips={[
          { title: "Tồn kho theo dự án", text: "Từng dự án", icon: HardHat, at: cue("Hãy đọc hàng tồn kho theo từng dự án", 13.0) },
          { title: "Người mua trả trước", text: "Tiền nhận trước", icon: Coins, at: cue("tiền người mua trả trước", 16.0) },
          { title: "Pháp lý, xây dựng", text: "Tiến độ", icon: ClipboardList, at: cue("tiến độ pháp lý và xây dựng", 18.0) },
          { title: "Trái phiếu, đáo hạn", text: "Lịch đáo hạn", icon: TriangleAlert, at: cue("nghĩa vụ trái phiếu và lịch đáo hạn", 21.0), tone: "loss" },
        ]}
      />
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bán lẻ" />
    <Full gap={22}>
      <NoteCard label="Doanh thu cùng cửa hàng · same-store sales" icon={Store} tone="ink" at={cue("chỉ số quan trọng là doanh thu cùng cửa hàng", 1.0)}>
        <NoteLine at={cue("tức doanh thu của những cửa hàng đã mở", 5.0)}>Doanh thu của những cửa hàng đã mở từ kỳ trước</NoteLine>
      </NoteCard>
      <ChipGrid
        cols={4}
        height={120}
        chips={[
          { title: "Mỗi cửa hàng", text: "Doanh thu, sinh lời", icon: ShoppingCart, at: cue("doanh thu và mức sinh lời trên mỗi cửa hàng", 10.0) },
          { title: "Mở và đóng", text: "Số cửa hàng", icon: Store, at: cue("số cửa hàng mở và đóng", 13.0) },
          { title: "Biên gộp", text: "Lợi nhuận gộp ÷ doanh thu", icon: Coins, at: cue("biên lợi nhuận gộp", 15.0) },
          { title: "Số ngày tồn kho", text: "Bài 3.2", icon: Warehouse, at: cue("và số ngày tồn kho", 17.0) },
        ]}
      />
      <NoteCard label="Lý do" icon={TriangleAlert} tone="loss" at={cue("Lý do: doanh thu toàn hệ thống", 19.0)}>
        <NoteLine at={cue("Lý do: doanh thu toàn hệ thống", 19.0)}>Toàn hệ thống tăng nhờ mở thêm, cửa hàng cũ có thể đang yếu đi</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Chứng khoán, bảo hiểm và nguyên tắc chung" />
    <Full gap={22}>
      <ChipGrid
        cols={2}
        height={120}
        chips={[
          { title: "Công ty chứng khoán", text: "Môi giới, ký quỹ, tự doanh; dư nợ ký quỹ, tập trung rủi ro, vốn", icon: Briefcase, at: cue("Với công ty chứng khoán", 0.5) },
          { title: "Bảo hiểm phi nhân thọ", text: "Phí, bồi thường, chi phí khai thác; đọc riêng thu nhập đầu tư", icon: ShieldCheck, at: cue("Với bảo hiểm phi nhân thọ", 11.0) },
        ]}
      />
      <NoteCard label="Nguyên tắc cho mọi ngành" icon={ClipboardList} tone="ink" at={cue("Nguyên tắc chung cho mọi ngành", 18.0)}>
        <NoteLine at={cue("ghi rõ công thức, phạm vi báo cáo và kỳ dữ liệu", 20.0)}>Ghi công thức, phạm vi báo cáo, kỳ dữ liệu</NoteLine>
        <NoteLine at={cue("so với doanh nghiệp cùng mô hình", 24.0)}>So cùng mô hình và với lịch sử của chính doanh nghiệp</NoteLine>
        <NoteLine at={cue("không dùng một ngưỡng chung", 28.0)} bullet="!">
          Không dùng một ngưỡng chung thay cho phân tích ngành
        </NoteLine>
      </NoteCard>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const SIX = ["NIM", "CASA", "Nợ xấu", "Doanh thu cùng cửa hàng", "Thời gian cửa hàng mới đạt hiệu quả", "Số ngày tồn kho (≈ 79)"];

const S9: SceneRenderer = ({ cue, speechFrames }) => {
  const a = cue("Có sáu chỉ số trên bàn", 6.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Chỉ số cho Minh Phát" />
      <TwoCol
        left={
          <ReportCard
            title="Minh Phát (giả định)"
            subtitle="Nhà bán lẻ · số ngày tồn kho 2025 ≈ 79"
            column="Chọn?"
            rowHeight={54}
            at={SIX.map((_, i) => a + i * 8)}
            rows={SIX.map((label) => ({ label, value: "?" }))}
          />
        }
        right={<PauseAndTry at={cue("dừng lại", 22.0)} countFrom={speechFrames + 12} seconds={5} prompt="Ba chỉ số nào hợp với Minh Phát?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("Ba chỉ số phù hợp là", 1.0);
  const no = cue("NIM, CASA và nợ xấu là chỉ số của ngân hàng", 20.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <ReportCard
            title="Minh Phát (giả định)"
            subtitle="Nhà bán lẻ"
            column="Chọn"
            rowHeight={54}
            at={[-60]}
            rows={[
              { label: "NIM", value: "✕", dim: true, valueAt: no },
              { label: "CASA", value: "✕", dim: true, valueAt: no },
              { label: "Nợ xấu", value: "✕", dim: true, valueAt: no },
              { label: "Doanh thu cùng cửa hàng", value: "✓", total: true, valueAt: a },
              { label: "Thời gian cửa hàng mới đạt hiệu quả", value: "✓", total: true, valueAt: a + 15 },
              { label: "Số ngày tồn kho (≈ 79)", value: "✓", total: true, valueAt: a + 30 },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Câu hỏi vận hành" icon={CircleCheck} at={cue("Mỗi chỉ số trả lời một câu hỏi vận hành", 8.0)}>
              <NoteLine at={cue("cửa hàng cũ có bán tốt hơn không", 10.0)}>Cửa hàng cũ có bán tốt hơn?</NoteLine>
              <NoteLine at={cue("cửa hàng mới cần bao lâu để có lãi", 12.0)}>Cửa hàng mới bao lâu có lãi?</NoteLine>
              <NoteLine at={cue("và 79 ngày tồn kho thay đổi theo mùa", 14.0)}>79 ngày: mùa vụ hay hàng chậm?</NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 30.0)}>
              <NoteLine at={cue("Chỗ hay nhầm", 30.0)}>Một bộ chỉ số mẫu áp cho mọi doanh nghiệp</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Khi phân tích một ngân hàng, nhóm chỉ số nào phù hợp hơn để bắt đầu đánh giá chất lượng cho vay?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Vòng quay hàng tồn kho, doanh thu cùng cửa hàng", at: cue("A, vòng quay hàng tồn kho", 7.0), why: "Chỉ số của bán lẻ" },
  { key: "B", text: "Nợ xấu, dự phòng, tỷ lệ bao phủ nợ xấu", at: cue("B, nợ xấu, dự phòng", 11.0), why: "Gắn trực tiếp với chất lượng cho vay" },
  { key: "C", text: "Biên gộp, số ngày phải thu như nhà bán lẻ", at: cue("C, biên lợi nhuận gộp", 15.0), why: "Chỉ số của bán lẻ" },
  { key: "D", text: "EV/EBITDA như doanh nghiệp hạ tầng", at: cue("D, EV trên EBITDA", 19.0), why: "Không hợp ngân hàng (bài 5.4)" },
];

const S11: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="B" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S12: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        dense
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="B"
        revealAt={cue("Đáp án là B", 0.2)}
        whyAt={{ B: cue("Nợ xấu, dự phòng và tỷ lệ bao phủ gắn trực tiếp", 1.5), A: cue("A và C là chỉ số của bán lẻ", 8.0), C: cue("A và C là chỉ số của bán lẻ", 8.0), D: cue("Còn D không hợp với ngân hàng", 10.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const SRC_AR = "Nguồn: báo cáo thường niên 2025 của MWG (số cửa hàng, doanh thu theo chuỗi do doanh nghiệp công bố, chưa kiểm toán); doanh thu hợp nhất đã kiểm toán.";

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Số cửa hàng cuối năm 2024 là 5.316", 4.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: cửa hàng và doanh thu" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="MWG · số cửa hàng cuối năm"
              at={a}
              max={7000}
              labelWidth={120}
              barHeight={44}
              bars={[
                { label: "2024", value: 5316, text: "5.316", at: a, tone: "ink" },
                { label: "2025", value: 6225, text: "6.225", at: cue("cuối năm 2025 là 6.225", 7.0) },
              ]}
            />
            <Src6 text={SRC_AR} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("Riêng chuỗi Bách Hóa Xanh mở thêm 789 cửa hàng", 10.0)} value="+789" label="Cửa hàng Bách Hóa Xanh mở mới" tone="teal" />
            <StatCard compact width="100%" at={cue("Doanh thu thuần hợp nhất tăng khoảng 16%", 14.0)} value="≈ +16%" label="Doanh thu thuần hợp nhất" tone="ink" />
            <NoteCard label="Câu hỏi bán lẻ" icon={CircleHelp} at={cue("Câu hỏi của người phân tích bán lẻ", 18.0)}>
              <NoteLine at={cue("Câu hỏi của người phân tích bán lẻ", 18.0)} bullet="?">
                Mở thêm điểm bán, hay cửa hàng cũ bán tốt hơn?
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Chuỗi Thế Giới Di Động đạt khoảng 37.300 tỷ", 3.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: tách theo chuỗi" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="Doanh thu 2025 theo chuỗi · tỷ đồng"
              at={a}
              max={80000}
              labelWidth={270}
              barHeight={40}
              bars={[
                { label: "Thế Giới Di Động", value: 37300, text: "≈ 37.300 · +24%", at: a },
                { label: "Điện Máy Xanh", value: 68400, text: "≈ 68.400 · +15%", at: cue("Điện Máy Xanh khoảng 68.400 tỷ", 7.0) },
                { label: "Bách Hóa Xanh", value: 46900, text: "≈ 46.900 · +14%", at: cue("Bách Hóa Xanh khoảng 46.900 tỷ", 20.0), tone: "ink" },
              ]}
            />
            <Src6 text={SRC_AR} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Thế Giới Di Động + Điện Máy Xanh" icon={Smartphone} tone="ink" at={cue("Hai chuỗi này có số cửa hàng bình quân", 11.0)}>
              <NoteLine at={cue("Hai chuỗi này có số cửa hàng bình quân", 11.0)}>Ít hơn khoảng 100 cửa hàng bình quân</NoteLine>
              <NoteLine at={cue("nhưng doanh thu cửa hàng hiện hữu tăng trên 20%", 15.0)}>Doanh thu cửa hàng hiện hữu: trên +20%</NoteLine>
            </NoteCard>
            <NoteCard label="Lưu ý nguồn" icon={TriangleAlert} tone="loss" at={cue("Lưu ý: đây là số doanh nghiệp tự công bố", 26.0)}>
              <NoteLine at={cue("Lưu ý: đây là số doanh nghiệp tự công bố", 26.0)}>Báo cáo thường niên, không phải số đã kiểm toán</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("giá vốn hàng bán của PNJ khoảng 27.300 tỷ", 4.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="PNJ: số ngày tồn kho khác hẳn" />
      <TwoCol
        left={
          <Stack gap={14}>
            <NoteCard label="PNJ 2025 · tỷ đồng" icon={Gem} tone="ink" at={a}>
              <FormulaLine size={24} terms={[{ text: "15.835 ÷ 27.292 × 365" }, { text: "≈", kind: "op" }, { text: "212 ngày", kind: "result" }]} at={[a + 6, cue("tức khoảng 212 ngày", 9.0) - 4, cue("tức khoảng 212 ngày", 9.0)]} />
            </NoteCard>
            <HBars
              title="Cùng cách tính · cuối năm 2025"
              at={cue("Cùng cách tính, của Thế Giới Di Động khoảng 80 ngày", 11.0)}
              max={240}
              labelWidth={110}
              barHeight={38}
              bars={[
                { label: "MWG", value: 80, text: "≈ 80 ngày", at: cue("Cùng cách tính, của Thế Giới Di Động khoảng 80 ngày", 11.0) },
                { label: "PNJ", value: 212, text: "≈ 212 ngày", at: cue("Cùng cách tính, của Thế Giới Di Động khoảng 80 ngày", 11.0) + 8, tone: "ink" },
              ]}
            />
            <Src6 text={SRC_DAYS} />
          </Stack>
        }
        right={
          <NoteCard label="212 không tự nói là xấu" icon={CircleCheck} at={cue("Con số 212 không tự nói là xấu", 15.0)}>
            <NoteLine at={cue("Trang sức vàng không hỏng", 18.0)}>Trang sức vàng không hỏng, ít lỗi mốt</NoteLine>
            <NoteLine at={cue("cửa hàng trang sức cần trưng bày nhiều mẫu", 22.0)}>Cửa hàng cần trưng bày nhiều mẫu</NoteLine>
            <NoteLine at={cue("Đây chính là lý do không dùng một ngưỡng chung", 26.0)} bullet="→">
              Không dùng một ngưỡng chung cho cả bán lẻ
            </NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const a = cue("Quý 1 năm 2026, doanh thu thuần khoảng 17.200 tỷ", 5.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="PNJ: chỉ số riêng của ngành vàng" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="PNJ · doanh thu thuần quý 1 · tỷ đồng"
              at={a}
              max={19000}
              labelWidth={180}
              barHeight={44}
              bars={[
                { label: "Quý 1/2025", value: 9635, text: "≈ 9.635", at: a, tone: "ink" },
                { label: "Quý 1/2026", value: 17245, text: "≈ 17.245", at: a + 10 },
              ]}
            />
            <Src6 text="Nguồn: báo cáo tài chính hợp nhất quý 1/2026 của PNJ (chưa kiểm toán); văn bản giải trình 584A/2026/CV-CTY ngày 03/09/2026." />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cơ cấu doanh thu theo dòng hàng" icon={Layers} tone="ink" at={cue("có thêm một chỉ số ngành quan trọng", 1.0)}>
              <NoteLine at={cue("phần tăng chủ yếu đến từ vàng 24K", 11.0)}>Phần tăng chủ yếu từ vàng 24K, biên thấp hơn trang sức</NoteLine>
              <NoteLine at={cue("nên biên gộp chung giảm", 15.0)}>Biên gộp chung giảm</NoteLine>
            </NoteCard>
            <NoteCard label="Rủi ro riêng" icon={TriangleAlert} tone="loss" at={cue("Và giá vàng là rủi ro riêng", 20.0)}>
              <NoteLine at={cue("Và giá vàng là rủi ro riêng", 20.0)}>Giá vàng: bài 6.2</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 6. Tóm tắt ----------

const S17: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={410}
        cards={[
          { title: "Ba câu hỏi trước", text: "Kiếm tiền thế nào, tài sản nào tạo doanh thu, rủi ro ở đâu", icon: CircleHelp, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Mỗi ngành một nhóm", text: "Ngân hàng: NIM, nợ xấu, bao phủ, CASA; bất động sản: dự án, trả trước, đáo hạn; bán lẻ: cùng cửa hàng, tồn kho", icon: Layers, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "Không ngưỡng chung", text: "Ghi công thức, nguồn; so cùng mô hình", icon: Store, at: cue("Thứ ba", 22.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["Doanh nghiệp, ngành (khác bán lẻ)", "Ba câu hỏi ngành", "Tối đa năm chỉ số", "Nguồn từng chỉ số", "Một giới hạn mỗi chỉ số"];
  const next = cue("Bài sau, ta điều tra một ca thật", 22.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một doanh nghiệp ngoài bán lẻ"
            column="Ghi"
            rowHeight={52}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 18.0)}>
              <AppPath steps={[{ label: "Bài 6.1 · tab Thực hành", at: cue("tab Thực hành", 20.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 6.2" icon={Warehouse} at={next}>
              <NoteLine at={cue("dự phòng giảm giá hàng tồn kho của PNJ tăng", 25.0)}>PNJ 9 tháng 2026: dự phòng tồn kho 46 → hơn 2.200 tỷ</NoteLine>
              <NoteLine at={cue("Đó là dấu hiệu gì", 30.0)} bullet="?">
                Dấu hiệu gì, kiểm tra thế nào?
              </NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai61 = bpLesson({
  badge: "Phân tích cơ bản · Bài 6.1",
  parts: {
    scene1: 0,
    scene2: 0,
    scene3: 1,
    scene4: 1,
    scene5: 1,
    scene6: 1,
    scene7: 1,
    scene8: 1,
    scene9: 2,
    scene10: 2,
    scene11: 3,
    scene12: 3,
    scene13: 4,
    scene14: 4,
    scene15: 4,
    scene16: 4,
    scene17: 5,
    scene18: 5,
  },
  host: {
    scene1: [["Tính", "than_thien"], ["Vậy một chỉ số", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Trước", "nghiem_tuc"]],
    scene4: [["Với", "nghiem_tuc"]],
    scene5: [["Bốn", "nghiem_tuc"], ["Một lưu ý", "hoai_nghi"]],
    scene6: [["Với", "nghiem_tuc"], ["Vì vậy", "lo_lang"]],
    scene7: [["Với", "nghiem_tuc"], ["Lý do", "hoai_nghi"]],
    scene8: [["Với", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Câu hỏi", "hoai_nghi"]],
    scene14: [["Báo", "nghiem_tuc"], ["Lưu ý", "lo_lang"]],
    scene15: [["Bây", "nghiem_tuc"], ["Con số 212", "than_thien"]],
    scene16: [["Với", "nghiem_tuc"], ["Và giá vàng", "lo_lang"]],
    scene17: [["Tóm", "nghiem_tuc"]],
    scene18: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
  },
  renderers: {
    scene1: S1,
    scene2: S2,
    scene3: S3,
    scene4: S4,
    scene5: S5,
    scene6: S6,
    scene7: S7,
    scene8: S8,
    scene9: S9,
    scene10: S10,
    scene11: S11,
    scene12: S12,
    scene13: S13,
    scene14: S14,
    scene15: S15,
    scene16: S16,
    scene17: S17,
    scene18: S18,
  },
});
