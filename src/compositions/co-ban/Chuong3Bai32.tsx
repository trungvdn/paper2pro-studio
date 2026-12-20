import React from "react";
import {
  Boxes,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Clock,
  FileSearch,
  HandCoins,
  Lightbulb,
  PackageX,
  Receipt,
  RefreshCw,
  Sigma,
  Snowflake,
  Store,
  TriangleAlert,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, StepList } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C3 } from "./Chuong3Bai31";

/**
 * Khóa Phân tích cơ bản, bài 3.2 Vốn lưu động: hàng tồn kho và khoản phải thu, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/3-2.md`, lời đọc `scripts/co-ban/3-2/`, giọng `public/co-ban/3-2/`. Composition `CoBan-3-2`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC = "Nguồn: báo cáo tài chính hợp nhất 2025 của MWG (đã kiểm toán), báo cáo thường niên 2025, tr. 23, 78–79, 83. Tỷ đồng.";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Hàng nằm trong kho bao lâu?" />
    <Full gap={28}>
      <div style={{ display: "flex", gap: 28 }}>
        <StatCard compact at={cue("tăng từ 1.400", 3.0)} value="1.400 → 2.000" label="Tồn kho Minh Phát 2025 · tỷ đồng" width={720} tone="ink" />
        <div style={{ flex: 1 }}>
          <NoteCard label="Với nhà bán lẻ" icon={Store} at={cue("Với một nhà bán lẻ", 7.0)}>
            <NoteLine at={cue("tiền đã bỏ ra nhập hàng", 9.0)}>Hàng tồn kho là tiền đã bỏ ra nhập hàng, chưa bán được</NoteLine>
          </NoteCard>
        </div>
      </div>
      <NoteCard label="Hai câu hỏi của bài" icon={Clock} tone="loss" at={cue("Vậy trung bình", 14.0)}>
        <NoteLine at={cue("Vậy trung bình", 14.0)}>Một món hàng nằm trong kho bao nhiêu ngày mới bán được?</NoteLine>
        <NoteLine at={cue("Và khách hàng nợ", 19.0)}>Khách hàng nợ bao lâu mới trả tiền?</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S2: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Bài này học gì" />
    <Full gap={32}>
      <ColumnCards
        height={305}
        cards={[
          { title: "Vòng quay, số ngày tồn kho", text: "Hàng nằm trong kho bao lâu", icon: Boxes, at: cue("Một, tính", 3.0), tag: "1" },
          { title: "Số ngày phải thu", text: "Khách trả tiền sau bao lâu", icon: Receipt, at: cue("Hai, ước tính", 7.0), tag: "2" },
          { title: "Tăng nhanh là câu hỏi", text: "Cần kiểm tra, chưa phải bằng chứng sai phạm", icon: FileSearch, at: cue("Ba, giải thích", 10.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("bài thứ hai của chương 3", 15.0)} current={1} lessons={LESSONS_C3} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, hai cửa hàng", 15.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tiền nằm trong vòng quay" />
      <TwoCol
        left={
          <StepList
            size={28}
            gap={14}
            items={[
              { title: "Tiền", text: "Bỏ tiền ra nhập hàng", icon: Wallet, at: cue("Bỏ tiền ra nhập hàng", 4.0) },
              { title: "Hàng tồn kho", text: "Hàng nằm trong kho", icon: Boxes, at: cue("hàng nằm trong kho", 5.5) },
              { title: "Phải thu", text: "Bán chịu: tiền nằm ở khách một thời gian", icon: Receipt, at: cue("nếu bán chịu", 9.0) },
              { title: "Tiền về", text: "Thu được tiền, lại nhập hàng mới", icon: RefreshCw, at: cue("Thu được tiền", 12.0) },
            ]}
          />
        }
        right={
          <>
            <HBars
              title="Cùng bán 1.200 tỷ một năm"
              at={ex}
              max={3.3}
              labelWidth={170}
              barHeight={40}
              bars={[
                { label: "Cửa hàng 1", value: 1, text: "1 tháng", at: cue("Cửa hàng thứ nhất", 17.0) },
                { label: "Cửa hàng 2", value: 3, text: "3 tháng", at: cue("cửa hàng thứ hai để ba tháng", 19.0), tone: "loss" },
              ]}
            />
            <NoteCard label="Tiền nằm trong kho" icon={Lightbulb} tone="ink" at={cue("lượng hàng gấp ba", 21.0)}>
              <NoteLine at={cue("lượng hàng gấp ba", 21.0)}>Cửa hàng 2 cần gấp ba số tiền nằm trong kho</NoteLine>
            </NoteCard>
            <NoteCard label="Hai trạm" icon={Clock} at={cue("Hàng tồn kho và phải thu là hai trạm", 25.0)}>
              <NoteLine at={cue("Đồng tiền dừng", 28.0)}>Dừng càng lâu, càng cần nhiều vốn cho cùng doanh thu</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Tồn kho và phải thu" />
    <Full gap={26}>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="Hàng tồn kho" icon={Boxes} tone="ink" at={cue("Hàng tồn kho là", 0.5)}>
            <NoteLine at={cue("Hàng tồn kho là", 0.5)}>Tiền đã bỏ ra nhập hàng, chưa thành doanh thu</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Khoản phải thu" icon={Receipt} tone="ink" at={cue("Khoản phải thu là", 5.0)}>
            <NoteLine at={cue("Khoản phải thu là", 5.0)}>Khách hàng hoặc đối tác còn nợ doanh nghiệp</NoteLine>
          </NoteCard>
        </div>
      </div>
      <ChipGrid
        cols={2}
        height={110}
        chips={[
          { title: "Hàng bán chậm, phải giảm giá", text: "Chưa chắc bán được đúng giá trị ghi sổ", icon: PackageX, at: cue("Hàng có thể bán chậm", 15.0), tone: "loss" },
          { title: "Khách trả trễ, không trả", text: "Chưa chắc thu được đúng hạn", icon: Clock, at: cue("khách có thể trả trễ", 18.0), tone: "loss" },
        ]}
      />
      <NoteCard label="Nhớ bài 3.1" icon={Lightbulb} at={cue("Nhưng nhớ bài 3.1", 11.0)}>
        <NoteLine at={cue("Nhưng nhớ bài 3.1", 11.0)}>Cả hai nằm ở tài sản ngắn hạn, là giá trị ghi sổ</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S5: SceneRenderer = ({ cue }) => {
  const f = cue("bằng giá vốn hàng bán", 3.0);
  const ex = cue("Ví dụ: giá vốn cả năm", 20.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vòng quay hàng tồn kho" />
      <Full gap={24}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={cue("vòng quay hàng tồn kho", 1.5)}>
          <FormulaLine size={30} terms={[{ text: "Vòng quay tồn kho", kind: "result" }, { text: "=", kind: "op" }, { text: "Giá vốn hàng bán" }, { text: "÷", kind: "op" }, { text: "Tồn kho bình quân" }]} at={[cue("vòng quay hàng tồn kho", 1.5), f, f + 4, cue("chia cho hàng tồn kho", 5.0), cue("chia cho hàng tồn kho", 5.0) + 6]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Vì sao giá vốn?" icon={Lightbulb} at={cue("Vì sao lấy giá vốn", 8.0)}>
              <NoteLine at={cue("ghi theo giá nhập", 11.0)}>Tồn kho ghi theo giá nhập; giá vốn cũng là giá nhập của hàng đã bán</NoteLine>
              <NoteLine at={cue("Nếu lấy doanh thu", 15.0)} bullet="!">Lấy doanh thu (có lãi gộp): vòng quay bị thổi phồng</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Boxes} tone="ink" at={ex}>
              <FormulaLine size={26} terms={[{ text: "1.200 ÷ 300" }, { text: "=", kind: "op" }, { text: "4 lần", kind: "result" }]} at={[ex + 10, cue("Vòng quay bằng 4", 24.0), cue("Vòng quay bằng 4", 24.0) + 6]} />
              <NoteLine at={cue("được bán hết và nhập lại", 26.0)}>Bán hết và nhập lại khoảng 4 lượt trong năm</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, một năm", 6.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Số ngày tồn kho" />
      <Full gap={24}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={cue("số ngày tồn kho", 2.0)}>
          <FormulaLine size={30} terms={[{ text: "Số ngày tồn kho", kind: "result" }, { text: "=", kind: "op" }, { text: "Số ngày trong kỳ" }, { text: "÷", kind: "op" }, { text: "Vòng quay" }]} at={[cue("số ngày tồn kho", 2.0), cue("bằng số ngày trong kỳ", 3.5), cue("bằng số ngày trong kỳ", 3.5) + 6, cue("chia cho vòng quay", 5.0), cue("chia cho vòng quay", 5.0) + 6]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ" icon={CalendarRange} at={ex}>
              <FormulaLine size={26} terms={[{ text: "365 ÷ 4" }, { text: "≈", kind: "op" }, { text: "91 ngày", kind: "result" }]} at={[cue("quay 4 vòng", 9.0), cue("khoảng 91 ngày", 11.0), cue("khoảng 91 ngày", 11.0) + 6]} />
              <NoteLine at={cue("Kho quay càng nhiều vòng", 17.0)}>Quay càng nhiều vòng, số ngày càng ngắn</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Con số trung bình" icon={Lightbulb} tone="ink" at={cue("Lưu ý", 20.0)}>
              <NoteLine at={cue("có món bán trong vài ngày", 23.0)}>Có món bán trong vài ngày, có món nằm cả năm</NoteLine>
              <NoteLine at={cue("điểm bắt đầu", 26.0)}>Chỉ là điểm bắt đầu</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const f = cue("ước tính bằng khoản phải thu bình quân", 3.0);
  const ex = cue("Ví dụ: phải thu bình quân", 25.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Số ngày phải thu" />
      <Full gap={24}>
        <NoteCard label="Công thức (ước tính)" icon={Sigma} tone="ink" at={cue("số ngày phải thu", 1.5)}>
          <FormulaLine size={27} terms={[{ text: "Số ngày phải thu", kind: "result" }, { text: "=", kind: "op" }, { text: "Phải thu bình quân" }, { text: "÷", kind: "op" }, { text: "Doanh thu bán chịu" }, { text: "×", kind: "op" }, { text: "Số ngày" }]} at={[cue("số ngày phải thu", 1.5), f, f + 4, cue("chia cho doanh thu bán chịu", 5.0), cue("chia cho doanh thu bán chịu", 5.0) + 4, cue("nhân với số ngày", 7.0), cue("nhân với số ngày", 7.0) + 4]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Khi không có doanh thu bán chịu" icon={TriangleAlert} tone="loss" at={cue("Khó ở chỗ", 12.0)}>
              <NoteLine at={cue("dùng doanh thu thuần làm mẫu số thay thế", 16.0)}>Dùng doanh thu thuần làm mẫu số thay thế</NoteLine>
              <NoteLine at={cue("ghi rõ là ước tính", 21.0)}>Kém chính xác hơn: ghi rõ là ước tính</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Receipt} at={ex}>
              <FormulaLine size={24} terms={[{ text: "100 ÷ 1.200 × 365" }, { text: "≈", kind: "op" }, { text: "30 ngày", kind: "result" }]} at={[cue("100 chia 1.200", 29.0), cue("khoảng 30 ngày", 31.0), cue("khoảng 30 ngày", 31.0) + 6]} />
              <NoteLine at={cue("khách trả tiền sau khoảng một tháng", 33.0)}>Khách trả tiền sau khoảng một tháng</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Bình quân và mùa vụ" />
    <Full gap={26}>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="1 · Dùng số bình quân" icon={Sigma} tone="ink" at={cue("Thứ nhất", 2.0)}>
            <FormulaLine size={24} terms={[{ text: "(Đầu kỳ + cuối kỳ) ÷ 2", kind: "result" }]} at={[cue("dùng số dư bình quân", 3.0)]} />
            <NoteLine at={cue("Số dư ngày cuối kỳ", 7.0)}>Số cuối kỳ chỉ là ảnh chụp một thời điểm</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Ví dụ cuối năm" icon={Snowflake} at={cue("nhập hàng nhiều vào cuối năm", 14.0)}>
            <NoteLine at={cue("nhập hàng nhiều vào cuối năm", 14.0)}>Nhập nhiều trước Tết</NoteLine>
            <NoteLine at={cue("Nếu chỉ lấy số dư ngày 31", 18.0)}>Số ngày 31/12 trông cao hơn mức bình thường</NoteLine>
          </NoteCard>
        </div>
      </div>
      <NoteCard label="2 · Doanh nghiệp mùa vụ" icon={CalendarRange} at={cue("Thứ hai, với doanh nghiệp", 24.0)}>
        <NoteLine at={cue("so với cùng kỳ năm trước", 27.0)}>So với cùng kỳ năm trước (như bài 2.4)</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S9: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Số ngày dài ra vì sao" />
    <TwoCol
      left={
        <Stack gap={18}>
          <ChipGrid
            cols={2}
            height={98}
            chips={[
              { title: "Hàng bán chậm", text: "Tồn kho", icon: PackageX, at: cue("Hàng bán chậm", 4.0), tone: "loss" },
              { title: "Chuẩn bị mùa cao điểm", text: "Tồn kho", icon: CalendarRange, at: cue("mùa cao điểm", 6.0) },
              { title: "Mở thêm cửa hàng", text: "Tồn kho", icon: Store, at: cue("mở thêm cửa hàng", 8.0) },
              { title: "Đổi chính sách dự trữ", text: "Tồn kho", icon: Boxes, at: cue("đổi chính sách dự trữ", 9.5) },
              { title: "Bán chịu nhiều, hạn dài", text: "Phải thu", icon: Receipt, at: cue("bán chịu nhiều hơn", 13.0) },
              { title: "Khách đổi, khó thu hồi", text: "Phải thu", icon: Users, at: cue("cơ cấu khách hàng", 17.0), tone: "loss" },
            ]}
          />
        </Stack>
      }
      right={
        <NoteCard label="Trước khi kết luận, xem" icon={FileSearch} tone="ink" at={cue("Để biết là nguyên nhân nào", 21.0)}>
          <NoteLine at={cue("tuổi nợ", 23.0)}>Tuổi nợ phải thu</NoteLine>
          <NoteLine at={cue("dự phòng", 24.0)}>Dự phòng</NoteLine>
          <NoteLine at={cue("khách hàng lớn", 25.0)}>Khách hàng lớn</NoteLine>
          <NoteLine at={cue("và thuyết minh", 26.0)}>Thuyết minh</NoteLine>
        </NoteCard>
      }
    />
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Năm 2025 · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { avg: string; turn: string; days: string; at: number }) => [
  { label: "Hàng tồn kho đầu năm", value: "1.400", valueAt: cue("đầu năm 2025 là 1.400", 4.0) },
  { label: "Hàng tồn kho cuối năm", value: "2.000", valueAt: cue("cuối năm là 2.000", 6.0) },
  { label: "Giá vốn hàng bán", value: "7.840", valueAt: cue("năm 2025 là 7.840", 8.5) },
  { label: "Tồn kho bình quân", value: ans.avg, total: true, valueAt: ans.at },
  { label: "Vòng quay hàng tồn kho", value: ans.turn, total: true, valueAt: ans.at + 4 },
  { label: "Số ngày tồn kho", value: ans.days, total: true, valueAt: ans.at + 8 },
];

const S10: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính ba con số", 11.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Số ngày tồn kho Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={60} rows={mpRows(cue, { avg: "?", turn: "?", days: "?", at: ask })} at={[4, 8, 12, 16, 20, 24]} highlights={[3, 4, 5].map((row) => ({ row, from: ask, to: frames }))} />}
        right={<PauseAndTry at={cue("dừng lại", 17.0)} countFrom={speechFrames + 12} seconds={5} prompt="Tồn kho bình quân, vòng quay, số ngày tồn kho?" />}
      />
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const a = cue("Tồn kho bình quân bằng", 1.0);
  const t = cue("Vòng quay bằng 7.840", 6.0);
  const d = cue("Số ngày tồn kho bằng 365", 10.0);
  const w1 = cue("Thứ nhất, lấy doanh thu", 20.0);
  const w2 = cue("Thứ hai, chỉ lấy", 28.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={56} rows={mpRows(() => -60, { avg: "1.700", turn: "4,61 lần", days: "≈ 79 ngày", at: -60 })} at={[-60]} />}
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={21} terms={[{ text: "(1.400 + 2.000) ÷ 2" }, { text: "=", kind: "op" }, { text: "1.700", kind: "result" }]} at={[a, a + 8, cue("được 1.700", 4.0)]} />
              <div style={{ height: 6 }} />
              <FormulaLine size={21} terms={[{ text: "7.840 ÷ 1.700" }, { text: "≈", kind: "op" }, { text: "4,61 lần", kind: "result" }]} at={[t, t + 8, cue("khoảng 4,61", 8.0)]} />
              <div style={{ height: 6 }} />
              <FormulaLine size={21} terms={[{ text: "365 ÷ 4,61" }, { text: "≈", kind: "op" }, { text: "79 ngày", kind: "result" }]} at={[d, d + 8, cue("khoảng 79 ngày", 12.0)]} okAt={cue("không phải tiêu chuẩn", 15.0)} />
            </NoteCard>
            <NoteCard label="Hai chỗ hay nhầm" icon={CircleX} tone="loss" at={w1}>
              <FormulaLine size={19} terms={[{ text: "9.800 ÷ 1.700 = 5,76" }, { text: "→", kind: "op" }, { text: "63 ngày", kind: "result" }]} at={[w1 + 10, cue("chỉ còn 63 ngày", 24.0), cue("chỉ còn 63 ngày", 24.0) + 4]} strikeAt={cue("đẹp hơn thực tế", 26.0)} />
              <div style={{ height: 6 }} />
              <FormulaLine size={19} terms={[{ text: "7.840 ÷ 2.000 = 3,92" }, { text: "→", kind: "op" }, { text: "93 ngày", kind: "result" }]} at={[w2 + 10, cue("thành 93 ngày", 31.0), cue("thành 93 ngày", 31.0) + 4]} strikeAt={cue("thành 93 ngày", 31.0) + 24} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const g = cue("tăng từ 700 lên 1.000", 3.0);
  const d = cue("Phải thu bình quân là 850", 12.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Phải thu của Minh Phát" />
      <TwoCol
        left={
          <HBars
            title="Minh Phát 2025 so với 2024"
            at={g}
            max={48}
            labelWidth={260}
            barHeight={52}
            bars={[
              { label: "Phải thu 700 → 1.000", value: 42.9, text: "+43%", at: cue("khoảng 43", 6.0), tone: "loss" },
              { label: "Doanh thu thuần", value: 16.7, text: "+16,7%", at: cue("chỉ tăng 16,7", 9.0), tone: "ink" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Số ngày phải thu (ước tính)" icon={Receipt} tone="ink" at={d}>
              <FormulaLine size={22} terms={[{ text: "850 ÷ 9.800 × 365" }, { text: "≈", kind: "op" }, { text: "32 ngày", kind: "result" }]} at={[d + 10, cue("khoảng 32 ngày", 17.0), cue("khoảng 32 ngày", 17.0) + 6]} />
              <NoteLine at={cue("Lấy doanh thu thuần 9.800", 14.0)}>Doanh thu thuần làm mẫu số thay thế</NoteLine>
            </NoteCard>
            <NoteCard label="Câu hỏi, chưa phải kết luận" icon={FileSearch} at={cue("Phải thu tăng nhanh hơn doanh thu", 20.0)}>
              <NoteLine at={cue("tìm nguyên nhân", 22.0)}>Tìm nguyên nhân, xem chất lượng thu tiền</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Giá vốn năm 3.600 tỷ đồng, tồn kho bình quân 600 tỷ đồng. Số ngày tồn kho ước tính là bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "30 ngày", at: cue("A, 30", 7.0), why: "Ứng với vòng quay khoảng 12 lần" },
  { key: "B", text: "61 ngày", at: cue("B, 61", 8.5), why: "3.600 ÷ 600 = 6 lần; 365 ÷ 6 ≈ 61" },
  { key: "C", text: "120 ngày", at: cue("C, 120", 10.0), why: "Ứng với vòng quay khoảng 3 lần" },
  { key: "D", text: "219 ngày", at: cue("D, 219", 11.5), why: "Ứng với vòng quay chưa đến 2 lần" },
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
        whyAt={{ B: cue("Vòng quay bằng 3.600", 2.0), A: cue("A ứng với", 7.0), C: cue("C ứng với", 9.0), D: cue("còn D", 10.5) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S15: SceneRenderer = ({ cue }) => {
  const inv = cue("Hàng tồn kho đầu năm 22.245", 5.0);
  const t = cue("Vòng quay khoảng 5,05", 14.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Tồn kho của MWG" />
      <TwoCol
        left={
          <Stack gap={12}>
            <ReportCard
              title="MWG · hợp nhất 2025"
              subtitle="Tỷ đồng"
              column="Số"
              rowHeight={56}
              at={[4, 8, 12, 16, 20, 24]}
              rows={[
                { label: "Hàng tồn kho đầu năm", value: "22.245", valueAt: inv },
                { label: "Hàng tồn kho cuối năm", value: "27.267", valueAt: cue("cuối năm 27.267", 7.0) },
                { label: "Tồn kho bình quân", value: "24.756", total: true, valueAt: cue("bình quân khoảng 24.756", 9.0) },
                { label: "Giá vốn hàng bán 2025", value: "124.926", valueAt: cue("Giá vốn năm 2025 là 124.926", 12.0) },
                { label: "Vòng quay hàng tồn kho", value: "5,05 lần", total: true, valueAt: t },
                { label: "Số ngày tồn kho", value: "≈ 72 ngày", total: true, valueAt: cue("khoảng 72 ngày", 19.0) },
              ]}
            />
            <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{SRC}</div>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Khớp báo cáo thường niên" icon={CircleCheck} at={cue("đúng con số mà báo cáo thường niên", 16.0)}>
              <NoteLine at={cue("đúng con số mà báo cáo thường niên", 16.0)}>Mục chỉ tiêu tài chính ghi vòng quay 5,05</NoteLine>
            </NoteCard>
            <HBars
              title="Số ngày tồn kho MWG"
              at={cue("Năm 2024", 21.0)}
              max={80}
              labelWidth={100}
              barHeight={44}
              bars={[
                { label: "2024", value: 75.3, text: "≈ 75 ngày · 4,85 lần", at: cue("Năm 2024", 21.0), tone: "ink" },
                { label: "2025", value: 72.3, text: "≈ 72 ngày · 5,05 lần", at: cue("Năm 2024", 21.0) + 10 },
              ]}
            />
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const g = cue("Tồn kho cuối năm của MWG tăng", 3.0);
  const e = cue("Nếu chỉ lấy số cuối kỳ", 18.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Cuối kỳ tăng, số ngày lại giảm" />
      <TwoCol
        left={
          <Stack gap={18}>
            <HBars
              title="MWG 2025 so với 2024"
              at={g}
              max={26}
              labelWidth={260}
              barHeight={44}
              bars={[
                { label: "Tồn kho cuối năm", value: 22.6, text: "+22,6%", at: cue("tăng khoảng 22,6", 5.0), tone: "loss" },
                { label: "Giá vốn hàng bán", value: 16.9, text: "+16,9%", at: cue("tăng 16,9", 8.0), tone: "ink" },
              ]}
            />
            <HBars
              title="Số ngày tồn kho 2025, hai cách lấy số"
              at={cue("Vì phép tính dùng số bình quân", 14.0)}
              max={85}
              labelWidth={260}
              barHeight={44}
              bars={[
                { label: "Tồn kho bình quân", value: 72.3, text: "≈ 72 ngày", at: cue("Vì phép tính dùng số bình quân", 14.0) },
                { label: "Tồn kho cuối kỳ", value: 79.7, text: "≈ 80 ngày", at: cue("khoảng 80 ngày", 20.0), tone: "loss" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Ghi rõ dùng số nào" icon={TriangleAlert} tone="loss" at={e}>
              <NoteLine at={cue("Hai cách cho hai câu chuyện", 22.0)}>Hai cách, hai câu chuyện</NoteLine>
            </NoteCard>
            <NoteCard label="Câu hỏi để đọc tiếp" icon={FileSearch} tone="ink" at={cue("Tồn kho cuối năm tăng nhanh hơn giá vốn, cùng", 27.0)}>
              <NoteLine at={cue("Tồn kho cuối năm tăng nhanh hơn giá vốn, cùng", 27.0)}>Tồn kho cuối năm tăng nhanh hơn giá vốn</NoteLine>
              <NoteLine at={cue("từ 423 lên 610", 31.0)}>Dự phòng giảm giá 423 → 610 tỷ</NoteLine>
              <NoteLine at={cue("chưa phải kết luận", 36.0)} bullet="→">
                Đọc thuyết minh, chưa kết luận
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => {
  const wrong = cue("Nếu lấy tổng phải thu", 4.0);
  const right = cue("Phải thu khách hàng chỉ khoảng 241", 18.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Phải thu của MWG" />
      <TwoCol
        left={
          <Stack gap={18}>
            <NoteCard label="Sai dòng" icon={CircleX} tone="loss" at={wrong}>
              <FormulaLine size={22} terms={[{ text: "Tổng phải thu ≈ 9.504 bình quân" }, { text: "→", kind: "op" }, { text: "≈ 22 ngày", kind: "result" }]} at={[wrong + 6, cue("khoảng 22 ngày", 8.0), cue("khoảng 22 ngày", 8.0) + 4]} strikeAt={cue("không phải tiền khách mua hàng", 15.0)} />
              <NoteLine at={cue("phần lớn trong đó là cho vay", 12.0)}>Phần lớn là cho vay ngắn hạn, phải thu khác</NoteLine>
            </NoteCard>
            <NoteCard label="Đúng dòng: phải thu khách hàng" icon={CircleCheck} at={right}>
              <FormulaLine size={22} terms={[{ text: "241 → 253 · bình quân 247" }, { text: "→", kind: "op" }, { text: "< 1 ngày", kind: "result" }]} at={[right, cue("chưa đến 1 ngày", 24.0), cue("chưa đến 1 ngày", 24.0) + 4]} />
            </NoteCard>
            <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{SRC} Doanh thu thuần 155.928 làm mẫu số thay thế.</div>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Nhà bán lẻ" icon={Store} tone="ink" at={cue("Với nhà bán lẻ", 26.0)}>
              <NoteLine at={cue("trả tiền lúc mua", 29.0)}>Phần lớn khách mua lẻ trả tiền lúc mua</NoteLine>
            </NoteCard>
            <NoteCard label="Bẫy" icon={TriangleAlert} tone="loss" at={cue("Bẫy ở đây", 31.0)}>
              <NoteLine at={cue("dùng nhầm dòng", 32.0)}>Dùng nhầm dòng: chọn đúng phải thu từ bán hàng</NoteLine>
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
          { title: "Giá vốn ÷ tồn kho bình quân", text: "Số ngày tồn kho = 365 ÷ vòng quay", icon: Boxes, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Số ngày phải thu", text: "Doanh thu bán chịu; doanh thu thuần thì ghi là ước tính; chọn đúng dòng phải thu khách hàng", icon: Receipt, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "Tăng nhanh là câu hỏi", text: "Tìm nguyên nhân trong thuyết minh, không phải bằng chứng sai phạm", icon: FileSearch, at: cue("Thứ ba", 19.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S19: SceneRenderer = ({ cue }) => {
  const rows = ["Tồn kho đầu kỳ, cuối kỳ (2 năm)", "Tồn kho bình quân", "Giá vốn hàng bán", "Vòng quay, số ngày tồn kho", "Phải thu khách hàng bình quân", "Số ngày phải thu (ước tính)", "Một câu hỏi cho thuyết minh"];
  const next = cue("Bài sau", 27.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một doanh nghiệp bán lẻ hoặc sản xuất · không dùng ngưỡng chung để chấm điểm"
            column="Ghi"
            rowHeight={46}
            at={rows.map((_, i) => cue("chọn một doanh nghiệp", 2.0) + i * 6)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 22.0)}>
              <AppPath steps={[{ label: "Bài 3.2 · tab Thực hành", at: cue("tab Thực hành", 24.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 3.3" icon={HandCoins} at={next}>
              <NoteLine at={next}>Minh Phát vay 3.000 tỷ: nhiều hay ít?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai32 = bpLesson({
  badge: "Phân tích cơ bản · Bài 3.2",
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
    scene1: [["Bài", "than_thien"], ["Vậy trung bình", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Hãy", "than_thien"]],
    scene4: [["Hàng", "nghiem_tuc"], ["Hàng có thể", "hoai_nghi"]],
    scene5: [["Chỉ", "nghiem_tuc"], ["Vì sao", "hoai_nghi"], ["Ví dụ", "than_thien"]],
    scene6: [["Từ", "than_thien"]],
    scene7: [["Chỉ", "nghiem_tuc"], ["Ví dụ", "than_thien"]],
    scene8: [["Hai", "nghiem_tuc"]],
    scene9: [["Khi", "nghiem_tuc"], ["Để biết", "than_thien"]],
    scene10: [["Giờ", "vui"]],
    scene11: [["Đáp", "vui"], ["Có hai chỗ hay nhầm", "lo_lang"]],
    scene12: [["Còn", "nghiem_tuc"], ["Phải thu tăng nhanh hơn", "hoai_nghi"]],
    scene13: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene14: [["Đáp", "vui"]],
    scene15: [["Giờ", "nghiem_tuc"]],
    scene16: [["Có", "bat_ngo"], ["Vì phép tính", "nghiem_tuc"]],
    scene17: [["Còn", "nghiem_tuc"], ["Đây là chỗ dễ sai", "lo_lang"], ["Với nhà bán lẻ", "than_thien"]],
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
