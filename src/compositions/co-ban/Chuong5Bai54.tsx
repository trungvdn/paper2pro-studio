import React from "react";
import {
  Banknote,
  Building2,
  CircleCheck,
  CircleX,
  ClipboardList,
  Factory,
  FileSearch,
  Gem,
  Home,
  Landmark,
  Lightbulb,
  PiggyBank,
  Receipt,
  Scale,
  Sigma,
  Store,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, Waterfall } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";
import { LESSONS_C5, PRICE_SRC_C5, SRC_C5, Src } from "./Chuong5Bai51";

/**
 * Khóa Phân tích cơ bản, bài 5.4 EV/EBITDA và giá trị doanh nghiệp, bản giảng đầy đủ "Bàn phân tích".
 * Lời đọc `scripts/co-ban/5-4/`, giọng `public/co-ban/5-4/`. Composition `CoBan-5-4`.
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

const SRC_BOTH = `${SRC_C5} ${PRICE_SRC_C5}`;

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const a = cue("toàn bộ cổ phiếu Thế Giới Di Động có giá trị khoảng 129.800 tỷ", 2.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Mua cả doanh nghiệp giá bao nhiêu" />
      <TwoCol
        left={
          <Stack gap={14}>
            <HBars
              title="MWG · 31/12/2025 · tỷ đồng"
              at={a}
              max={140000}
              labelWidth={250}
              barHeight={40}
              bars={[
                { label: "Vốn hóa", value: 129812, text: "≈ 129.800", at: a },
                { label: "Nợ vay", value: 29931, text: "≈ 30.000", at: cue("gần 30.000 tỷ nợ vay", 7.0), tone: "loss" },
                { label: "Tiền", value: 5000, text: "5.000", at: cue("họ nhận về 5.000 tỷ tiền", 10.0), tone: "ink" },
                { label: "Tiền gửi có kỳ hạn", value: 33874, text: "≈ 34.000", at: cue("gần 34.000 tỷ tiền gửi có kỳ hạn", 12.0), tone: "ink" },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Câu hỏi của bài" icon={FileSearch} tone="ink" at={cue("Vậy giá của cả doanh nghiệp là bao nhiêu", 16.0)}>
              <NoteLine at={cue("Vậy giá của cả doanh nghiệp là bao nhiêu", 16.0)} bullet="?">
                Giá của cả doanh nghiệp?
              </NoteLine>
            </NoteCard>
            <StatCard compact width="100%" at={cue("viết tắt là EV", 20.0)} value="EV" label="Giá trị doanh nghiệp" tone="teal" />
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
          { title: "EV nhất quán", text: "Ghi rõ từng thành phần", icon: Sigma, at: cue("Một, tính EV", 3.0), tag: "1" },
          { title: "EV / EBITDA", text: "Bội số cho cả doanh nghiệp", icon: Scale, at: cue("Hai, tính EV trên EBITDA", 8.0), tag: "2" },
          { title: "Không thay dòng tiền", text: "Vẫn cần CapEx, dòng tiền", icon: Wallet, at: cue("Ba, giải thích", 11.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài thứ tư của chương 5", 15.0)} current={3} lessons={LESSONS_C5} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Vì sao cần EV" />
    <Full gap={22}>
      <div style={{ display: "flex", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <NoteCard label="P/E chỉ nhìn cổ đông" icon={Receipt} tone="ink" at={cue("P/E chỉ nhìn phần của cổ đông", 0.5)}>
            <NoteLine at={cue("Nhưng hai doanh nghiệp cùng vốn hóa", 5.0)}>Cùng vốn hóa: một bên không nợ, một bên vay rất nhiều</NoteLine>
          </NoteCard>
        </div>
        <div style={{ flex: 1 }}>
          <NoteCard label="Mua nhà đang thế chấp" icon={Home} at={cue("Hình dung mua một căn nhà đang thế chấp", 11.0)}>
            <NoteLine at={cue("Bạn trả tiền cho chủ nhà", 14.0)}>Trả chủ nhà + nhận khoản vay còn lại</NoteLine>
            <NoteLine at={cue("Nếu trong nhà có sẵn két tiền", 18.0)}>Có két tiền: giá thực thấp hơn</NoteLine>
          </NoteCard>
        </div>
      </div>
      <NoteCard label="EV" icon={Building2} tone="ink" at={cue("EV nhìn theo cách đó", 22.0)}>
        <NoteLine at={cue("EV nhìn theo cách đó", 22.0)}>Giá của toàn bộ hoạt động kinh doanh, cho cả cổ đông và chủ nợ</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S4: SceneRenderer = ({ cue }) => {
  const f = cue("EV giản lược bằng vốn hóa", 0.5);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Công thức EV giản lược" />
      <Full gap={22}>
        <NoteCard label="EV giản lược" icon={Sigma} tone="ink" at={f}>
          <FormulaLine
            size={23}
            terms={[{ text: "EV", kind: "result" }, { text: "=", kind: "op" }, { text: "Vốn hóa" }, { text: "+", kind: "op" }, { text: "Nợ vay có lãi" }, { text: "+", kind: "op" }, { text: "Nghĩa vụ thuê" }, { text: "+", kind: "op" }, { text: "Cổ đông không kiểm soát" }, { text: "−", kind: "op" }, { text: "Tiền khấu trừ được" }]}
            at={[f, f + 4, f + 8, cue("cộng nợ vay có lãi", 2.0), cue("cộng nợ vay có lãi", 2.0) + 4, cue("cộng nghĩa vụ thuê", 4.0), cue("cộng nghĩa vụ thuê", 4.0) + 4, cue("cộng lợi ích cổ đông không kiểm soát", 6.0), cue("cộng lợi ích cổ đông không kiểm soát", 6.0) + 4, cue("trừ tiền và tương đương tiền", 9.0), cue("trừ tiền và tương đương tiền", 9.0) + 4]}
          />
        </NoteCard>
        <ChipGrid
          cols={3}
          height={140}
          chips={[
            { title: "Vốn hóa", text: "Giá × cổ phiếu đang lưu hành", icon: Banknote, at: cue("Vốn hóa bằng giá cổ phiếu nhân", 13.0) },
            { title: "Cổ đông không kiểm soát", text: "EBITDA hợp nhất có cả lãi công ty con", icon: Building2, at: cue("Cộng lợi ích cổ đông không kiểm soát, vì", 17.0) },
            { title: "Điều chỉnh thêm", text: "Cổ phiếu ưu đãi, đầu tư ngoài cốt lõi: nêu rõ", icon: ClipboardList, at: cue("Tùy doanh nghiệp, có thể điều chỉnh thêm", 24.0) },
          ]}
        />
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Tiền nào được trừ" />
    <Full gap={22}>
      <ColumnCards
        height={285}
        cards={[
          { title: "Thường không trừ", text: "Tiền bị hạn chế; tiền cần cho vận hành hằng ngày", icon: CircleX, at: cue("Tiền bị hạn chế sử dụng", 3.0) },
          { title: "Tiền gửi có kỳ hạn: tùy định nghĩa", text: "Tiền dư rút được thì trừ; một phần hoạt động thì giữ", icon: PiggyBank, at: cue("Còn tiền gửi có kỳ hạn thì tùy định nghĩa", 9.0) },
        ]}
      />
      <NoteCard label="Bắt buộc" icon={ClipboardList} tone="ink" at={cue("Không có cách duy nhất đúng", 19.0)}>
        <NoteLine at={cue("Điều bắt buộc là ghi rõ", 21.0)}>Ghi rõ, và giữ nhất quán với EBITDA</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S6: SceneRenderer = ({ cue }) => {
  const f = cue("EBITDA bằng EBIT cộng chi phí khấu hao", 0.5);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="EBITDA" />
      <Full gap={22}>
        <NoteCard label="EBITDA" icon={Sigma} tone="ink" at={f}>
          <FormulaLine size={27} terms={[{ text: "EBITDA", kind: "result" }, { text: "=", kind: "op" }, { text: "EBIT" }, { text: "+", kind: "op" }, { text: "Khấu hao, phân bổ" }]} at={[f + 4, f + 8, f + 12, f + 16, f + 20]} />
          <NoteLine at={cue("EBIT là lợi nhuận trước lãi vay và thuế", 4.0)}>EBIT: lợi nhuận trước lãi vay và thuế</NoteLine>
          <NoteLine at={cue("Cách xác định EBIT khác nhau giữa các nguồn", 13.0)}>Cách tính EBIT khác nhau giữa nguồn: đọc thuyết minh</NoteLine>
        </NoteCard>
        <NoteCard label="Quy tắc nhất quán" icon={Scale} tone="loss" at={cue("Quy tắc nhất quán", 18.0)}>
          <NoteLine at={cue("nếu đã trừ tiền gửi khỏi EV", 20.0)}>Trừ tiền gửi khỏi EV → bỏ lãi tiền gửi khỏi EBITDA</NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Tiền thuê và chuẩn mực" />
    <Full gap={22}>
      <ColumnCards
        height={315}
        cards={[
          { title: "Chuẩn mực quốc tế", text: "Thuê ghi thành nợ; tiền thuê không còn trừ vào EBITDA", icon: Landmark, at: cue("Theo chuẩn mực quốc tế", 3.0) },
          { title: "Chuẩn mực Việt Nam", text: "Tiền thuê cửa hàng là chi phí, nằm trong EBITDA; không có nợ thuê trên bảng cân đối", icon: Store, at: cue("Theo chuẩn mực kế toán Việt Nam", 11.0) },
        ]}
      />
      <NoteCard label="Vì vậy" icon={Lightbulb} tone="ink" at={cue("Vì vậy với báo cáo Việt Nam", 22.0)}>
        <NoteLine at={cue("Vì vậy với báo cáo Việt Nam", 22.0)}>Báo cáo Việt Nam: không cộng nghĩa vụ thuê vào EV</NoteLine>
        <NoteLine at={cue("Khi so với doanh nghiệp theo chuẩn mực quốc tế", 26.0)}>So với doanh nghiệp theo chuẩn mực quốc tế: đưa về cùng cách</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Giới hạn của EBITDA" />
    <Full gap={22}>
      <NoteCard label="EBITDA không phải tiền sẵn có" icon={TriangleAlert} tone="loss" at={cue("EBITDA không phải tiền sẵn có", 0.5)}>
        <NoteLine at={cue("Nó bỏ qua chi đầu tư thay thế tài sản", 3.0)}>Bỏ qua CapEx, vốn lưu động, thuế, nợ gốc</NoteLine>
        <NoteLine at={cue("Doanh nghiệp cần nhiều CapEx", 9.0)}>Nhiều CapEx: EBITDA đẹp, FCF yếu (bài 4.3)</NoteLine>
      </NoteCard>
      <ChipGrid
        cols={2}
        height={120}
        chips={[
          { title: "So cùng mô hình", text: "Cùng cường độ tài sản", icon: Factory, at: cue("EV trên EBITDA chỉ có ý nghĩa", 15.0) },
          { title: "Không hợp ngân hàng", text: "Nợ và lãi là hoạt động chính", icon: Landmark, at: cue("Nó thường không hợp với ngân hàng", 21.0) },
        ]}
      />
    </Full>
  </>
);

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { ev: string; m: string; at: number }) => [
  { label: "Vốn hóa (30.000 đ × 200 triệu)", value: "6.000", valueAt: cue("Vốn hóa 6.000", 3.0) },
  { label: "+ Nợ vay có lãi", value: "3.000", valueAt: cue("Nợ vay có lãi 3.000", 7.0) },
  { label: "+ Nghĩa vụ thuê", value: "200", valueAt: cue("Nghĩa vụ thuê 200", 9.0) },
  { label: "+ Cổ đông không kiểm soát", value: "100", valueAt: cue("Lợi ích cổ đông không kiểm soát 100", 11.0) },
  { label: "− Tiền có thể khấu trừ", value: "650", valueAt: cue("Tiền có thể khấu trừ 650", 13.0) },
  { label: "EBITDA 12 tháng (chuẩn hóa)", value: "800", valueAt: cue("EBITDA 12 tháng đã chuẩn hóa là 800", 15.0) },
  { label: "EV · EV/EBITDA", value: `${ans.ev} · ${ans.m}`, total: true, valueAt: ans.at },
];

const S9: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Hãy tính EV và EV trên EBITDA", 18.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="EV của Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={48} rows={mpRows(cue, { ev: "?", m: "?", at: ask })} at={[4, 8, 12]} highlights={[{ row: 6, from: ask, to: frames }]} />}
        right={<PauseAndTry at={cue("dừng lại", 20.0)} countFrom={speechFrames + 12} seconds={5} prompt="EV và EV/EBITDA?" />}
      />
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const a = cue("EV bằng 6.000 cộng 3.000", 1.0);
  const m = cue("EV trên EBITDA bằng 8.650 chia 800", 8.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và cách đọc" />
      <TwoCol
        left={
          <Waterfall
            at={a}
            width={1000}
            height={330}
            max={10000}
            title="Minh Phát · tỷ đồng"
            steps={[
              { label: "Vốn hóa", value: 6000, kind: "total", at: a, text: "6.000" },
              { label: "Nợ vay", value: 3000, kind: "plus", at: a + 10, text: "+3.000" },
              { label: "Thuê", value: 200, kind: "plus", at: a + 20, text: "+200" },
              { label: "Không k.soát", value: 100, kind: "plus", at: a + 30, text: "+100" },
              { label: "Tiền", value: 650, kind: "minus", at: a + 40, text: "−650" },
              { label: "EV", value: 8650, kind: "total", at: cue("bằng 8.650 tỷ đồng", 6.0), text: "8.650" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Bội số" icon={CircleCheck} at={m}>
              <FormulaLine size={23} terms={[{ text: "8.650 ÷ 800" }, { text: "≈", kind: "op" }, { text: "10,8 lần", kind: "result" }]} at={[m, m + 8, cue("khoảng 10,8 lần", 11.0)]} />
            </NoteCard>
            <NoteCard label="Cùng cách xử lý thuê" icon={Store} tone="ink" at={cue("Lưu ý, ở đây Minh Phát cộng nghĩa vụ thuê", 13.0)}>
              <NoteLine at={cue("Lưu ý, ở đây Minh Phát cộng nghĩa vụ thuê", 13.0)}>Cộng nợ thuê → EBITDA trước tiền thuê</NoteLine>
            </NoteCard>
            <NoteCard label="Chỗ hay nhầm" icon={CircleX} tone="loss" at={cue("Chỗ hay nhầm", 21.0)}>
              <NoteLine at={cue("quên trừ tiền, ra 9.300", 22.0)}>Quên trừ tiền: 9.300</NoteLine>
              <NoteLine at={cue("hoặc quên cộng nợ, ra 5.650", 24.0)}>Quên cộng nợ: 5.650</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Vốn hóa 5.000 tỷ; nợ vay 2.000 tỷ; nghĩa vụ thuê 300 tỷ; cổ đông không kiểm soát 100 tỷ; tiền khấu trừ được 500 tỷ. EV giản lược?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "6.500 tỷ", at: cue("A, 6.500 tỷ", 13.0), why: "Quên thuê và cổ đông không kiểm soát" },
  { key: "B", text: "6.900 tỷ", at: cue("B, 6.900 tỷ", 14.5), why: "5.000 + 2.000 + 300 + 100 − 500" },
  { key: "C", text: "7.400 tỷ", at: cue("C, 7.400 tỷ", 16.0), why: "Quên trừ tiền" },
  { key: "D", text: "7.900 tỷ", at: cue("D, 7.900 tỷ", 17.5), why: "Cộng tiền thay vì trừ" },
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
        whyAt={{ B: cue("5.000 cộng 2.000", 1.5), A: cue("A quên cộng", 7.0), C: cue("C quên trừ tiền", 10.0), D: cue("Còn D cộng tiền vào", 12.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Vốn hóa bằng 88.400 đồng nhân", 5.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: từ vốn hóa đến EV" />
      <TwoCol
        left={
          <Stack gap={10}>
            <Waterfall
              at={a}
              width={1000}
              height={320}
              max={170000}
              title="MWG · 31/12/2025 · tỷ đồng"
              steps={[
                { label: "Vốn hóa", value: 129812, kind: "total", at: a, text: "129.812" },
                { label: "Vay ngắn hạn", value: 29931, kind: "plus", at: cue("Cộng vay ngắn hạn 29.931", 11.0), text: "+29.931" },
                { label: "Không k.soát", value: 576, kind: "plus", at: cue("Cộng lợi ích cổ đông không kiểm soát 576", 16.0), text: "+576" },
                { label: "Tiền", value: 5000, kind: "minus", at: cue("Trừ tiền và tương đương tiền 5.000", 19.0), text: "−5.000" },
                { label: "EV", value: 155319, kind: "total", at: cue("Ra EV khoảng 155.319", 22.0), text: "≈ 155.319" },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Vốn hóa" icon={Banknote} tone="ink" at={a}>
              <NoteLine at={a}>88.400 đ × ≈ 1.468 triệu cổ phiếu</NoteLine>
            </NoteCard>
            <NoteCard label="Lưu ý" icon={Lightbulb} at={cue("Thế Giới Di Động không có vay dài hạn", 13.0)}>
              <NoteLine at={cue("Thế Giới Di Động không có vay dài hạn", 13.0)}>Không có vay dài hạn</NoteLine>
              <NoteLine at={cue("Đây là EV khi chưa trừ tiền gửi có kỳ hạn", 25.0)}>Chưa trừ tiền gửi có kỳ hạn</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const a = cue("Còn 33.874 tỷ đầu tư nắm giữ đến ngày đáo hạn", 0.5);
  const e = cue("EBITDA cũng có hai cách", 9.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="MWG: hai định nghĩa" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="MWG 2025 · hai định nghĩa"
              subtitle="Tỷ đồng"
              column="Cách 1 · cách 2"
              rowHeight={60}
              at={[a]}
              rows={[
                { label: "Tiền gửi có kỳ hạn (≈ 33.874)", value: "giữ · trừ", valueAt: a },
                { label: "EV", value: "≈ 155.319 · ≈ 121.445", total: true, valueAt: cue("EV còn khoảng 121.445", 6.0) },
                { label: "EBITDA", value: "≈ 11.995 · ≈ 8.966", total: true, valueAt: cue("ra khoảng 8.966", 27.0) },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cách 1 · từ lợi nhuận trước thuế" icon={Receipt} tone="ink" at={e}>
              <NoteLine at={cue("đi từ lợi nhuận trước thuế 8.633", 11.0)}>8.633 + lãi vay 1.471 + khấu hao 1.891</NoteLine>
              <NoteLine at={cue("con số này gồm cả lãi tiền gửi", 19.0)}>Gồm cả lãi tiền gửi</NoteLine>
            </NoteCard>
            <NoteCard label="Cách 2 · chỉ hoạt động kinh doanh" icon={Store} at={cue("Cách hai, chỉ lấy hoạt động kinh doanh", 21.0)}>
              <NoteLine at={cue("lợi nhuận gộp, trừ chi phí bán hàng và quản lý", 23.0)}>Lãi gộp 31.002 − bán hàng 19.331 − quản lý 4.596 + khấu hao 1.891</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const a = cue("Ghép cho nhất quán", 0.5);
  const trap = cue("Bẫy là ghép chéo", 16.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Ghép nhất quán và bẫy" />
      <TwoCol
        left={
          <Stack gap={10}>
            <HBars
              title="MWG · EV / EBITDA"
              at={a}
              max={16}
              labelWidth={400}
              barHeight={42}
              bars={[
                { label: "Cách 1 · 155.319 ÷ 11.995", value: 12.9, text: "≈ 12,9 lần", at: cue("khoảng 12,9 lần", 6.0) },
                { label: "Cách 2 · 121.445 ÷ 8.966", value: 13.5, text: "≈ 13,5 lần", at: cue("khoảng 13,5 lần", 11.0) },
                { label: "Ghép chéo · 121.445 ÷ 11.995 ", value: 10.1, text: "≈ 10,1 lần", at: cue("Kết quả khoảng 10,1 lần", 20.0), tone: "loss" },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <>
            <NoteCard label="Hai cách nhất quán" icon={CircleCheck} at={cue("Hai cách cho kết quả gần nhau", 13.0)}>
              <NoteLine at={cue("Hai cách cho kết quả gần nhau", 13.0)}>Cho kết quả gần nhau</NoteLine>
            </NoteCard>
            <NoteCard label="Bẫy" icon={CircleX} tone="loss" at={trap}>
              <NoteLine at={trap}>Trừ tiền gửi khỏi EV, giữ lãi tiền gửi trong EBITDA</NoteLine>
              <NoteLine at={cue("chỉ vì tính tiền gửi hai lần", 24.0)} bullet="→">
                Tính tiền gửi hai lần
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S16: SceneRenderer = ({ cue }) => {
  const a = cue("Vốn hóa khoảng 33.091 tỷ", 4.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="PNJ và cách đọc" />
      <TwoCol
        left={
          <Stack gap={10}>
            <ReportCard
              title="PNJ · 31/12/2025 · cách 2"
              subtitle="Tỷ đồng"
              column="Số"
              rowHeight={48}
              at={[a]}
              rows={[
                { label: "Vốn hóa (97.000 đ × ≈ 341 triệu)", value: "≈ 33.091", valueAt: a },
                { label: "+ Vay ngắn hạn", value: "4.223", valueAt: cue("Cộng vay ngắn hạn 4.223", 7.0) },
                { label: "− Tiền · tiền gửi có kỳ hạn", value: "522 · ≈ 1.910", valueAt: cue("trừ tiền 522", 9.0) },
                { label: "EV", value: "≈ 34.882", total: true, valueAt: cue("ra EV khoảng 34.882", 13.0) },
                { label: "EBITDA từ kinh doanh", value: "≈ 3.622", valueAt: cue("EBITDA từ kinh doanh khoảng 3.622", 16.0) },
              ]}
            />
            <Src text={SRC_BOTH} />
          </Stack>
        }
        right={
          <>
            <HBars
              title="EV / EBITDA · cách 2"
              at={cue("EV trên EBITDA khoảng 9,6 lần", 19.0)}
              max={15}
              labelWidth={110}
              barHeight={40}
              bars={[
                { label: "MWG", value: 13.5, text: "≈ 13,5", at: cue("so với 13,5 lần", 22.0) },
                { label: "PNJ", value: 9.6, text: "≈ 9,6", at: cue("EV trên EBITDA khoảng 9,6 lần", 19.0), tone: "ink" },
              ]}
            />
            <NoteCard label="Bội số chỉ cho biết" icon={Gem} tone="ink" at={cue("Nhưng bội số chỉ cho biết", 27.0)}>
              <NoteLine at={cue("Vì sao trả như vậy là câu hỏi của bài sau", 31.0)} bullet="?">
                Vì sao trả như vậy? Bài 5.5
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
          { title: "EV ghi rõ thành phần", text: "Vốn hóa + nợ vay + thuê + không kiểm soát − tiền khấu trừ được", icon: Sigma, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "EV, EBITDA nhất quán", text: "Trừ tiền gửi thì bỏ lãi tiền gửi; báo cáo Việt Nam: tiền thuê trong chi phí", icon: Scale, at: cue("Thứ hai", 11.0), tag: "2" },
          { title: "EBITDA không phải tiền", text: "Bỏ qua CapEx, vốn lưu động; so cùng mô hình", icon: TriangleAlert, at: cue("Thứ ba", 21.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S18: SceneRenderer = ({ cue }) => {
  const rows = ["Ngày giá, vốn hóa", "Nợ vay có lãi", "Nghĩa vụ thuê (nếu có)", "Tiền có thể khấu trừ", "EV, EBITDA 12 tháng", "Khoản cần giả định"];
  const next = cue("Bài sau là bài cuối chương 5", 24.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Một doanh nghiệp phi tài chính"
            column="Ghi"
            rowHeight={48}
            at={rows.map((_, i) => cue("Bài thực hành", 1.0) + i * 7)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 19.0)}>
              <AppPath steps={[{ label: "Bài 5.4 · tab Thực hành", at: cue("tab Thực hành", 21.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 5.5" icon={Scale} at={next}>
              <NoteLine at={cue("đặt Thế Giới Di Động và PNJ cạnh nhau", 27.0)}>MWG và PNJ trong một bảng so sánh</NoteLine>
              <NoteLine at={cue("chênh lệch bội số có thể đến từ đâu", 31.0)} bullet="?">
                Chênh lệch bội số đến từ đâu?
              </NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai54 = bpLesson({
  badge: "Phân tích cơ bản · Bài 5.4",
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
    scene1: [["Ngày", "than_thien"], ["Vậy giá", "hoai_nghi"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["P/E", "nghiem_tuc"], ["Hình dung", "vui"]],
    scene4: [["EV", "nghiem_tuc"]],
    scene5: [["Không", "hoai_nghi"], ["Điều bắt buộc", "nghiem_tuc"]],
    scene6: [["EBITDA", "nghiem_tuc"]],
    scene7: [["Một", "lo_lang"], ["Vì vậy", "nghiem_tuc"]],
    scene8: [["EBITDA", "hoai_nghi"]],
    scene9: [["Giờ", "vui"]],
    scene10: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene11: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene12: [["Đáp", "vui"]],
    scene13: [["Giờ", "nghiem_tuc"]],
    scene14: [["Còn", "nghiem_tuc"]],
    scene15: [["Ghép", "nghiem_tuc"], ["Bẫy là", "lo_lang"]],
    scene16: [["Làm", "nghiem_tuc"], ["Nhưng bội số", "hoai_nghi"]],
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
