import React from "react";
import { BarChart3, Brain, Car, ClipboardList, Compass, FileText, GitBranch, Lightbulb, ListChecks, Map as MapIcon, Megaphone, Percent, PlayCircle, RefreshCw, Repeat, Scale, Search, ShieldAlert, Target, TrendingDown, TrendingUp, UserRound, Users } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { BP, BpTitle, bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { PauseAndTry } from "../../components/ban-phan-tich/visuals";
import { ColumnCards, StepList } from "../../components/ban-phan-tich/visuals2";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, TwoCol } from "../co-ban/Chuong2";
import { Note, Quote, StatementList, card, goalsScene, on, practiceScene, strict, summaryScene, Row, Chips } from "./dayDuKit";

/**
 * Khóa Phương pháp Wyckoff, bài 1.7 Phạm vi và lộ trình khóa học, bản giảng đầy đủ.
 * Dàn ý `episodes/wyckoff/1-7.md`, lời đọc `scripts/wyckoff/day-du-1-7/`. Bài này không có biểu đồ.
 */

const PARTS = ["Mở bài", "Phạm vi", "Phân loại", "Lộ trình", "Ôn tập", "Tóm tắt"] as const;
const AMBER = "#B7791F";

const S1: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const doubt = w("và cũng rất đáng ngờ");
  const ads: [string, number][] = [["Cam kết lãi 20% mỗi tháng", w("Cam kết lãi 20 phần trăm")], ["Tín hiệu mua bán chính xác", w("Tín hiệu mua bán chính xác")], ["Chỉ cần làm theo, không cần hiểu", w("Chỉ cần làm theo")]];
  return (
    <>
      <BpTitle kicker={PARTS[0]} title="Lời hứa nào cũng hấp dẫn" />
      <TwoCol
        left={
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {ads.map(([t, f]) => (
              <div key={t} style={{ ...card, position: "relative", padding: "32px 36px", display: "flex", alignItems: "center", gap: 24, opacity: on(frame, f), background: "#FFF6DC", border: `2.5px solid ${AMBER}` }}>
                <Megaphone size={48} color={AMBER} strokeWidth={2.4} />
                <div style={{ fontFamily: BP.serif, fontSize: 42, fontWeight: 700 }}>{t}</div>
                <div style={{ position: "absolute", right: 28, padding: "6px 16px", border: `4px solid ${BP.loss}`, borderRadius: 10, color: BP.loss, fontSize: 24, fontWeight: 900, transform: "rotate(-7deg)", background: BP.card, opacity: on(frame, doubt) }}>ĐÁNG NGỜ</div>
              </div>
            ))}
          </div>
        }
        right={
          <>
            <Quote at={w("Nếu có một công thức")} tone={BP.loss} size={30} text="Có công thức như vậy, đâu cần bán khóa học" />
            <Note label="Bài này nói thẳng" icon={FileText} at={w("Bài cuối chương 1")} lines={[{ t: "Khóa học không làm những gì", at: w("khóa học này không làm"), b: "1" }, { t: "Tám chương tới học những gì", at: w("và trong tám chương tới"), b: "2" }]} />
          </>
        }
      />
    </>
  );
};

const S2 = goalsScene(6, [
  ["Biết giới hạn", "Để không kỳ vọng sai về khóa học", ShieldAlert, "Một, biết rõ giới hạn"],
  ["Thấy lộ trình", "Chín chương, và vì sao xếp theo thứ tự đó", MapIcon, "Hai, nhìn được toàn bộ"],
  ["Tự ôn lại", "Các ý chính của chương 1", RefreshCw, "Ba, tự ôn lại"],
], "Bài này nhẹ hơn");

