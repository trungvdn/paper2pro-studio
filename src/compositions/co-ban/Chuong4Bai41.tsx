import React from "react";
import {
  ArrowLeftRight,
  Banknote,
  Building2,
  Camera,
  CircleCheck,
  CircleX,
  ClipboardList,
  Factory,
  FileSearch,
  Film,
  HandCoins,
  Landmark,
  Lightbulb,
  PiggyBank,
  Receipt,
  RefreshCw,
  Scale,
  ShoppingCart,
  Sigma,
  TriangleAlert,
  Users,
  Wallet,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, Waterfall } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 4.1 Ba dòng tiền và cách tiền thay đổi, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/4-1.md`, lời đọc `scripts/co-ban/4-1/`, giọng `public/co-ban/4-1/`. Composition `CoBan-4-1`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

export const LESSONS_C4 = [
  { code: "4.1", title: "Ba dòng tiền" },
  { code: "4.2", title: "Lợi nhuận và CFO" },
  { code: "4.3", title: "Dòng tiền tự do" },
];

export const MWG_CF_SRC = "Nguồn: báo cáo lưu chuyển tiền tệ hợp nhất 2025 của MWG (đã kiểm toán), báo cáo thường niên 2025, tr. 84–87. Tỷ đồng.";
const Src: React.FC = () => <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{MWG_CF_SRC}</div>;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Lãi 272 tỷ, tiền tăng 150 tỷ" />
    <TwoCol
      left={
        <Stack gap={20}>
          <StatCard compact at={cue("lợi nhuận sau thuế 272", 3.0)} value="272" label="Minh Phát · lợi nhuận sau thuế 2025 · tỷ đồng" width={720} tone="ink" />
          <StatCard compact at={cue("tăng từ 500 lên 650", 7.0)} value="500 → 650" label="Tiền đầu năm → cuối năm (+150) · tỷ đồng" width={720} tone="teal" />
        </Stack>
      }
      right={
        <>
          <NoteCard label="Câu hỏi của bài" icon={FileSearch} tone="ink" at={cue("Vậy tiền đã đến từ đâu", 13.0)}>
            <NoteLine at={cue("Vậy tiền đã đến từ đâu", 13.0)} bullet="?">
              Tiền đến từ đâu, đi về đâu?
            </NoteLine>
          </NoteCard>
          <NoteCard label="Báo cáo thứ ba" icon={Receipt} at={cue("báo cáo lưu chuyển tiền tệ", 20.0)}>
            <NoteLine at={cue("báo cáo lưu chuyển tiền tệ", 20.0)}>Báo cáo lưu chuyển tiền tệ</NoteLine>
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
          { title: "Ba dòng tiền", text: "Kinh doanh (CFO), đầu tư (CFI), tài chính (CFF)", icon: ArrowLeftRight, at: cue("Một, phân biệt", 3.0), tag: "1" },
          { title: "Mỗi dòng nói gì", text: "Về hoạt động của doanh nghiệp", icon: FileSearch, at: cue("Hai, hiểu", 9.0), tag: "2" },
          { title: "Đầu kỳ → cuối kỳ", text: "Kiểm tra tiền đã thay đổi thế nào", icon: Scale, at: cue("Ba, kiểm tra", 12.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("bài đầu tiên của chương 4", 16.0)} current={0} lessons={LESSONS_C4} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ảnh chụp và cuộn phim" />
    <Full gap={24}>
      <ColumnCards
        height={300}
        cards={[
          { title: "Bảng cân đối: ảnh chụp", text: "Số dư tại một ngày · ví dụ: số dư tài khoản ngày 31/12", icon: Camera, at: cue("giống một bức ảnh chụp", 4.0) },
          { title: "Lưu chuyển tiền tệ: cuộn phim", text: "Dòng tiền trong một quý, một năm · ví dụ: sao kê cả năm", icon: Film, at: cue("giống một cuộn phim", 10.0) },
        ]}
      />
      <NoteCard label="Chia cuộn phim thành ba nhóm" icon={ArrowLeftRight} tone="ink" at={cue("chia cuộn phim đó thành ba nhóm", 22.0)}>
        <NoteLine at={cue("chia cuộn phim đó thành ba nhóm", 22.0)}>Kinh doanh · đầu tư · tài chính</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S4: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ với một cửa hàng", 14.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Dòng tiền kinh doanh, CFO" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="CFO gồm" icon={ShoppingCart} tone="ink" at={cue("gắn với việc tạo ra doanh thu", 4.0)}>
              <NoteLine at={cue("tiền thu từ khách hàng", 6.0)}>Thu tiền khách hàng</NoteLine>
              <NoteLine at={cue("tiền trả nhà cung cấp", 7.5)}>Trả nhà cung cấp, trả lương, nộp thuế</NoteLine>
            </NoteCard>
            <ReportCard
              title="Ví dụ: một cửa hàng (trực tiếp)"
              subtitle="Một năm · tỷ đồng"
              column="Tiền"
              rowHeight={42}
              at={[ex]}
              rows={[
                { label: "Thu tiền bán hàng", value: "+1.000", valueAt: cue("thu tiền bán hàng 1.000", 16.0) },
                { label: "Trả nhà cung cấp", value: "−700", valueAt: cue("trả nhà cung cấp 700", 18.0) },
                { label: "Lương, tiền thuê", value: "−200", valueAt: cue("trả lương và tiền thuê 200", 20.0) },
                { label: "Thuế", value: "−30", valueAt: cue("nộp thuế 30", 22.0) },
                { label: "CFO", value: "+70", total: true, valueAt: cue("là cộng 70", 25.0) },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Hai cách trình bày" icon={Receipt} at={cue("theo phương pháp trực tiếp", 10.0)}>
              <NoteLine at={cue("theo phương pháp trực tiếp", 10.0)}>Trực tiếp: liệt kê từng khoản thu chi</NoteLine>
              <NoteLine at={cue("theo phương pháp gián tiếp", 28.0)}>Gián tiếp: từ lợi nhuận trước thuế, điều chỉnh</NoteLine>
              <NoteLine at={cue("Phần lớn doanh nghiệp niêm yết", 36.0)}>Phần lớn doanh nghiệp niêm yết dùng gián tiếp</NoteLine>
            </NoteCard>
            <NoteCard label="Đừng chỉ nhìn dấu" icon={TriangleAlert} tone="loss" at={cue("Đừng chỉ nhìn CFO", 40.0)}>
              <NoteLine at={cue("Đừng chỉ nhìn CFO", 40.0)}>Xem CFO được tạo ra từ đâu</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Dòng tiền đầu tư, CFI" />
    <Full gap={22}>
      <ColumnCards
        height={300}
        cards={[
          { title: "Tài sản dài hạn", text: "Mua, bán cửa hàng, nhà xưởng, máy móc", icon: Factory, at: cue("mua tài sản dài hạn", 3.0) },
          { title: "Góp vốn, cho vay", text: "Vào công ty khác, cho bên khác vay", icon: Building2, at: cue("tiền góp vốn vào công ty khác", 9.0) },
          { title: "Tiền gửi có kỳ hạn", text: "Gửi và thu hồi", icon: PiggyBank, at: cue("gửi tiền có kỳ hạn", 12.0) },
        ]}
      />
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="CFI âm" icon={Scale} tone="ink" at={cue("CFI âm có thể", 14.0)}>
            <NoteLine at={cue("đang đầu tư mở rộng", 16.0)}>Có thể là đầu tư mở rộng</NoteLine>
            <NoteLine at={cue("chỉ là mua tài sản tài chính", 19.0)}>Hoặc chỉ mua tài sản tài chính, như gửi tiết kiệm</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="CFI dương" icon={Scale} at={cue("CFI dương", 24.0)}>
            <NoteLine at={cue("CFI dương", 24.0)}>Thu hồi vốn, hoặc bán bớt tài sản</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, doanh nghiệp vay thêm 300", 17.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Dòng tiền tài chính, CFF" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="Giữa doanh nghiệp và người cấp vốn" icon={Landmark} tone="ink" at={cue("những người cấp vốn", 5.0)}>
              <NoteLine at={cue("tiền vay vào", 6.0)}>Vay vào, trả nợ gốc</NoteLine>
              <NoteLine at={cue("phát hành cổ phiếu", 9.0)}>Phát hành, mua lại cổ phiếu</NoteLine>
              <NoteLine at={cue("cổ tức trả cho cổ đông", 12.0)}>Cổ tức trả cho cổ đông</NoteLine>
            </NoteCard>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Sigma} at={ex}>
              <FormulaLine size={24} terms={[{ text: "+300 vay" }, { text: "−", kind: "op" }, { text: "100 cổ tức" }, { text: "=", kind: "op" }, { text: "CFF +200", kind: "result" }]} at={[ex + 4, ex + 20, ex + 24, cue("thì CFF là cộng 200", 21.0), cue("thì CFF là cộng 200", 21.0) + 4]} />
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="CFF dương" icon={HandCoins} at={cue("CFF dương nghĩa là", 24.0)}>
              <NoteLine at={cue("CFF dương nghĩa là", 24.0)}>Nhận vốn nhiều hơn trả ra</NoteLine>
            </NoteCard>
            <NoteCard label="CFF âm" icon={Wallet} tone="loss" at={cue("CFF âm nghĩa là", 29.0)}>
              <NoteLine at={cue("CFF âm nghĩa là", 29.0)}>Trả nợ, cổ tức nhiều hơn nhận vào</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Không dấu nào tự tốt hay xấu" />
    <Full gap={24}>
      <ColumnCards
        height={280}
        cards={[
          { title: "Đến từ đâu?", text: "Tiền đến từ hoạt động nào", icon: Banknote, at: cue("Tiền đến từ hoạt động nào", 6.0), tag: "1" },
          { title: "Dùng vào đâu?", text: "Tiền được dùng vào việc gì", icon: Wallet, at: cue("Tiền được dùng vào việc gì", 8.0), tag: "2" },
          { title: "Lặp lại không?", text: "Việc đó có lặp lại được không", icon: RefreshCw, at: cue("có lặp lại được không", 10.0), tag: "3" },
        ]}
      />
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="CFO cao, có thể không bền" icon={TriangleAlert} tone="loss" at={cue("Ví dụ, CFO cao", 13.0)}>
            <NoteLine at={cue("kéo dài thời hạn trả nhà cung cấp", 15.0)}>Nhờ kéo dài thời hạn trả nhà cung cấp</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="CFI âm, có thể hợp lý" icon={Factory} at={cue("Ngược lại, CFI âm", 20.0)}>
            <NoteLine at={cue("vì xây nhà máy mới", 21.0)}>Xây nhà máy mới, tạo lợi ích các năm sau</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => {
  const f = cue("Tiền và tương đương tiền cuối kỳ bằng", 4.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đối chiếu tiền đầu kỳ và cuối kỳ" />
      <Full gap={24}>
        <NoteCard label="Phép đối chiếu cuối báo cáo" icon={Sigma} tone="ink" at={cue("luôn có một phép đối chiếu", 1.5)}>
          <FormulaLine
            size={26}
            terms={[{ text: "Tiền cuối kỳ", kind: "result" }, { text: "=", kind: "op" }, { text: "Tiền đầu kỳ" }, { text: "+", kind: "op" }, { text: "CFO + CFI + CFF" }, { text: "+", kind: "op" }, { text: "Tỷ giá" }]}
            at={[f, f + 4, cue("bằng tiền đầu kỳ", 6.0), cue("cộng thay đổi tiền thuần", 8.0), cue("tức tổng ba dòng tiền", 10.0), cue("cộng ảnh hưởng tỷ giá", 12.0), cue("cộng ảnh hưởng tỷ giá", 12.0) + 4]}
          />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="So với bảng cân đối" icon={Scale} at={cue("hãy so số cuối kỳ", 15.0)}>
              <NoteLine at={cue("hãy so số cuối kỳ", 15.0)}>Dòng tiền và tương đương tiền</NoteLine>
              <NoteLine at={cue("Nếu hai số khác nhau", 19.0)} bullet="!">
                Khác nhau, tiền bị hạn chế: đọc thuyết minh
              </NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Vì sao cần" icon={CircleCheck} at={cue("Phép đối chiếu này giúp bạn", 24.0)}>
              <NoteLine at={cue("đúng số, đúng kỳ", 26.0)}>Đúng số, đúng kỳ, đúng phạm vi hợp nhất hay riêng</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Năm 2025 · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { net: string; end: string; at1: number; at2: number }) => [
  { label: "Tiền đầu năm", value: "500", valueAt: cue("Đầu năm 2025, tiền là 500", 4.0) },
  { label: "CFO", value: "+500", valueAt: cue("CFO là cộng 500", 6.0) },
  { label: "CFI", value: "−700", valueAt: cue("CFI là trừ 700", 8.0) },
  { label: "CFF", value: "+300", valueAt: cue("CFF là cộng 300", 10.0) },
  { label: "Ảnh hưởng tỷ giá", value: "+50", valueAt: cue("tăng thêm 50", 12.0) },
  { label: "Thay đổi tiền thuần (ba hoạt động)", value: ans.net, total: true, valueAt: ans.at1 },
  { label: "Tiền cuối năm", value: ans.end, total: true, valueAt: ans.at2 },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính thay đổi tiền thuần", 14.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Tiền của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={54} rows={mpRows(cue, { net: "?", end: "?", at1: ask, at2: ask })} at={[4, 8, 12, 16, 20, 24, 28]} highlights={[{ row: 5, from: ask, to: frames }, { row: 6, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 18.0)} countFrom={speechFrames + 12} seconds={5} prompt="Thay đổi tiền thuần? Tiền cuối năm?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("là 500 trừ 700 cộng 300", 2.0);
  const end = cue("Tiền cuối kỳ là 500", 9.0);
  const read = cue("Đọc thế nào", 15.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Waterfall
            at={a}
            width={1000}
            height={330}
            max={1100}
            title="Minh Phát 2025 · tỷ đồng"
            steps={[
              { label: "Đầu năm", value: 500, kind: "total", at: a },
              { label: "CFO", value: 500, kind: "plus", at: a + 8, text: "+500" },
              { label: "CFI", value: 700, kind: "minus", at: a + 16, text: "−700" },
              { label: "CFF", value: 300, kind: "plus", at: a + 24, text: "+300" },
              { label: "Tỷ giá", value: 50, kind: "plus", at: cue("Cộng ảnh hưởng tỷ giá 50", 6.0), text: "+50" },
              { label: "Cuối năm", value: 650, kind: "total", at: end },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={21} terms={[{ text: "500 − 700 + 300" }, { text: "=", kind: "op" }, { text: "+100", kind: "result" }]} at={[a, a + 10, cue("bằng cộng 100", 4.0)]} />
              <FormulaLine size={21} terms={[{ text: "500 + 100 + 50" }, { text: "=", kind: "op" }, { text: "650", kind: "result" }]} at={[end, end + 10, cue("bằng 650", 12.0)]} okAt={cue("khớp với số ở chương 3", 13.0)} />
            </NoteCard>
            <NoteCard label="Đọc thế nào" icon={FileSearch} tone="ink" at={read}>
              <NoteLine at={cue("gồm 650 chi mua tài sản cố định", 17.0)}>CFI: 650 mua tài sản cố định, 50 đầu tư khác</NoteLine>
              <NoteLine at={cue("phần còn thiếu đến từ hoạt động tài chính", 25.0)}>Kinh doanh 500 chưa đủ; phần thiếu từ CFF +300</NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 30.0)}>
              <NoteLine at={cue("quên dòng ảnh hưởng tỷ giá", 31.0)}>Quên tỷ giá: ra 600 thay vì 650</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Bỏ qua tỷ giá. CFO +400 tỷ, CFI −300 tỷ, CFF −50 tỷ. Thay đổi tiền thuần từ ba hoạt động?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "+50 tỷ", at: cue("A, cộng 50", 10.0), why: "400 − 300 − 50 = +50" },
  { key: "B", text: "+150 tỷ", at: cue("B, cộng 150", 11.5), why: "Quên trừ CFF" },
  { key: "C", text: "+400 tỷ", at: cue("C, cộng 400", 13.0), why: "Chỉ lấy CFO" },
  { key: "D", text: "−50 tỷ", at: cue("D, trừ 50", 14.5), why: "Lấy CFF thay cho tổng" },
];

const S11: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="A" countFrom={speechFrames + 10} seconds={5} />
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
        answer="A"
        revealAt={cue("Đáp án là A", 0.2)}
        whyAt={{ A: cue("400 trừ 300", 1.5), B: cue("B quên", 5.0), C: cue("C chỉ lấy", 6.5), D: cue("Còn D", 8.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("CFO là cộng 6.096", 6.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: ba dòng tiền năm 2025" />
      <TwoCol
        left={
          <Stack gap={10}>
            <Waterfall
              at={a}
              width={1000}
              height={320}
              max={11500}
              title="MWG hợp nhất 2025 · tỷ đồng"
              steps={[
                { label: "Đầu năm", value: 4897, kind: "total", at: a, text: "4.897" },
                { label: "CFO", value: 6096, kind: "plus", at: a, text: "+6.096" },
                { label: "CFI", value: 6661, kind: "minus", at: cue("CFI là trừ 6.661", 8.0), text: "−6.661" },
                { label: "CFF", value: 667, kind: "plus", at: cue("CFF là cộng 667", 10.0), text: "+667" },
                { label: "Cuối năm", value: 5000, kind: "total", at: cue("lên 5.000 tỷ cuối năm", 19.0), text: "5.000" },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("tiền thuần tăng khoảng 103", 12.0)} value="≈ +103" label="Tiền thuần từ ba dòng" tone="teal" />
            <NoteCard label="Làm tròn và tỷ giá" icon={Lightbulb} at={cue("lệch một tỷ", 15.0)}>
              <NoteLine at={cue("lệch một tỷ", 15.0)}>Cộng số đã làm tròn lệch 1 tỷ</NoteLine>
              <NoteLine at={cue("Ảnh hưởng tỷ giá rất nhỏ", 22.0)}>Tỷ giá: chưa tới 1 tỷ</NoteLine>
              <NoteLine at={cue("khớp với bảng cân đối", 26.0)}>Khớp bảng cân đối (chương 3)</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const open = cue("Nhưng hãy mở ra", 5.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Mở CFI của MWG" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · dòng tiền đầu tư 2025"
              subtitle="Hợp nhất · tỷ đồng"
              column="Tiền"
              rowHeight={46}
              at={[open]}
              rows={[
                { label: "Mua sắm tài sản cố định, dài hạn", value: "−888", valueAt: cue("chỉ 888 tỷ", 7.0) },
                { label: "Chi tiền gửi có kỳ hạn, cho vay", value: "−56.848", valueAt: cue("chi ra 56.848", 11.0) },
                { label: "Thu hồi tiền gửi", value: "+48.660", valueAt: cue("thu hồi 48.660", 13.0) },
                { label: "Thu lãi tiền gửi, cho vay", value: "+2.515", valueAt: cue("cộng 2.515", 19.0) },
                { label: "Khác (góp vốn, thanh lý...)", value: "≈ −100", dim: true, valueAt: cue("cộng 2.515", 19.0) + 10 },
                { label: "CFI", value: "−6.661", total: true, valueAt: cue("Nhìn qua, CFI", 0.5) },
              ]}
              highlights={[
                { row: 1, from: cue("chi ra 56.848", 11.0), to: cue("ròng khoảng trừ 8.188", 15.0) + 60 },
                { row: 2, from: cue("thu hồi 48.660", 13.0), to: cue("ròng khoảng trừ 8.188", 15.0) + 60 },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("ròng khoảng trừ 8.188", 15.0)} value="≈ −8.188" label="Tiền gửi, cho vay ròng" tone="ink" />
            <NoteCard label="Nối với bài 3.3" icon={PiggyBank} at={cue("Đây cũng là khoản đầu tư", 22.0)}>
              <NoteLine at={cue("Đây cũng là khoản đầu tư", 22.0)}>Thành đầu tư đáo hạn 33.874 trên bảng cân đối</NoteLine>
            </NoteCard>
            <NoteCard label="CFI âm vì" icon={Lightbulb} tone="ink" at={cue("Vậy CFI âm của MWG", 28.0)}>
              <NoteLine at={cue("Vậy CFI âm của MWG", 28.0)}>Chủ yếu chuyển sang tiền gửi, chưa phải mở rộng cửa hàng</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("Tiền thu từ đi vay", 2.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Mở CFF của MWG" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · dòng tiền tài chính 2025"
              subtitle="Hợp nhất · tỷ đồng"
              column="Tiền"
              rowHeight={46}
              at={[a]}
              rows={[
                { label: "Tiền thu từ đi vay", value: "+98.550", valueAt: cue("Tiền thu từ đi vay là 98.550", 3.0) },
                { label: "Tiền trả nợ gốc vay", value: "−95.872", valueAt: cue("tiền trả nợ gốc là 95.872", 6.0) },
                { label: "Cổ tức đã trả", value: "−1.478", valueAt: cue("MWG trả cổ tức 1.478", 16.0) },
                { label: "Mua lại cổ phiếu", value: "−816", valueAt: cue("chi 816 tỷ mua lại", 19.0) },
                { label: "Phát hành (cổ đông không kiểm soát)", value: "+284", valueAt: cue("thu 284 tỷ", 22.0) },
                { label: "CFF", value: "+667", total: true, valueAt: cue("CFF là cộng 667", 25.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("ròng chỉ khoảng cộng 2.678", 12.0)} value="≈ +2.678" label="Vay ròng" tone="ink" />
            <NoteCard label="Vì sao số lớn" icon={RefreshCw} at={cue("Con số rất lớn", 8.0)}>
              <NoteLine at={cue("vay ngắn hạn được vay và trả nhiều vòng", 10.0)}>Vay ngắn hạn vay, trả nhiều vòng trong năm</NoteLine>
            </NoteCard>
            <NoteCard label="Bài học" icon={Lightbulb} tone="ink" at={cue("hãy xem số ròng", 30.0)}>
              <NoteLine at={cue("hãy xem số ròng", 30.0)}>Xem số ròng, đừng bị hai số gộp làm choáng</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const a = cue("Năm đó, CFO", 2.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="So với năm 2024" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · hợp nhất"
              subtitle="Tỷ đồng"
              column="2024 · 2025"
              rowHeight={48}
              at={[a]}
              rows={[
                { label: "CFO", value: "+8.517 · +6.096", valueAt: a },
                { label: "CFI", value: "−11.743 · −6.661", valueAt: cue("CFI là trừ 11.743", 5.0) },
                { label: "CFF", value: "+2.757 · +667", valueAt: cue("CFF là cộng 2.757", 8.0) },
                { label: "Tiền thuần", value: "−468 · +103", total: true, valueAt: cue("Tiền thuần giảm 468", 11.0) },
                { label: "Tiền cuối năm", value: "4.897 · 5.000", total: true, valueAt: cue("từ 5.366 xuống 4.897", 14.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Kém đi? Chưa chắc" icon={FileSearch} tone="ink" at={cue("Chưa chắc", 19.0)}>
              <NoteLine at={cue("Tương đương tiền chỉ gồm", 20.0)}>Tương đương tiền: đáo hạn thường không quá 3 tháng</NoteLine>
              <NoteLine at={cue("Tiền gửi kỳ hạn dài hơn", 25.0)}>Kỳ hạn dài hơn: đầu tư đáo hạn, năm 2024 tăng mạnh</NoteLine>
            </NoteCard>
            <NoteCard label="Bẫy" icon={CircleX} tone="loss" at={cue("Bẫy ở đây", 31.0)}>
              <NoteLine at={cue("Bẫy ở đây", 31.0)}>Chỉ nhìn tiền cuối kỳ rồi kết luận</NoteLine>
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
          { title: "Cuộn phim ba dòng", text: "Kinh doanh, đầu tư, tài chính trong một giai đoạn", icon: Film, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Không dấu nào tự tốt xấu", text: "Đến từ đâu, dùng vào đâu, có lặp lại; mở từng dòng ra", icon: Scale, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "Đối chiếu đầu kỳ, cuối kỳ", text: "Đầu kỳ + ba dòng + tỷ giá = cuối kỳ trên bảng cân đối", icon: CircleCheck, at: cue("Thứ ba", 18.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["CFO, CFI, CFF", "Ảnh hưởng tỷ giá", "Tiền đầu kỳ, cuối kỳ", "Tự cộng lại để đối chiếu", "Khoản lớn nhất của mỗi dòng"];
  const next = cue("Bài sau", 24.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Báo cáo lưu chuyển tiền tệ năm gần nhất của một doanh nghiệp"
            column="Ghi"
            rowHeight={52}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 19.0)}>
              <AppPath steps={[{ label: "Bài 4.1 · tab Thực hành", at: cue("tab Thực hành", 21.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 4.2" icon={Users} at={next}>
              <NoteLine at={cue("Minh Phát lãi 272", 27.0)}>Minh Phát: lãi 272, CFO 500</NoteLine>
              <NoteLine at={cue("MWG lãi 7.073", 31.0)}>MWG: lãi 7.073, CFO 6.096. Vì sao lệch?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai41 = bpLesson({
  badge: "Phân tích cơ bản · Bài 4.1",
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
    scene1: [["Năm", "than_thien"], ["Vậy tiền đã đến từ đâu", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Ở", "nghiem_tuc"]],
    scene4: [["Nhóm", "nghiem_tuc"]],
    scene5: [["Nhóm", "nghiem_tuc"]],
    scene6: [["Nhóm", "nghiem_tuc"]],
    scene7: [["Không", "nghiem_tuc"], ["Ví dụ, CFO cao", "hoai_nghi"]],
    scene8: [["Cuối", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Đọc thế nào", "nghiem_tuc"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Nhìn", "hoai_nghi"], ["Nhưng hãy mở ra", "nghiem_tuc"]],
    scene15: [["Giờ", "nghiem_tuc"]],
    scene16: [["So", "nghiem_tuc"], ["Có phải MWG kém đi", "hoai_nghi"], ["Bẫy ở đây", "lo_lang"]],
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
