import React from "react";
import {
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Eye,
  FileSearch,
  Gem,
  Landmark,
  Layers,
  Lightbulb,
  Percent,
  PiggyBank,
  Receipt,
  RefreshCw,
  Scale,
  Sigma,
  Smartphone,
  Telescope,
  TriangleAlert,
  Users,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C5, PRICE_SRC_C5, Src } from "./Chuong5Bai51";

/**
 * Khóa Phân tích cơ bản, bài 5.3 P/E, EPS và lợi nhuận bình thường hóa, bản giảng đầy đủ "Bàn phân tích".
 * Lời đọc `scripts/co-ban/5-3/`, giọng `public/co-ban/5-3/`. Composition `CoBan-5-3`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("Chia cho lãi trên mỗi cổ phiếu năm 2025", 5.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Một giá, hai P/E" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="MWG · giá 88.400 đ ngày 31/12/2025"
              at={a}
              max={40}
              labelWidth={300}
              barHeight={44}
              bars={[
                { label: "÷ EPS 2025 (4.774 đ)", value: 18.5, text: "≈ 18,5 lần", at: cue("ta được P/E khoảng 18,5 lần", 8.0) },
                { label: "÷ EPS 2024 (2.546 đ)", value: 34.7, text: "≈ 34,7 lần", at: cue("cho ra P/E gần 35 lần", 14.0), tone: "ink" },
              ]}
            />
            <Src text={PRICE_SRC_C5} />
          </Stack>
        }
        right={
          <NoteCard label="Trước khi đọc P/E" icon={FileSearch} tone="ink" at={cue("Cùng một giá, cùng một doanh nghiệp", 16.0)}>
            <NoteLine at={cue("phải biết nó được tính từ lợi nhuận nào", 21.0)} bullet="?">
              Tính từ lợi nhuận nào?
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
          { title: "Đọc đúng EPS", text: "Lãi cơ bản trên cổ phiếu", icon: Receipt, at: cue("Một, đọc đúng EPS", 3.0), tag: "1" },
          { title: "P/E và loại P/E", text: "Quá khứ hay dự phóng", icon: CalendarRange, at: cue("Hai, tính P/E", 6.0), tag: "2" },
          { title: "Bình thường hóa", text: "Khi lợi nhuận làm P/E sai lệch", icon: Scale, at: cue("Ba, nhận ra khi lợi nhuận", 10.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài thứ ba của chương 5", 14.0)} current={2} lessons={LESSONS_C5} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const f = cue("EPS, lãi cơ bản trên cổ phiếu, bằng lợi nhuận", 0.5);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="EPS là gì" />
      <Full gap={22}>
        <NoteCard label="Lãi cơ bản trên cổ phiếu" icon={Sigma} tone="ink" at={f}>
          <FormulaLine size={26} terms={[{ text: "EPS", kind: "result" }, { text: "=", kind: "op" }, { text: "Lãi thuộc cổ đông phổ thông công ty mẹ" }, { text: "÷", kind: "op" }, { text: "Cổ phiếu bình quân gia quyền" }]} at={[f + 4, f + 10, f + 16, cue("chia số cổ phiếu phổ thông bình quân", 6.0), cue("chia số cổ phiếu phổ thông bình quân", 6.0) + 6]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ở Việt Nam" icon={Users} at={cue("Ở Việt Nam, nhiều doanh nghiệp", 11.0)}>
              <NoteLine at={cue("Ở Việt Nam, nhiều doanh nghiệp", 11.0)}>Có thể trừ trích quỹ khen thưởng, phúc lợi trước khi chia</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Dùng con số chính thức" icon={Receipt} tone="ink" at={cue("EPS chính thức nằm ngay trên báo cáo", 17.0)}>
              <NoteLine at={cue("EPS chính thức nằm ngay trên báo cáo", 17.0)}>Trên báo cáo kết quả kinh doanh</NoteLine>
              <NoteLine at={cue("và đọc thuyết minh, thay vì tự chia", 24.0)} bullet="→">
                Đọc thuyết minh, đừng tự chia
              </NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, đầu năm có 100 triệu cổ phiếu", 7.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Bình quân gia quyền" />
      <Full gap={22}>
        <NoteCard label="Vì sao" icon={CalendarRange} tone="ink" at={cue("Vì lợi nhuận được tạo ra suốt năm", 2.0)}>
          <NoteLine at={cue("Vì lợi nhuận được tạo ra suốt năm", 2.0)}>Lợi nhuận suốt năm, số cổ phiếu đổi giữa năm</NoteLine>
        </NoteCard>
        <NoteCard label="Ví dụ · triệu cổ phiếu" icon={Sigma} at={ex}>
          <NoteLine at={ex}>Đầu năm 100; ngày 1/7 phát hành thêm 20</NoteLine>
          <FormulaLine size={25} terms={[{ text: "100 + 20 × ½" }, { text: "=", kind: "op" }, { text: "110 triệu", kind: "result" }]} at={[cue("Số cổ phiếu mới chỉ có mặt nửa năm", 12.0), cue("bằng 110 triệu", 18.0) - 6, cue("bằng 110 triệu", 18.0)]} />
        </NoteCard>
        <NoteCard label="Đừng mặc định" icon={TriangleAlert} tone="loss" at={cue("Phát hành thêm, mua lại", 20.0)}>
          <NoteLine at={cue("Phát hành thêm, mua lại", 20.0)}>Phát hành, mua lại, thưởng, chia tách đều làm số này thay đổi</NoteLine>
          <NoteLine at={cue("Đừng mặc định lấy lợi nhuận chia số cổ phiếu cuối kỳ", 26.0)} bullet="→">
            Không lấy lợi nhuận ÷ cổ phiếu cuối kỳ
          </NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const f = cue("P/E bằng giá cổ phiếu chia EPS", 0.5);
  const ex = cue("Ví dụ, giá 30.000 đồng, EPS 2.000 đồng", 3.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Công thức P/E" />
      <Full gap={22}>
        <NoteCard label="P/E" icon={Sigma} tone="ink" at={f}>
          <FormulaLine size={28} terms={[{ text: "P/E", kind: "result" }, { text: "=", kind: "op" }, { text: "Giá cổ phiếu" }, { text: "÷", kind: "op" }, { text: "EPS" }]} at={[f + 4, f + 8, f + 12, f + 16, f + 20]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · đồng" icon={Percent} at={ex}>
              <FormulaLine size={24} terms={[{ text: "30.000 ÷ 2.000" }, { text: "=", kind: "op" }, { text: "15 lần", kind: "result" }]} at={[ex + 6, cue("thì P/E bằng 15 lần", 6.0), cue("thì P/E bằng 15 lần", 6.0) + 6]} />
              <NoteLine at={cue("thị trường đang trả 15 đồng", 8.0)}>Trả 15 đồng cho 1 đồng lãi của kỳ đã chọn</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="P/E không phải" icon={CircleX} tone="loss" at={cue("P/E là bội số tương đối", 14.0)}>
              <NoteLine at={cue("Nó không phải số năm chắc chắn", 16.0)}>Số năm chắc chắn thu hồi vốn</NoteLine>
              <NoteLine at={cue("không tự cho biết giá hợp lý", 19.0)}>Giá hợp lý</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="P/E quá khứ và dự phóng" />
    <Full gap={22}>
      <ColumnCards
        height={290}
        cards={[
          { title: "Quá khứ · trailing", text: "EPS 12 tháng gần nhất (TTM): cộng bốn quý gần nhất", icon: Eye, at: cue("P/E quá khứ, tiếng Anh là trailing", 2.0) },
          { title: "Dự phóng · forward", text: "EPS dự báo kỳ tới: ghi nguồn, kỳ, giả định", icon: Telescope, at: cue("P/E dự phóng, tiếng Anh là forward", 11.0) },
        ]}
      />
      <NoteCard label="Khi so hai doanh nghiệp" icon={Scale} tone="ink" at={cue("Khi so hai doanh nghiệp", 24.0)}>
        <NoteLine at={cue("Khi so hai doanh nghiệp", 24.0)}>Hai P/E phải cùng loại</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Khi P/E méo" />
    <Full>
      <ChipGrid
        cols={2}
        height={150}
        chips={[
          { title: "EPS gần 0", text: "Lợi nhuận đổi nhỏ, P/E nhảy rất lớn", icon: TriangleAlert, at: cue("Nếu EPS gần 0", 4.0), tone: "loss" },
          { title: "EPS âm", text: "P/E thông thường không có ý nghĩa", icon: CircleX, at: cue("Nếu EPS âm", 9.0), tone: "loss" },
          { title: "Doanh nghiệp chu kỳ", text: "P/E thấp ngay ở đỉnh lợi nhuận, cao ở đáy", icon: RefreshCw, at: cue("Với doanh nghiệp chu kỳ", 13.0) },
          { title: "Khoản bất thường", text: "P/E phản ánh cả khoản không lặp lại", icon: Lightbulb, at: cue("Còn khi lợi nhuận có khoản bất thường", 19.0) },
        ]}
      />
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Lợi nhuận bình thường hóa" />
    <Full gap={22}>
      <NoteCard label="Như bài 2.5" icon={Sigma} tone="ink" at={cue("Lúc đó ta dùng lợi nhuận bình thường hóa", 0.5)}>
        <FormulaLine size={24} terms={[{ text: "Lợi nhuận báo cáo" }, { text: "−", kind: "op" }, { text: "Tác động sau thuế của khoản bất thường" }, { text: "→", kind: "op" }, { text: "EPS, P/E mới", kind: "result" }]} at={[cue("lấy lợi nhuận báo cáo", 3.0), cue("bỏ tác động sau thuế", 5.0) - 4, cue("bỏ tác động sau thuế", 5.0), cue("rồi tính lại EPS và P/E", 8.0) - 4, cue("rồi tính lại EPS và P/E", 8.0)]} />
      </NoteCard>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Doanh nghiệp chu kỳ" icon={RefreshCw} at={cue("Với doanh nghiệp chu kỳ, có thể dùng", 11.0)}>
            <NoteLine at={cue("Với doanh nghiệp chu kỳ, có thể dùng", 11.0)}>Lợi nhuận bình quân qua một chu kỳ</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Không phải chỉ tiêu kế toán" icon={ClipboardList} tone="loss" at={cue("Đây là phép phân tích của nhà đầu tư", 16.0)}>
            <NoteLine at={cue("luôn công khai phép tính và giả định", 23.0)}>Công khai phép tính và giả định</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Năm 2025", column: "Số" };
const mpRows = (cue: Cue, ans: { e: string; p: string; e2: string; p2: string; at: number; at2: number }) => [
  { label: "Giá tham chiếu", value: "30.000 đ", valueAt: cue("Giá tham chiếu là 30.000 đồng", 3.0) },
  { label: "Lãi thuộc công ty mẹ", value: "247 tỷ", valueAt: cue("Lợi nhuận thuộc cổ đông công ty mẹ năm 2025 là 247", 5.0) },
  { label: "Cổ phiếu bình quân gia quyền", value: "200 triệu", valueAt: cue("Số cổ phiếu bình quân gia quyền là 200 triệu", 8.0) },
  { label: "Lãi thanh lý sau thuế", value: "40 tỷ", dim: true, valueAt: cue("Năm đó có 40 tỷ lãi thanh lý", 11.0) },
  { label: "EPS · P/E báo cáo", value: `${ans.e} · ${ans.p}`, total: true, valueAt: ans.at },
  { label: "EPS · P/E bình thường hóa", value: `${ans.e2} · ${ans.p2}`, total: true, valueAt: ans.at2 },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính EPS và P/E theo báo cáo", 16.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="P/E của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={54} rows={mpRows(cue, { e: "?", p: "?", e2: "?", p2: "?", at: ask, at2: ask + 20 })} at={[4, 8, 12]} highlights={[{ row: 4, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 20.0)} countFrom={speechFrames + 12} seconds={5} prompt="EPS, P/E báo cáo và bình thường hóa?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("EPS theo báo cáo bằng 247 tỷ chia 200 triệu", 1.0);
  const n = cue("Bỏ 40 tỷ lãi thanh lý", 9.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={50} rows={mpRows(() => -60, { e: "1.235 đ", p: "≈ 24,3", e2: "≈ 1.035 đ", p2: "≈ 29", at: a + 10, at2: n + 10 })} at={[-60]} />}
        right={
          <>
            <NoteCard label="Theo báo cáo" icon={CircleCheck} at={a}>
              <FormulaLine size={21} terms={[{ text: "30.000 ÷ 1.235" }, { text: "≈", kind: "op" }, { text: "24,3 lần", kind: "result" }]} at={[cue("P/E bằng 30.000 chia 1.235", 5.0), cue("khoảng 24,3 lần", 7.0) - 4, cue("khoảng 24,3 lần", 7.0)]} />
            </NoteCard>
            <NoteCard label="Bình thường hóa" icon={Scale} tone="ink" at={n}>
              <FormulaLine size={21} terms={[{ text: "(247 − 40) ÷ 200 triệu" }, { text: "≈", kind: "op" }, { text: "1.035 đ", kind: "result" }]} at={[n + 6, cue("EPS bình thường hóa khoảng 1.035", 13.0) - 4, cue("EPS bình thường hóa khoảng 1.035", 13.0)]} />
              <FormulaLine size={21} terms={[{ text: "30.000 ÷ 1.035" }, { text: "≈", kind: "op" }, { text: "29 lần", kind: "result" }]} at={[cue("và P/E khoảng 29 lần", 16.0) - 6, cue("và P/E khoảng 29 lần", 16.0) - 2, cue("và P/E khoảng 29 lần", 16.0)]} />
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 28.0)}>
              <NoteLine at={cue("Chỗ hay nhầm", 28.0)}>Dùng lãi hợp nhất 272 tỷ (gồm cổ đông không kiểm soát)</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Giá cổ phiếu là 36.000 đồng; EPS 12 tháng gần nhất là 1.800 đồng. P/E quá khứ là bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "5 lần", at: cue("A, 5 lần", 7.0), why: "Không khớp phép chia" },
  { key: "B", text: "20 lần", at: cue("B, 20 lần", 8.5), why: "36.000 ÷ 1.800 = 20" },
  { key: "C", text: "24 lần", at: cue("C, 24 lần", 10.0), why: "Không khớp phép chia" },
  { key: "D", text: "64.800 lần", at: cue("D, 64.800 lần", 11.5), why: "Đến từ phép nhân" },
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
        whyAt={{ B: cue("36.000 chia 1.800", 1.5), A: cue("A và C không khớp", 4.0), C: cue("A và C không khớp", 4.0), D: cue("Còn D đến từ phép nhân", 6.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("lãi cơ bản trên cổ phiếu của Thế Giới Di Động là 4.774 đồng", 3.0);
  const w = cue("Nếu tự chia lợi nhuận công ty mẹ 7.034 tỷ", 13.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: EPS và P/E" />
      <TwoCol
        left={
          <Stack gap={14}>
            <NoteCard label="MWG 2025 · EPS chính thức" icon={Smartphone} tone="ink" at={a}>
              <FormulaLine size={26} terms={[{ text: "88.400 ÷ 4.774" }, { text: "≈", kind: "op" }, { text: "18,5 lần", kind: "result" }]} at={[cue("Với giá 88.400 đồng", 8.0), cue("P/E khoảng 18,5 lần", 11.0) - 4, cue("P/E khoảng 18,5 lần", 11.0)]} />
            </NoteCard>
            <NoteCard label="Tự chia" icon={Sigma} at={w}>
              <FormulaLine size={23} terms={[{ text: "7.034 tỷ ÷ 1.468 triệu" }, { text: "≈", kind: "op" }, { text: "4.790 đ", kind: "result" }]} at={[w + 6, cue("ta ra khoảng 4.790 đồng", 17.0) - 4, cue("ta ra khoảng 4.790 đồng", 17.0)]} />
            </NoteCard>
            <Src text={PRICE_SRC_C5} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("P/E khoảng 18,5 lần", 11.0)} value="≈ 18,5 lần" label="P/E MWG" tone="teal" />
            <NoteCard label="Vì sao hơi khác" icon={Landmark} at={cue("Lý do", 21.0)}>
              <NoteLine at={cue("năm 2025 Thế Giới Di Động mua lại cổ phiếu", 22.0)}>2025 chi ≈ 816 tỷ mua lại cổ phiếu</NoteLine>
              <NoteLine at={cue("nên số cổ phiếu bình quân trong năm khác", 25.0)}>Bình quân trong năm ≠ số cuối năm</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Thuyết minh cho biết cách tính", 3.0);
  const w = cue("Nếu tự chia 2.828 tỷ", 22.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="PNJ: EPS và P/E" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="PNJ 2025 · thuyết minh 26(a)"
              subtitle="Lãi cơ bản trên cổ phiếu"
              column="Số"
              rowHeight={54}
              at={[a]}
              rows={[
                { label: "Lợi nhuận thuộc cổ đông", value: "2.828 tỷ", valueAt: cue("lợi nhuận 2.828 tỷ", 5.0) },
                { label: "− Trích quỹ khen thưởng, phúc lợi, HĐQT", value: "237 tỷ", valueAt: cue("trừ 237 tỷ", 7.0) },
                { label: "Lợi nhuận tính EPS", value: "≈ 2.592 tỷ", total: true, valueAt: cue("còn khoảng 2.592 tỷ", 11.0) },
                { label: "Cổ phiếu bình quân gia quyền", value: "≈ 338,7 triệu", valueAt: cue("Chia cho khoảng 338,7 triệu", 13.0) },
                { label: "EPS", value: "7.652 đ", total: true, valueAt: cue("ra 7.652 đồng", 15.0) },
              ]}
            />
            <Src text="Nguồn: báo cáo tài chính hợp nhất 2025 đã kiểm toán của PNJ, thuyết minh 26(a). Giá đóng cửa 31/12/2025: 97.000 đ." />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("P/E khoảng 12,7 lần", 18.0)} value="≈ 12,7 lần" label="P/E PNJ · 97.000 ÷ 7.652" tone="teal" />
            <NoteCard label="Tự chia" icon={CircleX} tone="loss" at={w}>
              <NoteLine at={cue("ta ra EPS khoảng 8.290 đồng", 25.0)}>EPS ≈ 8.290 đ → P/E ≈ 11,7: thấp hơn thực tế</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const r = cue("Và nhớ lại phần mở bài", 18.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Ngày tham chiếu và dữ liệu có sẵn" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="Ngày 31/12/2025" icon={CalendarRange} tone="ink" at={cue("Ngày 31 tháng 12 năm 2025, báo cáo năm 2025 chưa được công bố", 3.0)}>
              <NoteLine at={cue("Ngày 31 tháng 12 năm 2025, báo cáo năm 2025 chưa được công bố", 3.0)}>Báo cáo năm 2025 chưa công bố</NoteLine>
              <NoteLine at={cue("dùng EPS bốn quý đến quý 3 năm 2025", 8.0)}>P/E quá khứ hôm đó: EPS bốn quý đến quý 3/2025</NoteLine>
              <NoteLine at={cue("Trong bài này, ta ghép giá cuối năm", 12.0)}>Bài này ghép giá cuối năm với EPS cả năm để học</NoteLine>
            </NoteCard>
            <Src text={PRICE_SRC_C5} />
          </Stack>
        }
        right={
          <ReportCard
            width={610}
            title="MWG · cùng giá 88.400 đ"
            subtitle="EPS đồng"
            column="EPS · P/E"
            rowHeight={62}
            at={[r]}
            rows={[
              { label: "2024", value: "2.546 · ≈ 34,7", valueAt: cue("EPS năm 2024 của Thế Giới Di Động là 2.546", 21.0) },
              { label: "2025", value: "4.774 · ≈ 18,5", total: true, valueAt: cue("Lợi nhuận tăng gần gấp đôi", 25.0) },
            ]}
          />
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const p = cue("Với PNJ, lợi nhuận 2026 đã giảm mạnh", 18.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bình thường hóa với số thật" />
      <Full gap={20}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="MWG 2025" icon={PiggyBank} tone="ink" at={cue("Có cần bình thường hóa", 0.5)}>
              <NoteLine at={cue("khoảng một phần ba lợi nhuận trước thuế", 4.0)}>≈ 1/3 lợi nhuận trước thuế từ lãi tiền gửi, cho vay</NoteLine>
              <NoteLine at={cue("Đó không phải khoản bất thường", 8.0)}>Không bất thường, nhưng phụ thuộc lãi suất, lượng tiền gửi</NoteLine>
              <NoteLine at={cue("Bài sau sẽ có cách tách phần này ra", 14.0)} bullet="→">
                Bài 5.4 tách phần này ra
              </NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="PNJ sau ngày tham chiếu" icon={Gem} tone="loss" at={p}>
              <NoteLine at={p}>2026: lợi nhuận giảm mạnh; quý 3/2026 chuyển sang lỗ (bài 2.4)</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="P/E quá khứ" icon={Eye} at={cue("P/E quá khứ ngày cuối năm 2025", 24.0)}>
          <NoteLine at={cue("P/E quá khứ ngày cuối năm 2025", 24.0)}>Chỉ nhìn vào gương chiếu hậu</NoteLine>
        </NoteCard>
      </Full>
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
          { title: "EPS chính thức", text: "Lãi công ty mẹ, cổ phiếu bình quân gia quyền; đọc thuyết minh", icon: Receipt, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "P/E = giá ÷ EPS", text: "Ghi ngày giá; quá khứ hay dự phóng", icon: Sigma, at: cue("Thứ hai", 10.0), tag: "2" },
          { title: "Khi P/E méo", text: "EPS gần 0, âm, đỉnh chu kỳ, khoản bất thường; công khai giả định", icon: Layers, at: cue("Thứ ba", 17.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["Ngày giá, giá đóng cửa", "EPS bốn quý (công ty mẹ)", "P/E quá khứ", "Khoản bất thường đã rà", "EPS, P/E bình thường hóa", "Một giới hạn của phép điều chỉnh"];
  const next = cue("Bài sau là EV trên EBITDA", 26.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một mã · ngày giá ghi rõ"
            column="Ghi"
            rowHeight={48}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 21.0)}>
              <AppPath steps={[{ label: "Bài 5.3 · tab Thực hành", at: cue("tab Thực hành", 23.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 5.4 EV/EBITDA" icon={Landmark} at={next}>
              <NoteLine at={cue("gần 34.000 tỷ tiền gửi có kỳ hạn", 29.0)}>MWG: ≈ 33.874 tiền gửi, ≈ 29.931 vay ngắn hạn</NoteLine>
              <NoteLine at={cue("các khoản đó xử lý thế nào", 34.0)} bullet="?">
                Tính giá trị cả doanh nghiệp thế nào?
              </NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai53 = bpLesson({
  badge: "Phân tích cơ bản · Bài 5.3",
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
    scene1: [["Ngày", "than_thien"], ["Cùng một giá", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["EPS", "nghiem_tuc"]],
    scene4: [["Vì", "nghiem_tuc"], ["Đừng mặc định", "hoai_nghi"]],
    scene5: [["P/E", "nghiem_tuc"]],
    scene6: [["Có", "nghiem_tuc"]],
    scene7: [["P/E", "hoai_nghi"]],
    scene8: [["Lúc", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Còn", "nghiem_tuc"], ["Nếu tự chia", "hoai_nghi"]],
    scene15: [["Một", "nghiem_tuc"], ["Lợi nhuận tăng", "bat_ngo"]],
    scene16: [["Có", "hoai_nghi"], ["Với PNJ", "lo_lang"]],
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
