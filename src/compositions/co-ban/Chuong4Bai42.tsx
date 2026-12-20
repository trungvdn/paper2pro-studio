import React from "react";
import {
  Boxes,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Factory,
  FileSearch,
  HandCoins,
  Landmark,
  Lightbulb,
  Percent,
  PiggyBank,
  Receipt,
  RefreshCw,
  Scale,
  Sigma,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  Truck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, StepList, Timeline, Waterfall } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C4, MWG_CF_SRC } from "./Chuong4Bai41";

/**
 * Khóa Phân tích cơ bản, bài 4.2 Đối chiếu lợi nhuận với CFO, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/4-2.md`, lời đọc `scripts/co-ban/4-2/`, giọng `public/co-ban/4-2/`. Composition `CoBan-4-2`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const Src: React.FC = () => <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{MWG_CF_SRC}</div>;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Lãi và tiền không đi cùng nhau" />
    <TwoCol
      left={
        <ReportCard
          title="Lợi nhuận sau thuế và CFO"
          subtitle="Hợp nhất · tỷ đồng"
          column="Lãi · CFO"
          rowHeight={72}
          at={[2]}
          rows={[
            { label: "Minh Phát 2025 (giả định)", value: "272 · 500", valueAt: cue("Minh Phát lãi 272", 2.0) },
            { label: "MWG 2025", value: "7.073 · 6.096", valueAt: cue("năm 2025 lãi 7.073", 6.0) },
            { label: "MWG 2024", value: "3.733 · 8.517", valueAt: cue("MWG lãi 3.733", 10.0) },
          ]}
        />
      }
      right={
        <>
          <NoteCard label="Không bằng nhau" icon={Scale} tone="ink" at={cue("Lợi nhuận và tiền thu về", 15.0)}>
            <NoteLine at={cue("có khi lệch gấp đôi", 19.0)}>Có khi lệch gấp đôi</NoteLine>
          </NoteCard>
          <NoteCard label="Câu hỏi của bài" icon={FileSearch} at={cue("Vì sao lại lệch", 21.0)}>
            <NoteLine at={cue("Vì sao lại lệch", 21.0)} bullet="?">
              Vì sao lệch?
            </NoteLine>
            <NoteLine at={cue("khi nào chênh lệch đáng để ý", 23.0)} bullet="?">
              Khi nào đáng để ý?
            </NoteLine>
          </NoteCard>
        </>
      }
    />
  </>
);

const S2: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Bài này học gì" />
    <Full gap={32}>
      <ColumnCards
        height={305}
        cards={[
          { title: "CFO ÷ lợi nhuận sau thuế", text: "Tính khi phù hợp", icon: Percent, at: cue("Một, tính", 3.0), tag: "1" },
          { title: "Lần theo nguyên nhân", text: "Vốn lưu động, khoản không phải tiền", icon: FileSearch, at: cue("Hai, lần theo", 7.0), tag: "2" },
          { title: "Mở thuyết minh", text: "Biết khi nào cần đọc tiếp", icon: Receipt, at: cue("Ba, biết khi nào", 12.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("bài thứ hai của chương 4", 15.0)} current={1} lessons={LESSONS_C4} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, tháng 12", 9.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Cơ sở dồn tích" />
      <Full gap={0}>
        <Timeline
          width={1728}
          marks={[
            { label: "Tháng 12", note: "Giao 100 tỷ hàng: ghi doanh thu, lợi nhuận", at: ex },
            { label: "Tháng 2 năm sau", note: "Khách trả: tiền mới về", at: cue("khách trả vào tháng 2", 12.0), tone: "ink" },
          ]}
          gapLabel={{ text: "Lợi nhuận năm nay, tiền năm sau", at: cue("nhưng tiền thì sang năm sau", 17.0) }}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Chi phí cũng vậy" icon={Zap} tone="ink" at={cue("Chi phí cũng vậy", 21.0)}>
              <NoteLine at={cue("tiền điện tháng 12", 22.0)}>Tiền điện tháng 12: chi phí năm nay, trả tháng 1</NoteLine>
              <NoteLine at={cue("tiền mua máy móc", 27.0)}>Máy móc: chi một lần, khấu hao nhiều năm</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Vì vậy" icon={Scale} at={cue("Vì vậy CFO không cần bằng", 33.0)}>
              <NoteLine at={cue("Vì vậy CFO không cần bằng", 33.0)}>CFO không cần bằng lợi nhuận trong cùng kỳ</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const f = cue("bằng CFO chia lợi nhuận sau thuế", 4.0);
  const ex = cue("Ví dụ, CFO 120", 8.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tỷ lệ chuyển đổi tiền" />
      <Full gap={22}>
        <NoteCard label="Công thức (giản lược)" icon={Sigma} tone="ink" at={cue("Một phép so sánh khởi đầu", 0.5)}>
          <FormulaLine size={28} terms={[{ text: "Chuyển đổi tiền", kind: "result" }, { text: "=", kind: "op" }, { text: "CFO" }, { text: "÷", kind: "op" }, { text: "Lợi nhuận sau thuế" }]} at={[f - 10, f, f + 4, f + 10, f + 14]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Percent} at={ex}>
              <FormulaLine size={24} terms={[{ text: "120 ÷ 100" }, { text: "=", kind: "op" }, { text: "1,2 lần", kind: "result" }]} at={[ex + 4, cue("tỷ lệ là 1,2", 12.0), cue("tỷ lệ là 1,2", 12.0) + 6]} />
              <NoteLine at={cue("cứ 1 đồng lãi", 14.0)}>1 đồng lãi, thu về 1,2 đồng tiền kinh doanh</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1.2 }}>
            <NoteCard label="Hai điều kiện" icon={TriangleAlert} tone="loss" at={cue("Có hai điều kiện", 19.0)}>
              <NoteLine at={cue("chỉ tính khi lợi nhuận dương", 21.0)}>Lợi nhuận dương; không thì so số tuyệt đối</NoteLine>
              <NoteLine at={cue("cùng phạm vi, cùng kỳ", 30.0)}>Cùng phạm vi, cùng kỳ: hợp nhất với hợp nhất</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Cây cầu từ lợi nhuận đến CFO" />
    <TwoCol
      left={
        <StepList
          size={22}
          gap={5}
          items={[
            { title: "Lợi nhuận trước thuế", text: "Điểm bắt đầu", icon: TrendingUp, at: cue("Bắt đầu từ lợi nhuận trước thuế", 5.0) },
            { title: "+ Khấu hao, dự phòng", text: "Chi phí không chi bằng tiền trong kỳ", icon: Factory, at: cue("Cộng lại khấu hao", 8.0) },
            { title: "− Lãi từ hoạt động đầu tư", text: "Tiền đó xếp vào dòng đầu tư", icon: PiggyBank, at: cue("Trừ đi lãi từ hoạt động đầu tư", 13.0), tone: "loss" },
            { title: "+ Chi phí lãi vay", text: "Tiền lãi thực trả ghi ở dòng riêng", icon: Landmark, at: cue("Cộng lại chi phí lãi vay", 18.0) },
            { title: "± Thay đổi vốn lưu động", text: "Phải thu, tồn kho, phải trả", icon: RefreshCw, at: cue("Sau đó là thay đổi vốn lưu động", 23.0) },
            { title: "− Lãi vay đã trả, thuế đã nộp → CFO", text: "Ra dòng tiền kinh doanh", icon: Wallet, at: cue("Cuối cùng trừ tiền lãi vay đã trả", 26.0), tone: "ink" },
          ]}
        />
      }
      right={
        <NoteCard label="Phương pháp gián tiếp" icon={Lightbulb} tone="ink" at={cue("Với phương pháp gián tiếp", 0.5)}>
          <NoteLine at={cue("chính là cây cầu", 3.0)}>Phần đầu báo cáo lưu chuyển tiền tệ là cây cầu</NoteLine>
        </NoteCard>
      }
    />
  </>
);

const S6: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, lợi nhuận 100", 20.0);
  const ex2 = cue("Còn nếu cùng lúc", 28.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vốn lưu động kéo tiền lên xuống" />
      <Full gap={22}>
        <ChipGrid
          cols={3}
          height={110}
          chips={[
            { title: "Phải thu tăng → CFO giảm", text: "Bán chịu nhiều hơn, tiền chưa về", icon: Users, at: cue("Phải thu tăng nghĩa là", 4.0), tone: "loss" },
            { title: "Tồn kho tăng → CFO giảm", text: "Đã trả tiền cho hàng chưa bán", icon: Boxes, at: cue("Tồn kho tăng nghĩa là", 9.0), tone: "loss" },
            { title: "Phải trả tăng → CFO tăng", text: "Chưa trả tiền hàng", icon: Truck, at: cue("phải trả nhà cung cấp tăng nghĩa là", 14.0) },
          ]}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Sigma} at={ex}>
              <FormulaLine size={23} terms={[{ text: "100 − 50 phải thu" }, { text: "≈", kind: "op" }, { text: "CFO 50", kind: "result" }]} at={[ex + 4, cue("thì CFO chỉ khoảng 50", 25.0), cue("thì CFO chỉ khoảng 50", 25.0) + 6]} />
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Phải trả cũng tăng 50" icon={Scale} tone="ink" at={ex2}>
              <FormulaLine size={23} terms={[{ text: "100 − 50 + 50" }, { text: "≈", kind: "op" }, { text: "CFO 100", kind: "result" }]} at={[ex2 + 6, cue("CFO lại về khoảng 100", 32.0), cue("CFO lại về khoảng 100", 32.0) + 6]} />
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bốn câu hỏi khi CFO thấp hơn lãi" />
    <Full>
      <ChipGrid
        cols={2}
        height={150}
        chips={[
          { title: "1 · Phải thu", text: "Khách trả chậm, quá hạn, tập trung vài khách lớn?", icon: Users, at: cue("Một, phải thu", 4.0) },
          { title: "2 · Tồn kho", text: "Theo mùa, do mở rộng, hay hàng bán chậm?", icon: Boxes, at: cue("Hai, tồn kho", 11.0) },
          { title: "3 · Phải trả, thuế, lương", text: "Thay đổi thế nào?", icon: Truck, at: cue("Ba, phải trả", 16.0) },
          { title: "4 · Khoản không phải tiền", text: "Doanh thu chưa thu, hoàn nhập dự phòng, lãi đánh giá lại", icon: Sparkles, at: cue("Bốn, lợi nhuận có khoản", 20.0) },
        ]}
      />
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Một năm chưa đủ" />
    <Full gap={22}>
      <NoteCard label="Xem nhiều năm" icon={CalendarRange} tone="ink" at={cue("Một năm chênh lệch", 0.5)}>
        <NoteLine at={cue("Hãy xem vài năm liền", 5.0)}>Vài năm liền, chu kỳ kinh doanh, chính sách thu tiền</NoteLine>
      </NoteCard>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="CFO cao bất thường cũng cần giải thích" icon={TriangleAlert} tone="loss" at={cue("Chiều ngược lại cũng vậy", 11.0)}>
            <NoteLine at={cue("thu hồi các khoản phải thu cũ", 16.0)}>Đang thu hồi phải thu cũ</NoteLine>
            <NoteLine at={cue("trì hoãn trả nhà cung cấp", 19.0)}>Đang trì hoãn trả nhà cung cấp</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Không lặp lại mãi" icon={RefreshCw} at={cue("Những việc đó giúp CFO", 22.0)}>
            <NoteLine at={cue("Những việc đó giúp CFO", 22.0)}>Giúp CFO năm nay đẹp, không lặp lại mãi</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Năm 2025 · hợp nhất · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { r: string; at: number }) => [
  { label: "Lợi nhuận sau thuế hợp nhất", value: "272", valueAt: cue("lợi nhuận sau thuế hợp nhất là 272", 5.0) },
  { label: "CFO hợp nhất", value: "500", valueAt: cue("CFO hợp nhất là 500", 7.0) },
  { label: "CFO ÷ lợi nhuận sau thuế", value: ans.r, total: true, valueAt: ans.at },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính tỷ lệ", 9.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="CFO và lợi nhuận của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={70} rows={mpRows(cue, { r: "?", at: ask })} at={[4, 8, 12]} highlights={[{ row: 2, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 12.0)} countFrom={speechFrames + 12} seconds={5} prompt="CFO ÷ lợi nhuận sau thuế?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("Tỷ lệ bằng 500 chia 272", 1.0);
  const ch3 = cue("Nhớ lại chương 3", 14.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Stack gap={14}>
            <ReportCard {...MP} rowHeight={52} rows={mpRows(() => -60, { r: "≈ 1,84 lần", at: a + 10 })} at={[-60]} />
            <HBars
              title="Chương 3: vốn lưu động Minh Phát tăng trong năm"
              at={ch3}
              max={700}
              labelWidth={200}
              barHeight={36}
              bars={[
                { label: "Tồn kho", value: 600, text: "+600 (1.400 → 2.000)", at: cue("tồn kho của Minh Phát tăng 600", 16.0), tone: "loss" },
                { label: "Phải thu", value: 300, text: "+300 (700 → 1.000)", at: cue("phải thu tăng 300", 19.0), tone: "loss" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={23} terms={[{ text: "500 ÷ 272" }, { text: "≈", kind: "op" }, { text: "1,84 lần", kind: "result" }]} at={[a, a + 8, cue("khoảng 1,84", 3.0)]} okAt={cue("cao hơn lợi nhuận kế toán", 7.0)} />
              <NoteLine at={cue("không tự động chứng minh", 10.0)}>Chưa chứng minh sẽ lặp lại</NoteLine>
            </NoteCard>
            <NoteCard label="Câu hỏi để đọc tiếp" icon={FileSearch} tone="ink" at={cue("Hai khoản này kéo tiền xuống", 22.0)}>
              <NoteLine at={cue("CFO vẫn đạt 500 nhờ khoản nào", 25.0)} bullet="?">
                Khoản nào bù lại: khấu hao, phải trả, khác?
              </NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 33.0)}>
              <NoteLine at={cue("Chỗ hay nhầm", 33.0)}>CFO hợp nhất ÷ lãi công ty mẹ, hoặc ÷ lãi trước thuế</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Lợi nhuận sau thuế 300 tỷ, CFO chỉ 60 tỷ, hai năm liền; phải thu tăng đáng kể. Bước tiếp theo hợp lý nhất?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Kết luận chắc chắn gian lận", at: cue("A, kết luận chắc chắn", 12.0), why: "Kết luận quá sớm" },
  { key: "B", text: "Bỏ qua vì lãi vẫn dương", at: cue("B, bỏ qua", 15.0), why: "Bỏ qua tín hiệu cần kiểm tra" },
  { key: "C", text: "Kiểm tra tuổi nợ, khách lớn, điều khoản, dòng tiền các kỳ", at: cue("C, kiểm tra tuổi nợ", 18.0), why: "Điều tra phải thu và cách thu tiền" },
  { key: "D", text: "Chỉ xem giá cổ phiếu", at: cue("D, chỉ xem giá", 24.0), why: "Không trả lời câu hỏi về dòng tiền" },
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
        whyAt={{ C: cue("Chênh lệch kéo dài", 1.5), A: cue("A kết luận", 8.0), B: cue("B bỏ qua", 9.5), D: cue("Còn D", 11.5) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Năm 2025, lợi nhuận sau thuế 7.073", 3.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: hai năm, hai tỷ lệ" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="MWG hợp nhất · CFO ÷ lợi nhuận sau thuế"
              at={a}
              max={2.6}
              labelWidth={330}
              barHeight={44}
              bars={[
                { label: "2024 · 8.517 ÷ 3.733", value: 2.28, text: "≈ 2,28 lần", at: cue("Năm 2024, lợi nhuận sau thuế 3.733", 10.0), tone: "ink" },
                { label: "2025 · 6.096 ÷ 7.073", value: 0.86, text: "≈ 0,86 lần", at: cue("tỷ lệ khoảng 0,86", 7.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cùng phạm vi" icon={Scale} tone="ink" at={cue("Lưu ý, lợi nhuận ở đây", 17.0)}>
              <NoteLine at={cue("gồm cả phần của cổ đông không kiểm soát", 20.0)}>Lãi hợp nhất 7.073, gồm ≈ 39 của cổ đông không kiểm soát</NoteLine>
              <NoteLine at={cue("riêng cổ đông công ty mẹ là 7.034", 25.0)}>Công ty mẹ 7.034: không dùng với CFO hợp nhất</NoteLine>
            </NoteCard>
            <NoteCard label="Chất lượng lợi nhuận giảm?" icon={TriangleAlert} tone="loss" at={cue("Có phải chất lượng lợi nhuận giảm", 35.0)}>
              <NoteLine at={cue("Hãy mở cây cầu ra", 38.0)}>Đừng vội: mở cây cầu ra</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Lợi nhuận trước thuế 8.633", 3.0);
  const inv = cue("Trừ lãi từ hoạt động đầu tư 2.909", 12.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Cây cầu của MWG, phần một" />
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
                { label: "LN trước thuế", value: 8633, kind: "total", at: a, text: "8.633" },
                { label: "Khấu hao", value: 1891, kind: "plus", at: cue("Cộng khấu hao 1.891", 6.0), text: "+1.891" },
                { label: "Dự phòng", value: 206, kind: "plus", at: cue("dự phòng 206", 8.0), text: "+206" },
                { label: "Tỷ giá", value: 48, kind: "plus", at: cue("Cộng lỗ tỷ giá 48", 10.0), text: "+48" },
                { label: "Lãi đầu tư", value: 2909, kind: "minus", at: inv, text: "−2.909" },
                { label: "CP lãi vay", value: 1471, kind: "plus", at: cue("Cộng chi phí lãi vay 1.471", 15.0), text: "+1.471" },
                { label: "Trước VLĐ", value: 9340, kind: "total", at: cue("Ra 9.340", 18.0), text: "9.340" },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Điểm đáng chú ý" icon={PiggyBank} tone="ink" at={cue("Điểm đáng chú ý", 22.0)}>
              <NoteLine at={cue("chủ yếu là lãi tiền gửi và cho vay", 25.0)}>−2.909: chủ yếu lãi tiền gửi và cho vay</NoteLine>
              <NoteLine at={cue("tiền lãi thu về được xếp vào dòng đầu tư", 29.0)}>Có trong lợi nhuận; tiền lãi thu về nằm ở CFI</NoteLine>
            </NoteCard>
            <NoteCard label="Hệ quả" icon={Lightbulb} at={cue("Doanh nghiệp càng gửi nhiều tiền", 33.0)}>
              <NoteLine at={cue("Doanh nghiệp càng gửi nhiều tiền", 33.0)}>Gửi càng nhiều, CFO càng trông thấp hơn lãi</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("Phần hai là vốn lưu động", 0.5);
  const y24 = cue("Năm 2024 thì khác", 25.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Cây cầu của MWG, phần hai" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · thay đổi vốn lưu động"
              subtitle="Hợp nhất · tỷ đồng · ảnh hưởng lên CFO"
              column="2024 · 2025"
              rowHeight={42}
              at={[a]}
              rows={[
                { label: "Tồn kho", value: "−637 · −5.208", valueAt: cue("tồn kho tăng 5.208", 3.0) },
                { label: "Phải trả", value: "+3.582 · +5.339", valueAt: cue("phải trả tăng 5.339", 6.0) },
                { label: "Phải thu", value: "+151 · −309", valueAt: cue("Phải thu tăng 309", 9.0) },
                { label: "Chi phí trả trước", value: "+128 · −123", valueAt: cue("chi phí trả trước tăng 123", 11.0) },
                { label: "Vốn lưu động", value: "+3.224 · −301", total: true, valueAt: cue("chỉ kéo CFO xuống khoảng 301", 14.0) },
                { label: "Lãi vay đã trả + thuế đã nộp", value: "−2.100 · −2.942", valueAt: cue("Trừ tiếp lãi vay đã trả", 17.0) },
                { label: "CFO", value: "8.517 · 6.096", total: true, valueAt: cue("ra CFO 6.096", 22.0) },
              ]}
              highlights={[{ row: 4, from: y24, to: y24 + 240 }]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="2025" icon={Boxes} at={cue("Nhưng phải trả tăng 5.339", 6.0)}>
              <NoteLine at={cue("bù lại gần hết", 8.0)}>Tồn kho tăng, phải trả bù lại gần hết</NoteLine>
            </NoteCard>
            <NoteCard label="2024 thì khác" icon={CalendarRange} tone="ink" at={y24}>
              <NoteLine at={cue("chủ yếu nhờ phải trả tăng 3.582", 28.0)}>Vốn lưu động +3.224, chủ yếu phải trả</NoteLine>
              <NoteLine at={cue("khấu hao năm đó cũng lớn hơn", 32.0)}>Khấu hao lớn hơn: 2.913</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const trap = cue("Bẫy ở đây", 22.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Đọc và bẫy" />
      <Full gap={22}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="2024: CFO cao hơn nhiều so với lãi" icon={HandCoins} tone="ink" at={cue("Năm 2024, CFO cao hơn", 2.0)}>
              <NoteLine at={cue("phần lớn nhờ phải trả tăng và khấu hao lớn", 5.0)}>Nhờ phải trả tăng và khấu hao lớn</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="2025: tồn kho tăng mạnh" icon={Boxes} at={cue("Năm 2025, tồn kho tăng mạnh", 9.0)}>
              <NoteLine at={cue("như ta thấy ở bài 3.2", 11.0)}>Như bài 3.2; phải trả nhà cung cấp bù lại</NoteLine>
              <NoteLine at={cue("Tỷ lệ 0,86 thấp hơn 1", 16.0)}>0,86 &lt; 1 phần lớn vì lãi tiền gửi xếp sang CFI</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Bẫy" icon={CircleX} tone="loss" at={trap}>
          <NoteLine at={trap}>So 0,86 với 2,28 rồi kết luận ngay chất lượng lợi nhuận giảm</NoteLine>
          <NoteLine at={cue("Hãy mở cây cầu ra, và xem thêm nhiều năm", 28.0)} bullet="→">
            Mở cây cầu ra, xem thêm nhiều năm
          </NoteLine>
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
          { title: "Dồn tích ≠ tiền", text: "CFO không cần bằng lợi nhuận trong cùng một kỳ", icon: CalendarRange, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "CFO ÷ lợi nhuận sau thuế", text: "Lợi nhuận dương, cùng phạm vi, cùng kỳ", icon: Percent, at: cue("Thứ hai", 8.0), tag: "2" },
          { title: "Mở cây cầu", text: "Khoản không phải tiền, cách xếp tiền lãi, vốn lưu động; xem nhiều năm", icon: FileSearch, at: cue("Thứ ba", 15.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["CFO, lợi nhuận sau thuế (3 năm)", "CFO ÷ lợi nhuận (nếu dương)", "Doanh thu, phải thu", "Tồn kho, phải trả", "Năm chênh lệch lớn nhất", "Thuyết minh giải thích"];
  const next = cue("Bài sau", 24.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một doanh nghiệp · ba năm có lợi nhuận dương"
            column="Ghi"
            rowHeight={48}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 19.0)}>
              <AppPath steps={[{ label: "Bài 4.2 · tab Thực hành", at: cue("tab Thực hành", 21.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 4.3" icon={Wallet} at={next}>
              <NoteLine at={cue("Minh Phát có CFO 500", 27.0)}>Minh Phát: CFO 500, mua tài sản 650</NoteLine>
              <NoteLine at={cue("MWG có CFO 6.096", 31.0)}>MWG: CFO 6.096, mua tài sản 888</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai42 = bpLesson({
  badge: "Phân tích cơ bản · Bài 4.2",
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
    scene1: [["Minh", "than_thien"], ["Vì sao lại lệch", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Lợi", "nghiem_tuc"]],
    scene4: [["Một", "nghiem_tuc"], ["Có hai điều kiện", "hoai_nghi"]],
    scene5: [["Với", "nghiem_tuc"]],
    scene6: [["Phần", "nghiem_tuc"]],
    scene7: [["Khi", "hoai_nghi"]],
    scene8: [["Một", "nghiem_tuc"], ["Chiều ngược lại", "hoai_nghi"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Nhớ lại chương 3", "nghiem_tuc"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Có phải chất lượng", "hoai_nghi"]],
    scene14: [["Phần", "nghiem_tuc"]],
    scene15: [["Phần", "nghiem_tuc"]],
    scene16: [["Vậy", "nghiem_tuc"], ["Bẫy ở đây", "lo_lang"]],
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
