# episodes/

Kịch bản và cấu hình từng tập. Giai đoạn 1 giữ nguyên vị trí cũ để pipeline chạy không đổi đường dẫn:

| Nội dung | Vị trí hiện tại |
|---|---|
| Kịch bản series ngắn 9:16 (Tập 1–9) | `scripts/tap*.txt`, thời gian từng từ `public/tap*.json` |
| Kịch bản cảnh khóa học | `scripts/<khóa>/<mã bài>/sceneN.txt` |
| Danh sách cảnh, phụ đề từng cảnh | `public/<khóa>/<mã bài>/scenes.json`, `sceneN.json` |
| Code cảnh | `src/compositions/<khóa>/Chuong<N>.tsx` |

Tập mới (TikTok, series Minh) đặt ở `episodes/<series>/<mã tập>/`: `script.md`, `episode.yaml` (composition, giọng,
nền tảng, hashtag). Gom các tập cũ về đây là giai đoạn sau, làm cùng lúc với sửa `pipeline/dung_video.py`.