const S3: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const list: [string, string][] = [
    ["Hệ thống tạo tín hiệu mua bán tự động", "Một, không phải"],
    ["Dịch vụ khuyến nghị cổ phiếu", "Hai, không phải"],
    ["Phương pháp đảm bảo lợi nhuận", "Ba, không phải"],
    ["Mô hình dự đoán chính xác giá tương lai", "Bốn, không phải"],
    ["Bộ sưu tập mô hình để học thuộc máy móc", "Năm, không phải"],
  ];
  return (
    <>
      <BpTitle kicker={PARTS[1]} title="Khóa học này không phải là gì" />
      <TwoCol
        left={
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <StatementList height={86} items={list.map(([t, p]) => ({ t, at: w(p), ok: false, verdictAt: w(p) + 6 }))} />
          </div>
        }
        right={
          <>
            <Quote at={w("Nếu bạn tìm một trong")} tone={BP.loss} size={30} text="Tìm một trong năm thứ này, khóa học sẽ làm bạn thất vọng" />
            <Note label="Nói trước" icon={Megaphone} tone="ink" at={w("Nói trước như vậy")} lines={[{ t: "Tốt hơn là để bạn phát hiện ra sau", at: w("tốt hơn là để bạn"), b: "→" }]} />
          </>
        }
      />
    </>
  );
};

const S4: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[1]} title="Thuộc biển báo chưa phải biết lái xe" />
      <Full gap={24}>
        <Row>
          <Note style={{ flex: 1 }} label="Học lái xe" icon={Car} tone="ink" at={w("Hãy nghĩ tới việc học")} lines={[{ t: "Thuộc hết các biển báo", at: w("Bạn có thể thuộc hết") }, { t: "Ra đường: mưa, xe tạt ngang, đoạn đang sửa", at: w("nhưng ra đường") }, { t: "Phải quan sát và phán đoán", at: w("nhưng người lái phải"), b: "→" }]} />
          <Note style={{ flex: 1 }} label="Đọc biểu đồ" icon={BarChart3} at={w("Biểu đồ cũng vậy")} lines={[{ t: "Biết Spring trông thế nào: thuộc biển báo", at: w("Biết Spring trông") }, { t: "Biết lúc nào nên tin, lúc nào nên chờ: lái xe", at: w("Còn biết lúc nào"), b: "→" }]} />
        </Row>
        <Quote at={w("Khóa học dạy cả hai")} tone={BP.teal} text="Khóa học dạy cả hai, nhưng phần lớn thời gian dành cho việc thứ hai" />
      </Full>
    </>
  );
};

const S5: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[1]} title="Khóa học xây dựng điều gì" />
      <Full gap={26}>
        <Chips
          cols={2}
          height={166}
          chips={[
            { title: "Hệ thống tư duy", text: "Để phân tích thị trường", icon: Brain, at: w("Một, hệ thống tư duy") },
            { title: "Khung ra quyết định", text: "Tám bước ở bài 1.6", icon: Repeat, at: w("Hai, khung ra quyết định") },
            { title: "Phương pháp suy luận", text: "Dựa trên hành vi cung cầu", icon: Scale, at: w("Ba, phương pháp suy luận") },
            { title: "Nền tảng đọc và kiểm chứng", text: "Hệ thống phân tích cổ phiếu theo phương pháp Wyckoff", icon: Search, at: w("Bốn, nền tảng") },
          ]}
        />
        <Quote at={w("Bốn thứ này đều là kỹ năng")} tone={BP.teal} text="Đều là kỹ năng: ở lại với bạn, kể cả khi đổi công cụ" />
      </Full>
    </>
  );
};

const S6: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[1]} title="Mục tiêu: một quy trình tốt" />
      <Full gap={24}>
        <Chips
          cols={3}
          height={164}
          chips={[
            { title: "Nhất quán", text: "Phân tích dữ liệu cùng một cách", icon: ListChecks, at: w("Phân tích dữ liệu một cách") },
            { title: "Có căn cứ", text: "Xây dựng giả thuyết từ bằng chứng", icon: Lightbulb, at: w("Xây dựng giả thuyết có") },
            { title: "Thấy trái chiều", text: "Nhận ra bằng chứng ngược lại", icon: GitBranch, at: w("Nhận ra bằng chứng trái") },
            { title: "Cập nhật", text: "Khi thị trường thay đổi", icon: RefreshCw, at: w("Cập nhật nhận định") },
            { title: "Kiểm soát rủi ro", text: "Giữ lần sai ở mức chịu được", icon: ShieldAlert, at: w("Kiểm soát rủi ro") },
            { title: "Chấm quyết định", text: "Đánh giá chất lượng qua thời gian", icon: ClipboardList, at: w("Và đánh giá được chất lượng") },
          ]}
        />
        <Quote at={w("không có dòng nào ghi")} tone={BP.loss} text="Để ý: không có dòng nào ghi là “luôn thắng”" />
      </Full>
    </>
  );
};

