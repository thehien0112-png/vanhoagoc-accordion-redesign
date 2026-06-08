# Vườn Tri Thức Việt — Accordion Redesign

Prototype thiết kế lại các luồng form nhiều bước của hệ thống quản trị **vanhoagoc.com.vn** theo dạng **accordion dọc**: mỗi bước hoàn thành tự thu gọn thành dòng tóm tắt, có thể bấm vào để xem lại / chỉnh sửa bất cứ lúc nào.

## Demo

| Luồng | Số bước | Đặc điểm |
|---|---:|---|
| [✨ Tạo bài học bằng AI](ai-tao-bai-hoc/Tạo%20bài%20học%20bằng%20AI.html) | 4 | Wizard modal, 35 tuần Tiếng Việt lớp 2, AI sinh nội dung |
| [📅 Thêm Sự kiện](tao-su-kien/Tạo%20sự%20kiện.html) | 5 | Tree selector bài tập phụ thuộc App |
| [👨‍🏫 Thêm Quản lý / Giáo viên](them-giao-vien/Thêm%20Giáo%20viên.html) | 5 | 2 cấp phân quyền (Lớp + Môn học) |
| [🎒 Thêm Nhân viên / Học sinh](them-hoc-sinh/Thêm%20Học%20sinh.html) | 4 | Đơn giản, 1 cấp gán đơn vị |

Trang chủ liên kết: [index.html](index.html)

## Pattern accordion

- Bước **chưa tới** → khoá (🔒, mờ đi)
- Bước **đang mở** → viền xanh, dot xanh, body hiện ra với input/control
- Bước **đã xong** → dot tick xanh, hiện dòng tóm tắt cụ thể (vd "Tiếng Việt 2 · Lớp 2A · có ảnh"), nút **Sửa** với chip xanh
- Bấm tiêu đề bất kỳ bước đã xong → mở lại để chỉnh, dữ liệu các bước sau vẫn giữ nguyên
- Validation chặn nút *Tiếp tục* cho đến khi bước hiện tại hợp lệ
- Bước cuối: spinner *Đang tạo…* → done hero với check xanh

## Tech stack

- **React 18** + **Babel Standalone** — không cần build step, chạy thẳng trên trình duyệt
- **Be Vietnam Pro** font (Google Fonts)
- **Lucide-style icons** dạng SVG inline (tự viết, 25+ icons)
- Pure HTML/CSS/JS — không có dependency nào ngoài 3 CDN ở trên

## Cấu trúc thư mục

```
.
├── index.html                              ← Landing page có link tới 4 demo
├── shared/                                  ← Source-of-truth (dùng khi develop)
│   ├── styles.css                          ← Design tokens + accordion CSS
│   └── icons.jsx                           ← Icon, Check, Toggle, NumStepper
├── ai-tao-bai-hoc/
│   ├── Tạo bài học bằng AI.html            ← Standalone (đã inline mọi thứ)
│   ├── app.jsx                             ← TopNav + List + Wizard root
│   ├── wizard.jsx                          ← Step 1-4 + Dropzone/Seg/renderCfg
│   ├── icons.jsx                           ← (copy local của shared/icons.jsx)
│   ├── styles.css                          ← (copy local của shared/styles.css)
│   └── data.js                             ← 35 tuần Tiếng Việt lớp 2 (~228 tiết)
├── tao-su-kien/
│   ├── Tạo sự kiện.html
│   └── app.jsx
├── them-giao-vien/
│   ├── Thêm Giáo viên.html
│   └── app.jsx
├── them-hoc-sinh/
│   ├── Thêm Học sinh.html
│   └── app.jsx
└── build_inline.ps1                        ← Rebuild các .html sau khi sửa source
```

## Build

Để mở được trực tiếp qua `file://` (không cần webserver), các file HTML chứa toàn bộ CSS/JSX inline. Sau khi sửa source (`shared/`, hoặc `*.jsx` trong từng folder), chạy:

```powershell
pwsh build_inline.ps1
```

Script sẽ inline lại tất cả vào các file HTML standalone.

## Bối cảnh

Đây là phần thực thi từ design bundle của Claude Design — luồng *"Tạo bài học bằng AI"* được thiết kế ban đầu theo stepper ngang, sau đó user yêu cầu đổi sang accordion dọc để dễ xem lại các bước trước. Pattern accordion sau đó được áp dụng tiếp cho các luồng form khác của hệ thống.

## License

Prototype nội bộ — không có license. Dùng cho mục đích demo / nghiên cứu thiết kế.
