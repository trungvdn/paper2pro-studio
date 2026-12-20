import React from "react";
import {
  ArrowLeftRight,
  BadgePercent,
  Calculator,
  CircleCheck,
  CircleX,
  ClipboardList,
  Coins,
  FileSearch,
  FileText,
  HelpCircle,
  Landmark,
  Lightbulb,
  ListMinus,
  NotebookPen,
  PiggyBank,
  Quote,
  Sigma,
  Split,
  Store,
  TrendingUp,
  TriangleAlert,
  Undo2,
  Wallet,
} from "lucide-react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BP, BpTitle, CONTENT, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard, ReportRow, Swap } from "../../components/ban-phan-tich/visuals";
import { AppPath, ColumnCards, LessonStrip, PeriodBars, QuizBoard, SplitBar, StatCard, StepList, Timeline } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";

/**
 * Khóa Phân tích cơ bản doanh nghiệp, chương 2, bản giảng đầy đủ phong cách "Bàn phân tích" (docs/khoa-co-ban.md).
 * Bài 2.1 Doanh thu và cách doanh thu được ghi nhận: dàn ý `episodes/co-ban/2-1.md`, lời đọc `scripts/co-ban/2-1/`,
 * giọng `public/co-ban/2-1/`. Composition `CoBan-2-1`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

export const REPORT_W = 1010;
const RIGHT_X = CONTENT.left + REPORT_W + 44;
export const RIGHT_W = 1920 - 64 - RIGHT_X;

/** Hai cột: báo cáo bên trái, ghi chú bên phải. */
export const TwoCol: React.FC<{ left: React.ReactNode; right: React.ReactNode }> = ({ left, right }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top, width: REPORT_W }}>{left}</div>
    <div style={{ position: "absolute", left: RIGHT_X, top: CONTENT.top, width: RIGHT_W, display: "flex", flexDirection: "column", gap: 18 }}>{right}</div>
  </AbsoluteFill>
);

/** Cả vùng nội dung. */
export const Full: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 28 }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top, width: CONTENT.width, display: "flex", flexDirection: "column", gap }}>{children}</div>
  </AbsoluteFill>
);

export const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 18 }) => <div style={{ display: "flex", flexDirection: "column", gap }}>{children}</div>;

const GENERIC_ROWS = (cue: Cue, show: { a?: boolean; dimAll?: boolean; fin?: boolean } = {}): ReportRow[] => [
  { label: "Doanh thu bán hàng và cung cấp dịch vụ", value: show.a ? "A" : undefined, valueAt: cue("doanh thu bán hàng", 4.2) },
  { label: "Các khoản giảm trừ doanh thu", value: show.a ? "(B)" : undefined, minus: true, valueAt: cue("giảm trừ doanh thu", 13.8) },
  { label: "Doanh thu thuần", value: show.a ? "A − B" : undefined, total: true, valueAt: cue("doanh thu thuần", 22.7) },
  { label: "Giá vốn hàng bán", value: "…", dim: true },
  { label: "Lợi nhuận gộp", value: "…", dim: true },
  { label: "Doanh thu hoạt động tài chính", value: "…", dim: !show.fin },
];

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Doanh thu tăng 20%: tin tốt chưa?" />
    <AbsoluteFill>
      <div style={{ position: "absolute", left: CONTENT.left, top: CONTENT.top + 20 }}>
        <StatCard at={cue("báo tin", 1.4)} value="+20%" label="Doanh thu năm nay" caption="Một chuỗi bán lẻ (giả sử)" icon={TrendingUp} width={640} />
      </div>
      <div style={{ position: "absolute", left: CONTENT.left + 700, top: CONTENT.top + 20, width: CONTENT.width - 700 }}>
        <StepList
          size={34}
          items={[
            { title: "Đó là doanh thu nào?", at: cue("Đó là doanh thu", 6.5), icon: HelpCircle },
            { title: "Doanh thu tăng vì đâu?", at: cue("Doanh thu tăng vì", 8.3), icon: HelpCircle },
            { title: "Công ty đã thu được tiền chưa?", at: cue("Và công ty", 10.0), icon: HelpCircle },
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
          { title: "Phân biệt", text: "Doanh thu bán hàng và doanh thu tài chính", icon: Split, at: cue("Một phân", 3.0), tag: "1" },
          { title: "Tự tính", text: "Doanh thu thuần từ báo cáo", icon: Calculator, at: cue("Hai tự", 6.5), tag: "2" },
          { title: "Đặt câu hỏi", text: "Ít nhất hai câu khi doanh thu tăng", icon: HelpCircle, at: cue("Ba nêu", 8.5), tag: "3" },
        ]}
      />
      <LessonStrip
        at={cue("Đây là bài đầu tiên", 13.0)}
        current={0}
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

