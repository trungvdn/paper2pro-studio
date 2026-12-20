import React from "react";
import {
  BadgePercent,
  Banknote,
  BookOpen,
  Building2,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Factory,
  FileSearch,
  Gem,
  Landmark,
  Lightbulb,
  Percent,
  Scale,
  Sigma,
  Smartphone,
  Split,
  TrendingUp,
  TriangleAlert,
  Users,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C5, PRICE_SRC_C5, Src } from "./Chuong5Bai51";

/**
 * Khóa Phân tích cơ bản, bài 5.2 P/B và giá trị sổ sách mỗi cổ phiếu, bản giảng đầy đủ "Bàn phân tích".
 * Lời đọc `scripts/co-ban/5-2/`, giọng `public/co-ban/5-2/`. Composition `CoBan-5-2`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("cổ phiếu Thế Giới Di Động đóng cửa ở 88.400 đồng", 2.0);
  const p = cue("cổ phiếu PNJ đóng cửa ở 97.000 đồng", 12.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Giá so với sổ sách" />
      <TwoCol
        left={
          <Stack gap={16}>
            <HBars
              title="31/12/2025 · đồng mỗi cổ phiếu"
              at={a}
              max={100000}
              labelWidth={230}
              barHeight={34}
              bars={[
                { label: "MWG · giá", value: 88400, text: "88.400", at: a },
                { label: "MWG · sổ sách", value: 22200, text: "≈ 22.200", at: cue("mỗi cổ phiếu ứng với khoảng 22.200 đồng", 6.0), tone: "ink" },
                { label: "PNJ · giá", value: 97000, text: "97.000", at: p },
                { label: "PNJ · sổ sách", value: 38900, text: "≈ 38.900", at: cue("sổ sách khoảng 38.900 đồng", 15.0), tone: "ink" },
              ]}
            />
            <Src text={PRICE_SRC_C5} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("Thị trường trả gần gấp bốn lần sổ sách", 9.0)} value="≈ 4 lần" label="MWG · giá ÷ sổ sách" tone="teal" />
            <StatCard compact width="100%" at={cue("tức khoảng 2,5 lần", 17.0)} value="≈ 2,5 lần" label="PNJ · giá ÷ sổ sách" tone="ink" />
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
          { title: "Tính BVPS", text: "Giá trị sổ sách mỗi cổ phiếu", icon: BookOpen, at: cue("Một, tính giá trị sổ sách", 3.0), tag: "1" },
          { title: "Tính P/B đúng", text: "Cùng ngày giá, cùng kỳ, đúng số cổ phiếu", icon: CalendarRange, at: cue("Hai, tính P/B", 7.0), tag: "2" },
          { title: "Giới hạn của sổ sách", text: "Khi P/B kém đại diện", icon: TriangleAlert, at: cue("Ba, nhận ra giới hạn", 12.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài thứ hai của chương 5", 15.0)} current={1} lessons={LESSONS_C5} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const f = cue("BVPS bằng vốn chủ sở hữu thuộc cổ đông công ty mẹ", 0.5);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Giá trị sổ sách mỗi cổ phiếu" />
      <Full gap={22}>
        <NoteCard label="BVPS" icon={BookOpen} tone="ink" at={f}>
          <FormulaLine size={27} terms={[{ text: "BVPS", kind: "result" }, { text: "=", kind: "op" }, { text: "Vốn chủ thuộc công ty mẹ" }, { text: "÷", kind: "op" }, { text: "Cổ phiếu phổ thông đang lưu hành" }]} at={[f + 4, f + 10, f + 16, cue("chia số cổ phiếu phổ thông", 5.0), cue("chia số cổ phiếu phổ thông", 5.0) + 6]} />
        </NoteCard>
        <ChipGrid
          cols={3}
          height={140}
          chips={[
            { title: "Trừ cổ đông không kiểm soát", text: "Không thuộc cổ đông công ty mẹ", icon: Users, at: cue("Vốn chủ phải trừ phần lợi ích", 12.0) },
            { title: "Trừ quyền cổ phiếu ưu đãi", text: "Nếu có", icon: BadgePercent, at: cue("Nếu có cổ phiếu ưu đãi", 18.0) },
            { title: "Không gồm cổ phiếu quỹ", text: "Cổ phiếu doanh nghiệp đã mua lại", icon: Landmark, at: cue("không gồm cổ phiếu quỹ", 22.0) },
          ]}
        />
      </Full>
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const f = cue("P/B bằng giá cổ phiếu tại ngày tham chiếu", 0.5);
  const ex = cue("Ví dụ, giá 30.000 đồng", 4.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Công thức P/B" />
      <Full gap={22}>
        <NoteCard label="P/B" icon={Sigma} tone="ink" at={f}>
          <FormulaLine size={28} terms={[{ text: "P/B", kind: "result" }, { text: "=", kind: "op" }, { text: "Giá tại ngày tham chiếu" }, { text: "÷", kind: "op" }, { text: "BVPS" }]} at={[f + 4, f + 10, f + 16, f + 22, f + 28]} />
        </NoteCard>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ví dụ · đồng" icon={Percent} at={ex}>
              <FormulaLine size={24} terms={[{ text: "30.000 ÷ 15.000" }, { text: "=", kind: "op" }, { text: "2 lần", kind: "result" }]} at={[ex + 6, cue("thì P/B bằng 2 lần", 8.0), cue("thì P/B bằng 2 lần", 8.0) + 6]} />
              <NoteLine at={cue("thị trường đang trả 2 đồng", 10.0)}>Trả 2 đồng cho 1 đồng vốn chủ trên sổ sách</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Ghi rõ ba thứ" icon={ClipboardList} at={cue("Ghi rõ ba thứ", 15.0)}>
              <NoteLine at={cue("ngày lấy giá", 16.0)}>Ngày lấy giá</NoteLine>
              <NoteLine at={cue("kỳ báo cáo của vốn chủ", 17.5)}>Kỳ báo cáo của vốn chủ</NoteLine>
              <NoteLine at={cue("số cổ phiếu dùng để chia", 19.0)}>Số cổ phiếu dùng để chia</NoteLine>
            </NoteCard>
            <NoteCard label="Cho cả doanh nghiệp" icon={Building2} tone="ink" at={cue("Cũng có thể tính P/B cho cả doanh nghiệp", 27.0)}>
              <NoteLine at={cue("vốn hóa chia vốn chủ thuộc công ty mẹ", 29.0)}>Vốn hóa ÷ vốn chủ công ty mẹ: cùng kết quả</NoteLine>
            </NoteCard>
          </div>
        </div>
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Sổ sách không phải giá bán" />
    <Full gap={22}>
      <NoteCard label="P/B 1,5 không có nghĩa là" icon={CircleX} tone="loss" at={cue("P/B bằng 1,5 không có nghĩa", 0.5)}>
        <NoteLine at={cue("P/B bằng 1,5 không có nghĩa", 0.5)}>Bán hết tài sản thu về 1,5 lần giá trị ghi sổ</NoteLine>
      </NoteCard>
      <NoteCard label="Chuỗi bán lẻ" icon={Building2} tone="ink" at={cue("Với một chuỗi bán lẻ", 20.0)}>
        <NoteLine at={cue("Với một chuỗi bán lẻ", 20.0)}>Mạng lưới, hệ thống, thương hiệu: phần lớn không nằm trên sổ</NoteLine>
      </NoteCard>
      <ChipGrid
        cols={3}
        height={130}
        chips={[
          { title: "Giá mua − khấu hao", text: "Nhà xưởng không ghi theo giá thị trường", icon: Factory, at: cue("Nhà xưởng ghi theo giá mua", 8.0) },
          { title: "Không có trên sổ", text: "Thương hiệu, dữ liệu, đội ngũ tự xây", icon: Lightbulb, at: cue("Thương hiệu, dữ liệu khách hàng", 13.0) },
          { title: "Ghi cao, khó thu hồi", text: "Tồn kho chậm bán, phải thu khó đòi", icon: TriangleAlert, at: cue("Ngược lại, có tài sản ghi sổ cao", 27.0), tone: "loss" },
        ]}
      />
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="P/B hợp với ngành nào" />
    <Full gap={22}>
      <ChipGrid
        cols={3}
        height={140}
        chips={[
          { title: "Hữu ích hơn", text: "Ngân hàng, bảo hiểm, chứng khoán: tài sản chủ yếu là tài chính", icon: Landmark, at: cue("P/B thường hữu ích hơn với ngân hàng", 0.5) },
          { title: "Kém đại diện", text: "Công nghệ, dịch vụ: giá trị ở con người, thương hiệu", icon: Smartphone, at: cue("Với doanh nghiệp công nghệ, dịch vụ", 15.0) },
          { title: "Không có ý nghĩa", text: "Vốn chủ âm hoặc gần 0", icon: CircleX, at: cue("Còn khi vốn chủ âm hoặc gần 0", 22.0) },
        ]}
      />
      <NoteCard label="Vẫn phải đánh giá" icon={FileSearch} tone="ink" at={cue("Nhưng vẫn phải đánh giá chất lượng tài sản", 10.0)}>
        <NoteLine at={cue("Nhưng vẫn phải đánh giá chất lượng tài sản", 10.0)}>Chất lượng tài sản, như nợ xấu của ngân hàng</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Đọc P/B cùng ROE" />
    <Full gap={22}>
      <NoteCard label="P/B và ROE" icon={Percent} tone="ink" at={cue("P/B nên đọc cùng ROE", 0.5)}>
        <NoteLine at={cue("Doanh nghiệp tạo ra nhiều lãi trên mỗi đồng vốn chủ", 2.0)}>Nhiều lãi trên mỗi đồng vốn chủ → thường được trả cao hơn sổ sách</NoteLine>
      </NoteCard>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="P/B thấp có thể phản ánh" icon={TriangleAlert} tone="loss" at={cue("Ngược lại, P/B thấp có thể phản ánh", 9.0)}>
            <NoteLine at={cue("Ngược lại, P/B thấp có thể phản ánh", 9.0)}>Lợi nhuận thấp, tài sản khó thu hồi, rủi ro cao</NoteLine>
            <NoteLine at={cue("không tự nói là rẻ", 14.0)} bullet="→">
              Không tự nói là rẻ
            </NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Không đi một mình" icon={Scale} at={cue("Hai doanh nghiệp cùng P/B", 16.0)}>
            <NoteLine at={cue("Hai doanh nghiệp cùng P/B", 16.0)}>Cùng P/B, sinh lời có thể khác xa</NoteLine>
            <NoteLine at={cue("Ví dụ, hai ngân hàng cùng P/B 1 lần", 20.0)}>Hai ngân hàng P/B 1 lần: ROE 20% và 8%</NoteLine>
            <NoteLine at={cue("Và hai doanh nghiệp cùng ROE", 30.0)}>Cùng ROE, P/B có thể rất khác</NoteLine>
          </NoteCard>
        </div>
      </div>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => {
  const a = cue("Khi doanh nghiệp thưởng cổ phiếu tỷ lệ 50%", 4.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Số cổ phiếu sau chia tách" />
      <Full gap={22}>
        <ReportCard
          title="Thưởng cổ phiếu 50% (minh họa)"
          subtitle="Vốn chủ không đổi"
          column="Trước · sau"
          rowHeight={56}
          at={[a]}
          rows={[
            { label: "Số cổ phiếu", value: "100 triệu · 150 triệu", valueAt: cue("số cổ phiếu tăng một rưỡi lần", 7.0) },
            { label: "Giá cổ phiếu (điều chỉnh)", value: "30.000 · 20.000", valueAt: cue("giá cổ phiếu được điều chỉnh giảm", 10.0) },
            { label: "Vốn chủ", value: "3.000 tỷ · 3.000 tỷ", valueAt: cue("còn vốn chủ không đổi", 13.0) },
          ]}
        />
        <NoteCard label="Cùng cơ sở" icon={Split} tone="ink" at={cue("Các trang dữ liệu thường điều chỉnh lại giá", 15.0)}>
          <NoteLine at={cue("Các trang dữ liệu thường điều chỉnh lại giá", 15.0)}>Trang dữ liệu điều chỉnh lại giá quá khứ</NoteLine>
          <NoteLine at={cue("cùng trước, hoặc cùng sau điều chỉnh", 21.0)} bullet="→">
            Giá và số cổ phiếu: cùng trước, hoặc cùng sau điều chỉnh
          </NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Tại ngày báo cáo", column: "Số" };
const mpRows = (cue: Cue, ans: { b: string; p: string; at: number }) => [
  { label: "Vốn chủ thuộc công ty mẹ", value: "3.900 tỷ", valueAt: cue("vốn chủ thuộc cổ đông công ty mẹ là 3.900", 4.0) },
  { label: "Cổ phiếu đang lưu hành", value: "200 triệu", valueAt: cue("là 200 triệu cổ phiếu", 7.0) },
  { label: "Giá tham chiếu", value: "30.000 đ", valueAt: cue("Giá tham chiếu cùng ngày là 30.000", 10.0) },
  { label: "BVPS", value: ans.b, total: true, valueAt: ans.at },
  { label: "P/B", value: ans.p, total: true, valueAt: ans.at },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính BVPS và P/B", 13.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="P/B của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={58} rows={mpRows(cue, { b: "?", p: "?", at: ask })} at={[4, 8, 12]} highlights={[{ row: 3, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 15.0)} countFrom={speechFrames + 12} seconds={5} prompt="BVPS và P/B?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("BVPS bằng 3.900 tỷ chia 200 triệu", 1.0);
  const pb = cue("P/B bằng 30.000 chia 19.500", 7.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={52} rows={mpRows(() => -60, { b: "19.500 đ", p: "≈ 1,54 lần", at: a + 10 })} at={[-60]} />}
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={a}>
              <FormulaLine size={21} terms={[{ text: "3.900 tỷ ÷ 200 triệu" }, { text: "=", kind: "op" }, { text: "19.500 đ", kind: "result" }]} at={[a, a + 8, a + 16]} />
              <FormulaLine size={21} terms={[{ text: "30.000 ÷ 19.500" }, { text: "≈", kind: "op" }, { text: "1,54 lần", kind: "result" }]} at={[pb, pb + 8, pb + 16]} okAt={cue("Con số này chỉ mô tả", 11.0)} />
            </NoteCard>
            <NoteCard label="Câu hỏi để đọc tiếp" icon={FileSearch} tone="ink" at={cue("Nhớ bài trước", 17.0)}>
              <NoteLine at={cue("ROE của Minh Phát chỉ khoảng 7,3%", 18.0)}>ROE chỉ ≈ 7,3%: thị trường kỳ vọng gì?</NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 27.0)}>
              <NoteLine at={cue("Chỗ hay nhầm", 27.0)}>Dùng tổng vốn chủ 4.000 (gồm 100 không kiểm soát): 20.000 đ, 1,5 lần</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Giá cổ phiếu là 40.000 đồng; BVPS là 20.000 đồng. P/B bằng bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "0,5 lần", at: cue("A, 0,5 lần", 6.0), why: "Chia ngược: BVPS ÷ giá" },
  { key: "B", text: "1 lần", at: cue("B, 1 lần", 7.5), why: "Không khớp phép tính nào" },
  { key: "C", text: "2 lần", at: cue("C, 2 lần", 9.0), why: "40.000 ÷ 20.000 = 2" },
  { key: "D", text: "20 lần", at: cue("D, 20 lần", 10.5), why: "Không khớp phép tính nào" },
];

const S11: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard dense question={QUESTION} options={OPTIONS(cue)} answer="C" countFrom={speechFrames + 10} seconds={5} />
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
        answer="C"
        revealAt={cue("Đáp án là C", 0.2)}
        whyAt={{ C: cue("40.000 chia 20.000", 1.5), A: cue("A chia ngược", 4.0), B: cue("B và D không khớp", 6.0), D: cue("B và D không khớp", 6.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Vốn chủ sở hữu 33.176 tỷ", 7.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: BVPS và P/B" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG · 31/12/2025"
              subtitle="Hợp nhất đã kiểm toán"
              column="Số"
              rowHeight={46}
              at={[a]}
              rows={[
                { label: "Vốn chủ sở hữu (tỷ đồng)", value: "33.176", valueAt: a },
                { label: "− Cổ đông không kiểm soát", value: "576", dim: true, valueAt: cue("trong đó 576 tỷ là lợi ích", 10.0) },
                { label: "Vốn chủ công ty mẹ", value: "≈ 32.600", total: true, valueAt: cue("Vốn chủ thuộc công ty mẹ còn khoảng 32.600", 14.0) },
                { label: "Cổ phiếu theo vốn điều lệ", value: "≈ 1.469,7 triệu", dim: true, valueAt: cue("Vốn điều lệ ứng với khoảng 1.469,7 triệu", 17.0) },
                { label: "− Cổ phiếu quỹ", value: "≈ 1,2 triệu", dim: true, valueAt: cue("khoảng 1,2 triệu cổ phiếu quỹ", 20.0) },
                { label: "Cổ phiếu đang lưu hành", value: "≈ 1.468 triệu", valueAt: cue("khoảng 1.468 triệu cổ phiếu", 23.0) },
                { label: "BVPS", value: "≈ 22.200 đ", total: true, valueAt: cue("BVPS khoảng 22.200 đồng", 22.0) },
              ]}
            />
            <Src text={PRICE_SRC_C5} />
          </Stack>
        }
        right={
          <>
            <StatCard compact width="100%" at={cue("Giá đóng cửa cùng ngày 88.400 đồng", 25.0)} value="88.400 đ" label="Giá đóng cửa 31/12/2025" tone="ink" />
            <StatCard compact width="100%" at={cue("P/B khoảng 4 lần", 28.0)} value="≈ 4,0 lần" label="P/B" tone="teal" />
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Vốn chủ 13.275 tỷ", 2.0);
  const cmp = cue("Nhớ bài 5.1", 14.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="PNJ: BVPS và P/B" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="PNJ · 31/12/2025"
              subtitle="Hợp nhất đã kiểm toán"
              column="Số"
              rowHeight={56}
              at={[a]}
              rows={[
                { label: "Vốn chủ (không có cổ đông không kiểm soát)", value: "13.275 tỷ", valueAt: a },
                { label: "Cổ phiếu đang lưu hành", value: "≈ 341 triệu", valueAt: cue("Số cổ phiếu khoảng 341 triệu", 6.0) },
                { label: "BVPS", value: "≈ 38.900 đ", total: true, valueAt: cue("BVPS khoảng 38.900 đồng", 9.0) },
                { label: "Giá đóng cửa", value: "97.000 đ", valueAt: cue("Giá đóng cửa 97.000 đồng", 11.0) },
                { label: "P/B", value: "≈ 2,5 lần", total: true, valueAt: cue("P/B khoảng 2,5 lần", 13.0) },
              ]}
            />
            <Src text={PRICE_SRC_C5} />
          </Stack>
        }
        right={
          <HBars
            title="Cùng ROE ≈ 23%, P/B khác"
            at={cmp}
            max={4.5}
            labelWidth={120}
            barHeight={40}
            bars={[
              { label: "MWG", value: 4.0, text: "≈ 4 lần", at: cue("thị trường trả khoảng 4 lần sổ sách", 18.0) },
              { label: "PNJ", value: 2.5, text: "≈ 2,5 lần", at: cue("và khoảng 2,5 lần cho PNJ", 21.0), tone: "ink" },
            ]}
          />
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const w = cue("Nếu lấy giá đã điều chỉnh đó", 14.0);
  const r = cue("Cách đúng", 21.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bẫy chia thưởng của PNJ" />
      <TwoCol
        left={
          <Stack gap={16}>
            <NoteCard label="Tháng 4/2026: PNJ thưởng cổ phiếu 50%" icon={Split} tone="ink" at={cue("PNJ thưởng cổ phiếu tỷ lệ 50%", 3.0)}>
              <NoteLine at={cue("nay hiển thị khoảng 64.050 đồng", 9.0)}>Giá 31/12/2025 trên trang dữ liệu nay: ≈ 64.050 đ (đã điều chỉnh)</NoteLine>
            </NoteCard>
            <NoteCard label="Cách sai" icon={CircleX} tone="loss" at={w}>
              <FormulaLine size={24} terms={[{ text: "64.050 ÷ 38.900" }, { text: "≈", kind: "op" }, { text: "1,65", kind: "result" }]} at={[w + 6, cue("ta ra P/B khoảng 1,65", 17.0), cue("ta ra P/B khoảng 1,65", 17.0) + 4]} strikeAt={r} />
            </NoteCard>
            <NoteCard label="Cách đúng" icon={CircleCheck} at={r}>
              <FormulaLine size={24} terms={[{ text: "97.000 ÷ 38.900" }, { text: "≈", kind: "op" }, { text: "2,5", kind: "result" }]} at={[r + 6, r + 14, cue("P/B vẫn khoảng 2,5", 27.0)]} />
            </NoteCard>
          </Stack>
        }
        right={
          <NoteCard label="Cùng cơ sở" icon={Scale} tone="ink" at={r}>
            <NoteLine at={r}>Giá gốc với số cổ phiếu lúc đó</NoteLine>
            <NoteLine at={cue("hoặc dùng cả hai số đã điều chỉnh", 25.0)}>Hoặc cả hai số đã điều chỉnh</NoteLine>
          </NoteCard>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const g = cue("Năm 2025, doanh thu thuần Thế Giới Di Động tăng", 6.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Đọc và câu hỏi còn mở" />
      <TwoCol
        left={
          <Stack gap={16}>
            <HBars
              title="Doanh thu thuần 2025 so với 2024"
              at={g}
              max={20}
              labelWidth={130}
              barHeight={40}
              bars={[
                { label: "MWG", value: 16.1, text: "≈ +16%", at: g },
                { label: "PNJ", value: 7.5, text: "≈ −7,5%", at: cue("còn của PNJ giảm khoảng 7,5%", 10.0), tone: "loss" },
              ]}
            />
            <Src />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Câu hỏi, chưa phải kết luận" icon={FileSearch} tone="ink" at={cue("Đây là câu hỏi, chưa phải kết luận", 3.0)}>
              <NoteLine at={cue("Đây là câu hỏi, chưa phải kết luận", 3.0)}>Không nói đắt hay rẻ</NoteLine>
            </NoteCard>
            <NoteCard label="Tài sản MWG" icon={Banknote} at={cue("Tài sản của Thế Giới Di Động phần lớn", 13.0)}>
              <NoteLine at={cue("Tài sản của Thế Giới Di Động phần lớn", 13.0)}>Phần lớn là tiền gửi, hàng tồn kho</NoteLine>
              <NoteLine at={cue("chủ yếu phản ánh kỳ vọng về lợi nhuận", 18.0)}>P/B cao chủ yếu phản ánh kỳ vọng lợi nhuận</NoteLine>
            </NoteCard>
            <NoteCard label="Bài sau" icon={TrendingUp} at={cue("Đó là P/E, bài sau", 24.0)}>
              <NoteLine at={cue("Đó là P/E, bài sau", 24.0)} bullet="→">
                Nối giá với lợi nhuận: P/E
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
          { title: "BVPS, P/B cùng cơ sở", text: "Vốn chủ công ty mẹ ÷ cổ phiếu lưu hành; giá cùng ngày, cùng cơ sở", icon: BookOpen, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Sổ sách ≠ giá bán", text: "P/B hợp hơn với ngân hàng, bảo hiểm, chứng khoán", icon: Building2, at: cue("Thứ hai", 11.0), tag: "2" },
          { title: "Đọc cùng ROE", text: "Cùng tăng trưởng, rủi ro; P/B thấp không tự nói là rẻ", icon: Percent, at: cue("Thứ ba", 18.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["Ngày giá, giá đóng cửa", "Vốn chủ thuộc công ty mẹ", "Cổ phiếu đang lưu hành", "Kỳ báo cáo", "BVPS, P/B", "Hai câu hỏi: ROE, chất lượng tài sản"];
  const next = cue("Bài sau là P/E", 24.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một ngân hàng niêm yết"
            column="Ghi"
            rowHeight={48}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 20.0)}>
              <AppPath steps={[{ label: "Bài 5.2 · tab Thực hành", at: cue("tab Thực hành", 22.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 5.3 P/E" icon={Gem} at={next}>
              <NoteLine at={cue("của Thế Giới Di Động năm 2025 là 4.774 đồng", 27.0)}>EPS 2025: MWG 4.774 đ · PNJ 7.652 đ</NoteLine>
              <NoteLine at={cue("P/E của mỗi bên là bao nhiêu", 32.0)} bullet="?">
                P/E của mỗi bên?
              </NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai52 = bpLesson({
  badge: "Phân tích cơ bản · Bài 5.2",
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
    scene1: [["Ngày", "than_thien"], ["Thị trường trả", "bat_ngo"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["BVPS", "nghiem_tuc"]],
    scene4: [["P/B", "nghiem_tuc"]],
    scene5: [["P/B", "hoai_nghi"], ["Thương hiệu", "nghiem_tuc"]],
    scene6: [["P/B", "nghiem_tuc"]],
    scene7: [["P/B", "nghiem_tuc"], ["Ngược lại", "hoai_nghi"]],
    scene8: [["Một", "lo_lang"], ["Các trang", "nghiem_tuc"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Nhớ bài trước", "hoai_nghi"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Còn", "nghiem_tuc"], ["Cùng ROE", "bat_ngo"]],
    scene15: [["Bây", "lo_lang"], ["Cách đúng", "nghiem_tuc"]],
    scene16: [["Vậy", "hoai_nghi"], ["Năm", "nghiem_tuc"]],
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