const FOUR = ["Mã này sẽ tăng 15% trong tháng tới", "Giá giữ được đáy vùng, khối lượng giảm dần", "Nếu giá đóng cửa dưới 24 thì giả thuyết của tôi sai", "Cứ thấy Spring là mua"];

const S7: SceneRenderer = ({ cue, speechFrames }) => {
  const w = strict(cue);
  const at = [w("Câu một"), w("Câu hai"), w("Câu ba"), w("Câu bốn")];
  return (
    <>
      <BpTitle kicker={PARTS[2]} title="Câu nào đúng tinh thần khóa học?" />
      <TwoCol
        left={
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <StatementList height={108} items={FOUR.map((t, i) => ({ t, at: at[i] }))} />
          </div>
        }
        right={
          <>
            <Note label="Tự phân loại" icon={Brain} tone="ink" at={w("Câu nào đúng tinh thần")} lines={[{ t: "Đúng tinh thần khóa học", at: w("Câu nào đúng tinh thần"), b: "✓" }, { t: "Không đúng tinh thần", at: w("câu nào không"), b: "✕" }]} />
            <PauseAndTry at={w("Bạn hãy dừng lại")} countFrom={speechFrames + 12} seconds={5} label="Dừng lại tự phân loại" prompt="Bốn câu, câu nào đúng?" />
          </>
        }
      />
    </>
  );
};

const S8: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const v = w("câu hai và câu ba đúng");
  const why: [string, number][] = [["Dự đoán chính xác, không bằng chứng", w("Câu một là lời dự đoán")], ["Quan sát được, ai cũng kiểm tra được", v], ["Điều kiện vô hiệu, viết trước khi hành động", v], ["Máy móc: bỏ qua bối cảnh, độ tin cậy, số vốn", w("Câu bốn là áp dụng")]];
  return (
    <>
      <BpTitle kicker={PARTS[2]} title="Đáp án phân loại" />
      <TwoCol
        left={
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <StatementList height={108} items={FOUR.map((t, i) => ({ t, at: -60, ok: i === 1 || i === 2, verdictAt: why[i][1], why: why[i][0] }))} />
          </div>
        }
        right={
          <>
            <Note label="Đúng tinh thần" icon={ListChecks} at={v} lines={[{ t: "Câu 2: một quan sát", at: w("Câu hai là một quan sát"), b: "✓" }, { t: "Câu 3: một điều kiện vô hiệu", at: w("Câu ba là một điều kiện"), b: "✓" }]} />
            <Quote at={w("Nếu bạn phân loại đúng")} tone={BP.teal} size={29} text="Đúng cả bốn câu: đã nắm phần quan trọng nhất của chương 1" />
          </>
        }
      />
    </>
  );
};

const CH = ["Cách tư duy", "Dòng vốn lớn", "Ba quy luật", "Chu kỳ thị trường", "Tích lũy", "Phân phối", "Giá và khối lượng", "Tâm lý thị trường", "Khung ra quyết định"];