const S3: SceneRenderer = ({ cue, frames }) => {
  const top = cue("Dòng đầu là doanh thu", 9.0);
  const sub = cue("trừ dần", 13.5);
  const last = cue("Dòng cuối cùng", 20.0);
  const today = cue("Hôm nay ta chỉ", 23.5);
  const costRows = [3, 6, 7];
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Báo cáo kết quả kinh doanh đọc thế nào" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Bản rút gọn · đọc từ trên xuống"
            column="Một kỳ"
            rowHeight={45}
            at={[4, 6, 8, 10, 12, 14, 16, 18, 20]}
            rows={[
              { label: "Doanh thu bán hàng và cung cấp dịch vụ" },
              { label: "Các khoản giảm trừ doanh thu" },
              { label: "Doanh thu thuần", total: true },
              { label: "Giá vốn hàng bán" },
              { label: "Lợi nhuận gộp", total: true },
              { label: "Doanh thu hoạt động tài chính" },
              { label: "Chi phí tài chính, lãi vay" },
              { label: "Chi phí bán hàng, quản lý" },
              { label: "Lợi nhuận sau thuế", total: true },
            ]}
            highlights={[
              { row: 0, from: top, to: sub },
              ...costRows.map((row, i) => ({ row, from: sub + i * 12, to: last, color: "rgba(194,65,12,0.14)" })),
              { row: 8, from: last, to: today },
              { row: 0, from: today, to: frames },
              { row: 1, from: today + 6, to: frames },
              { row: 2, from: today + 12, to: frames },
            ]}
          />
        }
        right={
          <StepList
            size={28}
            items={[
              { title: "Một kỳ: một quý hoặc một năm", at: cue("trong một kỳ", 3.5) },
              { title: "Đọc từ trên xuống", at: cue("đi từ trên xuống", 7.0) },
              { title: "Trừ dần từng lớp chi phí", text: "Nhập hàng, bán hàng, quản lý, lãi vay, thuế", at: sub },
              { title: "Dòng cuối: lợi nhuận", text: "Phần còn lại cho chủ sở hữu", at: last },
            ]}
          />
        }
      />
    </>
  );
};

