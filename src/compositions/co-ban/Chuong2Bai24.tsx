import React from "react";
import {
  Activity,
  BarChart3,
  Building2,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  FileSearch,
  Layers,
  Lightbulb,
  NotebookPen,
  Percent,
  Ruler,
  Scale,
  Sigma,
  Store,
  TrendingUp,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { AbsoluteFill } from "remotion";
import { BP, BpTitle, CONTENT, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard, Swap } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuarterBars, QuizBoard, StatCard } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, REPORT_W, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 2.4 Tăng trưởng: YoY, QoQ và xu hướng nhiều kỳ, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/2-4.md`, lời đọc `scripts/co-ban/2-4/`, giọng `public/co-ban/2-4/`. Composition `CoBan-2-4`.
 * Số PNJ: báo cáo tài chính quý hợp nhất do doanh nghiệp công bố; quý 2/2026 suy từ 6 tháng sau soát xét (nguồn trong dàn ý).
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const LESSONS = [
  { code: "2.1", title: "Doanh thu" },
  { code: "2.2", title: "Giá vốn, biên gộp" },
  { code: "2.3", title: "Chi phí, các tầng lợi nhuận" },
  { code: "2.4", title: "Tăng trưởng" },
  { code: "2.5", title: "Chất lượng lợi nhuận" },
];

// Ví dụ chuỗi bán lẻ (số minh họa) dùng ở cảnh 5, 6.
const RETAIL = [
  { label: "Q1 năm ngoái", value: 2700 },
  { label: "Q2", value: 2300, tone: "muted" as const },
  { label: "Q3", value: 2400, tone: "muted" as const },
  { label: "Q4", value: 3600 },
  { label: "Q1 năm nay", value: 3000, tone: "ink" as const },
];

// PNJ, doanh thu thuần hợp nhất theo quý, tỷ đồng.
const PNJ_SOURCE = "Nguồn: BCTC hợp nhất quý của PNJ (chưa kiểm toán); quý 2/2026 = 6 tháng sau soát xét − quý 1";
const PNJ = (focus: "season" | "q2" | "ltm") => [
  { label: "Q4/24", value: 8581, tone: "muted" as const },
  { label: "Q1/25", value: 9635, tone: focus === "season" ? ("teal" as const) : ("muted" as const) },
  { label: "Q2/25", value: 7582, tone: focus === "q2" ? ("ink" as const) : ("muted" as const) },
  { label: "Q3/25", value: 8136, tone: "muted" as const },
  { label: "Q4/25", value: 9623, tone: focus === "season" ? ("teal" as const) : ("muted" as const) },
  { label: "Q1/26", value: 17245, tone: focus === "season" ? ("muted" as const) : ("teal" as const) },
  { label: "Q2/26", value: 8464, tone: focus === "q2" ? ("ink" as const) : ("teal" as const) },
  { label: "Q3/26", value: 6995, tone: "teal" as const },
];

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Tăng bao nhiêu phần trăm?" />
    <AbsoluteFill>
      <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 10, display: "flex", gap: 40 }}>
        <StatCard at={cue("Đáp án là", 6.0)} value="+16,7%" label="Doanh thu thuần" caption="8.400 → 9.800 tỷ đồng" width={640} />
        <StatCard at={cue("Cùng lúc", 9.0)} value="+29,5%" label="Lợi nhuận sau thuế" caption="210 → 272 tỷ đồng" tone="ink" width={640} />
      </div>
      <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 360, width: 1320 }}>
        <NoteCard label="Minh Phát · 2025 so với 2024" icon={Lightbulb} tone="loss" at={cue("gần gấp đôi", 16.0)}>
          <NoteLine at={cue("gần gấp đôi", 16.0)}>Lợi nhuận tăng nhanh gần gấp đôi doanh thu</NoteLine>
          <NoteLine at={cue("Đó là tin tốt", 18.5)}>Tin tốt, hay một câu hỏi cần trả lời?</NoteLine>
        </NoteCard>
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
          { title: "YoY và QoQ", text: "Tính tăng trưởng so với cùng kỳ và so với quý liền trước", icon: TrendingUp, at: cue("Một tính", 3.0), tag: "1" },
          { title: "Chọn cách so", text: "Cách so phù hợp khi doanh nghiệp có mùa vụ", icon: CalendarRange, at: cue("Hai chọn", 8.0), tag: "2" },
          { title: "Khi % vô nghĩa", text: "Kỳ gốc nhỏ hoặc âm: dùng số tuyệt đối", icon: TriangleAlert, at: cue("Ba nhận ra", 12.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Hai chọn", 8.0)} current={3} lessons={LESSONS} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const f = cue("lấy giá trị kỳ này", 2.0);
  const den = cue("Điểm cần nhớ", 9.0);
  const ex = cue("Ví dụ", 15.0);
  const wrong = cue("Nếu lỡ chia", 21.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Công thức tăng trưởng" />
      <Full gap={26}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={0}>
          <FormulaLine
            size={32}
            terms={[
              { text: "Tăng trưởng", kind: "result" },
              { text: "=", kind: "op" },
              { text: "(Kỳ này − Kỳ so sánh)" },
              { text: "÷", kind: "op" },
              { text: "Kỳ so sánh" },
              { text: "× 100%", kind: "op" },
            ]}
            at={[f, f + 6, f + 12, cue("chia cho giá trị kỳ so sánh", 5.0), cue("chia cho giá trị kỳ so sánh", 5.0) + 6, cue("nhân 100", 7.0)]}
          />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Mẫu số" icon={Ruler} tone="loss" at={den}>
              <NoteLine at={den}>Luôn chia cho kỳ so sánh, tức kỳ cũ</NoteLine>
              <NoteLine at={cue("không chia cho kỳ này", 13.0)}>Không chia cho kỳ này</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Ví dụ: 100 → 120" icon={CircleCheck} at={ex}>
              <FormulaLine size={26} terms={[{ text: "20 ÷ 100" }, { text: "=", kind: "op" }, { text: "20%", kind: "result" }]} at={[cue("tăng 20", 17.0), cue("tăng 20", 17.0) + 6, cue("được 20", 19.0)]} okAt={cue("được 20", 19.0) + 12} />
              <div style={{ height: 12 }} />
              <FormulaLine size={26} terms={[{ text: "20 ÷ 120" }, { text: "=", kind: "op" }, { text: "16,7%", kind: "result" }]} at={[wrong, wrong + 6, cue("16,7", 23.0)]} strikeAt={cue("lệch hơn", 25.0)} />
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ba câu hỏi trước khi tính" />
    <Full gap={26}>
      <ColumnCards
        height={330}
        cards={[
          { title: "So chỉ tiêu nào?", text: "Doanh thu thuần · lợi nhuận sau thuế · phần thuộc cổ đông công ty mẹ", icon: BarChart3, at: cue("Thứ nhất", 3.0), tag: "1" },
          { title: "Với kỳ nào?", text: "Cùng quý năm trước, quý liền trước hay 12 tháng trước", icon: CalendarRange, at: cue("Thứ hai", 10.0), tag: "2" },
          { title: "Cùng phạm vi?", text: "Hợp nhất hay riêng · số riêng của quý hay lũy kế từ đầu năm · cùng đơn vị", icon: Scale, at: cue("Thứ ba", 13.0), tag: "3" },
        ]}
      />
      <NoteCard label="Nhớ" icon={TriangleAlert} tone="loss" at={cue("Sai một câu", 24.0)}>
        <NoteLine at={cue("Sai một câu", 24.0)}>Sai một câu thì phép tính đúng vẫn ra kết luận sai</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue }) => {
  const ex = cue("một chuỗi bán lẻ", 18.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="YoY: so cùng kỳ năm trước" />
      <TwoCol
        left={
          <QuarterBars
            at={ex}
            width={REPORT_W}
            height={250}
            title="Chuỗi bán lẻ (minh họa) · tỷ đồng"
            bars={RETAIL}
            arrows={[{ from: 0, to: 4, text: "YoY +11,1%", at: cue("YoY là 300", 24.0) }]}
          />
        }
        right={
          <>
            <NoteCard label="YoY · year over year" icon={CalendarRange} tone="ink" at={cue("year over year", 2.0)}>
              <NoteLine at={cue("so quý này với cùng quý", 3.5)}>Quý này so với cùng quý năm trước</NoteLine>
              <NoteLine at={cue("Hai quý cùng mùa", 9.0)}>Cùng mùa nên mùa vụ gần như triệt tiêu</NoteLine>
              <NoteLine at={cue("Với doanh nghiệp có mùa vụ", 13.0)}>Doanh nghiệp có mùa vụ: so YoY trước</NoteLine>
            </NoteCard>
            <NoteCard label="Tính" icon={Sigma} at={cue("YoY là 300", 24.0)}>
              <FormulaLine size={26} terms={[{ text: "300 ÷ 2.700" }, { text: "=", kind: "op" }, { text: "11,1%", kind: "result" }]} at={[cue("YoY là 300", 24.0), cue("chia cho 2.700", 25.5), cue("11,1", 27.0)]} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const ex = cue("Lấy lại chuỗi bán lẻ", 19.0);
  const qoq = cue("QoQ là giảm", 25.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="QoQ: so quý liền trước" />
      <TwoCol
        left={
          <QuarterBars
            at={0}
            width={REPORT_W}
            height={250}
            title="Chuỗi bán lẻ (minh họa) · tỷ đồng"
            bars={RETAIL}
            arrows={[
              { from: 3, to: 4, text: "QoQ −16,7%", at: qoq, tone: "loss" },
              { from: 0, to: 4, text: "YoY +11,1%", at: cue("trong khi YoY", 28.0) },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="QoQ · quarter over quarter" icon={Activity} tone="ink" at={cue("quarter over quarter", 2.0)}>
              <NoteLine at={cue("so quý này với quý liền trước", 4.0)}>Quý này so với quý liền trước</NoteLine>
              <NoteLine at={cue("QoQ nhạy", 7.0)}>Nhạy với thay đổi gần đây</NoteLine>
              <NoteLine at={cue("dễ bị mùa vụ", 9.0)} bullet="!">
                <span style={{ color: BP.loss }}>Dễ bị mùa vụ, thời điểm ghi nhận chi phí chi phối</span>
              </NoteLine>
            </NoteCard>
            <Swap
              at={cue("Vì thế", 31.0)}
              before={
                <NoteCard label="Ví dụ dịp Tết" icon={Store} at={cue("Một nhà bán lẻ", 13.0)}>
                  <NoteLine at={cue("Một nhà bán lẻ", 13.0)}>Quý sau Tết thấp hơn quý có Tết là bình thường</NoteLine>
                  <NoteLine at={ex}>Quý 4 có mùa mua sắm cuối năm</NoteLine>
                </NoteCard>
              }
              after={
                <NoteCard label="Nhớ" icon={TriangleAlert} tone="loss" at={cue("Vì thế", 31.0)}>
                  <NoteLine at={cue("Vì thế", 31.0)}>Đọc QoQ phải biết mùa vụ của doanh nghiệp</NoteLine>
                </NoteCard>
              }
            />
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ báo cáo quý 3", 24.0);
  const ltm = cue("Muốn tính 12 tháng", 31.0);
  const wrong = cue("Nếu lấy 7.200", 38.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Lũy kế 12 tháng" />
      <TwoCol
        left={
          <QuarterBars
            at={ex}
            width={REPORT_W}
            height={230}
            title="LTM, TTM · ví dụ minh họa · tỷ đồng"
            bars={[
              { label: "Q4 năm trước", value: 2700 },
              { label: "Q1", value: 2400 },
              { label: "Q2", value: 2300 },
              { label: "Q3", value: 2500, tone: "ink" },
            ]}
            windowAt={{ start: 0, len: 4, at: ltm, text: "12 tháng = 9.900" }}
          />
        }
        right={
          <>
            <NoteCard label="Báo cáo quý có hai cột" icon={BarChart3} at={cue("hai cột", 11.0)}>
              <NoteLine at={cue("số riêng của quý", 12.5)}>Số riêng của quý: quý 3 = 2.500</NoteLine>
              <NoteLine at={cue("số lũy kế từ đầu năm", 14.0)}>Lũy kế từ đầu năm: 9 tháng = 7.200</NoteLine>
            </NoteCard>
            <NoteCard label="Bẫy" icon={CircleX} tone="loss" at={cue("Nếu cộng nhầm", 15.0)}>
              <FormulaLine size={22} terms={[{ text: "7.200 + Q1 + Q2" }, { text: "=", kind: "op" }, { text: "11.900", kind: "result" }]} at={[wrong, wrong + 6, wrong + 12]} strikeAt={cue("bị đếm hai lần", 42.0)} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const small = cue("Khi kỳ gốc rất nhỏ", 3.5);
  const neg = cue("Khi kỳ gốc âm", 13.0);
  const say = cue("Lúc đó", 21.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Khi phần trăm vô nghĩa" />
      <Full gap={26}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Kỳ gốc rất nhỏ" icon={Ruler} at={small}>
              <FormulaLine size={28} terms={[{ text: "2 → 20 tỷ" }, { text: "=", kind: "op" }, { text: "+900%", kind: "result" }]} at={[small + 10, cue("là tăng 900", 6.5), cue("là tăng 900", 6.5) + 6]} strikeAt={cue("nhưng thực ra", 9.5)} />
              <div style={{ height: 10 }} />
              <NoteLine at={cue("chỉ thêm 18", 11.0)}>Thực ra chỉ thêm 18 tỷ</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Kỳ gốc âm" icon={TriangleAlert} tone="loss" at={neg}>
              <FormulaLine size={28} terms={[{ text: "Lỗ 50 → lãi 10" }, { text: "=", kind: "op" }, { text: "−120%", kind: "result" }]} at={[neg + 10, cue("công thức cho ra", 17.0), cue("âm 120", 18.0)]} strikeAt={cue("vô nghĩa", 19.5)} />
              <div style={{ height: 10 }} />
              <NoteLine at={cue("vô nghĩa", 19.5)}>Một con số vô nghĩa</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Nói bằng số tuyệt đối và chiều thay đổi" icon={CircleCheck} tone="ink" at={say}>
          <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, lineHeight: 1.3 }}>"Từ lỗ 50 tỷ chuyển sang lãi 10 tỷ"</div>
        </NoteCard>
      </Full>
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => {
  const steel = cue("một doanh nghiệp thép", 18.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tăng nhanh chưa chắc tăng tốt" />
      <TwoCol
        left={
          <QuarterBars
            at={steel}
            width={REPORT_W}
            height={250}
            title="Doanh nghiệp thép (minh họa) · lợi nhuận"
            bars={[
              { label: "Năm 1", value: 110, tone: "muted" },
              { label: "Năm 2", value: 120, tone: "muted" },
              { label: "Năm 3 · đỉnh", value: 360, tone: "teal" },
              { label: "Năm 4", value: 130, tone: "loss" },
              { label: "Năm 5", value: 115, tone: "muted" },
            ]}
            arrows={[
              { from: 1, to: 2, text: "×3", at: cue("tăng gấp ba", 21.0) },
              { from: 2, to: 3, text: "quay về", at: cue("quay về mức cũ", 26.0), tone: "loss" },
            ]}
          />
        }
        right={
          <>
            <ChipGrid
              cols={1}
              height={96}
              chips={[
                { title: "Biên lợi nhuận", text: "Tăng doanh thu có giữ được biên?", icon: Percent, at: cue("biên lợi nhuận", 6.0) },
                { title: "Phần công ty mẹ", text: "Lợi nhuận thuộc cổ đông công ty mẹ", icon: Building2, at: cue("lợi nhuận thuộc cổ đông", 8.0) },
                { title: "Dòng tiền · chương 4", text: "Tăng trưởng có ra tiền không?", icon: Wallet, at: cue("dòng tiền", 10.0) },
              ]}
            />
            <NoteCard label="Ngành chu kỳ" icon={CalendarRange} tone="loss" at={cue("Với ngành có chu kỳ", 12.0)}>
              <NoteLine at={cue("Với ngành có chu kỳ", 12.0)}>Năm đỉnh, năm đáy không phải mức bình thường</NoteLine>
              <NoteLine at={cue("Hãy nhìn ít nhất", 36.0)}>Nhìn ít nhất 3 đến 5 năm</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const MP_REPORT = { title: "Minh Phát (giả định)", subtitle: "Đơn vị: tỷ đồng", column: "2024 → 2025" };
const mpRows = (cue: Cue, growth: { rev: string; pat: string; at: number }) => [
  { label: "Doanh thu thuần", value: "8.400 → 9.800", valueAt: cue("8.400", 4.0) },
  { label: "   Tăng trưởng", value: growth.rev, total: true, valueAt: growth.at },
  { label: "Lợi nhuận sau thuế", value: "210 → 272", valueAt: cue("210", 9.0) },
  { label: "   Tăng trưởng", value: growth.pat, total: true, valueAt: growth.at + 4 },
];

const S10: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính", 12.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tính tăng trưởng của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP_REPORT} rowHeight={70} rows={mpRows(cue, { rev: "?", pat: "?", at: ask })} at={[4, 8, 12, 16]} highlights={[{ row: 1, from: ask, to: frames }, { row: 3, from: ask, to: frames }]} />}
        right={
          <>
            <NoteCard label="Đề bài" icon={NotebookPen} at={cue("Minh Phát", 2.0)}>
              <NoteLine at={ask}>Tính tăng trưởng doanh thu thuần và lợi nhuận sau thuế</NoteLine>
            </NoteCard>
            <PauseAndTry at={cue("dừng lại", 15.0)} countFrom={speechFrames + 12} seconds={5} prompt="Hai dòng tăng bao nhiêu phần trăm?" />
          </>
        }
      />
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const rev = cue("Doanh thu thuần tăng 1.400", 1.0);
  const pat = cue("Lợi nhuận sau thuế tăng 62", 6.0);
  const w1 = cue("Một là chia cho kỳ này", 12.0);
  const w2 = cue("Hai là chỉ nói", 20.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={
          <Stack gap={20}>
            <ReportCard {...MP_REPORT} rowHeight={62} rows={mpRows(() => -60, { rev: "+16,7%", pat: "+29,5%", at: rev })} at={[-60]} />
            <NoteCard label="Cách tính đúng" icon={CircleCheck} at={rev}>
              <FormulaLine size={24} terms={[{ text: "1.400 ÷ 8.400" }, { text: "=", kind: "op" }, { text: "16,7%", kind: "result" }]} at={[rev, rev + 20, cue("16,7", 4.0)]} okAt={cue("16,7", 4.0) + 12} />
              <div style={{ height: 8 }} />
              <FormulaLine size={24} terms={[{ text: "62 ÷ 210" }, { text: "=", kind: "op" }, { text: "29,5%", kind: "result" }]} at={[pat, pat + 20, cue("29,5", 9.0)]} okAt={cue("29,5", 9.0) + 12} />
            </NoteCard>
          </Stack>
        }
        right={
          <NoteCard label="Hai chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Có hai chỗ", 11.0)}>
            <FormulaLine size={24} terms={[{ text: "1.400 ÷ 9.800" }, { text: "=", kind: "op" }, { text: "14,3%", kind: "result" }]} at={[w1, w1 + 20, cue("14,3", 15.0)]} strikeAt={cue("sai vì mẫu số", 17.0)} />
            <NoteLine at={cue("sai vì mẫu số", 17.0)}>Mẫu số phải là kỳ so sánh</NoteLine>
            <div style={{ height: 14 }} />
            <NoteLine at={w2} bullet="!">
              <span style={{ color: BP.loss }}>"Tăng 1.400": thiếu đơn vị và kỳ so sánh</span>
            </NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Làm mẫu" title="Lợi nhuận tăng nhanh hơn doanh thu" />
    <TwoCol
      left={
        <Stack gap={20}>
          <HBars
            title="Biên lợi nhuận ròng Minh Phát"
            at={cue("biên lợi nhuận ròng", 3.0)}
            max={3.2}
            labelWidth={150}
            barHeight={46}
            bars={[
              { label: "2024", value: 2.5, text: "2,5%", at: cue("2,5", 5.0), tone: "ink" },
              { label: "2025", value: 2.78, text: "2,8%", at: cue("2,8", 7.0) },
            ]}
          />
          <NoteCard label="Chưa chọn được" icon={FileSearch} tone="loss" at={cue("Chưa đọc thuyết minh", 17.0)}>
            <NoteLine at={cue("Chưa đọc thuyết minh", 17.0)}>Chưa đọc thuyết minh thì chưa chọn giả thuyết nào</NoteLine>
            <NoteLine at={cue("Bài 2.5 sẽ kiểm tra", 30.0)} bullet="→">
              Bài 2.5 sẽ kiểm tra
            </NoteLine>
          </NoteCard>
        </Stack>
      }
      right={
        <ChipGrid
          cols={1}
          height={92}
          chips={[
            { title: "Biên cải thiện thật", text: "Bán hàng hiệu quả hơn: có thể lặp lại", icon: TrendingUp, at: cue("biên lợi nhuận cải thiện thật", 10.0) },
            { title: "Cơ cấu thay đổi", text: "Mảng biên cao chiếm tỷ trọng lớn hơn", icon: Layers, at: cue("cơ cấu kinh doanh", 12.5) },
            { title: "Khoản bất thường", text: "Năm sau có thể không còn", icon: TriangleAlert, tone: "loss", at: cue("hoặc có một khoản bất thường", 14.5) },
          ]}
        />
      }
    />
  </>
);

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Doanh thu quý 3 năm nay 2.600 tỷ, quý 3 năm trước 2.300 tỷ. YoY xấp xỉ bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "7,5%", at: cue("A 7,5", 10.0), why: "Không khớp phép tính đúng nào" },
  { key: "B", text: "13,0%", at: cue("B 13", 11.5), why: "300 ÷ 2.300 ≈ 13,0%" },
  { key: "C", text: "30,0%", at: cue("C 30", 13.0), why: "Như thể kỳ gốc chỉ có 1.000" },
  { key: "D", text: "88,5%", at: cue("D 88,5", 14.5), why: "2.300 ÷ 2.600: tỷ số, không phải tăng trưởng" },
];

const S13: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="B" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S14: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        dense
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="B"
        revealAt={cue("Đáp án là B", 0.2)}
        whyAt={{ B: cue("Doanh thu tăng 300", 1.5), D: cue("D là lấy", 7.0), C: cue("C là lấy", 12.0), A: cue("Còn A", 15.5) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S15: SceneRenderer = ({ cue }) => {
  const q = cue("Quý 4 năm 2024 là", 13.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Doanh thu PNJ theo quý" />
      <TwoCol
        left={<QuarterBars at={q} width={REPORT_W} height={250} title="PNJ · doanh thu thuần hợp nhất · tỷ đồng" footer={PNJ_SOURCE} bars={PNJ("season")} />}
        right={
          <>
            <StatCard compact width="100%" at={cue("cộng lại đúng bằng", 24.0)} value="34.976" label="Bốn quý 2025 = cả năm đã kiểm toán" />
            <NoteCard label="Mùa vụ" icon={CalendarRange} at={cue("Ở năm 2025", 30.0)}>
              <NoteLine at={cue("Ở năm 2025", 30.0)}>Quý 1, quý 4 cao hơn quý 2, quý 3</NoteLine>
              <NoteLine at={cue("Quý 1 có Tết", 34.0)}>Quý 1: Tết, ngày vía Thần Tài</NoteLine>
            </NoteCard>
            <NoteCard label="Số quý chưa kiểm toán" icon={TriangleAlert} tone="loss" at={cue("Lưu ý thêm", 39.0)}>
              <NoteLine at={cue("Số 6 tháng đầu năm 2026", 44.0)}>6 tháng 2026 đã điều chỉnh sau soát xét: ghi nguồn, ngày công bố</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const qoq = cue("So với quý 1 liền trước", 13.0);
  const yoy = cue("Nhưng so với quý 2 năm 2025", 17.5);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Hai cách so, hai câu chuyện" />
      <TwoCol
        left={
          <QuarterBars
            at={0}
            width={REPORT_W}
            height={250}
            title="PNJ · doanh thu thuần hợp nhất · tỷ đồng"
            footer={PNJ_SOURCE}
            bars={PNJ("q2")}
            arrows={[
              { from: 5, to: 6, text: "QoQ −51%", at: qoq, tone: "loss" },
              { from: 2, to: 6, text: "YoY +11,6%", at: yoy, tone: "ink" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="PNJ giải trình · 6 tháng 2026" icon={NotebookPen} at={cue("Theo giải trình", 6.5)}>
              <NoteLine at={cue("vàng 24K", 9.0)}>Doanh thu tăng chủ yếu nhờ vàng 24K, biên thấp hơn trang sức</NoteLine>
            </NoteCard>
            <Swap
              at={cue("Với doanh nghiệp có mùa vụ", 26.0)}
              before={
                <NoteCard label="Quý 2/2026" icon={Scale} tone="ink" at={qoq}>
                  <NoteLine at={qoq}>So với quý 1: giảm khoảng 51%</NoteLine>
                  <NoteLine at={yoy}>So với quý 2/2025: tăng khoảng 11,6%</NoteLine>
                  <NoteLine at={cue("Cùng một quý", 22.0)} bullet="!">
                    Cùng một quý, hai câu chuyện ngược nhau
                  </NoteLine>
                </NoteCard>
              }
              after={
                <NoteCard label="Nhớ" icon={Lightbulb} tone="ink" at={cue("Với doanh nghiệp có mùa vụ", 26.0)}>
                  <NoteLine at={cue("Với doanh nghiệp có mùa vụ", 26.0)}>Mùa vụ hoặc quý đột biến: YoY trước, QoQ sau</NoteLine>
                </NoteCard>
              }
            />
          </>
        }
      />
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => {
  const half = cue("Nhưng doanh thu chỉ là", 9.0);
  const letter = cue("Văn bản giải trình quý 3", 15.0);
  const pct = cue("Văn bản ghi lợi nhuận", 33.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Lũy kế 12 tháng và lời giải trình" />
      <TwoCol
        left={
          <Stack gap={18}>
            <QuarterBars
              at={-30}
              width={REPORT_W}
              height={190}
              title="PNJ · doanh thu thuần · tỷ đồng"
              bars={PNJ("ltm")}
              windowAt={{ start: 4, len: 4, at: cue("Cộng bốn quý gần nhất", 0.5), text: "12 tháng ≈ 42.327 · +24,7%" }}
            />
            <HBars
              title="Lợi nhuận sau thuế quý 3 · tỷ đồng"
              at={pct}
              max={520}
              labelWidth={170}
              barHeight={34}
              bars={[
                { label: "Q3/2025", value: 496, text: "lãi 496", at: pct + 10, tone: "ink" },
                { label: "Q3/2026", value: 258, text: "lỗ 258", at: cue("chuyển sang lỗ 258", 38.0), tone: "loss" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="PNJ giải trình quý 3/2026" icon={NotebookPen} at={letter}>
              <NoteLine at={half}>Hai quý gần nhất báo lỗ sau thuế</NoteLine>
              <NoteLine at={cue("8,7", 20.0)}>Biên gộp hợp nhất 8,7% (cùng kỳ 19,8%)</NoteLine>
              <NoteLine at={cue("biến động bất thường", 24.0)}>Do biến động bất thường của giá vàng, cơ cấu sản phẩm</NoteLine>
              <NoteLine at={cue("chi phí tài chính tăng", 29.0)}>Chi phí tài chính tăng do lãi vay</NoteLine>
            </NoteCard>
            <NoteCard label={'"−152%" nói bằng chữ'} icon={CircleCheck} tone="ink" at={pct}>
              <NoteLine at={cue("Khi lãi chuyển sang lỗ", 35.0)}>Từ lãi 496 tỷ chuyển sang lỗ 258 tỷ</NoteLine>
            </NoteCard>
            <div style={{ fontSize: 18, color: BP.muted, fontStyle: "italic", padding: "0 6px" }}>Nguồn: văn bản 674/2026/CV-CTY ngày 29/10/2026 của PNJ</div>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 6. Tóm tắt ----------

const S18: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "Mẫu số", text: "Mẫu số là kỳ so sánh; nói rõ chỉ tiêu, kỳ, phạm vi", icon: Ruler, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Mùa vụ", text: "YoY trước, QoQ sau; lũy kế 12 tháng để bớt nhiễu, không cộng nhầm số lũy kế", icon: CalendarRange, at: cue("Thứ hai", 8.0), tag: "2" },
          { title: "Kỳ gốc nhỏ, âm", text: "Nói bằng số tuyệt đối và chiều thay đổi", icon: TriangleAlert, at: cue("Thứ ba", 17.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const app = cue("Trên app", 14.0);
  const next = cue("Bài sau", 25.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <Stack gap={22}>
            <NoteCard label="Bài thực hành" icon={ClipboardList} at={0}>
              <NoteLine at={4}>Chọn một mã: YoY doanh thu thuần, lợi nhuận thuộc cổ đông công ty mẹ, 4 quý gần nhất</NoteLine>
              <NoteLine at={cue("Nếu quý gốc lỗ", 9.0)}>Quý gốc lỗ hoặc rất nhỏ: so số tuyệt đối, ghi giới hạn</NoteLine>
            </NoteCard>
            <NoteCard label="Bài sau · 2.5" icon={Lightbulb} tone="ink" at={next}>
              <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, lineHeight: 1.25 }}>Chất lượng lợi nhuận</div>
              <NoteLine at={cue("40 tỷ lãi thanh lý", 31.0)}>Trong 272 tỷ có 40 tỷ lãi thanh lý tài sản: phần nào lặp lại?</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={Store} tone="ink" at={app}>
              <AppPath steps={[{ label: "Bài 2.4 · tab Thực hành", at: cue("tab Thực hành", 16.0) }]} />
              <div style={{ fontSize: 22, color: BP.muted, fontWeight: 700, margin: "10px 0" }}>hoặc</div>
              <AppPath
                steps={[
                  { label: "Phân tích cổ phiếu", at: cue("trang Phân tích", 18.5) },
                  { label: "Phân tích cơ bản", at: cue("chọn Phân tích", 20.0) },
                  { label: "Kết quả kinh doanh", at: cue("tab Kết quả", 21.5) },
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

export const Bai24 = bpLesson({
  badge: "Phân tích cơ bản · Bài 2.4",
  parts: {
    scene1: 0,
    scene2: 0,
    scene3: 1,
    scene4: 1,
    scene5: 1,
    scene6: 1,
    scene7: 1,
    scene8: 1,
    scene9: 1,
    scene10: 2,
    scene11: 2,
    scene12: 2,
    scene13: 3,
    scene14: 3,
    scene15: 4,
    scene16: 4,
    scene17: 4,
    scene18: 5,
    scene19: 5,
  },
  host: {
    scene1: [["Bài", "than_thien"], ["Lợi nhuận tăng nhanh", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Công", "nghiem_tuc"], ["Ví dụ", "than_thien"]],
    scene4: [["Trước", "than_thien"], ["Sai một câu", "nghiem_tuc"]],
    scene5: [["Cách", "than_thien"]],
    scene6: [["Cách", "than_thien"], ["QoQ là giảm", "hoai_nghi"], ["Vì thế", "nghiem_tuc"]],
    scene7: [["Cách", "than_thien"], ["Có một bẫy", "nghiem_tuc"]],
    scene8: [["Có", "hoai_nghi"], ["Lúc đó", "nghiem_tuc"]],
    scene9: [["Thêm", "nghiem_tuc"], ["Ví dụ", "than_thien"]],
    scene10: [["Giờ", "vui"], ["Trước khi xem", "than_thien"]],
    scene11: [["Đáp", "vui"], ["Có hai chỗ", "lo_lang"]],
    scene12: [["Lợi", "hoai_nghi"], ["Nếu biên", "nghiem_tuc"]],
    scene13: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene14: [["Đáp", "vui"], ["Nhớ lại", "nghiem_tuc"]],
    scene15: [["Giờ", "than_thien"], ["Lưu ý thêm", "nghiem_tuc"]],
    scene16: [["Năm", "bat_ngo"], ["Giờ nhìn", "hoai_nghi"], ["Với doanh nghiệp", "nghiem_tuc"]],
    scene17: [["Cộng", "than_thien"], ["Nhưng doanh thu", "nghiem_tuc"]],
    scene18: [["Tóm", "nghiem_tuc"]],
    scene19: [["Bài", "than_thien"], ["Bài sau", "vui"]],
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
