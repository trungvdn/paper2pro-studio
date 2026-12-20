import React from "react";
import {
  Banknote,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Clock,
  FileSearch,
  HandCoins,
  Landmark,
  Lightbulb,
  Lock,
  Package,
  Receipt,
  Scale,
  ShieldCheck,
  Sigma,
  Store,
  TriangleAlert,
  Truck,
  Users,
  Wallet,
  Waves,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, BalanceColumns, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, Timeline } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C3 } from "./Chuong3Bai31";

/**
 * Khóa Phân tích cơ bản, bài 3.4 Khả năng thanh toán và nghĩa vụ đến hạn, bản giảng đầy đủ "Bàn phân tích".
 * Bài cuối chương 3, có bảng tổng kết chương với MWG. Lời đọc `scripts/co-ban/3-4/`, giọng `public/co-ban/3-4/`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC = "Nguồn: báo cáo tài chính hợp nhất 2025 của MWG (đã kiểm toán), báo cáo thường niên 2025, tr. 23, 78–83. Tỷ đồng.";
const Src: React.FC = () => <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{SRC}</div>;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("có 4.000 tỷ tài sản ngắn hạn", 1.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Đủ tiền trả nợ đến hạn không?" />
      <TwoCol
        left={
          <BalanceColumns
            title="Minh Phát 31/12/2025 · tỷ đồng"
            max={4000}
            height={330}
            colWidth={300}
            signs={[{ text: "vs", at: cue("phải trả 3.200", 6.0) }]}
            cols={[
              {
                title: "Tài sản ngắn hạn",
                total: "4.000",
                at: a,
                segs: [
                  { label: "Hàng tồn kho", value: 2000, text: "2.000", at: a, tone: "marker", litAt: cue("có 2.000 tỷ là hàng tồn kho", 14.0), tag: "chưa bán" },
                  { label: "Tiền, phải thu, khác", value: 2000, text: "2.000", at: a, tone: "teal" },
                ],
              },
              {
                title: "Nợ ngắn hạn (12 tháng)",
                total: "3.200",
                at: cue("phải trả 3.200", 6.0),
                segs: [{ label: "Nợ ngắn hạn", value: 3200, text: "3.200", at: cue("phải trả 3.200", 6.0), tone: "loss" }],
              },
            ]}
          />
        }
        right={
          <NoteCard label="Câu hỏi của bài" icon={Scale} tone="ink" at={cue("Nhìn qua", 9.0)}>
            <NoteLine at={cue("có vẻ đủ", 11.0)}>4.000 &gt; 3.200: có vẻ đủ</NoteLine>
            <NoteLine at={cue("Vậy Minh Phát có đủ khả năng thanh toán", 18.0)} bullet="?">
              Nhưng một nửa là hàng chưa bán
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
          { title: "Tỷ số thanh toán hiện hành", text: "Tài sản ngắn hạn ÷ nợ ngắn hạn", icon: Sigma, at: cue("Một, tính", 3.0), tag: "1" },
          { title: "Tỷ số thanh toán nhanh", text: "Cách tính giản lược: trừ hàng tồn kho", icon: Waves, at: cue("Hai, tính", 6.0), tag: "2" },
          { title: "Đọc cùng chất lượng và lịch trả nợ", text: "Thay vì so với một ngưỡng cố định", icon: FileSearch, at: cue("Ba, đọc", 9.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("bài cuối của chương 3", 15.0)} current={3} lessons={LESSONS_C3} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, doanh nghiệp bán 100", 6.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Có lãi vẫn có thể thiếu tiền" />
      <Full gap={0}>
        <Timeline
          width={1728}
          marks={[
            { label: "Ngày 0", note: "Bán 100 tỷ hàng chịu", at: ex },
            { label: "Ngày 30", note: "Trả nhà cung cấp", at: cue("trong 30 ngày", 12.0), tone: "loss" },
            { label: "Ngày 90", note: "Khách trả tiền", at: cue("trong 30 ngày", 12.0) + 15, tone: "ink" },
          ]}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Lý do là thời điểm" icon={Clock} tone="ink" at={cue("Lý do là thời điểm", 4.0)}>
              <NoteLine at={cue("vẫn có lãi", 16.0)}>Trên báo cáo kết quả kinh doanh: vẫn có lãi</NoteLine>
              <NoteLine at={cue("trong 60 ngày ở giữa", 19.0)}>60 ngày ở giữa: tiền ra trước, tiền vào sau</NoteLine>
              <NoteLine at={cue("Nếu thêm một khoản vay đến hạn", 24.0)} bullet="!">
                Thêm khoản vay đến hạn đúng lúc đó: áp lực lớn hơn
              </NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Cần đo" icon={Scale} at={cue("Vì vậy, ta cần đo", 29.0)}>
              <NoteLine at={cue("Vì vậy, ta cần đo", 29.0)}>Tài sản sắp thành tiền có đủ cho nghĩa vụ sắp đến hạn?</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const f = cue("bằng tài sản ngắn hạn chia", 3.0);
  const ex = cue("Ví dụ, tài sản ngắn hạn 1.500", 17.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tỷ số thanh toán hiện hành" />
      <Full gap={22}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={cue("Tỷ số đầu tiên", 0.5)}>
          <FormulaLine size={30} terms={[{ text: "Hiện hành", kind: "result" }, { text: "=", kind: "op" }, { text: "Tài sản ngắn hạn" }, { text: "÷", kind: "op" }, { text: "Nợ ngắn hạn" }]} at={[cue("Tỷ số đầu tiên", 0.5), f, f + 4, f + 20, f + 26]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Trong vòng 12 tháng" icon={CalendarRange} at={cue("Tài sản ngắn hạn là tài sản dự kiến", 7.0)}>
              <NoteLine at={cue("Tài sản ngắn hạn là tài sản dự kiến", 7.0)}>Tài sản ngắn hạn: dự kiến thu về tiền, hoặc dùng hết</NoteLine>
              <NoteLine at={cue("Nợ ngắn hạn là nghĩa vụ", 12.0)}>Nợ ngắn hạn: nghĩa vụ đến hạn</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Scale} at={ex}>
              <FormulaLine size={26} terms={[{ text: "1.500 ÷ 1.000" }, { text: "=", kind: "op" }, { text: "1,5 lần", kind: "result" }]} at={[ex + 6, cue("tỷ số hiện hành là 1,5", 21.0), cue("tỷ số hiện hành là 1,5", 21.0) + 6]} />
              <NoteLine at={cue("Cứ 1 đồng nợ ngắn hạn", 24.0)}>1 đồng nợ ngắn hạn, 1,5 đồng tài sản ngắn hạn</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const f = cue("Cách tính giản lược", 12.0);
  const ex = cue("Với ví dụ trên", 19.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tỷ số thanh toán nhanh" />
      <Full gap={22}>
        <NoteCard label="Công thức (giản lược)" icon={Sigma} tone="ink" at={cue("tỷ số thanh toán nhanh", 9.0)}>
          <FormulaLine size={28} terms={[{ text: "Nhanh", kind: "result" }, { text: "=", kind: "op" }, { text: "(Tài sản ngắn hạn − Hàng tồn kho)" }, { text: "÷", kind: "op" }, { text: "Nợ ngắn hạn" }]} at={[cue("tỷ số thanh toán nhanh", 9.0), f, f + 4, cue("rồi chia cho nợ ngắn hạn", 16.0), cue("rồi chia cho nợ ngắn hạn", 16.0) + 4]} />
          <NoteLine at={cue("Hàng tồn kho phải bán được", 4.0)}>Tồn kho phải bán được, nhiều khi còn chờ thu tiền</NoteLine>
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tồn kho 600" icon={Package} at={ex}>
              <FormulaLine size={24} terms={[{ text: "(1.500 − 600) ÷ 1.000" }, { text: "=", kind: "op" }, { text: "0,9 lần", kind: "result" }]} at={[cue("1.500 trừ 600", 23.0), cue("ra 0,9", 28.0), cue("ra 0,9", 28.0) + 6]} />
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Lưu ý" icon={TriangleAlert} tone="loss" at={cue("Lưu ý, cách giản lược", 30.0)}>
              <NoteLine at={cue("vẫn tính cả khoản phải thu", 31.0)}>Vẫn tính cả phải thu</NoteLine>
              <NoteLine at={cue("Nếu phải thu khó đòi", 34.0)}>Phải thu khó đòi: thanh toán thật yếu hơn con số</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Trên 1 chưa chắc an toàn" />
    <Full gap={26}>
      <ColumnCards
        height={250}
        cards={[
          { title: "Phải thu quá hạn", text: "Khó thu về đúng hạn", icon: Users, at: cue("Phải thu có thể đã quá hạn", 5.0), tag: "1" },
          { title: "Tồn kho khó bán", text: "Hoặc phải giảm giá mới bán được", icon: Package, at: cue("Hàng tồn kho có thể khó bán", 9.0), tag: "2" },
          { title: "Tiền bị hạn chế", text: "Ví dụ tiền gửi bảo đảm khoản vay", icon: Lock, at: cue("tiền có thể bị hạn chế", 14.0), tag: "3" },
        ]}
      />
      <NoteCard label="Nhớ" icon={Lightbulb} at={cue("Con số trên bảng cân đối", 21.0)}>
        <NoteLine at={cue("Con số trên bảng cân đối", 21.0)}>Giá trị ghi sổ, chưa phải số tiền chắc chắn có trong tay</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => {
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Dưới 1 chưa chắc nguy hiểm" />
      <TwoCol
        left={
          <ChipGrid
            cols={1}
            height={92}
            chips={[
              { title: "Khách trả tiền ngay lúc mua", text: "Phải thu rất nhỏ", icon: Store, at: cue("Khách hàng trả tiền ngay", 8.0) },
              { title: "Nhà cung cấp cho trả sau", text: "Phải trả người bán lớn", icon: Truck, at: cue("nhà cung cấp cho doanh nghiệp thời hạn trả sau", 12.0) },
              { title: "Hàng bán ra, tiền về, rồi mới trả", text: "Mô hình có thể vận hành ổn với tỷ số thấp", icon: Wallet, at: cue("Hàng bán ra, tiền về", 16.0) },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Không có ngưỡng chung" icon={TriangleAlert} tone="loss" at={cue("không có một ngưỡng duy nhất", 23.0)}>
              <NoteLine at={cue("không có một ngưỡng duy nhất", 23.0)}>Không có ngưỡng phù hợp cho mọi ngành</NoteLine>
            </NoteCard>
            <NoteCard label="So với" icon={Scale} tone="ink" at={cue("Hãy so với chính doanh nghiệp", 27.0)}>
              <NoteLine at={cue("Hãy so với chính doanh nghiệp", 27.0)}>Chính doanh nghiệp qua các năm</NoteLine>
              <NoteLine at={cue("doanh nghiệp cùng mô hình", 30.0)}>Doanh nghiệp cùng mô hình</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Đọc cùng những gì" />
    <Full gap={22}>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Bên tài sản" icon={Banknote} at={cue("Bên tài sản", 5.0)}>
            <NoteLine at={cue("tiền và tiền gửi có thể sử dụng", 6.0)}>Tiền và tiền gửi có thể sử dụng</NoteLine>
            <NoteLine at={cue("phải thu nào sắp đến hạn", 9.0)}>Phải thu nào sắp đến hạn</NoteLine>
            <NoteLine at={cue("chất lượng hàng tồn kho", 11.0)}>Chất lượng hàng tồn kho</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Bên nợ" icon={Receipt} tone="loss" at={cue("Bên nợ", 13.0)}>
            <NoteLine at={cue("vay ngắn hạn", 14.0)}>Vay ngắn hạn</NoteLine>
            <NoteLine at={cue("phải trả nhà cung cấp", 15.5)}>Phải trả nhà cung cấp</NoteLine>
            <NoteLine at={cue("tiền khách ứng trước", 17.0)}>Tiền khách ứng trước</NoteLine>
          </NoteCard>
        </div>
      </div>
      <NoteCard label="Quan trọng nhất: lịch đáo hạn trong thuyết minh" icon={CalendarRange} tone="ink" at={cue("quan trọng nhất là lịch đáo hạn", 19.0)}>
        <NoteLine at={cue("khoản nào phải trả trước", 22.0)}>Khoản nào phải trả trước, khoản nào thu về trước</NoteLine>
        <NoteLine at={cue("Tỷ số là điểm bắt đầu", 26.0)} bullet="→">
          Tỷ số là điểm bắt đầu của câu hỏi, không phải câu trả lời
        </NoteLine>
      </NoteCard>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "31/12/2025 · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { cur: string; quick: string; at1: number; at2: number }) => [
  { label: "Tài sản ngắn hạn", value: "4.000", valueAt: cue("tài sản ngắn hạn là 4.000", 5.0) },
  { label: "· Trong đó: hàng tồn kho", value: "2.000", valueAt: cue("hàng tồn kho 2.000", 7.0) },
  { label: "Nợ ngắn hạn", value: "3.200", valueAt: cue("Nợ ngắn hạn là 3.200", 9.0) },
  { label: "Tỷ số thanh toán hiện hành", value: ans.cur, total: true, valueAt: ans.at1 },
  { label: "Tỷ số thanh toán nhanh", value: ans.quick, total: true, valueAt: ans.at2 },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính tỷ số", 11.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Khả năng thanh toán của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={62} rows={mpRows(cue, { cur: "?", quick: "?", at1: ask, at2: ask })} at={[4, 8, 12, 16, 20]} highlights={[{ row: 3, from: ask, to: frames }, { row: 4, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 15.0)} countFrom={speechFrames + 12} seconds={5} prompt="Tỷ số hiện hành và tỷ số nhanh?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("Tỷ số hiện hành bằng 4.000", 1.0);
  const b = cue("Tỷ số nhanh bằng 4.000", 6.0);
  const read = cue("Đọc thế nào", 20.0);
  const err = cue("Chỗ hay nhầm", 42.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Stack gap={14}>
            <ReportCard {...MP} rowHeight={46} rows={mpRows(() => -60, { cur: "1,25 lần", quick: "0,625 lần", at1: a + 10, at2: b + 10 })} at={[-60]} />
            <NoteCard label="Đọc thế nào" icon={FileSearch} tone="ink" at={read}>
              <NoteLine at={cue("Một nửa tài sản ngắn hạn là tồn kho", 22.0)}>Một nửa là tồn kho: phụ thuộc bán hàng, thu tiền</NoteLine>
              <NoteLine at={cue("số ngày tồn kho của Minh Phát", 28.0)}>Bài 3.2: tồn kho khoảng 79 ngày</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={22} terms={[{ text: "4.000 ÷ 3.200" }, { text: "=", kind: "op" }, { text: "1,25", kind: "result" }]} at={[a, a + 8, cue("bằng 1,25", 3.0)]} />
              <FormulaLine size={22} terms={[{ text: "(4.000 − 2.000) ÷ 3.200" }, { text: "=", kind: "op" }, { text: "0,625", kind: "result" }]} at={[b, b + 10, cue("ra 0,625", 10.0)]} okAt={cue("ra 0,625", 10.0) + 12} />
            </NoteCard>
            <StatCard compact width="100%" at={cue("Riêng tiền và tiền gửi", 13.0)} value="650 ≈ 1/5" label="Tiền dùng được so với nợ ngắn hạn" tone="ink" />
            <NoteCard label="Chưa đủ để kết luận" icon={TriangleAlert} tone="loss" at={cue("Các tỷ số cho thấy cần kiểm tra", 33.0)}>
              <NoteLine at={cue("chưa đủ để kết luận", 36.0)}>Cần lịch thu chi và điều khoản nợ</NoteLine>
              <NoteLine at={err} bullet="!">
                Nhầm: cộng tồn kho thay vì trừ
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Tài sản ngắn hạn 3.000 tỷ đồng, trong đó tồn kho 1.000 tỷ đồng. Nợ ngắn hạn 2.000 tỷ đồng. Tỷ số thanh toán nhanh giản lược?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "0,5 lần", at: cue("A, 0,5", 10.0), why: "Lấy tồn kho chia nợ ngắn hạn" },
  { key: "B", text: "1,0 lần", at: cue("B, 1,0", 11.5), why: "(3.000 − 1.000) ÷ 2.000 = 1,0" },
  { key: "C", text: "1,5 lần", at: cue("C, 1,5", 13.0), why: "Tỷ số hiện hành, chưa trừ tồn kho" },
  { key: "D", text: "2,0 lần", at: cue("D, 2,0", 14.5), why: "Cộng tồn kho vào thay vì trừ đi" },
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
        whyAt={{ B: cue("3.000 trừ 1.000", 1.5), A: cue("A lấy tồn kho", 6.0), C: cue("C là tỷ số hiện hành", 8.0), D: cue("Còn D", 11.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const c = cue("Tỷ số hiện hành khoảng 1,52", 11.0);
  const q = cue("tỷ số nhanh khoảng 0,98", 18.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: hai tỷ số" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="Hiện hành" icon={Scale} at={c}>
              <FormulaLine size={26} terms={[{ text: "77.202 ÷ 50.770" }, { text: "≈", kind: "op" }, { text: "1,52 lần", kind: "result" }]} at={[cue("Tài sản ngắn hạn 77.202", 5.0), c, c + 6]} />
            </NoteCard>
            <NoteCard label="Nhanh (giản lược)" icon={Waves} tone="ink" at={cue("Trừ tồn kho 27.267", 13.0)}>
              <FormulaLine size={26} terms={[{ text: "(77.202 − 27.267) ÷ 50.770" }, { text: "≈", kind: "op" }, { text: "0,98 lần", kind: "result" }]} at={[cue("Trừ tồn kho 27.267", 13.0), q, q + 6]} />
            </NoteCard>
            <Src />
          </Stack>
        }
        right={
          <>
            <HBars
              title="MWG · 2024 → 2025"
              at={cue("Cuối năm 2024", 21.0)}
              max={1.8}
              labelWidth={170}
              barHeight={34}
              bars={[
                { label: "Hiện hành 2024", value: 1.56, text: "1,56", at: cue("Cuối năm 2024", 21.0), tone: "ink" },
                { label: "Hiện hành 2025", value: 1.52, text: "1,52", at: cue("Cuối năm 2024", 21.0) + 8 },
                { label: "Nhanh 2024", value: 1.03, text: "1,03", at: cue("1,56 và 1,03", 24.0), tone: "ink" },
                { label: "Nhanh 2025", value: 0.98, text: "0,98", at: cue("1,56 và 1,03", 24.0) + 8 },
              ]}
            />
            <NoteCard label="Khớp báo cáo thường niên" icon={CircleCheck} at={cue("toàn bộ nợ phải trả của MWG", 32.0)}>
              <NoteLine at={cue("toàn bộ nợ phải trả của MWG", 32.0)}>Toàn bộ nợ phải trả của MWG là nợ ngắn hạn</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Trong 77.202 tỷ", 3.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Tử số gồm những gì" />
      <TwoCol
        left={
          <HBars
            title="Tài sản ngắn hạn MWG 31/12/2025 · 77.202"
            at={a}
            max={36000}
            labelWidth={250}
            barHeight={40}
            footer={SRC}
            bars={[
              { label: "Đầu tư đáo hạn", value: 33874, text: "33.874", at: cue("33.874", 8.0) },
              { label: "Hàng tồn kho", value: 27267, text: "27.267", at: cue("hàng tồn kho 27.267", 13.0), tone: "marker" },
              { label: "Phải thu ngắn hạn", value: 10183, text: "10.183", at: cue("Phải thu ngắn hạn 10.183", 16.0), tone: "ink" },
              { label: "Tiền", value: 5000, text: "5.000", at: cue("Tiền 5.000", 18.0) },
              { label: "Khác", value: 878, text: "≈ 878", at: cue("khoảng 878", 20.0), tone: "ink" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Mở tử số ra" icon={FileSearch} tone="ink" at={cue("Hãy mở tử số ra xem", 1.5)}>
              <NoteLine at={cue("chủ yếu là tiền gửi có kỳ hạn", 10.0)}>Đầu tư đáo hạn: chủ yếu là tiền gửi có kỳ hạn</NoteLine>
            </NoteCard>
            <StatCard compact width="100%" at={cue("Như vậy, tiền và tiền gửi", 23.0)} value="≈ 1/2" label="Tiền và tiền gửi trong tài sản ngắn hạn" tone="teal" />
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("Trong 50.770 tỷ", 2.0);
  const cmp = cue("Đặt cạnh nhau", 15.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Mẫu số gồm những gì" />
      <TwoCol
        left={
          <HBars
            title="Nợ ngắn hạn MWG 31/12/2025 · 50.770"
            at={a}
            max={36000}
            labelWidth={250}
            barHeight={40}
            footer={SRC}
            bars={[
              { label: "Vay ngắn hạn", value: 29931, text: "29.931", at: cue("vay ngắn hạn 29.931", 4.0), tone: "loss" },
              { label: "Phải trả người bán", value: 13114, text: "13.114", at: cue("phải trả người bán 13.114", 8.0), tone: "ink" },
              { label: "Chi phí phải trả", value: 4474, text: "4.474", at: cue("Chi phí phải trả 4.474", 10.0), tone: "ink" },
              { label: "Khác", value: 3251, text: "≈ 3.251", at: cue("khoảng 3.251", 12.0), tone: "ink" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Đặt cạnh nhau" icon={Scale} at={cmp}>
              <FormulaLine size={22} terms={[{ text: "38.874 ÷ 50.770" }, { text: "≈", kind: "op" }, { text: "0,77", kind: "result" }]} at={[cue("khoảng 38.874", 18.0), cue("0,77 lần", 21.0), cue("0,77 lần", 21.0) + 6]} />
              <NoteLine at={cue("lớn hơn khoản vay ngắn hạn", 24.0)}>Tiền + tiền gửi &gt; vay ngắn hạn 29.931</NoteLine>
            </NoteCard>
            <NoteCard label="Trước khi ghép" icon={Lock} tone="loss" at={cue("đọc thuyết minh về kỳ hạn", 30.0)}>
              <NoteLine at={cue("đọc thuyết minh về kỳ hạn", 30.0)}>Đọc thuyết minh: kỳ hạn, tài sản bảo đảm</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const t1 = cue("Bẫy thứ nhất", 4.0);
  const t2 = cue("Bẫy thứ hai", 18.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Hai cái bẫy với MWG" />
      <Full gap={22}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Bẫy 1: dưới 1 là rủi ro ngay" icon={CircleX} tone="loss" at={t1}>
              <NoteLine at={t1}>Tỷ số nhanh 0,98 &lt; 1</NoteLine>
              <NoteLine at={cue("MWG là nhà bán lẻ", 9.0)}>Nhà bán lẻ: khách trả ngay, nhà cung cấp cho trả sau</NoteLine>
              <NoteLine at={cue("có thể vận hành với tỷ số thấp", 14.0)}>Mô hình có thể vận hành với tỷ số thấp</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Bẫy 2: phải thu là tiền khách nợ" icon={CircleX} tone="loss" at={t2}>
              <NoteLine at={cue("phải thu khách hàng chỉ khoảng 253", 22.0)}>Phải thu khách hàng chỉ ≈ 253</NoteLine>
              <NoteLine at={cue("khoảng 6.911", 25.0)}>Phần lớn ≈ 6.911 là cho vay ngắn hạn</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Cần biết" icon={FileSearch} tone="ink" at={cue("Tỷ số giản lược tính hết vào", 28.0)}>
          <NoteLine at={cue("cần biết đó là khoản gì", 30.0)}>Khoản gì, của ai, khi nào thu về</NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => {
  const t = cue("hãy ghép bốn bài lại", 2.0);
  return (
    <>
      <BpTitle kicker="Tổng kết chương" title="Chương 3 với MWG" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · hợp nhất"
              subtitle="Tỷ đồng · 31/12"
              column="2024 → 2025"
              rowHeight={44}
              at={[t]}
              rows={[
                { label: "Tổng tài sản (3.1)", value: "70.438 → 83.946", valueAt: cue("Tổng tài sản của MWG", 5.0) },
                { label: "Tồn kho (3.2)", value: "22.245 → 27.267", valueAt: cue("Tồn kho tăng từ", 10.0) },
                { label: "Số ngày tồn kho 2025 (3.2)", value: "≈ 72 ngày", valueAt: cue("khoảng 72 ngày", 14.0) },
                { label: "Nợ vay có lãi (3.3)", value: "27.300 → 29.931", valueAt: cue("Nợ vay có lãi từ", 17.0) },
                { label: "Vốn chủ sở hữu", value: "28.122 → 33.176", valueAt: cue("Vốn chủ từ", 21.0) },
                { label: "D/E (3.3)", value: "0,97 → 0,90", total: true, valueAt: cue("D/E từ 0,97", 24.0) },
                { label: "Hiện hành (3.4)", value: "1,56 → 1,52", total: true, valueAt: cue("Tỷ số hiện hành từ 1,56", 27.0) },
                { label: "Nhanh (3.4)", value: "1,03 → 0,98", total: true, valueAt: cue("tỷ số nhanh từ 1,03", 30.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Không con số nào tự nó tốt hay xấu" icon={Lightbulb} tone="ink" at={cue("danh sách câu hỏi", 37.0)}>
              <NoteLine at={cue("danh sách câu hỏi", 37.0)}>Bảng cho ta danh sách câu hỏi để đọc tiếp trong thuyết minh</NoteLine>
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
          { title: "Hai tỷ số", text: "Hiện hành = TSNH ÷ nợ NH; nhanh giản lược trừ tồn kho khỏi tử số", icon: Sigma, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Không có ngưỡng chung", text: "Trên 1 chưa chắc an toàn, dưới 1 chưa chắc nguy hiểm", icon: Scale, at: cue("Thứ hai", 10.0), tag: "2" },
          { title: "Mở tử số và mẫu số", text: "Chất lượng từng khoản, lịch đáo hạn trong thuyết minh", icon: FileSearch, at: cue("Thứ ba", 17.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const rows = ["Tổng tài sản, tài sản ngắn hạn", "Tiền có thể sử dụng, phải thu, tồn kho", "Nợ ngắn hạn, nợ vay có lãi, vốn chủ", "Hiện hành, nhanh giản lược, D/E", "4–6 câu: khoản mục cần tìm hiểu tiếp", "Hợp nhất hay riêng · ngày chốt"];
  const next = cue("Chương 4", 32.0);
  return (
    <>
      <BpTitle kicker="Tổng kết chương" title="Bài tổng kết và chương sau" />
      <TwoCol
        left={
          <Stack gap={14}>
            <ReportCard
              title="Bài tổng kết chương 3"
              subtitle="Một doanh nghiệp · báo cáo hai năm"
              column="Ghi"
              rowHeight={44}
              at={rows.map((_, i) => cue("chọn một doanh nghiệp", 2.0) + i * 7)}
              rows={rows.map((label) => ({ label, value: "…" }))}
            />
            <LessonStrip at={next - 30} current={4} lessons={LESSONS_C3} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 27.0)}>
              <AppPath steps={[{ label: "Bài 3.4 · tab Thực hành", at: cue("tab Thực hành", 29.0) }]} />
            </NoteCard>
            <NoteCard label="Chương 4 · Dòng tiền" icon={HandCoins} at={next}>
              <NoteLine at={cue("dòng tiền kinh doanh 500", 36.0)}>Minh Phát có lãi, dòng tiền kinh doanh 500</NoteLine>
              <NoteLine at={cue("tiền tăng từ 500 lên 650", 39.0)}>Tiền 500 → 650: đến từ đâu, đi về đâu?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai34 = bpLesson({
  badge: "Phân tích cơ bản · Bài 3.4",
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
    scene17: 4,
    scene18: 5,
    scene19: 5,
  },
  host: {
    scene1: [["Cuối", "than_thien"], ["Vậy Minh Phát", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Một", "nghiem_tuc"], ["Nếu thêm một khoản vay", "lo_lang"]],
    scene4: [["Tỷ", "nghiem_tuc"]],
    scene5: [["Nhưng", "hoai_nghi"], ["Cách tính", "nghiem_tuc"]],
    scene6: [["Tỷ", "nghiem_tuc"], ["Phải thu có thể", "lo_lang"]],
    scene7: [["Ngược", "than_thien"]],
    scene8: [["Khi", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Đọc thế nào", "nghiem_tuc"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Đừng", "nghiem_tuc"]],
    scene15: [["Giờ", "nghiem_tuc"], ["Nhưng như bài 3.3", "hoai_nghi"]],
    scene16: [["Có", "nghiem_tuc"], ["Bẫy thứ hai", "lo_lang"]],
    scene17: [["Trước", "than_thien"], ["Không có con số nào", "nghiem_tuc"]],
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
