import React from "react";
import {
  Boxes,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  FileSearch,
  Gauge,
  Gem,
  Landmark,
  Layers,
  Lightbulb,
  Percent,
  RefreshCw,
  Scale,
  Sigma,
  Smartphone,
  TrendingUp,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 5.1 ROE, ROA và mô hình DuPont, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/5-1.md`, lời đọc `scripts/co-ban/5-1/`, giọng `public/co-ban/5-1/`. Composition `CoBan-5-1`.
 * Chương 5 dùng MWG và PNJ: số năm 2025 hợp nhất đã kiểm toán, giá đóng cửa 31/12/2025 chưa điều chỉnh.
 */

export const LESSONS_C5 = [
  { code: "5.1", title: "ROE, ROA" },
  { code: "5.2", title: "P/B" },
  { code: "5.3", title: "P/E, EPS" },
  { code: "5.4", title: "EV/EBITDA" },
  { code: "5.5", title: "So sánh cùng ngành" },
];
export const SRC_C5 =
  "Nguồn: báo cáo tài chính hợp nhất 2025 đã kiểm toán của MWG (báo cáo thường niên 2025) và PNJ. Tỷ đồng.";
export const PRICE_SRC_C5 = "Giá đóng cửa 31/12/2025, chưa điều chỉnh (lịch sử giao dịch CafeF): MWG 88.400 đ, PNJ 97.000 đ.";

export const Src: React.FC<{ text?: string }> = ({ text = SRC_C5 }) => (
  <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{text}</div>
);

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("có ROE gần như bằng nhau", 2.0);
  const m = cue("Nhưng một bên chỉ lãi khoảng 4,5 đồng", 9.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Cùng ROE, khác con đường" />
      <TwoCol
        left={
          <Stack gap={16}>
            <HBars
              title="ROE 2025 · hợp nhất"
              at={a}
              max={30}
              labelWidth={190}
              barHeight={38}
              bars={[
                { label: "MWG", value: 23.1, text: "≈ 23,1%", at: a },
                { label: "PNJ", value: 23.1, text: "≈ 23,1%", at: a + 8, tone: "ink" },
              ]}
            />
            <HBars
              title="Biên lợi nhuận ròng 2025"
              at={m}
              max={10}
              labelWidth={190}
              barHeight={38}
              bars={[
                { label: "MWG", value: 4.5, text: "≈ 4,5%", at: m },
                { label: "PNJ", value: 8.1, text: "≈ 8,1%", at: cue("bên kia lãi hơn 8 đồng", 12.0), tone: "ink" },
              ]}
            />
          </Stack>
        }
        right={
          <>
            <NoteCard label="ROE ≈ 23%" icon={Percent} tone="ink" at={cue("Mỗi 100 đồng vốn chủ", 5.0)}>
              <NoteLine at={cue("Mỗi 100 đồng vốn chủ", 5.0)}>100 đồng vốn chủ tạo ≈ 23 đồng lãi</NoteLine>
            </NoteCard>
            <NoteCard label="Câu hỏi của bài" icon={FileSearch} at={cue("Cùng một đích đến", 15.0)}>
              <NoteLine at={cue("Cùng một đích đến", 15.0)} bullet="?">
                Điều gì tạo ra mức sinh lời?
              </NoteLine>
            </NoteCard>
          </>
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
          { title: "ROE, ROA bình quân", text: "Tính bằng số dư bình quân", icon: Percent, at: cue("Một, tính ROE", 3.0), tag: "1" },
          { title: "Tách ROE", text: "Biên, vòng quay, đòn bẩy", icon: Layers, at: cue("Hai, tách ROE", 7.0), tag: "2" },
          { title: "Khi tỷ lệ gây hiểu nhầm", text: "Lợi nhuận, vốn chủ bất thường", icon: TriangleAlert, at: cue("Ba, nhận ra", 12.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài đầu tiên của chương 5", 16.0)} current={0} lessons={LESSONS_C5} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const r1 = cue("ROE là lợi nhuận trên vốn chủ sở hữu", 0.5);
  const r2 = cue("ROA là lợi nhuận trên tổng tài sản", 11.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="ROE và ROA" />
      <Full gap={24}>
        <NoteCard label="ROE · lợi nhuận trên vốn chủ" icon={Wallet} tone="ink" at={r1}>
          <FormulaLine size={28} terms={[{ text: "ROE", kind: "result" }, { text: "=", kind: "op" }, { text: "Lợi nhuận sau thuế" }, { text: "÷", kind: "op" }, { text: "Vốn chủ bình quân" }]} at={[r1 + 4, r1 + 10, r1 + 16, r1 + 22, r1 + 28]} />
          <NoteLine at={cue("mỗi đồng vốn của cổ đông", 6.0)}>Mỗi đồng vốn của cổ đông tạo bao nhiêu đồng lãi?</NoteLine>
        </NoteCard>
        <NoteCard label="ROA · lợi nhuận trên tổng tài sản" icon={Boxes} at={r2}>
          <FormulaLine size={28} terms={[{ text: "ROA", kind: "result" }, { text: "=", kind: "op" }, { text: "Lợi nhuận sau thuế" }, { text: "÷", kind: "op" }, { text: "Tổng tài sản bình quân" }]} at={[r2 + 4, r2 + 10, r2 + 16, r2 + 22, r2 + 28]} />
          <NoteLine at={cue("dù tài trợ bằng vốn chủ hay bằng nợ", 20.0)}>Toàn bộ tài sản, dù tài trợ bằng vốn chủ hay nợ</NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ, vốn chủ đầu năm 1.000", 9.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vì sao dùng số bình quân" />
      <Full gap={22}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Năm và ngày" icon={CalendarRange} tone="ink" at={cue("Lợi nhuận được tạo ra trong cả năm", 0.5)}>
              <NoteLine at={cue("Lợi nhuận được tạo ra trong cả năm", 0.5)}>Lợi nhuận: cả năm</NoteLine>
              <NoteLine at={cue("là số dư tại một ngày", 3.0)}>Vốn chủ, tài sản: số dư tại một ngày</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ" icon={Sigma} at={ex}>
              <FormulaLine size={24} terms={[{ text: "(1.000 + 1.200) ÷ 2" }, { text: "=", kind: "op" }, { text: "1.100", kind: "result" }]} at={[ex + 6, cue("thì vốn chủ bình quân là 1.100", 13.0), cue("thì vốn chủ bình quân là 1.100", 13.0) + 6]} />
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Chỉ là ước tính khi" icon={TriangleAlert} tone="loss" at={cue("Lưu ý, nếu doanh nghiệp tăng vốn", 17.0)}>
          <NoteLine at={cue("Lưu ý, nếu doanh nghiệp tăng vốn", 17.0)}>Tăng vốn, mua lại cổ phiếu, thương vụ lớn giữa năm</NoteLine>
          <NoteLine at={cue("hãy dùng bình quân theo quý", 25.0)} bullet="→">
            Có số theo quý: dùng bình quân theo quý
          </NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Cùng phạm vi" />
    <Full gap={24}>
      <ColumnCards
        height={280}
        cards={[
          { title: "ROE hợp nhất", text: "Lãi sau thuế hợp nhất ÷ vốn chủ hợp nhất bình quân", icon: Layers, at: cue("ROE hợp nhất thì ghép", 3.0) },
          { title: "ROE công ty mẹ", text: "Lãi công ty mẹ ÷ vốn chủ công ty mẹ bình quân", icon: Landmark, at: cue("Nếu dùng lợi nhuận thuộc cổ đông công ty mẹ", 9.0) },
        ]}
      />
      <NoteCard label="Ghi rõ" icon={ClipboardList} tone="ink" at={cue("Hai cách cho hai con số hơi khác nhau", 19.0)}>
        <NoteLine at={cue("Hai cách cho hai con số hơi khác nhau", 19.0)}>Hai cách, hai con số: luôn ghi rõ cách đang dùng</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => {
  const f = cue("ROE bằng biên lợi nhuận ròng", 6.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Mô hình DuPont" />
      <Full gap={22}>
        <NoteCard label="DuPont giản lược" icon={Sigma} tone="ink" at={cue("ROE có thể tách thành ba thành phần", 0.5)}>
          <FormulaLine
            size={27}
            terms={[{ text: "ROE", kind: "result" }, { text: "=", kind: "op" }, { text: "Biên ròng" }, { text: "×", kind: "op" }, { text: "Vòng quay tài sản" }, { text: "×", kind: "op" }, { text: "Đòn bẩy" }]}
            at={[f, f + 4, f + 8, cue("nhân vòng quay tổng tài sản", 8.0), cue("nhân vòng quay tổng tài sản", 8.0) + 4, cue("nhân đòn bẩy tài chính", 10.0), cue("nhân đòn bẩy tài chính", 10.0) + 4]}
          />
        </NoteCard>
        <ColumnCards
          height={250}
          cards={[
            { title: "Lợi nhuận ÷ Doanh thu", text: "Biên lợi nhuận ròng", icon: Percent, at: cue("Biên lợi nhuận là lợi nhuận chia doanh thu", 13.0) },
            { title: "Doanh thu ÷ Tài sản bq", text: "Vòng quay tài sản", icon: RefreshCw, at: cue("Vòng quay tài sản là doanh thu chia", 16.0) },
            { title: "Tài sản bq ÷ Vốn chủ bq", text: "Đòn bẩy tài chính", icon: Scale, at: cue("Đòn bẩy là tài sản bình quân chia", 20.0) },
          ]}
        />
        <NoteLine at={cue("Khi nhân lại", 24.0)} bullet="→">
          Nhân lại: doanh thu, tài sản triệt tiêu → lợi nhuận ÷ vốn chủ
        </NoteLine>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Ba con đường đến ROE cao" />
    <Full gap={24}>
      <ColumnCards
        height={290}
        cards={[
          { title: "Biên cao", text: "Mỗi món hàng lãi nhiều", icon: Percent, at: cue("Một, biên lợi nhuận cao", 3.0), tag: "1" },
          { title: "Vòng quay nhanh", text: "Cùng tài sản, bán được nhiều hàng", icon: RefreshCw, at: cue("Hai, vòng quay nhanh", 7.0), tag: "2" },
          { title: "Đòn bẩy cao", text: "Nhiều nợ, hoặc vốn chủ nhỏ vì mua lại cổ phiếu", icon: Scale, at: cue("Ba, đòn bẩy cao", 12.0), tag: "3" },
        ]}
      />
      <NoteCard label="Con đường thứ ba cần đọc kỹ nhất" icon={TriangleAlert} tone="loss" at={cue("Con đường thứ ba cần đọc kỹ nhất", 18.0)}>
        <NoteLine at={cue("nhưng cũng làm rủi ro tăng", 22.0)}>Tăng ROE khi kinh doanh tốt, kéo ROE giảm nhanh khi xấu</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Khi ROE gây hiểu nhầm" />
    <Full gap={22}>
      <ChipGrid
        cols={3}
        height={130}
        chips={[
          { title: "Lợi nhuận bất thường", text: "Như lãi thanh lý tài sản (bài 2.5)", icon: TriangleAlert, at: cue("Một, lợi nhuận có khoản bất thường", 6.0), tone: "loss" },
          { title: "Tài sản đã khấu hao gần hết", text: "Mẫu số nhỏ", icon: Boxes, at: cue("Hai, tài sản ghi sổ đã khấu hao", 11.0), tone: "loss" },
          { title: "Vốn chủ gần 0 hoặc âm", text: "ROE rất cao hoặc mất ý nghĩa", icon: CircleX, at: cue("Ba, vốn chủ gần 0", 15.0), tone: "loss" },
        ]}
      />
      <NoteCard label="So với đâu" icon={Scale} tone="ink" at={cue("Đừng dùng một mức ROE chung", 20.0)}>
        <NoteLine at={cue("Đừng dùng một mức ROE chung", 20.0)}>Không có mức ROE chung để kết luận tốt</NoteLine>
        <NoteLine at={cue("Hãy so với lịch sử của chính nó", 24.0)} bullet="→">
          So với lịch sử của chính nó, và doanh nghiệp cùng mô hình
        </NoteLine>
      </NoteCard>
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Năm 2025 · hợp nhất · tỷ đồng", column: "Đầu năm · cuối năm" };
const mpRows = (cue: Cue) => [
  { label: "Lợi nhuận sau thuế", value: "272", valueAt: cue("lợi nhuận sau thuế hợp nhất là 272", 4.0) },
  { label: "Tổng tài sản", value: "9.500 · 10.000", valueAt: cue("Tổng tài sản đầu năm 9.500", 6.0) },
  { label: "Vốn chủ sở hữu", value: "3.500 · 4.000", valueAt: cue("Vốn chủ đầu năm 3.500", 9.0) },
];

const S9: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Làm mẫu" title="ROE của Minh Phát" />
    <TwoCol
      left={<ReportCard {...MP} rowHeight={72} rows={mpRows(cue)} at={[4, 8, 12]} />}
      right={<PauseAndTry at={cue("dừng lại", 14.0)} countFrom={speechFrames + 12} seconds={5} prompt="ROA và ROE theo số bình quân?" />}
    />
  </>
);

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("Tài sản bình quân là 9.750", 1.0);
  const roa = cue("ROA bằng 272 chia 9.750", 5.0);
  const roe = cue("ROE bằng 272 chia 3.750", 9.0);
  const dp = cue("Giờ tách ra", 13.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và tách ROE" />
      <TwoCol
        left={
          <Stack gap={14}>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <NoteLine at={a}>Tài sản bq 9.750 · vốn chủ bq 3.750</NoteLine>
              <FormulaLine size={23} terms={[{ text: "ROA = 272 ÷ 9.750" }, { text: "≈", kind: "op" }, { text: "2,79%", kind: "result" }]} at={[roa, roa + 6, roa + 12]} />
              <FormulaLine size={23} terms={[{ text: "ROE = 272 ÷ 3.750" }, { text: "≈", kind: "op" }, { text: "7,25%", kind: "result" }]} at={[roe, roe + 6, roe + 12]} />
            </NoteCard>
            <NoteCard label="Tách ROE" icon={Layers} tone="ink" at={dp}>
              <FormulaLine
                size={22}
                terms={[{ text: "2,8%" }, { text: "×", kind: "op" }, { text: "≈ 1 lần" }, { text: "×", kind: "op" }, { text: "2,6 lần" }, { text: "≈", kind: "op" }, { text: "7,25%", kind: "result" }]}
                at={[cue("nên biên ròng khoảng 2,8%", 16.0), cue("khoảng 1 lần", 19.0) - 6, cue("khoảng 1 lần", 19.0), cue("khoảng 2,6 lần", 23.0) - 6, cue("khoảng 2,6 lần", 23.0), cue("Nhân lại, ra khoảng 7,25%", 25.0), cue("Nhân lại, ra khoảng 7,25%", 25.0) + 6]}
              />
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Phân rã số học" icon={Lightbulb} at={cue("Đây là phép phân rã số học", 28.0)}>
              <NoteLine at={cue("Đây là phép phân rã số học", 28.0)}>Chưa cho biết nợ có an toàn không</NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 32.0)}>
              <FormulaLine size={21} terms={[{ text: "272 ÷ 4.000" }, { text: "=", kind: "op" }, { text: "6,8%", kind: "result" }]} at={[cue("chia cho vốn chủ cuối kỳ 4.000", 33.0), cue("ra 6,8%", 35.0), cue("ra 6,8%", 35.0) + 4]} strikeAt={cue("thấp hơn thực tế", 37.0)} />
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Lợi nhuận sau thuế 240 tỷ; vốn chủ đầu kỳ 1.800 tỷ, cuối kỳ 2.200 tỷ. ROE theo vốn chủ bình quân?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "10%", at: cue("A, 10%", 9.0), why: "Gần với chia vốn chủ cuối kỳ (≈ 10,9%)" },
  { key: "B", text: "12%", at: cue("B, 12%", 10.5), why: "240 ÷ 2.000 = 12%" },
  { key: "C", text: "13,3%", at: cue("C, 13,3%", 12.0), why: "Chia vốn chủ đầu kỳ" },
  { key: "D", text: "15%", at: cue("D, 15%", 13.5), why: "Không khớp phép tính nào" },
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
        whyAt={{ B: cue("Vốn chủ bình quân bằng", 1.5), A: cue("A gần với kết quả", 7.0), C: cue("C chia cho vốn chủ đầu kỳ", 10.0), D: cue("Còn D", 12.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Lợi nhuận sau thuế hợp nhất 7.073", 4.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: ROE và ROA 2025" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · hợp nhất"
              subtitle="Tỷ đồng"
              column="Đầu năm · cuối năm · bình quân"
              rowHeight={58}
              at={[a]}
              rows={[
                { label: "Lợi nhuận sau thuế 2025", value: "7.073", valueAt: a },
                { label: "Vốn chủ sở hữu", value: "28.122 · 33.176 · 30.649", valueAt: cue("Vốn chủ đầu năm 28.122", 7.0) },
                { label: "Tổng tài sản", value: "70.438 · 83.946 · 77.192", valueAt: cue("Tổng tài sản đầu năm 70.438", 14.0) },
                { label: "Công ty mẹ: lãi · vốn chủ bq", value: "7.034 · 30.179", dim: true, valueAt: cue("Nếu dùng lợi nhuận công ty mẹ 7.034", 22.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("ROE khoảng 23,1%", 12.0)} value="≈ 23,1%" label="ROE hợp nhất" tone="teal" />
            <StatCard compact width="100%" at={cue("ROA khoảng 9,2%", 20.0)} value="≈ 9,2%" label="ROA hợp nhất" tone="ink" />
            <NoteCard label="Công ty mẹ" icon={Landmark} at={cue("ROE khoảng 23,3%", 27.0)}>
              <NoteLine at={cue("ROE khoảng 23,3%", 27.0)}>ROE ≈ 23,3%: cổ đông không kiểm soát nhỏ</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const dupontRows = (rows: { label: string; v: string; at: number }[]) => rows.map((r) => ({ label: r.label, value: r.v, valueAt: r.at }));

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Tách ROE của Thế Giới Di Động", 0.5);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: tách DuPont" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG 2025 · DuPont"
              subtitle="Hợp nhất · số bình quân"
              column="Phép tính · kết quả"
              rowHeight={64}
              at={[a]}
              rows={[
                ...dupontRows([
                  { label: "Biên ròng", v: "7.073 ÷ 155.928 ≈ 4,5%", at: cue("Biên ròng bằng 7.073 chia 155.928", 4.0) },
                  { label: "Vòng quay tài sản", v: "155.928 ÷ 77.192 ≈ 2,0", at: cue("Vòng quay tài sản bằng 155.928", 9.0) },
                  { label: "Đòn bẩy", v: "77.192 ÷ 30.649 ≈ 2,5", at: cue("Đòn bẩy bằng 77.192", 14.0) },
                ]),
                { label: "ROE", value: "4,5% × 2,0 × 2,5 ≈ 23%", total: true, valueAt: cue("Nhân lại: 4,5% nhân 2", 18.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Đọc" icon={Smartphone} tone="ink" at={cue("Biên mỏng, nhưng tài sản quay nhanh", 23.0)}>
              <NoteLine at={cue("Biên mỏng, nhưng tài sản quay nhanh", 23.0)}>Biên mỏng, tài sản quay nhanh, đòn bẩy khá cao</NoteLine>
            </NoteCard>
            <NoteCard label="Nhớ chương 3" icon={Landmark} at={cue("Nhớ chương 3", 28.0)}>
              <NoteLine at={cue("Nhớ chương 3", 28.0)}>Vay ngắn hạn ≈ 29.931 và phải trả nhà cung cấp</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("Năm 2025, lợi nhuận sau thuế 2.828 tỷ", 5.0);
  const t = cue("Nhưng tách ra thì khác hẳn", 14.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="PNJ: cùng đích, khác đường" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="DuPont 2025 · hợp nhất"
              subtitle="Số bình quân"
              column="MWG · PNJ"
              rowHeight={60}
              at={[a]}
              rows={[
                { label: "Biên ròng", value: "4,5% · 8,1%", valueAt: cue("Biên ròng khoảng 8,1%", 16.0) },
                { label: "Vòng quay tài sản", value: "2,0 · 1,9", valueAt: cue("Vòng quay tài sản khoảng 1,9 lần", 19.0) },
                { label: "Đòn bẩy", value: "2,5 · 1,5", valueAt: cue("Đòn bẩy chỉ khoảng 1,5 lần", 21.0) },
                { label: "ROE", value: "≈ 23,1% · ≈ 23,1%", total: true, valueAt: cue("ROE khoảng 23,1%", 10.0) },
                { label: "ROA", value: "≈ 9,2% · ≈ 15,1%", valueAt: cue("ROA của PNJ khoảng 15,1%", 27.0) },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="PNJ · trang sức, vàng" icon={Gem} tone="ink" at={cue("Giờ so với PNJ", 0.5)}>
              <NoteLine at={a}>Lãi 2.828 · vốn chủ bq ≈ 12.265</NoteLine>
              <NoteLine at={cue("vì nợ vay khoảng 4.200 tỷ", 23.0)}>Vay ≈ 4.223 trên vốn chủ ≈ 13.275</NoteLine>
            </NoteCard>
            <NoteCard label="Khác hẳn" icon={Scale} at={t}>
              <NoteLine at={cue("gần gấp đôi", 17.0)}>Biên gần gấp đôi, đòn bẩy thấp hơn nhiều</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const trap = cue("Bẫy ở đây", 26.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Đọc và bẫy" />
      <Full gap={20}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="MWG" icon={Smartphone} tone="ink" at={cue("Thế Giới Di Động dựa nhiều hơn vào vòng quay", 3.0)}>
              <NoteLine at={cue("Thế Giới Di Động dựa nhiều hơn vào vòng quay", 3.0)}>Vòng quay, đòn bẩy</NoteLine>
              <NoteLine at={cue("đòn bẩy cao thì nhạy với lãi suất", 14.0)}>Nhạy với lãi suất, khả năng trả nợ</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="PNJ" icon={Gem} at={cue("còn PNJ dựa nhiều hơn vào biên lợi nhuận", 6.0)}>
              <NoteLine at={cue("còn PNJ dựa nhiều hơn vào biên lợi nhuận", 6.0)}>Biên lợi nhuận</NoteLine>
              <NoteLine at={cue("biên mỏng thì nhạy với giá vốn", 11.0)}>Biên nào cũng nhạy với giá vốn, chi phí</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Thêm một điểm" icon={Lightbulb} at={cue("Thêm một điểm", 18.0)}>
          <NoteLine at={cue("khoảng một phần ba lợi nhuận trước thuế", 19.0)}>≈ 1/3 lợi nhuận trước thuế MWG 2025 từ lãi tiền gửi, cho vay (bài 4.2)</NoteLine>
        </NoteCard>
        <NoteCard label="Bẫy" icon={CircleX} tone="loss" at={trap}>
          <NoteLine at={trap}>ROE bằng nhau → “tốt như nhau”</NoteLine>
          <NoteLine at={cue("ROE chỉ là điểm xuất phát", 30.0)} bullet="→">
            ROE là điểm xuất phát để đặt câu hỏi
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
          { title: "Số bình quân, cùng phạm vi", text: "ROE, ROA dùng số dư bình quân; tử, mẫu cùng phạm vi", icon: Percent, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "ROE = biên × vòng quay × đòn bẩy", text: "Tách ra để biết ROE đến từ đâu", icon: Layers, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "ROE là số quá khứ", text: "Méo vì lãi bất thường, vốn chủ nhỏ; so lịch sử, cùng mô hình", icon: Gauge, at: cue("Thứ ba", 16.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["Lợi nhuận (hợp nhất hay công ty mẹ)", "Vốn chủ đầu, cuối kỳ", "Tài sản đầu, cuối kỳ", "ROE, ROA (3 năm)", "Biên, vòng quay, đòn bẩy", "Yếu tố làm ROE đổi mạnh"];
  const next = cue("Bài sau", 24.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một doanh nghiệp · ba năm"
            column="Ghi"
            rowHeight={48}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 18.0)}>
              <AppPath steps={[{ label: "Bài 5.1 · tab Thực hành", at: cue("tab Thực hành", 20.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 5.2 P/B" icon={TrendingUp} at={next}>
              <NoteLine at={cue("cổ phiếu Thế Giới Di Động có giá 88.400 đồng", 27.0)}>MWG: giá 88.400 đ, sổ sách ≈ 22.200 đ</NoteLine>
              <NoteLine at={cue("Vì sao thị trường trả gần gấp bốn lần", 33.0)} bullet="?">
                Vì sao gần gấp bốn lần sổ sách?
              </NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai51 = bpLesson({
  badge: "Phân tích cơ bản · Bài 5.1",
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
    scene1: [["Năm", "than_thien"], ["Cùng một đích đến", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["ROE", "nghiem_tuc"]],
    scene4: [["Lợi", "nghiem_tuc"], ["Lưu ý", "hoai_nghi"]],
    scene5: [["Tử", "nghiem_tuc"]],
    scene6: [["ROE", "nghiem_tuc"]],
    scene7: [["Như", "nghiem_tuc"], ["Con đường thứ ba", "lo_lang"]],
    scene8: [["ROE", "nghiem_tuc"], ["Đừng dùng", "hoai_nghi"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Giờ tách ra", "nghiem_tuc"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Tách", "nghiem_tuc"]],
    scene15: [["Giờ", "nghiem_tuc"], ["Nhưng tách ra", "bat_ngo"]],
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
