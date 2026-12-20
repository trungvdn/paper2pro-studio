import React from "react";
import {
  BookOpen,
  Building2,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Coins,
  FileSearch,
  Handshake,
  Landmark,
  Layers,
  Lightbulb,
  MessageSquareText,
  NotebookPen,
  PieChart,
  Repeat,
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
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, SplitBar, StatCard, StepList } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, RIGHT_W, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 2.5 Chất lượng lợi nhuận, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/2-5.md`, lời đọc `scripts/co-ban/2-5/`, giọng `public/co-ban/2-5/`. Composition `CoBan-2-5`.
 * Chỉ dùng Minh Phát (giả định); số MWG cảnh 17 là báo cáo 2025 đã kiểm toán như bài 2.3.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const LESSONS = [
  { code: "2.1", title: "Doanh thu" },
  { code: "2.2", title: "Giá vốn, biên gộp" },
  { code: "2.3", title: "Chi phí, các tầng lợi nhuận" },
  { code: "2.4", title: "Tăng trưởng" },
  { code: "2.5", title: "Chất lượng lợi nhuận" },
];

const TWO_LAYERS = (at: number, width: number) => (
  <SplitBar
    at={at}
    width={width}
    parts={[
      { pct: 85, label: "232 tỷ thường xuyên" },
      { pct: 15, label: "40 tỷ một lần", tone: "loss" },
    ]}
  />
);

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const split = cue("40 tỷ là lãi thanh lý", 9.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="29,5% có lặp lại không?" />
      <AbsoluteFill>
        <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 10, display: "flex", gap: 36, alignItems: "stretch" }}>
          <StatCard at={cue("29,5", 3.0)} value="+29,5%" label="LN sau thuế Minh Phát" caption="210 → 272 tỷ đồng" width={560} />
          <div style={{ width: 1130 }}>
            <NoteCard label="Thuyết minh · lợi nhuận 272 tỷ" icon={FileSearch} at={split}>
              <div style={{ height: 8 }} />
              {TWO_LAYERS(split, 1050)}
            </NoteCard>
          </div>
        </div>
        <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 380, width: 1320 }}>
          <NoteCard label="Câu hỏi của bài" icon={Repeat} tone="loss" at={cue("Năm sau", 14.0)}>
            <NoteLine at={cue("Năm sau", 14.0)}>Năm sau còn bán tài sản nữa không?</NoteLine>
            <NoteLine at={cue("Nếu không", 17.0)}>Nếu không, mức tăng 29,5% có lặp lại được không?</NoteLine>
          </NoteCard>
        </div>
      </AbsoluteFill>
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
          { title: "Tách hai lớp", text: "Lợi nhuận thường xuyên và phần chỉ có một lần", icon: Layers, at: cue("Một tách", 3.0), tag: "1" },
          { title: "Tìm nguyên nhân", text: "Trong thuyết minh, văn bản giải trình", icon: FileSearch, at: cue("Hai tìm", 8.0), tag: "2" },
          { title: "Đối chiếu dòng tiền", text: "Không vội kết luận", icon: Wallet, at: cue("Ba đối chiếu", 11.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Hai tìm", 8.0)} current={4} lessons={LESSONS} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Lợi nhuận đến từ đâu" />
    <Full gap={26}>
      <ColumnCards
        height={330}
        cards={[
          { title: "Hoạt động cốt lõi", text: "Bán nhiều hơn, biên tốt hơn, chi phí gọn hơn · khả năng lặp lại: cao", icon: Store, at: cue("Một là hoạt động cốt lõi", 3.0), tag: "1" },
          { title: "Chu kỳ ngành", text: "Thuận lợi rồi sẽ đổi chiều · lặp lại: theo chu kỳ", icon: CalendarRange, at: cue("Hai là chu kỳ", 10.0), tag: "2", tone: "ink" },
          { title: "Khoản một lần", text: "Bán mảnh đất, bán khoản đầu tư · lặp lại: thấp", icon: Coins, at: cue("Ba là một khoản", 15.0), tag: "3", tone: "loss" },
        ]}
      />
      <NoteCard label="Hỏi trước" icon={Lightbulb} tone="ink" at={cue("Ba nguồn này", 21.0)}>
        <NoteLine at={cue("nên hãy hỏi", 25.0)}>Lợi nhuận tăng vì sao, trước khi hỏi tăng bao nhiêu</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Đọc nguyên nhân ở đâu" />
    <Full gap={26}>
      <ChipGrid
        cols={2}
        height={120}
        chips={[
          { title: "Văn bản giải trình", text: "Biến động lợi nhuận (như PNJ ở bài 2.4)", icon: NotebookPen, at: cue("Thứ nhất", 3.0) },
          { title: "Thuyết minh", text: "Doanh thu và chi phí", icon: FileSearch, at: cue("Thứ hai", 9.0) },
          { title: "Bộ phận kinh doanh", text: "Mảng nào tăng, mảng nào giảm", icon: PieChart, at: cue("Thứ ba", 12.0) },
          { title: "Báo cáo thường niên", text: "Ban lãnh đạo giải thích kết quả", icon: BookOpen, at: cue("Thứ tư", 17.0) },
        ]}
      />
      <NoteCard label="Thứ tự" icon={Lightbulb} tone="ink" at={cue("Lời giải thích", 22.0)}>
        <NoteLine at={cue("Lời giải thích", 22.0)}>Lời doanh nghiệp là điểm xuất phát, sau đó kiểm tra bằng số</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue, frames }) => {
  const fin = cue("Lãi chuyển nhượng khoản đầu tư", 12.0);
  const rev = cue("Hoàn nhập dự phòng có thể", 16.0);
  const ex = cue("Ví dụ", 22.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Khoản một lần nằm ở đâu" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Khoản một lần có thể nằm ở nhiều dòng"
            column="Ví dụ"
            rowHeight={60}
            at={[4, 8, 12, 16, 20, 24]}
            rows={[
              { label: "Lợi nhuận gộp", total: true },
              { label: "Doanh thu hoạt động tài chính", value: "chuyển nhượng đầu tư", valueAt: fin },
              { label: "Chi phí tài chính", dim: true },
              { label: "Chi phí bán hàng, quản lý", value: "hoàn nhập dự phòng", valueAt: rev },
              { label: "Thu nhập khác", value: "bán tài sản", valueAt: cue("Chúng không chỉ nằm", 9.0) },
              { label: "Lợi nhuận trước thuế", total: true },
            ]}
            highlights={[
              { row: 4, from: cue("Chúng không chỉ nằm", 9.0), to: fin },
              { row: 1, from: fin, to: rev },
              { row: 3, from: rev, to: frames },
            ]}
          />
        }
        right={
          <Swap
            at={ex}
            before={
              <ChipGrid
                cols={1}
                height={76}
                chips={[
                  { title: "Lãi bán tài sản", text: "Thanh lý tài sản cố định", icon: Building2, at: cue("lãi bán tài sản", 2.0) },
                  { title: "Chuyển nhượng", text: "Khoản đầu tư, công ty con", icon: Handshake, at: cue("chuyển nhượng khoản đầu tư hoặc", 3.5) },
                  { title: "Hoàn nhập dự phòng", text: "Làm chi phí năm đó thấp bất thường", icon: Repeat, at: cue("hoàn nhập dự phòng và", 6.0) },
                  { title: "Lãi tỷ giá lớn", text: "Biến động tỷ giá", icon: Landmark, at: cue("lãi tỷ giá lớn", 7.5) },
                ]}
              />
            }
            after={
              <NoteCard label="Ví dụ hoàn nhập dự phòng" icon={Repeat} tone="loss" at={ex}>
                <NoteLine at={ex}>Năm trước: trích lập 30 tỷ cho khoản phải thu khó đòi</NoteLine>
                <NoteLine at={cue("Năm nay khách hàng", 28.0)}>Năm nay khách trả tiền: hoàn nhập, chi phí giảm 30 tỷ</NoteLine>
                <NoteLine at={cue("Lợi nhuận năm nay đẹp hơn", 33.0)}>Lợi nhuận đẹp hơn, năm sau không lặp lại</NoteLine>
              </NoteCard>
            }
          />
        }
      />
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bốn câu hỏi kiểm tra" />
    <Full gap={26}>
      <ChipGrid
        cols={2}
        height={110}
        chips={[
          { title: "Đã thu bằng tiền chưa?", text: "Lãi trên giấy hay tiền đã về", icon: Wallet, at: cue("Đã thu bằng tiền", 3.0) },
          { title: "Năm trước có không?", text: "Khoản tương tự có lặp lại", icon: CalendarRange, at: cue("Năm trước có", 5.0) },
          { title: "Bên liên quan?", text: "Giao dịch với bên liên quan", icon: Handshake, at: cue("bên liên quan không", 7.5) },
          { title: "Ban lãnh đạo nói gì?", text: "Lời giải thích chính thức", icon: MessageSquareText, at: cue("Và ban lãnh đạo", 10.0) },
        ]}
      />
      <NoteCard label="Đọc kỹ hơn khi" icon={TriangleAlert} tone="loss" at={cue("Một khoản lãi lớn", 18.0)}>
        <NoteLine at={cue("Một khoản lãi lớn", 18.0)}>Lãi lớn chưa thu tiền, lại giao dịch với bên liên quan</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => {
  const f = cue("lấy lợi nhuận báo cáo", 4.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Lợi nhuận điều chỉnh" />
      <Full gap={26}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={0}>
          <FormulaLine
            size={30}
            terms={[
              { text: "LN điều chỉnh", kind: "result" },
              { text: "=", kind: "op" },
              { text: "LN báo cáo" },
              { text: "−", kind: "op" },
              { text: "Tác động sau thuế của khoản bất thường" },
            ]}
            at={[cue("lợi nhuận điều chỉnh", 2.5), f, f + 6, cue("trừ đi tác động", 6.0), cue("trừ đi tác động", 6.0) + 6]}
          />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Không phải chỉ tiêu kế toán" icon={TriangleAlert} tone="loss" at={cue("Lưu ý", 10.0)}>
              <NoteLine at={cue("phép phân tích của nhà đầu tư", 12.0)}>Phép phân tích của nhà đầu tư</NoteLine>
              <NoteLine at={cue("Hai người", 17.0)}>Hai người có thể điều chỉnh khác nhau</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Ghi rõ giả định" icon={NotebookPen} at={cue("ghi rõ giả định", 20.0)}>
              <NoteLine at={cue("đã loại khoản nào", 21.5)}>Loại khoản nào, bao nhiêu, lấy số từ đâu</NoteLine>
              <NoteLine at={cue("Ví dụ", 26.0)} bullet="→">
                "Đã loại lãi thanh lý 40 tỷ sau thuế, thuyết minh thu nhập khác, báo cáo 2025"
              </NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const pre = cue("50 tỷ trước thuế", 4.0);
  const wrong = cue("Nếu lấy lợi nhuận sau thuế", 13.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vì sao phải trừ phần sau thuế" />
      <TwoCol
        left={
          <HBars
            title="Khoản lãi thanh lý · tỷ đồng"
            at={pre}
            max={56}
            labelWidth={250}
            barHeight={52}
            bars={[
              { label: "Trước thuế", value: 50, text: "50", at: pre, tone: "ink" },
              { label: "Thuế tăng thêm", value: 10, text: "−10", at: cue("tăng thêm 10", 7.0), tone: "loss" },
              { label: "Góp vào LN sau thuế", value: 40, text: "40", at: cue("chỉ góp 40", 10.0) },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Đúng" icon={CircleCheck} at={cue("chỉ góp 40", 10.0)}>
              <FormulaLine size={26} terms={[{ text: "272 − 40" }, { text: "=", kind: "op" }, { text: "232", kind: "result" }]} at={[cue("chỉ góp 40", 10.0) + 10, cue("chỉ góp 40", 10.0) + 16, cue("chỉ góp 40", 10.0) + 22]} okAt={cue("chỉ góp 40", 10.0) + 34} />
            </NoteCard>
            <NoteCard label="Trừ quá tay" icon={CircleX} tone="loss" at={wrong}>
              <FormulaLine size={26} terms={[{ text: "272 − 50" }, { text: "=", kind: "op" }, { text: "222", kind: "result" }]} at={[wrong, wrong + 6, wrong + 12]} strikeAt={cue("trừ quá tay", 16.0)} />
              <NoteLine at={cue("vì 10 tỷ thuế", 18.0)}>10 tỷ thuế đó vốn đã bị trừ rồi</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => {
  const rev = cue("Ngược lại", 13.0);
  const q = cue("Việc điều chỉnh", 27.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Một lần không có nghĩa là xấu" />
      <Full gap={26}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Vẫn là tiền thật" icon={Coins} at={cue("Một điều quan trọng", 0.5)}>
              <NoteLine at={cue("vẫn là tiền thật", 3.0)}>Khoản không thường xuyên vẫn có giá trị kinh tế</NoteLine>
              <NoteLine at={cue("Bán tài sản không dùng", 6.5)}>Bán tài sản không dùng đến có thể hợp lý</NoteLine>
              <NoteLine at={cue("Có khoản bất thường cũng", 9.5)}>Không tự chứng minh sai phạm</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Năm nào cũng bất thường?" icon={Repeat} tone="loss" at={rev}>
              <NoteLine at={cue("năm nay bán tài sản", 16.0)}>Năm nay bán tài sản, năm sau hoàn nhập dự phòng</NoteLine>
              <NoteLine at={cue("Khi khoản bất thường xuất hiện", 20.0)}>Xem như một phần cách kiếm tiền: có bền không?</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Câu hỏi của phép điều chỉnh" icon={Scale} tone="ink" at={q}>
          <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, lineHeight: 1.3 }}>Hoạt động thường xuyên tạo ra bao nhiêu lợi nhuận?</div>
        </NoteCard>
      </Full>
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const mp = cue("Với Minh Phát năm 2025", 26.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đối chiếu với dòng tiền" />
      <TwoCol
        left={
          <Stack gap={20}>
            <NoteCard label="CFO thấp hơn lợi nhuận một kỳ" icon={Wallet} at={cue("Dòng tiền từ hoạt động", 2.5)}>
              <NoteLine at={cue("chưa đủ để kết luận", 7.0)}>Chưa đủ để kết luận</NoteLine>
              <NoteLine at={cue("Tồn kho tăng theo mùa", 9.5)}>Tồn kho theo mùa, bán chịu, tiến độ dự án có thể giải thích</NoteLine>
            </NoteCard>
            <NoteCard label="Đáng chú ý hơn khi" icon={TriangleAlert} tone="loss" at={cue("Tín hiệu đáng chú ý", 15.0)}>
              <NoteLine at={cue("kéo dài nhiều kỳ", 18.0)}>Chênh lệch kéo dài nhiều kỳ</NoteLine>
              <NoteLine at={cue("không có giải thích", 20.0)}>Không có giải thích thuyết phục</NoteLine>
              <NoteLine at={cue("phải thu tồn kho cũng", 22.5)}>Phải thu, tồn kho cũng tăng bất thường</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <HBars
              title="Minh Phát 2025 · tỷ đồng"
              at={mp}
              max={540}
              labelWidth={170}
              barHeight={44}
              bars={[
                { label: "CFO", value: 500, text: "500", at: cue("CFO là 500", 28.0) },
                { label: "LN sau thuế", value: 272, text: "272", at: cue("cao hơn lợi nhuận sau thuế", 29.5), tone: "ink" },
              ]}
            />
            <StatCard compact width="100%" at={cue("1,84", 32.0)} value="1,84 lần" label="CFO / lợi nhuận sau thuế" />
            <NoteCard label="Chương 3, 4" icon={Lightbulb} tone="ink" at={cue("Nhưng một kỳ", 38.0)}>
              <NoteLine at={cue("Nhưng một kỳ", 38.0)}>Một kỳ chưa nói hết</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Đơn vị: tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { adj: string; g: string; at: number }) => [
  { label: "Lợi nhuận sau thuế 2024", value: "210", valueAt: cue("năm 2024 là 210", 4.0) },
  { label: "Lợi nhuận sau thuế 2025", value: "272", valueAt: cue("năm 2025 là 272", 6.0) },
  { label: "Lãi thanh lý 2025 trước thuế", value: "50", dim: true, valueAt: cue("50 tỷ trước thuế", 9.0) },
  { label: "Lãi thanh lý 2025 sau thuế", value: "(40)", minus: true, valueAt: cue("tức 40 tỷ", 11.0) },
  { label: "Lợi nhuận điều chỉnh 2025", value: ans.adj, total: true, valueAt: ans.at },
  { label: "Tăng trưởng điều chỉnh", value: ans.g, total: true, valueAt: ans.at + 4 },
];

const S11: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính", 17.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tính lợi nhuận điều chỉnh" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={60} rows={mpRows(cue, { adj: "?", g: "?", at: ask })} at={[4, 8, 12, 16, 20, 24]} highlights={[{ row: 4, from: ask, to: frames }, { row: 5, from: ask, to: frames }]} />}
        right={
          <>
            <NoteCard label="Giả định" icon={NotebookPen} at={cue("Giả định năm 2024", 13.0)}>
              <NoteLine at={cue("Giả định năm 2024", 13.0)}>Năm 2024 không có khoản bất thường đáng kể</NoteLine>
            </NoteCard>
            <PauseAndTry at={cue("dừng lại", 21.0)} countFrom={speechFrames + 12} seconds={5} prompt="Lợi nhuận điều chỉnh 2025 và tăng trưởng điều chỉnh?" />
          </>
        }
      />
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const ans = cue("Lợi nhuận điều chỉnh bằng", 0.8);
  const w1 = cue("Chỗ hay nhầm thứ nhất", 15.0);
  const w2 = cue("Chỗ hay nhầm thứ hai", 23.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={60} rows={mpRows(() => -60, { adj: "232", g: "+10,5%", at: ans })} at={[-60]} />}
        right={
          <>
            <NoteCard label="Cách tính đúng" icon={CircleCheck} at={ans}>
              <FormulaLine size={24} terms={[{ text: "272 − 40" }, { text: "=", kind: "op" }, { text: "232", kind: "result" }]} at={[ans, ans + 10, cue("còn 232", 3.0)]} />
              <div style={{ height: 8 }} />
              <FormulaLine size={24} terms={[{ text: "22 ÷ 210" }, { text: "=", kind: "op" }, { text: "10,5%", kind: "result" }]} at={[cue("tăng 22", 6.5), cue("tăng 22", 6.5) + 8, cue("10,5", 8.0)]} okAt={cue("Kiểm tra nhanh", 10.0)} />
            </NoteCard>
            <NoteCard label="Hai chỗ hay nhầm" icon={CircleX} tone="loss" at={w1}>
              <FormulaLine size={22} terms={[{ text: "272 − 50 = 222" }, { text: "→", kind: "op" }, { text: "+5,7%", kind: "result" }]} at={[w1 + 10, cue("5,7", 19.0), cue("5,7", 19.0) + 4]} strikeAt={cue("vì đã trừ quá tay", 21.0)} />
              <NoteLine at={w2}>Quên hỏi năm trước có khoản bất thường không</NoteLine>
              <NoteLine at={cue("Nếu năm trước cũng có", 28.0)} bullet="→">
                Có thì điều chỉnh cả hai năm rồi mới so
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const g = cue("Tăng trưởng báo cáo", 7.0);
  const base = cue("Nói cách khác", 28.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Hai lớp lợi nhuận" />
      <Full gap={18}>
        {TWO_LAYERS(cue("tách làm hai lớp", 2.0), CONTENT.width)}
        <div style={{ display: "flex", gap: 22 }}>
          <div style={{ flex: 1 }}>
            <StatCard compact width="100%" at={g} value="+29,5%" label="Tăng trưởng báo cáo" tone="ink" />
          </div>
          <div style={{ flex: 1 }}>
            <StatCard compact width="100%" at={cue("tăng trưởng điều chỉnh chỉ", 10.0)} value="+10,5%" label="Tăng trưởng điều chỉnh" />
          </div>
          <div style={{ flex: 1 }}>
            <StatCard compact width="100%" at={cue("chậm hơn cả doanh thu", 13.0)} value="+16,7%" label="Doanh thu thuần" tone="ink" />
          </div>
          <div style={{ flex: 1 }}>
            <StatCard compact width="100%" at={cue("Biên lợi nhuận ròng điều chỉnh", 17.0)} value="2,4%" label="Biên ròng điều chỉnh" tone="loss" />
          </div>
        </div>
        <Swap
          at={cue("Đây là câu trả lời", 38.0)}
          before={
            <NoteCard label="Mốc so sánh" icon={Ruler} tone="ink" at={base}>
              <NoteLine at={base}>Không còn khoản thanh lý: mức nền là 232 tỷ, không phải 272 tỷ</NoteLine>
              <NoteLine at={cue("Đây không phải dự báo", 34.0)}>Không phải dự báo, chỉ là đặt đúng mốc so sánh</NoteLine>
            </NoteCard>
          }
          after={
            <NoteCard label="Trả lời câu hỏi bài 2.4" icon={CircleCheck} at={cue("Đây là câu trả lời", 38.0)}>
              <NoteLine at={cue("Đây là câu trả lời", 38.0)}>Phần lớn mức tăng nhanh đến từ khoản một lần</NoteLine>
            </NoteCard>
          }
        />
      </Full>
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Làm mẫu" title="Kết luận theo ba bước" />
    <TwoCol
      left={
        <StepList
          size={30}
          gap={16}
          items={[
            { title: "Quan sát", text: "Lợi nhuận sau thuế +29,5%; điều chỉnh +10,5%", at: cue("Bước một", 2.0) },
            { title: "Bằng chứng", text: "Thuyết minh: lãi thanh lý tài sản 40 tỷ sau thuế", at: cue("Bước hai", 10.0) },
            { title: "Cần kiểm tra", text: "Tồn kho, phải thu cùng +43%, nhanh hơn doanh thu; CFO 500 tỷ > lợi nhuận", at: cue("Bước ba", 16.0) },
          ]}
        />
      }
      right={
        <>
          <HBars
            title="Minh Phát 2025 so với 2024"
            at={cue("tồn kho và phải thu", 19.0)}
            max={48}
            labelWidth={160}
            barHeight={38}
            bars={[
              { label: "Tồn kho", value: 42.9, text: "+43%", at: cue("tồn kho và phải thu", 19.0), tone: "loss" },
              { label: "Phải thu", value: 42.9, text: "+43%", at: cue("tồn kho và phải thu", 19.0) + 8, tone: "loss" },
              { label: "Doanh thu", value: 16.7, text: "+16,7%", at: cue("nhanh hơn doanh thu", 23.0), tone: "ink" },
            ]}
          />
          <NoteCard label="Chưa kết luận" icon={Scale} tone="ink" at={cue("Ở bước này", 32.0)}>
            <NoteLine at={cue("Chương 3 sẽ kiểm tra", 30.0)}>Chương 3 kiểm tra tiếp</NoteLine>
            <NoteLine at={cue("Ở bước này", 32.0)}>Không kết luận công ty có vấn đề</NoteLine>
          </NoteCard>
        </>
      }
    />
  </>
);

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Lợi nhuận báo cáo tăng 29,5%, trong đó có khoản lãi thanh lý tài sản một lần. Bước phân tích phù hợp nhất?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Coi toàn bộ mức tăng sẽ lặp lại", at: cue("A coi", 11.0), why: "Bỏ qua chuyện khoản đó không lặp lại" },
  { key: "B", text: "Kết luận doanh nghiệp gian lận", at: cue("B kết luận", 14.0), why: "Đi quá bằng chứng" },
  { key: "C", text: "Đọc thuyết minh, ước tính ảnh hưởng sau thuế, so lợi nhuận điều chỉnh", at: cue("C đọc", 16.5), why: "Tìm nguồn gốc, quy mô, trình bày rõ phép điều chỉnh" },
  { key: "D", text: "Bỏ qua báo cáo, chỉ xem giá cổ phiếu", at: cue("D bỏ qua", 22.0), why: "Bỏ qua đúng nơi có câu trả lời" },
];

const S15: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="C" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S16: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        dense
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="C"
        revealAt={cue("Đáp án là C", 0.2)}
        whyAt={{ C: cue("tìm nguồn gốc", 1.5), A: cue("A sai", 7.0), B: cue("B đi quá", 10.0), D: cue("D bỏ qua", 14.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S17: SceneRenderer = ({ cue }) => {
  const mwg = cue("Ở Thế Giới Di Động", 6.0);
  const mp = cue("Ở Minh Phát", 17.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Đo độ lớn trước khi điều chỉnh" />
      <TwoCol
        left={
          <Stack gap={20}>
            <HBars
              title="Khoản khác / lợi nhuận trước thuế"
              at={mwg}
              max={16}
              labelWidth={300}
              barHeight={50}
              footer="MWG: BCTC hợp nhất 2025 đã kiểm toán (EY Việt Nam), lỗ khác 31 / 8.633 tỷ. Minh Phát: giả định, 50 / 340 tỷ."
              bars={[
                { label: "MWG 2025", value: 0.36, text: "≈ 0,4%", at: cue("0,4", 13.0), tone: "ink" },
                { label: "Minh Phát 2025", value: 14.7, text: "≈ 15%", at: cue("khoảng 15", 21.0), tone: "loss" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="MWG" icon={Building2} tone="ink" at={mwg}>
              <NoteLine at={cue("lỗ 31", 9.0)}>Lỗ khác 31 tỷ trên 8.633 tỷ: không đổi bức tranh</NoteLine>
            </NoteCard>
            <NoteCard label="Minh Phát" icon={Store} tone="loss" at={mp}>
              <NoteLine at={mp}>Lãi thanh lý 50 tỷ trên 340 tỷ: đủ lớn để tách riêng</NoteLine>
            </NoteCard>
            <NoteCard label="Không có ngưỡng cố định" icon={Ruler} at={cue("Không có ngưỡng", 24.0)}>
              <NoteLine at={cue("Điều quan trọng", 26.0)}>Có làm đổi kết luận không? Có thì tách riêng, ghi rõ</NoteLine>
            </NoteCard>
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
          { title: "Hỏi vì sao", text: "Đọc thuyết minh và văn bản giải trình", icon: FileSearch, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Trừ phần sau thuế", text: "Ghi rõ giả định; lợi nhuận điều chỉnh không phải chỉ tiêu kế toán", icon: Sigma, at: cue("Thứ hai", 7.0), tag: "2" },
          { title: "Đối chiếu dòng tiền", text: "Cùng phải thu, tồn kho; một kỳ lệch chưa đủ kết luận", icon: Wallet, at: cue("Thứ ba", 14.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const rows = ["Doanh thu thuần", "Tăng trưởng doanh thu", "Lợi nhuận gộp", "Biên gộp", "Lợi nhuận sau thuế", "Phần công ty mẹ", "Khoản bất thường"];
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Bài tổng kết chương 2" />
      <TwoCol
        left={
          <ReportCard
            title="Bảng 3 năm"
            subtitle="Một doanh nghiệp bạn chọn · ghi nguồn, kỳ, đơn vị, hợp nhất hay riêng"
            column="Năm 1 · Năm 2 · Năm 3"
            rowHeight={48}
            at={rows.map((_, i) => cue("lập bảng 3 năm", 3.0) + i * 6)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <StepList
              size={26}
              gap={12}
              items={[
                { title: "Quan sát", text: "Số liệu thấy được", at: cue("quan sát", 22.0) },
                { title: "Bằng chứng", text: "Nguyên nhân có nguồn", at: cue("bằng chứng", 23.5) },
                { title: "Cần kiểm tra", text: "Giả thuyết còn mở", at: cue("điều còn cần kiểm tra", 25.0) },
              ]}
            />
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 33.0)}>
              <AppPath steps={[{ label: "Bài 2.5 · tab Thực hành", at: cue("tab Thực hành", 35.0) }]} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S20: SceneRenderer = ({ cue }) => {
  const next = cue("Chương 3", 9.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Chương 2 và chương sau" />
      <Full gap={28}>
        <LessonStrip at={cue("Vậy là chương 2", 0.5)} current={-1} lessons={LESSONS.map((l) => ({ ...l, title: `✓ ${l.title}` }))} />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1.4 }}>
            <NoteCard label="Chương 3 · Bảng cân đối kế toán" icon={Landmark} tone="ink" at={next}>
              <NoteLine at={cue("Tồn kho 2.000", 13.0)}>Tồn kho 2.000 tỷ, phải thu 1.000 tỷ của Minh Phát nằm ở đó</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1, width: RIGHT_W }}>
            <NoteCard label="Hẹn gặp" icon={TrendingUp} at={cue("Hẹn gặp", 19.0)}>
              <NoteLine at={cue("Hẹn gặp", 19.0)}>Hẹn gặp bạn ở chương 3</NoteLine>
            </NoteCard>
          </div>
        </div>
        <Disclaimer at={next} />
      </Full>
    </>
  );
};

export const Bai25 = bpLesson({
  badge: "Phân tích cơ bản · Bài 2.5",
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
    scene10: 1,
    scene11: 2,
    scene12: 2,
    scene13: 2,
    scene14: 2,
    scene15: 3,
    scene16: 3,
    scene17: 4,
    scene18: 5,
    scene19: 5,
    scene20: 5,
  },
  host: {
    scene1: [["Bài", "than_thien"], ["Năm sau", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Lợi", "than_thien"], ["Ba nguồn này", "nghiem_tuc"]],
    scene4: [["Đọc", "than_thien"]],
    scene5: [["Các", "nghiem_tuc"], ["Ví dụ", "than_thien"]],
    scene6: [["Với", "nghiem_tuc"], ["Một khoản lãi lớn", "hoai_nghi"]],
    scene7: [["Sau", "than_thien"], ["Lưu ý", "nghiem_tuc"]],
    scene8: [["Vì", "hoai_nghi"], ["Vậy nó", "than_thien"]],
    scene9: [["Một", "than_thien"], ["Ngược lại", "nghiem_tuc"]],
    scene10: [["Cuối", "nghiem_tuc"], ["Với Minh Phát", "than_thien"]],
    scene11: [["Giờ", "vui"], ["Trước khi xem", "than_thien"]],
    scene12: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene13: [["Giờ", "than_thien"], ["nhưng tăng trưởng", "bat_ngo"], ["Nói cách khác", "nghiem_tuc"]],
    scene14: [["Giờ", "nghiem_tuc"]],
    scene15: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene16: [["Đáp", "vui"], ["Phân tích tốt", "than_thien"]],
    scene17: [["Không", "nghiem_tuc"], ["Không có ngưỡng", "than_thien"]],
    scene18: [["Tóm", "nghiem_tuc"]],
    scene19: [["Bài", "than_thien"]],
    scene20: [["Vậy", "than_thien"], ["Hẹn gặp", "vui"]],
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
    scene20: S20,
  },
});
