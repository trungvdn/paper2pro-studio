"""Ghi lời đọc V3.1 (cảnh 1, 2, 6 đổi lời so với V3): sceneN.txt (phụ đề) và phong-cach.json (phong cách, lời gửi TTS)."""
import json
from pathlib import Path
D = Path(__file__).resolve().parent
S = [
    ("brisk, shocked and gripping from the very first word, no long gaps, strong weight on the two amounts, then a genuinely puzzled question",
     "100 triệu còn 60 triệu. Trong khi thị trường chỉ giảm 7 phần trăm. Minh đã sai ở đâu?"),
    ("natural, clear, explaining to a friend, then leaning in with a warning",
     "VN-Index là cả một rổ cổ phiếu. Còn Minh dồn hết tiền vào đúng một mã. Nhưng mất 40 phần trăm chưa phải con số đau nhất."),
    ("excited and tempted, picking up pace like a friend caught in the hype",
     "Đầu năm, mã ấy tăng từ 10 lên 20 nghìn. Bạn bè khoe lãi, hội nhóm hô còn lên nữa. Sợ lỡ chuyến tàu, Minh mua hết 100 triệu, ngay giá 20 nghìn."),
    ("clear, serious and direct, full projected voice, tense but not sad, strong weight on the loss",
     "Mua xong, giá quay đầu. 20 nghìn, 16, rồi 12 nghìn. Tài khoản của Minh mất, 40 triệu. Bằng hơn 4 tháng thu nhập bình quân của người đi làm."),
    ("hopeful at first, then blunt, then firm on the last number",
     "Minh tự nhủ: giảm 40 phần trăm, tăng lại 40 phần trăm là hòa. Sai rồi. 60 triệu tăng 40 phần trăm mới được 84 triệu. Muốn về lại 100 triệu, phải tăng gần, 67 phần trăm."),
    ("clear-headed, confident teacher talking to a friend, firm on the last sentence",
     "Vậy sao VN-Index chỉ giảm 7 phần trăm? Công ty càng lớn, càng nặng trong rổ. Năm nay, 4 mã nhóm Vingroup tăng gần 29 phần trăm, kéo chỉ số lên. Bỏ 4 mã này ra, chỉ số giảm hơn 13 phần trăm. Chỉ số không phải tài khoản của bạn."),
    ("warm and practical, clear separation between the three questions",
     "Trước khi mua, lưu lại ba câu này. Một, giá đang đắt hay rẻ so với lợi nhuận? Hai, tiền này bao giờ cần dùng? Ba, nếu giảm 40 phần trăm, mình mất bao nhiêu?"),
    ("sincere and friendly, smiling, inviting",
     "Tài khoản của bạn từng giảm mạnh hơn VN-Index chưa? Kể Minh nghe nhé. Seri 2, Minh học cách chọn một doanh nghiệp."),
]
d = {}
for i, (st, t) in enumerate(S, 1):
    d[f"scene{i}"] = {"style": st, "text": t}
    (D / f"scene{i}.txt").write_text(t + "\n", encoding="utf-8", newline="\n")
(D / "phong-cach.json").write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
print("số từ", sum(len(t.split()) for _, t in S))