/** Cảnh 4 (và cảnh mẫu 1): doanh thu thuần nằm ở dòng nào. */
export const KhaiNiemDoanhThuThuan: SceneRenderer = ({ cue, frames }) => {
  const below = cue("Ngay bên dưới", 12.6);
  const take = cue("Lấy dòng đầu", 19.9);
  const real = cue("Đây mới là", 24.0);
  const formula = cue("Bạn hãy nhớ", 30.8);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Doanh thu thuần nằm ở dòng nào?" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Bản rút gọn · đơn vị: tỷ đồng"
            column="Kỳ này"
            rows={GENERIC_ROWS(cue, { a: true })}
            at={[6, 10, 14, 18, 22, 26]}
            highlights={[
              { row: 0, from: cue("dòng đầu tiên", 2.8), to: below },
              { row: 1, from: below, to: take },
              { row: 0, from: take, to: take + 30 },
              { row: 1, from: take + 30, to: take + 60 },
              { row: 2, from: cue("ta có dòng", 21.7), to: frames },
            ]}
          />
        }
        right={
          <Swap
            at={real}
            before={
              <Stack>
                <NoteCard label="Dòng đầu tiên" icon={NotebookPen} at={cue("Đây là tổng", 6.6)}>
                  <NoteLine at={cue("Đây là tổng", 6.6)}>Tổng giá trị hàng hóa, dịch vụ đã bán</NoteLine>
                  <NoteLine at={cue("Nhưng đây chưa", 10.1)} bullet="!">
                    Chưa phải con số để phân tích
                  </NoteLine>
                </NoteCard>
                <NoteCard label="Các khoản giảm trừ" icon={ListMinus} tone="loss" at={below}>
                  <NoteLine at={cue("chiết khấu", 15.1)}>Chiết khấu thương mại</NoteLine>
                  <NoteLine at={cue("hàng bán bị", 16.9)}>Hàng bán bị trả lại</NoteLine>
                  <NoteLine at={cue("các khoản giảm trừ khác", 18.1)}>Các khoản giảm trừ khác</NoteLine>
                </NoteCard>
              </Stack>
            }
            after={
              <Stack>
                <NoteCard label="Doanh thu thuần" icon={Lightbulb} at={real}>
                  <NoteLine at={real}>Phần doanh thu thực có từ việc bán hàng</NoteLine>
                  <NoteLine at={cue("là gốc", 27.8)}>Gốc để tính mọi biên lợi nhuận</NoteLine>
                </NoteCard>
                <NoteCard label="Công thức" icon={Sigma} tone="ink" at={formula}>
                  <FormulaLine
                    size={32}
                    terms={[
                      { text: "Doanh thu thuần", kind: "result" },
                      { text: "=", kind: "op" },
                      { text: "Doanh thu bán hàng" },
                      { text: "−", kind: "op" },
                      { text: "Các khoản giảm trừ" },
                    ]}
                    at={[cue("doanh thu thuần bằng", 32.2), cue("bằng", 32.9), cue("bán hàng trừ", 33.7), cue("trừ các", 34.1), cue("các khoản giảm trừ", 34.6, 2)]}
                  />
                </NoteCard>
              </Stack>
            }
          />
        }
      />
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ba khoản giảm trừ là gì" />
    <Full gap={24}>
      <ColumnCards
        height={350}
        cards={[
          { title: "Chiết khấu thương mại", text: "Khách mua số lượng lớn được bớt giá, ví dụ công ty mua 50 máy tính", icon: BadgePercent, at: cue("Thứ nhất", 3.5), tone: "loss" },
          { title: "Hàng bán bị trả lại", text: "Khách trả chiếc điện thoại lỗi, tiền bán chiếc máy đó bị trừ ra", icon: Undo2, at: cue("Thứ hai", 11.5), tone: "loss" },
          { title: "Giảm trừ khác", text: "Ghi rõ trong thuyết minh báo cáo tài chính", icon: FileText, at: cue("Thứ ba", 18.5), tone: "loss" },
        ]}
      />
      <NoteCard label="Vì sao báo cáo tách riêng" icon={Lightbulb} tone="ink" at={cue("Vì sao báo cáo", 21.5)}>
        <NoteLine at={cue("Vì tách riêng", 25.0)}>Để người đọc thấy doanh nghiệp đã phải nhường lại bao nhiêu để bán được hàng</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ghi nhận doanh thu chưa phải đã thu tiền" />
    <Full gap={10}>
      <Timeline
        width={CONTENT.width}
        marks={[
          { label: "Giao hàng", note: "Ghi doanh thu ngay", at: cue("Doanh nghiệp ghi doanh thu", 6.0) },
          { label: "Khách trả tiền", note: "Tiền về tài khoản", at: cue("còn tiền có thể", 13.5), tone: "ink" },
        ]}
        gapLabel={{ text: "Khoảng 60 ngày: tiền nằm ở khoản phải thu", at: cue("Trong lúc chờ", 16.5) }}
      />
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Chương 3" icon={FileSearch} at={cue("chương 3", 20.0)}>
            <NoteLine at={cue("chương 3", 20.0)}>Phải thu trên bảng cân đối kế toán</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Chương 4" icon={Wallet} at={cue("chương 4", 23.0)}>
            <NoteLine at={cue("chương 4", 23.0)}>Tiền thật ra vào: lưu chuyển tiền tệ</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue, frames }) => {
  const fin = cue("doanh thu hoạt động tài chính", 3.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Doanh thu tài chính là dòng riêng" />
      <TwoCol
        left={
          <ReportCard
            title="Báo cáo kết quả kinh doanh"
            subtitle="Bản rút gọn · đơn vị: tỷ đồng"
            column="Kỳ này"
            rows={GENERIC_ROWS(() => -60, { fin: true })}
            at={[-60]}
            highlights={[
              { row: 5, from: cue("một dòng riêng", 9.5), to: frames },
              { row: 2, from: cue("không cộng nó", 16.0), to: frames, color: "rgba(194,65,12,0.14)" },
            ]}
          />
        }
        right={
          <>
            <StepList
              size={28}
              items={[
                { title: "Lãi tiền gửi ngân hàng", at: cue("lãi tiền gửi", 4.5), icon: PiggyBank },
                { title: "Cổ tức được chia", at: cue("cổ tức", 6.0), icon: Coins },
                { title: "Lãi chênh lệch tỷ giá", at: cue("lãi do chênh lệch", 7.6), icon: ArrowLeftRight },
              ]}
            />
            <NoteCard label="Không cộng vào" icon={TriangleAlert} tone="loss" at={Math.min(fin + 300, cue("Nó không đến", 12.5))}>
              <NoteLine at={cue("Nó không đến", 12.5)}>Không đến từ việc bán hàng</NoteLine>
              <NoteLine at={cue("không cộng nó", 16.0)}>Tính biên lợi nhuận bán hàng thì không cộng vào doanh thu thuần</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const minhPhatRows = (cue: Cue, net: { value: string; at: number }): ReportRow[] => [
  { label: "Doanh thu bán hàng và cung cấp dịch vụ", value: "10.000", valueAt: cue("10.000", 7.8) },
  { label: "Các khoản giảm trừ doanh thu", value: "(200)", minus: true, valueAt: cue("200", 11.4) },
  { label: "Doanh thu thuần", value: net.value, total: true, valueAt: net.at },
  { label: "Giá vốn hàng bán", value: "…", dim: true },
  { label: "Lợi nhuận gộp", value: "…", dim: true },
  { label: "Doanh thu hoạt động tài chính", value: "120", valueAt: cue("120", 14.4) },
];

const REPORT_MP = { title: "Báo cáo kết quả kinh doanh", subtitle: "Công ty Minh Phát (giả định) · đơn vị: tỷ đồng", column: "Năm 2025" };

/** Cảnh 8 (và cảnh mẫu 2): đề bài Minh Phát, dừng lại tự tính. */
export const LamMauDeBai: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const k = cue("Khách trả", 9.2);
  const other = cue("Ngoài ra", 12.9);
  const stop = cue("dừng lại", 18.6);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tính doanh thu thuần của Minh Phát" />
      <TwoCol
        left={
          <ReportCard
            {...REPORT_MP}
            rows={minhPhatRows(cue, { value: "?", at: stop })}
            at={[8, 12, 16, 20, 24, 28]}
            highlights={[
              { row: 0, from: cue("10.000", 7.8), to: k },
              { row: 1, from: k, to: other },
              { row: 5, from: other, to: cue("Trước khi", 17.1) },
              { row: 2, from: stop, to: frames },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Đề bài" icon={Store} at={cue("Công ty", 1.1)}>
              <NoteLine at={cue("một chuỗi", 2.4)}>Chuỗi bán lẻ giả định, đơn vị tỷ đồng</NoteLine>
              <NoteLine at={cue("10.000", 7.8)}>Doanh thu bán hàng: 10.000</NoteLine>
              <NoteLine at={cue("200", 11.4)}>Trả hàng, chiết khấu: 200</NoteLine>
              <NoteLine at={cue("120", 14.4)}>Lãi tiền gửi ngân hàng: 120</NoteLine>
            </NoteCard>
            <PauseAndTry at={stop} countFrom={speechFrames + 12} seconds={5} prompt="Doanh thu thuần của Minh Phát là bao nhiêu?" />
          </>
        }
      />
    </>
  );
};

/** Cảnh 9 (và cảnh mẫu 3): đáp án, cách tính hay nhầm. */
export const LamMauDapAn: SceneRenderer = ({ cue, frames }) => {
  const ans = cue("9.800", 1.1);
  const wrong = cue("Nhiều người", 5.0);
  const why = cue("Lãi tiền gửi là", 12.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={
          <ReportCard
            {...REPORT_MP}
            rows={minhPhatRows(() => -60, { value: "9.800", at: ans })}
            at={[-60]}
            highlights={[
              { row: 2, from: ans, to: wrong },
              { row: 5, from: cue("120", 6.0), to: cue("9.920", 8.2), color: "rgba(194,65,12,0.16)" },
              { row: 2, from: cue("9.920", 8.2), to: why, color: "rgba(194,65,12,0.16)" },
              { row: 5, from: cue("doanh thu hoạt động", 12.8), to: frames },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Cách tính đúng" icon={CircleCheck} at={ans}>
              <FormulaLine
                size={32}
                terms={[{ text: "10.000" }, { text: "−", kind: "op" }, { text: "200" }, { text: "=", kind: "op" }, { text: "9.800", kind: "result" }]}
                at={[ans, ans + 4, ans + 8, ans + 12, ans + 16]}
                okAt={cue("lấy", 2.8)}
              />
            </NoteCard>
            <Swap
              at={why}
              before={
                <NoteCard label="Cách tính hay nhầm" icon={CircleX} tone="loss" at={wrong}>
                  <FormulaLine
                    size={30}
                    terms={[
                      { text: "10.000" },
                      { text: "−", kind: "op" },
                      { text: "200" },
                      { text: "+", kind: "op" },
                      { text: "120" },
                      { text: "=", kind: "op" },
                      { text: "9.920", kind: "result" },
                    ]}
                    at={[wrong, wrong + 3, wrong + 6, cue("cộng thêm", 5.6), cue("120", 6.0), cue("ra", 8.0), cue("9.920", 8.2)]}
                    strikeAt={cue("chỗ rất hay nhầm", 10.4)}
                  />
                </NoteCard>
              }
              after={
                <NoteCard label="Vì sao không cộng" icon={ClipboardList} tone="ink" at={why}>
                  <NoteLine at={why}>Lãi tiền gửi là doanh thu hoạt động tài chính, một dòng riêng</NoteLine>
                  <NoteLine at={cue("Khoản này", 16.8)}>Không đến từ bán hàng nên không cộng vào doanh thu thuần</NoteLine>
                  <NoteLine at={cue("Nếu cộng", 20.3)} bullet="!">
                    <span style={{ color: BP.loss }}>Cộng vào thì biên lợi nhuận đẹp hơn thực tế</span>
                  </NoteLine>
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
  const f = cue("Minh Phát bán", 3.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đọc con số thành một câu" />
      <Full gap={34}>
        <FormulaLine
          size={36}
          terms={[
            { text: "Bán ra 10.000", kind: "label" },
            { text: "→", kind: "op" },
            { text: "Ở lại 9.800", kind: "result" },
          ]}
          at={[f, f + 10, cue("giữ lại", 6.0)]}
        />
        <SplitBar
          at={cue("Nghĩa là", 9.5)}
          width={CONTENT.width}
          parts={[
            { pct: 98, label: "Doanh thu thuần: 9.800 tỷ" },
            { pct: 2, label: "chiết khấu, hàng trả lại: 200 tỷ", tone: "loss" },
          ]}
        />
        <NoteCard label="Câu diễn giải mẫu" icon={Quote} tone="ink" at={cue("Một câu như vậy", 15.5)}>
          <div style={{ fontFamily: BP.serif, fontSize: 32, fontWeight: 600, lineHeight: 1.4, color: BP.ink }}>
            “Cứ 100 đồng Minh Phát bán ra, 98 đồng ở lại làm doanh thu thuần; 2 đồng là chiết khấu và hàng bị trả lại.”
          </div>
        </NoteCard>
      </Full>
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Năm 2025, phải thu của Minh Phát tăng từ 700 lên 1.000 tỷ đồng. Điều này nói gì về doanh thu thuần 9.800 tỷ?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "Một phần doanh thu đã ghi nhận nhưng khách chưa trả tiền", at: cue("A một", 12.0), why: "Đã ghi doanh thu, khách chưa trả tiền" },
  { key: "B", text: "Doanh thu thuần phải trừ thêm 300 tỷ", at: cue("B doanh", 16.0), why: "Phải thu không phải khoản giảm trừ" },
  { key: "C", text: "300 tỷ được tính là doanh thu tài chính", at: cue("C 300", 19.0), why: "Doanh thu tài chính là lãi, cổ tức, tỷ giá" },
];

const S11: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard question={QUESTION} options={OPTIONS(cue)} answer="A" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S12: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="A"
        revealAt={cue("Đáp án là A", 0.2)}
        whyAt={{ A: cue("Phải thu tăng", 1.5), B: cue("B sai", 7.5), C: cue("C cũng sai", 13.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật và bẫy ----------

const S13: SceneRenderer = ({ cue, frames }) => {
  const first = cue("Dòng đầu", 9.5);
  const ded = cue("Các khoản giảm trừ", 15.5);
  const net = cue("Doanh thu thuần là", 21.5);
  const fin = cue("doanh thu hoạt động tài chính", 27.5);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Đọc trên báo cáo thật: MWG" />
      <TwoCol
        left={
          <ReportCard
            title="Kết quả kinh doanh hợp nhất 2025"
            subtitle="CTCP Đầu tư Thế Giới Di Động (MWG) · đơn vị: tỷ đồng"
            column="Năm 2025"
            rowHeight={56}
            footer="Nguồn: BCTC hợp nhất 2025 đã kiểm toán (EY Việt Nam), báo cáo thường niên 2025 của MWG, tr. 83–84"
            at={[4, 8, 12, 16, 20, 24]}
            rows={[
              { label: "Doanh thu bán hàng và cung cấp dịch vụ", value: "156.836", valueAt: first },
              { label: "Các khoản giảm trừ doanh thu", value: "(908)", minus: true, valueAt: ded },
              { label: "Doanh thu thuần", value: "155.928", total: true, valueAt: net },
              { label: "Giá vốn hàng bán", value: "(124.926)", dim: true },
              { label: "Lợi nhuận gộp", value: "31.002", dim: true },
              { label: "Doanh thu hoạt động tài chính", value: "3.107", valueAt: fin },
            ]}
            highlights={[
              { row: 0, from: first, to: ded },
              { row: 1, from: ded, to: net },
              { row: 2, from: net, to: fin },
              { row: 5, from: fin, to: frames },
            ]}
          />
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("chỉ khoảng", 18.0)} value="0,6%" label="Giảm trừ / doanh thu bán hàng" tone="loss" />
            <StatCard compact width="100%" at={cue("bằng khoảng", 31.0)} value="2,0%" label="Doanh thu tài chính / doanh thu thuần" />
            <NoteCard label="Cách đọc" icon={NotebookPen} tone="ink" at={cue("Ở đây ta chỉ", 36.5)}>
              <NoteLine at={cue("Ở đây ta chỉ", 36.5)}>Chỉ đọc số, không đánh giá tốt hay xấu</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Số liệu thật" title="Bốn câu hỏi khi doanh thu tăng" />
    <TwoCol
      left={
        <StepList
          size={28}
          gap={14}
          items={[
            { title: "Tăng vì đâu?", text: "Bán nhiều hơn, tăng giá, mở cửa hàng hay đổi sản phẩm", at: cue("Một doanh", 4.0) },
            { title: "Thường xuyên hay một lần?", text: "Hoạt động đều đặn hay một hợp đồng, dự án lớn", at: cue("Hai tăng", 11.5) },
            { title: "Đã thu tiền chưa?", text: "Khoản phải thu có đang tăng nhanh không", at: cue("Ba khách", 17.5) },
            { title: "So có đúng không?", text: "Hợp nhất hay riêng; hai kỳ cùng độ dài, cùng cách trình bày", at: cue("Bốn bạn", 22.0) },
          ]}
        />
      }
      right={
        <NoteCard label="Tìm câu trả lời ở đâu" icon={FileSearch} at={cue("Câu trả lời thường", 29.0)}>
          <NoteLine at={cue("thuyết minh", 30.5)}>Thuyết minh báo cáo tài chính</NoteLine>
          <NoteLine at={cue("báo cáo thường niên", 32.0)}>Báo cáo thường niên</NoteLine>
          <NoteLine at={cue("tài liệu gửi", 33.0)}>Tài liệu gửi nhà đầu tư</NoteLine>
        </NoteCard>
      }
    />
  </>
);

/** Ba thanh độ dài kỳ: một quý, chín tháng, mười hai tháng. */
const PeriodLengths: React.FC<{ at: number }> = ({ at }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
    {[
      { label: "1 quý", months: 3 },
      { label: "9 tháng", months: 9 },
      { label: "12 tháng", months: 12 },
    ].map((p, i) => (
      <PeriodLengthRow key={p.label} at={at + i * 6} label={p.label} months={p.months} />
    ))}
  </div>
);

const PeriodLengthRow: React.FC<{ at: number; label: string; months: number }> = ({ at, label, months }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 120, fontSize: 24, fontWeight: 700, color: BP.muted }}>{label}</div>
    <NoteBar at={at} pct={(months / 12) * 100} />
  </div>
);

const NoteBar: React.FC<{ at: number; pct: number }> = ({ at, pct }) => {
  const { opacity, transform } = useAppearBar(at);
  return (
    <div style={{ flex: 1, height: 26, borderRadius: 8, background: BP.paperDeep }}>
      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 8, background: pct === 100 ? BP.ink : "#7FC7B4", opacity, transform, transformOrigin: "0 50%" }} />
    </div>
  );
};

const useAppearBar = (at: number) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { opacity: p, transform: `scaleX(${p})` };
};

const S15: SceneRenderer = ({ cue }) => {
  const t2 = cue("Bẫy thứ hai", 13.5);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bẫy: hợp nhất hay riêng, kỳ không cùng độ dài" />
      <Full>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Bẫy 1 · Hợp nhất hay riêng" icon={TriangleAlert} tone="loss" at={cue("Bẫy thứ nhất", 3.0)}>
              <NoteLine at={cue("báo cáo riêng chỉ", 4.5)}>Báo cáo riêng: chỉ công ty mẹ</NoteLine>
              <NoteLine at={cue("báo cáo hợp nhất gộp", 6.5)}>Báo cáo hợp nhất: cả tập đoàn và các công ty con</NoteLine>
              <NoteLine at={cue("Hai con số này", 9.5)}>Hai con số có thể khác nhau rất xa</NoteLine>
              <NoteLine at={cue("luôn ghi rõ", 11.5)} bullet="✓">
                Luôn ghi rõ đang đọc bản nào
              </NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Bẫy 2 · Kỳ không cùng độ dài" icon={TriangleAlert} tone="loss" at={t2}>
              <NoteLine at={cue("một quý so", 16.5)}>Một quý so với cả năm</NoteLine>
              <NoteLine at={cue("chín tháng", 19.0)}>Chín tháng so với mười hai tháng</NoteLine>
              <PeriodLengths at={cue("một quý so", 16.5)} />
              <NoteLine at={cue("Phép so", 22.0)} bullet="!">
                <span style={{ color: BP.loss }}>Phép so không có ý nghĩa</span>
              </NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const law = cue("Một lưu ý nữa", 14.5);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bẫy: doanh thu theo đợt và mẫu báo cáo mới" />
      <TwoCol
        left={
          <PeriodBars
            at={cue("Doanh nghiệp bất động sản", 3.0)}
            width={REPORT_W}
            height={340}
            caption="Số minh họa: doanh thu theo quý của một doanh nghiệp bất động sản giả định, tỷ đồng"
            bars={[
              { label: "Q1/24", value: 120 },
              { label: "Q2/24", value: 40 },
              { label: "Q3/24", value: 30 },
              { label: "Q4/24", value: 610 },
              { label: "Q1/25", value: 80 },
              { label: "Q2/25", value: 520 },
              { label: "Q3/25", value: 60 },
              { label: "Q4/25", value: 90 },
            ]}
          />
        }
        right={
          <Swap
            at={law}
            before={
              <NoteCard label="Cách đọc" icon={NotebookPen} at={cue("Gặp trường hợp", 8.5)}>
                <NoteLine at={cue("hãy đọc phần", 9.5)}>Đọc chính sách ghi nhận doanh thu trong thuyết minh</NoteLine>
                <NoteLine at={cue("nhìn nhiều kỳ", 12.5)}>Nhìn nhiều kỳ, không chỉ một quý</NoteLine>
              </NoteCard>
            }
            after={
              <NoteCard label="Thông tư 99/2025/TT-BTC" icon={Landmark} tone="ink" at={law}>
                <NoteLine at={cue("từ năm tài chính", 15.5)}>Áp dụng từ năm tài chính 2026</NoteLine>
                <NoteLine at={cue("hãy dùng đúng", 21.0)}>Dùng tên chỉ tiêu trong chính báo cáo của kỳ đó</NoteLine>
                <NoteLine at={cue("vì số liệu", 25.0)}>Số các năm trước có thể theo chế độ kế toán cũ</NoteLine>
              </NoteCard>
            }
          />
        }
      />
    </>
  );
};

// ---------- Phần 6. Tóm tắt và thực hành ----------

const S17: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={340}
        cards={[
          { title: "Doanh thu thuần", text: "= Doanh thu bán hàng − các khoản giảm trừ", icon: Sigma, at: cue("Thứ nhất", 2.5), tag: "1" },
          { title: "Doanh thu tài chính", text: "Một dòng riêng, không cộng vào doanh thu thuần", icon: Landmark, at: cue("Thứ hai", 7.0), tag: "2" },
          { title: "Ghi nhận chưa phải đã thu", text: "Doanh thu tăng: hỏi tăng vì đâu và tiền đã về chưa", icon: Wallet, at: cue("Thứ ba", 11.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const app = cue("Trên app", 17.5);
  const next = cue("Bài sau", 27.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <Stack gap={22}>
            <NoteCard label="Bài thực hành" icon={ClipboardList} at={0}>
              <NoteLine at={4}>Mở báo cáo kết quả kinh doanh gần nhất của một doanh nghiệp niêm yết</NoteLine>
              <NoteLine at={cue("Ghi lại", 5.5)}>Ghi kỳ báo cáo, hợp nhất hay riêng, doanh thu bán hàng, giảm trừ, doanh thu thuần</NoteLine>
              <NoteLine at={cue("Viết một dòng", 11.5)}>Một dòng phép tính, một câu giải thích tăng giảm vì đâu</NoteLine>
            </NoteCard>
            <NoteCard label="Bài sau · 2.2" icon={Lightbulb} tone="ink" at={next}>
              <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, lineHeight: 1.25 }}>Giá vốn và biên lợi nhuận gộp</div>
              <NoteLine at={cue("từ 9.800", 28.5)}>Từ 9.800 tỷ, trả tiền nhập hàng xong Minh Phát còn lại bao nhiêu?</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={Store} tone="ink" at={app}>
              <AppPath steps={[{ label: "Bài 2.1 · tab Thực hành", at: cue("tab Thực hành", 19.5) }]} />
              <div style={{ fontSize: 22, color: BP.muted, fontWeight: 700, margin: "10px 0" }}>hoặc</div>
              <AppPath
                steps={[
                  { label: "Phân tích cổ phiếu", at: cue("trang Phân tích", 22.5) },
                  { label: "Phân tích cơ bản", at: cue("chọn Phân tích", 24.0) },
                  { label: "Kết quả kinh doanh", at: cue("tab Kết quả", 25.5) },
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

export const Disclaimer: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at + 20, at + 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ fontSize: 22, color: BP.muted, fontStyle: "italic", opacity: o, padding: "0 6px" }}>Bài học phân tích doanh nghiệp, không phải khuyến nghị đầu tư.</div>;
};

export const Bai21 = bpLesson({
  badge: "Phân tích cơ bản · Bài 2.1",
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 1, scene8: 2, scene9: 2, scene10: 2, scene11: 3, scene12: 3, scene13: 4, scene14: 4, scene15: 4, scene16: 4, scene17: 5, scene18: 5 },
  host: {
    scene1: [["Giả", "than_thien"], ["Nhưng trước khi", "hoai_nghi"], ["Ba câu hỏi này", "vui"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Báo", "than_thien"], ["Hôm nay ta chỉ", "nghiem_tuc"]],
    scene4: [["Mở", "than_thien"], ["Nhưng đây chưa phải", "hoai_nghi"], ["Ngay bên dưới", "than_thien"], ["Bạn hãy nhớ", "nghiem_tuc"]],
    scene5: [["Ba", "vui"], ["Vì sao báo cáo", "hoai_nghi"], ["Vì tách riêng", "than_thien"]],
    scene6: [["Điểm", "nghiem_tuc"], ["Nếu bán chịu", "than_thien"], ["Vì vậy", "nghiem_tuc"]],
    scene7: [["Còn", "hoai_nghi"], ["Khoản này nằm", "nghiem_tuc"]],
    scene8: [["Giờ", "vui"], ["Trước khi xem", "than_thien"]],
    scene9: [["Đáp", "vui"], ["Đây là chỗ", "lo_lang"], ["Lãi tiền gửi là", "nghiem_tuc"], ["Nếu cộng vào", "hoai_nghi"]],
    scene10: [["Có", "than_thien"], ["Một câu như vậy", "vui"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"], ["B sai", "nghiem_tuc"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Ở đây ta chỉ", "than_thien"]],
    scene14: [["Mỗi", "hoai_nghi"], ["Câu trả lời", "than_thien"]],
    scene15: [["Hai", "lo_lang"], ["Phép so", "nghiem_tuc"]],
    scene16: [["Với", "nghiem_tuc"], ["Một lưu ý nữa", "than_thien"]],
    scene17: [["Tóm", "nghiem_tuc"]],
    scene18: [["Bài", "than_thien"], ["Bài sau", "vui"]],
  },
  renderers: {
    scene1: S1,
    scene2: S2,
    scene3: S3,
    scene4: KhaiNiemDoanhThuThuan,
    scene5: S5,
    scene6: S6,
    scene7: S7,
    scene8: LamMauDeBai,
    scene9: LamMauDapAn,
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
