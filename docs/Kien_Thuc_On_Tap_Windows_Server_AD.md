# CẨM NANG KIẾN THỨC: WINDOWS SERVER & ACTIVE DIRECTORY
> **Dành cho người tự học & ôn thi (Bao phủ trọn vẹn 250 câu hỏi trắc nghiệm trong `ÔN TẬP.pdf`)**
>
> **Cách học hiệu quả:** Đừng học vẹt từng câu trắc nghiệm! Hãy đọc theo đúng 3 bước ở mỗi chương:
> 1. Đọc **Ví dụ đời thực** để nắm *bản chất* trong 30 giây.
> 2. Đọc **Kiến thức chi tiết & Sơ đồ** để hiểu sâu cơ chế.
> 3. Đọc **Mẹo nhớ nhanh & Bẫy hay sai** để chốt chắc điểm tuyệt đối.

---

## MỤC LỤC 10 CHỦ ĐỀ
1. [Chủ đề 1: Tài khoản người dùng, Nhóm cục bộ & Cơ chế xác thực (Local Users, SAM, LSASS)](#chủ-đề-1-tài-khoản-người-dùng-nhóm-cục-bộ--cơ-chế-xác-thực) *(Câu 1–35)*
2. [Chủ đề 2: Chính sách nhóm cục bộ (Local Group Policy – `gpedit.msc`)](#chủ-đề-2-chính-sách-nhóm-cục-bộ-local-group-policy) *(Câu 36–54)*
3. [Chủ đề 3: Chính sách bảo mật cục bộ (Local Security Policy – `secpol.msc`)](#chủ-đề-3-chính-sách-bảo-mật-cục-bộ-local-security-policy) *(Câu 55–83)*
4. [Chủ đề 4: Chia sẻ thư mục & Quyền Share (Shared Folders)](#chủ-đề-4-chia-sẻ-thư-mục--quyền-share) *(Câu 84–105)*
5. [Chủ đề 5: Giao thức SMB (Server Message Block)](#chủ-đề-5-giao-thức-smb-server-message-block) *(Câu 106–128)*
6. [Chủ đề 6: Phân quyền hệ thống tệp NTFS (NTFS Permissions)](#chủ-đề-6-phân-quyền-hệ-thống-tệp-ntfs) *(Câu 129–155)*
7. [Chủ đề 7: Quản lý hạn ngạch & Tài nguyên lưu trữ (FSRM & NTFS Disk Quota)](#chủ-đề-7-quản-lý-hạn-ngạch--tài-nguyên-lưu-trữ-fsrm--ntfs-disk-quota) *(Câu 156–177)*
8. [Chủ đề 8: Tổng quan Active Directory, Domain, DC & 5 Vai trò FSMO](#chủ-đề-8-tổng-quan-active-directory-domain-dc--5-vai-trò-fsmo) *(Câu 178–203)*
9. [Chủ đề 9: Quản trị đối tượng AD (ADUC, OU, Profile, Ủy quyền & RSAT)](#chủ-đề-9-quản-trị-đối-tượng-ad-aduc-ou-profile-ủy-quyền--rsat) *(Câu 204–230)*
10. [Chủ đề 10: Chính sách nhóm trên Domain (Domain GPO & GPMC)](#chủ-đề-10-chính-sách-nhóm-trên-domain-domain-gpo--gpmc) *(Câu 231–250)*
11. [Phụ lục: Bảng tra cứu nhanh (Cheat Sheet tổng hợp)](#phụ-lục-bảng-tra-cứu-nhanh-cheat-sheet-tổng-hợp)

---

## CHỦ ĐỀ 1: TÀI KHOẢN NGƯỜI DÙNG, NHÓM CỤC BỘ & CƠ CHẾ XÁC THỰC

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Hãy tưởng tượng một máy tính Windows giống như **một tòa chung cư riêng lẻ**:
- **User Account** = Thẻ cư dân (tối thiểu phải có **Username** – tên và **Password** – mật mã).
- **SID (Security Identifier)** = **Số Căn cước công dân (CCCD)**. Bạn có thể đổi tên trên giấy tờ từ `tinnt` thành `teacher`, nhưng số CCCD không đổi → mọi tài sản, quyền sở hữu nhà đất (quyền NTFS) vẫn đứng tên bạn bình thường!
- **File SAM** = **Cuốn sổ hộ khẩu** của riêng tòa chung cư đó, cất sâu trong két sắt `C:\Windows\System32\config`. Vì là sổ hộ khẩu riêng, thẻ cư dân ở tòa nhà này (**Local user**) **chỉ có giá trị trên đúng máy đó**.
- **LSASS (`lsass.exe`)** = **Chú bảo vệ gác cổng**. Khi bạn tới cổng, chú lấy mật khẩu bạn đọc, băm (hash) ra rồi so với sổ hộ khẩu SAM. Khớp thì chú phát cho bạn một **Access Token** (thẻ ra vào ghi rõ bạn thuộc nhóm nào, được vào phòng nào).

---

### 2. Kiến thức chi tiết

#### A. Local User Account, SID & File SAM
- **Thông tin tối thiểu** của một user account: **Username và Password**.
- **Quy tắc chữ hoa / chữ thường**:
  - **Username**: **KHÔNG** phân biệt hoa thường (`Admin` hay `admin` như nhau).
  - **Password**: **CÓ** phân biệt hoa thường (`Abc123` khác `abc123`).
- **SID (Security Identifier)**: Mã định danh duy nhất của mỗi user/group trong Windows. Windows phân quyền dựa trên **SID**, không phải Username.
  - *Ví dụ dễ nhớ:* Đổi tên tài khoản `tinnt` → `teacher`, mọi quyền NTFS trên thư mục vẫn hoạt động nguyên vẹn vì **SID không hề thay đổi**.
- **Nơi lưu trữ Local User**: File **SAM** (Security Accounts Manager) nằm tại `C:\Windows\system32\config`.
- **Phạm vi hiệu lực**: Local user account chỉ có giá trị **trên đúng máy tính đang lưu tài khoản đó** (không tự động dùng được trên máy khác trong Workgroup hay Domain).
- **Công cụ quản lý**: Nhấn `Win + R`, gõ **`lusrmgr.msc`** (*Local Users and Groups*).
- **Cấu hình tự động đăng nhập (Auto Logon)** trong bài lab: Mở Run, gõ **`control userpasswords2`** (bỏ tích *Users must enter a user name and password...*).

#### B. Built-in Accounts, SYSTEM & Group
- **Hai built-in user account** Windows tạo sẵn: **`Administrator`** và **`Guest`**.
  - Đặc điểm của built-in account: **KHÔNG THỂ XÓA**, chỉ có thể **Disable** (vô hiệu hóa).
  - **`Guest`**: Ít được dùng, mặc định thường bị **disable** để tránh người lạ truy cập.
  - **`Administrator`**: Dù đã bị **disable**, vẫn có thể đăng nhập được khi khởi động máy vào **Safe Mode** (phòng trường hợp admin khóa nhầm hết tài khoản khác!). Để bật lại tài khoản Administrator, mở Properties và **bỏ chọn `Account is disabled`**.
- **Tài khoản `SYSTEM`**: Tài khoản hệ thống nội bộ của Windows — trong một số trường hợp có quyền **cao hơn cả Administrator**.
- **Group (Nhóm)**: Tập hợp các user account có chung tính chất, dùng để **đơn giản hóa việc phân quyền** (thay vì phân quyền cho 50 nhân viên từng người một, ta gom vào 1 group rồi phân quyền 1 lần).
  - Khi tạo mới một local user, mặc định user đó thuộc nhóm **`Users`**.
- **Bảo vệ Profile người dùng**: Một user thường (`U1`, không phải admin) mở thư mục `C:\Users\Administrator` sẽ bị **báo lỗi không có quyền truy cập**.

#### C. Các tùy chọn tài khoản & Menu Ctrl+Alt+Del
| Tùy chọn User Properties | Ý nghĩa dễ nhớ |
| :--- | :--- |
| **User must change password at next logon** | Ép user **phải đổi mật khẩu** ngay lần đăng nhập kế tiếp (dùng khi admin cấp mật khẩu tạm). |
| **User cannot change password** | User **không được tự đổi mật khẩu** (dùng cho tài khoản dùng chung như quầy lễ tân). |
| **Password never expires** | Mật khẩu **không bao giờ hết hạn** (dùng cho tài khoản chạy dịch vụ). |
| **Account is disabled** | Tài khoản bị **vô hiệu hóa**, tạm không đăng nhập được. |

| Menu `Ctrl+Alt+Del` | Khác biệt cốt lõi |
| :--- | :--- |
| **Switch user** | Chuyển sang user khác nhưng **KHÔNG đóng** các chương trình/phiên làm việc của user hiện tại (giống tạm đứng dậy nhường ghế, đồ đạc vẫn để nguyên trên bàn). |
| **Log off** | **Đóng toàn bộ** phiên làm việc và chương trình hiện tại rồi thoát ra màn hình đăng nhập. |

#### D. Tiến trình LSASS (`lsass.exe`) và Quy trình xác thực cục bộ
- **Vị trí file hợp lệ**: `C:\Windows\System32\lsass.exe` (chạy dưới quyền `SYSTEM`).
- **4 bước xác thực khi đăng nhập Local**:
  ```
  1. Nhập Username / Password
          ↓
  2. LSASS mã hóa (băm) Password vừa nhập
          ↓
  3. So sánh chuỗi hash đó với hash lưu trong file SAM
          ↓
  4. Khớp → LSASS tạo Access Token cho phiên làm việc
  ```
- **Chức năng của LSASS**: Xác thực đăng nhập, tạo Access Token, áp dụng chính sách bảo mật và ghi nhật ký bảo mật vào Windows Security Log. *(Lưu ý: LSASS **KHÔNG** làm nhiệm vụ chia sẻ file qua SMB!)*
- **Bảo mật liên quan đến LSASS**:
  - **Dấu hiệu LSASS giả mạo (virus/malware)**: File nằm ở thư mục **khác `System32`** hoặc chiếm CPU/RAM cao bất thường trong thời gian dài.
  - **Nếu tắt cưỡng bức tiến trình `lsass.exe`**: Windows **khởi động lại (restart) ngay lập tức** (vì đây là tiến trình lõi sống còn của hệ điều hành).

#### E. Đường dẫn UNC & Đăng nhập cục bộ vs. Đăng nhập qua mạng
- **Định dạng đường dẫn UNC chuẩn**: `\\<Tên_máy hoặc IP>\<Tên_chia_sẻ>`
  - Đúng: `\\TinTin-PC\share`, `\\192.168.1.10\share` (nhớ dùng **2 dấu gạch chéo ngược `\\`** ở đầu!).
  - Trong `\\192.168.1.10\share`, phần `share` gọi là **Share name**.
- **Log on locally**: Đăng nhập **trực tiếp** ngồi trước máy tính, không qua mạng.
- **Log on from network**: Truy cập tài nguyên của máy khác qua mạng (VD: gõ `\\PC02` từ máy `PC01`). Có 2 chế độ:
  1. **Chế độ Classic** *(phổ biến nhất)* — Thứ tự xác thực **3 bước**:
     ```
     Bước 1: Thử dùng Current user (tài khoản đang đăng nhập ở máy gọi)
             ↓ (nếu thất bại)
     Bước 2: Thử dùng tài khoản Guest trên máy đích
             ↓ (nếu Guest bị tắt / thất bại)
     Bước 3: Hiện hộp thoại hỏi Username / Password của máy đích
     ```
     - *Ví dụ 1 (Khớp ngay bước 1):* `PC01` đang đăng nhập bằng `U3 / P@ssword`, truy cập `\\PC02`. Trên `PC02` cũng có `U3 / P@ssword` → **Truy cập thẳng thành công, không hỏi mật khẩu!**
     - *Ví dụ 2 (Lệch mật khẩu & Guest tắt):* `PC01` dùng `Administrator / P@ss123`, truy cập `\\PC02` có `Administrator / P@ss456`, Guest bị disable → Bước 1 sai mật khẩu, Bước 2 Guest tắt → **Hiện hộp thoại đòi nhập Username/Password của PC02.**
  2. **Chế độ Guest only**: Mọi kết nối từ mạng vào máy đích đều **chỉ dùng duy nhất tài khoản Guest** (không quan tâm bên kia đang đăng nhập bằng ai).

### 3. Mẹo nhớ nhanh & Bẫy hay sai
- **Nhớ đường dẫn SAM**: `C:\Windows\system32\config` (chữ *config* chứ không phải *SYSVOL* hay *INF*).
- **Đừng nhầm thứ tự Classic**: **Current user → Guest → Hộp thoại** (luôn thử Guest *trước khi* phiền người dùng gõ tay!).
- **Tắt LSASS ≠ Log off**: Tắt LSASS là **Restart máy ngay lập tức**.

---

## CHỦ ĐỀ 2: CHÍNH SÁCH NHÓM CỤC BỘ (LOCAL GROUP POLICY)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Nếu tài khoản là "nhân viên", thì **Group Policy** là **"Bảng nội quy công ty"**: cấm dùng USB, ẩn Control Panel, cấm đổi mật khẩu...
- **Local Group Policy** là bảng nội quy dán **riêng cho 1 máy tính duy nhất** (phạm vi = 1 máy tính).
- Mỗi quy định (policy) giống như **công tắc 3 nấc**:
  - **Not Configured** = "Không nói gì cả → cứ theo mặc định của Windows".
  - **Enabled** = "Bật quy định này lên" *(cẩn thận tên quy định: nếu tên là "Cấm X" mà chọn Enabled tức là **CẤM X**!)*.
  - **Disabled** = "Tắt quy định này đi".

---

### 2. Kiến thức chi tiết

#### A. Cách mở, Phiên bản hỗ trợ & Phạm vi
- **Mở Local Group Policy Editor**:
  - Cách 1: Nhấn `Win + R` → gõ **`gpedit.msc`**.
  - Cách 2: Mở **`mmc`** → `File` → `Add/Remove Snap-in` → chọn **Group Policy Object Editor**.
- **Phiên bản KHÔNG có `gpedit.msc`**: Các bản **Home** (VD: **Windows 7 Home**). Các bản Pro, Enterprise, Windows Server đều có.
- **Điểm mới từ Windows Vista trở về sau**: Phần **User Configuration** của Local Policy có thể thiết lập riêng cho **từng user**, cho nhóm **Administrators** hoặc **Non-Administrators** (Multiple Local GPOs).

#### B. Hai nhánh lớn của Group Policy & Thời điểm có hiệu lực
Group Policy luôn chia làm **2 nhánh lớn**:

| Nhánh | Tác dụng lên ai? | Không chạy `gpupdate`, khi nào có hiệu lực? |
| :--- | :--- | :--- |
| **Computer Configuration** | Tác dụng lên **máy tính**, không phụ thuộc ai đăng nhập vào máy đó. | Sau khi **Restart máy** (khởi động lại). |
| **User Configuration** | Tác dụng lên **người dùng**, không phụ thuộc người đó ngồi ở máy nào. | Sau khi user **Log off rồi Log on lại**. |

- **Lệnh ép cập nhật ngay lập tức** (không cần đợi): **`gpupdate /force`**.

#### C. Thứ tự áp dụng chính sách nhóm mặc định: **LSDOU**
Khi một máy nằm trong môi trường mạng lớn, nhiều cấp chính sách có thể chồng chéo lên nhau. Windows áp dụng lần lượt theo đúng thứ tự:
```
L (Local)  →  S (Site)  →  D (Domain)  →  OU (Organizational Unit)
```
> **Mẹo nhớ:** **"Lúc Sáng Đi Ô-tô"** (**L – S – D – OU**).
> Cấp áp dụng **SAU** sẽ **ghi đè** cấp áp dụng TRƯỚC nếu có xung đột (tức là nội quy phòng ban OU gần nhất sẽ thắng nội quy chung của máy Local).

#### D. Các Policy hay gặp trong bài Lab (Nhớ chính xác nhánh!)
| Tên Policy | Nằm ở nhánh nào? | Tác dụng khi bật (Enabled) |
| :--- | :--- | :--- |
| **Prohibit access to the Control Panel** | `User Configuration` → `Administrative Templates` → `Control Panel` | Cấm user mở Control Panel. |
| **Display Shutdown Event Tracker** | `Computer Configuration` → `Administrative Templates` → `System` | Hiện bảng hỏi lý do mỗi khi tắt/khởi động lại Server. |
| **Turn off Autoplay** | `Administrative Templates` → `Windows Components` → `AutoPlay Policies` | Tắt Autorun khi cắm USB/CD (chọn **`Enabled`** + **`All drives`** để tắt cho mọi ổ đĩa). |
| **Hide and disable all items on the desktop** | `User Configuration` → `Administrative Templates` → `Desktop` | **Ẩn toàn bộ biểu tượng** trên màn hình Desktop. |
| **Remove Change Password** | `User Configuration` → `Administrative Templates` → `System` → `Ctrl+Alt+Del Options` | Ẩn nút "Change a password" trong màn hình Ctrl+Alt+Del. |

### 3. Mẹo nhớ nhanh & Bẫy hay sai
- **Nhớ cách phân biệt nhánh Computer vs User**: Cái gì gắn với *giao diện cá nhân* (Control Panel, Desktop, nút Change Password trong Ctrl+Alt+Del) → **`User Configuration`**. Cái gì gắn với *cả cỗ máy* (Shutdown Event Tracker) → **`Computer Configuration`**.
- **Nhớ 3 trạng thái**: `Enabled`, `Disabled`, `Not Configured` *(không phải Allow/Deny — Allow/Deny là của phân quyền NTFS/Share!)*.

---

## CHỦ ĐỀ 3: CHÍNH SÁCH BẢO MẬT CỤC BỘ (LOCAL SECURITY POLICY)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Nếu `gpedit.msc` là nội quy chung, thì **`secpol.msc` (Local Security Policy)** là **quy định của phòng An ninh — Bảo vệ**:
- Quy định mật khẩu dài bao nhiêu, mấy ngày phải đổi, không được dùng lại mật khẩu cũ (**Password Policy**).
- Nhập sai mật khẩu quá mấy lần thì khóa cửa mấy phút để chống trộm dò khóa (**Account Lockout Policy**).
- Ai được quyền bấm công tắc tắt cầu dao, chỉnh đồng hồ hay vào cửa từ xa (**User Rights Assignment**).
- Có cần bấm tổ hợp phím an toàn hay hiện bảng cảnh báo trước cửa không (**Security Options**).

---

### 2. Kiến thức chi tiết

- **Lệnh mở**: Nhấn `Win + R` → gõ **`secpol.msc`**.
- Hai nhóm lớn nhất trong `secpol.msc`:
  1. **Account Policies**: gồm **`Password Policy`** và **`Account Lockout Policy`**.
  2. **Local Policies**: gồm `Audit Policy`, **`User Rights Assignment`**, và **`Security Options`**.

#### A. Password Policy (Chính sách mật khẩu)
| Tên Policy | Ý nghĩa | Giá trị đặc biệt / Khuyến nghị Lab |
| :--- | :--- | :--- |
| **Enforce password history** | Ghi nhớ *N* mật khẩu cũ để ngăn dùng lại. | **`0`** = Không nhớ mật khẩu cũ.<br>**Khuyến nghị lab**: **`24`** mật khẩu. |
| **Maximum password age** | Thời gian tối đa (ngày) dùng 1 mật khẩu trước khi bắt buộc phải đổi. | **`0`** = Mật khẩu **không bao giờ hết hạn**.<br>**Khuyến nghị lab**: **`42`** ngày. |
| **Minimum password age** | Thời gian tối thiểu (ngày) phải giữ mật khẩu trước khi được đổi sang mật khẩu mới. | **`0`** = Cho phép đổi bất kỳ lúc nào.<br>**Mục đích bảo mật**: Ngăn user đổi liên tiếp nhiều lần trong 1 phút để **lách `Enforce password history`**! |
| **Minimum password length** | Độ dài tối thiểu của mật khẩu. | VD: đặt `= 12` → mật khẩu phải ≥ 12 ký tự (như `MyServer@2026` = 13 ký tự hợp lệ; `P@ss123` = 7 ký tự không hợp lệ). |
| **Password must meet complexity requirements** | Yêu cầu độ phức tạp của mật khẩu. | Mặc định **Enabled** trên Windows Server (nên tạo user với mật khẩu `"123"` sẽ **báo lỗi**). |

**Chi tiết 2 luật của Complexity (Độ phức tạp mật khẩu):**
1. Phải chứa ký tự từ **ít nhất 3 trong 4 nhóm**: chữ HOA (`A-Z`), chữ thường (`a-z`), chữ số (`0-9`), ký tự đặc biệt (`!@#$%...`).
2. **KHÔNG** được chứa một phần tên tài khoản (username) hoặc tên hiển thị (display name) dài **quá 2 ký tự liên tiếp** *(tức là hễ trùng từ 3 ký tự liên tiếp trở lên là bị từ chối)*.

> **Ví dụ dễ nhớ về `Enforce password history = 5` kết hợp `Minimum password age`:**
> Bạn đang dùng `Password01` và rất lười nhớ mật khẩu mới. Khi hết hạn, bạn muốn đặt lại `Password01`. Vì hệ thống nhớ 5 mật khẩu gần nhất (`history = 5`), bạn phải đổi qua **5 mật khẩu khác nhau** (`P2 → P3 → P4 → P5 → P6`) rồi mới quay lại đặt `Password01` được.
> Nếu không có `Minimum password age`, bạn có thể đổi 5 lần trong vòng 30 giây để quay về `Password01` ngay lập tức! Vì thế `Minimum password age` (VD: 1 ngày) ra đời để chặn chiêu lách luật này.

#### B. Account Lockout Policy (Chính sách khóa tài khoản)
- **Mục đích chính**: Chống tấn công dò mật khẩu (**Brute force** hoặc **tấn công từ điển**).

| Tên Policy | Ý nghĩa | Giá trị đặc biệt cần thuộc lòng |
| :--- | :--- | :--- |
| **Account lockout threshold** | Số lần đăng nhập sai tối đa trước khi bị khóa. | **`0`** = **TẮT** tính năng khóa tài khoản (nhập sai bao nhiêu lần cũng không khóa). |
| **Account lockout duration** | Thời gian (phút) tài khoản bị khóa trước khi tự động mở lại. | Khoảng hợp lệ: **0 đến 99.999 phút**.<br>**`0`** = Khóa **VĨNH VIỄN cho đến khi Administrator mở khóa thủ công**! |
| **Reset account lockout counter after** | Thời gian (phút) hệ thống đặt lại bộ đếm số lần sai về 0. | **Ràng buộc bắt buộc**: `Reset counter` phải **nhỏ hơn hoặc bằng (`≤`)** `Account lockout duration`. |

> **Cặp bẫy kinh điển cực dễ nhầm (phải nhớ bằng hình ảnh):**
> - `Threshold = 0` → **Không thèm khóa** (Tắt khóa).
> - `Duration = 0` → **Khóa không hẹn ngày mở** (Chờ Admin mở tay).

#### C. User Rights Assignment & Security Options (đều nằm trong `Local Policies`)
- **User Rights Assignment** (Phân quyền hành động hệ thống cho user/group):
  - `Change the system time`: Cho phép **thay đổi thời gian hệ thống**.
  - `Shut down the system`: Cho phép **tắt máy**.
  - `Allow log on through Remote Desktop Services`: Cho phép **đăng nhập qua Remote Desktop (RDP)**.
- **Security Options** (Tùy chọn bảo mật hệ thống):
  - `Interactive logon: Do not require CTRL+ALT+DEL`: Không bắt nhấn Ctrl+Alt+Del khi đăng nhập.
  - `Interactive logon: Message text/title for users attempting to log on`: Hiển thị **bảng thông báo chào mừng / cảnh báo** khi user chuẩn bị đăng nhập.

---

## CHỦ ĐỀ 4: CHIA SẺ THƯ MỤC & QUYỀN SHARE

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Hãy tưởng tượng ổ cứng máy bạn là một **ngôi nhà**, và việc chia sẻ thư mục (Share) giống như **mở một cửa sổ giao dịch hướng ra ngoài đường**:
- Người ngồi **trong nhà** (**Log on locally**) đi thẳng tới tủ lấy đồ — **không hề đi qua cửa sổ** → **Share permission KHÔNG có tác dụng với người đăng nhập cục bộ!**
- Người **từ ngoài đường đi tới** (**Log on from network**) bắt buộc phải giao dịch qua cửa sổ đó → **Share permission CHỈ có tác dụng với user truy cập qua mạng**.

---

### 2. Kiến thức chi tiết

#### A. Đặc điểm & 3 loại quyền Share Permission
- **Phạm vi tác dụng**: **CHỈ** tác dụng với user **Log on from network** (không áp dụng cho log on locally).
- **Hệ thống tập tin hỗ trợ**: Áp dụng được trên **NTFS, ReFS và FAT32** *(khác với NTFS Permission chỉ có trên NTFS)*.
- **Gồm đúng 3 loại quyền**:
  1. **Read**: Xem tên file/folder, thuộc tính, đọc nội dung dữ liệu và chạy ứng dụng. *(Không được tạo/sửa/xóa)*.
  2. **Change**: Bao gồm mọi quyền của **Read** + thêm/xóa file và folder, chỉnh sửa dữ liệu.
  3. **Full Control**: Bao gồm mọi quyền của **Change** + **thay đổi phân quyền (Change permissions)** và **chiếm quyền sở hữu (Take ownership)**.
- **Giao thức nền tảng**: Windows dùng giao thức **SMB (Server Message Block)** để chia sẻ file và máy in qua mạng.

#### B. Cách cấu hình & Quản lý thư mục chia sẻ
- **Để hiện hộp thoại Advanced Sharing**: Trong *Folder Options*, **bỏ chọn `Use Sharing Wizard (Recommended)`**.
- **Một folder chia sẻ nhiều tên**: **CÓ THỂ**! Trong `Advanced Sharing`, bấm nút **`Add`** để tạo thêm nhiều share name khác nhau trỏ vào cùng 1 thư mục (mỗi share name có thể gán quyền khác nhau!).
- **Lệnh CMD liệt kê tất cả share trên máy**: **`net share`**.
- **Công cụ quản lý đồ họa**: Mở **Computer Management** bằng lệnh **`compmgmt.msc`** → mục **Shared Folders**:
  - **Shares**: Danh sách các thư mục đang chia sẻ.
  - **Sessions**: Cho biết **máy nào / user nào đang kết nối** vào máy mình.
  - **Open Files**: Cho biết **file nào đang bị người dùng mạng mở**.

#### C. Hidden Share, Administrative Share & ABE
- **Chia sẻ ẩn (Hidden Share)**: Có dấu **`$`** ở **cuối tên share** (VD: `BiMat$`).
  - *Ví dụ:* Chia sẻ thư mục với tên `BiMat$` trên `PC01`. Khi `PC02` gõ `\\PC01` sẽ **không thấy `BiMat$` hiện trong danh sách**, nhưng nếu biết tên và gõ trực tiếp **`\\PC01\BiMat$`** thì **vẫn truy cập bình thường**!
- **Administrative Shares** (Share quản trị mặc định do Windows tự tạo ẩn cho Administrator, chương trình và dịch vụ quản lý từ xa):
  - **`C$`**, **`D$`**, ...: Chia sẻ thư mục gốc của từng phân vùng ổ đĩa C, D...
  - **`ADMIN$`**: Chia sẻ thư mục hệ điều hành **`%Systemroot%`** (thường là `C:\Windows`).
- **Access-based Enumeration (ABE)**: Tính năng thông minh giúp **ẩn luôn các thư mục/file mà user không có quyền truy cập** khỏi danh sách hiển thị (đỡ lộ cấu trúc thư mục bí mật của phòng ban khác).

#### D. Map Network Drive (Ánh xạ ổ đĩa mạng)
- **Khái niệm**: Tạo một kết nối trên máy local tới một share folder ở máy xa và **gán cho nó một ký tự ổ đĩa** (VD: `Y:`, `Z:`) để mở tiện như ổ cứng thật.
- **Điều kiện chọn ký tự ổ đĩa**: **Không được trùng** với ký tự ổ đĩa đang dùng trên máy local.
- **Lệnh CMD**:
  ```cmd
  net use Y: \\PC01\BiMat$
  ```

### 3. Mẹo nhớ nhanh & Bẫy hay sai
- **`net share` vs `net use`**:
  - `net share` = xem cái máy mình đang **chia sẻ** ra.
  - `net use` = **dùng** (map) share của máy khác thành ổ đĩa mạng.
- **Đừng nhầm số lượng quyền**: Share có **3 quyền** (`Read`, `Change`, `Full Control`) — KHÔNG có `Modify` (Modify là của NTFS!).

---

## CHỦ ĐỀ 5: GIAO THỨC SMB (SERVER MESSAGE BLOCK)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
SMB là **"ngôn ngữ giao tiếp"** để máy khách (Client) và máy chủ file (Server) nói chuyện khi chia sẻ file & máy in.
Hãy tưởng tượng bạn (Client) đi **mượn sách ở thư viện (Server)**:
1. **`NEGOTIATE`**: Hai bên chào nhau, thống nhất xem nói tiếng Anh hay tiếng Việt, có nói nhỏ (mã hóa) hay nói tắt (nén) không → *thỏa thuận phiên bản (dialect) & tính năng*.
2. **`SESSION_SETUP`**: Bạn đưa thẻ sinh viên cho thủ thư kiểm tra danh tính → *xác thực bằng SPNEGO (ưu tiên Kerberos, không có thì NTLM)*.
3. **`TREE_CONNECT`**: Bạn xin bước vào khu "Kho Sách Tin Học" → *kiểm tra **Share Permission***.
4. **`CREATE`**: Bạn rút 1 cuốn sách cụ thể trên kệ ra đọc → *kiểm tra **NTFS ACL** và cấp **Oplock/Lease** (đánh dấu đang có người mượn)*.
5. **Đóng phiên (đi ra theo thứ tự ngược lại từ trong ra ngoài)**: Đặt sách lại kệ (**`CLOSE`**) → Rời khỏi khu kho sách (**`TREE_DISCONNECT`**) → Ra khỏi cổng thư viện (**`LOGOFF`**).

---

### 2. Kiến thức chi tiết

#### A. Khái niệm, Tên gọi & Cổng mạng (Ports)
- **Tầng & Mô hình**: Giao thức **tầng ứng dụng (Application Layer)**, mô hình **Client/Server (yêu cầu – phản hồi)**.
- **CIFS (Common Internet File System)**: Tên gọi cũ của **SMB 1.0**.
- **Samba**: Bản triển khai giao thức SMB **mã nguồn mở trên Linux/Unix** (giúp Linux chia sẻ file mượt mà với Windows).
- **Bảng cổng mạng SMB (cực kỳ hay thi!)**:

| Kiểu chạy SMB | Cổng (Port) | Ghi nhớ nhanh |
| :--- | :--- | :--- |
| **SMB trực tiếp qua TCP** (mặc định hiện đại) | **TCP 445** | Con số vàng của SMB! |
| **SMB over QUIC** (chạy qua Internet không cần VPN) | **UDP 443** | Giống HTTPS (443) nhưng chạy UDP (QUIC). |
| **SMB qua NetBIOS (NBT)** (kiểu cũ) | **UDP 137, 138 và TCP 139** | Bộ ba cổ điển `137-138-139`. |

#### B. Lịch sử các phiên bản (Dialect) SMB theo Windows
> **Quy tắc thương lượng phiên bản:** Khi 2 máy kết nối, chúng luôn chọn **dialect cao nhất mà CẢ HAI bên cùng hỗ trợ**.
> *Ví dụ:* Windows 11 (tối đa SMB 3.1.1) kết nối Windows Server 2008 R2 (tối đa SMB 2.1) → dùng **SMB 2.1**!

| Dialect | Hệ điều hành đi kèm | Tính năng nổi bật phải thuộc |
| :--- | :--- | :--- |
| **SMB 1.0** | Windows cũ (XP / 2003 trở về trước) | Tên cũ là **CIFS** (lỗi thời, kém an toàn). |
| **SMB 2.0.2** | **Windows Vista / Server 2008** | Thiết kế lại toàn diện, **giảm còn 19 lệnh**, **Durable handle**, ký số **HMAC-SHA256**. |
| **SMB 2.1** | **Windows 7 / Server 2008 R2** | **Leasing**, **Large MTU**, **BranchCache**. |
| **SMB 3.0** | **Windows 8 / Server 2012** | **Mã hóa AES-128-CCM**, **SMB Multichannel**, **SMB Direct**. |
| **SMB 3.0.2** | **Windows 8.1 / Server 2012 R2** | **Cho phép gỡ bỏ SMB1**, cải tiến **Scale-Out File Server**. |
| **SMB 3.1.1** | **Windows 10 / Server 2016 trở lên** | **Pre-authentication integrity (SHA-512)** chống tấn công hạ cấp (downgrade attack). |

#### C. Vòng đời phiên SMB & Các cơ chế tối ưu hiệu năng
1. **Các bước chính của phiên SMB**:
   - **`NEGOTIATE`**: Thỏa thuận **dialect**, khả năng hỗ trợ (signing, encryption, multichannel...), thuật toán mã hóa và nén.
   - **`SESSION_SETUP`**: Xác thực người dùng qua **SPNEGO** (*ưu tiên **Kerberos**, nếu không có thì quay về **NTLM***).
   - **`TREE_CONNECT`**: Kết nối tới Share → kiểm tra **Share Permission**.
   - **`CREATE`**: Mở/tạo tệp → kiểm tra **NTFS ACL** và cấp **Oplock / Lease**.
   - **Kết thúc phiên**: **`CLOSE` → `TREE_DISCONNECT` → `LOGOFF`**.
2. **3 cơ chế tăng tốc của SMB hiện đại**:
   - **Credits**: Giống "phiếu xếp hàng" — server cấp credit cho phép client **gửi nhiều yêu cầu song song mà không làm quá tải server**.
   - **Compounding**: **Gộp nhiều lệnh nhỏ vào trong 1 gói tin duy nhất** để giảm số vòng đi-về (round-trip) trên mạng.
   - **SMB Multichannel**: Sử dụng **nhiều card mạng / nhiều hàng đợi RSS cùng lúc** để vừa **cộng gộp băng thông** (nhanh hơn) vừa **chịu lỗi** (đứt 1 dây mạng vẫn chạy dây kia).

### 3. Mẹo nhớ nhanh & Bẫy hay sai
- **Gắn mốc Windows theo đúng bậc thang**: Vista (`2.0.2`) → Win 7 (`2.1`) → Win 8 (`3.0`) → Win 8.1 (`3.0.2`) → Win 10/11 (`3.1.1`).
- **Phân biệt nơi kiểm tra quyền**: `TREE_CONNECT` kiểm tra **Share**, còn `CREATE` kiểm tra **NTFS**!
- **Thứ tự đóng phiên**: Đóng file (`CLOSE`) → Ngắt kết nối thư mục (`TREE_DISCONNECT`) → Đăng xuất (`LOGOFF`).

---

## CHỦ ĐỀ 6: PHÂN QUYỀN HỆ THỐNG TỆP NTFS (NTFS PERMISSIONS)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Nếu Share Permission là "cửa sổ giao dịch ngoài mặt đường", thì **NTFS Permission** là **ổ khóa gắn trực tiếp trên từng căn phòng và từng ngăn tủ bên trong nhà**:
- Dù bạn đứng trong nhà (**Local**) hay từ ngoài đường đi vào (**Network**), muốn chạm vào đồ trong tủ đều phải có chìa khóa NTFS!
- Mỗi file/thư mục mang theo một "tờ lý lịch bảo mật" gọi là **Security Descriptor**, gồm 3 thứ chính:
  - **Owner**: Ai là chủ sở hữu (chủ nhà thì **LUÔN** có quyền tự thay đổi ổ khóa!).
  - **DACL**: Danh sách ai được vào (`Allow`) và ai bị cấm (`Deny`).
  - **SACL**: Sổ camera giám sát — ghi lại nhật ký ai đã đụng vào file (**Audit**).

---

### 2. Kiến thức chi tiết

#### A. Nơi cấu hình, Lưu trữ & Cấu trúc Security Descriptor
- **Điều kiện hệ thống tệp**: NTFS Permission **CHỈ có trên ổ đĩa định dạng NTFS** (không có trên FAT32, exFAT, CDFS).
- **Nơi cấu hình**: Chuột phải file/folder → `Properties` → **tab `Security`**.
- **Nơi lưu trữ**: Lưu ngay trong **Security Descriptor** của từng file/thư mục.
- **2 danh sách ACL trong Security Descriptor**:
  - **DACL** (*Discretionary Access Control List*): Chứa danh sách các **ACE** để **cấp quyền (`Allow`) hoặc chặn quyền (`Deny`)**.
  - **SACL** (*System Access Control List*): Dùng để cấu hình **kiểm tra truy cập (Audit)** — ghi log ai truy cập thành công/thất bại.
- **Owner (Chủ sở hữu)**:
  - **Mặc định**: Là **người tạo ra đối tượng** (nếu người tạo thuộc nhóm `Administrators`, owner có thể được gán cho nhóm `Administrators`).
  - **Đặc quyền tối thượng**: **Owner luôn có quyền thay đổi permission** trên đối tượng NTFS đó (kể cả khi bị ai đó lỡ Deny!).

#### B. Các nhóm quyền NTFS: Basic (Standard) & Advanced (Special)
NTFS permission chia làm **2 nhóm**: **Basic (Standard) permission** và **Advanced (Special) permission**, với bảng phân quyền gồm **2 cột: `Allow` và `Deny`**.

| Quyền Basic (từ cao xuống thấp) | Bản chất / Thành phần bên trong |
| :--- | :--- |
| **Full Control** *(cao nhất)* | Toàn quyền + **Change permissions** + **Take ownership**. |
| **Modify** | = **`Read & Execute` + `Write` + `Delete`** (đọc, chạy, sửa, xóa — nhưng *không* đổi quyền hay chiếm sở hữu). |
| **Read & Execute** | Đọc + chạy file; **kế thừa xuống cả file và thư mục con**. |
| **List Folder Contents** | Giống `Read & Execute` về quyền, nhưng **CHỈ kế thừa cho thư mục** (không kế thừa xuống file!). |
| **Read** | Gồm 4 special permission: **`Read Data`, `Read Attributes`, `Read Extended Attributes`, `Read Permissions`**. |
| **Write** | Tạo file/thư mục mới, ghi dữ liệu và thuộc tính. |

- **2 Special permission đặc biệt quan trọng**: **`Change permissions`** (thay đổi phân quyền) và **`Take ownership`** (chiếm quyền sở hữu).
- **Trường `Applies to`** (trong *Advanced Security Settings*): Quyết định **phạm vi áp dụng của quyền** (chỉ thư mục này, thư mục con, hay cả file bên trong).

#### C. Cấm tường minh vs. Cấm ngầm định & Quy tắc tổng hợp quyền
- **Cấm tường minh (Deny Explicitly)**: Admin **đánh dấu tích trực tiếp vào cột `Deny`** cho user/group đó.
- **Cấm ngầm định (Deny Implicitly)**: User **không được gán bất kỳ quyền nào cả** (không có tên trong danh sách → mặc nhiên không có quyền).
- **2 quy tắc vàng tính quyền hiệu lực (Effective Permissions)**:
  1. **Quyền `Allow` được CỘNG DỒN** từ user và tất cả các group mà user tham gia.
     - *Ví dụ:* `U1` thuộc `G1 (Allow Read)` và `G2 (Allow Write)` trên folder `DATA` → Quyền hiệu lực của `U1` là **`Read + Write`**.
  2. **`Deny` LUÔN THẮNG `Allow`** (một phiếu cấm phủ quyết mọi phiếu cho phép!).
     - *Ví dụ:* `U1` thuộc `G1 (Allow Read)` và `G2 (Deny Read)` trên folder `DATA` → Quyền hiệu lực của `U1` là **`Deny Read`** (không đọc được!).
- **Cách xem quyền tổng hợp nhanh nhất**: `Properties` → `Security` → `Advanced` → **tab `Effective Permissions`** (hoặc *Effective Access*).

#### D. Tính kế thừa (Inheritance)
- **Khái niệm**: Tự động **sao chép ACL từ thư mục cha xuống các đối tượng con** bên trong.
- **Khi tắt kế thừa (`Disable inheritance`)**, Windows luôn hỏi **2 lựa chọn**:
  1. **`Convert inherited permissions into explicit permissions`**: Biến các quyền đang kế thừa thành quyền gán trực tiếp (giữ nguyên danh sách hiện tại để sửa).
  2. **`Remove all inherited permissions`**: Xóa sạch toàn bộ quyền kế thừa (làm lại từ đầu).
- **Tùy chọn `Replace all child object permission entries with inheritable permission entries from this object`**: **Ép toàn bộ cây thư mục con lấy lại quyền kế thừa từ thư mục hiện tại** (xóa các cấu hình riêng lẻ ở dưới nếu có).

#### E. Quy tắc Copy và Move (Cực kỳ hay ra đề thi!)
> **Mẹo nhớ 1 dòng duy nhất:** **CHỈ DUY NHẤT `Move` trong CÙNG 1 ổ (volume NTFS) là GIỮ NGUYÊN quyền gốc**; **MỌI trường hợp còn lại** (Copy bất kỳ đâu, hay Move sang ổ NTFS khác) đều tạo bản mới nên **KẾ THỪA quyền thư mục đích**!

| Thao tác | Bản chất bên dưới | Quyền NTFS sau thao tác |
| :--- | :--- | :--- |
| **Copy** (cùng hoặc khác volume NTFS) | Tạo một bản sao mới hoàn toàn tại đích | **Kế thừa quyền thư mục đích**, người copy trở thành **Owner**. |
| **Move CÙNG 1 volume NTFS** | Windows chỉ đổi "địa chỉ trỏ tới" (pointer) trong bảng MFT, không tạo file mới | **GIỮ NGUYÊN quyền NTFS gán trực tiếp (explicit)**. |
| **Move KHÁC volume NTFS** | Thực chất là **Copy sang ổ mới + Delete ở ổ cũ** | **Kế thừa quyền thư mục đích**. |
| **Copy từ ổ NTFS sang ổ FAT32** | FAT32 không hỗ trợ NTFS Permission | **MẤT TOÀN BỘ quyền NTFS**. |

---

## CHỦ ĐỀ 7: QUẢN LÝ HẠN NGẠCH & TÀI NGUYÊN LƯU TRỮ (FSRM & NTFS DISK QUOTA)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Khi nhiều nhân viên cùng dùng chung một kho lưu trữ (File Server), rất dễ xảy ra chuyện: ông A tải phim 50GB làm đầy ổ cứng, ông B lưu đầy file `.mp3`, `.exe` rác. Windows có **2 công cụ kiểm soát dung lượng**:
1. **NTFS Disk Quota** *(cơ bản, có sẵn trên mọi ổ NTFS)*: Giống **tính tiền nước theo từng hộ trong cả tòa nhà** — kiểm soát trên **toàn bộ ổ đĩa (Volume)** và tính theo **từng User** (dựa trên ai là *Owner* của file).
2. **FSRM (File Server Resource Manager)** *(chuyên nghiệp, nâng cao trên Windows Server)*: Giống **quản lý kho thông minh** — kiểm soát chi tiết theo **từng Thư mục (Folder)**, chặn được **đuôi file cấm** (`.mp3`, `.mp4`, `.exe`), tự động gửi email cảnh báo, chạy script và xuất báo cáo định kỳ!

---

### 2. Kiến thức chi tiết

#### A. So sánh nhanh NTFS Disk Quota và FSRM
| Tiêu chí | NTFS Disk Quota | FSRM (File Server Resource Manager) |
| :--- | :--- | :--- |
| **Nơi cài / mở** | Có sẵn trên NTFS: `Volume Properties` → **tab `Quota`** | Cài dưới dạng **Role Service** của role **`File Services`** (trên Server 2008 R2) |
| **Phạm vi quản lý** | **Toàn bộ Volume (ổ đĩa)**, theo **từng User** | Chủ yếu ở mức **Thư mục (Folder)** |
| **Cách tính dung lượng** | Dựa trên **quyền sở hữu (Ownership)** của file | Dựa trên dung lượng thực tế trong thư mục |
| **Thông báo khi vượt ngưỡng** | **Chỉ ghi Event log** | **4 hành động**: Gửi **Email**, ghi **Event log**, chạy **Command/Script**, tạo **Báo cáo** |
| **Chặn loại file (`.mp3`, `.exe`...)** | Không có | **Có** (*File Screening*) |

#### B. Chi tiết về FSRM (3 tính năng trụ cột)
1. **Quota Management (Quản lý hạn ngạch thư mục)**:
   - **Hard Quota**: **Chặn cứng** không cho ghi thêm khi vượt giới hạn.
   - **Soft Quota**: **Cho phép vượt giới hạn**, chỉ phát cảnh báo — dùng để **giám sát** thói quen sử dụng.
   - **Auto apply quota** (*Auto Apply Template and Create Quotas on Existing and New Subfolders*): Tự động áp dụng hạn ngạch riêng cho **mỗi thư mục con** bên trong (rất hay dùng cho thư mục chứa **Home Folder** của hàng trăm nhân viên: mỗi nhân viên tự có quota riêng!).
   - **Cấu hình SMTP để gửi Email cảnh báo**: `FSRM` → `Configure Options` → **tab `E-mail Notifications`**.
   - **2 biến (macro) hay dùng trong nội dung thông báo FSRM**:
     - **`[Source Io Owner]`**: Tên **người dùng thực hiện thao tác I/O** gây vượt ngưỡng.
     - **`[Quota Used Percent]`**: **Tỷ lệ % dung lượng quota đã sử dụng**.
2. **File Screening (Sàng lọc / Chặn định dạng tập tin theo phần mở rộng)**:
   - **File Group**: Nhóm các đuôi file, gồm 2 thành phần: **`Files to include`** (danh sách đuôi bị đưa vào nhóm, VD: `*.mp3`, `*.avi`) và **`Files to exclude`** (ngoại lệ cho phép, VD: cho riêng `intro.mp3`).
   - **2 chế độ Screening**:
     - **Active Screening**: **Ngăn không cho lưu** các file thuộc nhóm bị cấm.
     - **Passive Screening**: **Vẫn cho lưu**, nhưng giám sát và gửi thông báo/ghi log.
3. **Storage Reports (Báo cáo lưu trữ)**:
   - **Duplicate Files**: Liệt kê các **tập tin có dấu hiệu trùng lặp** (giúp dọn dẹp dữ liệu thừa).
   - **Least Recently Accessed**: Liệt kê các **tập tin lâu ngày không được truy cập** trong khoảng thời gian đã cấu hình.

#### C. Chi tiết thêm về NTFS Disk Quota
- **Mục `Quota Entries`** (trong tab `Quota` của Volume Properties): Dùng để **đặt mức quota riêng cho từng user cụ thể** (ngoại lệ so với mức chung) và cho phép **Export/Import** danh sách thiết lập quota sang volume khác.

### 3. Mẹo nhớ nhanh & Bẫy hay sai
- **Nhớ cặp đối lập song sinh trong FSRM**:
  - Quota: **Hard** (chặn) vs **Soft** (chỉ báo).
  - Screening: **Active** (chặn) vs **Passive** (chỉ báo).
- **NTFS Disk Quota** chỉ thông báo bằng **Event Log** (KHÔNG tự gửi email hay chạy script như FSRM!).

---

## CHỦ ĐỀ 8: TỔNG QUAN ACTIVE DIRECTORY, DOMAIN, DC & 5 VAI TRÒ FSMO

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
So sánh **Workgroup** và **Domain**:
- **Workgroup** giống **khu nhà trọ tự quản**: Nhà nào tự giữ chìa khóa nhà nấy (mỗi máy quản lý riêng lẻ bằng SAM của mình). 50 máy = phải tạo lại tài khoản ở cả 50 máy!
- **Domain** giống **tập đoàn lớn có Phòng Nhân Sự Trung Tâm**:
  - **Domain**: Khái niệm logic chỉ một nhóm máy tính được **quản lý tập trung**.
  - **Active Directory Service**: Hệ thống quản lý danh bạ tập trung của Microsoft (lưu toàn bộ user, máy tính, nhóm, chính sách...).
  - **Domain Controller (DC)**: Máy chủ đóng vai "Trụ sở Phòng Nhân Sự" — **bắt buộc phải có ít nhất 1 máy DC** mới tạo nên được Domain!
  - **DNS Server**: Giống "Tổng đài tra số điện thoại nội bộ" — không có DNS thì các máy trạm không tìm thấy đường tới DC!
  - **Schema**: Giống **"Mẫu sơ yếu lý lịch chuẩn"** của tập đoàn — quy định được phép có những loại đối tượng nào (User, Computer, Printer...) và mỗi đối tượng có những thuộc tính nào (Họ tên, Email, SĐT...).

---

### 2. Kiến thức chi tiết

#### A. Cấu trúc Logic: Domain – Tree – Forest
- **Single Domain**: Khi chỉ có duy nhất 1 domain đầu tiên (VD: `fit.local`), thì **Domain, Tree và Forest trùng nhau** (là một).
- **Tree (Cây domain)**: Các domain trong cùng một forest thuộc **cùng một Tree** khi chúng **có kế thừa về cách đặt tên** *(VD: `fit.local` và `hcm.fit.local` thuộc cùng 1 Tree; còn `abc.com` nằm cùng Forest nhưng khác Tree)*.
- **Forest (Rừng)**: Tập hợp một hoặc nhiều Tree dùng chung **Schema** và cấu trúc cấu hình.

#### B. Cài đặt Active Directory & Nâng cấp Domain Controller
- **Lệnh cài đặt AD trên Windows Server 2008 R2**: **`dcpromo`** *(Domain Controller Promotion)*.
- **Dịch vụ bắt buộc phải có khi tạo DC**: **DNS Server**.
- **Tùy chọn khi tạo domain đầu tiên** (VD: `fit.local` trong lab): **`Create a new domain in a new forest`**.
- **2 thay đổi quan trọng sau khi một máy được nâng cấp thành DC**:
  1. Mục **Local Users and Groups biến mất** khỏi Server Manager (máy DC không dùng SAM cục bộ nữa mà dùng cơ sở dữ liệu AD `NTDS.dit`).
  2. Mặc định, **Domain User KHÔNG có quyền `Log on locally` trên máy DC** (vì DC là "trái tim" hệ thống, chỉ quản trị viên mới được ngồi trực tiếp lên đó!).

#### C. Quy trình Join Domain (Đưa máy trạm gia nhập Domain)
1. **Điều kiện tiên quyết về mạng**: Trên máy client muốn join domain, **Preferred DNS phải trỏ về địa chỉ IP của máy làm DNS của Domain** (thường chính là máy DC).
2. **Hoàn tất join**: Sau khi join domain thành công, Windows bắt buộc yêu cầu **Restart** máy client.
3. **2 cơ chế mặc định cần nhớ**:
   - Mặc định, **một Domain User thường** có thể join tối đa **10 máy tính** vào domain.
   - Sau khi máy client join domain, nhóm **`Domain Admins`** sẽ **tự động được thêm vào nhóm `Administrators` cục bộ** của máy trạm đó (nhờ vậy Admin domain toàn quyền quản trị mọi máy nhân viên).

#### D. 5 Vai trò FSMO (Flexible Single Master Operations)
Trong Active Directory, nhiều DC có thể đồng bộ qua lại (multi-master), nhưng có **5 công việc nhạy cảm** không thể để 2 DC làm cùng lúc kẻo xung đột → phải giao độc quyền cho **1 DC duy nhất giữ từng vai trò**. Đó là **5 vai trò FSMO**, chia thành **2 nhóm phạm vi**:

> **Mẹo nhớ siêu tốc (Quy tắc 2 – 3):**
> - **2 vai trò toàn FOREST (chỉ có 1 duy nhất trong cả tập đoàn):** **S – D** (*"Sếp Đầu"*: **S**chema Master & **D**omain Naming Master).
> - **3 vai trò theo từng DOMAIN (mỗi công ty con có 1 bộ riêng):** **R – P – I** (*"Rất Phổ biến Ít quên"*: **R**ID Master, **P**DC Emulator, **I**nfrastructure Master).

| Phạm vi | Vai trò FSMO | Nhiệm vụ cốt lõi (Ví dụ dễ nhớ) |
| :--- | :--- | :--- |
| **Forest** *(Toàn rừng)* | 1. **Schema Master** | DC **duy nhất được phép sửa Schema** (sửa mẫu sơ yếu lý lịch chung của cả tập đoàn). |
| **Forest** *(Toàn rừng)* | 2. **Domain Naming Master** | Điều phối việc **thêm / xóa Domain** trong Forest (như phòng đăng ký kinh doanh mở/đóng công ty con). |
| **Domain** *(Mỗi domain)* | 3. **RID Master** | **Cấp phát từng khối RID** cho các DC trong domain để chúng tạo **SID** không bao giờ bị trùng (như cục cấp dải số CCCD cho các quận). |
| **Domain** *(Mỗi domain)* | 4. **PDC Emulator** | **Nguồn đồng bộ thời gian chuẩn** của domain (cũng xử lý đổi mật khẩu khẩn cấp, khóa tài khoản & chỉnh sửa GPO). |
| **Domain** *(Mỗi domain)* | 5. **Infrastructure Master** | **Cập nhật tham chiếu đối tượng liên domain** (như DN, SID khi user ở domain A đổi tên/di chuyển mà đang nằm trong group ở domain B). |

---

## CHỦ ĐỀ 9: QUẢN TRỊ ĐỐI TƯỢNG AD (ADUC, OU, PROFILE, ỦY QUYỀN & RSAT)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Khi công ty đã xây xong trụ sở Active Directory (Chủ đề 8), công việc hàng ngày của Admin là mở tủ hồ sơ **ADUC (`Active Directory Users and Computers`)** để sắp xếp nhân sự:
- **OU (Organizational Unit)** = **Các ngăn tủ theo phòng ban / chi nhánh** (VD: OU `saigon`, OU `NhanSu`). Chia OU để dễ **gán chính sách GPO riêng** và dễ **ủy quyền (Delegate Control)** cho trưởng chi nhánh tự quản lý nhân viên của mình!
- **User Template** = **Mẫu hồ sơ điền sẵn** (để sẵn phòng ban, thư mục làm việc, nhóm quyền... rồi khóa lại không cho ai dùng; khi tuyển nhân viên mới chỉ việc **Copy** ra cực nhanh!).
- **Roaming Profile** = **Chiếc ba-lô đựng bàn làm việc đi theo bạn**: dù sáng ngồi máy `PC02`, chiều ngồi máy `PC03`, mở lên vẫn thấy y nguyên hình nền, file Desktop của mình vì nó được lưu trên Server!
- **RSAT** = **Bộ điều khiển từ xa (Remote)** cài trên máy tính cá nhân của Admin (VD: Windows 7) để ngồi tại bàn mình vẫn tạo user trên DC mà không cần chạy vào phòng máy chủ!

---

### 2. Kiến thức chi tiết

#### A. Công cụ ADUC & Quản lý OU (Organizational Unit)
- **Công cụ tạo Domain User, Domain Group, OU**: **Active Directory Users and Computers (ADUC)** (lệnh Run: `dsa.msc`).
- **OU** = **Organizational Unit** (Đơn vị tổ chức).
  - **Tạo OU**: Chuột phải vào Domain → **`New` → `Organizational Unit`**.
  - **Xóa OU**: Mặc định Windows bật tính năng bảo vệ chống xóa nhầm! Muốn xóa OU phải làm 2 bước:
    1. Bật **`View` → `Advanced Features`** trong ADUC.
    2. Mở `Properties` của OU → **tab `Object`** → bỏ chọn **`Protect object from accidental deletion`**, rồi mới xóa được.
- **Xem `Attribute Editor`** (chỉnh thuộc tính sâu của đối tượng AD): Cũng cần bật **`View` → `Advanced Features`** trong ADUC!
  - Thuộc tính lưu đường dẫn **Home Folder**: **`homeDirectory`**.
  - Thuộc tính lưu đường dẫn **Roaming Profile**: **`profilePath`**.

#### B. Profile người dùng (Local vs. Roaming) & Home Folder
- **Nơi cấu hình Home Folder và Roaming Profile**: Mở `Properties` của User → **tab `Profile`**.
- **So sánh Local Profile vs. Roaming Profile**:
  - **Local Profile**: Chỉ tồn tại cục bộ **trên đúng máy mà user đăng nhập** (sang máy khác phải tạo profile mới).
  - **Roaming Profile**: Được **lưu trữ trên Server** và **tự động đi theo user** khi user đăng nhập ở bất kỳ máy trạm nào trong domain.
  - *Lưu ý bài lab:* Thư mục share `Profiles` chứa Roaming Profile được cấp Share Permission là **`Everyone - Full Control`** *(sau đó kiểm soát bảo mật từng thư mục con bằng NTFS)*.
- **Home Folder & Biến `%username%`**:
  - Đường dẫn mẫu: `\\PC01\Homes\%username%`.
  - Biến **`%username%`** tự động được thay bằng **tên đăng nhập của user** (VD: `u1`).
  - *Ví dụ tình huống:* Khi cấu hình `Connect Z:` tới `\\PC01\Homes\%username%`, lúc `U1` đăng nhập tại `PC02`, trong Computer sẽ tự động xuất hiện **ổ đĩa mạng `Z:` trỏ thẳng tới thư mục riêng `U1` trên server**!

#### C. Quản lý User hàng loạt, Group Scope, Logon Hours & User Template
- **Group Scope phổ biến trong lab** (như tạo group `NhanSu`): **`Global`**.
- **Giới hạn khung giờ đăng nhập (`Logon Hours`)**: Mở `Properties` user → **tab `Account`** → bấm nút **`Logon Hours`**.
  - *Mẹo cực tiện:* **CÓ THỂ** chỉnh `Logon Hours` cho **nhiều user cùng lúc** bằng cách giữ `Ctrl` chọn nhiều user → `Properties` → tab `Account`.
- **User Template (Tài khoản mẫu)**:
  - Cách dùng: Tạo một user mẫu (VD: `NS1`), cấu hình sẵn các thuộc tính chung và **đặt trạng thái `Account is disabled`** *(mục đích: **để không ai có thể đăng nhập bằng tài khoản mẫu** này!)*.
  - Khi **Copy** `NS1` thành `NS2`, những thuộc tính chung được **giữ lại** gồm: **Group membership (nhóm tham gia), Roaming Profile và Home Folder**. *(Những thứ riêng tư như Password, SID, Tên đăng nhập sẽ KHÔNG sao chép theo!)*.
- **Tab `Managed By` của Group**: Khi chọn quản lý và tích **`Manager can update membership list`**, user quản lý đó được quyền **thêm/bớt thành viên của chính group đó** (không cần là Domain Admin!).

#### D. Ủy quyền quản trị trên OU (`Delegate Control`)
- **Mục đích**: Ủy quyền cho một user/group thường thực hiện các tác vụ quản trị cụ thể **chỉ trong phạm vi OU đó** (VD: giao trưởng chi nhánh Sài Gòn tự tạo/reset mật khẩu cho nhân viên ở OU `saigon`).
- **Ví dụ tình huống thi**: Sau khi ủy quyền *"Create, delete and manage user accounts"* cho `U1` trên **OU `saigon`**, hỏi `U1` có tạo được user trong container `Users` mặc định không?
  → **KHÔNG!** Quyền ủy quyền chỉ có hiệu lực bên trong **OU `saigon`**.
- **Cách tước (thu hồi) quyền đã ủy quyền của `U1` trên OU `saigon`**: Mở `Properties` của OU `saigon` → **tab `Security`** → chọn `U1` → bấm **`Remove`**. *(Bật Advanced Features nếu chưa thấy tab Security)*.

#### E. Quản trị từ xa bằng RSAT
- **RSAT** = **Remote Server Administration Tools** — bộ công cụ quản trị server cài trên máy client (như Windows 7/10/11).
- **Bước bắt buộc sau khi chạy gói cài RSAT trên Windows 7**: Phải vào **`Control Panel` → `Turn Windows features on or off`** và tích chọn các công cụ quản trị muốn dùng (như AD DS Tools).
- **Ví dụ thực tế**: Trên máy client `PC02` đã cài RSAT, đăng nhập bằng `fit\Administrator` rồi mở ADUC tạo user `U2` → **`U2` xuất hiện ngay trong ADUC trên DC** (vì RSAT kết nối trực tiếp vào cơ sở dữ liệu AD của DC, không phải tạo local!).

---

## CHỦ ĐỀ 10: CHÍNH SÁCH NHÓM TRÊN DOMAIN (DOMAIN GPO & GPMC)

### 1. Hiểu bản chất trong 30 giây (Ví dụ đời thực)
Nếu Local Policy (Chủ đề 2) là tờ nội quy đi dán tay vào từng chiếc máy tính, thì **Domain GPO** là **hệ thống ban hành thông tư tập trung của Tập đoàn**:
- Bạn soạn một bản thông tư (**GPO – Group Policy Object**) trong bảng điều khiển **GPMC (`gpmc.msc`)**.
- Thông tư soạn xong nằm trong kho chưa có tác dụng gì cả — bạn phải **dán nó lên một đơn vị** (**Link GPO** vào Domain hoặc OU) thì máy/người trong đơn vị đó mới bị áp dụng!
- Nếu chi nhánh con muốn "từ chối nhận thông tư của cấp trên" → bật **`Block Inheritance`** (biểu tượng **dấu chấm than `!`**).
- Nhưng nếu Tổng Giám Đốc đóng dấu **"BẮT BUỘC THI HÀNH"** (**`Enforced`**) lên thông tư cấp trên → **đè bẹp cả `Block Inheritance`**, chi nhánh con vẫn phải tuân theo!

---

### 2. Kiến thức chi tiết

#### A. Công cụ, Khái niệm & 2 GPO mặc định
- **Công cụ quản lý Group Policy trên Domain**: **Group Policy Management** — lệnh Run: **`gpmc.msc`**.
- **GPO** = **Group Policy Object**.
- **2 cách áp dụng GPO vào một OU**:
  - Đã tạo GPO sẵn trong *Group Policy Objects*: chuột phải OU → **`Link an Existing GPO...`**
  - Muốn vừa tạo mới vừa gán ngay vào OU: chuột phải OU → **`Create a GPO in this domain, and Link it here...`**
- **GPO mặc định link vào toàn Domain**: **`Default Domain Policy`**.
  - *Lưu ý bài lab:* **Password Policy của toàn Domain** phải được chỉnh trong **`Default Domain Policy`** (không chỉnh ở OU con hay Local Policy của client!).

#### B. Nơi lưu trữ vật lý của GPO trên Domain Controller
- **Thư mục lưu file GPO trên DC**:
  ```
  C:\Windows\SYSVOL\sysvol\<tên domain>\Policies
  ```
- **Tên thư mục của từng GPO trong `SYSVOL`**: Đặt theo **Unique ID (GUID)** của GPO đó (dạng `{31B2F340-...}`).
  - Xem Unique ID (GUID) ở đâu? Trong GPMC, chọn GPO → **tab `Details`**.
- **File lưu các thiết lập Administrative Templates** (như của User Configuration): file **`Registry.pol`**.

#### C. Kế thừa, Chặn kế thừa, Cưỡng chế & Thứ tự ưu tiên (Rất hay thi!)
| Cơ chế / Khái niệm | Bản chất & Dấu hiệu nhận biết |
| :--- | :--- |
| **Block Inheritance** *(bật trên OU)* | **Chặn OU** không nhận các GPO kế thừa từ cấp trên (Site, Domain, OU cha).<br>Biểu tượng nhận biết trong GPMC: **Dấu chấm than (`!`)**. |
| **Enforced** *(bật trên GPO Link)* | **Bắt buộc GPO áp dụng xuống**, **vượt qua (thắng) `Block Inheritance`** và không bị GPO cấp dưới ghi đè. |
| **Link Order** *(nhiều GPO trong cùng 1 OU, không Enforce)* | **Link Order càng NHỎ → Độ ưu tiên càng CAO** (`Link Order = 1` là "hạng nhất", thắng số 2, 3...). |
| **Cột `Precedence`** *(trong tab `Group Policy Inheritance`)* | Giống Link Order: **Giá trị càng NHỎ → Độ ưu tiên càng CAO** (`Precedence = 1` là quyền lực cao nhất!). |
| **Security Filtering** | Quyết định đối tượng nào được áp dụng GPO. Mặc định GPO mới luôn chứa nhóm **`Authenticated Users`**. |

> **Ví dụ dễ nhớ về Link Order / Precedence:**
> Hãy coi nó như **Bảng xếp hạng huy chương**: Hạng **1** luôn đứng trên hạng **2**, hạng **3**! Vì vậy khi có xung đột giữa GPO hạng 1 và GPO hạng 2, **GPO số 1 luôn thắng**!

#### D. Các công cụ & Tính năng tối ưu trong GPMC
- **Tab `Settings` của GPO**: Xem **báo cáo tổng hợp tất cả các setting đã cấu hình** bên trong GPO đó (rất tiện để kiểm tra nhanh mà không cần bấm Edit đi tìm từng nhánh).
- **Group Policy Modeling Wizard**: **Mô phỏng trước** xem tổ hợp các policy nào sẽ được áp lên một user/computer cụ thể tại một vị trí trong AD (dùng để kiểm thử trước khi triển khai thật).
- **Item-level targeting**: Là tính năng cực mạnh của thành phần **`Preferences`** trong GPO (cho phép lọc siêu chi tiết, VD: chỉ map ổ đĩa nếu máy là laptop, hoặc thuộc dải IP cụ thể...).
- **Tối ưu tốc độ xử lý GPO**: Nếu một GPO **chỉ dùng phần `User Configuration`** (không cấu hình gì bên Computer), ta vào tab `Details` đặt **GPO Status = `Computer Configuration settings disabled`** để máy tính bỏ qua nhánh rỗng, đăng nhập nhanh hơn!

---

## PHỤ LỤC: BẢNG TRA CỨU NHANH (CHEAT SHEET TỔNG HỢP)

### 1. Tất cả Lệnh (Run / CMD) phải thuộc lòng
| Lệnh | Công dụng |
| :--- | :--- |
| `lusrmgr.msc` | Mở **Local Users and Groups** (quản lý user/group cục bộ) |
| `control userpasswords2` | Cấu hình **tự động đăng nhập** (Auto Logon) trong lab |
| `gpedit.msc` | Mở **Local Group Policy Editor** *(không có trên Windows Home)* |
| `secpol.msc` | Mở **Local Security Policy** (Password, Lockout, User Rights, Security Options) |
| `gpupdate /force` | **Ép cập nhật ngay** các thay đổi Group Policy |
| `compmgmt.msc` | Mở **Computer Management** (có Shared Folders: Shares, Sessions, Open Files) |
| `net share` | Liệt kê các thư mục đang **chia sẻ** trên máy |
| `net use Y: \\PC01\BiMat$` | **Map Network Drive** gán share thành ổ đĩa `Y:` |
| `dcpromo` | Cài đặt **Active Directory / nâng cấp DC** (Windows Server 2008 R2) |
| `dsa.msc` | Mở **Active Directory Users and Computers (ADUC)** |
| `gpmc.msc` | Mở **Group Policy Management** (quản lý GPO trên Domain) |

### 2. Các Đường dẫn & File hệ thống quan trọng
| Thành phần | Đường dẫn / Tên file |
| :--- | :--- |
| File **SAM** (lưu local users) | `C:\Windows\system32\config` |
| File **`lsass.exe`** hợp lệ | `C:\Windows\System32\lsass.exe` |
| Share quản trị **`ADMIN$`** | Trỏ tới `%Systemroot%` (`C:\Windows`) |
| Thư mục chứa **GPO** trên DC | `C:\Windows\SYSVOL\sysvol\<tên domain>\Policies\<GUID>` |
| File lưu Administrative Templates trong GPO | `Registry.pol` |

### 3. Các Con số & Cổng mạng "Vàng" cần nhớ
| Hạng mục | Con số chính xác |
| :--- | :--- |
| **Số trạng thái Policy** | **3** (`Enabled`, `Disabled`, `Not Configured`) |
| **Password Complexity** | Ít nhất **3 / 4 nhóm ký tự**; không chứa tên tài khoản quá **2 ký tự liên tiếp** |
| **Enforce password history** (khuyến nghị lab) | **24** mật khẩu |
| **Maximum password age** (khuyến nghị lab) | **42** ngày |
| **Account lockout duration** | Hợp lệ **0 – 99.999 phút** (`0` = khóa tới khi Admin mở tay!) |
| **Ràng buộc Lockout** | `Reset counter` **≤** `Lockout duration` |
| **Số loại quyền Share** | **3** (`Read`, `Change`, `Full Control`) |
| **Cổng SMB** | Trực tiếp TCP: **445** · SMB over QUIC: **UDP 443** · NetBIOS: **UDP 137, 138 & TCP 139** |
| **Số lệnh SMB 2.0.2** | Giảm còn **19 lệnh** |
| **Giới hạn join domain của 1 Domain User** | Tối đa **10 máy** |
| **Số vai trò FSMO** | **5** (**2 Forest**: Schema, Domain Naming · **3 Domain**: RID, PDC Emulator, Infrastructure) |

### 4. Những "Cặp đôi dễ nhầm" chốt hạ điểm 10
1. **`Account lockout threshold = 0`** (TẮT khóa) **≠** **`Account lockout duration = 0`** (KHÓA VĨNH VIỄN chờ Admin mở).
2. **`Switch user`** (giữ nguyên phiên) **≠** **`Log off`** (đóng phiên).
3. **Share Permission** (chỉ áp dụng qua **Network**, hỗ trợ NTFS/ReFS/FAT32, 3 quyền) **≠** **NTFS Permission** (áp dụng cả **Local & Network**, chỉ NTFS).
4. **`TREE_CONNECT`** kiểm tra **Share Permission** **≠** **`CREATE`** kiểm tra **NTFS ACL**.
5. **`List Folder Contents`** (chỉ kế thừa **thư mục**) **≠** **`Read & Execute`** (kế thừa **cả file & thư mục**).
6. **Move cùng volume NTFS** (giữ nguyên explicit permission) **≠** **Copy / Move khác volume** (kế thừa quyền đích).
7. **NTFS Disk Quota** (theo **Volume + User/Ownership**, chỉ ghi Event Log) **≠** **FSRM** (theo **Folder**, có File Screening, gửi Email/Script/Report/Event Log).
8. **`Link Order` / `Precedence`**: Số **càng nhỏ** → Ưu tiên **càng cao**!
