import React from "react";
import {
  Banknote,
  BadgeDollarSign,
  Boxes,
  Building2,
  CalendarRange,
  CircleCheck,
  CircleX,
  ClipboardList,
  Coins,
  FileSearch,
  HandCoins,
  Landmark,
  Layers,
  Lightbulb,
  Lock,
  PackageX,
  Receipt,
  Scale,
  Sigma,
  Sparkles,
  Store,
  TriangleAlert,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { BpTitle, CONTENT, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { FormulaLine, NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, BalanceColumns, ChipGrid, ColumnCards, HBars, LessonStrip, QuizBoard, StatCard, Timeline } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Disclaimer, Full, Stack, TwoCol } from "./Chuong2";

/**
 * Khóa Phân tích cơ bản, bài 3.1 Tài sản, nợ phải trả và vốn chủ sở hữu, bản giảng đầy đủ "Bàn phân tích".
 * Dàn ý `episodes/co-ban/3-1.md`, lời đọc `scripts/co-ban/3-1/`, giọng `public/co-ban/3-1/`. Composition `CoBan-3-1`.
 * Số MWG: bảng cân đối hợp nhất 31/12/2025 trong báo cáo thường niên 2025 (tr. in 78 đến 82).
 */

type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

export const LESSONS_C3 = [
  { code: "3.1", title: "Tài sản, nợ, vốn chủ" },
  { code: "3.2", title: "Tồn kho, phải thu" },
  { code: "3.3", title: "Nợ vay, đòn bẩy" },
  { code: "3.4", title: "Khả năng thanh toán" },
];

export const MWG_SRC = "Nguồn: bảng cân đối kế toán hợp nhất 31/12/2025 của MWG (đã kiểm toán), báo cáo thường niên 2025, tr. 78–82. Tỷ đồng.";

// ---------- Phần 1. Mở bài ----------

const S1: SceneRenderer = ({ cue }) => {
  const photo = cue("Chương 3 xem một tấm ảnh", 8.0);
  const inv = cue("Tồn kho 2.000 tỷ", 22.0);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Phim và ảnh chụp" />
      <Full gap={30}>
        <Timeline
          width={CONTENT.width}
          marks={[
            { label: "01/01/2025", note: "Đầu năm", at: cue("suốt năm 2025", 2.0) },
            { label: "31/12/2025", note: "Bảng cân đối chụp tại đây", at: photo, tone: "ink" },
          ]}
          gapLabel={{ text: "Kết quả kinh doanh (chương 2): cả năm 2025", at: cue("suốt năm 2025", 2.0) }}
        />
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1.3 }}>
            <NoteCard label="Bảng cân đối · ảnh chụp ngày 31/12/2025" icon={CalendarRange} tone="ink" at={photo}>
              <NoteLine at={cue("đang giữ những gì", 14.0)}>Công ty đang giữ những gì?</NoteLine>
              <NoteLine at={cue("đang nợ ai", 16.0)}>Đang nợ ai, bao nhiêu?</NoteLine>
              <NoteLine at={cue("thuộc về cổ đông", 18.0)}>Phần nào thuộc về cổ đông?</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1, display: "flex", gap: 20 }}>
            <StatCard compact width="50%" at={inv} value="2.000" label="Tồn kho" tone="ink" />
            <StatCard compact width="50%" at={cue("phải thu 1.000", 23.5)} value="1.000" label="Phải thu" tone="ink" />
          </div>
        </div>
      </Full>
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
          { title: "Phương trình kế toán", text: "Tài sản = nợ phải trả + vốn chủ", icon: Scale, at: cue("Một, đọc", 3.0), tag: "1" },
          { title: "Tài sản và nguồn tài trợ", text: "Tiền ở đâu, tiền từ đâu", icon: Layers, at: cue("Hai, phân biệt", 6.0), tag: "2" },
          { title: "Giới hạn của giá trị ghi sổ", text: "Những gì con số trên bảng không nói", icon: TriangleAlert, at: cue("Ba, nêu", 10.0), tag: "3" },
        ]}
      />
      <LessonStrip at={cue("Đây là bài đầu tiên", 14.0)} current={0} lessons={LESSONS_C3} />
    </Full>
  </>
);

// ---------- Phần 2. Khái niệm ----------

