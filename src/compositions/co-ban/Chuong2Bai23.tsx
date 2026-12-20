import React from "react";
import {
  Briefcase,
  Building2,
  CircleCheck,
  CircleX,
  ClipboardList,
  FileSearch,
  Gavel,
  HelpCircle,
  Landmark,
  Layers,
  Lightbulb,
  Megaphone,
  NotebookPen,
  Percent,
  Receipt,
  Scale,
  Sigma,
  Store,
  TriangleAlert,
  Users,
} from "lucide-react";
import { AbsoluteFill } from "remotion";
import { BP, BpTitle, CONTENT, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard, ReportRow, Swap } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, SplitBar, StatCard, StepList, Waterfall } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, REPORT_W, RIGHT_W, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 2.3 Chi phí, lợi nhuận hoạt động và lợi nhuận sau thuế, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/2-3.md`, lời đọc `scripts/co-ban/2-3/`, giọng `public/co-ban/2-3/`. Composition `CoBan-2-3`.
 * Số MWG: báo cáo hợp nhất 2025 đã kiểm toán (nguồn ghi trong dàn ý).
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const LOSS_TINT = "rgba(194,65,12,0.14)";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="1.960 tỷ đi đâu?" />
    <AbsoluteFill>
      <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 20, display: "flex", alignItems: "center", gap: 40 }}>
        <StatCard at={cue("1.960", 2.0)} value="1.960" label="Lợi nhuận gộp 2025" caption="20 đồng / 100 đồng doanh thu thuần" width={620} />
        <div style={{ fontFamily: BP.serif, fontSize: 90, fontWeight: 700, color: BP.loss }}>→</div>
        <StatCard at={cue("272", 9.0)} value="272" label="Lợi nhuận sau thuế 2025" caption="Chưa tới 3 đồng" tone="ink" width={620} />
      </div>
      <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 380, width: CONTENT.width }}>
        <NoteCard label="Minh Phát · tỷ đồng" icon={HelpCircle} tone="loss" at={cue("gần 1.700", 13.0)}>
          <NoteLine at={cue("gần 1.700", 13.0)}>Gần 1.700 tỷ đồng đã đi đâu? Lần theo từng tầng</NoteLine>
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
          { title: "Lần theo các tầng", text: "Từ lợi nhuận gộp xuống lợi nhuận sau thuế", icon: Layers, at: cue("Một lần", 3.0), tag: "1" },
          { title: "Tách phần công ty mẹ", text: "Lợi nhuận cả tập đoàn và phần thuộc cổ đông công ty mẹ", icon: Building2, at: cue("Hai tách", 7.0), tag: "2" },
          { title: "Biên ròng", text: "Tính và ghi rõ dùng dòng lợi nhuận nào", icon: Percent, at: cue("Ba tính", 11.0), tag: "3" },
        ]}
      />
      <LessonStrip
        at={cue("Đây là bài thứ ba", 16.0)}
        current={2}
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
    <BpTitle kicker="Khái niệm" title="Bản đồ các tầng lợi nhuận" />
    <TwoCol
      left={
        <StepList
          size={32}
          gap={16}
          items={[
            { title: "Lợi nhuận gộp", text: "Doanh thu thuần − giá vốn (bài 2.2)", at: cue("Tầng thứ nhất", 4.0) },
            { title: "Lợi nhuận thuần từ hoạt động kinh doanh", text: "− chi phí bán hàng, quản lý, tài chính; + doanh thu tài chính", at: cue("Tầng thứ hai", 8.0) },
            { title: "Lợi nhuận trước thuế", text: "+ thu nhập khác − chi phí khác", at: cue("Tầng thứ ba", 12.0) },
            { title: "Lợi nhuận sau thuế", text: "− chi phí thuế thu nhập doanh nghiệp", at: cue("Tầng thứ tư", 15.0) },
          ]}
        />
      }
      right={
        <NoteCard label="Cách đọc" icon={Lightbulb} tone="ink" at={cue("Mỗi lần đi xuống", 18.0)}>
          <NoteLine at={cue("Mỗi lần đi xuống", 18.0)}>Mỗi tầng trừ thêm một nhóm chi phí</NoteLine>
          <NoteLine at={cue("Giờ ta đi", 22.0)}>Đi từng tầng, từ trên xuống</NoteLine>
        </NoteCard>
      }
    />
  </>
);

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Chi phí bán hàng và chi phí quản lý" />
    <Full gap={26}>
      <ColumnCards
        height={330}
        cards={[
          { title: "Chi phí bán hàng", text: "Lương nhân viên bán hàng · thuê cửa hàng · vận chuyển · quảng cáo · khuyến mãi", icon: Megaphone, at: cue("Chi phí bán hàng gồm", 5.0) },
          { title: "Chi phí quản lý doanh nghiệp", text: "Văn phòng · lương ban điều hành · kế toán · nhân sự", icon: Briefcase, at: cue("Chi phí quản lý doanh nghiệp gồm", 13.0), tone: "ink" },
        ]}
      />
      <NoteCard label="Nhà bán lẻ" icon={Store} tone="ink" at={cue("Với nhà bán lẻ", 20.0)}>
        <NoteLine at={cue("Với nhà bán lẻ", 20.0)}>Hàng nghìn cửa hàng: chi phí bán hàng thường rất lớn (xem MWG cuối bài)</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue, frames }) => {
  const plus = cue("được cộng vào", 9.0);
  const minus = cue("bị trừ ra", 11.0);
  const most = cue("Lãi vay thường", 12.5);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Doanh thu và chi phí tài chính" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Bản rút gọn"
            column="Kỳ này"
            at={[4, 8, 12, 16, 20, 24]}
            rows={[
              { label: "Lợi nhuận gộp", total: true },
              { label: "Doanh thu hoạt động tài chính" },
              { label: "Chi phí tài chính" },
              { label: "   trong đó: chi phí lãi vay" },
              { label: "Chi phí bán hàng", dim: true },
              { label: "Chi phí quản lý doanh nghiệp", dim: true },
            ]}
            highlights={[
              { row: 1, from: cue("Doanh thu tài chính", 3.0), to: minus },
              { row: 2, from: minus, to: frames, color: LOSS_TINT },
              { row: 3, from: cue("xem dòng", 24.0), to: frames },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Doanh thu tài chính · cộng vào" icon={Landmark} at={plus}>
              <NoteLine at={plus}>Lãi tiền gửi, cổ tức, lãi tỷ giá (bài 2.1)</NoteLine>
            </NoteCard>
            <NoteCard label="Chi phí tài chính · trừ ra" icon={Receipt} tone="loss" at={minus}>
              <NoteLine at={most}>Lãi vay thường là phần lớn, nhưng không phải toàn bộ</NoteLine>
              <NoteLine at={cue("Chi phí tài chính còn có", 16.5)}>Còn lỗ tỷ giá, dự phòng đầu tư...</NoteLine>
              <NoteLine at={cue("Muốn biết lãi vay", 21.5)} bullet="→">
                Lãi vay: dòng "trong đó: chi phí lãi vay" hoặc thuyết minh
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const f = cue("bằng lợi nhuận gộp", 5.5);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Lợi nhuận thuần từ hoạt động kinh doanh" />
      <Full gap={26}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={0}>
          <FormulaLine
            size={30}
            terms={[
              { text: "LN hoạt động kinh doanh", kind: "result" },
              { text: "=", kind: "op" },
              { text: "LN gộp" },
              { text: "+", kind: "op" },
              { text: "DT tài chính" },
              { text: "−", kind: "op" },
              { text: "CP tài chính" },
              { text: "−", kind: "op" },
              { text: "CP bán hàng" },
              { text: "−", kind: "op" },
              { text: "CP quản lý" },
            ]}
            at={[cue("ta có tầng thứ hai", 2.5), f, f, cue("cộng doanh thu tài chính", 7.0), cue("cộng doanh thu tài chính", 7.0) + 4, cue("trừ chi phí tài chính", 8.5), cue("trừ chi phí tài chính", 8.5) + 4, cue("trừ chi phí bán hàng", 10.0), cue("trừ chi phí bán hàng", 10.0) + 4, cue("trừ chi phí quản lý", 11.5), cue("trừ chi phí quản lý", 11.5) + 4]}
          />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Có thể có thêm dòng" icon={Layers} at={cue("Một số báo cáo", 14.5)}>
              <NoteLine at={cue("liên doanh", 17.0)}>Lãi, lỗ trong công ty liên doanh, liên kết</NoteLine>
              <NoteLine at={cue("bất động sản đầu tư", 20.0)}>Lãi, lỗ bán bất động sản đầu tư</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Không khớp?" icon={FileSearch} tone="loss" at={cue("Tên dòng", 22.0)}>
              <NoteLine at={cue("Tên dòng", 22.0)}>Tên dòng khác nhau giữa các doanh nghiệp</NoteLine>
              <NoteLine at={cue("Nếu tự cộng trừ", 25.0)}>Đọc thuyết minh, tìm dòng còn thiếu</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Thu nhập khác, chi phí khác" />
    <Full gap={24}>
      <ChipGrid
        cols={3}
        height={120}
        chips={[
          { title: "Thanh lý tài sản", text: "Lãi khi bán tài sản cũ", icon: Building2, at: cue("thanh lý tài sản", 6.0) },
          { title: "Phạt hợp đồng", text: "Tiền phạt nhận được hoặc phải trả", icon: Gavel, at: cue("tiền phạt hợp đồng", 8.0) },
          { title: "Bồi thường", text: "Một khoản bồi thường", icon: Scale, at: cue("một khoản bồi thường", 9.5) },
        ]}
      />
      <NoteCard label="Công thức" icon={Sigma} tone="ink" at={cue("Lợi nhuận trước thuế bằng", 11.0)}>
        <FormulaLine
          size={30}
          terms={[{ text: "LN trước thuế", kind: "result" }, { text: "=", kind: "op" }, { text: "LN hoạt động kinh doanh" }, { text: "+", kind: "op" }, { text: "Thu nhập khác" }, { text: "−", kind: "op" }, { text: "Chi phí khác" }]}
          at={[cue("Lợi nhuận trước thuế bằng", 11.0), cue("Lợi nhuận trước thuế bằng", 11.0) + 6, cue("Lợi nhuận trước thuế bằng", 11.0) + 12, cue("cộng thu nhập khác", 15.0), cue("cộng thu nhập khác", 15.0) + 4, cue("trừ chi phí khác", 16.5), cue("trừ chi phí khác", 16.5) + 4]}
        />
      </NoteCard>
      <NoteCard label="Bài 2.5" icon={Lightbulb} at={cue("Các khoản này", 18.5)}>
        <NoteLine at={cue("Các khoản này", 18.5)}>Thường không lặp lại năm nào cũng có</NoteLine>
        <NoteLine at={cue("Ở bài 2.5", 22.0)}>Tách ra khi đánh giá chất lượng lợi nhuận</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => {
  const law = cue("Theo Luật", 22.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Thuế: đừng mặc định 20%" />
      <TwoCol
        left={
          <Stack gap={20}>
            <NoteCard label="Công thức" icon={Sigma} tone="ink" at={0}>
              <FormulaLine size={28} terms={[{ text: "LN sau thuế", kind: "result" }, { text: "=", kind: "op" }, { text: "LN trước thuế" }, { text: "−", kind: "op" }, { text: "Chi phí thuế" }]} at={[2, 8, 14, cue("trừ chi phí thuế", 3.5), cue("trừ chi phí thuế", 3.5) + 4]} />
            </NoteCard>
            <NoteCard label="Chi phí thuế trên báo cáo" icon={Receipt} at={cue("Chi phí thuế trên báo cáo", 6.5)}>
              <NoteLine at={cue("là chi phí kế toán", 8.0)}>Chi phí kế toán: thuế hiện hành ± thuế hoãn lại</NoteLine>
              <NoteLine at={cue("Đừng mặc định", 12.0)} bullet="!">
                <span style={{ color: BP.loss }}>Không mặc định bằng 20% lợi nhuận trước thuế</span>
              </NoteLine>
              <NoteLine at={cue("Thu nhập tính thuế", 17.0)}>Thu nhập tính thuế có điều chỉnh, có thể có ưu đãi</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={law} value="20%" label="Thuế suất phổ thông" tone="ink" />
            <div style={{ display: "flex", gap: 18 }}>
              <StatCard compact width="100%" at={cue("mức 15", 27.0)} value="15%" label="Đủ điều kiện" />
              <StatCard compact width="100%" at={cue("17 phần trăm", 28.0)} value="17%" label="Đủ điều kiện" />
            </div>
            <div style={{ fontSize: 20, color: BP.muted, fontStyle: "italic", padding: "0 6px" }}>Luật Thuế thu nhập doanh nghiệp 2025 (xaydungchinhsach.chinhphu.vn)</div>
          </>
        }
      />
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => {
  const split = cue("chia làm hai phần", 14.0);
  const eps = cue("Nhà đầu tư mua", 21.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Cổ đông công ty mẹ và cổ đông không kiểm soát" />
      <Full gap={26}>
        <NoteCard label="Ví dụ: công ty mẹ sở hữu 80% công ty con" icon={Building2} at={cue("Giả sử", 5.0)}>
          <div style={{ height: 8 }} />
          <SplitBar
            at={cue("80 phần trăm", 6.0)}
            width={CONTENT.width - 80}
            parts={[
              { pct: 80, label: "Cổ đông công ty mẹ" },
              { pct: 20, label: "Cổ đông không kiểm soát", tone: "ink" },
            ]}
          />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Lợi nhuận sau thuế hợp nhất" icon={Users} tone="ink" at={split}>
              <NoteLine at={split}>Phần thuộc cổ đông công ty mẹ</NoteLine>
              <NoteLine at={split + 20}>Phần thuộc cổ đông không kiểm soát</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Tính EPS · chương 5" icon={Sigma} at={eps}>
              <NoteLine at={cue("phải dùng phần", 25.0)}>Dùng phần thuộc cổ đông công ty mẹ</NoteLine>
              <NoteLine at={cue("chia cho số cổ phiếu", 28.0)}>Chia số cổ phiếu bình quân gia quyền trong kỳ</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Biên lợi nhuận ròng" />
      <Full gap={30}>
        <FormulaLine
          size={36}
          terms={[{ text: "Biên ròng", kind: "result" }, { text: "=", kind: "op" }, { text: "LN sau thuế" }, { text: "÷", kind: "op" }, { text: "Doanh thu thuần" }, { text: "× 100%", kind: "op" }]}
          at={[cue("biên lợi nhuận ròng", 1.5), cue("bằng lợi nhuận sau thuế", 2.5), cue("bằng lợi nhuận sau thuế", 2.5) + 6, cue("chia cho", 4.0), cue("chia cho", 4.0) + 6, cue("nhân 100", 5.5)]}
        />
        <NoteCard label="Ý nghĩa" icon={Lightbulb} at={cue("Biên ròng cho biết", 7.0)}>
          <NoteLine at={cue("Biên ròng cho biết", 7.0)}>Cứ 100 đồng doanh thu thuần, cuối cùng còn bao nhiêu đồng lợi nhuận</NoteLine>
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <StatCard compact width="100%" at={cue("lợi nhuận hợp nhất", 13.0)} value="Hợp nhất" label="Cách 1" tone="ink" />
          </div>
          <div style={{ flex: 1 }}>
            <StatCard compact width="100%" at={cue("phần thuộc cổ đông công ty mẹ", 15.0)} value="Công ty mẹ" label="Cách 2" />
          </div>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Ghi rõ dòng nào" icon={TriangleAlert} tone="loss" at={cue("Hai cách cho ra", 18.0)}>
              <NoteLine at={cue("Hai cách cho ra", 18.0)}>Hai cách, hai con số khác nhau</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const REPORT_MP = { title: "Báo cáo kết quả kinh doanh", subtitle: "Công ty Minh Phát (giả định) · đơn vị: tỷ đồng", column: "Năm 2025" };

const mpRows = (cue: Cue, op: { value: string; at: number }): ReportRow[] => [
  { label: "Lợi nhuận gộp", value: "1.960", total: true, valueAt: cue("1.960", 6.0) },
  { label: "Doanh thu hoạt động tài chính", value: "120", valueAt: cue("120", 8.5) },
  { label: "Chi phí tài chính", value: "(280)", minus: true, valueAt: cue("280", 11.0) },
  { label: "Chi phí bán hàng", value: "(1.000)", minus: true, valueAt: cue("1.000", 13.5) },
  { label: "Chi phí quản lý doanh nghiệp", value: "(500)", minus: true, valueAt: cue("500", 16.0) },
  { label: "Lợi nhuận thuần từ hoạt động kinh doanh", value: op.value, total: true, valueAt: op.at },
];

const S11: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính", 18.0);
  const stop = cue("dừng lại", 22.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tính lợi nhuận thuần từ hoạt động kinh doanh" />
      <TwoCol
        left={<ReportCard {...REPORT_MP} rowHeight={60} rows={mpRows(cue, { value: "?", at: ask })} at={[4, 8, 12, 16, 20, 24]} highlights={[{ row: 5, from: ask, to: frames }]} />}
        right={
          <>
            <NoteCard label="Đề bài" icon={Store} at={cue("Minh Phát", 2.5)}>
              <NoteLine at={cue("Minh Phát", 2.5)}>Chuỗi bán lẻ giả định, tỷ đồng, năm 2025</NoteLine>
              <NoteLine at={ask}>Tính lợi nhuận thuần từ hoạt động kinh doanh</NoteLine>
            </NoteCard>
            <PauseAndTry at={stop} countFrom={speechFrames + 12} seconds={5} prompt="Lợi nhuận thuần từ hoạt động kinh doanh là bao nhiêu?" />
          </>
        }
      />
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const ans = cue("Đáp án là 300", 0.3);
  const w1 = cue("Một quên", 9.0);
  const w2 = cue("Hai cộng", 12.5);
  const w3 = cue("Ba cộng", 19.0);
  const rule = cue("Hãy đi đúng", 23.0);
  const wrong = (at: number, terms: string[], result: string, strikeAt: number, why: string) => (
    <div style={{ marginBottom: 10 }}>
      <FormulaLine size={24} terms={[{ text: terms.join(" ") }, { text: "=", kind: "op" }, { text: result, kind: "result" }]} at={[at, at + 6, at + 12]} strikeAt={strikeAt} />
      <div style={{ fontSize: 21, color: BP.loss, fontWeight: 700, marginTop: 4 }}>{why}</div>
    </div>
  );
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={<ReportCard {...REPORT_MP} rowHeight={60} rows={mpRows(() => -60, { value: "300", at: ans })} at={[-60]} highlights={[{ row: 5, from: ans, to: w1 }]} />}
        right={
          <>
            <NoteCard label="Cách tính đúng" icon={CircleCheck} at={ans}>
              <FormulaLine size={26} terms={[{ text: "1.960 + 120 − 280 − 1.000 − 500" }, { text: "=", kind: "op" }, { text: "300", kind: "result" }]} at={[ans, ans + 30, ans + 36]} okAt={ans + 50} />
            </NoteCard>
            <Swap
              at={rule}
              before={
                <NoteCard label="Ba cách tính hay nhầm" icon={CircleX} tone="loss" at={w1}>
                  {wrong(w1, ["quên +120"], "180", w1 + 40, "Quên cộng doanh thu tài chính")}
                  {wrong(w2, ["+65 − 25"], "340", w2 + 60, "Đó là lợi nhuận trước thuế, tầng sau")}
                  {wrong(w3, ["+68 thuế"], "408", w3 + 30, "Thuế phải trừ, không cộng")}
                </NoteCard>
              }
              after={
                <NoteCard label="Nhớ" icon={ClipboardList} tone="ink" at={rule}>
                  <NoteLine at={rule}>Đi đúng thứ tự từng tầng</NoteLine>
                  <NoteLine at={cue("chỉ cộng trừ", 25.0)}>Chỉ cộng trừ những dòng thuộc tầng đó</NoteLine>
                </NoteCard>
              }
            />
          </>
        }
      />
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const other = cue("cộng thu nhập khác", 3.0);
  const tax = cue("Trừ chi phí thuế", 8.0);
  const nci = cue("Trong 272", 15.0);
  const per = cue("Tính trên 100 đồng", 22.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đi hết các tầng của Minh Phát" />
      <TwoCol
        left={
          <Waterfall
            at={0}
            width={REPORT_W}
            height={310}
            max={2200}
            title="Minh Phát 2025 · tỷ đồng"
            steps={[
              { label: "LN gộp", value: 1960, kind: "total", at: 4 },
              { label: "DT tài chính", value: 120, kind: "plus", at: 10 },
              { label: "CP tài chính", value: 280, kind: "minus", at: 14 },
              { label: "CP bán hàng", value: 1000, kind: "minus", at: 18 },
              { label: "CP quản lý", value: 500, kind: "minus", at: 22 },
              { label: "LN hoạt động", value: 300, kind: "total", at: 28 },
              { label: "Khác (+65 −25)", value: 40, kind: "plus", at: other, text: "+40" },
              { label: "LN trước thuế", value: 340, kind: "total", at: cue("ra lợi nhuận trước thuế", 5.5) },
              { label: "Thuế", value: 68, kind: "minus", at: tax },
              { label: "LN sau thuế", value: 272, kind: "total", at: cue("ra lợi nhuận sau thuế", 9.5) },
              { label: "Không kiểm soát", value: 25, kind: "minus", at: nci },
              { label: "Công ty mẹ", value: 247, kind: "total", at: cue("247", 19.0) },
            ]}
          />
        }
        right={
          <>
            <HBars
              title="Trên 100 đồng doanh thu thuần"
              at={per}
              max={22}
              labelWidth={190}
              barHeight={40}
              bars={[
                { label: "LN gộp", value: 20, text: "20", at: cue("còn 20 đồng", 24.0), tone: "ink" },
                { label: "LN hoạt động", value: 3.1, text: "3,1", at: cue("lợi nhuận hoạt động kinh doanh", 26.0) },
                { label: "LN sau thuế", value: 2.8, text: "2,8", at: cue("cuối cùng", 28.0) },
              ]}
            />
            <NoteCard label="Lưu ý" icon={TriangleAlert} tone="loss" at={cue("Con số 68", 11.5)}>
              <NoteLine at={cue("Con số 68", 11.5)}>Thuế 68 chỉ là số minh họa</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Muốn tính EPS của Minh Phát năm 2025, bạn lấy dòng lợi nhuận nào?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "340 tỷ", at: cue("A 340", 8.0), why: "Lợi nhuận trước thuế" },
  { key: "B", text: "272 tỷ", at: cue("B 272", 9.5), why: "Hợp nhất, còn gồm 25 tỷ của cổ đông không kiểm soát" },
  { key: "C", text: "247 tỷ", at: cue("C 247", 11.0), why: "Phần thuộc cổ đông công ty mẹ" },
  { key: "D", text: "300 tỷ", at: cue("D 300", 12.5), why: "Lợi nhuận từ hoạt động kinh doanh" },
];

const S14: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="C" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S15: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        dense
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="C"
        revealAt={cue("Đáp án là C", 0.2)}
        whyAt={{ C: cue("phần lợi nhuận thuộc", 2.5), A: cue("A sai", 6.0), D: cue("D sai", 9.0), B: cue("B là", 12.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const MWG_SOURCE = "Nguồn: BCTC hợp nhất 2025 đã kiểm toán (EY Việt Nam), báo cáo thường niên 2025 của MWG, tr. 83–84";

const S16: SceneRenderer = ({ cue, frames }) => {
  const gp = cue("31.002", 9.0);
  const fi = cue("3.107", 11.0);
  const fc = cue("1.543", 13.0);
  const jv = cue("24 tỷ", 15.0);
  const sell = cue("19.331", 17.5);
  const adm = cue("4.596", 19.5);
  const op = cue("8.664", 23.0);
  const oth = cue("lỗ 31", 25.0);
  const pbt = cue("8.633", 27.5);
  const pat = cue("7.073", 30.0);
  const look = cue("Để ý dòng", 38.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Các tầng lợi nhuận của MWG" />
      <TwoCol
        left={
          <ReportCard
            title="Kết quả kinh doanh hợp nhất 2025"
            subtitle="CTCP Đầu tư Thế Giới Di Động (MWG) · đơn vị: tỷ đồng"
            column="Năm 2025"
            rowHeight={38}
            footer={MWG_SOURCE}
            at={[2, 4, 6, 8, 10, 12, 14, 16, 18, 20]}
            rows={[
              { label: "Lợi nhuận gộp", value: "31.002", total: true, valueAt: gp },
              { label: "Doanh thu hoạt động tài chính", value: "3.107", valueAt: fi },
              { label: "Chi phí tài chính", value: "(1.543)", minus: true, valueAt: fc },
              { label: "Lãi trong công ty liên doanh", value: "24", valueAt: jv },
              { label: "Chi phí bán hàng", value: "(19.331)", minus: true, valueAt: sell },
              { label: "Chi phí quản lý doanh nghiệp", value: "(4.596)", minus: true, valueAt: adm },
              { label: "Lợi nhuận thuần từ hoạt động kinh doanh", value: "8.664", total: true, valueAt: op },
              { label: "Lợi nhuận khác", value: "(31)", minus: true, valueAt: oth },
              { label: "Lợi nhuận trước thuế", value: "8.633", total: true, valueAt: pbt },
              { label: "Lợi nhuận sau thuế", value: "7.073", total: true, valueAt: pat },
            ]}
            highlights={[
              { row: 0, from: gp, to: fi },
              { row: 1, from: fi, to: fc },
              { row: 2, from: fc, to: jv },
              { row: 3, from: jv, to: sell },
              { row: 4, from: sell, to: adm },
              { row: 5, from: adm, to: op },
              { row: 6, from: op, to: oth },
              { row: 7, from: oth, to: pbt },
              { row: 8, from: pbt, to: pat },
              { row: 9, from: pat, to: look },
              { row: 3, from: look, to: frames },
            ]}
          />
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("7.034", 32.0)} value="7.034" label="Thuộc cổ đông công ty mẹ" />
            <StatCard compact width="100%" at={cue("chỉ 39", 35.0)} value="39" label="Thuộc cổ đông không kiểm soát" tone="ink" />
            <NoteCard label="Dòng thêm" icon={Layers} tone="loss" at={look}>
              <NoteLine at={look}>Lãi trong công ty liên doanh: công thức chung không có</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => {
  const why = cue("Vì sao chi phí bán hàng giảm", 27.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Chi phí bán hàng ăn phần lớn biên gộp" />
      <TwoCol
        left={
          <Stack gap={20}>
            <HBars
              title="MWG 2025 · trên 100 đồng doanh thu thuần"
              at={cue("Giờ tính", 0.5)}
              max={21}
              labelWidth={230}
              barHeight={40}
              bars={[
                { label: "LN gộp", value: 19.9, text: "19,9", at: cue("19,9", 4.0), tone: "ink" },
                { label: "CP bán hàng", value: 12.4, text: "12,4", at: cue("Chi phí bán hàng lấy", 6.0), tone: "loss" },
                { label: "CP quản lý", value: 2.9, text: "2,9", at: cue("chi phí quản lý", 8.5), tone: "loss" },
                { label: "LN sau thuế", value: 4.5, text: "4,5", at: cue("Cuối cùng", 10.5) },
              ]}
            />
            <div style={{ display: "flex", gap: 18 }}>
              <StatCard compact width="100%" at={cue("Năm 2024", 13.5)} value="2,8%" label="Biên ròng 2024" tone="ink" />
              <StatCard compact width="100%" at={cue("tăng 89", 24.0)} value="+89%" label="Lợi nhuận sau thuế" />
            </div>
          </Stack>
        }
        right={
          <Swap
            at={why}
            before={
              <NoteCard label="Điều đáng chú ý" icon={Lightbulb} tone="ink" at={cue("Điều đáng chú ý", 17.0)}>
                <NoteLine at={cue("doanh thu thuần tăng", 18.5)}>Doanh thu thuần +16%</NoteLine>
                <NoteLine at={cue("giảm nhẹ", 21.0)}>Chi phí bán hàng giảm: 19.850 → 19.331 tỷ</NoteLine>
                <NoteLine at={cue("tăng 89", 24.0)}>Lợi nhuận sau thuế +89%</NoteLine>
              </NoteCard>
            }
            after={
              <Stack>
                <NoteCard label="Doanh nghiệp giải trình" icon={NotebookPen} at={cue("Báo cáo thường niên", 29.0)}>
                  <NoteLine at={cue("giảm lượng", 32.0)}>Tái cấu trúc "Giảm lượng, tăng chất", tối ưu chi phí</NoteLine>
                </NoteCard>
                <NoteCard label="Cần kiểm tra" icon={FileSearch} tone="loss" at={cue("Người phân tích", 37.0)}>
                  <NoteLine at={cue("thuyết minh chi phí bán hàng", 39.0)}>Thuyết minh chi phí bán hàng</NoteLine>
                  <NoteLine at={cue("số cửa hàng", 41.0)}>Số cửa hàng qua các năm</NoteLine>
                </NoteCard>
              </Stack>
            }
          />
        }
      />
    </>
  );
};

const S18: SceneRenderer = ({ cue }) => {
  const tax = cue("Thứ nhất là thuế", 4.0);
  const loan = cue("Thứ hai là lãi vay", 20.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Thuế thật và lãi vay thật" />
      <TwoCol
        left={
          <Stack gap={20}>
            <HBars
              title="Thuế thu nhập doanh nghiệp MWG 2025 · tỷ đồng"
              at={tax}
              max={1900}
              labelWidth={250}
              barHeight={40}
              bars={[
                { label: "Thuế hiện hành", value: 1722, text: "1.722", at: cue("1.722", 7.0), tone: "ink" },
                { label: "Thuế hoãn lại", value: 161, text: "−161", at: cue("161", 9.5), tone: "loss" },
                { label: "Chi phí thuế", value: 1560, text: "1.560", at: cue("1.560", 12.5) },
              ]}
            />
            <StatCard compact width="100%" at={cue("18,1", 15.0)} value="18,1%" label="Chi phí thuế / lợi nhuận trước thuế · không phải 20%" />
          </Stack>
        }
        right={
          <NoteCard label="Lãi vay trong chi phí tài chính" icon={Receipt} tone="ink" at={loan}>
            <div style={{ height: 8 }} />
            <SplitBar
              at={cue("1.471", 22.5)}
              width={RIGHT_W - 64}
              parts={[
                { pct: 95, label: "Lãi vay 1.471 tỷ", tone: "ink" },
                { pct: 5, label: "khác", tone: "loss" },
              ]}
            />
            <div style={{ height: 12 }} />
            <NoteLine at={cue("Với MWG", 27.0)}>Phần lớn là lãi vay, vẫn có khoảng 5% khoản khác</NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

// ---------- Phần 6. Tóm tắt ----------

const S19: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "Bốn tầng", text: "Gộp → hoạt động kinh doanh → trước thuế → sau thuế; không khớp thì đọc thuyết minh", icon: Layers, at: cue("Thứ nhất", 2.5), tag: "1" },
          { title: "Thuế kế toán", text: "Chi phí thuế là chi phí kế toán, đừng mặc định 20%", icon: Receipt, at: cue("Thứ hai", 10.0), tag: "2" },
          { title: "Phần công ty mẹ", text: "Lợi nhuận hợp nhất khác phần công ty mẹ; EPS dùng phần công ty mẹ", icon: Building2, at: cue("Thứ ba", 15.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S20: SceneRenderer = ({ cue }) => {
  const app = cue("Trên app", 22.0);
  const next = cue("Bài sau", 32.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <Stack gap={22}>
            <NoteCard label="Bài thực hành" icon={ClipboardList} at={0}>
              <NoteLine at={4}>Chọn một báo cáo năm đã kiểm toán, tự lập lại cầu lợi nhuận</NoteLine>
              <NoteLine at={cue("Đối chiếu", 8.0)}>Đối chiếu với báo cáo; lệch thì tìm dòng, thuyết minh còn thiếu</NoteLine>
              <NoteLine at={cue("Ghi riêng", 14.0)}>Ghi riêng lợi nhuận hợp nhất và phần công ty mẹ</NoteLine>
            </NoteCard>
            <NoteCard label="Bài sau · 2.4" icon={Lightbulb} tone="ink" at={next}>
              <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, lineHeight: 1.25 }}>Tăng trưởng: YoY, QoQ và xu hướng</div>
              <NoteLine at={cue("8.400", 35.0)}>Doanh thu thuần Minh Phát 8.400 → 9.800 tỷ: tăng bao nhiêu phần trăm?</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={Store} tone="ink" at={app}>
              <AppPath steps={[{ label: "Bài 2.3 · tab Thực hành", at: cue("tab Thực hành", 24.0) }]} />
              <div style={{ fontSize: 22, color: BP.muted, fontWeight: 700, margin: "10px 0" }}>hoặc</div>
              <AppPath
                steps={[
                  { label: "Phân tích cổ phiếu", at: cue("trang Phân tích", 26.5) },
                  { label: "Phân tích cơ bản", at: cue("chọn Phân tích", 28.0) },
                  { label: "Kết quả kinh doanh", at: cue("tab Kết quả", 29.5) },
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

export const Bai23 = bpLesson({
  badge: "Phân tích cơ bản · Bài 2.3",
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
    scene14: 3,
    scene15: 3,
    scene16: 4,
    scene17: 4,
    scene18: 4,
    scene19: 5,
    scene20: 5,
  },
  host: {
    scene1: [["Bài", "than_thien"], ["Vậy gần", "hoai_nghi"], ["Bài hôm nay", "vui"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Từ", "than_thien"], ["Mỗi lần", "nghiem_tuc"]],
    scene4: [["Hai", "than_thien"]],
    scene5: [["Tiếp", "than_thien"], ["Lãi vay thường", "nghiem_tuc"]],
    scene6: [["Gộp", "nghiem_tuc"], ["Tên dòng", "hoai_nghi"]],
    scene7: [["Sang", "than_thien"], ["Các khoản này", "nghiem_tuc"]],
    scene8: [["Tầng", "nghiem_tuc"], ["Đừng mặc định", "hoai_nghi"], ["Theo Luật", "nghiem_tuc"]],
    scene9: [["Còn", "than_thien"], ["Nhà đầu tư", "nghiem_tuc"]],
    scene10: [["Cuối", "than_thien"], ["Lưu ý", "hoai_nghi"]],
    scene11: [["Giờ", "vui"], ["Trước khi xem", "than_thien"]],
    scene12: [["Đáp", "vui"], ["Có ba cách", "lo_lang"], ["Hãy đi đúng", "nghiem_tuc"]],
    scene13: [["Giờ", "than_thien"], ["Con số 68", "nghiem_tuc"], ["Tính trên", "vui"]],
    scene14: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene15: [["Đáp", "vui"], ["A sai", "nghiem_tuc"]],
    scene16: [["Giờ", "nghiem_tuc"], ["Để ý dòng", "than_thien"]],
    scene17: [["Giờ", "than_thien"], ["Điều đáng chú ý", "bat_ngo"], ["Vì sao", "hoai_nghi"], ["Người phân tích", "nghiem_tuc"]],
    scene18: [["Hai", "nghiem_tuc"]],
    scene19: [["Tóm", "nghiem_tuc"]],
    scene20: [["Bài", "than_thien"], ["Bài sau", "vui"]],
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
