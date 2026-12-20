import React from "react";
import {
  BadgeDollarSign,
  Banknote,
  Building2,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  FileSearch,
  HandCoins,
  Landmark,
  Lightbulb,
  Lock,
  Percent,
  Receipt,
  Scale,
  ShieldCheck,
  Sigma,
  Store,
  TrendingUp,
  TriangleAlert,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, BalanceColumns, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C3 } from "./Chuong3Bai31";

/**
 * Khóa Phân tích cơ bản, bài 3.3 Nợ vay và đòn bẩy tài chính, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/3-3.md`, lời đọc `scripts/co-ban/3-3/`, giọng `public/co-ban/3-3/`. Composition `CoBan-3-3`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC = "Nguồn: báo cáo tài chính hợp nhất 2025 của MWG (đã kiểm toán), báo cáo thường niên 2025, tr. 23, 78–88. Tỷ đồng.";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Mở bài" title="Vay 3.000 tỷ: nhiều hay ít?" />
    <TwoCol
      left={
        <BalanceColumns
          title="Nợ phải trả Minh Phát 6.000 · tỷ đồng"
          max={6000}
          height={330}
          colWidth={380}
          cols={[
            {
              title: "Nợ phải trả",
              at: cue("trong 6.000 tỷ", 2.0),
              segs: [
                { label: "Vay ngân hàng, trái phiếu", value: 3000, text: "3.000", at: cue("chỉ có 3.000 tỷ", 4.0), tone: "loss", litAt: cue("Vay 3.000 tỷ là nhiều hay ít", 8.0), tag: "?" },
                { label: "Thuê và nợ khác", value: 3000, text: "3.000", at: cue("trong 6.000 tỷ", 2.0), tone: "muted" },
              ],
            },
          ]}
        />
      }
      right={
        <NoteCard label="Đặt cạnh" icon={Scale} tone="ink" at={cue("Phải đặt nó cạnh", 13.0)}>
          <NoteLine at={cue("cạnh vốn chủ sở hữu", 14.5)}>Vốn chủ sở hữu</NoteLine>
          <NoteLine at={cue("cạnh lịch trả nợ", 16.0)}>Lịch trả nợ</NoteLine>
          <NoteLine at={cue("cạnh khả năng tạo ra lợi nhuận", 17.5)}>Khả năng tạo ra lợi nhuận</NoteLine>
        </NoteCard>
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
          { title: "Tách nợ vay có lãi", text: "Khỏi tổng nợ phải trả", icon: Landmark, at: cue("Một, tách", 3.0), tag: "1" },
          { title: "Tính D/E", text: "Nợ vay có lãi ÷ vốn chủ sở hữu", icon: Sigma, at: cue("Hai, tính", 6.0), tag: "2" },
          { title: "Lịch đáo hạn, khả năng tạo lợi nhuận", text: "Đánh giá khoản vay trong bối cảnh", icon: CalendarRange, at: cue("Ba, đánh giá", 10.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("bài thứ ba của chương 3", 15.0)} current={2} lessons={LESSONS_C3} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, một chuỗi bán lẻ", 9.0);
  const ob = cue("Nhưng vay tạo ra nghĩa vụ", 22.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vì sao doanh nghiệp vay" />
      <Full gap={24}>
        <ChipGrid
          cols={3}
          height={96}
          chips={[
            { title: "Mua hàng", text: "Vốn lưu động", icon: Truck, at: cue("để mua hàng", 1.5) },
            { title: "Mở cửa hàng", text: "Mở rộng", icon: Store, at: cue("mở cửa hàng", 2.5) },
            { title: "Đầu tư tài sản", text: "Nhà xưởng, thiết bị", icon: Building2, at: cue("đầu tư tài sản", 3.5) },
          ]}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ: mở 100 cửa hàng" icon={TrendingUp} at={ex}>
              <NoteLine at={cue("Nếu chỉ dùng tiền lãi giữ lại", 13.0)}>Chỉ dùng lãi giữ lại: có thể mất ba năm</NoteLine>
              <NoteLine at={cue("Vay ngân hàng thì mở được ngay", 17.0)}>Vay ngân hàng: mở ngay, đổi lại lãi và lịch trả gốc</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Nghĩa vụ theo lịch" icon={CalendarRange} tone="loss" at={ob}>
              <NoteLine at={ob}>Trả lãi và trả gốc theo lịch đã thỏa thuận</NoteLine>
              <NoteLine at={cue("Lịch đó không đổi", 26.0)}>Doanh thu yếu đi, lịch vẫn không đổi</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const g1 = cue("Nhóm thứ nhất", 4.0);
  const g2 = cue("Nhóm thứ hai là nợ phải trả hoạt động", 16.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Nợ vay có lãi và nợ hoạt động" />
      <Full gap={22}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Nợ vay có lãi" icon={Landmark} tone="loss" at={g1}>
              <NoteLine at={cue("khoản vay ngân hàng", 6.0)}>Vay ngân hàng</NoteLine>
              <NoteLine at={cue("trái phiếu", 7.5)}>Trái phiếu</NoteLine>
              <NoteLine at={cue("các khoản vay chịu lãi khác", 9.0)}>Các khoản vay chịu lãi khác</NoteLine>
              <NoteLine at={cue("nghĩa vụ thuê tài sản", 13.0)} bullet="?">Nghĩa vụ thuê: tùy cách phân tích</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Nợ phải trả hoạt động" icon={Truck} tone="ink" at={g2}>
              <NoteLine at={cue("phải trả nhà cung cấp", 18.0)}>Phải trả nhà cung cấp</NoteLine>
              <NoteLine at={cue("lương, thuế", 19.5)}>Lương, thuế</NoteLine>
              <NoteLine at={cue("tiền khách trả trước", 20.5)}>Tiền khách trả trước</NoteLine>
              <NoteLine at={cue("các khoản vận hành khác", 22.0)}>Các khoản vận hành khác</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Lưu ý" icon={Lightbulb} at={cue("Nhóm thứ hai vẫn là nghĩa vụ", 24.0)}>
          <NoteLine at={cue("Nhóm thứ hai vẫn là nghĩa vụ", 24.0)}>Vẫn là nghĩa vụ, nhưng không mặc nhiên là nợ vay có lãi</NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const f = cue("bằng nợ vay có lãi chia", 2.0);
  const ex = cue("Ví dụ: nợ vay có lãi 600", 11.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tỷ lệ D/E" />
      <Full gap={22}>
        <NoteCard label="Công thức" icon={Sigma} tone="ink" at={cue("Chỉ số của bài", 0.5)}>
          <FormulaLine size={30} terms={[{ text: "D/E", kind: "result" }, { text: "=", kind: "op" }, { text: "Nợ vay có lãi" }, { text: "÷", kind: "op" }, { text: "Vốn chủ sở hữu" }]} at={[cue("Chỉ số của bài", 0.5), f, f + 4, cue("chia cho vốn chủ", 4.0), cue("chia cho vốn chủ", 4.0) + 4]} />
          <NoteLine at={cue("cứ 1 đồng vốn", 6.0)}>Cứ 1 đồng vốn chủ, vay thêm bao nhiêu đồng</NoteLine>
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · tỷ đồng" icon={Percent} at={ex}>
              <FormulaLine size={26} terms={[{ text: "600 ÷ 1.000" }, { text: "=", kind: "op" }, { text: "0,6 lần", kind: "result" }]} at={[ex + 8, cue("D/E bằng 0,6", 15.0), cue("D/E bằng 0,6", 15.0) + 6]} />
            </NoteCard>
          </div>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Cẩn thận định nghĩa" icon={TriangleAlert} tone="loss" at={cue("Cần cẩn thận", 21.0)}>
              <NoteLine at={cue("một số nguồn lại gọi", 22.0)}>Có nguồn dùng tổng nợ phải trả ÷ vốn chủ</NoteLine>
              <NoteLine at={cue("ghi rõ định nghĩa", 28.0)}>Ghi rõ định nghĩa, dùng nhất quán</NoteLine>
              <NoteLine at={cue("vốn chủ âm hoặc gần bằng 0", 33.0)}>Vốn chủ âm, gần 0: D/E mất ý nghĩa thông thường</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const a = cue("Doanh nghiệp A không vay", 9.0);
  const b = cue("Doanh nghiệp B vay 500", 12.0);
  const good = cue("Năm tốt", 22.0);
  const bad = cue("Năm xấu", 32.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đòn bẩy phóng to lãi lẫn lỗ" />
      <TwoCol
        left={
          <HBars
            title="Lợi nhuận / vốn chủ (minh họa, bỏ qua thuế)"
            at={good}
            max={22}
            labelWidth={330}
            barHeight={46}
            bars={[
              { label: "A · năm tốt: 150 / 1.000", value: 15, text: "15%", at: cue("A được 150", 25.0), tone: "ink" },
              { label: "B · năm tốt: 100 / 500", value: 20, text: "20%", at: cue("B còn 100", 28.0) },
              { label: "A · năm xấu: 50 / 1.000", value: 5, text: "5%", at: cue("A vẫn được 5", 35.0), tone: "ink" },
              { label: "B · năm xấu: 0 / 500", value: 0.3, text: "0%", at: cue("B trả xong tiền lãi", 37.0), tone: "loss" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Cùng tài sản 1.000 tỷ" icon={Building2} tone="ink" at={cue("Hai doanh nghiệp cùng có tài sản", 6.0)}>
              <NoteLine at={a}>A: không vay, vốn chủ 1.000</NoteLine>
              <NoteLine at={b}>B: vay 500, lãi 10% = 50 tỷ/năm, vốn chủ 500</NoteLine>
            </NoteCard>
            <NoteCard label="Lãi trước lãi vay" icon={TrendingUp} at={good}>
              <NoteLine at={good}>Năm tốt: 150 tỷ</NoteLine>
              <NoteLine at={bad}>Năm xấu: 50 tỷ</NoteLine>
            </NoteCard>
            <NoteCard label="Đòn bẩy" icon={Scale} tone="loss" at={cue("Đòn bẩy làm kết quả", 40.0)}>
              <NoteLine at={cue("Đòn bẩy làm kết quả", 40.0)}>Kết quả của chủ sở hữu dao động mạnh hơn, cả hai chiều</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, doanh nghiệp X", 20.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Đọc gì trong thuyết minh" />
      <TwoCol
        left={
          <ChipGrid
            cols={2}
            height={92}
            chips={[
              { title: "Lãi suất", text: "Cố định hay thả nổi", icon: Percent, at: cue("Lãi suất cố định", 3.0) },
              { title: "Tài sản bảo đảm", text: "Đang thế chấp gì", icon: Lock, at: cue("bảo đảm khoản vay", 5.5) },
              { title: "Điều khoản trái phiếu", text: "Cam kết với trái chủ", icon: Receipt, at: cue("Trái phiếu có những điều khoản", 8.0) },
              { title: "Đến hạn 12 tháng", text: "Khoản nào phải trả sớm", icon: CalendarRange, at: cue("Khoản nào đến hạn", 10.5) },
              { title: "Bảo lãnh", text: "Cho bên khác", icon: ShieldCheck, at: cue("bảo lãnh cho ai", 13.0) },
              { title: "Nguồn trả nợ", text: "Tiền sẽ đến từ đâu", icon: Wallet, at: cue("tiền để trả nợ", 15.5) },
            ]}
          />
        }
        right={
          <>
            <HBars
              title="Cùng vay 1.000 tỷ · thời hạn trả"
              at={ex}
              max={64}
              labelWidth={50}
              barHeight={40}
              bars={[
                { label: "X", value: 60, text: "5 năm", at: cue("trả dần trong năm năm", 22.0), tone: "ink" },
                { label: "Y", value: 6, text: "6 tháng", at: cue("trong sáu tháng tới", 26.0), tone: "loss" },
              ]}
            />
            <NoteCard label="Cùng D/E, áp lực khác" icon={TriangleAlert} tone="loss" at={cue("Hai doanh nghiệp cùng D/E", 30.0)}>
              <NoteLine at={cue("Y cần có tiền sớm hơn", 28.0)}>Y cần có tiền sớm hơn nhiều</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const e = cue("Cách đơn giản", 7.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Chi phí lãi vay và EBIT" />
      <Full gap={22}>
        <NoteCard label="Đối chiếu khả năng trả lãi" icon={Sigma} tone="ink" at={cue("gọi là EBIT", 5.0)}>
          <FormulaLine size={27} terms={[{ text: "EBIT", kind: "result" }, { text: "≈", kind: "op" }, { text: "Lợi nhuận trước thuế" }, { text: "+", kind: "op" }, { text: "Chi phí lãi vay" }]} at={[cue("gọi là EBIT", 5.0), e, e + 4, cue("cộng lại chi phí lãi vay", 9.0), cue("cộng lại chi phí lãi vay", 9.0) + 4]} />
          <div style={{ height: 8 }} />
          <FormulaLine size={27} terms={[{ text: "EBIT ÷ chi phí lãi vay" }, { text: "=", kind: "op" }, { text: "số lần", kind: "result" }]} at={[cue("EBIT gấp bao nhiêu lần", 12.0), cue("EBIT gấp bao nhiêu lần", 12.0) + 6, cue("đủ trả lãi", 15.0)]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Dùng đúng dòng" icon={TriangleAlert} tone="loss" at={cue("Lưu ý", 18.0)}>
              <NoteLine at={cue("chi phí lãi vay được thuyết minh", 20.0)}>Chi phí lãi vay được thuyết minh</NoteLine>
              <NoteLine at={cue("không thay bằng toàn bộ chi phí tài chính", 23.0)} bullet="!">Không phải toàn bộ chi phí tài chính (còn lỗ tỷ giá...)</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ngành đặc thù" icon={Landmark} tone="ink" at={cue("với ngân hàng", 30.0)}>
              <NoteLine at={cue("với ngân hàng", 30.0)}>Ngân hàng, công ty chứng khoán: không dùng D/E như bán lẻ</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "31/12/2025 · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { de: string; at: number }) => [
  { label: "Vay ngân hàng và trái phiếu", value: "3.000", valueAt: cue("cộng lại là 3.000", 6.0) },
  { label: "Vốn chủ sở hữu", value: "4.000", valueAt: cue("Vốn chủ sở hữu là 4.000", 8.0) },
  { label: "D/E (nợ vay có lãi)", value: ans.de, total: true, valueAt: ans.at },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính D/E", 10.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="D/E của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={70} rows={mpRows(cue, { de: "?", at: ask })} at={[4, 8, 12]} highlights={[{ row: 2, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 14.0)} countFrom={speechFrames + 12} seconds={5} prompt="D/E theo định nghĩa nợ vay có lãi?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("D/E bằng 3.000", 1.0);
  const ctx = cue("Để hiểu sức chịu nợ", 12.0);
  const w1 = cue("Chỗ hay nhầm thứ nhất", 22.0);
  const w2 = cue("Chỗ hay nhầm thứ hai", 31.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={
          <Stack gap={16}>
            <ReportCard {...MP} rowHeight={56} rows={mpRows(() => -60, { de: "0,75 lần", at: a + 12 })} at={[-60]} />
            <NoteCard label="Để hiểu sức chịu nợ, cần thêm" icon={FileSearch} tone="ink" at={ctx}>
              <NoteLine at={cue("lịch đáo hạn", 14.0)}>Lịch đáo hạn · tiền sẵn có 650 · chi phí lãi vay · dòng tiền kinh doanh 500</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={24} terms={[{ text: "3.000 ÷ 4.000" }, { text: "=", kind: "op" }, { text: "0,75 lần", kind: "result" }]} at={[a, a + 8, cue("bằng 0,75", 3.0)]} okAt={cue("Nghĩa là cứ 1 đồng", 5.0)} />
            </NoteCard>
            <NoteCard label="Nhầm 1: dùng tổng nợ" icon={CircleX} tone="loss" at={w1}>
              <FormulaLine size={22} terms={[{ text: "6.000 ÷ 4.000" }, { text: "=", kind: "op" }, { text: "1,5", kind: "result" }]} at={[cue("lấy tổng nợ phải trả 6.000", 24.0), cue("ra 1,5", 26.0), cue("ra 1,5", 26.0) + 4]} strikeAt={cue("vì cộng cả nợ nhà cung cấp", 28.0)} />
            </NoteCard>
            <NoteCard label="Nhầm 2: không ghi có tính thuê" icon={TriangleAlert} tone="ink" at={w2}>
              <FormulaLine size={22} terms={[{ text: "(3.000 + 200) ÷ 4.000" }, { text: "=", kind: "op" }, { text: "0,8", kind: "result" }]} at={[cue("Nếu tính, D/E là 0,8", 36.0), cue("Nếu tính, D/E là 0,8", 36.0) + 6, cue("Nếu tính, D/E là 0,8", 36.0) + 12]} />
              <NoteLine at={cue("Cả hai cách đều được", 38.0)}>Cách nào cũng được: ghi rõ, dùng nhất quán</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Vốn chủ 2.000 tỷ. Vay ngân hàng 900 tỷ, trái phiếu chịu lãi 300 tỷ, phải trả nhà cung cấp 500 tỷ. D/E theo nợ vay có lãi?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "0,45 lần", at: cue("A, 0,45", 13.0), why: "Chỉ tính vay ngân hàng, quên trái phiếu" },
  { key: "B", text: "0,60 lần", at: cue("B, 0,60", 14.5), why: "(900 + 300) ÷ 2.000 = 0,60" },
  { key: "C", text: "0,85 lần", at: cue("C, 0,85", 16.0), why: "Cộng cả phải trả nhà cung cấp (nợ hoạt động)" },
  { key: "D", text: "1,10 lần", at: cue("D, 1,10", 17.5), why: "Không khớp phép tính nào theo định nghĩa đã chọn" },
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
        whyAt={{ B: cue("Nợ vay có lãi là 900", 2.0), A: cue("A chỉ tính", 9.0), C: cue("C cộng cả", 12.0), D: cue("Còn D", 15.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("D/E theo nợ vay có lãi là khoảng 0,90", 12.0);
  const b = cue("MWG ghi chỉ tiêu nợ trên vốn chủ", 17.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: hai định nghĩa, hai con số" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="Nợ vay có lãi ÷ vốn chủ" icon={Landmark} at={a}>
              <FormulaLine size={26} terms={[{ text: "29.931 ÷ 33.176" }, { text: "≈", kind: "op" }, { text: "0,90 lần", kind: "result" }]} at={[cue("vay ngắn hạn, 29.931", 5.0), a, a + 6]} />
              <NoteLine at={cue("không có vay dài hạn", 8.0)}>Toàn bộ là vay ngắn hạn, không có vay dài hạn</NoteLine>
            </NoteCard>
            <NoteCard label="Tổng nợ phải trả ÷ vốn chủ (báo cáo thường niên)" icon={Receipt} tone="ink" at={b}>
              <FormulaLine size={26} terms={[{ text: "50.770 ÷ 33.176" }, { text: "≈", kind: "op" }, { text: "1,53 lần", kind: "result" }]} at={[cue("50.770 chia 33.176", 22.0), cue("50.770 chia 33.176", 22.0) + 6, cue("50.770 chia 33.176", 22.0) + 12]} />
            </NoteCard>
            <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{SRC}</div>
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("Cùng một doanh nghiệp", 26.0)} value="0,90 · 1,53" label="Cùng ngày, hai con số" tone="ink" />
            <NoteCard label="Không cách nào sai" icon={Lightbulb} at={cue("Không cách nào sai", 30.0)}>
              <NoteLine at={cue("chỉ cần biết mình đang so cái gì", 32.0)}>Chỉ cần biết mình đang so cái gì</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const y24 = cue("Cuối năm 2024", 1.5);
  const y25 = cue("Cuối năm 2025, vay tăng", 9.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Nợ vay MWG qua hai năm" />
      <TwoCol
        left={
          <Stack gap={18}>
            <ReportCard
              title="MWG · hợp nhất"
              subtitle="Tỷ đồng"
              column="2024 → 2025"
              rowHeight={60}
              at={[4, 8, 12]}
              rows={[
                { label: "Vay ngắn hạn", value: "27.300 → 29.931", valueAt: y24 },
                { label: "Vốn chủ sở hữu", value: "28.122 → 33.176", valueAt: cue("vốn chủ 28.122", 5.0) },
                { label: "D/E (nợ vay có lãi)", value: "0,97 → 0,90", total: true, valueAt: cue("giảm còn khoảng 0,90", 17.0) },
              ]}
            />
            <HBars
              title="Tăng trong năm 2025"
              at={y25}
              max={20}
              labelWidth={220}
              barHeight={40}
              bars={[
                { label: "Vay ngắn hạn", value: 9.6, text: "≈ +10%", at: cue("vay tăng khoảng 10", 10.5), tone: "loss" },
                { label: "Vốn chủ sở hữu", value: 18, text: "≈ +18%", at: cue("vốn chủ tăng khoảng 18", 12.5) },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Vì sao D/E giảm" icon={TrendingUp} at={cue("chủ yếu nhờ lợi nhuận giữ lại", 14.5)}>
              <NoteLine at={cue("chủ yếu nhờ lợi nhuận giữ lại", 14.5)}>Vốn chủ tăng nhanh hơn, chủ yếu nhờ lợi nhuận giữ lại</NoteLine>
            </NoteCard>
            <NoteCard label="Kỳ hạn" icon={CalendarRange} tone="loss" at={cue("Lưu ý", 20.0)}>
              <NoteLine at={cue("toàn bộ khoản vay của MWG", 21.0)}>Toàn bộ là vay ngắn hạn: đến hạn trong 12 tháng</NoteLine>
              <NoteLine at={cue("ta xem ở bài 3.4", 26.0)} bullet="→">
                Bài 3.4
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const e = cue("ra EBIT khoảng 10.104", 10.0);
  const trap = cue("Bẫy ở đây", 20.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Chi phí lãi vay của MWG" />
      <TwoCol
        left={
          <Stack gap={16}>
            <ReportCard
              title="MWG · kết quả kinh doanh hợp nhất 2025"
              subtitle="Tỷ đồng"
              column="Số"
              rowHeight={54}
              at={[4, 8, 12, 16]}
              rows={[
                { label: "Chi phí tài chính", value: "1.543", dim: true, valueAt: cue("chi phí tài chính của MWG là 1.543", 3.0) },
                { label: "· Trong đó: chi phí lãi vay", value: "1.471", valueAt: cue("chi phí lãi vay là 1.471", 6.0) },
                { label: "Lợi nhuận trước thuế", value: "8.633", valueAt: cue("Lợi nhuận trước thuế 8.633", 8.0) },
                { label: "EBIT (≈ 8.633 + 1.471)", value: "10.104", total: true, valueAt: e },
              ]}
              highlights={[{ row: 1, from: cue("chi phí lãi vay là 1.471", 6.0), to: e }]}
            />
            <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{SRC}</div>
          </Stack>
        }
        right={
          <>
            <HBars
              title="EBIT ÷ chi phí lãi vay"
              at={cue("EBIT gấp khoảng 6,9", 13.0)}
              max={7.5}
              labelWidth={90}
              barHeight={42}
              bars={[
                { label: "2024", value: 5.24, text: "≈ 5,2 lần", at: cue("Năm 2024", 16.0), tone: "ink" },
                { label: "2025", value: 6.87, text: "≈ 6,9 lần", at: cue("EBIT gấp khoảng 6,9", 13.0) },
              ]}
            />
            <NoteCard label="Bẫy" icon={CircleX} tone="loss" at={trap}>
              <NoteLine at={trap}>Dùng cả chi phí tài chính 1.543 thay cho lãi vay 1.471</NoteLine>
              <NoteLine at={cue("Với doanh nghiệp có lỗ tỷ giá lớn", 27.0)}>Lỗ tỷ giá lớn: chênh lệch có thể rất lớn</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const c = cue("MWG có tiền 5.000", 4.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Tiền sẵn có bên cạnh nợ vay" />
      <TwoCol
        left={
          <HBars
            title="MWG 31/12/2025 · tỷ đồng"
            at={c}
            max={36000}
            labelWidth={200}
            barHeight={48}
            footer={SRC}
            bars={[
              { label: "Tiền", value: 5000, text: "5.000", at: c, tone: "ink" },
              { label: "Đầu tư đáo hạn", value: 33874, text: "33.874", at: cue("đầu tư nắm giữ đến ngày đáo hạn ngắn hạn 33.874", 7.0), tone: "ink" },
              { label: "Vay ngắn hạn", value: 29931, text: "29.931", at: c + 30, tone: "loss" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Lưu chuyển tiền tệ cho thấy" icon={Banknote} at={cue("Báo cáo lưu chuyển tiền tệ", 11.0)}>
              <NoteLine at={cue("gắn với tiền gửi ngân hàng có kỳ hạn", 13.0)}>Dòng này gắn với tiền gửi có kỳ hạn và cho vay</NoteLine>
            </NoteCard>
            <NoteCard label="Đọc thuyết minh trước" icon={FileSearch} tone="loss" at={cue("Nhưng trước khi đặt", 17.0)}>
              <NoteLine at={cue("có khoản tiền gửi nào đang dùng để bảo đảm", 21.0)}>Có tiền gửi nào đang bảo đảm khoản vay?</NoteLine>
              <NoteLine at={cue("tiền đáo hạn khi nào", 25.0)}>Tiền đáo hạn khi nào, so với lịch trả nợ?</NoteLine>
              <NoteLine at={cue("ở bài 3.4", 29.0)} bullet="→">
                Ghép ở bài 3.4
              </NoteLine>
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
          { title: "Tách nợ vay có lãi", text: "Khỏi nợ phải trả hoạt động, trước khi tính", icon: Landmark, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Ghi rõ định nghĩa D/E", text: "Dùng một định nghĩa nhất quán khi so sánh", icon: Sigma, at: cue("Thứ hai", 7.0), tag: "2" },
          { title: "Số nợ cuối kỳ chưa đủ", text: "Lịch đáo hạn, chi phí lãi vay, tiền sẵn có, khả năng tạo tiền", icon: CalendarRange, at: cue("Thứ ba", 13.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["Vay ngắn hạn", "Vay dài hạn", "Trái phiếu", "Nghĩa vụ thuê (nếu có)", "Vốn chủ sở hữu", "D/E (ghi định nghĩa)", "Khoản đến hạn trong năm tới · nguồn"];
  const next = cue("Bài sau", 27.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một doanh nghiệp · so với doanh nghiệp khác thì chuẩn hóa cùng định nghĩa"
            column="Ghi"
            rowHeight={46}
            at={rows.map((_, i) => cue("lập bảng nợ vay", 2.0) + i * 6)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 22.0)}>
              <AppPath steps={[{ label: "Bài 3.3 · tab Thực hành", at: cue("tab Thực hành", 24.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 3.4" icon={HandCoins} at={next}>
              <NoteLine at={next}>Tài sản ngắn hạn 4.000, nợ ngắn hạn 3.200: đủ khả năng thanh toán?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai33 = bpLesson({
  badge: "Phân tích cơ bản · Bài 3.3",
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
    scene1: [["Bài", "than_thien"], ["Vay 3.000 tỷ là nhiều hay ít", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Doanh", "than_thien"], ["Nhưng vay tạo ra", "nghiem_tuc"]],
    scene4: [["Trước", "nghiem_tuc"]],
    scene5: [["Chỉ", "nghiem_tuc"], ["Cần cẩn thận", "hoai_nghi"]],
    scene6: [["Vì", "hoai_nghi"], ["Năm tốt", "vui"], ["Năm xấu", "lo_lang"]],
    scene7: [["Đừng", "nghiem_tuc"]],
    scene8: [["Một", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Chỗ hay nhầm thứ nhất", "lo_lang"], ["Cả hai cách", "than_thien"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Cùng một doanh nghiệp", "bat_ngo"]],
    scene14: [["So", "nghiem_tuc"]],
    scene15: [["Còn", "nghiem_tuc"], ["Bẫy ở đây", "lo_lang"]],
    scene16: [["Một", "nghiem_tuc"], ["Nhưng trước khi", "hoai_nghi"]],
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