const S3: SceneRenderer = ({ cue }) => {
  const home = cue("Bạn mua một căn hộ", 9.0);
  const loan = cue("Bạn vay ngân hàng 2 tỷ", 12.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Phương trình cân đối" />
      <TwoCol
        left={
          <BalanceColumns
            title="Ví dụ đời thường · tỷ đồng"
            max={3}
            height={330}
            colWidth={330}
            signs={[{ text: "=", at: cue("3 bằng 2 cộng 1", 22.0) }]}
            cols={[
              { title: "Tài sản", at: home, segs: [{ label: "Căn hộ", value: 3, text: "3", at: home, tone: "ink" }] },
              {
                title: "Nguồn tiền",
                at: loan,
                segs: [
                  { label: "Nợ vay", value: 2, text: "2", at: loan, tone: "loss" },
                  { label: "Vốn của bạn", value: 1, text: "1", at: cue("còn 1 tỷ", 13.5) },
                ],
              },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Phương trình" icon={Sigma} tone="ink" at={cue("một phương trình", 2.0)}>
              <FormulaLine
                size={21}
                terms={[{ text: "Tổng tài sản", kind: "result" }, { text: "=", kind: "op" }, { text: "Nợ phải trả" }, { text: "+", kind: "op" }, { text: "Vốn chủ sở hữu" }]}
                at={[cue("tổng tài sản bằng", 3.0), cue("nợ phải trả cộng", 4.5), cue("nợ phải trả cộng", 4.5) + 6, cue("vốn chủ sở hữu", 5.5), cue("vốn chủ sở hữu", 5.5) + 6]}
              />
            </NoteCard>
            <NoteCard label="Doanh nghiệp cũng vậy" icon={Building2} at={cue("Doanh nghiệp cũng vậy", 25.0)}>
              <NoteLine at={cue("Doanh nghiệp cũng vậy", 25.0)}>Chỉ là có nhiều dòng hơn</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const where = cue("tiền đang nằm ở đâu", 6.0);
  const from = cue("số tiền đó từ đâu ra", 15.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tiền ở đâu, tiền từ đâu" />
      <TwoCol
        left={
          <BalanceColumns
            max={4}
            height={370}
            colWidth={360}
            signs={[{ text: "=", at: cue("hai vế luôn bằng nhau", 24.0) }]}
            cols={[
              {
                title: "Tiền ở đâu?",
                at: where,
                segs: [
                  { label: "Hàng hóa trên kệ", value: 1.4, at: cue("hàng hóa trên kệ", 8.0), tone: "ink" },
                  { label: "Tiền gửi ngân hàng", value: 1.2, at: cue("trong tiền gửi", 9.5), tone: "ink" },
                  { label: "Cửa hàng, thiết bị", value: 1.4, at: cue("cửa hàng và thiết bị", 11.0), tone: "ink" },
                ],
              },
              {
                title: "Tiền từ đâu?",
                at: from,
                segs: [
                  { label: "Đi vay", value: 1.2, at: cue("Từ đi vay", 17.0), tone: "loss" },
                  { label: "Nợ nhà cung cấp", value: 0.9, at: cue("nợ nhà cung cấp", 18.0), tone: "loss" },
                  { label: "Cổ đông góp vốn", value: 1.0, at: cue("cổ đông góp vốn", 19.5) },
                  { label: "Lợi nhuận giữ lại", value: 0.9, at: cue("lợi nhuận giữ lại", 21.0) },
                ],
              },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Một cách đọc dễ nhớ" icon={Lightbulb} tone="ink" at={cue("cùng một số tiền", 3.0)}>
              <NoteLine at={cue("cùng một số tiền", 3.0)}>Hai vế là cùng một số tiền, nhìn từ hai phía</NoteLine>
            </NoteCard>
            <NoteCard label="Vế tài sản" icon={Wallet} tone="ink" at={where}>
              <NoteLine at={where}>Tiền đang nằm ở đâu?</NoteLine>
            </NoteCard>
            <NoteCard label="Vế nợ phải trả và vốn chủ" icon={HandCoins} at={from}>
              <NoteLine at={from}>Số tiền đó từ đâu ra?</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const t1 = cue("Vay ngân hàng 100 tỷ", 4.0);
  const t2 = cue("Nhập 50 tỷ hàng", 10.0);
  const t3 = cue("Còn khi có lãi", 16.0);
  const row = (at: number, label: string, l: string, r: string) => (
    <FormulaLine size={28} terms={[{ text: label, kind: "label" }, { text: "→", kind: "op" }, { text: l }, { text: "và", kind: "op" }, { text: r, kind: "result" }]} at={[at, at + 10, at + 30, at + 40, at + 52]} okAt={at + 64} />
  );
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Mỗi giao dịch đổi hai bên" />
      <Full gap={22}>
        <NoteCard label="Ví dụ minh họa · Minh Phát · tỷ đồng" icon={Scale} tone="ink" at={t1}>
          {row(t1, "Vay ngân hàng 100", "Tiền +100", "Nợ vay +100")}
          <div style={{ height: 10 }} />
          {row(t2, "Nhập hàng 50, chưa trả", "Tồn kho +50", "Phải trả người bán +50")}
          <div style={{ height: 10 }} />
          {row(t3, "Lãi 272 năm 2025, chưa chia", "Tài sản +", "Lợi nhuận giữ lại +")}
        </NoteCard>
        <NoteCard label="Cầu nối" icon={Layers} at={cue("cầu nối giữa chương 2", 26.0)}>
          <NoteLine at={cue("cầu nối giữa chương 2", 26.0)}>Lợi nhuận chưa chia của chương 2 nằm trong vốn chủ của chương 3</NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const st = cue("Tài sản ngắn hạn gồm", 2.5);
  const lt = cue("Tài sản dài hạn gồm", 14.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Tài sản ngắn hạn, dài hạn" />
      <Full gap={26}>
        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <NoteCard label="Tài sản ngắn hạn" icon={Coins} at={st}>
              <NoteLine at={st}>Tiền, đầu tư ngắn hạn</NoteLine>
              <NoteLine at={cue("phải thu, hàng tồn kho", 5.0)}>Phải thu, hàng tồn kho</NoteLine>
              <NoteLine at={cue("dự kiến thu hồi", 7.0)}>Dự kiến thu hồi trong chu kỳ kinh doanh, thường 12 tháng</NoteLine>
            </NoteCard>
          </div>
          <div style={{ flex: 1 }}>
            <NoteCard label="Tài sản dài hạn" icon={Building2} tone="ink" at={lt}>
              <NoteLine at={lt}>Nhà xưởng, thiết bị</NoteLine>
              <NoteLine at={cue("tài sản quyền sử dụng", 16.0)}>Tài sản quyền sử dụng, tài sản vô hình</NoteLine>
              <NoteLine at={cue("đầu tư dài hạn", 18.0)}>Đầu tư dài hạn, khoản thu hồi dài hạn</NoteLine>
            </NoteCard>
          </div>
        </div>
        <NoteCard label="Nói gọn" icon={Lightbulb} tone="ink" at={cue("Nói gọn", 22.0)}>
          <NoteLine at={cue("Nói gọn", 22.0)}>Ngắn hạn: sớm quay về thành tiền</NoteLine>
          <NoteLine at={cue("dài hạn là thứ", 25.0)}>Dài hạn: doanh nghiệp dùng lâu năm</NoteLine>
        </NoteCard>
      </Full>
    </>
  );
};

const S7: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Nợ phải trả không chỉ là vay" />
    <Full gap={24}>
      <ChipGrid
        cols={3}
        height={104}
        chips={[
          { title: "Vay ngân hàng", text: "Phải trả lãi", icon: Landmark, at: cue("Có vay ngân hàng", 7.0), tone: "loss" },
          { title: "Trái phiếu", text: "Phải trả lãi", icon: Receipt, at: cue("và trái phiếu", 8.0), tone: "loss" },
          { title: "Phải trả nhà cung cấp", text: "Hàng đã nhận, chưa trả", icon: Truck, at: cue("phải trả nhà cung cấp", 11.0) },
          { title: "Thuế phải nộp", text: "Nghĩa vụ với Nhà nước", icon: BadgeDollarSign, at: cue("thuế phải nộp", 12.5) },
          { title: "Khách hàng trả trước", text: "Chưa giao hàng", icon: Wallet, at: cue("tiền khách hàng trả trước", 13.5) },
          { title: "Lương chưa trả", text: "Và nghĩa vụ khác", icon: Users, at: cue("lương chưa trả", 15.0) },
        ]}
      />
      <NoteCard label="Ngắn hạn, dài hạn" icon={CalendarRange} tone="ink" at={cue("Nợ cũng được chia", 17.0)}>
        <NoteLine at={cue("Khoản nào đến hạn", 21.0)}>Khoản nào đến hạn trong 12 tháng tới: xem thuyết minh</NoteLine>
        <NoteLine at={cue("Bài 3.3", 25.0)} bullet="→">
          Bài 3.3 tách riêng nợ vay có lãi
        </NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S8: SceneRenderer = ({ cue }) => {
  const mp = cue("Với Minh Phát", 20.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Vốn chủ sở hữu gồm gì" />
      <TwoCol
        left={
          <ChipGrid
            cols={2}
            height={120}
            chips={[
              { title: "Vốn góp", text: "Cổ đông góp vào", icon: Users, at: cue("vốn góp của cổ đông", 4.0) },
              { title: "Thặng dư vốn", text: "Phát hành cao hơn mệnh giá", icon: Coins, at: cue("thặng dư vốn", 5.5) },
              { title: "Lợi nhuận giữ lại", text: "Tích lũy qua các năm", icon: Layers, at: cue("lợi nhuận giữ lại", 7.0) },
              { title: "Khoản mục vốn khác", text: "Và cổ đông không kiểm soát (bài 2.3)", icon: Building2, at: cue("các khoản mục vốn khác", 9.0) },
            ]}
          />
        }
        right={
          <>
            <HBars
              title="Vốn chủ Minh Phát 2025 · tỷ đồng"
              at={mp}
              max={4200}
              labelWidth={190}
              barHeight={44}
              bars={[
                { label: "Công ty mẹ", value: 3900, text: "3.900", at: cue("3.900 tỷ", 23.0) },
                { label: "Không kiểm soát", value: 100, text: "100", at: cue("100 tỷ", 25.0), tone: "ink" },
              ]}
            />
            <StatCard compact width="100%" at={mp} value="4.000" label="Vốn chủ sở hữu" tone="ink" />
          </>
        }
      />
    </>
  );
};

const S9: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Khái niệm" title="Giá trị ghi sổ không phải giá bán" />
    <Full gap={26}>
      <ChipGrid
        cols={3}
        height={140}
        chips={[
          { title: "Có thể giảm giá", text: "Hàng tồn kho lỗi mốt", icon: PackageX, at: cue("có thể bị giảm giá", 9.0), tone: "loss" },
          { title: "Khó bán, bị hạn chế", text: "Tiền gửi đảm bảo khoản vay", icon: Lock, at: cue("có thể khó bán", 13.0), tone: "loss" },
          { title: "Không hiện đầy đủ", text: "Thương hiệu tự xây dựng", icon: Sparkles, at: cue("có những thứ tạo ra giá trị", 19.0), tone: "ink" },
        ]}
      />
      <NoteCard label="Đọc cùng" icon={FileSearch} tone="ink" at={cue("Vì vậy", 26.0)}>
        <NoteLine at={cue("chính sách kế toán", 27.5)}>Chính sách kế toán · thuyết minh · báo cáo kiểm toán · biến động nhiều kỳ</NoteLine>
      </NoteCard>
    </Full>
  </>
);

const S10: SceneRenderer = ({ cue }) => {
  const ex = cue("Ví dụ minh họa", 9.0);
  return (
    <>
      <BpTitle kicker="Khái niệm" title="Khi vốn chủ âm" />
      <TwoCol
        left={
          <HBars
            title="Ví dụ minh họa · nghìn tỷ đồng"
            at={ex}
            max={10}
            labelWidth={240}
            barHeight={56}
            bars={[
              { label: "Tổng tài sản", value: 8, text: "8", at: cue("tài sản 8", 10.0), tone: "ink" },
              { label: "Nợ phải trả", value: 9, text: "9", at: cue("nợ 9", 11.5), tone: "loss" },
              { label: "Vốn chủ", value: 1, text: "−1", at: cue("vốn chủ âm 1", 13.0), tone: "loss" },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Tín hiệu nghiêm trọng" icon={TriangleAlert} tone="loss" at={cue("tín hiệu rủi ro", 15.0)}>
              <NoteLine at={cue("cần điều tra thêm", 18.0)}>Cần điều tra thêm</NoteLine>
            </NoteCard>
            <NoteCard label="Chưa cho biết" icon={CircleX} tone="ink" at={cue("Nhưng tự nó", 20.0)}>
              <NoteLine at={cue("Nhưng tự nó", 20.0)}>Khi nào chuyện gì xảy ra, kết cục ra sao</NoteLine>
            </NoteCard>
            <NoteCard label="Xem thêm" icon={FileSearch} at={cue("Hãy xem thêm", 26.0)}>
              <NoteLine at={cue("khả năng tiếp tục hoạt động", 27.0)}>Khả năng tiếp tục hoạt động (kiểm toán)</NoteLine>
              <NoteLine at={cue("lịch trả nợ", 29.5)}>Lịch trả nợ, kế hoạch tài trợ</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 3. Làm mẫu ----------

const MP = { title: "Minh Phát (giả định)", subtitle: "Bảng cân đối 31/12/2025 · tỷ đồng", column: "Số" };
const mpRows = (cue: Cue, ans: { debt: string; eq: string; at: number }) => [
  { label: "Tổng tài sản", value: "10.000", total: true, valueAt: cue("tổng tài sản 10.000", 4.0) },
  { label: "Nợ phải trả", value: "6.000", valueAt: cue("nợ phải trả 6.000", 6.0) },
  { label: "Vốn chủ sở hữu", value: "4.000", valueAt: cue("vốn chủ sở hữu 4.000", 7.5) },
  { label: "Phần tài trợ bằng nợ phải trả", value: ans.debt, total: true, valueAt: ans.at },
  { label: "Phần tài trợ bằng vốn chủ", value: ans.eq, total: true, valueAt: ans.at + 4 },
];

const S11: SceneRenderer = ({ cue, speechFrames, frames }) => {
  const ask = cue("Thứ hai", 14.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Bảng cân đối Minh Phát" />
      <TwoCol
        left={<ReportCard {...MP} rowHeight={64} rows={mpRows(cue, { debt: "?", eq: "?", at: ask })} at={[4, 8, 12, 16, 20]} highlights={[{ row: 3, from: ask, to: frames }, { row: 4, from: ask, to: frames }]} />}
        right={
          <>
            <NoteCard label="Hai việc" icon={ClipboardList} at={cue("Có hai việc", 9.0)}>
              <NoteLine at={cue("Thứ nhất", 10.0)}>Phương trình có khớp không?</NoteLine>
              <NoteLine at={ask}>Bao nhiêu phần trăm tài sản từ nợ, bao nhiêu từ vốn chủ?</NoteLine>
            </NoteCard>
            <PauseAndTry at={cue("dừng lại", 20.0)} countFrom={speechFrames + 12} seconds={5} prompt="Kiểm tra phương trình, tính tỷ lệ tài trợ" />
          </>
        }
      />
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const ans = cue("10.000 bằng 6.000", 1.0);
  const pct = cue("6.000 chia 10.000", 5.0);
  const w = cue("Chỗ hay nhầm", 22.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Đáp án và chỗ hay nhầm" />
      <TwoCol
        left={
          <Stack gap={18}>
            <ReportCard {...MP} rowHeight={54} rows={mpRows(() => -60, { debt: "60%", eq: "40%", at: pct + 20 })} at={[-60]} />
            <NoteCard label="Chưa kết luận" icon={Scale} tone="ink" at={cue("Nhưng chỉ từ tỷ lệ này", 14.0)}>
              <NoteLine at={cue("Nhưng chỉ từ tỷ lệ này", 14.0)}>Chưa biết loại nợ và đặc thù bán lẻ: chưa nói nợ cao hay thấp</NoteLine>
            </NoteCard>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Cách tính" icon={CircleCheck} at={ans}>
              <FormulaLine size={24} terms={[{ text: "10.000" }, { text: "=", kind: "op" }, { text: "6.000 + 4.000", kind: "result" }]} at={[ans, ans + 8, ans + 16]} okAt={cue("phương trình khớp", 4.0)} />
              <div style={{ height: 8 }} />
              <FormulaLine size={24} terms={[{ text: "6.000 ÷ 10.000" }, { text: "=", kind: "op" }, { text: "60%", kind: "result" }]} at={[pct, pct + 8, cue("là 60", 6.5)]} />
            </NoteCard>
            <HBars
              title="Chỗ hay nhầm: 6.000 không phải vay 6.000"
              at={w}
              max={3200}
              labelWidth={200}
              barHeight={34}
              bars={[
                { label: "Nợ vay có lãi", value: 3000, text: "3.000", at: cue("nợ vay có lãi chỉ 3.000", 25.0), tone: "loss" },
                { label: "Nghĩa vụ thuê", value: 200, text: "200", at: cue("nghĩa vụ thuê 200", 27.0), tone: "loss" },
                { label: "Khác (suy ra)", value: 2800, text: "2.800", at: cue("suy ra là 2.800", 29.0), tone: "ink" },
              ]}
            />
          </>
        }
      />
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const a = cue("Vế tài sản", 2.0);
  const s = cue("Vế nguồn vốn", 14.0);
  const l32 = cue("ở bài 3.2", 25.0);
  const l33 = cue("ở bài 3.3", 28.0);
  const l34 = cue("ở bài 3.4", 33.0);
  return (
    <>
      <BpTitle kicker="Làm mẫu" title="Hai vế của Minh Phát và chương 3" />
      <TwoCol
        left={
          <BalanceColumns
            title="Minh Phát 31/12/2025 · tỷ đồng"
            max={10000}
            height={420}
            colWidth={340}
            signs={[{ text: "=", at: s + 30 }]}
            cols={[
              {
                title: "Tài sản 10.000",
                at: a,
                segs: [
                  { label: "Tồn kho", value: 2000, text: "2.000", at: cue("gồm tồn kho 2.000", 5.0), tone: "ink", litAt: l32, tag: "Bài 3.2" },
                  { label: "Phải thu", value: 1000, text: "1.000", at: cue("phải thu 1.000", 6.5), tone: "ink", litAt: l32, tag: "Bài 3.2" },
                  { label: "Tiền 650 · khác 350", value: 1000, at: cue("tiền và tiền gửi 650", 8.0), tone: "muted" },
                  { label: "Dài hạn (suy ra)", value: 6000, text: "6.000", at: cue("dài hạn suy ra", 11.0), tone: "teal" },
                ],
              },
              {
                title: "Nguồn vốn 10.000",
                at: s,
                segs: [
                  { label: "Nợ ngắn hạn", value: 3200, text: "3.200", at: cue("nợ ngắn hạn 3.200", 15.0), tone: "loss", litAt: l34, tag: "Bài 3.4" },
                  { label: "Nợ dài hạn (suy ra)", value: 2800, text: "2.800", at: cue("nợ dài hạn suy ra", 17.0), tone: "loss" },
                  { label: "Vốn chủ", value: 4000, text: "4.000", at: cue("vốn chủ 4.000", 19.0) },
                ],
              },
            ]}
          />
        }
        right={
          <>
            <NoteCard label="Bài 3.2" icon={Boxes} at={l32}>
              <NoteLine at={l32}>Tồn kho 2.000, phải thu 1.000</NoteLine>
            </NoteCard>
            <NoteCard label="Bài 3.3" icon={Landmark} tone="loss" at={l33}>
              <NoteLine at={l33}>Nợ vay có lãi 3.000 (trong nợ ngắn hạn và dài hạn)</NoteLine>
            </NoteCard>
            <NoteCard label="Bài 3.4" icon={Scale} tone="ink" at={l34}>
              <NoteLine at={l34}>Tài sản ngắn hạn 4.000 so với nợ ngắn hạn 3.200</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 4. Câu hỏi ----------

const QUESTION = "Tổng tài sản 8.000 tỷ đồng, nợ phải trả 5.000 tỷ đồng. Vốn chủ sở hữu là bao nhiêu?";
const OPTIONS = (cue: Cue) => [
  { key: "A", text: "3.000 tỷ đồng", at: cue("A, 3.000", 8.0), why: "8.000 − 5.000 = 3.000" },
  { key: "B", text: "5.000 tỷ đồng", at: cue("B, 5.000", 9.5), why: "Đây là số nợ phải trả" },
  { key: "C", text: "8.000 tỷ đồng", at: cue("C, 8.000", 11.0), why: "Đây là tổng tài sản" },
  { key: "D", text: "13.000 tỷ đồng", at: cue("D, 13.000", 12.5), why: "Cộng thay vì trừ" },
];

const S14: SceneRenderer = ({ cue, speechFrames }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
    <Full>
      <QuizBoard question={QUESTION} options={OPTIONS(cue)} answer="A" countFrom={speechFrames + 10} seconds={5} />
    </Full>
  </>
);

const S15: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
    <Full>
      <QuizBoard
        question={QUESTION}
        options={OPTIONS(() => -60)}
        answer="A"
        revealAt={cue("Đáp án là A", 0.2)}
        whyAt={{ A: cue("8.000 trừ 5.000", 3.0), B: cue("B là số nợ", 7.0), C: cue("C là tổng tài sản", 9.5), D: cue("Còn D", 11.0) }}
      />
    </Full>
  </>
);

// ---------- Phần 5. Số liệu thật ----------

const S16: SceneRenderer = ({ cue }) => {
  const ta = cue("Tổng tài sản 83.946", 13.0);
  const r = cue("Nợ phải trả chiếm khoảng", 20.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Bảng cân đối MWG cuối 2025" />
      <TwoCol
        left={
          <BalanceColumns
            title="MWG · hợp nhất · 31/12/2025 · tỷ đồng"
            max={83946}
            height={340}
            colWidth={330}
            signs={[{ text: "=", at: cue("khớp", 18.0) }]}
            footer={MWG_SRC}
            cols={[
              { title: "Tổng tài sản", at: ta, segs: [{ label: "Tài sản", value: 83946, text: "83.946", at: ta, tone: "ink" }] },
              {
                title: "Nguồn vốn",
                at: cue("bằng nợ phải trả 50.770", 15.0),
                segs: [
                  { label: "Nợ phải trả", value: 50770, text: "50.770", at: cue("bằng nợ phải trả 50.770", 15.0), tone: "loss" },
                  { label: "Vốn chủ", value: 33176, text: "33.176", at: cue("vốn chủ 33.176", 17.0) },
                ],
              },
            ]}
          />
        }
        right={
          <>
            <HBars
              title="Nợ phải trả / tổng tài sản"
              at={r}
              max={70}
              labelWidth={170}
              barHeight={44}
              bars={[
                { label: "MWG", value: 60.5, text: "60,5%", at: r, tone: "loss" },
                { label: "Minh Phát", value: 60, text: "60%", at: cue("gần giống Minh Phát", 24.0), tone: "ink" },
              ]}
            />
            <NoteCard label="Cùng tỷ lệ" icon={Lightbulb} tone="ink" at={cue("Nhưng cùng tỷ lệ", 26.0)}>
              <NoteLine at={cue("Nhưng cùng tỷ lệ", 26.0)}>Chưa cho biết nợ đó là những khoản gì</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S17: SceneRenderer = ({ cue }) => {
  const st = cue("Khoảng 92", 4.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Tiền của MWG nằm ở đâu" />
      <TwoCol
        left={
          <HBars
            title="Tài sản MWG 31/12/2025 · tỷ đồng"
            at={st}
            max={36000}
            labelWidth={330}
            barHeight={44}
            footer={MWG_SRC}
            bars={[
              { label: "Đầu tư nắm giữ đến ngày đáo hạn", value: 33874, text: "33.874", at: cue("đầu tư nắm giữ đến ngày đáo hạn", 7.0), tone: "ink" },
              { label: "Hàng tồn kho", value: 27267, text: "27.267", at: cue("hàng tồn kho, 27.267", 11.0), tone: "ink" },
              { label: "Phải thu ngắn hạn", value: 10183, text: "10.183", at: cue("Phải thu ngắn hạn 10.183", 15.0), tone: "ink" },
              { label: "Tiền và tương đương tiền", value: 5000, text: "5.000", at: cue("Tiền mặt và tương đương tiền", 26.0), tone: "ink" },
              { label: "Tài sản dài hạn", value: 6744, text: "6.744", at: cue("Tài sản dài hạn chỉ", 29.0), tone: "teal" },
            ]}
          />
        }
        right={
          <>
            <StatCard compact width="100%" at={st} value="92%" label="Tài sản ngắn hạn / tổng tài sản" tone="ink" />
            <NoteCard label="Trong phải thu 10.183" icon={Store} at={cue("phải thu khách hàng chỉ 253", 17.0)}>
              <NoteLine at={cue("phải thu khách hàng chỉ 253", 17.0)}>Phải thu khách hàng chỉ 253</NoteLine>
              <NoteLine at={cue("6.911 tỷ là cho vay", 23.0)}>Cho vay ngắn hạn 6.911</NoteLine>
            </NoteCard>
            <NoteCard label="Chi tiết từng dòng" icon={FileSearch} tone="ink" at={cue("Tên dòng cho biết", 31.0)}>
              <NoteLine at={cue("hãy đọc thuyết minh", 34.0)}>Đọc thuyết minh</NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S18: SceneRenderer = ({ cue }) => {
  const no = cue("Nợ phải trả 50.770 tỷ đều là", 2.5);
  const t1 = cue("Bẫy thứ nhất", 27.0);
  const t2 = cue("Bẫy thứ hai", 31.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Tiền của MWG từ đâu" />
      <TwoCol
        left={
          <HBars
            title="Nguồn vốn MWG 31/12/2025 · tỷ đồng"
            at={no}
            max={31000}
            labelWidth={280}
            barHeight={30}
            footer={MWG_SRC}
            bars={[
              { label: "Vay ngắn hạn", value: 29931, text: "29.931 · 59%", at: cue("vay ngắn hạn 29.931", 6.0), tone: "loss" },
              { label: "Phải trả người bán", value: 13114, text: "13.114 · 26%", at: cue("Phải trả người bán 13.114", 9.0), tone: "loss" },
              { label: "Chi phí phải trả", value: 4474, text: "4.474", at: cue("Chi phí phải trả 4.474", 12.0), tone: "loss" },
              { label: "Thuế, lương, khác", value: 3250, text: "3.250", at: cue("còn lại là thuế", 14.0), tone: "loss" },
              { label: "Vốn cổ phần", value: 14697, text: "14.697", at: cue("vốn cổ phần 14.697", 19.0) },
              { label: "LN chưa phân phối", value: 18068, text: "18.068", at: cue("lợi nhuận chưa phân phối 18.068", 22.0) },
            ]}
          />
        }
        right={
          <>
            <StatCard compact width="100%" at={no} value="100%" label="Nợ phải trả là nợ ngắn hạn" tone="loss" />
            <NoteCard label="Bẫy 1" icon={CircleX} tone="loss" at={t1}>
              <FormulaLine size={22} terms={[{ text: "Nợ phải trả 50.770" }, { text: "=", kind: "op" }, { text: "nợ vay", kind: "result" }]} at={[t1, t1 + 6, t1 + 12]} strikeAt={t1 + 30} />
            </NoteCard>
            <NoteCard label="Bẫy 2" icon={CircleX} tone="loss" at={t2}>
              <NoteLine at={t2}>Không có nợ dài hạn → vội kết luận dễ hay khó trả</NoteLine>
              <NoteLine at={cue("Câu đó cần bài 3.4", 36.0)} bullet="→">
                Cần bài 3.4
              </NoteLine>
            </NoteCard>
          </>
        }
      />
    </>
  );
};

const S19: SceneRenderer = ({ cue }) => {
  const f = cue("nguyên giá 19.478", 4.0);
  const trap = cue("Bẫy thứ ba", 24.0);
  return (
    <>
      <BpTitle kicker="Số liệu thật" title="Giá trị ghi sổ của MWG" />
      <TwoCol
        left={
          <Stack gap={20}>
            <NoteCard label="Tài sản cố định hữu hình · tỷ đồng" icon={Building2} tone="ink" at={f}>
              <FormulaLine
                size={23}
                terms={[{ text: "Nguyên giá 19.478", kind: "value" }, { text: "−", kind: "op" }, { text: "Khấu hao 16.938", kind: "value" }, { text: "=", kind: "op" }, { text: "Còn ghi 2.540", kind: "result" }]}
                at={[f, cue("khấu hao lũy kế", 7.0) - 6, cue("khấu hao lũy kế", 7.0), cue("chỉ còn ghi", 10.0) - 6, cue("chỉ còn ghi", 10.0)]}
              />
              <NoteLine at={cue("dù đó là hệ thống", 12.0)}>Dù đó là hệ thống cửa hàng đang hoạt động</NoteLine>
            </NoteCard>
            <div style={{ display: "flex", gap: 20 }}>
              <StatCard compact width="50%" at={cue("dự phòng giảm giá 610", 17.0)} value="610" label="Dự phòng giảm giá tồn kho" tone="loss" />
              <StatCard compact width="50%" at={cue("thương hiệu tự xây dựng", 20.0)} value="—" label="Thương hiệu: không có dòng" tone="ink" />
            </div>
          </Stack>
        }
        right={
          <>
            <NoteCard label="Bẫy 3" icon={TriangleAlert} tone="loss" at={trap}>
              <NoteLine at={trap}>Coi giá trị ghi sổ là giá bán được</NoteLine>
            </NoteCard>
            <NoteCard label="Theo cả hai chiều" icon={Scale} tone="ink" at={cue("Con số có thể thấp hơn", 27.0)}>
              <NoteLine at={cue("Con số có thể thấp hơn", 27.0)}>Có thể thấp hơn giá trị thật</NoteLine>
              <NoteLine at={cue("cũng có thể cao hơn", 29.5)}>Có thể cao hơn, khi tài sản giảm giá hay khó bán</NoteLine>
            </NoteCard>
            <div style={{ fontSize: 16, color: "#5D6878", fontStyle: "italic" }}>{MWG_SRC}</div>
          </>
        }
      />
    </>
  );
};

// ---------- Phần 6. Tóm tắt ----------

const S20: SceneRenderer = ({ cue }) => (
  <>
    <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
    <Full>
      <ColumnCards
        height={360}
        cards={[
          { title: "Tài sản = nợ + vốn chủ", text: "Một vế: tiền ở đâu. Vế kia: tiền từ đâu", icon: Scale, at: cue("Thứ nhất", 2.0), tag: "1" },
          { title: "Nợ phải trả ≠ vay", text: "Tách vay có lãi khỏi các nghĩa vụ khác", icon: Landmark, at: cue("Thứ hai", 9.0), tag: "2" },
          { title: "Giá trị ghi sổ tại một ngày", text: "Đọc cùng thuyết minh và nhiều kỳ", icon: Banknote, at: cue("Thứ ba", 14.0), tag: "3" },
        ]}
      />
    </Full>
  </>
);

const S21: SceneRenderer = ({ cue }) => {
  const rows = ["Ngày báo cáo", "Hợp nhất hay riêng", "Tổng tài sản", "Nợ phải trả", "Vốn chủ sở hữu", "Hai tài sản lớn nhất", "Hai nghĩa vụ nợ lớn nhất"];
  const next = cue("Bài sau", 22.0);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Thực hành và bài sau" />
      <TwoCol
        left={
          <ReportCard
            title="Bài thực hành"
            subtitle="Bảng cân đối năm gần nhất của một doanh nghiệp · tự kiểm tra phương trình"
            column="Ghi"
            rowHeight={46}
            at={rows.map((_, i) => cue("mở bảng cân đối", 2.0) + i * 6)}
            rows={rows.map((label) => ({ label, value: "…" }))}
          />
        }
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={cue("Trên app", 17.0)}>
              <AppPath steps={[{ label: "Bài 3.1 · tab Thực hành", at: cue("tab Thực hành", 19.0) }]} />
            </NoteCard>
            <NoteCard label="Bài sau · 3.2" icon={Boxes} at={next}>
              <NoteLine at={next}>Tồn kho Minh Phát 1.400 → 2.000 tỷ</NoteLine>
              <NoteLine at={cue("bao nhiêu ngày", 26.0)}>Hàng nằm trong kho bao nhiêu ngày?</NoteLine>
            </NoteCard>
            <Disclaimer at={next} />
          </>
        }
      />
    </>
  );
};

export const Bai31 = bpLesson({
  badge: "Phân tích cơ bản · Bài 3.1",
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
    scene19: 4,
    scene20: 5,
    scene21: 5,
  },
  host: {
    scene1: [["Chương", "than_thien"]],
    scene2: [["Sau", "than_thien"]],
    scene3: [["Bảng", "nghiem_tuc"], ["Thử một ví dụ", "than_thien"]],
    scene4: [["Có", "than_thien"], ["Vì là cùng", "nghiem_tuc"]],
    scene5: [["Mỗi", "than_thien"]],
    scene6: [["Tài", "nghiem_tuc"], ["Nói gọn", "than_thien"]],
    scene7: [["Nhiều", "hoai_nghi"], ["Thật ra", "nghiem_tuc"]],
    scene8: [["Vốn", "than_thien"]],
    scene9: [["Một", "nghiem_tuc"], ["Tài sản có thể bị giảm giá", "hoai_nghi"], ["Vì vậy", "than_thien"]],
    scene10: [["Phương", "nghiem_tuc"], ["Đây là tín hiệu", "lo_lang"], ["Hãy xem thêm", "than_thien"]],
    scene11: [["Giờ", "vui"]],
    scene12: [["Đáp", "vui"], ["Chỗ hay nhầm", "lo_lang"]],
    scene13: [["Giờ", "nghiem_tuc"], ["Mỗi mảnh", "than_thien"]],
    scene14: [["Giờ", "vui"], ["Bạn chọn", "hoai_nghi"]],
    scene15: [["Đáp", "vui"]],
    scene16: [["Giờ", "nghiem_tuc"], ["Nhưng cùng tỷ lệ", "hoai_nghi"]],
    scene17: [["Trước", "than_thien"]],
    scene18: [["Còn", "nghiem_tuc"], ["Có hai bẫy", "lo_lang"]],
    scene19: [["Cuối", "nghiem_tuc"], ["Bẫy thứ ba", "hoai_nghi"]],
    scene20: [["Tóm", "nghiem_tuc"]],
    scene21: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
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
    scene21: S21,
  },
});