const S9: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const here = w("Bạn đang đứng ở cuối");
  const stages: [string, string, string, number, number, number][] = [
    ["Chặng 1", "Nền tảng", BP.teal, 0, 4, w("Chặng nền tảng")],
    ["Chặng 2", "Đọc cấu trúc", AMBER, 4, 6, w("Chặng đọc cấu trúc")],
    ["Chặng 3", "Ghép lại", BP.ink, 6, 9, w("Chặng ghép lại")],
  ];
  return (
    <>
      <BpTitle kicker={PARTS[3]} title="Bản đồ chín chương" />
      <Full>
        <div style={{ display: "flex", gap: 24 }}>
          {stages.map(([k, name, color, a, b, f]) => (
            <div key={k} style={{ ...card, flex: 1, height: 500, boxSizing: "border-box", borderTop: `9px solid ${color}`, padding: "20px 26px", opacity: on(frame, f), transform: `translateY(${(1 - on(frame, f)) * 16}px)` }}>
              <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: 3, color, textTransform: "uppercase" }}>{k}</div>
              <div style={{ fontFamily: BP.serif, fontSize: 38, fontWeight: 700, marginBottom: 14 }}>{name}</div>
              {CH.slice(a, b).map((t, i) => {
                const now = a + i === 0 ? on(frame, here) : 0;
                return (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, height: 76, borderRadius: 12, padding: "0 12px", background: now > 0.5 ? BP.marker : "transparent", opacity: on(frame, f + 10 + i * 9) }}>
                    <div style={{ width: 50, height: 50, flex: "none", borderRadius: 25, background: color, color: "#fff", display: "grid", placeItems: "center", fontSize: 26, fontWeight: 900 }}>{a + i + 1}</div>
                    <div style={{ fontSize: 30, fontWeight: 700 }}>{t}</div>
                    {now > 0.5 ? <div style={{ marginLeft: "auto", fontSize: 20, fontWeight: 900, color: BP.teal }}>BẠN Ở ĐÂY</div> : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Full>
    </>
  );
};

const S10: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[3]} title="Chương 2 đến 4: nền tảng" />
      <Full gap={24}>
        <ColumnCards
          height={378}
          cards={[
            { tag: "2", title: "Composite Man", text: "Hình dung hành vi của dòng vốn lớn, và dùng nó để phân tích", icon: UserRound, at: w("Chương 2 nói về") },
            { tag: "3", title: "Ba quy luật", text: "Cung và Cầu, Nguyên nhân và Kết quả, Nỗ lực và Kết quả", icon: Scale, at: w("Chương 3 là ba quy luật") },
            { tag: "4", title: "Chu kỳ thị trường", text: "Tích lũy, tăng giá, phân phối và giảm giá", icon: Repeat, at: w("Chương 4 là chu kỳ") },
          ]}
        />
        <Quote at={w("Học xong chặng này")} tone={BP.teal} text="Học xong: biết mình đang đứng ở mùa nào của thị trường" />
      </Full>
    </>
  );
};

const S11: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[3]} title="Chương 5 và 6: đọc cấu trúc" />
      <Full gap={24}>
        <Row>
          <Note style={{ flex: 1 }} label="Chương 5 · Tích lũy" icon={TrendingUp} at={w("Chương 5 đi sâu")} lines={[{ t: "Từ pha A tới pha E", at: w("từ pha A tới pha E") }, { t: "Cao trào bán", at: w("cao trào bán") }, { t: "Nhịp hồi tự động", at: w("nhịp hồi tự động") }, { t: "Spring", at: w("Spring và dấu hiệu") }, { t: "Dấu hiệu sức mạnh", at: w("dấu hiệu sức mạnh") }]} />
          <Note style={{ flex: 1 }} label="Chương 6 · Phân phối" icon={TrendingDown} tone="loss" at={w("Chương 6 là chiều")} lines={[{ t: "Cũng từ pha A tới pha E", at: w("cũng từ pha A") }, { t: "Cao trào mua", at: w("cao trào mua") }, { t: "Upthrust", at: w("Upthrust và dấu hiệu") }, { t: "Dấu hiệu suy yếu", at: w("dấu hiệu suy yếu") }]} />
        </Row>
        <Quote at={w("Hai chương này nhiều")} tone={AMBER} text="Nhiều thuật ngữ nhất: đi chậm, mở biểu đồ song song khi học" />
      </Full>
    </>
  );
};

const S12: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[3]} title="Chương 7 đến 9: ghép lại" />
      <Full gap={24}>
        <ColumnCards
          height={378}
          cards={[
            { tag: "7", title: "Giá và khối lượng", text: "Biên độ, khối lượng và kết quả; nguyên tắc phân tích VSA", icon: BarChart3, at: w("Chương 7 nói về") },
            { tag: "8", title: "Tâm lý thị trường", text: "Hành vi đám đông, kỳ vọng thay đổi, tác động lên cung cầu", icon: Users, at: w("Chương 8 là tâm lý") },
            { tag: "9", title: "Khung ra quyết định", text: "Đánh giá cơ hội, phân bổ vốn và quản trị rủi ro", icon: Target, at: w("Chương 9 ghép tất cả") },
          ]}
        />
        <Quote at={w("Tới chương 9")} tone={BP.teal} text="Tới chương 9, bạn sẽ tự điền được từng ô của khung" />
      </Full>
    </>
  );
};

