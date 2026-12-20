import React from "react";
import {
  ArrowLeftRight,
  BadgePercent,
  Calculator,
  CircleCheck,
  CircleX,
  ClipboardList,
  Factory,
  FileSearch,
  HelpCircle,
  Layers,
  Lightbulb,
  NotebookPen,
  Package,
  Percent,
  Quote,
  Sigma,
  Store,
  Tag,
  TrendingDown,
  TriangleAlert,
  Warehouse,
} from "lucide-react";
import { AbsoluteFill } from "remotion";
import { BP, BpTitle, CONTENT, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard, ReportRow, Swap } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, SplitBar, StatCard, StepList, UnitGrid } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, REPORT_W, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 2.2 Giá vốn và biên lợi nhuận gộp, bản giảng đầy đủ phong cách "Bàn phân tích".
 * Dàn ý `episodes/co-ban/2-2.md`, lời đọc `scripts/co-ban/2-2/`, giọng `public/co-ban/2-2/`. Composition `CoBan-2-2`.
 * Số MWG, PNJ: báo cáo hợp nhất 2025 đã kiểm toán (nguồn ghi trong dàn ý).
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const LOSS_TINT = "rgba(194,65,12,0.14)";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Bán 100 đồng, giữ lại bao nhiêu?" />
    <AbsoluteFill>
      <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 20 }}>
        <StatCard at={cue("9.800", 2.0)} value="9.800" label="Doanh thu thuần 2025" caption="Minh Phát (giả định) · tỷ đồng" icon={Store} width={640} />
      </div>
      <div style={{ position: "absolute", left: CONTENT.left + 700, top: CONTENT.top + 20, width: CONTENT.width - 700 }}>
        <StepList
          size={34}
          items={[
            { title: "Nhập hàng trước", at: cue("phải nhập hàng", 6.0), icon: Package },
            { title: "Trả xong tiền hàng", at: cue("trả xong tiền hàng", 9.0), icon: Calculator },
            { title: "Cứ 100 đồng, còn lại bao nhiêu?", at: cue("cứ 100 đồng", 10.5), icon: HelpCircle },
            { title: "Biên lợi nhuận gộp", at: cue("Con số đó", 13.0), icon: Percent, tone: "ink" },
          ]}
        />
      </div>
    </AbsoluteFill>
  </>
);

