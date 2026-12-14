// Verified Visual Knowledge Maps, Analogy Anchors, Flows & Cheat Sheet
// Derived directly from docs/Kien_Thuc_On_Tap_Windows_Server_AD.md
window.STUDY_KNOWLEDGE = {
  globalCheat: {
    commands: [
      { cmd: "lusrmgr.msc", desc: "Local Users & Groups (quản lý user/group cục bộ)", topic: 1 },
      { cmd: "control userpasswords2", desc: "Cấu hình tự động đăng nhập (Auto Logon)", topic: 1 },
      { cmd: "gpedit.msc", desc: "Local Group Policy Editor (KHÔNG có trên bản Home)", topic: 2 },
      { cmd: "secpol.msc", desc: "Local Security Policy (Password, Lockout, User Rights)", topic: 3 },
      { cmd: "gpupdate /force", desc: "Ép cập nhật ngay thay đổi Group Policy", topic: 2 },
      { cmd: "compmgmt.msc", desc: "Computer Management → Shared Folders (Shares / Sessions / Open Files)", topic: 4 },
      { cmd: "net share", desc: "Liệt kê các thư mục đang chia sẻ trên máy mình", topic: 4 },
      { cmd: "net use Y: \\\\PC01\\BiMat$", desc: "Map Network Drive gán share máy khác thành ổ Y:", topic: 4 },
      { cmd: "dcpromo", desc: "Cài đặt Active Directory & nâng cấp DC (Server 2008 R2)", topic: 8 },
      { cmd: "dsa.msc", desc: "Active Directory Users and Computers (ADUC)", topic: 9 },
      { cmd: "gpmc.msc", desc: "Group Policy Management (quản lý GPO trên Domain)", topic: 10 }
    ],
    goldenNumbers: [
      { value: "3", label: "Trạng thái Policy", sub: "Enabled · Disabled · Not Configured", topic: 2 },
      { value: "3 / 4", label: "Password Complexity", sub: "3/4 nhóm ký tự · Không trùng tên >2 ký tự", topic: 3 },
      { value: "24 & 42", label: "History & Max Age", sub: "Nhớ 24 mật khẩu cũ · Đổi sau 42 ngày", topic: 3 },
      { value: "0–99.999", label: "Lockout Duration", sub: "Phút · Riêng 0 = Khóa VĨNH VIỄN chờ Admin", topic: 3 },
      { value: "TCP 445", label: "Cổng SMB trực tiếp", sub: "QUIC = UDP 443 · NetBIOS = 137-139", topic: 5 },
      { value: "19 lệnh", label: "SMB 2.0.2 (Vista)", sub: "Giảm mạnh số lệnh · Thêm Durable handle", topic: 5 },
      { value: "3 quyền", label: "Share Permission", sub: "Read · Change · Full Control (không có Modify)", topic: 4 },
      { value: "10 máy", label: "Join Domain mặc định", sub: "1 Domain User thường join tối đa 10 máy", topic: 8 },
      { value: "5 FSMO", label: "2 Forest + 3 Domain", sub: "Forest: Schema, Domain Naming · Domain: RID, PDC, Infra", topic: 8 }
    ],
    paths: [
      { name: "File SAM (Local Users)", path: "C:\\Windows\\system32\\config", note: "Chữ config — KHÔNG phải SYSVOL hay INF" },
      { name: "Tiến trình LSASS hợp lệ", path: "C:\\Windows\\System32\\lsass.exe", note: "Chạy quyền SYSTEM · Tắt là Restart máy ngay" },
      { name: "Share quản trị ADMIN$", path: "%Systemroot% (C:\\Windows)", note: "Share ẩn hệ thống, C$ trỏ ổ C:" },
      { name: "Kho GPO trên DC", path: "C:\\Windows\\SYSVOL\\sysvol\\<domain>\\Policies\\<GUID>", note: "Lưu Administrative Templates trong Registry.pol" }
    ],
    traps: [
      {
        title: "Lockout = 0: Hai thái cực trái ngược!",
        leftLabel: "Threshold = 0",
        leftText: "TẮT tính năng khóa (sai mấy lần cũng không khóa)",
        rightLabel: "Duration = 0",
        rightText: "KHÓA VĨNH VIỄN cho tới khi Admin mở khóa tay",
        topic: 3
      },
      {
        title: "Chuyển phiên trong Ctrl+Alt+Del",
        leftLabel: "Switch user",
        leftText: "GIỮ NGUYÊN chương trình & phiên đang mở",
        rightLabel: "Log off",
        rightText: "ĐÓNG SẠCH toàn bộ chương trình & thoát phiên",
        topic: 1
      },
      {
        title: "Phạm vi Share vs. NTFS Permission",
        leftLabel: "Share Permission",
        leftText: "CHỈ qua Network · Chạy trên NTFS/ReFS/FAT32 · 3 quyền",
        rightLabel: "NTFS Permission",
        rightText: "Cả Local & Network · CHỈ NTFS · Tab Security",
        topic: 4
      },
      {
        title: "Nơi kiểm tra quyền trong SMB",
        leftLabel: "TREE_CONNECT",
        leftText: "Vào thư mục share → Kiểm tra Share Permission",
        rightLabel: "CREATE",
        rightText: "Mở/tạo file cụ thể → Kiểm tra NTFS ACL & Oplock",
        topic: 5
      },
      {
        title: "Hai quyền đọc NTFS dễ nhầm nhất",
        leftLabel: "List Folder Contents",
        leftText: "CHỈ kế thừa cho THƯ MỤC (không xuống file)",
        rightLabel: "Read & Execute",
        rightText: "Kế thừa cho CẢ FILE và THƯ MỤC",
        topic: 6
      },
      {
        title: "Quy tắc Copy & Move trên NTFS",
        leftLabel: "Move CÙNG ổ NTFS",
        leftText: "DUY NHẤT trường hợp GIỮ NGUYÊN quyền explicit",
        rightLabel: "Copy / Move KHÁC ổ",
        rightText: "Tạo bản mới → KẾ THỪA quyền thư mục đích",
        topic: 6
      },
      {
        title: "Quản lý dung lượng: Disk Quota vs. FSRM",
        leftLabel: "NTFS Disk Quota",
        leftText: "Mức Volume + theo Owner · CHỈ ghi Event Log",
        rightLabel: "FSRM",
        rightText: "Mức Folder · Có File Screening · Email/Event/Script/Report",
        topic: 7
      },
      {
        title: "Thứ tự ưu tiên GPO (Link Order / Precedence)",
        leftLabel: "Số CÀNG NHỎ (1, 2...)",
        leftText: "Ưu tiên CÀNG CAO (Hạng 1 luôn thắng hạng 2!)",
        rightLabel: "Block Inheritance (!)",
        rightText: "Chặn cấp trên — NHƯNG bị Enforced đè bẹp!",
        topic: 10
      }
    ]
  },

  topics: {
    1: {
      analogyTitle: "Hình dung trong 30 giây: Máy Windows = Tòa chung cư riêng lẻ",
      analogyBullets: [
        { key: "User Account", text: "Thẻ cư dân — tối thiểu gồm Username (không phân biệt hoa/thường) + Password (CÓ phân biệt hoa/thường)." },
        { key: "SID", text: "Số CCCD duy nhất. Đổi tên tinnt → teacher thì SID KHÔNG đổi → quyền NTFS vẫn giữ nguyên!" },
        { key: "File SAM", text: "Sổ hộ khẩu cất trong C:\\Windows\\system32\\config — Local user chỉ có giá trị trên đúng máy đó." },
        { key: "LSASS (lsass.exe)", text: "Chú bảo vệ gác cổng (quyền SYSTEM): băm password → so với SAM → phát Access Token." }
      ],
      flowTitle: "Luồng xác thực mạng Classic (3 bước không được đảo thứ tự!)",
      flowSteps: [
        "1. Thử Current User (đang đăng nhập máy gọi)",
        "2. Thử tài khoản Guest trên máy đích",
        "3. Hiện hộp thoại nhập Username / Password"
      ],
      facts: [
        { k: "Built-in Accounts", v: "Administrator & Guest → KHÔNG thể xóa, chỉ Disable (Admin vẫn vào được Safe Mode!)." },
        { k: "Tài khoản SYSTEM", v: "Nội bộ Windows, nhiều tình huống quyền CAO HƠN cả Administrator." },
        { k: "Tạo Local User mới", v: "Mặc định tự thuộc nhóm Users · Quản lý bằng lusrmgr.msc · Auto logon: control userpasswords2." },
        { k: "Đường dẫn UNC", v: "\\\\<Tên_máy hoặc IP>\\<Share_name> (phải 2 dấu gạch ngược \\\\ ở đầu)." }
      ],
      traps: [
        "Tắt cưỡng bức lsass.exe → Windows RESTART ngay lập tức (KHÔNG phải chỉ Log off!).",
        "LSASS làm xác thực, tạo Access Token, Security Log — KHÔNG làm nhiệm vụ chia sẻ file SMB.",
        "Classic mạng luôn thử Guest TRƯỚC KHI hiện hộp thoại hỏi mật khẩu."
      ]
    },
    2: {
      analogyTitle: "Hình dung trong 30 giây: Local Policy = Bảng nội quy dán riêng 1 máy",
      analogyBullets: [
        { key: "Công tắc 3 nấc", text: "Not Configured (mặc định) · Enabled (BẬT quy định) · Disabled (TẮT quy định)." },
        { key: "Computer Config", text: "Áp cho cả máy tính (bất kể ai ngồi) → tự có hiệu lực sau khi Restart máy." },
        { key: "User Config", text: "Áp cho người dùng (đi theo người) → tự có hiệu lực sau khi Log off rồi Log on lại." },
        { key: "Ép cập nhật ngay", text: "Chạy lệnh gpupdate /force để không phải chờ Restart/Log off." }
      ],
      flowTitle: "Thứ tự áp dụng mặc định: LSDOU (Lúc Sáng Đi Ô-tô · Cấp SAU ghi đè cấp TRƯỚC)",
      flowSteps: [
        "L · Local",
        "S · Site",
        "D · Domain",
        "OU · Organizational Unit (Mạnh nhất)"
      ],
      facts: [
        { k: "Cách mở gpedit.msc", v: "Win+R gõ gpedit.msc hoặc mmc → Add/Remove Snap-in → Group Policy Object Editor." },
        { k: "Bản KHÔNG hỗ trợ", v: "Các bản Windows Home (VD: Windows 7 Home) KHÔNG có gpedit.msc." },
        { k: "Nhánh User hay thi", v: "Prohibit Control Panel · Hide Desktop icons · Remove Change Password (Ctrl+Alt+Del)." },
        { k: "Nhánh Computer hay thi", v: "Display Shutdown Event Tracker (System) · Turn off Autoplay (chọn Enabled + All drives)." }
      ],
      traps: [
        "Cẩn thận tên phủ định: 'Prohibit access to Control Panel' chọn Enabled nghĩa là CẤM mở!",
        "3 trạng thái là Enabled / Disabled / Not Configured — KHÔNG phải Allow / Deny (của NTFS/Share)."
      ]
    },
    3: {
      analogyTitle: "Hình dung trong 30 giây: secpol.msc = Phòng An ninh & Bảo vệ",
      analogyBullets: [
        { key: "Password Policy", text: "Độ phức tạp 3/4 nhóm ký tự, KHÔNG trùng username >2 ký tự liên tiếp. History = 24, Max Age = 42 ngày." },
        { key: "Min Password Age", text: "Ép giữ mật khẩu tối thiểu N ngày để chặn chiêu đổi liên tục nhiều lần lách Enforce password history!" },
        { key: "Account Lockout", text: "Chống tấn công Brute-force / từ điển · Ràng buộc bắt buộc: Reset counter ≤ Lockout duration." },
        { key: "Local Policies", text: "User Rights Assignment (chỉnh giờ, tắt máy, RDP) & Security Options (Ctrl+Alt+Del, bảng cảnh báo logon)." }
      ],
      flowTitle: "Cặp bẫy kinh điển: Threshold = 0 vs. Duration = 0",
      flowSteps: [
        "Threshold = 0 → TẮT khóa (không thèm khóa)",
        "Duration = 0 → KHÓA VĨNH VIỄN (chờ Admin mở tay)",
        "Reset counter ≤ Duration (luôn nhỏ hơn hoặc bằng)"
      ],
      facts: [
        { k: "Mặc định Win Server", v: "Complexity = Enabled → đặt mật khẩu '123' sẽ bị báo lỗi ngay." },
        { k: "History = 0 / Max Age = 0", v: "History=0: không nhớ pass cũ · Max Age=0: mật khẩu KHÔNG bao giờ hết hạn." },
        { k: "Khoảng Duration", v: "Hợp lệ từ 0 đến 99.999 phút." },
        { k: "User Rights hay thi", v: "Change the system time · Shut down the system · Allow log on through Remote Desktop Services." }
      ],
      traps: [
        "Đừng nhầm Threshold=0 (TẮT khóa) với Duration=0 (KHÓA MÃI chờ Admin mở)!",
        "Ví dụ Complexity: không chứa >2 ký tự liên tiếp của username nghĩa là trùng từ 3 ký tự liên tiếp là BỊ CHẶN."
      ]
    },
    4: {
      analogyTitle: "Hình dung trong 30 giây: Share = Cửa sổ giao dịch hướng ra ngoài đường",
      analogyBullets: [
        { key: "CHỈ qua Network", text: "Người ngồi trong nhà (Log on locally) không đi qua cửa sổ → Share Permission KHÔNG tác dụng với Local!" },
        { key: "Hỗ trợ đa FS", text: "Chạy được trên cả NTFS, ReFS và FAT32 (khác NTFS Permission chỉ chạy trên NTFS)." },
        { key: "Đúng 3 quyền", text: "Read (đọc/chạy) → Change (thêm/sửa/xóa) → Full Control (+ đổi quyền & chiếm sở hữu)." },
        { key: "Hidden & Admin Share", text: "Thêm dấu $ cuối tên (BiMat$) để ẩn khỏi danh sách duyệt · ADMIN$ trỏ vào %Systemroot%." }
      ],
      flowTitle: "Phân biệt 3 công cụ quản lý Share",
      flowSteps: [
        "net share → Xem share máy MÌNH",
        "net use Y: \\\\PC01\\Share → Map ổ đĩa mạng",
        "compmgmt.msc → Shares / Sessions / Open Files"
      ],
      facts: [
        { k: "Bật Advanced Sharing", v: "Bỏ chọn 'Use Sharing Wizard (Recommended)' trong Folder Options." },
        { k: "1 folder nhiều share?", v: "CÓ THỂ! Bấm Add trong Advanced Sharing để tạo nhiều tên share với quyền khác nhau." },
        { k: "ABE (Access-based Enum)", v: "Tự động ẨN các thư mục/file mà user không có quyền khỏi danh sách nhìn thấy." },
        { k: "Ký tự ổ Map Drive", v: "Không được trùng ký tự ổ đĩa đang có sẵn trên máy local." }
      ],
      traps: [
        "Share Permission chỉ có 3 quyền (Read / Change / Full Control) — KHÔNG có Modify (Modify là của NTFS!).",
        "Hidden share (BiMat$) vẫn truy cập bình thường nếu gõ đúng đường dẫn \\\\PC01\\BiMat$."
      ]
    },
    5: {
      analogyTitle: "Hình dung trong 30 giây: SMB = Ngôn ngữ mượn sách ở thư viện",
      analogyBullets: [
        { key: "Tầng & Cổng", text: "Tầng Ứng dụng (Client/Server) · Cổng vàng TCP 445 · QUIC dùng UDP 443 · NetBIOS cũ: UDP 137, 138 & TCP 139." },
        { key: "CIFS & Samba", text: "CIFS = tên gọi cũ của SMB 1.0 · Samba = triển khai SMB mã nguồn mở cho Linux/Unix." },
        { key: "Chọn Dialect", text: "Luôn chọn phiên bản CAO NHẤT mà CẢ HAI máy cùng hỗ trợ (Win11 + Server 2008 R2 → SMB 2.1)." },
        { key: "Tối ưu hiệu năng", text: "Credits (gửi song song) · Compounding (gộp lệnh vào 1 gói) · Multichannel (nhiều NIC cộng băng thông & chịu lỗi)." }
      ],
      flowTitle: "Vòng đời phiên SMB (Vào từ ngoài vào trong — Đóng từ trong ra ngoài)",
      flowSteps: [
        "NEGOTIATE (Dialect)",
        "SESSION_SETUP (SPNEGO: Kerberos→NTLM)",
        "TREE_CONNECT (Check Share)",
        "CREATE (Check NTFS + Oplock)",
        "CLOSE → TREE_DISCONNECT → LOGOFF"
      ],
      facts: [
        { k: "SMB 2.0.2 (Vista / 2008)", v: "Giảm còn 19 lệnh, Durable handle, ký số HMAC-SHA256." },
        { k: "SMB 2.1 (Win 7 / 2008 R2)", v: "Leasing, Large MTU, BranchCache." },
        { k: "SMB 3.0 (Win 8 / 2012)", v: "Mã hóa AES-128-CCM, SMB Multichannel, SMB Direct." },
        { k: "SMB 3.0.2 (Win 8.1) & 3.1.1 (Win 10+)", v: "3.0.2 cho gỡ bỏ SMB1 · 3.1.1 thêm Pre-auth integrity SHA-512 chống hạ cấp." }
      ],
      traps: [
        "TREE_CONNECT kiểm tra Share Permission ≠ CREATE kiểm tra NTFS ACL!",
        "Đóng phiên đúng thứ tự ngược: CLOSE (file) → TREE_DISCONNECT (share) → LOGOFF (phiên)."
      ]
    },
    6: {
      analogyTitle: "Hình dung trong 30 giây: NTFS = Ổ khóa gắn trực tiếp lên từng phòng & ngăn tủ",
      analogyBullets: [
        { key: "Phạm vi", text: "Áp dụng cho CẢ Local và Network · CHỈ tồn tại trên phân vùng NTFS (Properties → tab Security)." },
        { key: "Security Descriptor", text: "Owner (luôn được đổi quyền) · DACL (cấp Allow / chặn Deny) · SACL (ghi nhật ký Audit)." },
        { key: "Effective Permissions", text: "Allow CỘNG DỒN từ các group · Thứ tự ưu tiên chuẩn: Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow." },
        { key: "Modify = ?", text: "Read & Execute + Write + Delete (KHÔNG có Change permissions và Take ownership)." }
      ],
      flowTitle: "Quy tắc Copy & Move (1 câu chốt hạ toàn bộ dạng bài tập!)",
      flowSteps: [
        "Move CÙNG ổ NTFS → GIỮ NGUYÊN quyền explicit",
        "Copy / Move KHÁC ổ NTFS → KẾ THỪA quyền đích",
        "Copy sang FAT32 → MẤT SẠCH quyền NTFS"
      ],
      facts: [
        { k: "List Folder vs Read&Exec", v: "List Folder Contents CHỈ kế thừa thư mục · Read & Execute kế thừa cả file & thư mục." },
        { k: "4 quyền của Read", v: "Read Data · Read Attributes · Read Extended Attributes · Read Permissions." },
        { k: "Tắt kế thừa (2 lựa chọn)", v: "Convert inherited → explicit (giữ nguyên để sửa) HOẶC Remove all inherited (xóa sạch)." },
        { k: "Deny Explicit vs Implicit", v: "Explicit = tích trực tiếp cột Deny · Implicit = không có tên trong danh sách quyền." }
      ],
      traps: [
        "Owner LUÔN có quyền thay đổi permission ngay cả khi bị Deny!",
        "Move khác ổ thực chất là Copy + Delete nên KẾ THỪA quyền đích (chỉ Move CÙNG ổ mới giữ quyền gốc)."
      ]
    },
    7: {
      analogyTitle: "Hình dung trong 30 giây: Kiểm soát dung lượng kho lưu trữ",
      analogyBullets: [
        { key: "NTFS Disk Quota", text: "Có sẵn (Volume Properties → tab Quota): quản lý toàn Volume theo Ownership của User, CHỈ ghi Event Log." },
        { key: "FSRM", text: "Cài trong Role File Services: quản lý theo Thư mục (Folder), có File Screening & 4 kiểu cảnh báo!" },
        { key: "Hard vs Soft Quota", text: "Hard = CHẶN CỨNG không cho ghi thêm · Soft = CHO VƯỢT, chỉ cảnh báo để giám sát." },
        { key: "Active vs Passive Screen", text: "Active = CHẶN lưu đuôi cấm (.mp3, .exe) · Passive = VẪN CHO LƯU, chỉ ghi log/cảnh báo." }
      ],
      flowTitle: "4 hành động cảnh báo của FSRM (Disk Quota chỉ có 1 cái là Event Log!)",
      flowSteps: [
        "1. Gửi Email (tab E-mail Notifications)",
        "2. Ghi Event Log",
        "3. Chạy Command / Script",
        "4. Tạo Storage Report"
      ],
      facts: [
        { k: "Auto Apply Quota", v: "Tự động tạo quota riêng cho từng thư mục con mới & cũ (chuẩn bài Home Folder)." },
        { k: "2 biến macro FSRM", v: "[Source Io Owner] = tên user gây vượt · [Quota Used Percent] = % quota đã dùng." },
        { k: "File Group gồm 2 mục", v: "Files to include (đuôi đưa vào nhóm) & Files to exclude (ngoại lệ cho phép)." },
        { k: "Storage Reports hay thi", v: "Duplicate Files (file trùng lặp) · Least Recently Accessed (file lâu không mở)." }
      ],
      traps: [
        "Cặp song sinh dễ nhớ: Hard/Active = CHẶN · Soft/Passive = CHỈ BÁO (vẫn cho ghi).",
        "Quota Entries trong NTFS Disk Quota dùng để đặt mức riêng cho từng user & Export/Import sang volume khác."
      ]
    },
    8: {
      analogyTitle: "Hình dung trong 30 giây: Domain = Tập đoàn có Phòng Nhân sự Trung tâm",
      analogyBullets: [
        { key: "Workgroup vs Domain", text: "Workgroup = nhà trọ tự quản (SAM riêng từng máy) · Domain = tập đoàn quản lý tập trung tại DC." },
        { key: "DC & DNS", text: "Domain bắt buộc ≥ 1 DC · Tạo DC bắt buộc có DNS Server · Cài trên 2008 R2 bằng lệnh dcpromo." },
        { key: "Schema", text: "Mẫu sơ yếu lý lịch chuẩn: định nghĩa loại đối tượng (User, Computer...) & các thuộc tính." },
        { key: "Join Domain", text: "Client trỏ Preferred DNS về IP của DC → Join → Restart · 1 Domain User join tối đa 10 máy." }
      ],
      flowTitle: "5 Vai trò FSMO — Quy tắc 2 Forest (S-D) + 3 Domain (R-P-I)",
      flowSteps: [
        "Forest · Schema Master (Sửa Schema)",
        "Forest · Domain Naming (Thêm/xóa Domain)",
        "Domain · RID Master (Cấp khối RID tạo SID)",
        "Domain · PDC Emulator (Đồng bộ giờ, pass, GPO)",
        "Domain · Infrastructure (Tham chiếu liên domain)"
      ],
      facts: [
        { k: "Domain – Tree – Forest", v: "1 domain duy nhất → Domain = Tree = Forest · Cùng Tree = kế thừa tên (hcm.fit.local)." },
        { k: "Sau khi lên DC", v: "Mục Local Users and Groups biến mất (dùng NTDS.dit thay SAM) · Domain User KHÔNG được log on locally trên DC." },
        { k: "Tạo domain đầu tiên", v: "Chọn 'Create a new domain in a new forest'." },
        { k: "Khi Client join domain", v: "Nhóm Domain Admins tự động được thêm vào nhóm Administrators cục bộ của máy client." }
      ],
      traps: [
        "Nhớ 2-3 FSMO: 2 Forest = S-D ('Sếp Đầu': Schema, Domain Naming) · 3 Domain = R-P-I (RID, PDC, Infrastructure).",
        "Không phải máy DC nào cũng có Local Users & Groups — sau khi lên DC nó BIẾN MẤT!"
      ]
    },
    9: {
      analogyTitle: "Hình dung trong 30 giây: ADUC = Tủ hồ sơ nhân sự & RSAT = Điều khiển từ xa",
      analogyBullets: [
        { key: "OU (Organizational Unit)", text: "Ngăn tủ theo phòng ban để gán GPO riêng và Ủy quyền (Delegate Control)." },
        { key: "User Template", text: "Hồ sơ mẫu để sẵn Group, Profile, Home Folder và PHẢI Disable để không ai đăng nhập được → Copy tạo user mới!" },
        { key: "Roaming Profile", text: "Ba-lô lưu trên Server (profilePath), ngồi máy nào cũng mang theo Desktop/file · Share Profiles cấp Everyone - Full Control." },
        { key: "RSAT", text: "Bộ công cụ quản trị từ xa cài trên Client — tạo user qua RSAT sẽ xuất hiện trực tiếp trong ADUC trên DC." }
      ],
      flowTitle: "2 bước bắt buộc để XÓA được một OU trong ADUC (dsa.msc)",
      flowSteps: [
        "Bước 1: View → bật Advanced Features",
        "Bước 2: Properties OU → tab Object → bỏ tích Protect from accidental deletion"
      ],
      facts: [
        { k: "Tab Attribute Editor", v: "Chỉ hiện khi bật View → Advanced Features · Chứa homeDirectory & profilePath." },
        { k: "Home Folder (%username%)", v: "\\\\PC01\\Homes\\%username% (tab Profile) → tự đổi thành tên user & map ổ Z: khi logon." },
        { k: "Logon Hours & Group", v: "Chỉnh Logon Hours ở tab Account (chọn Ctrl chỉnh nhiều user cùng lúc!) · Scope phổ biến: Global." },
        { k: "Managed By & Delegate", v: "Managed By + 'Manager can update membership list' · Thu hồi Delegate: Properties OU → Security → Remove." }
      ],
      traps: [
        "Ủy quyền trên OU 'saigon' CHỈ có hiệu lực trong OU 'saigon' — KHÔNG tạo được user ở container Users mặc định!",
        "Cài RSAT trên Windows 7 xong PHẢI vào Control Panel → Turn Windows features on or off để tích bật công cụ."
      ]
    },
    10: {
      analogyTitle: "Hình dung trong 30 giây: Domain GPO = Ban hành thông tư tập trung toàn tập đoàn",
      analogyBullets: [
        { key: "GPMC (gpmc.msc)", text: "Bảng điều khiển soạn & dán (Link) thông tư GPO lên Domain hoặc OU mới có hiệu lực." },
        { key: "Kho lưu SYSVOL", text: "C:\\Windows\\SYSVOL\\sysvol\\<domain>\\Policies\\<GUID> · Lưu Administrative Templates trong Registry.pol." },
        { key: "Block vs Enforced", text: "Block Inheritance (!) trên OU chặn cấp trên · Enforced trên GPO Link ĐÈ BẸP cả Block Inheritance!" },
        { key: "Link Order & Precedence", text: "Bảng xếp hạng huy chương: Số CÀNG NHỎ → Độ ưu tiên CÀNG CAO (Số 1 luôn thắng số 2!)." }
      ],
      flowTitle: "Thứ tự sức mạnh khi GPO xung đột",
      flowSteps: [
        "Enforced (Mạnh tuyệt đối — xuyên Block!)",
        "Block Inheritance (!) (Chặn cấp trên)",
        "Precedence / Link Order = 1 (Thắng 2, 3...)",
        "Mặc định LSDOU (OU thắng Domain)"
      ],
      facts: [
        { k: "Default Domain Policy", v: "GPO mặc định link toàn Domain — Password Policy toàn Domain PHẢI chỉnh ở đây!" },
        { k: "2 cách Link GPO", v: "Link an Existing GPO... (đã tạo sẵn) hoặc Create a GPO in this domain, and Link it here..." },
        { k: "Security Filtering", v: "GPO mới mặc định áp cho nhóm Authenticated Users." },
        { k: "Công cụ GPMC hay thi", v: "Tab Settings (báo cáo tổng hợp) · Modeling Wizard (mô phỏng trước) · Item-level targeting (Preferences) · Tắt nhánh rỗng ở Details." }
      ],
      traps: [
        "Xem Unique ID (GUID) của GPO ở tab Details (không phải tab Settings).",
        "GPO chỉ cấu hình User → đặt GPO Status = 'Computer Configuration settings disabled' để đăng nhập nhanh hơn."
      ]
    }
  }
};