const S13: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  const frame = useCurrentFrame();
  const rows: [string, string, string, number][] = [
    ["Hiểu Spring là gì", "Vùng đi ngang hình thành ra sao", "Chương 4, 5", w("Muốn hiểu Spring")],
    ["Spring có đáng tin không", "Đọc cung cầu và khối lượng", "Chương 3, 7", w("Muốn biết Spring có đáng")],
    ["Làm gì với nó", "Khung quyết định", "Chương 9", w("Muốn biết làm gì")],
  ];
  return (
    <>
      <BpTitle kicker={PARTS[3]} title="Vì sao nên học theo thứ tự" />
      <Full gap={20}>
        {rows.map(([want, need, ch, f]) => (
          <div key={want} style={{ ...card, display: "flex", alignItems: "center", gap: 26, padding: "18px 30px", minHeight: 104, boxSizing: "border-box", opacity: on(frame, f) }}>
            <div style={{ flex: 1, fontFamily: BP.serif, fontSize: 34, fontWeight: 700 }}>{want}</div>
            <div style={{ fontSize: 38, fontWeight: 900, color: BP.faint }}>←</div>
            <div style={{ flex: 1, fontSize: 30, fontWeight: 700 }}>{need}</div>
            <div style={{ padding: "10px 22px", borderRadius: 12, background: BP.tealSoft, color: BP.teal, fontSize: 27, fontWeight: 900 }}>{ch}</div>
          </div>
        ))}
        <Quote at={w("Người nhảy thẳng")} who="Người nhảy cóc" tone={BP.loss} text="Gọi đúng tên, rồi dừng lại ở đó: cái bẫy của bài 1.1" />
      </Full>
    </>
  );
};

const S14: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[4]} title="Ôn lại chương 1 bằng sáu ý" />
      <Full>
        <Chips
          cols={2}
          height={152}
          chips={[
            { title: "1. Cung cầu và ra quyết định", text: "Không chỉ là nhận diện mô hình", icon: Compass, at: w("Một, Wyckoff là") },
            { title: "2. Hệ thống xác suất", text: "Thị trường không cho câu trả lời chắc chắn", icon: Percent, at: w("Hai, thị trường là") },
            { title: "3. Bằng chứng đi trước", text: "Quan trọng hơn quan điểm cá nhân", icon: Search, at: w("Ba, bằng chứng") },
            { title: "4. Quản lý giả thuyết", text: "Đừng bảo vệ dự đoán ban đầu", icon: GitBranch, at: w("Bốn, hãy quản lý") },
            { title: "5. Xác nhận và vô hiệu", text: "Quyết định nào cũng cần cả hai", icon: ListChecks, at: w("Năm, quyết định nào") },
            { title: "6. Vốn và rủi ro", text: "Không tách rời khỏi phân tích", icon: ShieldAlert, at: w("Sáu, phân bổ vốn") },
          ]}
        />
      </Full>
    </>
  );
};

const S15: SceneRenderer = ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker={PARTS[4]} title="Cách học để nhớ lâu" />
      <Full gap={24}>
        <StepList
          size={32}
          gap={16}
          items={[
            { title: "Xem video một lần", text: "Không cần ghi chép nhiều", at: w("Xem video một lần"), icon: PlayCircle },
            { title: "Làm bài thực hành ngay trong ngày", text: "Trên app, dù chỉ mất năm phút", at: w("Sau đó làm bài thực hành"), icon: ClipboardList },
            { title: "Vài hôm sau, mở lại tờ giấy cũ", text: "Điều mình viết còn đúng không?", at: w("Rồi vài hôm sau"), icon: RefreshCw },
          ]}
        />
        <Quote at={w("Vì bạn không chỉ học")} tone={BP.teal} text="Bạn học từ chính những nhận định của mình, cả đúng lẫn sai" />
      </Full>
    </>
  );
};

