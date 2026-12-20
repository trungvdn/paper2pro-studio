import React from "react";
import {
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Eye,
  FileSearch,
  Gem,
  Layers,
  ListOrdered,
  Scale,
  Smartphone,
  Store,
  Target,
  TrendingUp,
  TriangleAlert,
  Users,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StepList } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C5, PRICE_SRC_C5, SRC_C5, Src } from "./Chuong5Bai51";

/**
 * Khóa Phân tích cơ bản, bài 5.5 So sánh doanh nghiệp cùng ngành và diễn giải kỳ vọng, bản giảng đầy đủ
 * "Bàn phân tích", kèm tổng kết chương 5. Lời đọc `scripts/co-ban/5-5/`, giọng `public/co-ban/5-5/`.
 * Composition `CoBan-5-5`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC_BOTH = `${SRC_C5} ${PRICE_SRC_C5}`;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("P/E của Thế Giới Di Động khoảng 18,5 lần", 1.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Thấp hơn có phải rẻ hơn" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="31/12/2025 · bội số"
              subtitle="Lần"
              column="MWG · PNJ"
              rowHeight={64}
              at={[a]}
              rows={[
                { label: "P/E", value: "≈ 18,5 · ≈ 12,7", valueAt: a },
                { label: "P/B", value: "≈ 4 · ≈ 2,5", valueAt: cue("P/B là 4 lần so với 2,5 lần", 6.0) },
                { label: "EV / EBITDA", value: "≈ 13,5 · ≈ 9,6", valueAt: cue("EV trên EBITDA là 13,5 lần", 9.0) },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <NoteCard label="Câu hỏi" icon={FileSearch} tone="ink" at={cue("Vậy PNJ rẻ hơn", 14.0)}>
            <NoteLine at={cue("Vậy PNJ rẻ hơn", 14.0)} bullet="?">
              PNJ rẻ hơn?
            </NoteLine>
            <NoteLine at={cue("Chưa thể nói vậy", 16.0)} bullet="→">
              Chưa thể nói vậy
            </NoteLine>
          </NoteCard>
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
          { title: "Chọn nhóm so sánh", text: "Cùng mô hình kinh doanh", icon: Users, at: cue("Một, chọn nhóm doanh nghiệp", 3.0), tag: "1" },
          { title: "Bảng cùng định nghĩa", text: "Cùng kỳ dữ liệu, cùng cách tính", icon: ClipboardList, at: cue("Hai, lập bảng so sánh", 6.0), tag: "2" },
          { title: "Giải thích chênh lệch", text: "Bằng yếu tố kinh doanh, không xếp hạng", icon: FileSearch, at: cue("Ba, giải thích chênh lệch", 10.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài cuối của chương 5", 15.0)} current={4} lessons={LESSONS_C5} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const STEPS = (cue: Cue, active: number) =>
  [
    { title: "Chọn nhóm so sánh", text: "Cùng mô hình, khách hàng, biên, cường độ tài sản", icon: Users },
    { title: "Cùng ngày, cùng định nghĩa", text: "Cùng kỳ lợi nhuận, xử lý giống nhau", icon: CalendarRange },
    { title: "Đặt cạnh chỉ số kinh doanh", text: "Tăng trưởng, biên, ROE, đòn bẩy, rủi ro", icon: Layers },
    { title: "Tìm lý do", text: "Báo cáo, thuyết minh, công bố thông tin", icon: FileSearch },
  ].map((s, i) => ({ ...s, at: i < active ? -60 : i === active ? cue("Bước", 0.5) : 99999, tone: i === active ? ("teal" as const) : ("ink" as const) }));

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bước 1: chọn nhóm so sánh" />
    <TwoCol
      left={
        <Stack gap={16}>
          <NoteCard label="Quy trình bốn bước" icon={ListOrdered} tone="ink" at={cue("Quy trình có bốn bước", 0.5)}>
            <NoteLine at={cue("Hãy chọn doanh nghiệp có mô hình tạo doanh thu", 4.0)}>Cùng mô hình doanh thu, khách hàng, biên, cường độ tài sản</NoteLine>
            <NoteLine at={cue("Cùng nhãn ngành chưa chắc là đối thủ so sánh tốt", 11.0)} bullet="!">
              Cùng nhãn ngành chưa chắc so sánh tốt
            </NoteLine>
          </NoteCard>
          <ChipGrid
            cols={2}
            height={110}
            chips={[
              { title: "MWG", text: "Điện thoại, điện máy, bách hóa", icon: Smartphone, at: cue("một bên bán điện thoại", 17.0) },
              { title: "PNJ", text: "Trang sức và vàng", icon: Gem, at: cue("bên kia bán trang sức và vàng", 21.0) },
            ]}
          />
        </Stack>
      }
      right={<StepList size={22} gap={8} items={STEPS(cue, 0)} />}
    />
  </>
);

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bước 2: cùng ngày, cùng định nghĩa" />
    <TwoCol
      left={
        <Stack gap={16}>
          <NoteCard label="Chốt chung" icon={CalendarRange} tone="ink" at={cue("chốt cùng ngày giá và cùng kỳ lợi nhuận", 1.0)}>
            <NoteLine at={cue("chốt cùng ngày giá và cùng kỳ lợi nhuận", 1.0)}>Cùng ngày giá, cùng kỳ lợi nhuận (P/E 12 tháng)</NoteLine>
            <NoteLine at={cue("Xử lý giống nhau cổ phiếu pha loãng", 7.0)}>Xử lý giống nhau: pha loãng, không kiểm soát, tiền, thuê</NoteLine>
          </NoteCard>
          <NoteCard label="Bẫy của ba bài vừa qua" icon={TriangleAlert} tone="loss" at={cue("Ba bài vừa qua đều có bẫy", 14.0)}>
            <NoteLine at={cue("vốn chủ gồm cổ đông không kiểm soát", 17.0)}>Vốn chủ gồm cổ đông không kiểm soát</NoteLine>
            <NoteLine at={cue("giá đã điều chỉnh chia thưởng", 19.0)}>Giá đã điều chỉnh chia thưởng</NoteLine>
            <NoteLine at={cue("EV ghép chéo với EBITDA", 21.0)}>EV ghép chéo với EBITDA</NoteLine>
          </NoteCard>
        </Stack>
      }
      right={<StepList size={22} gap={8} items={STEPS(cue, 1)} />}
    />
  </>
);

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bước 3: đặt cạnh chỉ số kinh doanh" />
    <TwoCol
      left={
        <Stack gap={16}>
          <NoteCard label="Thêm vào bảng" icon={Layers} tone="ink" at={cue("hãy thêm tăng trưởng doanh thu", 4.0)}>
            <NoteLine at={cue("hãy thêm tăng trưởng doanh thu", 4.0)}>Tăng trưởng, biên, ROE, đòn bẩy, chất lượng lợi nhuận, rủi ro</NoteLine>
          </NoteCard>
          <NoteCard label="Thường đi cùng bội số cao" icon={TrendingUp} at={cue("Bội số cao thường đi cùng", 13.0)}>
            <NoteLine at={cue("Bội số cao thường đi cùng", 13.0)}>Tăng trưởng cao, ROE cao, hoặc rủi ro thấp</NoteLine>
            <NoteLine at={cue("Nếu bội số cao mà không thấy yếu tố nào", 19.0)} bullet="?">
              Không thấy yếu tố nào: cần đào sâu
            </NoteLine>
          </NoteCard>
        </Stack>
      }
      right={<StepList size={22} gap={8} items={STEPS(cue, 2)} />}
    />
  </>
);

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bước 4: tìm lý do" />
    <TwoCol
      left={
        <Stack gap={16}>
          <NoteCard label="Tìm trong" icon={FileSearch} tone="ink" at={cue("tìm lý do cho chênh lệch", 1.0)}>
            <NoteLine at={cue("tìm lý do cho chênh lệch", 1.0)}>Báo cáo, thuyết minh, công bố thông tin</NoteLine>
          </NoteCard>
          <NoteCard label="So với lịch sử của chính doanh nghiệp" icon={CalendarRange} at={cue("Bạn cũng có thể so với lịch sử", 8.0)}>
            <NoteLine at={cue("Nhưng phải dùng bội số tính tại từng thời điểm", 11.0)}>Giá ngày đó ÷ lợi nhuận đã có ngày đó</NoteLine>
            <NoteLine at={cue("Đừng ghép giá hôm nay với lợi nhuận quá khứ", 18.0)} bullet="!">
              Không ghép giá hôm nay với lợi nhuận quá khứ
            </NoteLine>
          </NoteCard>
        </Stack>
      }
      right={<StepList size={22} gap={8} items={STEPS(cue, 3)} />}
    />
  </>
);

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Trung vị và giới hạn" />
    <Full gap={22}>
      <ChipGrid
        cols={3}
        height={130}
        chips={[
          { title: "Trung vị", text: "Giá trị ở giữa; ít bị kéo lệch bởi ngoại lệ", icon: ListOrdered, at: cue("người ta hay dùng trung vị", 2.0) },
          { title: "Giá tương đối", text: "Chỉ so trong nhóm", icon: Scale, at: cue("Nhưng bội số so sánh chỉ phản ánh giá tương đối", 11.0) },
          { title: "Cả nhóm có thể cao", text: "Thấp nhất nhóm vẫn có thể không rẻ", icon: TriangleAlert, at: cue("Nếu cả nhóm đang được định giá cao", 16.0), tone: "loss" },
        ]}
      />
      <NoteCard label="Vì vậy" icon={CircleX} tone="loss" at={cue("Vì vậy đừng diễn giải thấp nhất thành rẻ nhất", 22.0)}>
        <NoteLine at={cue("Vì vậy đừng diễn giải thấp nhất thành rẻ nhất", 22.0)}>Thấp nhất ≠ rẻ nhất</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bội số phản ánh kỳ vọng" />
    <Full gap={22}>
      <NoteCard label="Một cách đọc" icon={Eye} tone="ink" at={cue("bội số là kỳ vọng của thị trường", 1.0)}>
        <NoteLine at={cue("bội số là kỳ vọng của thị trường", 1.0)}>Bội số là kỳ vọng của thị trường, đã quy ra con số</NoteLine>
      </NoteCard>
      <ChipGrid
        cols={2}
        height={110}
        chips={[
          { title: "P/E cao có thể là", text: "Kỳ vọng lợi nhuận tăng nhanh, hoặc rủi ro thấp", icon: TrendingUp, at: cue("P/E cao có thể nghĩa là", 6.0) },
          { title: "P/E thấp có thể là", text: "Lo lợi nhuận giảm, hoặc rủi ro cao", icon: TriangleAlert, at: cue("P/E thấp có thể nghĩa là", 12.0), tone: "loss" },
        ]}
      />
      <NoteCard label="Việc của người phân tích" icon={Target} at={cue("Việc của người phân tích", 20.0)}>
        <NoteLine at={cue("Việc của người phân tích", 20.0)}>Chỉ ra kỳ vọng, kiểm tra bằng số liệu; không đoán thị trường sai</NoteLine>
      </NoteCard>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const PEER = { title: "Ba nhà bán lẻ (giả định)", subtitle: "Cùng ngày dữ liệu", column: "Tăng DT · biên · ROE · P/E" };
const peerRows = (cue: Cue, med: { v: string; at: number }) => [
  { label: "Minh Phát", value: "16,7% · 2,8% · 7,3% · 24,3", valueAt: cue("Minh Phát: doanh thu tăng 16,7%", 4.0) },
  { label: "An Tâm", value: "8% · 3,4% · 9% · 18", valueAt: cue("An Tâm: tăng 8%", 10.0) },
  { label: "Hưng Thịnh", value: "21% · 3,8% · 12% · 30", valueAt: cue("Hưng Thịnh: tăng 21%", 15.0) },
  { label: "P/E trung vị", value: med.v, total: true, valueAt: med.at },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tìm P/E trung vị", 20.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Ba nhà bán lẻ giả định" />
      <TwoCol
        left={<ReportCard {...PEER} rowHeight={66} rows={peerRows(cue, { v: "?", at: ask })} at={[3]} highlights={[{ row: 3, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 26.0)} countFrom={speechFrames + 12} seconds={5} prompt="P/E trung vị? Vì sao Hưng Thịnh cao nhất?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("Xếp P/E theo thứ tự", 1.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="P/E · xếp theo thứ tự"
              at={a}
              max={32}
              labelWidth={170}
              barHeight={36}
              bars={[
                { label: "An Tâm", value: 18, text: "18", at: a + 6, tone: "ink" },
                { label: "Minh Phát", value: 24.3, text: "24,3 · trung vị", at: cue("Trung vị là 24,3 lần", 5.0) },
                { label: "Hưng Thịnh", value: 30, text: "30", at: a + 18, tone: "ink" },
              ]}
            />
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 36.0)}>
              <NoteLine at={cue("Chỗ hay nhầm", 36.0)}>Kết luận An Tâm rẻ nhất vì P/E thấp nhất</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Đi cùng" icon={CircleCheck} at={cue("Hưng Thịnh có P/E cao nhất", 8.0)}>
              <NoteLine at={cue("Hưng Thịnh có P/E cao nhất", 8.0)}>Hưng Thịnh: tăng trưởng, biên, ROE cao nhất</NoteLine>
              <NoteLine at={cue("An Tâm có P/E thấp nhất", 13.0)}>An Tâm: tăng trưởng thấp nhất</NoteLine>
              <NoteLine at={cue("Còn Minh Phát có P/E bằng trung vị", 17.0)}>Minh Phát: ROE thấp nhất; bỏ lãi thanh lý, P/E ≈ 29</NoteLine>
            </NoteCard>
            <NoteCard label="Cần kiểm tra thêm" icon={FileSearch} tone="ink" at={cue("Bảng này chưa đủ để kết luận", 27.0)}>
              <NoteLine at={cue("Cần kiểm tra thêm nợ", 29.0)}>Nợ, chất lượng lợi nhuận, mở cửa hàng, giữ biên</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Hai doanh nghiệp cùng ngành có P/E lần lượt 15 và 25 lần. Cách phân tích nào phù hợp nhất?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Kết luận doanh nghiệp P/E 15 rẻ hơn", at: cue("A, kết luận doanh nghiệp P/E 15", 6.0), why: "Coi P/E thấp là bằng chứng giá rẻ" },
  { key: "B", text: "So cùng kỳ, cách tính; tìm khác biệt tăng trưởng, ROE, rủi ro, chất lượng lợi nhuận", at: cue("B, so cùng kỳ và cách tính", 9.0), why: "Dữ liệu đồng nhất, có bối cảnh kinh doanh" },
  { key: "C", text: "So thêm ngân hàng với bán lẻ cho mẫu rộng hơn", at: cue("C, so thêm ngân hàng với bán lẻ", 15.0), why: "Trộn hai mô hình khác hẳn" },
  { key: "D", text: "Chọn P/E thấp nhất làm giá mục tiêu", at: cue("D, chọn mức P/E thấp nhất", 19.0), why: "Bội số so sánh không phải giá mục tiêu" },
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
        whyAt={{ B: cue("Chỉ giải thích được chênh lệch", 1.5), A: cue("A coi P/E thấp", 5.0), C: cue("C trộn hai mô hình", 7.5), D: cue("Còn D biến một bội số", 10.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Thế Giới Di Động: P/E khoảng 18,5 lần", 8.0);
  const p = cue("PNJ: P/E khoảng 12,7 lần", 15.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bảng bội số MWG và PNJ" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="31/12/2025 · năm 2025 hợp nhất"
              subtitle="Lần"
              column="MWG · PNJ"
              rowHeight={64}
              at={[cue("Giá đóng cửa ngày 31 tháng 12", 3.0)]}
              rows={[
                { label: "P/E", value: "≈ 18,5 · ≈ 12,7", valueAt: a },
                { label: "P/B", value: "≈ 4 · ≈ 2,5", valueAt: cue("P/B khoảng 4 lần", 10.0) },
                { label: "EV / EBITDA (cách 2)", value: "≈ 13,5 · ≈ 9,6", valueAt: cue("EV trên EBITDA khoảng 13,5 lần", 12.0) },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <NoteCard label="Ba bội số cùng một hướng" icon={Scale} tone="ink" at={cue("Ba bội số cùng một hướng", 22.0)}>
            <NoteLine at={p}>PNJ thấp hơn ở cả ba</NoteLine>
            <NoteLine at={cue("thị trường trả cho mỗi đồng lãi", 25.0)}>Mỗi đồng lãi, sổ sách, EBITDA của MWG được trả cao hơn</NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Doanh thu thuần: Thế Giới Di Động tăng khoảng 16%", 3.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bảng chỉ số kinh doanh" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="Năm 2025 · hợp nhất đã kiểm toán"
              subtitle="So với 2024"
              column="MWG · PNJ"
              rowHeight={52}
              at={[a]}
              rows={[
                { label: "Tăng doanh thu thuần", value: "≈ +16% · ≈ −7,5%", valueAt: a },
                { label: "Tăng lợi nhuận sau thuế", value: "≈ +89% · ≈ +34%", valueAt: cue("Lợi nhuận sau thuế: Thế Giới Di Động tăng khoảng 89%", 9.0) },
                { label: "ROE", value: "≈ 23% · ≈ 23%", valueAt: cue("ROE: cả hai khoảng 23%", 15.0) },
                { label: "Biên ròng", value: "4,5% · 8,1%", valueAt: cue("Biên ròng: 4,5%", 18.0) },
                { label: "Đòn bẩy", value: "2,5 · 1,5 lần", valueAt: cue("Đòn bẩy: 2,5 lần", 21.0) },
              ]}
              highlights={[{ row: 0, from: cue("Tăng trưởng là khác biệt lớn nhất", 25.0), to: 99999 }]}
            />
            <Src />
          </Stack>
        }
        right={
          <NoteCard label="Khác biệt lớn nhất" icon={TrendingUp} tone="ink" at={cue("Tăng trưởng là khác biệt lớn nhất", 25.0)}>
            <NoteLine at={cue("Tăng trưởng là khác biệt lớn nhất", 25.0)}>Tăng trưởng</NoteLine>
            <NoteLine at={cue("và đi cùng hướng với bội số", 28.0)} bullet="→">
              Cùng hướng với bội số
            </NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Số liệu thật" title="Đọc kỳ vọng, và giới hạn" />
    <Full gap={22}>
      <NoteCard label="Một cách đọc, cuối năm 2025" icon={Eye} tone="ink" at={cue("Một cách đọc", 0.5)}>
        <NoteLine at={cue("thị trường có thể đang kỳ vọng Thế Giới Di Động", 3.0)}>Có thể kỳ vọng MWG tiếp tục tăng trưởng</NoteLine>
        <NoteLine at={cue("và thận trọng hơn với PNJ", 8.0)}>Thận trọng hơn với PNJ khi doanh thu đã giảm</NoteLine>
      </NoteCard>
      <ChipRow cue={cue} />
    </Full>
  </>
);

const ChipRow: React.FC<{ cue: Cue }> = ({ cue }) => (
  <ChipGrid
    cols={3}
    height={130}
    chips={[
      { title: "Hai mô hình khác nhau", text: "Điện máy, bách hóa và trang sức, vàng", icon: Store, at: cue("Nhưng đây là hai mô hình khác nhau", 13.0), tone: "loss" },
      { title: "≈ 1/3 lợi nhuận trước thuế", text: "Của MWG đến từ lãi tiền gửi", icon: TriangleAlert, at: cue("khoảng một phần ba trước thuế", 16.0), tone: "loss" },
      { title: "Nhóm tốt hơn", text: "Các chuỗi cùng mô hình", icon: Users, at: cue("Nhóm so sánh tốt hơn", 21.0) },
    ]}
  />
);

const S16: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Số liệu thật" title="Sau ngày tham chiếu" />
    <Full gap={22}>
      <NoteCard label="PNJ năm 2026 (bài 2.4)" icon={Gem} tone="loss" at={cue("sang năm 2026 lợi nhuận PNJ giảm mạnh", 3.0)}>
        <NoteLine at={cue("sang năm 2026 lợi nhuận PNJ giảm mạnh", 3.0)}>Lợi nhuận giảm mạnh, quý 3 chuyển sang lỗ, giá giảm sâu</NoteLine>
        <NoteLine at={cue("P/E thấp ngày cuối năm 2025 đã không báo trước", 9.0)}>P/E thấp cuối năm 2025 không báo trước điều đó</NoteLine>
      </NoteCard>
      <ChipGrid
        cols={2}
        height={110}
        chips={[
          { title: "Từ lợi nhuận quá khứ", text: "Bội số không phải tấm đệm an toàn", icon: Eye, at: cue("Bội số được tính từ lợi nhuận quá khứ", 14.0) },
          { title: "Ghi ngày, ghi giả định", text: "Mọi bảng ghi ngày; mọi kết luận ghi giả định còn yếu", icon: ClipboardList, at: cue("Đó là lý do mọi bảng so sánh phải ghi ngày", 19.0) },
        ]}
      />
    </Full>
  </>
);

// ---------- Phần 6. Tóm tắt ----------

const S17: SceneRenderer = ({ cue }) => {
  const a = cue("Bài 5.1", 3.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Tổng kết chương 5" />
      <Full>
        <ReportCard
          title="MWG và PNJ · năm 2025"
          subtitle="Cả chương"
          column="MWG · PNJ"
          rowHeight={66}
          at={[a]}
          rows={[
            { label: "5.1 · ROE (nhờ đâu)", value: "≈ 23% vòng quay, đòn bẩy · ≈ 23% biên", valueAt: a },
            { label: "5.2 · P/B", value: "≈ 4 · ≈ 2,5", valueAt: cue("Bài 5.2", 10.0) },
            { label: "5.3 · P/E (EPS chính thức)", value: "≈ 18,5 · ≈ 12,7", valueAt: cue("Bài 5.3", 14.0) },
            { label: "5.4 · EV / EBITDA (nhất quán)", value: "≈ 13,5 · ≈ 9,6", valueAt: cue("Bài 5.4", 21.0) },
            { label: "5.5 · chênh lệch", value: "Đi cùng tăng trưởng; còn câu hỏi mở", total: true, valueAt: cue("Bài 5.5", 27.0) },
          ]}
        />
      </Full>
    </>
  );
};

const S18: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "Cùng mô hình, cùng cách tính", text: "Cùng ngày giá, cùng kỳ", icon: Users, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Cạnh chỉ số kinh doanh", text: "Tăng trưởng, biên, ROE, đòn bẩy, rủi ro; tìm lý do trong báo cáo", icon: Layers, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "Kỳ vọng, giá tương đối", text: "Thấp nhất không có nghĩa là rẻ nhất", icon: Eye, at: cue("Thứ ba", 17.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const rows = ["Giá, ngày tham chiếu", "EPS 12 tháng, P/E", "BVPS, P/B", "ROE, tăng trưởng doanh thu", "Nợ vay", "Lợi nhuận bất thường"];
  const next = cue("Chương 6, chương cuối", 34.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Bài tổng kết và chương sau" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="Bài tổng kết chương"
              subtitle="Ba mã cùng ngành"
              column="Ghi"
              rowHeight={42}
              at={rows.map((_, i) => cue("Bài tổng kết chương", 1.0) + i * 7)}
              rows={rows.map((label) => ({ label, value: "…" }))}
            />
            <NoteCard label="Viết 5–7 câu" icon={ClipboardList} tone="ink" at={cue("Rồi viết năm đến bảy câu", 14.0)}>
              <NoteLine at={cue("Kết luận về doanh nghiệp và kỳ vọng trong giá", 22.0)}>Kết luận về doanh nghiệp, không lệnh mua bán</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 28.0)}>
              <AppPath steps={[{ label: "Bài 5.5 · tab Thực hành", at: cue("tab Thực hành", 30.0) }]} />
            </NoteCard>
            <NoteCard label="Chương 6 · chương cuối" icon={Target} at={next}>
              <NoteLine at={cue("ngân hàng, bất động sản, bán lẻ, sản xuất", 38.0)}>Mỗi ngành nên xem chỉ số nào?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai55 = bpLesson({
  badge: "Phân tích cơ bản · Bài 5.5",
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
    scene19: 5,
  },
  host: {
    scene1: [["Ngày", "than_thien"], ["Vậy PNJ", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Quy", "nghiem_tuc"]],
    scene4: [["Bước", "nghiem_tuc"], ["Ba bài", "lo_lang"]],
    scene5: [["Bước", "nghiem_tuc"], ["Nếu bội số", "hoai_nghi"]],
    scene6: [["Bước", "nghiem_tuc"]],
    scene7: [["Với", "nghiem_tuc"], ["Nếu cả nhóm", "hoai_nghi"]],
    scene8: [["Một", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Giờ", "nghiem_tuc"]],
    scene15: [["Một", "nghiem_tuc"], ["Nhưng đây", "hoai_nghi"]],
    scene16: [["Và", "lo_lang"]],
    scene17: [["Trước", "than_thien"]],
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
