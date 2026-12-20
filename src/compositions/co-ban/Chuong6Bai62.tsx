import React from "react";
import {
  Banknote,
  CircleCheck,
  CircleHelp,
  CircleX,
  ClipboardList,
  FileSearch,
  Gem,
  Layers,
  Scale,
  Search,
  ShieldCheck,
  TrendingDown,
  TriangleAlert,
  Wallet,
  Warehouse,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, StepList } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C6, Src6 } from "./Chuong6Bai61";

/**
 * Khóa Phân tích cơ bản, bài 6.2 Dấu hiệu cần điều tra và cách kiểm tra, bản giảng đầy đủ "Bàn phân tích".
 * Lời đọc `scripts/co-ban/6-2/`, giọng `public/co-ban/6-2/`. Composition `CoBan-6-2`.
 * Ca thật: PNJ 9 tháng 2026 (báo cáo hợp nhất quý 3/2026, chưa kiểm toán) và hai văn bản giải trình của PNJ.
 * Chỉ nêu dấu hiệu, giả thuyết và giải thích của chính doanh nghiệp; không kết luận sai phạm.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC_Q3 = "Nguồn: báo cáo tài chính hợp nhất quý 3/2026 của PNJ (chưa kiểm toán), lũy kế 9 tháng; văn bản giải trình 674/2026/CV-CTY. Tỷ đồng.";
const SRC_H1 = "Nguồn: văn bản giải trình 584A/2026/CV-CTY của PNJ ngày 03/09/2026, báo cáo hợp nhất 6 tháng 2026. Tỷ đồng.";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("Lợi nhuận sau thuế hợp nhất là khoảng 728 tỷ", 5.0);
  const b = cue("bản doanh nghiệp tự lập ghi khoảng 1.185 tỷ", 9.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Một con số thay đổi sau soát xét" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="PNJ · lợi nhuận sau thuế 6 tháng 2026"
              at={a}
              max={1300}
              labelWidth={230}
              barHeight={46}
              bars={[
                { label: "Trước soát xét", value: 1184.5, text: "≈ 1.185", at: b, tone: "ink" },
                { label: "Sau soát xét", value: 728.5, text: "≈ 728", at: a, tone: "loss" },
              ]}
            />
            <Src6 text={SRC_H1} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("lợi nhuận giảm khoảng 38%", 14.0)} value="≈ −38%" label="Chỉ qua bước soát xét" tone="loss" />
            <NoteCard label="Câu hỏi của bài" icon={CircleHelp} tone="ink" at={cue("Nhưng dấu hiệu của điều gì", 18.0)}>
              <NoteLine at={cue("Nhưng dấu hiệu của điều gì", 18.0)} bullet="?">
                Dấu hiệu của điều gì?
              </NoteLine>
              <NoteLine at={cue("Hôm nay ta học cách biến một dấu hiệu thành câu hỏi", 21.0)}>Dấu hiệu → câu hỏi → kiểm tra</NoteLine>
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
        height={340}
        cards={[
          { title: "Nhận ra dấu hiệu", text: "Các nhóm dấu hiệu trong báo cáo tài chính", icon: Search, at: cue("Một, nhận ra các nhóm dấu hiệu", 3.0), tag: "1" },
          { title: "Kiểm tra năm bước", text: "Xác nhận, giả thuyết, bằng chứng và phản chứng, so sánh, mức độ chắc chắn", icon: ClipboardList, at: cue("Hai, kiểm tra một dấu hiệu theo năm bước", 8.0), tag: "2" },
          { title: "Đã biết, chưa biết", text: "Ghi rõ, thay vì vội kết luận", icon: Scale, at: cue("Ba, ghi rõ điều đã biết", 16.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài thứ hai của chương 6", 20.0)} current={1} lessons={LESSONS_C6} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Dấu hiệu là điểm bắt đầu" />
    <Full gap={22}>
      <NoteCard label="Không phải kết luận" icon={FileSearch} tone="ink" at={cue("Một dấu hiệu là điểm bắt đầu", 0.5)}>
        <NoteLine at={cue("Một dấu hiệu là điểm bắt đầu", 0.5)}>Điểm bắt đầu của việc đọc thêm, không phải kết luận làm sai</NoteLine>
        <NoteLine at={cue("Hãy chú ý khi một điều kéo dài qua nhiều kỳ", 6.0)} bullet="!">
          Chú ý khi kéo dài qua nhiều kỳ
        </NoteLine>
      </NoteCard>
      <ChipGrid
        cols={2}
        height={130}
        chips={[
          { title: "1 · Vốn lưu động", text: "Phải thu, tồn kho tăng nhanh hơn doanh thu; tuổi nợ dài ra; dự phòng tăng", icon: Warehouse, at: cue("Nhóm thứ nhất là vốn lưu động", 9.0) },
          { title: "2 · Dòng tiền", text: "Dòng tiền kinh doanh thường xuyên thấp hơn lợi nhuận, phải vay thêm", icon: Wallet, at: cue("Nhóm thứ hai là dòng tiền", 17.0) },
        ]}
      />
    </Full>
  </>
);

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Thêm ba nhóm dấu hiệu" />
    <Full>
      <ChipGrid
        cols={3}
        height={210}
        chips={[
          { title: "3 · Chất lượng lợi nhuận", text: "Khoản bất thường, hoàn nhập dự phòng, giao dịch khó lặp lại", icon: Layers, at: cue("Nhóm thứ ba là chất lượng lợi nhuận", 0.5) },
          { title: "4 · Thanh khoản", text: "Nợ ngắn hạn tăng, tiền dùng được ít đi, lãi vay tạo áp lực", icon: Banknote, at: cue("Nhóm thứ tư là thanh khoản", 9.0) },
          { title: "5 · Biên và kế toán", text: "Biên giảm, đổi chính sách kế toán, bên liên quan, ý kiến kiểm toán", icon: TriangleAlert, at: cue("Nhóm thứ năm là biên lợi nhuận suy giảm", 16.0), tone: "loss" },
        ]}
      />
    </Full>
  </>
);

const STEPS = (cue: Cue) => [
  { title: "Xác nhận số liệu", text: "Mã, kỳ, hợp nhất hay riêng, quý hay lũy kế", at: cue("Bước một, xác nhận số liệu", 2.0), icon: CircleCheck },
  { title: "Giả thuyết cụ thể", text: "Kiểm tra được, không chung chung", at: cue("Bước hai, viết giả thuyết cụ thể", 18.0), icon: CircleHelp },
  { title: "Bằng chứng và phản chứng", text: "Tuổi nợ, khách hàng, dự phòng, hợp đồng, dòng tiền", at: 1e9, icon: Scale },
  { title: "So sánh", text: "Qua thời gian, với mô hình tương tự", at: 1e9, icon: Layers },
  { title: "Mức độ chắc chắn", text: "Đã biết, có bằng chứng, giả định yếu, cần xem kỳ sau", at: 1e9, icon: ClipboardList },
];

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bước 1 và 2: xác nhận, giả thuyết" />
    <TwoCol
      left={<StepList size={26} gap={12} items={STEPS(cue)} />}
      right={
        <>
          <NoteCard label="Hay biến mất ở bước 1" icon={FileSearch} at={cue("Rất nhiều dấu hiệu biến mất ở bước này", 12.0)}>
            <NoteLine at={cue("vì đọc nhầm cột", 15.0)}>Vì đọc nhầm cột</NoteLine>
          </NoteCard>
          <NoteCard label="Giả thuyết" icon={CircleHelp} tone="ink" at={cue("Ví dụ: phải thu tăng vì thời hạn bán chịu kéo dài", 21.0)}>
            <NoteLine at={cue("Ví dụ: phải thu tăng vì thời hạn bán chịu kéo dài", 21.0)} bullet="✓">
              Phải thu tăng vì thời hạn bán chịu kéo dài
            </NoteLine>
            <NoteLine at={cue("Đừng viết chung chung", 26.0)} bullet="✕">
              Doanh nghiệp có vấn đề
            </NoteLine>
          </NoteCard>
        </>
      }
    />
  </>
);

const S6: SceneRenderer = ({ cue }) => {
  const base = STEPS(() => -60);
  base[2].at = cue("Bước ba, tìm cả bằng chứng", 0.5);
  base[3].at = cue("Bước bốn, so sánh", 11.0);
  base[4].at = cue("Bước năm, ghi mức độ chắc chắn", 19.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bước 3 đến 5" />
      <TwoCol
        left={<StepList size={26} gap={12} dimPast items={base} />}
        right={
          <NoteCard label="Ví dụ so sánh" icon={Layers} tone="ink" at={cue("một quý có thể chịu mùa vụ", 15.0)}>
            <NoteLine at={cue("một quý có thể chịu mùa vụ", 15.0)}>Một quý có thể chịu mùa vụ hay thời điểm bàn giao</NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Đọc kiểm toán và giữ cân bằng" />
    <Full gap={22}>
      <NoteCard label="Ý kiến kiểm toán" icon={ShieldCheck} tone="ink" at={cue("Ý kiến kiểm toán ngoại trừ", 0.5)}>
        <NoteLine at={cue("Ý kiến kiểm toán ngoại trừ", 0.5)}>Ngoại trừ, từ chối, trái ngược: đọc đoạn cơ sở và khoản mục liên quan</NoteLine>
      </NoteCard>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Riêng lẻ không chứng minh" icon={Scale} at={cue("Thay kiểm toán viên", 8.0)}>
            <NoteLine at={cue("Thay kiểm toán viên", 8.0)}>Thay kiểm toán, bên liên quan, CFO thấp</NoteLine>
            <NoteLine at={cue("riêng lẻ, chúng không chứng minh gian lận", 14.0)} bullet="→">
              Điều tra theo hoàn cảnh
            </NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Chiều ngược lại" icon={TriangleAlert} tone="loss" at={cue("Chiều ngược lại cũng đúng", 18.0)}>
            <NoteLine at={cue("không thấy dấu hiệu nào", 20.0)}>Không thấy dấu hiệu ≠ không có rủi ro</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const COLS = ["Số liệu và kỳ", "Giả thuyết", "Bằng chứng ủng hộ", "Bằng chứng phản biện", "Câu hỏi cần theo dõi"];

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Một bảng ghi chép" />
    <TwoCol
      left={
        <ReportCard
          title="Bảng năm cột"
          subtitle="Mỗi dấu hiệu một dòng"
          column="Cột"
          rowHeight={56}
          at={[cue("Cột một", 4.0), cue("Cột hai", 6.0), cue("Cột ba", 8.0), cue("Cột bốn", 10.0), cue("Cột năm", 12.0)]}
          rows={COLS.map((label, i) => ({ label, value: String(i + 1) }))}
          highlights={[{ row: 3, from: cue("Một dấu hiệu chưa có cột bốn", 15.0) }]}
        />
      }
      right={
        <NoteCard label="Chưa xong" icon={CircleX} tone="loss" at={cue("Một dấu hiệu chưa có cột bốn", 15.0)}>
          <NoteLine at={cue("Một dấu hiệu chưa có cột bốn", 15.0)}>Chưa có cột bốn: chưa kiểm tra xong</NoteLine>
        </NoteCard>
      }
    />
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const S9: SceneRenderer = ({ cue, speechFrames }) => {
  const a = cue("Năm 2025, doanh thu tăng 16,7%", 3.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Minh Phát: phải thu và tồn kho" />
      <TwoCol
        left={
          <ReportCard
            title="Minh Phát (giả định)"
            subtitle="Năm 2025 · tỷ đồng"
            column="Mức tăng"
            rowHeight={56}
            at={[a, cue("Phải thu tăng từ 700 lên 1.000 tỷ", 6.0), cue("Tồn kho tăng từ 1.400 lên 2.000 tỷ", 9.0), cue("Dòng tiền kinh doanh là 500 tỷ", 12.0)]}
            rows={[
              { label: "Doanh thu", value: "+16,7%" },
              { label: "Phải thu 700 → 1.000", value: "?" },
              { label: "Tồn kho 1.400 → 2.000", value: "?" },
              { label: "CFO 500 · LNST hợp nhất 272", value: "?" },
            ]}
          />
        }
        right={<PauseAndTry at={cue("dừng lại", 22.0)} countFrom={speechFrames + 12} seconds={5} prompt="Tăng bao nhiêu? Một giả thuyết cụ thể?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("Phải thu tăng 300 trên 700", 1.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="Minh Phát · mức tăng năm 2025"
              at={-60}
              max={50}
              labelWidth={150}
              barHeight={40}
              bars={[
                { label: "Doanh thu", value: 16.7, text: "+16,7%", at: -60, tone: "ink" },
                { label: "Phải thu", value: 42.9, text: "+42,9%", at: a, tone: "loss" },
                { label: "Tồn kho", value: 42.9, text: "+42,9%", at: cue("Tồn kho tăng 600 trên 1.400", 6.0), tone: "loss" },
              ]}
            />
            <NoteCard label="Bằng chứng bổ sung" icon={Wallet} at={cue("Dòng tiền kinh doanh 500 tỷ cao hơn lợi nhuận", 14.0)}>
              <NoteLine at={cue("Dòng tiền kinh doanh 500 tỷ cao hơn lợi nhuận", 14.0)}>CFO ≈ 1,84 lần lợi nhuận, chưa xóa câu hỏi</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Giả thuyết" icon={CircleHelp} tone="ink" at={cue("Một giả thuyết cụ thể", 22.0)}>
              <NoteLine at={cue("Một giả thuyết cụ thể", 22.0)}>Tồn kho tăng vì cửa hàng mới cần hàng trưng bày</NoteLine>
              <NoteLine at={cue("Bước tiếp theo là đọc tuổi nợ", 27.0)} bullet="→">
                Tuổi nợ, cơ cấu hàng tồn, cửa hàng mới, điều khoản nhà cung cấp
              </NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 34.0)}>
              <NoteLine at={cue("Chỗ hay nhầm", 34.0)}>Gắn nhãn sai phạm khi chưa có căn cứ</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Doanh thu +16,7%, phải thu +42,9%, dòng tiền kinh doanh dương và cao hơn lợi nhuận. Kết luận nào hợp lý nhất?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Dòng tiền dương chứng minh mọi khoản phải thu đều thu hồi được", at: cue("A, dòng tiền dương chứng minh", 9.0), why: "Kết luận quá xa từ một con số" },
  { key: "B", text: "Phải thu tăng nhanh là bằng chứng gian lận", at: cue("B, phải thu tăng nhanh", 14.0), why: "Nhảy từ dấu hiệu sang kết luận" },
  { key: "C", text: "Dấu hiệu cần kiểm tra tuổi nợ, khách hàng, điều khoản bán chịu, vốn lưu động", at: cue("C, đây là dấu hiệu cần kiểm tra", 18.0), why: "Dòng tiền cho bối cảnh, không thay việc kiểm tra" },
  { key: "D", text: "Không cần đọc thuyết minh vì lợi nhuận đã tăng", at: cue("D, không cần đọc thuyết minh", 25.0), why: "Bỏ qua đúng nơi có câu trả lời" },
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
        whyAt={{ C: cue("Dòng tiền cho thêm bối cảnh", 1.5), A: cue("A kết luận quá xa", 6.0), B: cue("B nhảy từ dấu hiệu", 8.0), D: cue("Còn D bỏ qua", 10.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Ca thật: PNJ ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Dấu hiệu thứ nhất là biên lợi nhuận gộp", 14.0);
  const q = cue("Riêng quý 3 là 8,7%", 20.0);
  return (
    <>
      <BpTitle kicker="Ca thật" title="PNJ, dấu hiệu 1: biên lợi nhuận" />
      <TwoCol
        left={
          <Stack gap={12}>
            <HBars
              title="PNJ · biên lợi nhuận gộp"
              at={a}
              max={25}
              labelWidth={190}
              barHeight={34}
              bars={[
                { label: "9 tháng 2025", value: 20.8, text: "≈ 20,8%", at: a, tone: "ink" },
                { label: "9 tháng 2026", value: 10.3, text: "≈ 10,3%", at: a + 10, tone: "loss" },
                { label: "Quý 3/2025", value: 19.8, text: "19,8%", at: q, tone: "ink" },
                { label: "Quý 3/2026", value: 8.7, text: "8,7%", at: q + 10, tone: "loss" },
              ]}
            />
            <Src6 text={SRC_Q3} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("Doanh thu thuần khoảng 32.700 tỷ", 5.0)} value="≈ +29%" label="Doanh thu thuần 9 tháng ≈ 32.700" tone="ink" />
            <StatCard compact width="100%" at={cue("Nhưng lợi nhuận sau thuế chỉ khoảng 470 tỷ", 9.0)} value="≈ −71%" label="LNST 9 tháng ≈ 470 (cùng kỳ ≈ 1.610)" tone="loss" />
            <NoteCard label="Giả thuyết PNJ tự nêu" icon={Gem} at={cue("Giả thuyết PNJ tự nêu", 24.0)}>
              <NoteLine at={cue("tỷ trọng vàng 24K biên thấp tăng", 26.0)}>Vàng 24K biên thấp tăng; giá vàng biến động</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Dự phòng giảm giá hàng tồn kho tăng từ khoảng 46 tỷ", 2.0);
  const b = cue("Dự phòng phải trả ngắn hạn tăng từ khoảng 27 tỷ", 8.0);
  return (
    <>
      <BpTitle kicker="Ca thật" title="PNJ, dấu hiệu 2: dự phòng" />
      <TwoCol
        left={
          <Stack gap={12}>
            <HBars
              title="PNJ · dự phòng giảm giá tồn kho (TK) và phải trả ngắn hạn (PT) · tỷ đồng"
              at={a}
              max={2500}
              labelWidth={150}
              barHeight={34}
              bars={[
                { label: "TK 01/01", value: 46, text: "≈ 46", at: a, tone: "ink" },
                { label: "TK 30/09", value: 2229, text: "≈ 2.229", at: a + 12, tone: "loss" },
                { label: "PT 01/01", value: 27, text: "≈ 27", at: b, tone: "ink" },
                { label: "PT 30/09", value: 848, text: "≈ 848", at: b + 12, tone: "loss" },
              ]}
            />
            <Src6 text={SRC_Q3} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Bằng chứng ủng hộ" icon={CircleCheck} at={cue("Bằng chứng ủng hộ có trong văn bản giải trình", 14.0)}>
              <NoteLine at={cue("PNJ trích lập dự phòng tổn thất từ chính sách thu đổi", 18.0)}>Dự phòng tổn thất từ chính sách thu đổi hàng đã bán</NoteLine>
              <NoteLine at={cue("ước tính dựa trên giả định", 23.0)}>Ước tính theo giả định, tham khảo giá thị trường</NoteLine>
            </NoteCard>
            <NoteCard label="Câu hỏi còn mở" icon={CircleHelp} tone="ink" at={cue("Câu hỏi còn mở", 27.0)}>
              <NoteLine at={cue("giả định giá vàng là bao nhiêu", 28.0)} bullet="?">
                Giả định giá vàng? Đổi thế nào khi giá đổi?
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("Dòng tiền kinh doanh chín tháng âm khoảng 883 tỷ", 2.0);
  return (
    <>
      <BpTitle kicker="Ca thật" title="PNJ, dấu hiệu 3: dòng tiền" />
      <TwoCol
        left={
          <ReportCard
            title="PNJ · 9 tháng"
            subtitle="Hợp nhất, chưa kiểm toán · tỷ đồng"
            column="2025 → 2026"
            rowHeight={58}
            footer={SRC_Q3}
            at={[a, a, cue("giá gốc hàng tồn kho tăng", 9.0), cue("Chi phí lãi vay chín tháng khoảng 188 tỷ", 15.0), cue("PNJ rút gần hết tiền gửi có kỳ hạn", 20.0)]}
            rows={[
              { label: "Dòng tiền kinh doanh", value: "1.714 → −883", minus: true },
              { label: "Tồn kho giá gốc (01/01 → 30/09)", value: "15.881 → 18.855" },
              { label: "Chi phí lãi vay", value: "86 → 188", minus: true },
              { label: "Tiền gửi có kỳ hạn (01/01 → 30/09)", value: "1.966 → 83" },
            ]}
            highlights={[{ row: 0, from: a, to: cue("Phần lớn đến từ tồn kho", 8.0) }, { row: 1, from: cue("Phần lớn đến từ tồn kho", 8.0) }]}
          />
        }
        right={
          <NoteCard label="Đọc cùng" icon={Wallet} tone="ink" at={cue("Phần lớn đến từ tồn kho", 8.0)}>
            <NoteLine at={cue("Phần lớn đến từ tồn kho", 8.0)}>Tiền kẹt vào tồn kho tăng thêm</NoteLine>
            <NoteLine at={cue("Chi phí lãi vay chín tháng", 15.0)}>Lãi vay hơn gấp đôi</NoteLine>
            <NoteLine at={cue("Để bù", 20.0)}>Bù bằng tiền gửi có kỳ hạn</NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const a = cue("Bây giờ là cột phản biện", 0.5);
  return (
    <>
      <BpTitle kicker="Ca thật" title="Phản chứng và mức độ chắc chắn" />
      <TwoCol
        left={
          <ReportCard
            title="Cột phản biện"
            subtitle="PNJ · 01/01 → 30/09/2026 · tỷ đồng"
            column="Số liệu"
            rowHeight={56}
            footer={SRC_Q3}
            at={[a, cue("Phải thu khách hàng của PNJ chỉ khoảng 55 tỷ", 2.0), cue("Nợ vay chỉ tăng nhẹ", 8.0), cue("tiền mặt tăng lên khoảng 1.242 tỷ", 12.0), cue("Chi phí bán hàng và quản lý giảm", 15.0)]}
            rows={[
              { label: "Phải thu khách hàng", value: "49 → 55" },
              { label: "Vay ngắn hạn", value: "4.223 → 4.321" },
              { label: "Tiền", value: "522 → 1.242" },
              { label: "CP bán hàng + quản lý, 9 tháng", value: "3.257 → 2.709" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Mức độ chắc chắn" icon={Scale} tone="loss" at={cue("Mức độ chắc chắn", 18.0)}>
              <NoteLine at={cue("số chín tháng chưa kiểm toán", 19.0)}>Số 9 tháng chưa kiểm toán</NoteLine>
              <NoteLine at={cue("báo cáo 6 tháng đã từng thay đổi sau soát xét", 21.0)}>6 tháng đã đổi sau soát xét</NoteLine>
            </NoteCard>
            <NoteCard label="Cần theo dõi" icon={TrendingDown} tone="ink" at={cue("Câu hỏi cần theo dõi", 25.0)}>
              <NoteLine at={cue("báo cáo năm 2026 đã kiểm toán", 26.0)}>Báo cáo năm 2026 đã kiểm toán</NoteLine>
              <NoteLine at={cue("giả định của khoản dự phòng", 28.0)}>Giả định dự phòng; biên khi giá vàng ổn định</NoteLine>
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
        height={360}
        cards={[
          { title: "Điểm bắt đầu", text: "Dấu hiệu là điểm bắt đầu của việc đọc thêm, không phải kết luận", icon: FileSearch, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Năm bước", text: "Xác nhận, giả thuyết cụ thể, bằng chứng và phản chứng, so sánh, mức độ chắc chắn", icon: ClipboardList, at: cue("Thứ hai", 8.0), tag: "2" },
          { title: "Đã biết, chưa biết", text: "Ghi rõ điều đã biết, điều còn là giả định, dữ liệu cần xem kỳ sau", icon: Scale, at: cue("Thứ ba", 18.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const next = cue("Bài sau là bài cuối của khóa học", 22.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Hai dấu hiệu · báo cáo ba năm"
            column="Cột"
            rowHeight={52}
            at={COLS.map((_, i) => cue("Với từng dấu hiệu, ghi năm cột", 5.0) + i * 7)}
            rows={COLS.map((label, i) => ({ label, value: String(i + 1) }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 18.0)}>
              <AppPath steps={[{ label: "Bài 6.2 · tab Thực hành", at: cue("tab Thực hành", 20.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 6.3" icon={Layers} at={next}>
              <NoteLine at={cue("ghép tất cả thành một hồ sơ phân tích", 25.0)}>Hồ sơ phân tích, MWG làm mẫu</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai62 = bpLesson({
  badge: "Phân tích cơ bản · Bài 6.2",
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
    scene1: [["Tháng", "nghiem_tuc"], ["Đó là một dấu hiệu", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Một", "nghiem_tuc"]],
    scene4: [["Nhóm", "nghiem_tuc"]],
    scene5: [["Quy", "nghiem_tuc"], ["Đừng viết", "lo_lang"]],
    scene6: [["Bước", "nghiem_tuc"]],
    scene7: [["Ý", "nghiem_tuc"], ["Chiều ngược lại", "hoai_nghi"]],
    scene8: [["Để", "than_thien"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Dấu hiệu thứ nhất", "lo_lang"]],
    scene14: [["Dấu", "lo_lang"], ["Câu hỏi còn mở", "hoai_nghi"]],
    scene15: [["Dấu", "lo_lang"]],
    scene16: [["Bây", "nghiem_tuc"], ["Mức độ chắc chắn", "hoai_nghi"]],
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