const S16 = summaryScene([
  ["Dạy một cách nghĩ", "Không bán tín hiệu, không hứa lợi nhuận", Brain, "Thứ nhất"],
  ["Chín chương, một thứ tự", "Nền tảng, đọc cấu trúc, rồi ghép lại thành quyết định", MapIcon, "Thứ hai"],
  ["Viết ra, rồi quay lại", "Tiến bộ đến từ việc kiểm tra nhận định của chính mình", RefreshCw, "Thứ ba"],
]);

const S17 = practiceScene({
  title: "Thực hành và chương sau",
  subtitle: "Ghi ra giấy hai dòng",
  rows: [
    ["Một điều bạn từng tin", "Trước chương này", "một điều bạn từng tin"],
    ["Một điều bạn đã đổi ý", "Sau chương này", "và một điều bạn đã đổi ý"],
    ["Giữ tờ giấy đó", "Dùng lại ở chương 9", "Giữ tờ giấy đó"],
  ],
  path: [["Khóa học", "bạn mở trang Khóa học"], ["Phương pháp Wyckoff", "chọn khóa Phương pháp"], ["Lộ trình", "và xem lộ trình"]],
  next: { label: "Chương sau · chương 2", text: "Composite Man: nhìn thị trường qua mắt dòng vốn lớn", phrase: "Chương sau, ta gặp", textPhrase: "Composite Man, và học" },
});

export const DayDu17 = bpLesson({
  badge: "Phương pháp Wyckoff · Bài 1.7",
  partNames: PARTS,
  parts: { scene1: 0, scene2: 0, scene3: 1, scene4: 1, scene5: 1, scene6: 1, scene7: 2, scene8: 2, scene9: 3, scene10: 3, scene11: 3, scene12: 3, scene13: 3, scene14: 4, scene15: 4, scene16: 5, scene17: 5 },
  host: {
    scene1: [["Bạn", "than_thien"], ["Nghe rất hấp dẫn", "hoai_nghi"], ["Bài cuối chương 1", "nghiem_tuc"]],
    scene2: [["Sau", "than_thien"], ["Bạn có thể coi", "vui"]],
    scene3: [["Khóa", "nghiem_tuc"], ["Nói trước như vậy", "than_thien"]],
    scene4: [["Vì", "hoai_nghi"], ["Hãy nghĩ tới", "than_thien"], ["Khóa học dạy cả hai", "vui"]],
    scene5: [["Vậy", "than_thien"], ["Bốn thứ này", "vui"]],
    scene6: [["Mục", "nghiem_tuc"], ["Để ý", "than_thien"]],
    scene7: [["Ta", "vui"], ["Câu nào đúng", "hoai_nghi"]],
    scene8: [["Đáp", "vui"], ["Câu một là", "nghiem_tuc"], ["Nếu bạn phân loại", "vui"]],
    scene9: [["Bây", "than_thien"], ["Bạn đang đứng", "vui"]],
    scene10: [["Chương", "nghiem_tuc"], ["Học xong", "than_thien"]],
    scene11: [["Chương", "nghiem_tuc"], ["Hai chương này", "than_thien"]],
    scene12: [["Chương", "nghiem_tuc"], ["Tới chương 9", "vui"]],
    scene13: [["Vì", "hoai_nghi"], ["Người nhảy thẳng", "lo_lang"]],
    scene14: [["Trước", "than_thien"], ["Một, Wyckoff", "nghiem_tuc"]],
    scene15: [["Một", "than_thien"], ["Vì bạn không chỉ", "vui"]],
    scene16: [["Tóm", "nghiem_tuc"]],
    scene17: [["Bài", "than_thien"], ["Hẹn gặp", "vui"]],
  },
  renderers: { scene1: S1, scene2: S2, scene3: S3, scene4: S4, scene5: S5, scene6: S6, scene7: S7, scene8: S8, scene9: S9, scene10: S10, scene11: S11, scene12: S12, scene13: S13, scene14: S14, scene15: S15, scene16: S16, scene17: S17 },
});
