import React from "react";
import {
  Boxes,
  Building2,
  CircleCheck,
  CircleX,
  ClipboardList,
  Factory,
  FileSearch,
  Landmark,
  Lightbulb,
  PiggyBank,
  RefreshCw,
  Scale,
  Sigma,
  Store,
  TrendingUp,
  TriangleAlert,
  Wallet,
  Wrench,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, StepList, Waterfall } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C4, MWG_CF_SRC } from "./Chuong4Bai41";

/**
 * Khóa Phân tích cơ bản, bài 4.3 Dòng tiền tự do và tiền sau đầu tư, bản giảng đầy đủ "Bàn phân tích".
 * Bài cuối chương 4, có bảng tổng kết chương với MWG. Lời đọc `scripts/co-ban/4-3/`, giọng `public/co-ban/4-3/`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const Src: React.FC = () => <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{MWG_CF_SRC}</div>;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const mp = cue("Minh Phát thu về 500", 2.0);
  const mwg = cue("Thế Giới Di Động thu về 6.096", 10.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Tiền còn lại sau đầu tư" />
      <TwoCol
        left={
          <Stack gap={18}>
            <HBars
              title="Minh Phát 2025 (giả định) · tỷ đồng"
              at={mp}
              max={700}
              labelWidth={240}
              barHeight={38}
              bars={[
                { label: "CFO", value: 500, text: "500", at: mp },
                { label: "Mua tài sản cố định", value: 650, text: "650", at: cue("chi 650 tỷ mua tài sản", 5.0), tone: "loss" },
              ]}
            />
            <HBars
              title="MWG 2025 · tỷ đồng"
              at={mwg}
              max={7000}
              labelWidth={240}
              barHeight={38}
              bars={[
                { label: "CFO", value: 6096, text: "6.096", at: mwg },
                { label: "Mua tài sản cố định", value: 888, text: "888", at: cue("chỉ chi 888 tỷ", 13.0), tone: "loss" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Câu hỏi của bài" icon={FileSearch} tone="ink" at={cue("Sau khi đầu tư", 16.0)}>
              <NoteLine at={cue("Sau khi đầu tư", 16.0)} bullet="?">
                Sau đầu tư, còn lại bao nhiêu tiền?
              </NoteLine>
            </NoteCard>
            <StatCard compact width="100%" at={cue("gọi là dòng tiền tự do", 20.0)} value="FCF" label="Dòng tiền tự do" tone="teal" />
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
          { title: "Ước tính FCF giản lược", text: "CFO − CapEx", icon: Sigma, at: cue("Một, ước tính", 3.0), tag: "1" },
          { title: "Ghi rõ khoản chi đầu tư", text: "Khoản nào đã dùng trong phép tính", icon: ClipboardList, at: cue("Hai, ghi rõ", 8.0), tag: "2" },
          { title: "FCF âm chưa đủ kết luận", text: "Vì sao chưa nói doanh nghiệp yếu", icon: Scale, at: cue("Ba, giải thích", 12.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("bài cuối của chương 4", 16.0)} current={2} lessons={LESSONS_C4} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const f = cue("FCF giản lược bằng CFO trừ CapEx", 2.0);
  const ex = cue("Ví dụ, CFO 300", 12.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Công thức FCF giản lược" />
      <Full gap={22}>
        <NoteCard label="Công thức nhập môn" icon={Sigma} tone="ink" at={cue("Công thức nhập môn", 0.5)}>
          <FormulaLine size={30} terms={[{ text: "FCF", kind: "result" }, { text: "=", kind: "op" }, { text: "CFO" }, { text: "−", kind: "op" }, { text: "CapEx" }]} at={[f, f + 4, f + 8, f + 12, f + 16]} />
          <NoteLine at={cue("CapEx là tiền chi mua sắm", 5.0)}>CapEx: tiền chi mua tài sản cố định, dài hạn phục vụ kinh doanh</NoteLine>
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={TrendingUp} at={ex}>
              <FormulaLine size={24} terms={[{ text: "300 − 100" }, { text: "=", kind: "op" }, { text: "FCF 200", kind: "result" }]} at={[ex + 6, cue("FCF là 200", 16.0), cue("FCF là 200", 16.0) + 6]} />
            </NoteCard>
          </div>
          <div style={{ flex: 1.2 }}>
            <NoteCard label="Ý nghĩa" icon={Lightbulb} at={cue("Ý nghĩa", 18.0)}>
              <NoteLine at={cue("sau khi chi tiền để giữ và mở rộng", 19.0)}>Sau khi giữ và mở rộng tài sản kinh doanh, còn lại 200</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Không trừ cả CFI" />
    <Full gap={22}>
      <NoteCard label="Phép ước tính của nhà phân tích" icon={ClipboardList} tone="ink" at={cue("Lưu ý, FCF là phép ước tính", 0.5)}>
        <NoteLine at={cue("không phải một dòng chuẩn", 4.0)}>Không phải dòng chuẩn trên báo cáo tài chính</NoteLine>
        <NoteLine at={cue("hãy ghi rõ những khoản chi đầu tư", 7.0)}>Ghi rõ khoản chi đầu tư đã đưa vào</NoteLine>
      </NoteCard>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1.3 }}>
          <NoteCard label="Đừng lấy CFO trừ toàn bộ CFI" icon={CircleX} tone="loss" at={cue("Đừng lấy CFO trừ toàn bộ CFI", 11.0)}>
            <NoteLine at={cue("CFI còn có mua bán chứng khoán", 14.0)}>CFI còn có chứng khoán, tiền gửi, cho vay, góp vốn, thu hồi vốn</NoteLine>
            <NoteLine at={cue("không phải chi để vận hành", 20.0)}>Không phải chi để vận hành kinh doanh</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Bán tài sản" icon={Building2} at={cue("Nếu doanh nghiệp bán tài sản", 23.0)}>
            <NoteLine at={cue("ghi riêng tiền thu từ bán", 25.0)}>Ghi riêng, đừng để che khuất đầu tư mới</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, FCF 200", 18.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="FCF dương chưa phải để chia hết" />
      <TwoCol
        left={
          <StepList
            size={26}
            gap={12}
            items={[
              { title: "Trả nợ gốc vay", icon: Landmark, at: cue("trả nợ gốc vay", 8.0) },
              { title: "Trả nghĩa vụ thuê", icon: Store, at: cue("trả nghĩa vụ thuê", 10.0) },
              { title: "Mua lại một công ty khác", icon: Building2, at: cue("mua lại một công ty khác", 12.0) },
              { title: "Giữ một mức tiền an toàn", icon: PiggyBank, at: cue("giữ một mức tiền an toàn", 14.0) },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="FCF dương cho biết" icon={CircleCheck} at={cue("FCF dương cho biết", 0.5)}>
              <NoteLine at={cue("CFO trong kỳ vượt khoản CapEx", 2.0)}>CFO vượt khoản CapEx đã chọn</NoteLine>
            </NoteCard>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Sigma} tone="ink" at={ex}>
              <FormulaLine size={22} terms={[{ text: "200 − 150 nợ đến hạn" }, { text: "≈", kind: "op" }, { text: "50", kind: "result" }]} at={[ex + 6, cue("phần thật sự rảnh", 23.0), cue("phần thật sự rảnh", 23.0) + 6]} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="FCF âm: ba khả năng" />
    <Full gap={24}>
      <ColumnCards
        height={300}
        cards={[
          { title: "Đầu tư tăng trưởng", text: "Chuỗi bán lẻ mở thêm 200 cửa hàng trong năm", icon: Store, at: cue("Một, doanh nghiệp đang đầu tư tăng trưởng", 4.0), tag: "1" },
          { title: "Chu kỳ vốn lưu động", text: "Tồn kho tăng mạnh năm nay, sang năm có thể khác", icon: RefreshCw, at: cue("Hai, chu kỳ vốn lưu động", 11.0), tag: "2" },
          { title: "Chưa tạo đủ tiền", text: "Vấn đề của chính hoạt động kinh doanh", icon: TriangleAlert, at: cue("Ba, hoạt động kinh doanh chưa tạo đủ tiền", 17.0), tag: "3" },
        ]}
      />
      <NoteCard label="Tách ra" icon={FileSearch} tone="ink" at={cue("Hãy tách chúng ra", 23.0)}>
        <NoteLine at={cue("Hãy tách chúng ra", 23.0)}>Rồi xem dự án có tiến độ, hiệu quả ra sao</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="CapEx duy trì và mở rộng" />
    <Full gap={22}>
      <ColumnCards
        height={250}
        cards={[
          { title: "CapEx duy trì", text: "Giữ năng lực hiện có: sửa chữa, thay thiết bị cũ", icon: Wrench, at: cue("CapEx duy trì", 3.0) },
          { title: "CapEx mở rộng", text: "Tăng công suất: mở thêm cửa hàng", icon: Factory, at: cue("với CapEx mở rộng", 8.0) },
        ]}
      />
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Báo cáo thường không tách" icon={ClipboardList} tone="ink" at={cue("Nhiều báo cáo không tách rõ", 13.0)}>
            <NoteLine at={cue("cần nêu giả định", 16.0)}>Nêu giả định; tham khảo: đặt CapEx cạnh khấu hao</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="So sánh" icon={TriangleAlert} tone="loss" at={cue("đừng so FCF giữa hai doanh nghiệp", 26.0)}>
            <NoteLine at={cue("đừng so FCF giữa hai doanh nghiệp", 26.0)}>Không so FCF nếu cách tính CapEx khác nhau</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Năm 2025 · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { fcf: string; at: number }) => [
  { label: "CFO", value: "500", valueAt: cue("CFO là 500", 4.0) },
  { label: "Tiền chi mua tài sản cố định", value: "650", valueAt: cue("mua tài sản cố định là 650", 6.0) },
  { label: "CFI thuần (gồm 50 đầu tư khác)", value: "−700", dim: true, valueAt: cue("CFI thuần là trừ 700", 9.0) },
  { label: "FCF giản lược", value: ans.fcf, total: true, valueAt: ans.at },
];

const S8: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính FCF", 13.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="FCF của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={66} rows={mpRows(cue, { fcf: "?", at: ask })} at={[4, 8, 12, 16]} highlights={[{ row: 3, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 15.0)} countFrom={speechFrames + 12} seconds={5} prompt="FCF giản lược?" />}
      />
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => {
  const a = cue("FCF giản lược bằng 500 trừ 650", 1.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Stack gap={14}>
            <ReportCard {...MP} rowHeight={54} rows={mpRows(() => -60, { fcf: "−150", at: a + 10 })} at={[-60]} />
            <NoteCard label="Câu hỏi để đọc tiếp" icon={FileSearch} tone="ink" at={cue("Câu hỏi để đọc tiếp", 24.0)}>
              <NoteLine at={cue("tài sản mới phục vụ kế hoạch gì", 26.0)}>Tài sản mới phục vụ kế hoạch gì, khi nào tạo ra tiền?</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={23} terms={[{ text: "500 − 650" }, { text: "=", kind: "op" }, { text: "−150", kind: "result" }]} at={[a, a + 8, cue("bằng trừ 150", 3.0)]} okAt={cue("chưa đủ trang trải", 6.0)} />
              <NoteLine at={cue("không lấy trừ 700 thay cho CapEx", 10.0)}>Không dùng −700: 50 là đầu tư khác</NoteLine>
              <NoteLine at={cue("phần thiếu được bù bằng dòng tiền tài chính", 18.0)}>Phần thiếu bù bằng CFF +300 (bài 4.1)</NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 31.0)}>
              <FormulaLine size={21} terms={[{ text: "500 − 700" }, { text: "=", kind: "op" }, { text: "−200", kind: "result" }]} at={[cue("lấy CFO trừ cả CFI", 32.0), cue("ra trừ 200", 34.0), cue("ra trừ 200", 34.0) + 4]} strikeAt={cue("rồi gọi đó là FCF", 35.0)} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "CFO là 700 tỷ đồng, tiền chi mua tài sản cố định là 800 tỷ đồng. FCF giản lược bằng bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "+100 tỷ", at: cue("A, cộng 100", 9.0), why: "Đảo dấu: CapEx − CFO" },
  { key: "B", text: "+1.500 tỷ", at: cue("B, cộng 1.500", 10.5), why: "Cộng CapEx thay vì trừ" },
  { key: "C", text: "−100 tỷ", at: cue("C, trừ 100", 12.0), why: "700 − 800 = −100" },
  { key: "D", text: "0 tỷ", at: cue("D, 0 tỷ", 13.5), why: "Không khớp phép tính nào" },
];

const S10: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="C" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S11: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        dense
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="C"
        revealAt={cue("Đáp án là C", 0.2)}
        whyAt={{ C: cue("700 trừ 800", 1.5), A: cue("A đảo dấu", 5.0), B: cue("B cộng CapEx", 7.0), D: cue("Còn D", 9.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S12: SceneRenderer = ({ cue }) => {
  const a = cue("Năm 2025, CFO 6.096", 3.0);
  const y24 = cue("Năm 2024, CFO 8.517", 14.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: FCF hai năm" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · hợp nhất"
              subtitle="Tỷ đồng"
              column="2024 · 2025"
              rowHeight={56}
              at={[a]}
              rows={[
                { label: "CFO", value: "8.517 · 6.096", valueAt: a },
                { label: "CapEx (mua sắm, xây dựng tài sản cố định, dài hạn)", value: "304 · 888", valueAt: cue("tài sản dài hạn khác 888", 8.0) },
                { label: "FCF giản lược", value: "8.213 · 5.208", total: true, valueAt: cue("FCF giản lược khoảng 5.208", 11.0) },
                { label: "Thu thanh lý tài sản (ghi riêng)", value: "55 · 10", dim: true, valueAt: cue("Tiền thu từ thanh lý tài sản", 19.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("FCF giản lược khoảng 5.208", 11.0)} value="≈ 5.208" label="FCF giản lược 2025" tone="teal" />
            <StatCard compact width="100%" at={y24} value="≈ 8.213" label="FCF giản lược 2024" tone="ink" />
          </>
        }
      />
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const w = cue("Lấy CFO trừ toàn bộ CFI", 2.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bẫy: trừ cả CFI" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="Cách sai" icon={CircleX} tone="loss" at={w}>
              <FormulaLine size={26} terms={[{ text: "6.096 − 6.661" }, { text: "=", kind: "op" }, { text: "−565", kind: "result" }]} at={[w + 6, cue("ra trừ 565", 7.0), cue("ra trừ 565", 7.0) + 6]} strikeAt={cue("Nhưng như bài 4.1", 16.0)} />
              <NoteLine at={cue("doanh nghiệp đang đốt tiền", 12.0)}>Dễ kết luận: “đang đốt tiền”</NoteLine>
            </NoteCard>
            <NoteCard label="Cách đúng" icon={CircleCheck} at={cue("Nhưng như bài 4.1", 16.0)}>
              <FormulaLine size={26} terms={[{ text: "6.096 − 888" }, { text: "≈", kind: "op" }, { text: "5.208", kind: "result" }]} at={[cue("Nhưng như bài 4.1", 16.0) + 10, cue("ròng khoảng 8.188", 20.0), cue("ròng khoảng 8.188", 20.0) + 6]} />
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("ròng khoảng 8.188", 20.0)} value="≈ −8.188" label="CFI chủ yếu: tiền gửi, cho vay ròng" tone="ink" />
            <NoteCard label="Hai câu chuyện ngược nhau" icon={Scale} tone="ink" at={cue("Cùng một báo cáo", 27.0)}>
              <NoteLine at={cue("Cùng một báo cáo", 27.0)}>Cùng báo cáo, hai cách tính, hai kết luận</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Năm 2025, CapEx 888", 3.0);
  const q = cue("Đây là câu hỏi để đọc tiếp", 15.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="CapEx cạnh khấu hao" />
      <TwoCol
        left={
          <Stack gap={10}>
            <HBars
              title="MWG hợp nhất · tỷ đồng"
              at={a}
              max={3100}
              labelWidth={230}
              barHeight={36}
              bars={[
                { label: "2025 · CapEx", value: 888, text: "888", at: a },
                { label: "2025 · Khấu hao", value: 1891, text: "1.891", at: cue("khấu hao 1.891", 6.0), tone: "ink" },
                { label: "2024 · CapEx", value: 304, text: "304", at: cue("Năm 2024, CapEx 304", 8.0) },
                { label: "2024 · Khấu hao", value: 2913, text: "2.913", at: cue("khấu hao 2.913", 10.0), tone: "ink" },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Câu hỏi, chưa phải kết luận" icon={FileSearch} tone="ink" at={q}>
              <NoteLine at={cue("Cửa hàng hiện có còn dùng tốt", 18.0)} bullet="?">
                Cửa hàng hiện có còn dùng tốt?
              </NoteLine>
              <NoteLine at={cue("Chuỗi đang sắp xếp lại", 20.0)} bullet="?">
                Đang sắp xếp lại số cửa hàng?
              </NoteLine>
              <NoteLine at={cue("Hay sắp có kỳ đầu tư lớn", 22.0)} bullet="?">
                Sắp có kỳ đầu tư lớn?
              </NoteLine>
            </NoteCard>
            <NoteCard label="Tìm ở đâu" icon={ClipboardList} at={cue("hãy tìm câu trả lời trong báo cáo thường niên", 27.0)}>
              <NoteLine at={cue("hãy tìm câu trả lời trong báo cáo thường niên", 27.0)}>Báo cáo thường niên; ghi rõ giả định</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("đã đi về đâu", 2.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="FCF đã đi về đâu" />
      <TwoCol
        left={
          <Stack gap={10}>
            <Waterfall
              at={a}
              width={1000}
              height={320}
              max={11000}
              title="MWG hợp nhất 2025 · tỷ đồng"
              steps={[
                { label: "FCF", value: 5208, kind: "total", at: a, text: "5.208" },
                { label: "Lãi thu về", value: 2515, kind: "plus", at: cue("tiền lãi thu về 2.515", 14.0), text: "+2.515" },
                { label: "Vay ròng", value: 2678, kind: "plus", at: cue("vay ròng thêm khoảng 2.678", 16.0), text: "+2.678" },
                { label: "Tiền gửi ròng", value: 8188, kind: "minus", at: cue("gửi thêm khoảng 8.188", 9.0), text: "−8.188" },
                { label: "Cổ tức", value: 1478, kind: "minus", at: cue("MWG trả cổ tức 1.478", 4.0), text: "−1.478" },
                { label: "Khác", value: 184, kind: "plus", at: cue("tiền và tương đương tiền chỉ tăng", 19.0), text: "+184" },
                { label: "Mua lại CP", value: 816, kind: "minus", at: cue("chi 816 tỷ mua lại", 6.0), text: "−816" },
                { label: "Tiền tăng", value: 103, kind: "total", at: cue("chỉ tăng khoảng 103", 21.0), text: "+103" },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Khác ≈ +184" icon={Lightbulb} at={cue("tiền và tương đương tiền chỉ tăng", 19.0)}>
              <NoteLine at={cue("tiền và tương đương tiền chỉ tăng", 19.0)}>Phát hành +284, thanh lý +10, góp vốn −105, khác −5</NoteLine>
            </NoteCard>
            <NoteCard label="FCF dương" icon={Wallet} tone="ink" at={cue("Đây là ví dụ cho thấy", 24.0)}>
              <NoteLine at={cue("Đây là ví dụ cho thấy", 24.0)}>Không có nghĩa toàn bộ được chia cho cổ đông</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const t = cue("hãy ghép ba bài lại", 2.0);
  return (
    <>
      <BpTitle kicker="Tổng kết chương" title="Chương 4 với MWG" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · hợp nhất"
              subtitle="Tỷ đồng"
              column="2024 → 2025"
              rowHeight={44}
              at={[t]}
              rows={[
                { label: "Lợi nhuận sau thuế (4.2)", value: "3.733 → 7.073", valueAt: cue("Lợi nhuận sau thuế hợp nhất từ 3.733", 5.0) },
                { label: "CFO (4.1)", value: "8.517 → 6.096", valueAt: cue("CFO từ 8.517", 9.0) },
                { label: "CFO ÷ lợi nhuận (4.2)", value: "2,28 → 0,86", total: true, valueAt: cue("tỷ lệ CFO trên lợi nhuận từ 2,28", 12.0) },
                { label: "CFI (4.1)", value: "−11.743 → −6.661", valueAt: cue("CFI từ trừ 11.743", 16.0) },
                { label: "CFF (4.1)", value: "+2.757 → +667", valueAt: cue("CFF từ cộng 2.757", 20.0) },
                { label: "CapEx (4.3)", value: "304 → 888", valueAt: cue("CapEx từ 304", 23.0) },
                { label: "FCF giản lược (4.3)", value: "8.213 → 5.208", total: true, valueAt: cue("FCF từ 8.213", 26.0) },
                { label: "Tiền cuối năm", value: "4.897 → 5.000", valueAt: cue("Tiền cuối năm từ 4.897", 29.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <NoteCard label="Hai năm trong báo cáo này" icon={ClipboardList} tone="ink" at={t}>
            <NoteLine at={t}>Bài tổng kết dùng ba năm; báo cáo 2025 có hai năm</NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tổng kết chương" title="Viết kết luận bốn bước" />
    <TwoCol
      left={
        <StepList
          size={26}
          gap={12}
          items={[
            { title: "Tiền tạo ra từ đâu", text: "MWG 2025: chủ yếu kinh doanh, 6.096; cộng lãi tiền gửi", icon: TrendingUp, at: cue("Một, tiền được tạo ra từ đâu", 3.0) },
            { title: "Tiền dùng vào đâu", text: "Gửi có kỳ hạn, cổ tức, mua lại cổ phiếu, một phần nhỏ tài sản cố định", icon: Wallet, at: cue("Hai, tiền được dùng vào đâu", 12.0) },
            { title: "Điều gì có thể lặp lại", text: "Phải trả có tiếp tục bù được tồn kho?", icon: RefreshCw, at: cue("Ba, điều gì có thể lặp lại", 22.0) },
            { title: "Câu hỏi còn mở", text: "CapEx thấp hơn khấu hao kéo dài bao lâu?", icon: FileSearch, at: cue("Bốn, câu hỏi còn mở", 30.0), tone: "ink" },
          ]}
        />
      }
      right={
        <NoteCard label="Lưu ý" icon={Lightbulb} tone="ink" at={cue("Đây là cách đọc", 36.0)}>
          <NoteLine at={cue("Đây là cách đọc", 36.0)}>Cách đọc, không phải khuyến nghị</NoteLine>
        </NoteCard>
      }
    />
  </>
);

// ---------- Phần 6. Tóm tắt ----------

const S18: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "FCF = CFO − CapEx", text: "Ghi rõ CapEx đã chọn; không trừ toàn bộ CFI", icon: Sigma, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Dương, âm đều cần đọc", text: "Dương chưa phải để chia hết; âm có ba khả năng", icon: Scale, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "Cạnh khấu hao, đi về đâu", text: "Đặt CapEx cạnh khấu hao, xem FCF đã đi về đâu", icon: Boxes, at: cue("Thứ ba", 18.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const rows = ["CFO, CFI, CFF (3 năm)", "Lợi nhuận sau thuế, CFO ÷ lợi nhuận", "FCF giản lược, CapEx đã chọn", "Tiền đầu kỳ, cuối kỳ", "Một biến động vốn lưu động", "5–7 câu theo bốn bước"];
  const next = cue("Chương 5", 40.0);
  return (
    <>
      <BpTitle kicker="Tổng kết chương" title="Bài tổng kết và chương sau" />
      <TwoCol
        left={
          <Stack gap={14}>
            <ReportCard
              title="Bài tổng kết chương 4"
              subtitle="Một doanh nghiệp · kỳ, đơn vị, hợp nhất hay riêng"
              column="Ghi"
              rowHeight={44}
              at={rows.map((_, i) => cue("lập bảng ba năm", 2.0) + i * 7)}
              rows={rows.map((label) => ({ label, value: "…" }))}
            />
            <LessonStrip at={next - 30} current={3} lessons={LESSONS_C4} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 34.0)}>
              <AppPath steps={[{ label: "Bài 4.3 · tab Thực hành", at: cue("tab Thực hành", 36.0) }]} />
            </NoteCard>
            <NoteCard label="Chương 5 · Chỉ số và định giá" icon={TrendingUp} at={next}>
              <NoteLine at={cue("bắt đầu với ROE", 44.0)}>ROE: 100 đồng vốn chủ tạo ra bao nhiêu đồng lãi?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai43 = bpLesson({
  badge: "Phân tích cơ bản · Bài 4.3",
  parts: {
    scene1: 0,
    scene2: 0,
    scene3: 1,
    scene4: 1,
    scene5: 1,
    scene6: 1,
    scene7: 1,
    scene8: 2,
    scene9: 2,
    scene10: 3,
    scene11: 3,
    scene12: 4,
    scene13: 4,
    scene14: 4,
    scene15: 4,
    scene16: 4,
    scene17: 4,
    scene18: 5,
    scene19: 5,
  },
  host: {
    scene1: [["Năm", "than_thien"], ["Sau khi đầu tư", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Công", "nghiem_tuc"]],
    scene4: [["Lưu", "nghiem_tuc"], ["Đừng lấy CFO", "hoai_nghi"]],
    scene5: [["FCF", "nghiem_tuc"]],
    scene6: [["Còn", "hoai_nghi"], ["Hãy tách", "nghiem_tuc"]],
    scene7: [["Nếu", "nghiem_tuc"]],
    scene8: [["Giờ", "vui"]],
    scene9: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene10: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene11: [["Đáp", "vui"]],
    scene12: [["Giờ", "nghiem_tuc"]],
    scene13: [["Bây", "hoai_nghi"], ["Nhưng như bài 4.1", "nghiem_tuc"]],
    scene14: [["Giờ", "nghiem_tuc"], ["Đây là câu hỏi", "hoai_nghi"]],
    scene15: [["FCF", "nghiem_tuc"]],
    scene16: [["Trước", "than_thien"]],
    scene17: [["Từ", "nghiem_tuc"]],
    scene18: [["Tóm", "nghiem_tuc"]],
    scene19: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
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