const S2: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Bài này học gì" />
    <Full gap={32}>
      <ColumnCards
        height={305}
        cards={[
          { title: "Lợi nhuận gộp", text: "Tính từ doanh thu thuần và giá vốn", icon: Calculator, at: cue("Một tính", 3.0), tag: "1" },
          { title: "Biên gộp", text: "Tính tỷ lệ phần trăm trên doanh thu thuần", icon: Percent, at: cue("Hai tính", 5.0), tag: "2" },
          { title: "Đặt giả thuyết", text: "Khi biên thay đổi, thay vì vội kết luận", icon: HelpCircle, at: cue("Ba khi", 7.0), tag: "3" },
        ]}
      />
      <LessonStrip
        at={cue("Đây là bài thứ hai", 11.0)}
        current={1}
        lessons={[
          { code: "2.1", title: "Doanh thu" },
          { code: "2.2", title: "Giá vốn, biên gộp" },
          { code: "2.3", title: "Chi phí, các tầng lợi nhuận" },
          { code: "2.4", title: "Tăng trưởng" },
          { code: "2.5", title: "Chất lượng lợi nhuận" },
        ]}
      />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Giá vốn hàng bán là gì" />
    <TwoCol
      left={
        <UnitGrid
          at={cue("nhập 100 chiếc", 7.0)}
          title="Nhập 100 chiếc tivi · 10 triệu đồng mỗi chiếc"
          total={100}
          cols={20}
          groups={[
            { count: 60, label: "60 chiếc đã bán → giá vốn 600 triệu đồng", at: cue("chỉ bán được", 11.0) },
            { count: 40, label: "40 chiếc trong kho → hàng tồn kho (chương 3)", at: cue("40 chiếc còn lại", 20.0), tone: "ink" },
          ]}
        />
      }
      right={
        <>
          <NoteCard label="Giá vốn hàng bán" icon={NotebookPen} at={0}>
            <NoteLine at={4}>Giá trị hàng hóa, dịch vụ đã bán, ghi nhận trong kỳ</NoteLine>
            <NoteLine at={cue("Chữ quan trọng", 5.0)} bullet="!">
              Chữ quan trọng: <b>đã bán</b>
            </NoteLine>
          </NoteCard>
          <NoteCard label="Chỗ hay nhầm" icon={TriangleAlert} tone="loss" at={cue("Vì vậy giá vốn", 27.0)}>
            <NoteLine at={cue("Vì vậy giá vốn", 27.0)}>Giá vốn không phải tổng tiền nhập hàng trong kỳ</NoteLine>
            <NoteLine at={cue("chỉ khi bán ra", 32.0)}>Ghi nhận khi bán ra, cùng lúc với doanh thu</NoteLine>
          </NoteCard>
        </>
      }
    />
  </>
);

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Giá vốn của nhà bán lẻ và nhà sản xuất" />
    <Full gap={26}>
      <ColumnCards
        height={330}
        cards={[
          { title: "Nhà bán lẻ", text: "Chủ yếu là giá nhập hàng từ nhà cung cấp, ví dụ một chuỗi điện máy", icon: Store, at: cue("Với nhà bán lẻ", 4.0) },
          {
            title: "Nhà sản xuất",
            text: "Nguyên vật liệu · nhân công trực tiếp · chi phí sản xuất chung (khấu hao máy, điện nhà máy)",
            icon: Factory,
            at: cue("Với nhà sản xuất", 10.0),
            tone: "ink",
          },
        ]}
      />
      <NoteCard label="Trước khi so giá vốn hai doanh nghiệp" icon={Lightbulb} tone="ink" at={cue("Cùng một tên dòng", 21.0)}>
        <NoteLine at={cue("Cùng một tên dòng", 21.0)}>Cùng tên dòng trên báo cáo, thành phần bên trong khác nhau</NoteLine>
        <NoteLine at={cue("Nên trước khi", 25.0)}>Xem doanh nghiệp làm nghề gì</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue, frames }) => {
  const sell = cue("Lương nhân viên bán hàng", 3.5);
  const admin = cue("Chi phí văn phòng", 9.5);
  const fin = cue("Lãi vay là", 14.0);
  const note = cue("Có một điểm", 21.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Chi phí nào không nằm trong giá vốn" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Bản rút gọn"
            column="Kỳ này"
            at={[4, 8, 12, 16, 20, 24]}
            rows={[
              { label: "Doanh thu thuần" },
              { label: "Giá vốn hàng bán" },
              { label: "Lợi nhuận gộp", total: true },
              { label: "Chi phí tài chính (lãi vay)" },
              { label: "Chi phí bán hàng" },
              { label: "Chi phí quản lý doanh nghiệp" },
            ]}
            highlights={[
              { row: 1, from: 0, to: sell },
              { row: 4, from: sell, to: frames, color: LOSS_TINT },
              { row: 5, from: admin, to: frames, color: LOSS_TINT },
              { row: 3, from: fin, to: frames, color: LOSS_TINT },
              { row: 2, from: cue("sau lợi nhuận gộp", 17.0), to: note },
            ]}
          />
        }
        right={
          <>
            <StepList
              size={26}
              gap={12}
              items={[
                { title: "Lương bán hàng, quảng cáo, thuê cửa hàng", text: "→ Chi phí bán hàng", at: sell },
                { title: "Văn phòng, lương ban điều hành", text: "→ Chi phí quản lý doanh nghiệp", at: admin },
                { title: "Lãi vay", text: "→ Chi phí tài chính · bài 2.3", at: fin },
              ]}
            />
            <NoteCard label="Để ý khi so sánh" icon={FileSearch} tone="ink" at={note}>
              <NoteLine at={cue("xếp một số khoản", 24.0)}>Mỗi doanh nghiệp có thể xếp chi phí khác nhau, ví dụ vận chuyển</NoteLine>
              <NoteLine at={cue("Vì vậy khi so", 28.0)}>Đọc thuyết minh: giá vốn gồm những gì</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S6: SceneRenderer = ({ cue, frames }) => {
  const three = cue("ba dòng này", 5.0);
  const code = cue("Nếu đọc mẫu", 11.0);
  const mean = cue("Lợi nhuận gộp là phần", 15.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Lợi nhuận gộp" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Bản rút gọn · mẫu báo cáo hiện hành"
            column="Mã số"
            at={[4, 8, 12, 16, 20, 24]}
            rows={[
              { label: "Doanh thu thuần", value: "10", valueAt: code },
              { label: "Giá vốn hàng bán", value: "11", valueAt: code + 6 },
              { label: "Lợi nhuận gộp", value: "20", total: true, valueAt: code + 12 },
              { label: "Chi phí bán hàng", dim: true },
              { label: "Chi phí quản lý doanh nghiệp", dim: true },
              { label: "Lợi nhuận sau thuế", dim: true },
            ]}
            highlights={[
              { row: 0, from: three, to: frames },
              { row: 1, from: three + 10, to: frames },
              { row: 2, from: three + 20, to: frames },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Công thức" icon={Sigma} tone="ink" at={0}>
              <FormulaLine size={28} terms={[{ text: "Lợi nhuận gộp", kind: "result" }, { text: "=", kind: "op" }]} at={[cue("ta được lợi nhuận gộp", 3.0), cue("ta được lợi nhuận gộp", 3.0) + 4]} />
              <div style={{ height: 10 }} />
              <FormulaLine size={28} terms={[{ text: "Doanh thu thuần" }, { text: "−", kind: "op" }, { text: "Giá vốn" }]} at={[4, cue("trừ giá vốn", 1.5), cue("trừ giá vốn", 1.5) + 4]} />
            </NoteCard>
            <NoteCard label="Ý nghĩa" icon={Lightbulb} at={mean}>
              <NoteLine at={mean}>Tiền còn lại từ việc bán hàng</NoteLine>
              <NoteLine at={cue("trước khi trả", 18.0)}>Trước lương nhân viên, thuê cửa hàng, lãi vay</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const f = cue("Biên lợi nhuận gộp bằng", 0.3);
  const why = cue("Vì sao cần tỷ lệ", 13.0);
  const not = cue("Lưu ý biên gộp", 23.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Biên lợi nhuận gộp" />
      <Full gap={26}>
        <FormulaLine
          size={34}
          terms={[
            { text: "Biên gộp", kind: "result" },
            { text: "=", kind: "op" },
            { text: "Lợi nhuận gộp" },
            { text: "÷", kind: "op" },
            { text: "Doanh thu thuần" },
            { text: "× 100%", kind: "op" },
          ]}
          at={[f, f + 6, cue("bằng lợi nhuận gộp", 1.5), cue("chia cho", 2.8), cue("chia cho doanh thu thuần", 3.2) + 6, cue("nhân 100", 4.5)]}
        />
        <SplitBar
          at={cue("cứ 100 đồng doanh thu thuần", 7.0)}
          width={CONTENT.width}
          parts={[
            { pct: 80, label: "Giá vốn (ví dụ 80 đồng)", tone: "ink" },
            { pct: 20, label: "Còn lại sau giá vốn: biên gộp" },
          ]}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Vì sao cần tỷ lệ" icon={HelpCircle} at={why}>
              <NoteLine at={cue("Vì doanh nghiệp lớn lên", 16.0)}>Doanh nghiệp lớn lên mỗi năm</NoteLine>
              <NoteLine at={cue("Tỷ lệ giúp", 20.0)}>Tỷ lệ giúp so công bằng giữa các năm</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Chưa trừ" icon={TriangleAlert} tone="loss" at={not}>
              <NoteLine at={not}>Chi phí bán hàng, quản lý, lãi vay, thuế</NoteLine>
              <NoteLine at={cue("Nên biên gộp cao", 29.0)}>Biên gộp cao chưa chắc lãi cao</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const REPORT_MP = { title: "Báo cáo kết quả kinh doanh", subtitle: "Công ty Minh Phát (giả định) · đơn vị: tỷ đồng", column: "Năm 2025" };

const mpRows = (cue: Cue, gross: { value: string; at: number }, margin: { value: string; at: number }): ReportRow[] => [
  { label: "Doanh thu bán hàng và cung cấp dịch vụ", value: "10.000", dim: true },
  { label: "Doanh thu thuần", value: "9.800", valueAt: cue("9.800", 4.5) },
  { label: "Giá vốn hàng bán", value: "(7.840)", minus: true, valueAt: cue("7.840", 7.5) },
  { label: "Lợi nhuận gộp", value: gross.value, total: true, valueAt: gross.at },
  { label: "Biên lợi nhuận gộp", value: margin.value, total: true, valueAt: margin.at },
];

const S8: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính", 10.0);
  const stop = cue("dừng lại", 13.5);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tính lợi nhuận gộp và biên gộp của Minh Phát" />
      <TwoCol
        left={
          <ReportCard
            {...REPORT_MP}
            rows={mpRows(cue, { value: "?", at: ask }, { value: "?", at: ask + 8 })}
            at={[4, 8, 12, 16, 20]}
            highlights={[
              { row: 1, from: cue("9.800", 4.5), to: cue("7.840", 7.5) },
              { row: 2, from: cue("7.840", 7.5), to: ask },
              { row: 3, from: ask, to: frames },
              { row: 4, from: ask + 8, to: frames },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Đề bài" icon={Store} at={cue("Minh Phát", 2.0)}>
              <NoteLine at={cue("9.800", 4.5)}>Doanh thu thuần: 9.800</NoteLine>
              <NoteLine at={cue("7.840", 7.5)}>Giá vốn hàng bán: 7.840</NoteLine>
              <NoteLine at={ask}>Tính lợi nhuận gộp và biên gộp</NoteLine>
            </NoteCard>
            <PauseAndTry at={stop} countFrom={speechFrames + 12} seconds={5} prompt="Lợi nhuận gộp và biên gộp của Minh Phát là bao nhiêu?" />
          </>
        }
      />
    </>
  );
};

const S9: SceneRenderer = ({ cue, frames }) => {
  const g = cue("Lợi nhuận gộp là", 0.3);
  const m = cue("Biên gộp là", 5.5);
  const wrong = cue("Có hai cách", 10.5);
  const one = cue("Một chia", 12.5);
  const two = cue("Hai chia", 17.0);
  const remember = cue("Hãy nhớ", 25.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={
          <ReportCard
            {...REPORT_MP}
            rows={mpRows(() => -60, { value: "1.960", at: g + 20 }, { value: "20%", at: m + 20 })}
            at={[-60]}
            highlights={[
              { row: 3, from: g, to: m },
              { row: 4, from: m, to: wrong },
              { row: 0, from: one, to: two, color: LOSS_TINT },
              { row: 2, from: two, to: remember, color: LOSS_TINT },
              { row: 1, from: remember, to: frames },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Cách tính đúng" icon={CircleCheck} at={g}>
              <FormulaLine size={28} terms={[{ text: "9.800" }, { text: "−", kind: "op" }, { text: "7.840" }, { text: "=", kind: "op" }, { text: "1.960", kind: "result" }]} at={[g, g + 4, g + 8, g + 14, g + 20]} />
              <div style={{ height: 12 }} />
              <FormulaLine size={28} terms={[{ text: "1.960" }, { text: "÷", kind: "op" }, { text: "9.800" }, { text: "=", kind: "op" }, { text: "20%", kind: "result" }]} at={[m, m + 4, m + 8, m + 14, m + 20]} okAt={m + 30} />
            </NoteCard>
            <Swap
              at={remember}
              before={
                <NoteCard label="Hai cách tính hay nhầm" icon={CircleX} tone="loss" at={wrong}>
                  <FormulaLine
                    size={26}
                    terms={[{ text: "1.960" }, { text: "÷", kind: "op" }, { text: "10.000" }, { text: "=", kind: "op" }, { text: "19,6%", kind: "result" }]}
                    at={[one, one + 4, one + 8, one + 14, one + 20]}
                    strikeAt={one + 40}
                  />
                  <div style={{ height: 12 }} />
                  <FormulaLine
                    size={26}
                    terms={[{ text: "1.960" }, { text: "÷", kind: "op" }, { text: "7.840" }, { text: "=", kind: "op" }, { text: "25%", kind: "result" }]}
                    at={[two, two + 4, two + 8, two + 14, two + 20]}
                    strikeAt={cue("Con số 25", 19.5)}
                  />
                </NoteCard>
              }
              after={
                <NoteCard label="Nhớ" icon={ClipboardList} tone="ink" at={remember}>
                  <NoteLine at={remember}>Biên luôn chia cho doanh thu thuần</NoteLine>
                  <NoteLine at={remember + 10}>25% là mức cộng thêm trên giá vốn, không phải biên gộp</NoteLine>
                </NoteCard>
              }
            />
          </>
        }
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const s1 = cue("Cứ 100 đồng bán ra", 12.0);
  const s2 = cue("Rồi cứ 100", 16.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đọc con số thành một câu" />
      <Full gap={30}>
        <SplitBar
          at={cue("Cứ 100 đồng doanh thu thuần", 2.5)}
          width={CONTENT.width}
          parts={[
            { pct: 80, label: "Tiền hàng (giá vốn): 80 đồng", tone: "ink" },
            { pct: 20, label: "Còn lại: 20 đồng" },
          ]}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <FormulaLine size={28} terms={[{ text: "Bước 1", kind: "label" }, { text: "100 bán ra" }, { text: "→", kind: "op" }, { text: "98 doanh thu thuần", kind: "result" }]} at={[s1, s1, s1 + 8, cue("98 đồng", 13.5)]} />
          <FormulaLine size={28} terms={[{ text: "Bước 2", kind: "label" }, { text: "100 doanh thu thuần" }, { text: "→", kind: "op" }, { text: "80 tiền hàng + 20 còn lại", kind: "result" }]} at={[s2, s2, s2 + 8, cue("80 đồng là", 18.0)]} />
        </div>
        <NoteCard label="Câu diễn giải mẫu" icon={Quote} tone="ink" at={cue("20 đồng này dùng", 21.0)}>
          <div style={{ fontFamily: BP.serif, fontSize: 29, fontWeight: 600, lineHeight: 1.4, color: BP.ink }}>
            “Cứ 100 đồng doanh thu thuần, Minh Phát còn 20 đồng sau tiền hàng, để trả chi phí bán hàng, quản lý, lãi vay, thuế; phần còn lại mới là lợi nhuận.”
          </div>
        </NoteCard>
      </Full>
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Minh Phát: doanh thu thuần giữ ở 9.800 tỷ, giá vốn tăng lên 8.036 tỷ. Biên gộp mới là bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "18%", at: cue("A 18", 9.0), why: "9.800 − 8.036 = 1.764; 1.764 ÷ 9.800 = 18%" },
  { key: "B", text: "20%", at: cue("B 20", 10.5), why: "Biên cũ, trước khi giá vốn tăng" },
  { key: "C", text: "22%", at: cue("C 22", 12.0), why: "Giá vốn tăng thì biên giảm, không tăng" },
  { key: "D", text: "82%", at: cue("D 82", 13.5), why: "82% là giá vốn ÷ doanh thu, không phải biên" },
];

const S11: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="A" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S12: SceneRenderer = ({ cue }) => {
  const d = cue("D sai", 8.0);
  return (
    <>
      <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
      <Full>
        <QuizBoard dense question={QUESTION} options={OPTIONS(() => -60)} answer="A" revealAt={cue("Đáp án là A", 0.2)} whyAt={{ A: cue("Lợi nhuận gộp mới", 1.5), B: d, C: d, D: d }} />
      </Full>
      <AbsoluteFill>
        <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 330, width: 640 }}>
          <StatCard compact width="100%" at={cue("Để ý", 13.5)} value="−196 tỷ" label="Lợi nhuận gộp 1.960 → 1.764" tone="loss" />
        </div>
      </AbsoluteFill>
    </>
  );
};

// ---------- Phần 5. Số liệu thật ----------

const MWG_SOURCE = "Nguồn: BCTC hợp nhất 2025 đã kiểm toán (EY Việt Nam), báo cáo thường niên 2025 của MWG, tr. 83";

const S13: SceneRenderer = ({ cue, frames }) => {
  const net = cue("155.928", 9.0);
  const cogs = cue("124.926", 15.5);
  const gross = cue("31.002", 19.0);
  const m25 = cue("Như vậy biên gộp", 22.0);
  const m24 = cue("năm 2024", 28.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Đọc trên báo cáo thật: MWG" />
      <TwoCol
        left={
          <ReportCard
            title="Kết quả kinh doanh hợp nhất 2025"
            subtitle="CTCP Đầu tư Thế Giới Di Động (MWG) · đơn vị: tỷ đồng"
            column="Năm 2025"
            rowHeight={60}
            footer={MWG_SOURCE}
            at={[4, 8, 12, 16, 20]}
            rows={[
              { label: "Doanh thu bán hàng và cung cấp dịch vụ", value: "156.836", dim: true },
              { label: "Doanh thu thuần", value: "155.928", valueAt: net },
              { label: "Giá vốn hàng bán", value: "(124.926)", minus: true, valueAt: cogs },
              { label: "Lợi nhuận gộp", value: "31.002", total: true, valueAt: gross },
              { label: "Biên lợi nhuận gộp", value: "19,9%", total: true, valueAt: m25 },
            ]}
            highlights={[
              { row: 1, from: net, to: cogs },
              { row: 2, from: cogs, to: gross },
              { row: 3, from: gross, to: m25 },
              { row: 4, from: m25, to: frames },
            ]}
          />
        }
        right={
          <>
            <StatCard compact width="100%" at={m25} value="19,9%" label="Biên gộp 2025" />
            <StatCard compact width="100%" at={m24} value="20,5%" label="Biên gộp 2024" tone="ink" />
            <NoteCard label="Cách đọc" icon={NotebookPen} tone="ink" at={cue("Báo cáo luôn có", 25.0)}>
              <NoteLine at={cue("Báo cáo luôn có", 25.0)}>Báo cáo luôn có cột năm trước để so sánh</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const clue = cue("Đây là đầu mối", 13.5);
  const read = cue("Muốn biết", 21.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Biên giảm, lợi nhuận gộp vẫn tăng" />
      <TwoCol
        left={
          <Stack gap={20}>
            <StatCard compact width="100%" at={cue("giảm khoảng", 1.5)} value="−0,6 điểm %" label="Biên gộp MWG: 20,5% → 19,9%" tone="loss" />
            <HBars
              title="MWG · tăng trưởng 2025 so với 2024"
              at={cue("Nhưng lợi nhuận gộp", 4.0)}
              max={20}
              labelWidth={250}
              bars={[
                { label: "Doanh thu thuần", value: 16.1, text: "+16,1%", at: cue("doanh thu thuần tăng", 7.0) },
                { label: "Giá vốn", value: 16.9, text: "+16,9%", at: cue("giá vốn tăng", 10.0), tone: "loss" },
                { label: "Lợi nhuận gộp", value: 12.7, text: "+12,7%", at: cue("Nhưng lợi nhuận gộp", 4.0), tone: "ink" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Đầu mối, chưa phải kết luận" icon={TrendingDown} tone="loss" at={clue}>
              <NoteLine at={cue("cơ cấu ngành hàng", 17.0)}>Cơ cấu ngành hàng</NoteLine>
              <NoteLine at={cue("khuyến mãi", 18.5)}>Khuyến mãi</NoteLine>
              <NoteLine at={cue("giá nhập", 19.5)}>Giá nhập</NoteLine>
            </NoteCard>
            <NoteCard label="Đọc ở đâu" icon={FileSearch} tone="ink" at={read}>
              <NoteLine at={cue("thuyết minh giá vốn", 22.5)}>Thuyết minh giá vốn</NoteLine>
              <NoteLine at={cue("phần giải trình", 24.5)}>Giải trình kết quả trong báo cáo thường niên</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const pnj25 = cue("biên gộp khoảng 22", 11.0);
  const pnj24 = cue("Năm 2024", 14.0);
  const second = cue("Hai PNJ", 27.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Cùng bán lẻ, biên gộp khác nhau" />
      <TwoCol
        left={
          <HBars
            title="Biên lợi nhuận gộp · báo cáo hợp nhất đã kiểm toán"
            at={cue("Giờ so với PNJ", 0.5)}
            max={25}
            labelWidth={200}
            footer="Nguồn: BCTC hợp nhất 2025 đã kiểm toán của MWG (EY Việt Nam) và PNJ (PwC Việt Nam, mẫu B 02 – DN/HN)"
            bars={[
              { label: "MWG 2024", value: 20.5, text: "20,5%", at: cue("Giờ so với PNJ", 0.5), tone: "ink" },
              { label: "MWG 2025", value: 19.9, text: "19,9%", at: cue("Giờ so với PNJ", 0.5) + 8, tone: "ink" },
              { label: "PNJ 2024", value: 17.6, text: "17,6%", at: pnj24 },
              { label: "PNJ 2025", value: 22.0, text: "22,0%", at: pnj25 },
            ]}
          />
        }
        right={
          <Swap
            at={second}
            before={
              <Stack>
                <NoteCard label="PNJ 2025 · tỷ đồng" icon={Store} at={cue("doanh thu thuần của PNJ", 5.0)}>
                  <NoteLine at={cue("34.976", 7.0)}>Doanh thu thuần: 34.976</NoteLine>
                  <NoteLine at={cue("7.684", 9.5)}>Lợi nhuận gộp: 7.684</NoteLine>
                </NoteCard>
                <NoteCard label="Điều 1 · Mặt hàng khác, biên khác" icon={Lightbulb} tone="ink" at={cue("Một mặt hàng", 19.0)}>
                  <NoteLine at={cue("Một mặt hàng", 19.0)}>So MWG với PNJ không nói được ai tốt hơn</NoteLine>
                  <NoteLine at={cue("Hãy so với chính", 23.5)}>So với chính doanh nghiệp, hoặc cùng mô hình</NoteLine>
                </NoteCard>
              </Stack>
            }
            after={
              <Stack>
                <div style={{ display: "flex", gap: 18 }}>
                  <StatCard compact width="100%" at={cue("doanh thu thuần giảm", 29.0)} value="−7,5%" label="Doanh thu thuần PNJ" tone="loss" />
                  <StatCard compact width="100%" at={cue("lợi nhuận gộp tăng", 31.5)} value="+15,1%" label="Lợi nhuận gộp PNJ" />
                </div>
                <NoteCard label="Điều 2 · Biên tăng cũng cần kiểm tra" icon={TriangleAlert} tone="loss" at={cue("Biên tăng cũng", 34.0)}>
                  <NoteLine at={cue("Biên tăng cũng", 34.0)}>Đầu mối điều tra, không tự nó là tin tốt</NoteLine>
                </NoteCard>
              </Stack>
            }
          />
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Số liệu thật" title="Vì sao biên thay đổi" />
    <Full gap={22}>
      <ChipGrid
        cols={4}
        height={148}
        chips={[
          { title: "Giá bán", text: "Tăng giá, giá vốn giữ nguyên: biên tăng", icon: Tag, at: cue("Giá bán", 3.5) },
          { title: "Cơ cấu sản phẩm", text: "Bán nhiều mặt hàng biên cao hơn", icon: Layers, at: cue("Cơ cấu sản phẩm", 7.0) },
          { title: "Chiết khấu", text: "Khuyến mãi mạnh: biên giảm", icon: BadgePercent, at: cue("Chiết khấu khuyến mãi", 11.5) },
          { title: "Giá nguyên liệu", text: "Không chuyển được sang giá bán", icon: Package, at: cue("Giá nguyên liệu", 14.0) },
          { title: "Tỷ giá", text: "Hàng nhập đắt lên khi nội tệ mất giá", icon: ArrowLeftRight, at: cue("Tỷ giá", 19.0) },
          { title: "Công suất nhà máy", text: "Chạy ít máy: mỗi sản phẩm gánh nhiều khấu hao", icon: Factory, at: cue("Công suất nhà máy", 23.0) },
          { title: "Hàng tồn kho", text: "Ví dụ trích lập giảm giá hàng tồn kho", icon: Warehouse, at: cue("Và cách ghi nhận", 27.5) },
        ]}
      />
      <NoteCard label="Mỗi biến động lớn" icon={NotebookPen} tone="ink" at={cue("Với mỗi biến động", 33.0)}>
        <NoteLine at={cue("Với mỗi biến động", 33.0)}>Một giả thuyết → một tài liệu cần đọc để kiểm tra</NoteLine>
        <NoteLine at={cue("Đừng kết luận", 38.0)} bullet="!">
          <span style={{ color: BP.loss }}>Không kết luận chỉ từ một biểu đồ</span>
        </NoteLine>
      </NoteCard>
    </Full>
  </>
);

// ---------- Phần 6. Tóm tắt ----------

const S17: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={340}
        cards={[
          { title: "Giá vốn", text: "Giá trị hàng đã bán, không phải tổng tiền nhập hàng", icon: Package, at: cue("Thứ nhất", 2.5), tag: "1" },
          { title: "Biên gộp", text: "= Lợi nhuận gộp ÷ doanh thu thuần, chưa trừ chi phí vận hành", icon: Percent, at: cue("Thứ hai", 7.5), tag: "2" },
          { title: "Biên đổi: điều tra", text: "So với chính doanh nghiệp qua các năm và doanh nghiệp cùng mô hình", icon: FileSearch, at: cue("Thứ ba", 13.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const app = cue("Trên app", 17.0);
  const next = cue("Bài sau", 26.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <Stack gap={22}>
            <NoteCard label="Bài thực hành" icon={ClipboardList} at={0}>
              <NoteLine at={4}>Tính biên gộp một doanh nghiệp qua ba năm hoặc 8 quý</NoteLine>
              <NoteLine at={cue("Bên cạnh mỗi", 6.0)}>Mỗi biến động lớn: một giả thuyết (giá bán, cơ cấu hàng, nguyên liệu)</NoteLine>
              <NoteLine at={cue("và một tài liệu", 12.0)}>Và một tài liệu cần đọc để xác nhận</NoteLine>
            </NoteCard>
            <NoteCard label="Bài sau · 2.3" icon={Lightbulb} tone="ink" at={next}>
              <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, lineHeight: 1.25 }}>Chi phí và các tầng lợi nhuận</div>
              <NoteLine at={cue("từ 1.960", 28.0)}>Lợi nhuận gộp 1.960 tỷ, lợi nhuận sau thuế 272 tỷ: các tầng ở giữa nói gì?</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={Store} tone="ink" at={app}>
              <AppPath steps={[{ label: "Bài 2.2 · tab Thực hành", at: cue("tab Thực hành", 19.0) }]} />
              <div style={{ fontSize: 22, color: BP.muted, fontWeight: 700, margin: "10px 0" }}>hoặc</div>
              <AppPath
                steps={[
                  { label: "Phân tích cổ phiếu", at: cue("trang Phân tích", 21.5) },
                  { label: "Phân tích cơ bản", at: cue("chọn Phân tích", 23.0) },
                  { label: "Kết quả kinh doanh", at: cue("tab Kết quả", 24.5) },
                ]}
              />
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai22 = bpLesson({
  badge: "Phân tích cơ bản · Bài 2.2",
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 2, scene9: 2, scene10: 2, scene11: 3, scene12: 3, scene13: 4, scene14: 4, scene15: 4, scene16: 4, scene17: 5, scene18: 5 },
  host: {
    scene1: [["Bài", "than_thien"], ["Vậy trả xong", "hoai_nghi"], ["Con số đó", "vui"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Giá", "than_thien"], ["Vì vậy giá vốn", "nghiem_tuc"]],
    scene4: [["Bên", "than_thien"], ["Nên trước khi", "nghiem_tuc"]],
    scene5: [["Không", "nghiem_tuc"], ["Có một điểm", "hoai_nghi"], ["Vì vậy khi so", "than_thien"]],
    scene6: [["Lấy", "than_thien"], ["Lợi nhuận gộp là phần", "nghiem_tuc"]],
    scene7: [["Biên", "nghiem_tuc"], ["Vì sao cần tỷ lệ", "hoai_nghi"], ["Lưu ý", "nghiem_tuc"]],
    scene8: [["Giờ", "vui"], ["Trước khi xem", "than_thien"]],
    scene9: [["Lợi", "vui"], ["Có hai cách", "lo_lang"], ["Hãy nhớ", "nghiem_tuc"]],
    scene10: [["Giờ", "than_thien"], ["20 đồng này", "nghiem_tuc"], ["Ở bài sau", "vui"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"], ["D sai", "nghiem_tuc"], ["Để ý", "bat_ngo"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Báo cáo luôn có", "than_thien"]],
    scene14: [["Biên", "hoai_nghi"], ["Đây là đầu mối", "nghiem_tuc"]],
    scene15: [["Giờ", "than_thien"], ["Hai PNJ", "bat_ngo"], ["Biên tăng cũng", "hoai_nghi"]],
    scene16: [["Vì", "nghiem_tuc"], ["Với mỗi biến động", "than_thien"]],
    scene17: [["Tóm", "nghiem_tuc"]],
    scene18: [["Bài", "than_thien"], ["Bài sau", "vui"]],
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
