# BTHT — Ôn Tập 250 Câu Windows Server & Active Directory

Kho tài liệu học tập và ứng dụng web tương tác giúp ôn tập trọn vẹn **250 câu hỏi trắc nghiệm** môn **Bảo Trì Hệ Thống (Windows Server & Active Directory)**, chia thành **10 chủ đề**, kèm giải thích dễ hiểu và mẹo nhớ nhanh.

## Cấu trúc dự án

```text
BTHT/
├── index.html                                  # Giao diện web học 3 chế độ (Trắc nghiệm, Lật thẻ, Đọc nhanh)
├── styles.css                                  # Thiết kế bảng màu OKLCH dịu mắt, mã hóa màu 10 chủ đề & responsive
├── data.js                                     # Bộ dữ liệu 250 câu hỏi đã kiểm chứng (đáp án, giải thích, mẹo nhớ)
├── app.js                                      # Logic luyện tập, tô nổi từ khóa kỹ thuật, lưu tiến độ & phím tắt
├── docs/
│   └── Kien_Thuc_On_Tap_Windows_Server_AD.md   # Cẩm nang giảng dạy chi tiết 10 chủ đề + Cheat Sheet tổng hợp
└── README.md
```

## 10 Chủ đề ôn tập (250 câu)

| STT | Chủ đề | Câu | Số câu |
| :-: | :--- | :-: | :-: |
| 1 | Tài khoản người dùng, Nhóm cục bộ & Cơ chế xác thực (SAM, LSASS) | 1 – 35 | 35 |
| 2 | Chính sách nhóm cục bộ (Local Group Policy – `gpedit.msc`) | 36 – 54 | 19 |
| 3 | Chính sách bảo mật cục bộ (Local Security Policy – `secpol.msc`) | 55 – 83 | 29 |
| 4 | Chia sẻ thư mục & Quyền Share (Shared Folders) | 84 – 105 | 22 |
| 5 | Giao thức SMB (Server Message Block) | 106 – 128 | 23 |
| 6 | Phân quyền hệ thống tệp NTFS (NTFS Permissions) | 129 – 155 | 27 |
| 7 | Quản lý hạn ngạch & Tài nguyên lưu trữ (FSRM & NTFS Disk Quota) | 156 – 177 | 22 |
| 8 | Tổng quan Active Directory, Domain, DC & 5 Vai trò FSMO | 178 – 203 | 26 |
| 9 | Quản trị đối tượng AD (ADUC, OU, Profile, Ủy quyền & RSAT) | 204 – 230 | 27 |
| 10 | Chính sách nhóm trên Domain (Domain GPO & GPMC) | 231 – 250 | 20 |

## Tính năng nổi bật của web ôn tập

- **3 chế độ học tập:** Trắc nghiệm (Active Recall), Lật thẻ ghi nhớ (Flashcard) và Đọc nhanh/Tra cứu có ẩn-hiện đáp án.
- **Kích thích ghi nhớ:** Nền giấy kem ấm (kèm chế độ Tối ban đêm), 10 màu nhận diện riêng cho 10 chủ đề, hộp **⚡ Mẹo nhớ cực nhanh** kiểu bút dạ quang vàng và tự động tô nổi từ khóa kỹ thuật (`SID`, `SAM`, `LSASS`, `TCP 445`, `FSMO`, `SYSVOL`...).
- **Tóm tắt 30 giây đầu mỗi chủ đề** và **Bản đồ 250 câu** cho phép nhảy tới bất kỳ câu nào.
- **Tự động lưu tiến độ** trên trình duyệt (`localStorage`): theo dõi câu đã thuộc, câu làm sai để ôn riêng, câu đánh dấu sao `★` và chuỗi trả lời đúng.
- **Phím tắt tiện lợi:** `A/B/C/D` hoặc `1–4` chọn đáp án, `Space` lật thẻ, `←/→` chuyển câu, `S` đánh dấu sao.

## Truy cập học ngay (Điện thoại & Máy tính)

- **Link học trực tuyến (GitHub Pages):** https://nguyenkhanhhungdev.github.io/BTHT/
- **Cài thành App trên điện thoại (học được cả khi tắt mạng):**
  - **iPhone (Safari):** Mở link trên → bấm nút **Chia sẻ (Share)** → chọn **Thêm vào MH chính (Add to Home Screen)**.
  - **Android (Chrome):** Mở link trên → bấm menu **⋮** → chọn **Cài đặt ứng dụng / Thêm vào màn hình chính**.
- **Mở trực tiếp (offline trên máy tính):** Nhấp đúp file `index.html` bằng trình duyệt bất kỳ.
- **Chạy qua local server:**
  ```bash
  python3 -m http.server 8765
  ```
  sau đó truy cập `http://localhost:8765/`.
