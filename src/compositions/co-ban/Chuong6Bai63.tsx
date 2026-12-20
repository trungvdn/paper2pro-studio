import React from "react";
import {
  BookOpen,
  Building2,
  CircleCheck,
  CircleHelp,
  CircleX,
  ClipboardList,
  Coins,
  FileText,
  GraduationCap,
  Layers,
  Scale,
  ShieldCheck,
  Store,
  TrendingUp,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, StepList } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C6, Src6 } from "./Chuong6Bai61";

/**
 * Khóa Phân tích cơ bản, bài 6.3 Hồ sơ phân tích doanh nghiệp, bản giảng đầy đủ "Bàn phân tích". Bài cuối khóa.
 * Lời đọc `scripts/co-ban/6-3/`, giọng `public/co-ban/6-3/`. Composition `CoBan-6-3`.
 * Hồ sơ mẫu MWG: báo cáo hợp nhất 2025 đã kiểm toán, báo cáo thường niên 2025, giá đóng cửa 31/12/2025 (88.400 đ).
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC_MWG = "Nguồn: báo cáo tài chính hợp nhất 2025 đã kiểm toán và báo cáo thường niên 2025 của MWG. Tỷ đồng.";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("Qua năm chương", 0.5);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Ghép cả khóa thành một trang" />
      <Full gap={26}>
        <ChipGrid
          cols={3}
          height={110}
          chips={[
            { title: "Doanh thu, lợi nhuận", text: "Chương 2", icon: TrendingUp, at: a + 10 },
            { title: "Bảng cân đối", text: "Chương 3", icon: Layers, at: a + 20 },
            { title: "Dòng tiền", text: "Chương 4", icon: Wallet, at: a + 30 },
            { title: "Hiệu quả vốn, định giá", text: "Chương 5", icon: Scale, at: a + 40 },
            { title: "Từ số liệu đến nhận định", text: "Chương 6", icon: ClipboardList, at: a + 50 },
            { title: "Một hồ sơ", text: "Bức tranh cho người đọc", icon: FileText, at: cue("Nhưng người đọc báo cáo của bạn cần một bức tranh", 8.0), tone: "ink" },
          ]}
        />
        <NoteCard label="Người đọc cần biết" icon={CircleHelp} tone="ink" at={cue("doanh nghiệp kiếm tiền thế nào", 11.0)}>
          <NoteLine at={cue("doanh nghiệp kiếm tiền thế nào", 11.0)}>Kiếm tiền thế nào · số liệu nói gì · rủi ro ở đâu</NoteLine>
        </NoteCard>
      </Full>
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
          { title: "Phạm vi và nguồn", text: "Chốt trước khi phân tích", icon: ClipboardList, at: cue("Một, chốt phạm vi", 3.0), tag: "1" },
          { title: "Sáu phần", text: "Sắp xếp nội dung một hồ sơ", icon: Layers, at: cue("Hai, sắp xếp nội dung", 7.0), tag: "2" },
          { title: "Ba loại câu", text: "Sự kiện, diễn giải, giả định; câu hỏi cần cập nhật", icon: FileText, at: cue("Ba, tách câu sự kiện", 11.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài cuối của chương 6", 18.0)} current={2} lessons={LESSONS_C6} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const rows = [
    { label: "Doanh nghiệp, mã, sàn", p: "Doanh nghiệp nào" },
    { label: "Ngày giá", p: "Giá lấy ngày nào" },
    { label: "Kỳ báo cáo gần nhất", p: "Kỳ báo cáo gần nhất" },
    { label: "Hợp nhất hay riêng", p: "Báo cáo hợp nhất hay riêng" },
    { label: "Đơn vị", p: "Đơn vị là tỷ đồng" },
    { label: "Nguồn đã dùng", p: "Và nguồn nào đã dùng" },
  ];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Chốt phạm vi trước" />
      <TwoCol
        left={
          <ReportCard
            title="Phạm vi"
            subtitle="Ghi ở đầu hồ sơ"
            column="Ghi"
            rowHeight={52}
            at={rows.map((r, i) => cue(r.p, 2.0 + i * 2.5))}
            rows={rows.map((r) => ({ label: r.label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Ưu tiên nguồn gốc" icon={BookOpen} tone="ink" at={cue("ưu tiên báo cáo tài chính", 15.0)}>
              <NoteLine at={cue("ưu tiên báo cáo tài chính", 15.0)}>Báo cáo tài chính, thuyết minh</NoteLine>
              <NoteLine at={cue("báo cáo thường niên, nghị quyết", 17.0)}>Báo cáo thường niên, nghị quyết, công bố thông tin</NoteLine>
            </NoteCard>
            <NoteCard label="Bên thứ ba" icon={TriangleAlert} tone="loss" at={cue("Nếu dùng dữ liệu của bên thứ ba", 21.0)}>
              <NoteLine at={cue("Nếu dùng dữ liệu của bên thứ ba", 21.0)}>Ghi rõ tên nguồn</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Sáu phần, nửa đầu" />
    <Full>
      <ColumnCards
        height={390}
        cards={[
          { title: "1 · Doanh nghiệp và ngành", text: "Sản phẩm, khách hàng, nguồn thu, chu kỳ, đối thủ phù hợp", icon: Building2, at: cue("Phần một, doanh nghiệp và ngành", 3.0), tag: "1" },
          { title: "2 · Động lực doanh thu", text: "Giá, sản lượng, cơ cấu, cửa hàng hay dự án mới, yếu tố một lần", icon: TrendingUp, at: cue("Phần hai, động lực doanh thu", 10.0), tag: "2" },
          { title: "3 · Sinh lời, chất lượng lợi nhuận", text: "Biên, chi phí, lãi công ty mẹ, khoản bất thường, xu hướng", icon: Coins, at: cue("Phần ba, sinh lời", 18.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Sáu phần, nửa sau" />
    <Full>
      <ColumnCards
        height={390}
        cards={[
          { title: "4 · Cân đối và dòng tiền", text: "Vốn lưu động, nợ đến hạn, CFO, chi đầu tư, FCF theo định nghĩa đã ghi", icon: Wallet, at: cue("Phần bốn, bảng cân đối và dòng tiền", 0.5), tag: "4" },
          { title: "5 · Hiệu quả vốn và định giá", text: "ROE, ROA, bội số phù hợp, doanh nghiệp so sánh, ngày giá, giới hạn", icon: Scale, at: cue("Phần năm, hiệu quả vốn và định giá", 9.0), tag: "5" },
          { title: "6 · Rủi ro và theo dõi", text: "Nhận định gắn bằng chứng; điều kiện làm cách hiểu thay đổi", icon: TriangleAlert, at: cue("Phần sáu, rủi ro và việc cần theo dõi", 16.0), tone: "loss", tag: "6" },
        ]}
      />
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ba loại câu" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "Sự kiện", text: "Có nguồn, phép tính. «Doanh thu thuần 2025 tăng 16,7% theo báo cáo hợp nhất»", icon: CircleCheck, at: cue("Câu sự kiện có nguồn và phép tính", 4.0), tag: "S" },
          { title: "Diễn giải", text: "Một cách hiểu và cách kiểm tra. «Có thể do mở điểm bán, cần xác minh số cửa hàng»", icon: Scale, at: cue("Câu diễn giải nêu một cách hiểu", 12.0), tone: "ink", tag: "D" },
          { title: "Giả định, câu hỏi mở", text: "Nói rõ điều chưa biết. «Tồn kho tăng do mở rộng hay hàng chậm?»", icon: CircleHelp, at: cue("Câu giả định hay câu hỏi mở", 22.0), tone: "loss", tag: "?" },
        ]}
      />
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Kết quả không phải là lệnh" />
    <Full gap={22}>
      <ChipGrid
        cols={2}
        height={150}
        chips={[
          { title: "Không cần", text: "Điểm số tổng hợp, kết luận mua hay bán", icon: CircleX, at: cue("Một hồ sơ tốt không cần ép ra", 0.5), tone: "loss" },
          { title: "Cần cho thấy", text: "Kiếm tiền thế nào, số liệu nào hỗ trợ nhận định nào, rủi ro, dữ kiện làm đổi cách hiểu", icon: CircleCheck, at: cue("Nó cho người đọc thấy", 6.0) },
        ]}
      />
      <NoteCard label="Viện CFA · kỹ thuật phân tích tài chính" icon={BookOpen} tone="ink" at={cue("Theo tài liệu về kỹ thuật phân tích tài chính", 16.0)}>
        <NoteLine at={cue("tỷ số tự nó chỉ báo hiệu điều đã xảy ra", 20.0)}>Tỷ số báo hiệu điều đã xảy ra, chưa giải thích vì sao</NoteLine>
        <NoteLine at={cue("Phần giải thích là việc của người phân tích", 24.0)} bullet="→">
          Giải thích là việc của người phân tích
        </NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bốn tiêu chí tự rà" />
    <TwoCol
      left={
        <StepList
          size={26}
          gap={14}
          items={[
            { title: "Truy nguyên được", text: "Số liệu về tận nguồn gốc", at: cue("Một, số liệu có thể truy nguyên", 3.0), icon: BookOpen },
            { title: "Nhất quán", text: "Công thức, đơn vị, kỳ so sánh", at: cue("Hai, công thức, đơn vị", 7.0), icon: ClipboardList },
            { title: "Tách sự kiện khỏi giả định", at: cue("Ba, sự kiện được tách khỏi giả định", 12.0), icon: Scale },
            { title: "Có phản biện và câu hỏi theo dõi", at: cue("Bốn, có bằng chứng phản biện", 15.0), icon: ShieldCheck },
          ]}
        />
      }
      right={
        <NoteCard label="Thiếu tiêu chí 4" icon={TriangleAlert} tone="loss" at={cue("Một hồ sơ thiếu tiêu chí thứ tư", 19.0)}>
          <NoteLine at={cue("Một hồ sơ thiếu tiêu chí thứ tư", 19.0)}>Thường là đi tìm bằng chứng cho kết luận có sẵn</NoteLine>
        </NoteCard>
      }
    />
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const SENTENCES = [
  "LNST 2025 là 272 tỷ, trong đó 40 tỷ là lãi thanh lý tài sản sau thuế",
  "Tăng trưởng doanh thu có thể đến từ cửa hàng mới, cần xác minh số cửa hàng",
  "Chưa biết phải thu tăng do khách hàng lớn hay do kéo dài thời hạn bán chịu",
];

const S9: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Làm mẫu" title="Phân loại câu" />
    <TwoCol
      left={
        <ReportCard
          title="Hồ sơ Minh Phát (giả định)"
          subtitle="Ba câu trong bản viết"
          column="Loại"
          rowHeight={96}
          at={[cue("Câu thứ nhất", 3.0), cue("Câu thứ hai", 10.0), cue("Câu thứ ba", 16.0)]}
          rows={SENTENCES.map((label) => ({ label, value: "?" }))}
        />
      }
      right={<PauseAndTry at={cue("dừng lại", 26.0)} countFrom={speechFrames + 12} seconds={5} prompt="Sự kiện, diễn giải hay giả định?" />}
    />
  </>
);

const S10: SceneRenderer = ({ cue }) => {
  const p = cue("Ghép lại, hồ sơ Minh Phát có thể ghi", 10.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và hồ sơ Minh Phát" />
      <TwoCol
        left={
          <ReportCard
            title="Hồ sơ Minh Phát (giả định)"
            subtitle="Năm 2025 · tỷ đồng"
            column="Ghi"
            rowHeight={50}
            at={[-60]}
            rows={[
              { label: "Câu 1", value: "Sự kiện", valueAt: cue("Câu thứ nhất là sự kiện", 1.0) },
              { label: "Câu 2", value: "Diễn giải", valueAt: cue("Câu thứ hai là diễn giải", 4.0) },
              { label: "Câu 3", value: "Câu hỏi mở", valueAt: cue("Câu thứ ba là câu hỏi mở", 8.0) },
              { label: "Doanh thu · biên gộp", value: "+16,7% · 20%", valueAt: p + 10 },
              { label: "LNST (40 không lặp lại)", value: "272", valueAt: cue("lợi nhuận 272 tỷ có 40 tỷ không lặp lại", 15.0) },
              { label: "Nợ vay có lãi ÷ vốn chủ", value: "0,75", valueAt: cue("nợ vay có lãi trên vốn chủ 0,75 lần", 19.0) },
              { label: "CFO · FCF", value: "500 · −150", valueAt: cue("dòng tiền kinh doanh 500 tỷ", 22.0) },
              { label: "ROE · P/B · P/E", value: "7,25% · 1,54 · 24,3", valueAt: cue("ROE 7,25%", 26.0) },
            ]}
          />
        }
        right={
          <NoteCard label="Câu hỏi cần kiểm tra" icon={CircleHelp} tone="loss" at={cue("Câu hỏi cần kiểm tra", 33.0)}>
            <NoteLine at={cue("Câu hỏi cần kiểm tra", 33.0)} bullet="?">
              Phải thu và tồn kho tăng nhanh hơn doanh thu
            </NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Đâu là kết quả phù hợp nhất của một bản phân tích cơ bản?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Một lệnh mua hay bán cụ thể cho mọi nhà đầu tư", at: cue("A, một lệnh mua hay bán", 5.0), why: "Mỗi nhà đầu tư có mục tiêu, rủi ro khác nhau" },
  { key: "B", text: "Bảng xếp hạng các mã có P/E thấp nhất", at: cue("B, bảng xếp hạng", 9.0), why: "Một bội số thành bảng xếp hạng (bài 5.5)" },
  { key: "C", text: "Hồ sơ có dữ kiện, nguồn, diễn giải, rủi ro, giả định và câu hỏi cần cập nhật", at: cue("C, một hồ sơ có dữ kiện", 12.0), why: "Giải thích dựa trên bằng chứng và giới hạn dữ liệu" },
  { key: "D", text: "Một dự đoán chính xác giá cổ phiếu ngày mai", at: cue("D, một dự đoán chính xác", 18.0), why: "Phân tích cơ bản không làm được" },
];

const S11: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="C" countFrom={speechFrames + 10} seconds={5} />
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
        answer="C"
        revealAt={cue("Đáp án là C", 0.2)}
        whyAt={{ C: cue("Mục tiêu là giải thích doanh nghiệp", 1.5), A: cue("A bỏ qua việc", 6.0), B: cue("B biến một bội số", 9.0), D: cue("Còn D là điều", 13.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Hồ sơ mẫu MWG ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Theo báo cáo thường niên, chuỗi Thế Giới Di Động tăng 24%", 16.0);
  return (
    <>
      <BpTitle kicker="Hồ sơ mẫu" title="MWG, phần 1 và 2: ngành và doanh thu" />
      <TwoCol
        left={
          <Stack gap={12}>
            <HBars
              title="Tăng trưởng doanh thu 2025 theo chuỗi"
              at={a}
              max={30}
              labelWidth={270}
              barHeight={36}
              bars={[
                { label: "Thế Giới Di Động", value: 24, text: "+24%", at: a },
                { label: "Điện Máy Xanh", value: 15, text: "+15%", at: a + 10 },
                { label: "Bách Hóa Xanh", value: 14, text: "+14% · +789 cửa hàng", at: a + 20, tone: "ink" },
              ]}
            />
            <Src6 text={SRC_MWG} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("Phần một: chuỗi bán lẻ", 6.0)} value="> 6.200" label="Cửa hàng cuối năm 2025 · điện thoại, điện máy, bách hóa" icon={Store} tone="ink" />
            <StatCard compact width="100%" at={cue("Phần hai: doanh thu thuần khoảng 155.900 tỷ", 11.0)} value="≈ 155.900" label="Doanh thu thuần 2025 · ≈ +16%" icon={TrendingUp} tone="teal" />
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Hồ sơ mẫu" title="MWG, phần 3: sinh lời" />
    <TwoCol
      left={
        <ReportCard
          title="MWG 2025"
          subtitle="Hợp nhất đã kiểm toán · tỷ đồng"
          column="Số liệu"
          rowHeight={60}
          footer={SRC_MWG}
          at={[cue("Lợi nhuận sau thuế khoảng 7.073 tỷ", 2.0), cue("phần thuộc cổ đông công ty mẹ", 6.0), cue("Biên ròng khoảng 4,5%", 10.0), cue("khoảng một phần ba lợi nhuận trước thuế", 13.0)]}
          rows={[
            { label: "Lợi nhuận sau thuế", value: "≈ 7.073 · +89%" },
            { label: "Thuộc cổ đông công ty mẹ", value: "≈ 7.034" },
            { label: "Biên ròng", value: "≈ 4,5%" },
            { label: "Lãi tiền gửi, cho vay ÷ LN trước thuế", value: "≈ 1/3" },
          ]}
          highlights={[{ row: 3, from: cue("khoảng một phần ba lợi nhuận trước thuế", 13.0) }]}
        />
      }
      right={
        <NoteCard label="Câu diễn giải" icon={Scale} tone="ink" at={cue("Đó không phải khoản bất thường", 19.0)}>
          <NoteLine at={cue("Đó không phải khoản bất thường", 19.0)}>Không bất thường</NoteLine>
          <NoteLine at={cue("nhưng phụ thuộc lãi suất", 21.0)}>Phụ thuộc lãi suất, tiền nhàn rỗi</NoteLine>
          <NoteLine at={cue("khác với lợi nhuận bán hàng", 24.0)}>Khác lợi nhuận bán hàng</NoteLine>
        </NoteCard>
      }
    />
  </>
);

const S15: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Hồ sơ mẫu" title="MWG, phần 4: cân đối và dòng tiền" />
    <TwoCol
      left={
        <ReportCard
          title="MWG 2025"
          subtitle="Hợp nhất đã kiểm toán · tỷ đồng"
          column="Số liệu"
          rowHeight={52}
          footer={SRC_MWG}
          at={[
            cue("Hàng tồn kho tăng từ khoảng 22.200", 2.0),
            cue("Vay ngắn hạn khoảng 29.900 tỷ", 9.0),
            cue("nhưng tiền gửi có kỳ hạn khoảng 33.900 tỷ", 11.0),
            cue("Dòng tiền kinh doanh khoảng 6.100 tỷ", 16.0),
            cue("Chi đầu tư tài sản khoảng 900 tỷ", 23.0),
          ]}
          rows={[
            { label: "Hàng tồn kho 2024 → 2025", value: "22.245 → 27.267" },
            { label: "Vay ngắn hạn", value: "≈ 29.900", minus: true },
            { label: "Tiền gửi có kỳ hạn · tiền", value: "≈ 33.900 · 5.000" },
            { label: "CFO (÷ LNST)", value: "≈ 6.100 (0,86)" },
            { label: "CapEx · FCF giản lược", value: "≈ 900 · 5.200" },
          ]}
          highlights={[{ row: 0, from: cue("tăng khoảng 23%, nhanh hơn doanh thu", 5.0), to: cue("Vay ngắn hạn", 9.0) }, { row: 3, from: cue("thấp hơn năm 2024", 20.0) }]}
        />
      }
      right={
        <>
          <StatCard compact width="100%" at={cue("tăng khoảng 23%, nhanh hơn doanh thu", 5.0)} value="+23% > +16%" label="Tồn kho tăng nhanh hơn doanh thu" tone="loss" />
          <StatCard compact width="100%" at={cue("thấp hơn năm 2024", 20.0)} value="8.517 → 6.096" label="CFO 2024 → 2025" tone="ink" />
        </>
      }
    />
  </>
);

const S16: SceneRenderer = ({ cue }) => {
  const a = cue("ROE khoảng 23%", 2.0);
  return (
    <>
      <BpTitle kicker="Hồ sơ mẫu" title="MWG, phần 5: hiệu quả vốn và định giá" />
      <TwoCol
        left={
          <ReportCard
            title="MWG 2025"
            subtitle="Giá đóng cửa 31/12/2025: 88.400 đ"
            column="Số liệu"
            rowHeight={56}
            footer={SRC_MWG}
            at={[a, cue("tách theo DuPont", 4.0), cue("P/E khoảng 18,5 lần", 14.0), cue("P/B khoảng 4 lần", 16.0), cue("EV trên EBITDA khoảng 13,5 lần", 18.0)]}
            rows={[
              { label: "ROE", value: "≈ 23%" },
              { label: "DuPont: biên × vòng quay × đòn bẩy", value: "4,5% × 2 × 2,5" },
              { label: "P/E", value: "≈ 18,5" },
              { label: "P/B", value: "≈ 4" },
              { label: "EV/EBITDA (tiền gửi nhất quán)", value: "≈ 13,5" },
            ]}
          />
        }
        right={
          <NoteCard label="Giới hạn" icon={TriangleAlert} tone="loss" at={cue("Giới hạn: PNJ khác mô hình", 26.0)}>
            <NoteLine at={cue("Giới hạn: PNJ khác mô hình", 26.0)}>PNJ khác mô hình: chưa có nhóm so sánh tốt</NoteLine>
            <NoteLine at={cue("cần thêm các chuỗi cùng mô hình", 30.0)} bullet="→">
              Cần thêm chuỗi cùng mô hình
            </NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Hồ sơ mẫu" title="MWG, phần 6: rủi ro và theo dõi" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "Sự kiện", text: "Tồn kho tăng nhanh hơn doanh thu; CFO thấp hơn lợi nhuận", icon: CircleCheck, at: cue("Sự kiện: tồn kho tăng", 2.0), tag: "S" },
          { title: "Diễn giải", text: "Có thể do mở cửa hàng Bách Hóa Xanh, chuẩn bị Tết; đọc thuyết minh tồn kho theo nhóm", icon: Scale, at: cue("Diễn giải: tồn kho có thể tăng", 8.0), tone: "ink", tag: "D" },
          { title: "Câu hỏi, điều kiện", text: "Lãi suất tiền gửi giảm? Cửa hàng mới giữ hiệu quả? Doanh thu cửa hàng cũ chậm lại?", icon: CircleHelp, at: cue("Câu hỏi mở", 18.0), tone: "loss", tag: "?" },
        ]}
      />
    </Full>
  </>
);

// ---------- Phần 6. Tóm tắt và kết khóa ----------

const S18: SceneRenderer = ({ cue }) => {
  const c = cue("Nhìn lại cả khóa", 17.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ, và cả khóa" />
      <Full gap={24}>
        <ChipGrid
          cols={3}
          height={120}
          chips={[
            { title: "Phạm vi, nguồn trước", text: "Chốt trước khi phân tích", icon: ClipboardList, at: cue("Thứ nhất", 2.0) },
            { title: "Sáu phần", text: "Từ ngành đến rủi ro và theo dõi", icon: Layers, at: cue("Thứ hai", 6.0) },
            { title: "Hồ sơ, không phải lệnh", text: "Tách sự kiện, diễn giải, giả định", icon: FileText, at: cue("Thứ ba", 11.0) },
          ]}
        />
        <LessonStrip
          prefix="CHƯƠNG"
          at={c}
          current={5}
          lessons={[
            { code: "1", title: "Hiểu doanh nghiệp" },
            { code: "2", title: "Kết quả kinh doanh" },
            { code: "3", title: "Bảng cân đối" },
            { code: "4", title: "Dòng tiền" },
            { code: "5", title: "Chỉ số, định giá" },
            { code: "6", title: "Từ số liệu đến nhận định" },
          ]}
        />
      </Full>
    </>
  );
};

const S19: SceneRenderer = ({ cue }) => {
  const rows = ["2–4 trang, sáu phần", "Bảng số liệu ba năm", "Danh sách nguồn", "Tóm tắt 5–7 câu", "Tự rà bốn tiêu chí"];
  const end = cue("Cảm ơn bạn đã đi cùng khóa học", 30.0);
  return (
    <>
      <BpTitle kicker="Kết khóa" title="Bài tốt nghiệp" />
      <TwoCol
        left={
          <ReportCard
            title="Bài tốt nghiệp"
            subtitle="Một doanh nghiệp niêm yết"
            column="Nộp"
            rowHeight={52}
            at={rows.map((_, i) => cue("nộp hồ sơ từ hai đến bốn trang", 4.0) + i * 9)}
            rows={rows.map((label) => ({ label, value: "✓" }))}
          />
        }
        right={
          <>
            <NoteCard label="Không cần" icon={CircleX} tone="loss" at={cue("Không cần khuyến nghị mua bán", 20.0)}>
              <NoteLine at={cue("Không cần khuyến nghị mua bán", 20.0)}>Khuyến nghị mua bán</NoteLine>
            </NoteCard>
            <NoteCard label="Trên app Paper2Pro" icon={GraduationCap} tone="ink" at={cue("Trên app", 24.0)}>
              <AppPath steps={[{ label: "Bài 6.3 · tab Thực hành", at: cue("tab Thực hành", 26.0) }]} />
            </NoteCard>
            <Disclaimer at={end} />
          </>
        }
      />
    </>
  );
};

export const Bai63 = bpLesson({
  badge: "Phân tích cơ bản · Bài 6.3",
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
    scene17: 4,
    scene18: 5,
    scene19: 5,
  },
  host: {
    scene1: [["Qua", "than_thien"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Trước", "nghiem_tuc"]],
    scene4: [["Một", "nghiem_tuc"]],
    scene5: [["Phần", "nghiem_tuc"]],
    scene6: [["Trong", "nghiem_tuc"]],
    scene7: [["Một", "than_thien"], ["Theo tài liệu", "nghiem_tuc"]],
    scene8: [["Trước", "nghiem_tuc"], ["Một hồ sơ thiếu", "lo_lang"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Phần", "nghiem_tuc"], ["Một điểm cần ghi", "hoai_nghi"]],
    scene15: [["Phần", "nghiem_tuc"]],
    scene16: [["Phần", "nghiem_tuc"], ["Giới hạn", "lo_lang"]],
    scene17: [["Phần", "nghiem_tuc"], ["Câu hỏi mở", "hoai_nghi"]],
    scene18: [["Tóm", "nghiem_tuc"], ["Nhìn lại", "than_thien"]],
    scene19: [["Bài", "than_thien"], ["Cảm ơn", "vui"]],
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
    scene19: S19,
  },
});
