// Verified 540 Windows Server & AD questions (250 gốc + 61 Bảo mật P1 + 64 Ảnh P2 + 165 Thực hành P3)
window.STUDY_TOPICS = [
  {
    "id": 1,
    "icon": "🪪",
    "short": "Users & LSASS",
    "name": "Tài khoản, Nhóm cục bộ & Xác thực",
    "range": "1–35",
    "accent": "terracotta",
    "summary": "SID = số CCCD không đổi khi đổi tên · SAM nằm ở system32\\config · LSASS băm pass so SAM → Access Token · Classic mạng: Current → Guest → Hộp thoại.",
    "newCount": 25,
    "totalCount": 60
  },
  {
    "id": 2,
    "icon": "📋",
    "short": "Local Policy",
    "name": "Chính sách nhóm cục bộ (gpedit.msc)",
    "range": "36–54",
    "accent": "amber",
    "summary": "3 trạng thái (Enabled/Disabled/Not Configured) · Computer → Restart, User → Log off/on · gpupdate /force · Thứ tự LSDOU (Lúc Sáng Đi Ô-tô).",
    "newCount": 26,
    "totalCount": 45
  },
  {
    "id": 3,
    "icon": "🔐",
    "short": "Security Policy",
    "name": "Chính sách bảo mật cục bộ (secpol.msc)",
    "range": "55–83",
    "accent": "crimson",
    "summary": "Complexity: 3/4 nhóm & không trùng tên >2 ký tự · History 24, Max age 42 · Threshold=0 là TẮT khóa ≠ Duration=0 là KHÓA MÃI chờ Admin · Reset ≤ Duration.",
    "newCount": 25,
    "totalCount": 54
  },
  {
    "id": 4,
    "icon": "📂",
    "short": "Shared Folders",
    "name": "Chia sẻ thư mục & Quyền Share",
    "range": "84–105",
    "accent": "emerald",
    "summary": "Chỉ tác dụng qua Network · Hỗ trợ NTFS/ReFS/FAT32 · 3 quyền Read/Change/Full Control · Share ẩn đuôi $ · ADMIN$ = %Systemroot% · net share vs net use · ABE.",
    "newCount": 22,
    "totalCount": 44
  },
  {
    "id": 5,
    "icon": "🌐",
    "short": "Giao thức SMB",
    "name": "Giao thức SMB (Server Message Block)",
    "range": "106–128",
    "accent": "cobalt",
    "summary": "TCP 445 · QUIC UDP 443 · NetBIOS 137-139 · Win Vista 2.0.2 → Win7 2.1 → Win8 3.0 → Win8.1 3.0.2 → Win10 3.1.1 · TREE_CONNECT check Share, CREATE check NTFS.",
    "newCount": 13,
    "totalCount": 36
  },
  {
    "id": 6,
    "icon": "🛡️",
    "short": "Quyền NTFS",
    "name": "Phân quyền hệ thống tệp NTFS",
    "range": "129–155",
    "accent": "indigo",
    "summary": "Chỉ có trên NTFS (tab Security) · DACL cấp/chặn, SACL audit · Thứ tự ACE: Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow · Duy nhất Move CÙNG ổ giữ nguyên explicit.",
    "newCount": 24,
    "totalCount": 51
  },
  {
    "id": 7,
    "icon": "💾",
    "short": "FSRM & Quota",
    "name": "Hạn ngạch & Lưu trữ (FSRM / Disk Quota)",
    "range": "156–177",
    "accent": "teal",
    "summary": "Disk Quota: toàn Volume theo Ownership, chỉ Event Log · FSRM: mức Thư mục, Hard/Soft Quota, Active/Passive File Screening, 4 hành động (Email/Event/Script/Report).",
    "newCount": 44,
    "totalCount": 66
  },
  {
    "id": 8,
    "icon": "🏛️",
    "short": "AD & 5 FSMO",
    "name": "Tổng quan AD, Domain, DC & 5 FSMO",
    "range": "178–203",
    "accent": "plum",
    "summary": "DC bắt buộc DNS · dcpromo · Join domain trỏ DNS về DC, 1 user join tối đa 10 máy · 5 FSMO = 2 Forest (Schema, Domain Naming) + 3 Domain (RID, PDC, Infrastructure).",
    "newCount": 43,
    "totalCount": 69
  },
  {
    "id": 9,
    "icon": "👥",
    "short": "ADUC & RSAT",
    "name": "Quản trị đối tượng AD, Profile & RSAT",
    "range": "204–230",
    "accent": "ochre",
    "summary": "Xóa OU: bật Advanced Features → tab Object tắt Protect · Home Folder (%username%, homeDirectory) & Roaming Profile (profilePath) · Delegate Control · RSAT.",
    "newCount": 36,
    "totalCount": 63
  },
  {
    "id": 10,
    "icon": "⚙️",
    "short": "Domain GPO",
    "name": "Chính sách nhóm trên Domain (GPMC)",
    "range": "231–250",
    "accent": "slate",
    "summary": "gpmc.msc · GPO lưu tại SYSVOL\\...\\Policies\\<GUID> (Registry.pol) · Block Inheritance (!) bị Enforced đè · Link Order & Precedence số càng NHỎ ưu tiên càng CAO.",
    "newCount": 32,
    "totalCount": 52
  }
];

window.STUDY_QUESTIONS = [
  {
    "id": 1,
    "topic": 1,
    "q": "Thông tin tối thiểu của một user account trong Windows gồm những gì?",
    "hl": "tối thiểu",
    "cue": "Thông tin tối thiểu của User",
    "anchor": "Username + Password",
    "opts": {
      "A": "Password và Profile",
      "B": "Username và địa chỉ email",
      "C": "Username và password",
      "D": "Username và SID"
    },
    "ans": "C",
    "explain": "Một tài khoản Windows cơ bản nhất chỉ cần 2 thứ để đăng nhập: Tên đăng nhập (Username) và Mật khẩu (Password).",
    "tip": "Thẻ vào cửa tối thiểu = Tên + Mật mã."
  },
  {
    "id": 2,
    "topic": 1,
    "q": "Mỗi user account trong Windows có một mã định danh duy nhất gọi là gì?",
    "hl": "mã định danh duy nhất",
    "cue": "Mã định danh duy nhất của User",
    "anchor": "SID (Số CCCD)",
    "opts": {
      "A": "RID Pool",
      "B": "GUID (Globally Unique Identifier)",
      "C": "SID (Security Identifier)",
      "D": "UPN (User Principal Name)"
    },
    "ans": "C",
    "explain": "Mỗi user hay group trong Windows đều được cấp một mã định danh bảo mật duy nhất gọi là SID (Security Identifier).",
    "tip": "SID = Số CCCD duy nhất của mỗi tài khoản."
  },
  {
    "id": 3,
    "topic": 1,
    "q": "Local user account được lưu trữ trong file nào?",
    "hl": "Local user account được lưu trữ",
    "cue": "File lưu Local user account",
    "anchor": "SAM",
    "opts": {
      "A": "NTDS.dit",
      "B": "SAM (Security Accounts Manager)",
      "C": "SYSVOL",
      "D": "Registry.pol"
    },
    "ans": "B",
    "explain": "Tài khoản cục bộ (Local user) được lưu trong cơ sở dữ liệu SAM (Security Accounts Manager). Còn NTDS.dit là của Domain (Active Directory).",
    "tip": "Local → SAM; Domain → NTDS.dit."
  },
  {
    "id": 4,
    "topic": 1,
    "q": "File SAM nằm trong thư mục nào?",
    "hl": "File SAM nằm",
    "cue": "Thư mục chứa file SAM",
    "anchor": "C:\\Windows\\system32\\config",
    "opts": {
      "A": "C:\\Windows\\system32\\config",
      "B": "C:\\Windows\\SYSVOL",
      "C": "C:\\Windows\\INF",
      "D": "C:\\Users\\Default"
    },
    "ans": "A",
    "explain": "File SAM nằm trong thư mục cấu hình lõi C:\\Windows\\system32\\config cùng với các file Registry hệ thống.",
    "tip": "SAM cất trong két sắt: system32\\config."
  },
  {
    "id": 5,
    "topic": 1,
    "q": "Công cụ quản lý Local Users and Groups được mở bằng lệnh nào trong hộp thoại Run?",
    "hl": "Local Users and Groups",
    "cue": "Lệnh mở Local Users & Groups",
    "anchor": "lusrmgr.msc",
    "opts": {
      "A": "gpedit.msc",
      "B": "lusrmgr.msc",
      "C": "secpol.msc",
      "D": "dsa.msc"
    },
    "ans": "B",
    "explain": "Lệnh mở Local Users and Groups là lusrmgr.msc (viết tắt của Local USeR ManaGeR).",
    "tip": "L-USR-MGR = Local User Manager."
  },
  {
    "id": 6,
    "topic": 1,
    "q": "Hai built-in user account được Windows tạo sẵn là gì?",
    "hl": "Hai built-in user",
    "cue": "2 built-in user Windows tạo sẵn",
    "anchor": "Administrator & Guest",
    "opts": {
      "A": "Administrator và Guest",
      "B": "Administrator và SYSTEM",
      "C": "Guest và NETWORK SERVICE",
      "D": "Administrator và Users"
    },
    "ans": "A",
    "explain": "Windows luôn tạo sẵn 2 tài khoản mặc định (built-in) cho người dùng là Administrator (toàn quyền) và Guest (khách).",
    "tip": "2 tài khoản sẵn có: Chủ nhà (Admin) và Khách (Guest)."
  },
  {
    "id": 7,
    "topic": 1,
    "q": "Tài khoản built-in nào ít được dùng và thường bị disable?",
    "hl": "ít được dùng và thường bị disable",
    "cue": "Built-in ít dùng, thường bị disable",
    "anchor": "Guest",
    "opts": {
      "A": "Guest",
      "B": "SYSTEM",
      "C": "LOCAL SERVICE",
      "D": "Administrator"
    },
    "ans": "A",
    "explain": "Tài khoản Guest dành cho khách vãng lai, rất ít dùng và mặc định bị vô hiệu hóa (disable) để đảm bảo an toàn.",
    "tip": "Khách lạ (Guest) luôn bị khóa cổng mặc định."
  },
  {
    "id": 8,
    "topic": 1,
    "q": "Theo mặc định, khi tạo mới một local user, user đó thuộc group nào?",
    "hl": "mặc định, khi tạo mới một local user",
    "cue": "Local user mới mặc định thuộc group",
    "anchor": "Users",
    "opts": {
      "A": "Guests",
      "B": "Power Users",
      "C": "Administrators",
      "D": "Users"
    },
    "ans": "D",
    "explain": "Bất kỳ local user nào mới tạo đều tự động được đưa vào nhóm chuẩn Users với quyền sử dụng cơ bản.",
    "tip": "Nhân viên mới vào luôn ở nhóm thường: Users."
  },
  {
    "id": 9,
    "topic": 1,
    "q": "File lsass.exe hợp lệ nằm trong thư mục nào?",
    "hl": "lsass.exe hợp lệ",
    "cue": "Thư mục chứa lsass.exe hợp lệ",
    "anchor": "C:\\Windows\\System32",
    "opts": {
      "A": "C:\\Program Files",
      "B": "C:\\Windows\\Temp",
      "C": "C:\\Windows",
      "D": "C:\\Windows\\System32"
    },
    "ans": "D",
    "explain": "Tiến trình xác thực lõi lsass.exe hợp lệ luôn nằm đúng tại C:\\Windows\\System32.",
    "tip": "LSASS thật luôn ở đúng nhà: C:\\Windows\\System32."
  },
  {
    "id": 10,
    "topic": 1,
    "q": "Đường dẫn UNC nào sau đây có định dạng đúng?",
    "hl": "Đường dẫn UNC",
    "cue": "Định dạng đường dẫn UNC đúng",
    "anchor": "\\\\TinTin-PC\\share (2 gạch ngược)",
    "opts": {
      "A": "\\TinTin-PC\\share",
      "B": "//TinTin-PC/share",
      "C": "TinTin-PC:\\share",
      "D": "\\\\TinTin-PC\\share"
    },
    "ans": "D",
    "explain": "Đường dẫn UNC (Universal Naming Convention) trong Windows luôn bắt đầu bằng 2 dấu gạch chéo ngược \\\\ theo dạng \\\\TênMáy\\TênShare.",
    "tip": "UNC Windows = 2 gạch ngược ở đầu: \\\\Máy\\Share."
  },
  {
    "id": 11,
    "topic": 1,
    "q": "Trong đường dẫn UNC \\\\192.168.1.10\\share, phần \"share\" được gọi là gì?",
    "hl": "phần \"share\"",
    "cue": "Phần 'share' trong \\\\IP\\share",
    "anchor": "Share name",
    "opts": {
      "A": "Host name",
      "B": "Share name",
      "C": "Volume label",
      "D": "Profile path"
    },
    "ans": "B",
    "explain": "Trong \\\\192.168.1.10\\share: 192.168.1.10 là máy chủ (Host/IP), còn 'share' là tên thư mục chia sẻ (Share name).",
    "tip": "Phần sau dấu \\ thứ ba chính là tên Share (Share name)."
  },
  {
    "id": 12,
    "topic": 1,
    "q": "Việc đăng nhập trực tiếp vào một máy tính, không thông qua đường truyền mạng, gọi là gì?",
    "hl": "trực tiếp vào một máy tính",
    "cue": "Đăng nhập trực tiếp, không qua mạng",
    "anchor": "Log on locally",
    "opts": {
      "A": "Log on locally",
      "B": "Log on from network",
      "C": "Remote logon",
      "D": "Cached logon"
    },
    "ans": "A",
    "explain": "Ngồi trực tiếp trước màn hình máy tính để đăng nhập, không đi qua mạng gọi là Log on locally (đăng nhập cục bộ).",
    "tip": "Ngồi tại chỗ = Locally; đi qua dây mạng = From network."
  },
  {
    "id": 13,
    "topic": 1,
    "q": "Lệnh nào (trong Run) được dùng trong lab để cấu hình máy tự động đăng nhập bằng một tài khoản định sẵn?",
    "hl": "tự động đăng nhập",
    "cue": "Lệnh cấu hình tự động đăng nhập (lab)",
    "anchor": "control userpasswords2",
    "opts": {
      "A": "msconfig",
      "B": "gpedit.msc",
      "C": "lusrmgr.msc",
      "D": "control userpasswords2"
    },
    "ans": "D",
    "explain": "Trong bài lab, gõ lệnh control userpasswords2 trong Run giúp bỏ yêu cầu nhập mật khẩu để máy tự động đăng nhập bằng 1 tài khoản định sẵn.",
    "tip": "Auto logon trong lab → nhớ ngay control userpasswords2."
  },
  {
    "id": 14,
    "topic": 1,
    "q": "Tùy chọn \"User must change password at next logon\" có ý nghĩa gì?",
    "hl": "User must change password at next logon",
    "cue": "User must change password at next logon",
    "anchor": "Bắt đổi pass lần đăng nhập kế",
    "opts": {
      "A": "User không được phép đổi mật khẩu",
      "B": "User phải đổi mật khẩu ở lần đăng nhập kế tiếp",
      "C": "Mật khẩu của user không bao giờ hết hạn",
      "D": "Tài khoản bị vô hiệu hóa"
    },
    "ans": "B",
    "explain": "Tùy chọn này ép người dùng bắt buộc phải đặt mật khẩu mới ngay lần đăng nhập tiếp theo (thường dùng khi admin mới cấp mật khẩu tạm).",
    "tip": "Must change at next logon = Lần sau vào phải đổi ngay."
  },
  {
    "id": 15,
    "topic": 1,
    "q": "Tùy chọn nào làm cho mật khẩu của user không bao giờ hết hạn?",
    "hl": "không bao giờ hết hạn",
    "cue": "Mật khẩu không bao giờ hết hạn",
    "anchor": "Password never expires",
    "opts": {
      "A": "User must change password at next logon",
      "B": "User cannot change password",
      "C": "Account is disabled",
      "D": "Password never expires"
    },
    "ans": "D",
    "explain": "Password never expires nghĩa là mật khẩu không bao giờ hết hạn, không bị bắt đổi định kỳ theo chính sách.",
    "tip": "Never expires = Không bao giờ hết hạn."
  },
  {
    "id": 16,
    "topic": 1,
    "q": "Tùy chọn \"User cannot change password\" có ý nghĩa gì?",
    "hl": "User cannot change password",
    "cue": "User cannot change password",
    "anchor": "User không có quyền tự đổi pass",
    "opts": {
      "A": "Tài khoản tạm thời bị khóa",
      "B": "User không có quyền tự đổi mật khẩu",
      "C": "Mật khẩu không bao giờ hết hạn",
      "D": "User phải đổi mật khẩu ở lần đăng nhập đầu"
    },
    "ans": "B",
    "explain": "User cannot change password khóa chức năng tự đổi mật khẩu của user (dùng cho tài khoản dùng chung như quầy lễ tân).",
    "tip": "Cannot change = Cấm tự ý đổi mật khẩu."
  },
  {
    "id": 17,
    "topic": 1,
    "q": "Trong menu Ctrl+Alt+Del, tùy chọn nào chuyển sang user khác mà KHÔNG đóng phiên làm việc hiện tại?",
    "hl": "KHÔNG đóng phiên",
    "cue": "Chuyển user KHÔNG đóng phiên hiện tại",
    "anchor": "Switch user",
    "opts": {
      "A": "Lock this computer",
      "B": "Switch user",
      "C": "Change a password",
      "D": "Log off"
    },
    "ans": "B",
    "explain": "Switch user cho phép chuyển sang tài khoản khác mà vẫn giữ nguyên các phần mềm và phiên làm việc đang mở của user cũ.",
    "tip": "Switch = Tạm nhường ghế, giữ nguyên đồ trên bàn."
  },
  {
    "id": 18,
    "topic": 1,
    "q": "Trong menu Ctrl+Alt+Del, tùy chọn nào đóng phiên làm việc hiện tại?",
    "hl": "đóng phiên làm việc",
    "cue": "Đóng toàn bộ phiên làm việc hiện tại",
    "anchor": "Log off",
    "opts": {
      "A": "Switch user",
      "B": "Change a password",
      "C": "Lock this computer",
      "D": "Log off"
    },
    "ans": "D",
    "explain": "Log off sẽ đóng sạch toàn bộ ứng dụng, lưu cấu hình và kết thúc hoàn toàn phiên làm việc hiện tại.",
    "tip": "Log off = Dọn bàn, tắt hết rồi đi ra."
  },
  {
    "id": 19,
    "topic": 1,
    "q": "Để enable lại tài khoản Administrator đang bị vô hiệu hóa, ta bỏ chọn tùy chọn nào trong Properties của account?",
    "hl": "enable lại tài khoản Administrator",
    "cue": "Enable lại Administrator đang bị tắt",
    "anchor": "Bỏ chọn Account is disabled",
    "opts": {
      "A": "User cannot change password",
      "B": "Password never expires",
      "C": "Account is disabled",
      "D": "Account is locked out"
    },
    "ans": "C",
    "explain": "Khi tài khoản bị vô hiệu hóa, ô 'Account is disabled' đang được tích. Chỉ cần bỏ chọn ô này để kích hoạt (enable) lại.",
    "tip": "Muốn bật lại (enable) → bỏ tích 'is disabled'."
  },
  {
    "id": 20,
    "topic": 1,
    "q": "Group trong Windows là gì?",
    "hl": "Group trong Windows",
    "cue": "Group trong Windows dùng để làm gì",
    "anchor": "Gom user để đơn giản hóa phân quyền",
    "opts": {
      "A": "Một loại policy áp dụng cho máy tính",
      "B": "Một thư mục chứa profile của nhiều user",
      "C": "Tập hợp các user account có chung tính chất, dùng để đơn giản hóa việc phân quyền",
      "D": "Một vùng lưu trữ trên ổ đĩa"
    },
    "ans": "C",
    "explain": "Group là tập hợp các user có chung tính chất/vai trò, giúp admin phân quyền 1 lần cho cả nhóm thay vì chỉnh lẻ từng người.",
    "tip": "Gom người vào Group để phân quyền 1 lần cho khỏe."
  },
  {
    "id": 21,
    "topic": 1,
    "q": "Vì sao khi đổi tên tài khoản từ \"tinnt\" thành \"teacher\", các quyền NTFS của tài khoản vẫn hoạt động bình thường?",
    "hl": "đổi tên tài khoản",
    "cue": "Đổi tên tinnt → teacher vẫn giữ quyền",
    "anchor": "Phân quyền theo SID (SID không đổi)",
    "opts": {
      "A": "Vì Windows tự cập nhật lại toàn bộ ACL theo tên mới",
      "B": "Vì Windows phân quyền theo SID, mà SID không đổi khi đổi tên",
      "C": "Vì quyền NTFS được lưu theo username trong file SAM",
      "D": "Vì profile của user được đổi tên theo"
    },
    "ans": "B",
    "explain": "Windows lưu quyền NTFS theo mã SID chứ không theo tên tài khoản. Khi đổi tên 'tinnt' sang 'teacher', SID giữ nguyên nên quyền không mất.",
    "tip": "Đổi tên ≠ Đổi CCCD (SID) → Quyền vẫn y nguyên!"
  },
  {
    "id": 22,
    "topic": 1,
    "q": "Thứ tự đúng của quá trình xác thực khi user đăng nhập bằng local account là gì?",
    "hl": "Thứ tự đúng của quá trình xác thực",
    "cue": "Thứ tự xác thực Local account",
    "anchor": "Pass → LSASS băm → So SAM → Access Token",
    "opts": {
      "A": "Nhập username/password → LSASS mã hóa password → so sánh với hash trong SAM → tạo Access Token",
      "B": "Nhập username/password → so sánh bản rõ trong SAM → LSASS tạo Access Token",
      "C": "LSASS tạo Access Token → nhập password → so sánh hash trong SAM",
      "D": "Nhập username/password → gửi tới Domain Controller → tạo Access Token"
    },
    "ans": "A",
    "explain": "Windows không lưu mật khẩu dạng chữ rõ. LSASS sẽ băm (mã hóa) mật khẩu bạn nhập, so với mã hash trong SAM; khớp thì cấp Access Token.",
    "tip": "Nhập pass → LSASS băm → So SAM → Cấp thẻ Access Token."
  },
  {
    "id": 23,
    "topic": 1,
    "q": "Chức năng nào sau đây KHÔNG thuộc LSASS?",
    "hl": "KHÔNG thuộc LSASS",
    "cue": "Chức năng KHÔNG thuộc LSASS",
    "anchor": "Chia sẻ file qua SMB",
    "opts": {
      "A": "Xác thực đăng nhập",
      "B": "Ghi nhật ký bảo mật vào Windows Security Log",
      "C": "Chia sẻ file qua giao thức SMB",
      "D": "Tạo access token"
    },
    "ans": "C",
    "explain": "LSASS phụ trách xác thực, tạo Access Token và ghi Security Log. Chia sẻ file qua SMB là việc của dịch vụ Server (LanmanServer), không phải LSASS.",
    "tip": "LSASS chỉ làm bảo vệ (xác thực, token, log), không đi giao hàng (SMB)."
  },
  {
    "id": 24,
    "topic": 1,
    "q": "Dấu hiệu nào giúp nhận biết tiến trình LSASS giả mạo?",
    "hl": "LSASS giả mạo",
    "cue": "Dấu hiệu LSASS giả mạo",
    "anchor": "Ngoài System32 / ăn CPU-RAM kéo dài",
    "opts": {
      "A": "Chạy dưới quyền SYSTEM",
      "B": "Nằm ở thư mục khác System32 hoặc chiếm nhiều CPU/RAM trong thời gian dài",
      "C": "Có tên lsass.exe và nằm trong System32",
      "D": "Xuất hiện trong Task Manager"
    },
    "ans": "B",
    "explain": "LSASS thật luôn ở C:\\Windows\\System32 và ăn rất ít tài nguyên. Nếu thấy nằm ở thư mục lạ hoặc ngốn CPU/RAM kéo dài thì rất có thể là mã độc giả mạo.",
    "tip": "LSASS giả = Sai địa chỉ (ngoài System32) hoặc ăn CPU/RAM bất thường."
  },
  {
    "id": 25,
    "topic": 1,
    "q": "Điều gì xảy ra nếu tắt cưỡng bức tiến trình LSASS?",
    "hl": "tắt cưỡng bức tiến trình LSASS",
    "cue": "Tắt cưỡng bức tiến trình LSASS",
    "anchor": "Khởi động lại ngay lập tức!",
    "opts": {
      "A": "Chỉ các user đang đăng nhập bị log off",
      "B": "Không có ảnh hưởng gì",
      "C": "Hệ thống chuyển sang Safe Mode",
      "D": "Hệ thống khởi động lại ngay lập tức"
    },
    "ans": "D",
    "explain": "LSASS là tiến trình bảo mật sống còn của Windows. Nếu bị tắt cưỡng bức, hệ điều hành sẽ lập tức buộc khởi động lại (restart).",
    "tip": "Giết chú bảo vệ LSASS = Hệ thống lập tức Restart!"
  },
  {
    "id": 26,
    "topic": 1,
    "q": "Phát biểu nào đúng về built-in account?",
    "hl": "built-in account",
    "cue": "Đặc điểm Built-in account",
    "anchor": "Không thể xóa, chỉ Disable",
    "opts": {
      "A": "Có thể xóa và đổi SID",
      "B": "Không thể xóa, chỉ có thể disable",
      "C": "Có thể xóa nhưng không thể disable",
      "D": "Chỉ có thể xóa trong Safe Mode"
    },
    "ans": "B",
    "explain": "Các tài khoản built-in (Administrator, Guest) gắn chặt với hệ điều hành nên không bao giờ xóa được, chỉ có thể vô hiệu hóa (disable).",
    "tip": "Built-in = Hàng theo máy, chỉ tắt (disable), không xóa được."
  },
  {
    "id": 27,
    "topic": 1,
    "q": "Tài khoản Administrator đã bị disable vẫn có thể đăng nhập trong trường hợp nào?",
    "hl": "Administrator đã bị disable vẫn",
    "cue": "Admin đã disable vẫn đăng nhập được khi",
    "anchor": "Vào Safe Mode",
    "opts": {
      "A": "Không thể đăng nhập trong mọi trường hợp",
      "B": "Khi log on from network",
      "C": "Khi đăng nhập qua Remote Desktop",
      "D": "Khi khởi động vào Safe Mode"
    },
    "ans": "D",
    "explain": "Ngay cả khi Administrator đã bị disable, Windows vẫn cho phép tài khoản này đăng nhập trong Safe Mode để cứu hộ khi hệ thống gặp sự cố.",
    "tip": "Admin bị tắt vẫn là 'chìa khóa cứu hộ' trong Safe Mode."
  },
  {
    "id": 28,
    "topic": 1,
    "q": "Tài khoản hệ thống nào trong một số trường hợp có quyền cao hơn cả Administrator?",
    "hl": "quyền cao hơn cả Administrator",
    "cue": "Tài khoản hệ thống quyền cao hơn cả Admin",
    "anchor": "SYSTEM",
    "opts": {
      "A": "Guest",
      "B": "NETWORK SERVICE",
      "C": "LOCAL SERVICE",
      "D": "SYSTEM"
    },
    "ans": "D",
    "explain": "SYSTEM (LocalSystem) là tài khoản cốt lõi của hệ điều hành, trong nhiều tình huống truy cập tài nguyên lõi có quyền cao hơn cả Administrator.",
    "tip": "Trên cả Admin là ông trùm hệ điều hành: SYSTEM."
  },
  {
    "id": 29,
    "topic": 1,
    "q": "Phát biểu nào đúng về việc phân biệt hoa thường khi đặt tên user và mật khẩu?",
    "hl": "phân biệt hoa thường",
    "cue": "Phân biệt hoa/thường tên user & pass",
    "anchor": "Tên KHÔNG phân biệt · Pass CÓ",
    "opts": {
      "A": "Tên user phân biệt hoa thường, mật khẩu không phân biệt",
      "B": "Tên user không phân biệt hoa thường, mật khẩu có phân biệt",
      "C": "Cả tên và mật khẩu đều không phân biệt",
      "D": "Cả tên và mật khẩu đều phân biệt"
    },
    "ans": "B",
    "explain": "Trong Windows, gõ Username chữ hoa hay thường đều được, nhưng Password bắt buộc phải đúng từng chữ hoa/thường.",
    "tip": "Tên = Thoải mái hoa/thường; Pass = Soi kỹ hoa/thường."
  },
  {
    "id": 30,
    "topic": 1,
    "q": "Local user account có giá trị trong phạm vi nào?",
    "hl": "Local user account có giá trị",
    "cue": "Phạm vi hiệu lực của Local user",
    "anchor": "Chỉ trên đúng máy lưu tài khoản đó",
    "opts": {
      "A": "Trên mọi máy cùng workgroup",
      "B": "Trên toàn forest",
      "C": "Chỉ trên máy đang lưu thông tin tài khoản đó",
      "D": "Trên toàn domain"
    },
    "ans": "C",
    "explain": "Local user được lưu trong file SAM cục bộ của máy nào thì chỉ có giá trị đăng nhập trên đúng máy đó thôi.",
    "tip": "Local = Cục bộ → Chỉ dùng tại đúng máy tạo ra nó."
  },
  {
    "id": 31,
    "topic": 1,
    "q": "User U1 (không phải admin) đăng nhập rồi mở C:\\Users\\Administrator. Kết quả là gì?",
    "hl": "C:\\Users\\Administrator",
    "cue": "U1 thường mở C:\\Users\\Administrator",
    "anchor": "Báo lỗi không có quyền",
    "opts": {
      "A": "Windows tự chuyển sang profile của U1",
      "B": "Truy cập thành công với quyền Read",
      "C": "Truy cập thành công với quyền Full Control",
      "D": "Báo lỗi không có quyền truy cập profile của user khác"
    },
    "ans": "D",
    "explain": "Mỗi thư mục profile trong C:\\Users\\<Tên> được bảo vệ bằng quyền NTFS riêng. User thường U1 không thể xem thư mục của Administrator.",
    "tip": "Phòng của Admin có khóa riêng → User thường vào là bị chặn."
  },
  {
    "id": 32,
    "topic": 1,
    "q": "Ở chế độ Classic khi log on from network, thứ tự các bước chứng thực là gì?",
    "hl": "chế độ Classic",
    "cue": "Thứ tự Classic khi log on from network",
    "anchor": "Current user → Guest → Hộp thoại",
    "opts": {
      "A": "Current user → Guest → hộp thoại hỏi username/password",
      "B": "Hộp thoại hỏi username/password → Current user → Guest",
      "C": "Current user → hộp thoại hỏi username/password → Guest",
      "D": "Guest → Current user → hộp thoại hỏi username/password"
    },
    "ans": "A",
    "explain": "Ở chế độ Classic khi truy cập qua mạng: Windows thử dùng tài khoản đang đăng nhập trước; nếu không khớp thì thử Guest; nếu Guest tắt mới hiện hộp thoại hỏi.",
    "tip": "Classic mạng = Thử mình (Current) → Thử khách (Guest) → Mới hỏi tay."
  },
  {
    "id": 33,
    "topic": 1,
    "q": "PC01 log on bằng U3/P@ssword và truy cập \\\\PC02; trên PC02 cũng có U3 với cùng password. Ở chế độ Classic, kết quả là gì?",
    "hl": "cùng password",
    "cue": "PC01 & PC02 trùng U3 + trùng pass (Classic)",
    "anchor": "Vào thẳng, không hỏi pass",
    "opts": {
      "A": "Bị hỏi username và password",
      "B": "Chỉ truy cập được bằng tài khoản Guest",
      "C": "Bị từ chối truy cập ngay",
      "D": "Truy cập thành công mà không bị hỏi username/password"
    },
    "ans": "D",
    "explain": "Vì bước 1 của chế độ Classic thử Current user (U3/P@ssword) và trên PC02 có đúng U3 cùng mật khẩu đó nên xác thực qua luôn, không cần hỏi lại.",
    "tip": "Trùng cả Tên lẫn Pass ở 2 máy = Đi thẳng không cần hỏi!"
  },
  {
    "id": 34,
    "topic": 1,
    "q": "PC01 (Administrator/P@ss123) truy cập \\\\PC02 (Administrator/P@ss456), Guest bị disable, chế độ Classic. Điều gì xảy ra?",
    "hl": "Guest bị disable",
    "cue": "PC01 & PC02 lệch pass + Guest tắt (Classic)",
    "anchor": "Hiện hộp thoại hỏi user/pass PC02",
    "opts": {
      "A": "Tự động đăng nhập bằng Guest",
      "B": "Xuất hiện hộp thoại yêu cầu nhập username và password của PC02",
      "C": "Truy cập thành công không cần nhập gì",
      "D": "Truy cập bị chặn hoàn toàn"
    },
    "ans": "B",
    "explain": "Bước 1 thử Administrator/P@ss123 bị sai mật khẩu so với PC02 (P@ss456); Bước 2 Guest đã bị disable → Bước 3 bật hộp thoại hỏi tài khoản của PC02.",
    "tip": "Lệch mật khẩu + Guest tắt → Hiện hộp thoại bắt nhập lại."
  },
  {
    "id": 35,
    "topic": 1,
    "q": "Ở chế độ \"Guest only\", khi log on from network thì tài khoản nào được dùng?",
    "hl": "Guest only",
    "cue": "Chế độ 'Guest only' qua mạng dùng ai?",
    "anchor": "Chỉ tài khoản Guest",
    "opts": {
      "A": "Chỉ tài khoản Guest",
      "B": "Tài khoản đang đăng nhập hiện tại",
      "C": "Bất kỳ tài khoản nào người dùng nhập",
      "D": "Tài khoản Administrator của máy đích"
    },
    "ans": "A",
    "explain": "Chế độ 'Guest only' ép mọi kết nối mạng từ máy khác vào đều xác thực bằng duy nhất tài khoản Guest, bất kể bên kia đăng nhập bằng ai.",
    "tip": "Đúng như tên gọi: Guest only = Chỉ dùng mỗi Guest."
  },
  {
    "id": 36,
    "topic": 2,
    "q": "Mỗi policy thường có mấy trạng thái?",
    "hl": "mấy trạng thái",
    "cue": "Số trạng thái của 1 Policy",
    "anchor": "3: Enabled · Disabled · Not Configured",
    "opts": {
      "A": "3 trạng thái: Allow, Deny, Not Configured",
      "B": "2 trạng thái: Enabled, Disabled",
      "C": "3 trạng thái: Enabled, Disabled, Not Configured",
      "D": "4 trạng thái: Enabled, Disabled, Not Configured, Enforced"
    },
    "ans": "C",
    "explain": "Mỗi policy chuẩn có 3 trạng thái: Not Configured (mặc định), Enabled (bật chính sách) và Disabled (tắt chính sách).",
    "tip": "Policy là công tắc 3 nấc: Chưa chỉnh – Bật – Tắt."
  },
  {
    "id": 37,
    "topic": 2,
    "q": "Trạng thái \"Not Configured\" của một policy có nghĩa là gì?",
    "hl": "Not Configured",
    "cue": "Ý nghĩa 'Not Configured'",
    "anchor": "Lấy theo giá trị mặc định",
    "opts": {
      "A": "Xóa policy khỏi hệ thống",
      "B": "Lấy theo giá trị mặc định",
      "C": "Tắt chức năng của policy",
      "D": "Bật chức năng của policy"
    },
    "ans": "B",
    "explain": "Not Configured nghĩa là quản trị viên không can thiệp, Windows sẽ chạy theo cấu hình mặc định ban đầu của hệ điều hành.",
    "tip": "Not Configured = Không đụng vào, để mặc định."
  },
  {
    "id": 38,
    "topic": 2,
    "q": "Lệnh nào mở Local Group Policy Editor?",
    "hl": "Local Group Policy Editor",
    "cue": "Lệnh mở Local Group Policy Editor",
    "anchor": "gpedit.msc",
    "opts": {
      "A": "lusrmgr.msc",
      "B": "gpmc.msc",
      "C": "dsa.msc",
      "D": "gpedit.msc"
    },
    "ans": "D",
    "explain": "Lệnh gpedit.msc (Group Policy EDITor) dùng để mở công cụ chỉnh sửa Local Group Policy.",
    "tip": "GP-EDIT = Group Policy Editor."
  },
  {
    "id": 39,
    "topic": 2,
    "q": "Phạm vi áp dụng của Local Policy là gì?",
    "hl": "Phạm vi áp dụng của Local Policy",
    "cue": "Phạm vi áp dụng Local Policy",
    "anchor": "Trên 1 máy tính duy nhất",
    "opts": {
      "A": "Trên toàn forest",
      "B": "Trên một site",
      "C": "Trên toàn domain",
      "D": "Trên một máy tính"
    },
    "ans": "D",
    "explain": "Local Policy là chính sách cục bộ nên chỉ tác động trên đúng 1 máy tính duy nhất nơi ta cấu hình.",
    "tip": "Local Policy = Nội quy riêng của 1 máy."
  },
  {
    "id": 40,
    "topic": 2,
    "q": "Group Policy được chia thành hai nhóm chính sách nào?",
    "hl": "hai nhóm chính sách",
    "cue": "2 nhóm chính sách của Group Policy",
    "anchor": "Computer Config & User Config",
    "opts": {
      "A": "Security Settings và Administrative Templates",
      "B": "Password Policy và Lockout Policy",
      "C": "Local Policy và Domain Policy",
      "D": "Computer Configuration và User Configuration"
    },
    "ans": "D",
    "explain": "Group Policy luôn chia thành 2 nhánh lớn: Computer Configuration (cấu hình cho máy) và User Configuration (cấu hình cho người dùng).",
    "tip": "2 nhánh lớn của GP: Một cho Máy (Computer), một cho Người (User)."
  },
  {
    "id": 41,
    "topic": 2,
    "q": "Lệnh nào buộc cập nhật ngay các thay đổi policy?",
    "hl": "buộc cập nhật ngay",
    "cue": "Lệnh ép cập nhật Policy ngay",
    "anchor": "gpupdate /force",
    "opts": {
      "A": "net policy /update",
      "B": "secedit /refresh",
      "C": "gpresult /r",
      "D": "gpupdate /force"
    },
    "ans": "D",
    "explain": "Thay vì chờ máy khởi động lại hoặc chu kỳ làm mới, chạy gpupdate /force sẽ ép cập nhật tất cả thay đổi policy ngay lập tức.",
    "tip": "Muốn GP ăn ngay lập tức → gpupdate /force."
  },
  {
    "id": 42,
    "topic": 2,
    "q": "Ngoài gpedit.msc, có thể mở Group Policy Object Editor bằng cách nào?",
    "hl": "Ngoài gpedit.msc",
    "cue": "Mở GP Object Editor ngoài gpedit.msc",
    "anchor": "mmc → Add/Remove Snap-in",
    "opts": {
      "A": "control userpasswords2",
      "B": "mmc → File → Add/Remove Snap-in → Group Policy Object Editor",
      "C": "regedit → HKLM",
      "D": "compmgmt.msc → Services"
    },
    "ans": "B",
    "explain": "Ngoài gpedit.msc, ta có thể mở khung quản trị rỗng mmc rồi thêm Snap-in 'Group Policy Object Editor' (thậm chí chọn riêng cho từng user/nhóm).",
    "tip": "Mở tay bằng MMC → Add Snap-in → Group Policy Object Editor."
  },
  {
    "id": 43,
    "topic": 2,
    "q": "Phiên bản Windows nào KHÔNG có lệnh gpedit.msc?",
    "hl": "KHÔNG có lệnh gpedit.msc",
    "cue": "Bản Windows KHÔNG có gpedit.msc",
    "anchor": "Windows 7 Home (các bản Home)",
    "opts": {
      "A": "Windows 7 Home",
      "B": "Windows Server 2012",
      "C": "Windows Server 2008 R2",
      "D": "Windows 7 Professional"
    },
    "ans": "A",
    "explain": "Microsoft cắt bỏ gpedit.msc trên các phiên bản Home (như Windows 7 Home). Các bản Pro, Enterprise và Windows Server đều có.",
    "tip": "Bản Home (gia đình) không có gpedit.msc."
  },
  {
    "id": 44,
    "topic": 2,
    "q": "Các settings trong Computer Configuration có tác dụng như thế nào?",
    "hl": "Computer Configuration",
    "cue": "Computer Configuration tác dụng lên ai?",
    "anchor": "Lên Máy (không phụ thuộc User)",
    "opts": {
      "A": "Chỉ tác dụng khi máy ở Safe Mode",
      "B": "Tác dụng lên máy tính, không phụ thuộc user nào đang log on",
      "C": "Tác dụng lên user, không phụ thuộc máy nào user log on",
      "D": "Chỉ tác dụng lên user Administrator"
    },
    "ans": "B",
    "explain": "Computer Configuration áp dụng trực tiếp lên chiếc máy tính đó; dù ai đăng nhập vào máy này cũng đều chịu tác dụng như nhau.",
    "tip": "Computer Config = Gắn vào Máy, ai ngồi máy đó cũng dính."
  },
  {
    "id": 45,
    "topic": 2,
    "q": "Các settings trong User Configuration có tác dụng như thế nào?",
    "hl": "User Configuration",
    "cue": "User Configuration tác dụng lên ai?",
    "anchor": "Lên User (không phụ thuộc Máy)",
    "opts": {
      "A": "Tác dụng lên máy, không phụ thuộc user log on",
      "B": "Chỉ tác dụng khi restart máy",
      "C": "Chỉ tác dụng với tài khoản Administrator",
      "D": "Tác dụng lên user, không phụ thuộc user log on vào máy nào"
    },
    "ans": "D",
    "explain": "User Configuration đi theo tài khoản người dùng; user đó sang máy nào đăng nhập thì chính sách vẫn đi theo họ.",
    "tip": "User Config = Gắn vào Người, ngồi máy nào cũng đi theo."
  },
  {
    "id": 46,
    "topic": 2,
    "q": "Policy \"Prohibit access to the Control Panel\" nằm ở nhánh nào?",
    "hl": "Prohibit access to the Control Panel",
    "cue": "Nhánh 'Prohibit access to Control Panel'",
    "anchor": "User → Admin Templates → Control Panel",
    "opts": {
      "A": "User Configuration → Windows Settings → Scripts",
      "B": "Computer Configuration → Windows Settings → Security Settings",
      "C": "User Configuration → Administrative Templates → Control Panel",
      "D": "Computer Configuration → Administrative Templates → Control Panel"
    },
    "ans": "C",
    "explain": "Cấm truy cập Control Panel là giới hạn giao diện người dùng nên nằm trong User Configuration → Administrative Templates → Control Panel.",
    "tip": "Ẩn/cấm Control Panel là việc của Người (User) → Control Panel."
  },
  {
    "id": 47,
    "topic": 2,
    "q": "Policy \"Display Shutdown Event Tracker\" nằm ở nhánh nào?",
    "hl": "Display Shutdown Event Tracker",
    "cue": "Nhánh 'Display Shutdown Event Tracker'",
    "anchor": "Computer → Admin Templates → System",
    "opts": {
      "A": "User Configuration → Administrative Templates → Start Menu",
      "B": "Computer Configuration → Administrative Templates → System",
      "C": "User Configuration → Administrative Templates → Desktop",
      "D": "Computer Configuration → Windows Settings → Scripts"
    },
    "ans": "B",
    "explain": "Hộp thoại hỏi lý do tắt máy (Shutdown Event Tracker) là hành vi tắt/khởi động của cả máy chủ nên nằm ở Computer Configuration → Administrative Templates → System.",
    "tip": "Tắt máy (Shutdown) là chuyện của Máy (Computer → System)."
  },
  {
    "id": 48,
    "topic": 2,
    "q": "Để tắt Autorun khi cắm USB cho mọi ổ đĩa, ta cấu hình policy nào?",
    "hl": "tắt Autorun khi cắm USB",
    "cue": "Tắt Autorun USB cho mọi ổ đĩa",
    "anchor": "Turn off Autoplay = Enabled (All drives)",
    "opts": {
      "A": "Turn off Autoplay = Disabled",
      "B": "Hide and disable all items on the desktop = Enabled",
      "C": "Prohibit access to the Control Panel = Enabled",
      "D": "Turn off Autoplay = Enabled, chọn All drives"
    },
    "ans": "D",
    "explain": "Tên policy là 'Turn off Autoplay' (Tắt Autoplay), nên muốn TẮT Autorun cho mọi ổ đĩa (gồm USB) ta phải chọn Enabled rồi chọn All drives.",
    "tip": "Bật (Enabled) cái 'Turn off' = Tắt hẳn Autoplay trên All drives!"
  },
  {
    "id": 49,
    "topic": 2,
    "q": "Policy \"Hide and disable all items on the desktop\" khi Enabled gây ra hiệu ứng gì?",
    "hl": "Hide and disable all items on the desktop",
    "cue": "Hide and disable all items on desktop",
    "anchor": "Ẩn sạch biểu tượng trên Desktop",
    "opts": {
      "A": "Ẩn toàn bộ biểu tượng trên desktop",
      "B": "Ẩn nút Shutdown",
      "C": "Ẩn chức năng Change Password",
      "D": "Ẩn Control Panel"
    },
    "ans": "A",
    "explain": "Đúng như tên tiếng Anh 'Hide and disable all items on the desktop', khi bật (Enabled) sẽ làm sạch trơn toàn bộ biểu tượng trên màn hình Desktop.",
    "tip": "Hide all items on desktop = Màn hình nền trống trơn."
  },
  {
    "id": 50,
    "topic": 2,
    "q": "Từ Windows Vista về sau, User Configuration của Local Policy có điểm mới gì?",
    "hl": "Từ Windows Vista về sau",
    "cue": "Điểm mới Local Policy từ Vista trở về sau",
    "anchor": "Chỉnh riêng từng User / Admin / Non-Admin",
    "opts": {
      "A": "Có thể thiết lập riêng cho từng user, cho nhóm Administrators hoặc Non-Administrators",
      "B": "Không còn áp dụng cho user local",
      "C": "Chỉ áp dụng được cho Administrator",
      "D": "Được gộp vào Computer Configuration"
    },
    "ans": "A",
    "explain": "Từ Windows Vista trở đi, Windows hỗ trợ Multiple Local GPOs cho phép tạo chính sách User riêng cho Admin, Non-Admin hoặc từng user cụ thể.",
    "tip": "Từ Vista trở đi: Local Policy chia riêng được cho Admin / Non-Admin / từng User."
  },
  {
    "id": 51,
    "topic": 2,
    "q": "Thứ tự áp dụng chính sách nhóm mặc định LSDOU là gì?",
    "hl": "LSDOU",
    "cue": "Thứ tự áp dụng chính sách LSDOU",
    "anchor": "Local → Site → Domain → OU",
    "opts": {
      "A": "OU → Domain → Site → Local",
      "B": "Site → Local → Domain → OU",
      "C": "Local → Site → Domain → OU",
      "D": "Local → Domain → Site → OU"
    },
    "ans": "C",
    "explain": "Thứ tự áp dụng chính sách nhóm chuẩn là LSDOU: Local trước, rồi Site, Domain và cuối cùng là OU (cấp sau ghi đè cấp trước nếu xung đột).",
    "tip": "L-S-D-OU = Lúc Sáng Đi Ô-tô (cấp sau thắng cấp trước)."
  },
  {
    "id": 52,
    "topic": 2,
    "q": "Nếu không dùng gpupdate, policy thuộc Computer Configuration có hiệu lực khi nào?",
    "hl": "Computer Configuration có hiệu lực",
    "cue": "Computer Config có hiệu lực khi nào?",
    "anchor": "Sau khi Restart máy",
    "opts": {
      "A": "Sau khi restart máy",
      "B": "Ngay khi lưu policy",
      "C": "Sau khi log off",
      "D": "Sau 24 giờ"
    },
    "ans": "A",
    "explain": "Computer Configuration được Windows đọc lúc khởi động hệ thống, nên nếu không chạy gpupdate thì phải restart máy mới có hiệu lực.",
    "tip": "Máy (Computer) → Restart; Người (User) → Log off/Log on."
  },
  {
    "id": 53,
    "topic": 2,
    "q": "Nếu không dùng gpupdate, policy thuộc User Configuration có hiệu lực khi nào?",
    "hl": "User Configuration có hiệu lực",
    "cue": "User Config có hiệu lực khi nào?",
    "anchor": "Sau khi Log off → Log on lại",
    "opts": {
      "A": "Sau khi chạy chkdsk",
      "B": "Chỉ sau khi restart máy",
      "C": "Sau khi user log off rồi log on lại",
      "D": "Sau khi đổi mật khẩu"
    },
    "ans": "C",
    "explain": "User Configuration được nạp vào thời điểm người dùng đăng nhập, nên nếu không chạy gpupdate thì user cần log off rồi log on lại.",
    "tip": "User Config có hiệu lực khi đăng nhập lại (Log off → Log on)."
  },
  {
    "id": 54,
    "topic": 2,
    "q": "Policy \"Remove Change Password\" nằm ở nhánh nào?",
    "hl": "Remove Change Password",
    "cue": "Nhánh 'Remove Change Password'",
    "anchor": "User → ... → System → Ctrl+Alt+Del Options",
    "opts": {
      "A": "User Configuration → Administrative Templates → Desktop",
      "B": "Computer Configuration → Administrative Templates → Network",
      "C": "User Configuration → Administrative Templates → System → Ctrl+Alt+Del Options",
      "D": "Computer Configuration → Windows Settings → Security Settings"
    },
    "ans": "C",
    "explain": "Nút Change Password xuất hiện trong màn hình Ctrl+Alt+Del của user, nên policy 'Remove Change Password' nằm trong User Configuration → ... → Ctrl+Alt+Del Options.",
    "tip": "Xóa nút Change Password → tìm đúng mục Ctrl+Alt+Del Options của User."
  },
  {
    "id": 55,
    "topic": 3,
    "q": "Lệnh nào mở Local Security Policy?",
    "hl": "Local Security Policy",
    "cue": "Lệnh mở Local Security Policy",
    "anchor": "secpol.msc",
    "opts": {
      "A": "eventvwr.msc",
      "B": "lusrmgr.msc",
      "C": "gpmc.msc",
      "D": "secpol.msc"
    },
    "ans": "D",
    "explain": "Lệnh secpol.msc (SECurity POLicy) mở trực tiếp công cụ Local Security Policy.",
    "tip": "SEC-POL = Security Policy."
  },
  {
    "id": 56,
    "topic": 3,
    "q": "Account Policies gồm hai nhóm quan trọng nào?",
    "hl": "Account Policies",
    "cue": "2 nhóm trong Account Policies",
    "anchor": "Password Policy & Account Lockout Policy",
    "opts": {
      "A": "Password Policy và Security Options",
      "B": "Password Policy và Account Lockout Policy",
      "C": "Audit Policy và User Rights Assignment",
      "D": "Security Options và Audit Policy"
    },
    "ans": "B",
    "explain": "Trong Local Security Policy, nhánh Account Policies (chính sách tài khoản) gồm đúng 2 mục: Password Policy (mật khẩu) và Account Lockout Policy (khóa tài khoản).",
    "tip": "Tài khoản (Account) = Mật khẩu (Password) + Khóa khi sai (Lockout)."
  },
  {
    "id": 57,
    "topic": 3,
    "q": "Policy \"Enforce password history\" dùng để làm gì?",
    "hl": "Enforce password history",
    "cue": "Enforce password history dùng để",
    "anchor": "Nhớ pass cũ để ngăn dùng lại",
    "opts": {
      "A": "Quy định thời gian tối đa của mật khẩu",
      "B": "Quy định số lần nhập sai trước khi khóa",
      "C": "Quy định số mật khẩu cũ Windows ghi nhớ để ngăn dùng lại",
      "D": "Quy định độ dài tối thiểu của mật khẩu"
    },
    "ans": "C",
    "explain": "Enforce password history ghi nhớ lịch sử các mật khẩu đã từng dùng để user không thể đặt lại mật khẩu cũ ngay được.",
    "tip": "History = Lịch sử → Nhớ pass cũ để cấm xài lại."
  },
  {
    "id": 58,
    "topic": 3,
    "q": "Policy \"Maximum password age\" quy định điều gì?",
    "hl": "Maximum password age",
    "cue": "Maximum password age quy định",
    "anchor": "Thời gian TỐI ĐA trước khi phải đổi pass",
    "opts": {
      "A": "Thời gian tối thiểu phải dùng mật khẩu trước khi đổi",
      "B": "Thời gian tối đa một mật khẩu được dùng trước khi phải đổi",
      "C": "Số mật khẩu cũ được ghi nhớ",
      "D": "Số ký tự tối đa của mật khẩu"
    },
    "ans": "B",
    "explain": "Maximum password age giới hạn tuổi thọ tối đa (tính theo ngày) của mật khẩu; hết hạn thì bắt buộc phải đổi mật khẩu mới.",
    "tip": "Max age = Hạn sử dụng tối đa của mật khẩu."
  },
  {
    "id": 59,
    "topic": 3,
    "q": "Policy \"Minimum password length\" quy định gì?",
    "hl": "Minimum password length",
    "cue": "Minimum password length quy định",
    "anchor": "Độ dài tối thiểu của mật khẩu",
    "opts": {
      "A": "Độ dài tối thiểu của mật khẩu",
      "B": "Số ký tự đặc biệt tối thiểu",
      "C": "Số lần đổi mật khẩu tối thiểu",
      "D": "Thời gian sử dụng tối thiểu của mật khẩu"
    },
    "ans": "A",
    "explain": "Minimum password length quy định mật khẩu phải có ít nhất bao nhiêu ký tự trở lên mới hợp lệ.",
    "tip": "Min length = Độ dài tối thiểu."
  },
  {
    "id": 60,
    "topic": 3,
    "q": "Policy \"Account lockout threshold\" quy định gì?",
    "hl": "Account lockout threshold",
    "cue": "Account lockout threshold quy định",
    "anchor": "Số lần sai tối đa trước khi KHÓA",
    "opts": {
      "A": "Thời gian đặt lại bộ đếm",
      "B": "Thời gian tài khoản bị khóa",
      "C": "Số tài khoản bị khóa tối đa",
      "D": "Số lần đăng nhập sai tối đa trước khi tài khoản bị khóa"
    },
    "ans": "D",
    "explain": "Account lockout threshold là 'ngưỡng chịu đựng' số lần nhập sai mật khẩu liên tiếp; vượt quá số này tài khoản sẽ bị khóa.",
    "tip": "Threshold = Ngưỡng → Sai quá ngưỡng là khóa!"
  },
  {
    "id": 61,
    "topic": 3,
    "q": "Policy \"Account lockout duration\" quy định gì?",
    "hl": "Account lockout duration",
    "cue": "Account lockout duration quy định",
    "anchor": "Thời gian (phút) bị khóa trước khi tự mở",
    "opts": {
      "A": "Thời gian mật khẩu hết hạn",
      "B": "Thời gian (phút) tài khoản bị khóa trước khi tự mở lại",
      "C": "Số lần đăng nhập sai cho phép",
      "D": "Thời gian chờ giữa hai lần đăng nhập"
    },
    "ans": "B",
    "explain": "Account lockout duration quy định tài khoản bị khóa trong bao nhiêu phút rồi mới tự động mở lại.",
    "tip": "Duration = Thời lượng bị nhốt (tính bằng phút)."
  },
  {
    "id": 62,
    "topic": 3,
    "q": "User Rights Assignment nằm ở nhánh nào trong Local Security Policy?",
    "hl": "User Rights Assignment",
    "cue": "User Rights Assignment nằm ở nhánh nào?",
    "anchor": "Local Policies",
    "opts": {
      "A": "Account Policies",
      "B": "Local Policies",
      "C": "Public Key Policies",
      "D": "Advanced Audit Policy Configuration"
    },
    "ans": "B",
    "explain": "User Rights Assignment (gán quyền hệ thống cho user) nằm trong nhánh Local Policies (cùng với Audit Policy và Security Options).",
    "tip": "User Rights Assignment nằm trong Local Policies."
  },
  {
    "id": 63,
    "topic": 3,
    "q": "Quyền \"Change the system time\" cho phép user làm gì?",
    "hl": "Change the system time",
    "cue": "Quyền 'Change the system time'",
    "anchor": "Thay đổi thời gian hệ thống",
    "opts": {
      "A": "Sao lưu dữ liệu",
      "B": "Tắt máy",
      "C": "Đăng nhập qua Remote Desktop",
      "D": "Thay đổi thời gian hệ thống"
    },
    "ans": "D",
    "explain": "Quyền 'Change the system time' cho phép user chỉnh sửa ngày giờ đồng hồ của máy tính.",
    "tip": "System time = Giờ hệ thống."
  },
  {
    "id": 64,
    "topic": 3,
    "q": "Quyền nào cho phép user tắt máy?",
    "hl": "cho phép user tắt máy",
    "cue": "Quyền cho phép user tắt máy",
    "anchor": "Shut down the system",
    "opts": {
      "A": "Back up files and directories",
      "B": "Shut down the system",
      "C": "Log on locally",
      "D": "Change the system time"
    },
    "ans": "B",
    "explain": "Quyền 'Shut down the system' cấp phép cho user/group được quyền tắt máy (trên Windows Server, user thường mặc định không có quyền này).",
    "tip": "Tắt máy = Shut down the system."
  },
  {
    "id": 65,
    "topic": 3,
    "q": "Quyền nào cho phép user/group đăng nhập thông qua Remote Desktop?",
    "hl": "Remote Desktop",
    "cue": "Quyền đăng nhập Remote Desktop",
    "anchor": "Allow log on through Remote Desktop Services",
    "opts": {
      "A": "Back up files and directories",
      "B": "Allow log on through Remote Desktop Services",
      "C": "Allow log on locally",
      "D": "Change the system time"
    },
    "ans": "B",
    "explain": "Để đăng nhập điều khiển máy từ xa qua Remote Desktop, user/group phải được cấp quyền 'Allow log on through Remote Desktop Services'.",
    "tip": "Remote Desktop → Allow log on through Remote Desktop Services."
  },
  {
    "id": 66,
    "topic": 3,
    "q": "Enforce password history = 5, user đang dùng \"Password01\". Muốn dùng lại \"Password01\" thì user phải làm gì?",
    "hl": "Enforce password history = 5",
    "cue": "History = 5 muốn dùng lại Password01",
    "anchor": "Đổi qua 5 pass khác rồi mới đặt lại",
    "opts": {
      "A": "Không bao giờ được dùng lại",
      "B": "Chờ 5 ngày",
      "C": "Đổi thêm 4 mật khẩu khác nhau",
      "D": "Đổi thêm 5 mật khẩu khác nhau rồi mới đặt lại được Password01"
    },
    "ans": "D",
    "explain": "Hệ thống nhớ 5 mật khẩu gần nhất (kể cả cái hiện tại khi đổi), nên phải xoay qua đủ 5 mật khẩu mới khác nhau để đẩy Password01 ra khỏi danh sách nhớ.",
    "tip": "History = 5 → Phải đổi đủ 5 pass khác rồi mới quay về pass cũ."
  },
  {
    "id": 67,
    "topic": 3,
    "q": "Maximum password age = 0 nghĩa là gì?",
    "hl": "Maximum password age = 0",
    "cue": "Maximum password age = 0",
    "anchor": "Mật khẩu KHÔNG bao giờ hết hạn",
    "opts": {
      "A": "Không cho phép đổi mật khẩu",
      "B": "User phải đổi mật khẩu mỗi ngày",
      "C": "Mật khẩu không bao giờ hết hạn",
      "D": "Mật khẩu hết hạn ngay lập tức"
    },
    "ans": "C",
    "explain": "Đặt Maximum password age = 0 nghĩa là bỏ giới hạn thời gian sử dụng, mật khẩu có thể dùng mãi mãi không hết hạn.",
    "tip": "Max age = 0 → Không có hạn sử dụng (dùng mãi)."
  },
  {
    "id": 68,
    "topic": 3,
    "q": "Minimum password age = 0 nghĩa là gì?",
    "hl": "Minimum password age = 0",
    "cue": "Minimum password age = 0",
    "anchor": "Đổi mật khẩu bất kỳ lúc nào",
    "opts": {
      "A": "Mật khẩu không bao giờ hết hạn",
      "B": "Cho phép đổi mật khẩu bất kỳ lúc nào",
      "C": "Mật khẩu phải đổi ngay",
      "D": "Không cho phép đổi mật khẩu"
    },
    "ans": "B",
    "explain": "Minimum password age = 0 nghĩa là không bắt chờ ngày nào cả, user vừa đổi mật khẩu xong muốn đổi tiếp ngay lập tức cũng được.",
    "tip": "Min age = 0 → Thích đổi lúc nào thì đổi."
  },
  {
    "id": 69,
    "topic": 3,
    "q": "Enforce password history = 0 nghĩa là gì?",
    "hl": "Enforce password history = 0",
    "cue": "Enforce password history = 0",
    "anchor": "Không ghi nhớ mật khẩu cũ",
    "opts": {
      "A": "Không ghi nhớ mật khẩu cũ",
      "B": "Không cho đổi mật khẩu",
      "C": "Ghi nhớ toàn bộ mật khẩu cũ",
      "D": "Mật khẩu không bao giờ hết hạn"
    },
    "ans": "A",
    "explain": "Enforce password history = 0 tắt tính năng nhớ lịch sử, user có thể đặt lại mật khẩu cũ thoải mái.",
    "tip": "History = 0 → Mất trí nhớ, không lưu pass cũ."
  },
  {
    "id": 70,
    "topic": 3,
    "q": "Mục đích bảo mật chính của \"Minimum password age\" là gì?",
    "hl": "Minimum password age",
    "cue": "Mục đích bảo mật của Minimum password age",
    "anchor": "Chặn đổi liên tục để lách Password history",
    "opts": {
      "A": "Ngăn user đổi liên tục nhiều lần để lách Enforce password history",
      "B": "Tăng độ dài mật khẩu",
      "C": "Buộc user đổi mật khẩu định kỳ",
      "D": "Khóa tài khoản khi nhập sai"
    },
    "ans": "A",
    "explain": "Nếu không đặt Minimum password age (VD: 1 ngày), user có thể đổi liền 5 mật khẩu trong 1 phút để quay lại dùng mật khẩu cũ, qua mặt Password history!",
    "tip": "Min age sinh ra để chặn chiêu 'đổi liên thanh' lách History."
  },
  {
    "id": 71,
    "topic": 3,
    "q": "Minimum password length = 12. Mật khẩu nào hợp lệ về độ dài?",
    "hl": "Minimum password length = 12",
    "cue": "Minimum password length = 12 → hợp lệ?",
    "anchor": "MyServer@2026 (13 ký tự ≥ 12)",
    "opts": {
      "A": "abc123",
      "B": "MyServer@2026",
      "C": "P@ss123",
      "D": "Admin@1"
    },
    "ans": "B",
    "explain": "Đếm số ký tự: 'MyServer@2026' dài 13 ký tự (≥ 12, hợp lệ). Các đáp án kia chỉ có 6, 7, 7 ký tự nên đều quá ngắn.",
    "tip": "Đếm nhanh độ dài: MyServer@2026 = 13 ký tự ≥ 12!"
  },
  {
    "id": 72,
    "topic": 3,
    "q": "Theo yêu cầu complexity, mật khẩu phải chứa ký tự từ ít nhất bao nhiêu nhóm trong 4 nhóm (hoa, thường, số, ký tự đặc biệt)?",
    "hl": "bao nhiêu nhóm trong 4",
    "cue": "Complexity cần mấy nhóm trên 4 nhóm?",
    "anchor": "Ít nhất 3 / 4 nhóm ký tự",
    "opts": {
      "A": "3",
      "B": "2",
      "C": "4",
      "D": "1"
    },
    "ans": "A",
    "explain": "Chính sách complexity yêu cầu mật khẩu có ký tự thuộc ít nhất 3 trên 4 nhóm: chữ HOA, chữ thường, chữ số, ký tự đặc biệt.",
    "tip": "Luật phức tạp: Phải đủ 3 trên 4 loại ký tự."
  },
  {
    "id": 73,
    "topic": 3,
    "q": "Theo yêu cầu complexity, mật khẩu không được chứa một phần tên tài khoản hoặc tên hiển thị quá bao nhiêu ký tự liên tiếp?",
    "hl": "quá bao nhiêu ký tự liên tiếp",
    "cue": "Complexity cấm trùng tên quá mấy ký tự?",
    "anchor": "Quá 2 ký tự liên tiếp (≥ 3 bị chặn)",
    "opts": {
      "A": "6 ký tự",
      "B": "2 ký tự",
      "C": "4 ký tự",
      "D": "8 ký tự"
    },
    "ans": "B",
    "explain": "Theo luật complexity của Windows, mật khẩu không được chứa một phần tên tài khoản hoặc tên hiển thị dài quá 2 ký tự liên tiếp (từ 3 ký tự liên tiếp trở lên là bị chặn).",
    "tip": "Trùng tên quá 2 ký tự liên tiếp (≥ 3 ký tự) là bị loại!"
  },
  {
    "id": 74,
    "topic": 3,
    "q": "Account lockout threshold = 0 có nghĩa là gì?",
    "hl": "Account lockout threshold = 0",
    "cue": "Account lockout threshold = 0",
    "anchor": "TẮT tính năng khóa tài khoản",
    "opts": {
      "A": "Khóa tài khoản vĩnh viễn",
      "B": "Không cho đăng nhập",
      "C": "Tắt tính năng khóa tài khoản",
      "D": "Khóa tài khoản ngay lần sai đầu tiên"
    },
    "ans": "C",
    "explain": "Account lockout threshold = 0 nghĩa là KHÔNG áp dụng khóa tài khoản (nhập sai bao nhiêu lần cũng không bị khóa).",
    "tip": "Bẫy kinh điển: Threshold = 0 là TẮT khóa!"
  },
  {
    "id": 75,
    "topic": 3,
    "q": "Account lockout duration = 0 có nghĩa là gì?",
    "hl": "Account lockout duration = 0",
    "cue": "Account lockout duration = 0",
    "anchor": "KHÓA MÃI tới khi Admin mở tay!",
    "opts": {
      "A": "Tài khoản không bao giờ bị khóa",
      "B": "Tài khoản bị xóa",
      "C": "Tài khoản được mở khóa ngay",
      "D": "Tài khoản bị khóa cho đến khi Administrator mở khóa thủ công"
    },
    "ans": "D",
    "explain": "Ngược lại với threshold, Account lockout duration = 0 có nghĩa là khóa VĨNH VIỄN không tự mở, phải chờ Administrator vào mở tay!",
    "tip": "Bẫy kinh điển: Duration = 0 là KHÓA MÃI tới khi Admin mở tay!"
  },
  {
    "id": 76,
    "topic": 3,
    "q": "Giá trị hợp lệ của Account lockout duration nằm trong khoảng nào?",
    "hl": "Giá trị hợp lệ của Account lockout duration",
    "cue": "Khoảng hợp lệ Account lockout duration",
    "anchor": "0 đến 99.999 phút",
    "opts": {
      "A": "0 đến 999 phút",
      "B": "0 đến 99.999 phút",
      "C": "0 đến 30 ngày",
      "D": "1 đến 24 giờ"
    },
    "ans": "B",
    "explain": "Giá trị hợp lệ của Account lockout duration trong Windows nằm trong khoảng từ 0 đến 99.999 phút.",
    "tip": "Con số giới hạn của Lockout duration: 0 → 99.999 phút."
  },
  {
    "id": 77,
    "topic": 3,
    "q": "Ràng buộc giữa \"Reset account lockout counter after\" và \"Account lockout duration\" là gì?",
    "hl": "Reset account lockout counter after",
    "cue": "Ràng buộc Reset counter & Lockout duration",
    "anchor": "Reset counter ≤ Lockout duration",
    "opts": {
      "A": "Cả hai phải bằng 0",
      "B": "Reset counter phải lớn hơn Lockout duration",
      "C": "Reset counter phải nhỏ hơn hoặc bằng Lockout duration",
      "D": "Không có ràng buộc"
    },
    "ans": "C",
    "explain": "Thời gian xóa bộ đếm sai (Reset account lockout counter after) bắt buộc phải nhỏ hơn hoặc bằng (≤) thời gian khóa (Account lockout duration).",
    "tip": "Quy tắc bắt buộc: Reset ≤ Duration."
  },
  {
    "id": 78,
    "topic": 3,
    "q": "Mục đích chính của Account Lockout Policy là gì?",
    "hl": "Account Lockout Policy",
    "cue": "Mục đích chính Account Lockout Policy",
    "anchor": "Chống Brute force / tấn công từ điển",
    "opts": {
      "A": "Ngăn dò mật khẩu bằng brute force hoặc tấn công từ điển",
      "B": "Ghi log truy cập file",
      "C": "Mã hóa mật khẩu trong SAM",
      "D": "Bắt buộc đổi mật khẩu định kỳ"
    },
    "ans": "A",
    "explain": "Khóa tài khoản sau vài lần nhập sai làm tê liệt các công cụ thử mật khẩu tự động hàng nghìn lần (brute force / dictionary attack).",
    "tip": "Lockout = Chống hacker dò pass tự động (brute force)."
  },
  {
    "id": 79,
    "topic": 3,
    "q": "Giá trị khuyến dùng cho Enforce password history trong bài lab là bao nhiêu?",
    "hl": "Enforce password history trong bài lab",
    "cue": "Giá trị khuyến dùng Password history (lab)",
    "anchor": "24 mật khẩu",
    "opts": {
      "A": "0",
      "B": "42",
      "C": "24",
      "D": "5"
    },
    "ans": "C",
    "explain": "Giá trị khuyến dùng chuẩn của Microsoft và trong bài lab cho Enforce password history là 24 mật khẩu.",
    "tip": "Bộ đôi khuyến nghị chuẩn lab: History = 24, Max age = 42 ngày!"
  },
  {
    "id": 80,
    "topic": 3,
    "q": "Giá trị khuyến dùng cho Maximum password age trong bài lab là bao nhiêu ngày?",
    "hl": "Maximum password age trong bài lab",
    "cue": "Giá trị khuyến dùng Max password age (lab)",
    "anchor": "42 ngày",
    "opts": {
      "A": "90",
      "B": "24",
      "C": "1",
      "D": "42"
    },
    "ans": "D",
    "explain": "Giá trị khuyến dùng chuẩn (và mặc định trong Default Domain Policy) cho Maximum password age là 42 ngày.",
    "tip": "Nhớ cặp số đảo nhau: History 24 – Max age 42!"
  },
  {
    "id": 81,
    "topic": 3,
    "q": "Trên Windows Server mặc định, tạo user với mật khẩu \"123\" thì kết quả là gì?",
    "hl": "mật khẩu \"123\"",
    "cue": "Windows Server mặc định tạo pass '123'",
    "anchor": "Báo lỗi (vi phạm Complexity)",
    "opts": {
      "A": "Tạo thành công nhưng bắt đổi mật khẩu",
      "B": "Tạo thành công nhưng account bị disable",
      "C": "Tạo thành công",
      "D": "Báo lỗi vì không thỏa yêu cầu độ phức tạp"
    },
    "ans": "D",
    "explain": "Trên Windows Server, chính sách Password Complexity mặc định đang BẬT nên mật khẩu yếu như '123' sẽ bị từ chối ngay khi tạo user.",
    "tip": "Server mặc định bật Complexity → đặt pass '123' là báo lỗi ngay."
  },
  {
    "id": 82,
    "topic": 3,
    "q": "Policy \"Do not require CTRL+ALT+DEL\" nằm ở mục nào?",
    "hl": "Do not require CTRL+ALT+DEL",
    "cue": "Nhánh 'Do not require CTRL+ALT+DEL'",
    "anchor": "Local Policies → Security Options",
    "opts": {
      "A": "Local Policies → Security Options",
      "B": "Local Policies → Audit Policy",
      "C": "Local Policies → User Rights Assignment",
      "D": "Account Policies → Password Policy"
    },
    "ans": "A",
    "explain": "Policy 'Interactive logon: Do not require CTRL+ALT+DEL' nằm trong nhánh Local Policies → Security Options.",
    "tip": "Các tùy chọn màn hình đăng nhập (CTRL+ALT+DEL, thông báo) → Security Options."
  },
  {
    "id": 83,
    "topic": 3,
    "q": "Để hiển thị một thông báo khi user đăng nhập, ta cấu hình policy nào?",
    "hl": "hiển thị một thông báo",
    "cue": "Hiện thông báo khi user đăng nhập",
    "anchor": "Message text/title for users attempting to log on",
    "opts": {
      "A": "Do not require CTRL+ALT+DEL",
      "B": "Message text/title for users attempting to log on",
      "C": "Turn off Autoplay",
      "D": "Display Shutdown Event Tracker"
    },
    "ans": "B",
    "explain": "Để hiện bảng thông báo chào mừng hoặc cảnh báo bảo mật trước khi đăng nhập, ta cấu hình 'Interactive logon: Message title / Message text for users attempting to log on'.",
    "tip": "Hiện thông báo lúc đăng nhập → Message text/title for users attempting to log on."
  },
  {
    "id": 84,
    "topic": 4,
    "q": "Share permission có tác dụng với loại đăng nhập nào?",
    "hl": "Share permission có tác dụng",
    "cue": "Share permission tác dụng với đăng nhập nào?",
    "anchor": "CHỈ user Log on from network",
    "opts": {
      "A": "Cả local và network",
      "B": "Chỉ user log on locally",
      "C": "Chỉ tài khoản Administrator",
      "D": "Chỉ user log on from network"
    },
    "ans": "D",
    "explain": "Share permission chỉ kiểm soát các kết nối đi vào qua mạng (Log on from network); người ngồi trực tiếp trên máy (local) không chịu tác dụng của quyền Share.",
    "tip": "Share = Cửa sổ ngoài đường → Chỉ áp dụng cho khách qua mạng."
  },
  {
    "id": 85,
    "topic": 4,
    "q": "Share permission có mấy loại quyền?",
    "hl": "có mấy loại quyền",
    "cue": "Share permission có mấy loại quyền?",
    "anchor": "3 loại: Read · Change · Full Control",
    "opts": {
      "A": "6 loại như quyền NTFS chuẩn",
      "B": "4 loại: Read, Write, Modify, Full Control",
      "C": "2 loại: Allow, Deny",
      "D": "3 loại: Read, Change, Full Control"
    },
    "ans": "D",
    "explain": "Share permission rất gọn, chỉ có đúng 3 mức quyền: Read (đọc), Change (sửa/thêm/xóa) và Full Control (toàn quyền).",
    "tip": "Share chỉ có 3 quyền: Read – Change – Full Control (không có Modify!)."
  },
  {
    "id": 86,
    "topic": 4,
    "q": "Share permission áp dụng được trên hệ thống tập tin nào?",
    "hl": "hệ thống tập tin nào",
    "cue": "Share permission chạy trên hệ thống tệp nào?",
    "anchor": "NTFS, ReFS và FAT32",
    "opts": {
      "A": "Chỉ NTFS",
      "B": "Chỉ FAT32",
      "C": "NTFS, ReFS và FAT32",
      "D": "Chỉ ReFS"
    },
    "ans": "C",
    "explain": "Khác với NTFS permission chỉ chạy trên NTFS, Share permission là tính năng mạng nên áp dụng được trên cả NTFS, ReFS lẫn FAT32.",
    "tip": "Share dễ tính: NTFS, ReFS hay FAT32 đều chơi được hết."
  },
  {
    "id": 87,
    "topic": 4,
    "q": "Chia sẻ ẩn (hidden share) có đặc điểm gì về tên?",
    "hl": "Chia sẻ ẩn",
    "cue": "Đặc điểm tên Chia sẻ ẩn (Hidden share)",
    "anchor": "Có dấu $ ở cuối tên",
    "opts": {
      "A": "Có dấu @ ở cuối tên",
      "B": "Tên viết hoa toàn bộ",
      "C": "Có dấu $ ở cuối tên share",
      "D": "Có dấu # ở đầu tên"
    },
    "ans": "C",
    "explain": "Thêm ký tự $ vào cuối tên chia sẻ (VD: BiMat$) sẽ biến nó thành Hidden Share — không hiện khi người khác duyệt \\\\TênMáy.",
    "tip": "Đuôi $ = Chia sẻ ẩn (Hidden Share)."
  },
  {
    "id": 88,
    "topic": 4,
    "q": "Lệnh nào liệt kê các thư mục đang được chia sẻ trên máy?",
    "hl": "liệt kê các thư mục đang được chia sẻ",
    "cue": "Lệnh liệt kê thư mục đang chia sẻ",
    "anchor": "net share",
    "opts": {
      "A": "net use",
      "B": "net share",
      "C": "ipconfig /all",
      "D": "net user"
    },
    "ans": "B",
    "explain": "Chạy lệnh net share trong CMD sẽ liệt kê tất cả các thư mục đang được chia sẻ (kể cả share ẩn $) trên máy hiện tại.",
    "tip": "Xem máy đang share gì → net share."
  },
  {
    "id": 89,
    "topic": 4,
    "q": "Administrative share nào tương ứng với thư mục %Systemroot% (thư mục Windows)?",
    "hl": "%Systemroot%",
    "cue": "Admin share của %Systemroot% (Windows)",
    "anchor": "ADMIN$",
    "opts": {
      "A": "IPC$",
      "B": "PRINT$",
      "C": "C$",
      "D": "ADMIN$"
    },
    "ans": "D",
    "explain": "ADMIN$ là administrative share mặc định trỏ thẳng tới thư mục hệ điều hành %Systemroot% (thường là C:\\Windows).",
    "tip": "ADMIN$ = C:\\Windows (%Systemroot%)."
  },
  {
    "id": 90,
    "topic": 4,
    "q": "Administrative share cho thư mục gốc ổ D là gì?",
    "hl": "thư mục gốc ổ D",
    "cue": "Admin share thư mục gốc ổ D",
    "anchor": "D$",
    "opts": {
      "A": "D$",
      "B": "DRIVE_D",
      "C": "D#",
      "D": "ADMIN$"
    },
    "ans": "A",
    "explain": "Windows tự động tạo administrative share cho thư mục gốc mỗi phân vùng ổ đĩa theo dạng <KýTựỔ>$ như C$, D$, E$...",
    "tip": "Gốc ổ D = D$, gốc ổ C = C$."
  },
  {
    "id": 91,
    "topic": 4,
    "q": "Map Network Drive là gì?",
    "hl": "Map Network Drive",
    "cue": "Map Network Drive là gì?",
    "anchor": "Gán ký tự ổ đĩa cho share ở máy xa",
    "opts": {
      "A": "Tạo phân vùng mới trên ổ cứng",
      "B": "Sao chép toàn bộ share folder về máy local",
      "C": "Tạo kết nối trên máy local tới một share folder ở máy xa, gán ký tự ổ đĩa",
      "D": "Chia sẻ ổ đĩa local cho máy khác"
    },
    "ans": "C",
    "explain": "Map Network Drive giúp ánh xạ một thư mục share ở máy xa thành một ký tự ổ đĩa (VD: Y:, Z:) ngay trên máy local để mở nhanh như ổ cứng thật.",
    "tip": "Map Network Drive = Gắn tên ổ đĩa (Y:, Z:) cho thư mục mạng."
  },
  {
    "id": 92,
    "topic": 4,
    "q": "Lệnh nào map share \\\\PC01\\BiMat$ thành ổ Y:?",
    "hl": "thành ổ Y:",
    "cue": "Lệnh map \\\\PC01\\BiMat$ thành ổ Y:",
    "anchor": "net use Y: \\\\PC01\\BiMat$",
    "opts": {
      "A": "net use Y: \\\\PC01\\BiMat$",
      "B": "map Y: \\\\PC01\\BiMat$",
      "C": "net mount Y: \\\\PC01\\BiMat$",
      "D": "net share Y: \\\\PC01\\BiMat$"
    },
    "ans": "A",
    "explain": "Cú pháp chuẩn để map ổ đĩa mạng bằng CMD là: net use <ỔĐĩa>: \\\\<Máy>\\<Share>.",
    "tip": "Dùng (map) share máy khác → net use Y: \\\\Máy\\Share."
  },
  {
    "id": 93,
    "topic": 4,
    "q": "Windows dùng giao thức nào để chia sẻ file và máy in qua mạng?",
    "hl": "giao thức nào để chia sẻ file",
    "cue": "Giao thức chia sẻ file/máy in Windows",
    "anchor": "SMB (Server Message Block)",
    "opts": {
      "A": "HTTP",
      "B": "SNMP",
      "C": "SMB (Server Message Block)",
      "D": "FTP"
    },
    "ans": "C",
    "explain": "Giao thức tiêu chuẩn của Windows để chia sẻ tập tin, thư mục và máy in qua mạng nội bộ là SMB (Server Message Block).",
    "tip": "Chia sẻ file/máy in Windows = Giao thức SMB."
  },
  {
    "id": 94,
    "topic": 4,
    "q": "Công cụ Computer Management được mở bằng lệnh nào?",
    "hl": "Computer Management",
    "cue": "Lệnh mở Computer Management",
    "anchor": "compmgmt.msc",
    "opts": {
      "A": "devmgmt.msc",
      "B": "compmgmt.msc",
      "C": "diskmgmt.msc",
      "D": "services.msc"
    },
    "ans": "B",
    "explain": "Lệnh compmgmt.msc (COMPuter ManaGeMenT) mở công cụ Computer Management để quản lý đĩa, dịch vụ, user và Shared Folders.",
    "tip": "COMP-MGMT = Computer Management."
  },
  {
    "id": 95,
    "topic": 4,
    "q": "Để thấy hộp thoại Advanced Sharing, lab yêu cầu bỏ chọn tùy chọn nào trong Folder Options?",
    "hl": "Advanced Sharing",
    "cue": "Muốn thấy Advanced Sharing thì bỏ chọn gì?",
    "anchor": "Use Sharing Wizard (Recommended)",
    "opts": {
      "A": "Hide extensions for known file types",
      "B": "Hide protected operating system files",
      "C": "Show hidden files",
      "D": "Use Sharing Wizard (Recommended)"
    },
    "ans": "D",
    "explain": "Mặc định Windows dùng Sharing Wizard rút gọn. Muốn thấy nút Advanced Sharing để chỉnh quyền chi tiết, ta bỏ chọn 'Use Sharing Wizard (Recommended)' trong Folder Options.",
    "tip": "Muốn dùng Advanced Sharing → tắt Sharing Wizard đi."
  },
  {
    "id": 96,
    "topic": 4,
    "q": "Quyền Change trong share permission bao gồm những gì?",
    "hl": "Quyền Change",
    "cue": "Quyền Change trong Share gồm gì?",
    "anchor": "Read + Thêm/xóa file-folder, sửa dữ liệu",
    "opts": {
      "A": "Đọc, ghi và thay đổi phân quyền",
      "B": "Chiếm quyền sở hữu file",
      "C": "Chỉ đọc và chạy file",
      "D": "Thêm/xóa file và folder, sửa dữ liệu, cùng mọi quyền của Read"
    },
    "ans": "D",
    "explain": "Quyền Change cho phép làm mọi thứ của Read, cộng thêm tạo mới, sửa nội dung và xóa file/thư mục (nhưng không được sửa phân quyền hay chiếm sở hữu).",
    "tip": "Change = Read + Thêm/Sửa/Xóa (chưa được đổi quyền)."
  },
  {
    "id": 97,
    "topic": 4,
    "q": "Quyền nào trong share permission cho phép thay đổi phân quyền và chiếm quyền sở hữu?",
    "hl": "thay đổi phân quyền và chiếm quyền sở hữu",
    "cue": "Quyền Share cho đổi quyền & chiếm sở hữu",
    "anchor": "Full Control",
    "opts": {
      "A": "Full Control",
      "B": "Read",
      "C": "Modify",
      "D": "Change"
    },
    "ans": "A",
    "explain": "Chỉ có quyền cao nhất là Full Control mới cho phép thay đổi phân quyền (Change permissions) và chiếm quyền sở hữu (Take ownership).",
    "tip": "Đổi quyền + Chiếm sở hữu → chỉ Full Control mới có."
  },
  {
    "id": 98,
    "topic": 4,
    "q": "Với quyền Read trên share, user có thể làm gì?",
    "hl": "quyền Read trên share",
    "cue": "Quyền Read trên Share làm được gì?",
    "anchor": "Xem tên, thuộc tính, dữ liệu & chạy app",
    "opts": {
      "A": "Thay đổi phân quyền",
      "B": "Tạo file mới trong share",
      "C": "Xóa file trong share",
      "D": "Xem tên file/folder, thuộc tính, dữ liệu và chạy ứng dụng"
    },
    "ans": "D",
    "explain": "Quyền Read trên share cho phép xem danh sách file/folder, thuộc tính, đọc dữ liệu và chạy chương trình bên trong nhưng không thể sửa hay xóa.",
    "tip": "Read = Chỉ xem, đọc và chạy — tuyệt đối không ghi/xóa."
  },
  {
    "id": 99,
    "topic": 4,
    "q": "Trong Computer Management → Shared Folders, mục nào cho biết máy nào đang kết nối?",
    "hl": "máy nào đang kết nối",
    "cue": "Biết máy nào đang kết nối (Shared Folders)",
    "anchor": "Sessions",
    "opts": {
      "A": "Services",
      "B": "Shares",
      "C": "Open Files",
      "D": "Sessions"
    },
    "ans": "D",
    "explain": "Trong Shared Folders của Computer Management: mục Sessions hiển thị danh sách các máy/user đang có phiên kết nối tới máy chủ.",
    "tip": "Ai đang kết nối → xem Sessions (phiên)."
  },
  {
    "id": 100,
    "topic": 4,
    "q": "Trong Computer Management → Shared Folders, mục nào cho biết file nào đang được người dùng mạng mở?",
    "hl": "file nào đang được người dùng mạng mở",
    "cue": "Biết file nào đang bị mở (Shared Folders)",
    "anchor": "Open Files",
    "opts": {
      "A": "Open Files",
      "B": "Event Viewer",
      "C": "Shares",
      "D": "Sessions"
    },
    "ans": "A",
    "explain": "Mục Open Files liệt kê chính xác những tập tin nào đang bị người dùng mạng mở và ai đang mở chúng.",
    "tip": "File nào đang bị mở → xem Open Files."
  },
  {
    "id": 101,
    "topic": 4,
    "q": "Thư mục được share với tên BiMat$. Khi PC02 truy cập \\\\PC01 thì sao?",
    "hl": "BiMat$",
    "cue": "Share ẩn BiMat$, truy cập \\\\PC01 thì sao?",
    "anchor": "Không thấy trong list, gõ \\\\PC01\\BiMat$ vẫn vào",
    "opts": {
      "A": "Không thể truy cập bằng bất kỳ cách nào",
      "B": "Chỉ truy cập được bằng lệnh net share",
      "C": "Không thấy BiMat$ trong danh sách, nhưng truy cập trực tiếp \\\\PC01\\BiMat$ vẫn được",
      "D": "Thấy BiMat$ như share thường"
    },
    "ans": "C",
    "explain": "Dấu $ chỉ ẩn tên share khỏi danh sách duyệt chung chứ không khóa truy cập; ai biết đúng đường dẫn \\\\PC01\\BiMat$ (và có quyền) vẫn vào được bình thường.",
    "tip": "Share ẩn $ = Giấu khỏi danh sách, gõ thẳng tên vẫn vào được."
  },
  {
    "id": 102,
    "topic": 4,
    "q": "Một folder có thể được chia sẻ với nhiều tên khác nhau không?",
    "hl": "nhiều tên khác nhau",
    "cue": "1 folder có share được nhiều tên không?",
    "anchor": "Có — bấm Add trong Advanced Sharing",
    "opts": {
      "A": "Có, thêm share name mới bằng nút Add trong Advanced Sharing",
      "B": "Chỉ khi folder nằm trên FAT32",
      "C": "Không, mỗi folder chỉ có một share name",
      "D": "Có, nhưng phải tạo bản copy folder"
    },
    "ans": "A",
    "explain": "Một thư mục vật lý có thể chia sẻ dưới nhiều tên khác nhau bằng nút Add trong Advanced Sharing, mỗi tên gán bộ quyền Share riêng.",
    "tip": "1 thư mục thật có thể mở nhiều 'cửa sổ' (Add thêm share name)."
  },
  {
    "id": 103,
    "topic": 4,
    "q": "Các administrative share như C$, ADMIN$ được tạo ra để làm gì?",
    "hl": "administrative share",
    "cue": "C$, ADMIN$ sinh ra để làm gì?",
    "anchor": "Cho Admin, chương trình & dịch vụ quản lý từ xa",
    "opts": {
      "A": "Cho Administrator, chương trình và dịch vụ quản lý máy tính qua mạng",
      "B": "Lưu trữ profile người dùng",
      "C": "Cho user Guest truy cập dữ liệu",
      "D": "Lưu bản sao lưu hệ thống"
    },
    "ans": "A",
    "explain": "Các Administrative Shares (C$, ADMIN$...) được Windows tạo tự động phục vụ quản trị viên, chương trình và dịch vụ quản trị hệ thống từ xa.",
    "tip": "Administrative share = Cổng hậu quản trị từ xa cho Admin & dịch vụ."
  },
  {
    "id": 104,
    "topic": 4,
    "q": "Tính năng Access-based Enumeration (ABE) có tác dụng gì?",
    "hl": "Access-based Enumeration",
    "cue": "Access-based Enumeration (ABE) làm gì?",
    "anchor": "Ẩn thư mục mà user không có quyền xem",
    "opts": {
      "A": "Ẩn các thư mục mà user không có quyền truy cập khỏi danh sách hiển thị",
      "B": "Mã hóa dữ liệu trên share",
      "C": "Giới hạn dung lượng share",
      "D": "Chặn loại file theo phần mở rộng"
    },
    "ans": "A",
    "explain": "Access-based Enumeration (ABE) giúp user chỉ nhìn thấy những thư mục/file mà họ thực sự có quyền đọc; cái gì không có quyền sẽ bị giấu sạch khỏi mắt họ.",
    "tip": "ABE = Không có quyền thì khỏi nhìn thấy luôn!"
  },
  {
    "id": 105,
    "topic": 4,
    "q": "Khi tạo Map Network Drive, ký tự ổ đĩa cần thỏa điều kiện gì?",
    "hl": "ký tự ổ đĩa",
    "cue": "Điều kiện ký tự ổ đĩa Map Network Drive",
    "anchor": "Không trùng ký tự đang dùng trên local",
    "opts": {
      "A": "Phải là ký tự C",
      "B": "Không trùng với ký tự đã dùng cho ổ đĩa trên máy local",
      "C": "Phải trùng với ký tự ổ trên máy chủ",
      "D": "Phải là ký tự A hoặc B"
    },
    "ans": "B",
    "explain": "Ký tự ổ đĩa mạng phải là chữ cái còn trống, không được trùng với các ổ đĩa vật lý hay ổ mạng đã gán sẵn trên máy local.",
    "tip": "Chọn chữ cái ổ đĩa chưa ai dùng trên máy mình."
  },
  {
    "id": 106,
    "topic": 5,
    "q": "CIFS (Common Internet File System) là tên gọi cũ của phiên bản SMB nào?",
    "hl": "CIFS",
    "cue": "CIFS là tên gọi cũ của SMB nào?",
    "anchor": "SMB 1.0",
    "opts": {
      "A": "SMB 3.0",
      "B": "SMB 2.0",
      "C": "SMB 3.1.1",
      "D": "SMB 1.0"
    },
    "ans": "D",
    "explain": "CIFS (Common Internet File System) là tên gọi cũ của phiên bản SMB 1.0 từ thập niên 1990, nay đã lỗi thời và thường bị tắt vì lý do bảo mật.",
    "tip": "CIFS = Tên cũ thời xưa của SMB 1.0."
  },
  {
    "id": 107,
    "topic": 5,
    "q": "Samba là gì?",
    "hl": "Samba",
    "cue": "Samba là gì?",
    "anchor": "SMB mã nguồn mở trên Linux/Unix",
    "opts": {
      "A": "Công cụ quản lý share trên Windows",
      "B": "Giao thức thay thế SMB",
      "C": "Phiên bản SMB mới nhất của Microsoft",
      "D": "Bản triển khai SMB mã nguồn mở trên Linux/Unix"
    },
    "ans": "D",
    "explain": "Samba là bộ phần mềm mã nguồn mở triển khai lại giao thức SMB trên Linux/Unix để chia sẻ file và máy in mượt mà với Windows.",
    "tip": "Samba = Phiên bản SMB mã nguồn mở cho Linux/Unix."
  },
  {
    "id": 108,
    "topic": 5,
    "q": "SMB là giao thức tầng nào, hoạt động theo mô hình gì?",
    "hl": "tầng nào, hoạt động theo mô hình",
    "cue": "SMB ở tầng nào, mô hình gì?",
    "anchor": "Tầng ứng dụng · Client/Server",
    "opts": {
      "A": "Tầng liên kết dữ liệu, mô hình token ring",
      "B": "Tầng ứng dụng, mô hình client/server (yêu cầu – phản hồi)",
      "C": "Tầng vật lý, mô hình peer-to-peer",
      "D": "Tầng mạng, mô hình broadcast"
    },
    "ans": "B",
    "explain": "SMB hoạt động ở tầng ứng dụng (Application Layer) theo mô hình Client/Server: client gửi yêu cầu (request), server trả phản hồi (response).",
    "tip": "SMB = Tầng Ứng dụng + Client/Server."
  },
  {
    "id": 109,
    "topic": 5,
    "q": "Cổng mặc định khi SMB chạy trực tiếp qua TCP là gì?",
    "hl": "trực tiếp qua TCP",
    "cue": "Cổng SMB chạy trực tiếp qua TCP",
    "anchor": "TCP 445",
    "opts": {
      "A": "UDP 53",
      "B": "TCP 80",
      "C": "TCP 139",
      "D": "TCP 445"
    },
    "ans": "D",
    "explain": "Từ Windows 2000 trở đi, SMB chạy trực tiếp trên TCP sử dụng cổng mặc định cực kỳ quen thuộc là TCP 445.",
    "tip": "SMB trực tiếp qua TCP = Cổng 445!"
  },
  {
    "id": 110,
    "topic": 5,
    "q": "SMB over QUIC sử dụng cổng nào?",
    "hl": "SMB over QUIC",
    "cue": "Cổng SMB over QUIC",
    "anchor": "UDP 443",
    "opts": {
      "A": "TCP 445",
      "B": "UDP 443",
      "C": "TCP 3389",
      "D": "UDP 137"
    },
    "ans": "B",
    "explain": "SMB over QUIC đóng gói SMB trong giao thức QUIC (TLS 1.3 trên UDP) qua cổng UDP 443, giúp truy cập file an toàn qua Internet mà không cần VPN.",
    "tip": "SMB over QUIC = UDP 443 (giống 443 của HTTPS nhưng chạy UDP)."
  },
  {
    "id": 111,
    "topic": 5,
    "q": "SMB qua NetBIOS (NBT) sử dụng các cổng nào?",
    "hl": "NetBIOS (NBT)",
    "cue": "Cổng SMB qua NetBIOS (NBT)",
    "anchor": "UDP 137, 138 & TCP 139",
    "opts": {
      "A": "UDP 137, 138 và TCP 139",
      "B": "TCP 445 và UDP 443",
      "C": "TCP 3389",
      "D": "TCP 20 và 21"
    },
    "ans": "A",
    "explain": "Kiểu cũ chạy SMB qua NetBIOS over TCP/IP (NBT) sử dụng bộ 3 cổng: UDP 137 (Name), UDP 138 (Datagram) và TCP 139 (Session).",
    "tip": "NetBIOS cổ điển = Bộ ba liên tiếp 137, 138 (UDP) & 139 (TCP)."
  },
  {
    "id": 112,
    "topic": 5,
    "q": "Windows 7 / Server 2008 R2 hỗ trợ dialect SMB cao nhất là gì?",
    "hl": "Windows 7 / Server 2008 R2",
    "cue": "Win 7 / Server 2008 R2 hỗ trợ SMB tối đa",
    "anchor": "SMB 2.1",
    "opts": {
      "A": "SMB 2.1",
      "B": "SMB 3.1.1",
      "C": "SMB 2.0.2",
      "D": "SMB 3.0"
    },
    "ans": "A",
    "explain": "Thang phiên bản theo Windows: Vista/2008 dùng 2.0.2 → Windows 7 / Server 2008 R2 hỗ trợ tối đa SMB 2.1.",
    "tip": "Win 7 / Server 2008 R2 = SMB 2.1."
  },
  {
    "id": 113,
    "topic": 5,
    "q": "Windows 8 / Server 2012 đi kèm dialect SMB nào?",
    "hl": "Windows 8 / Server 2012",
    "cue": "Win 8 / Server 2012 đi kèm SMB nào?",
    "anchor": "SMB 3.0",
    "opts": {
      "A": "SMB 2.1",
      "B": "SMB 1.0",
      "C": "SMB 3.0",
      "D": "SMB 3.1.1"
    },
    "ans": "C",
    "explain": "Windows 8 và Windows Server 2012 đánh dấu bước nhảy lớn lên thế hệ SMB 3.0.",
    "tip": "Win 8 / Server 2012 = SMB 3.0."
  },
  {
    "id": 114,
    "topic": 5,
    "q": "Dialect SMB 3.1.1 có từ hệ điều hành nào?",
    "hl": "SMB 3.1.1",
    "cue": "SMB 3.1.1 có từ hệ điều hành nào?",
    "anchor": "Windows 10 / Server 2016 trở lên",
    "opts": {
      "A": "Windows 7 / Server 2008 R2",
      "B": "Windows 10 / Server 2016 trở lên",
      "C": "Windows Vista / Server 2008",
      "D": "Windows XP / Server 2003"
    },
    "ans": "B",
    "explain": "SMB 3.1.1 là dialect mới và bảo mật cao, được giới thiệu từ Windows 10 và Windows Server 2016 trở về sau.",
    "tip": "Win 10 / Server 2016 trở lên = SMB 3.1.1."
  },
  {
    "id": 115,
    "topic": 5,
    "q": "Windows 11 kết nối tới Windows Server 2008 R2 sẽ dùng dialect SMB nào?",
    "hl": "Windows 11 kết nối tới Windows Server 2008 R2",
    "cue": "Win 11 kết nối Server 2008 R2 dùng SMB gì?",
    "anchor": "SMB 2.1 (theo bên thấp hơn)",
    "opts": {
      "A": "SMB 2.1",
      "B": "SMB 3.0",
      "C": "SMB 1.0",
      "D": "SMB 3.1.1"
    },
    "ans": "A",
    "explain": "Khi thương lượng, hai máy luôn chọn dialect cao nhất mà CẢ HAI cùng hỗ trợ. Win 11 hỗ trợ tới 3.1.1, Server 2008 R2 chỉ tới 2.1 → chốt dùng SMB 2.1.",
    "tip": "Thương lượng SMB = Lấy mức cao nhất mà bên yếu hơn hỗ trợ (2008 R2 → 2.1)."
  },
  {
    "id": 116,
    "topic": 5,
    "q": "SMB 2.0.2 (Vista / Server 2008) có điểm mới nào?",
    "hl": "SMB 2.0.2",
    "cue": "Điểm mới SMB 2.0.2 (Vista/2008)",
    "anchor": "Giảm còn 19 lệnh · Durable handle · HMAC-SHA256",
    "opts": {
      "A": "Thiết kế lại, giảm còn 19 lệnh, durable handle, signing HMAC-SHA256",
      "B": "Nén LZ4",
      "C": "SMB over QUIC",
      "D": "Mã hóa AES-128-CCM và Multichannel"
    },
    "ans": "A",
    "explain": "SMB 2.0.2 (Vista/2008) đập đi xây lại SMB1: tinh gọn từ hơn 100 lệnh xuống chỉ còn 19 lệnh, thêm durable handle và ký số HMAC-SHA256.",
    "tip": "SMB 2.0.2 = Cuộc đại tu: còn 19 lệnh + Durable handle + HMAC-SHA256."
  },
  {
    "id": 117,
    "topic": 5,
    "q": "Leasing, large MTU và BranchCache xuất hiện ở dialect nào?",
    "hl": "Leasing, large MTU và BranchCache",
    "cue": "Leasing + Large MTU + BranchCache ở đâu?",
    "anchor": "SMB 2.1",
    "opts": {
      "A": "SMB 3.0",
      "B": "SMB 2.0.2",
      "C": "SMB 1.0",
      "D": "SMB 2.1"
    },
    "ans": "D",
    "explain": "SMB 2.1 (Win 7 / 2008 R2) bổ sung 3 tính năng tối ưu mạng nổi tiếng: Leasing, Large MTU và BranchCache.",
    "tip": "SMB 2.1 = Bộ ba tối ưu: Leasing + Large MTU + BranchCache."
  },
  {
    "id": 118,
    "topic": 5,
    "q": "Mã hóa AES-128-CCM, Multichannel và SMB Direct xuất hiện ở dialect nào?",
    "hl": "AES-128-CCM, Multichannel và SMB Direct",
    "cue": "AES-128-CCM + Multichannel + SMB Direct",
    "anchor": "SMB 3.0",
    "opts": {
      "A": "SMB 3.0",
      "B": "SMB 2.1",
      "C": "SMB 3.0.2",
      "D": "SMB 1.0"
    },
    "ans": "A",
    "explain": "SMB 3.0 (Win 8 / 2012) lần đầu đưa vào mã hóa đầu-cuối AES-128-CCM, SMB Multichannel và SMB Direct (RDMA).",
    "tip": "SMB 3.0 = Bước nhảy lớn: Mã hóa AES-128-CCM + Multichannel + SMB Direct."
  },
  {
    "id": 119,
    "topic": 5,
    "q": "Pre-authentication integrity (SHA-512) là tính năng của dialect nào?",
    "hl": "Pre-authentication integrity",
    "cue": "Pre-authentication integrity (SHA-512)",
    "anchor": "SMB 3.1.1",
    "opts": {
      "A": "SMB 3.0",
      "B": "SMB 2.0.2",
      "C": "SMB 3.1.1",
      "D": "SMB 2.1"
    },
    "ans": "C",
    "explain": "SMB 3.1.1 thêm cơ chế Pre-authentication integrity dùng hàm băm SHA-512 để chống tấn công hạ cấp giao thức ngay từ bước thương lượng.",
    "tip": "3.1.1 = Siêu bảo mật: Pre-auth integrity SHA-512."
  },
  {
    "id": 120,
    "topic": 5,
    "q": "SMB 3.0.2 (Windows 8.1 / Server 2012 R2) có điểm đáng chú ý nào?",
    "hl": "SMB 3.0.2",
    "cue": "Điểm nổi bật SMB 3.0.2 (8.1 / 2012 R2)",
    "anchor": "Gỡ bỏ SMB1 · Cải tiến Scale-Out File Server",
    "opts": {
      "A": "Cho phép gỡ bỏ SMB1, cải tiến Scale-Out File Server",
      "B": "Thêm nén LZ4",
      "C": "Thêm SMB over QUIC",
      "D": "Lần đầu có durable handle"
    },
    "ans": "A",
    "explain": "SMB 3.0.2 (Windows 8.1 / Server 2012 R2) nổi bật với việc cho phép gỡ bỏ hoàn toàn SMB1 và cải tiến Scale-Out File Server.",
    "tip": "3.0.2 (Win 8.1/2012 R2) = Gỡ được SMB1 + nâng cấp Scale-Out File Server."
  },
  {
    "id": 121,
    "topic": 5,
    "q": "Ở bước SESSION_SETUP, SMB xác thực qua cơ chế nào?",
    "hl": "SESSION_SETUP",
    "cue": "Bước SESSION_SETUP xác thực qua gì?",
    "anchor": "SPNEGO (Kerberos trước, NTLM sau)",
    "opts": {
      "A": "Chỉ Basic Authentication",
      "B": "Chứng chỉ TLS bắt buộc",
      "C": "Chỉ NTLM",
      "D": "SPNEGO (ưu tiên Kerberos, có thể quay về NTLM)"
    },
    "ans": "D",
    "explain": "Ở bước SESSION_SETUP, SMB dùng cơ chế thương lượng xác thực SPNEGO: trong Domain sẽ ưu tiên dùng Kerberos, nếu không được mới quay về NTLM.",
    "tip": "SESSION_SETUP = SPNEGO (Kerberos trước, NTLM sau)."
  },
  {
    "id": 122,
    "topic": 5,
    "q": "Ở bước nào của phiên SMB, share permission được kiểm tra?",
    "hl": "share permission được kiểm tra",
    "cue": "Bước SMB kiểm tra Share Permission",
    "anchor": "TREE_CONNECT",
    "opts": {
      "A": "TREE_CONNECT",
      "B": "NEGOTIATE",
      "C": "SESSION_SETUP",
      "D": "LOGOFF"
    },
    "ans": "A",
    "explain": "Bước TREE_CONNECT kết nối vào một thư mục chia sẻ cụ thể (VD: \\\\Server\\Share), nên chính tại đây Share Permission được kiểm tra.",
    "tip": "Vào khu Share (TREE_CONNECT) → kiểm tra vé Share Permission."
  },
  {
    "id": 123,
    "topic": 5,
    "q": "Ở bước nào của phiên SMB, NTFS ACL được kiểm tra và Oplock/Lease được cấp?",
    "hl": "NTFS ACL được kiểm tra",
    "cue": "Bước SMB kiểm tra NTFS ACL & cấp Oplock",
    "anchor": "CREATE",
    "opts": {
      "A": "TREE_CONNECT",
      "B": "CREATE",
      "C": "NEGOTIATE",
      "D": "CLOSE"
    },
    "ans": "B",
    "explain": "Bước CREATE dùng để mở hoặc tạo một file/folder cụ thể, nên lúc này hệ thống kiểm tra NTFS ACL và cấp Oplock/Lease cho file đó.",
    "tip": "Chạm vào file (CREATE) → kiểm tra khóa NTFS ACL & cấp Oplock/Lease."
  },
  {
    "id": 124,
    "topic": 5,
    "q": "Thứ tự kết thúc một phiên SMB là gì?",
    "hl": "Thứ tự kết thúc một phiên SMB",
    "cue": "Thứ tự kết thúc phiên SMB",
    "anchor": "CLOSE → TREE_DISCONNECT → LOGOFF",
    "opts": {
      "A": "CLOSE → TREE_DISCONNECT → LOGOFF",
      "B": "CLOSE → LOGOFF → TREE_DISCONNECT",
      "C": "TREE_DISCONNECT → CLOSE → LOGOFF",
      "D": "LOGOFF → TREE_DISCONNECT → CLOSE"
    },
    "ans": "A",
    "explain": "Đóng phiên theo đúng thứ tự từ trong ra ngoài (ngược lúc mở): Đóng file (CLOSE) → Rời thư mục share (TREE_DISCONNECT) → Đăng xuất phiên (LOGOFF).",
    "tip": "Đóng từ trong ra ngoài: File (CLOSE) → Share (TREE_DISCONNECT) → Phiên (LOGOFF)."
  },
  {
    "id": 125,
    "topic": 5,
    "q": "Ở bước NEGOTIATE, client và server thỏa thuận những gì?",
    "hl": "NEGOTIATE",
    "cue": "Bước NEGOTIATE thỏa thuận gì?",
    "anchor": "Dialect, capabilities, thuật toán mã hóa & nén",
    "opts": {
      "A": "Dialect, khả năng hỗ trợ (signing, encryption, multichannel…), thuật toán mã hóa và nén",
      "B": "Tên share cần kết nối",
      "C": "Ký tự ổ đĩa map",
      "D": "Quyền NTFS trên file"
    },
    "ans": "A",
    "explain": "NEGOTIATE là bước 'bắt tay mở đầu' để client và server thống nhất ngôn ngữ (dialect), tính năng hỗ trợ và thuật toán mã hóa/nén.",
    "tip": "NEGOTIATE = Đàm phán đầu giờ (phiên bản, mã hóa, nén, tính năng)."
  },
  {
    "id": 126,
    "topic": 5,
    "q": "Cơ chế \"Credits\" trong SMB có tác dụng gì?",
    "hl": "Credits",
    "cue": "Cơ chế 'Credits' trong SMB",
    "anchor": "Gửi nhiều yêu cầu song song không quá tải server",
    "opts": {
      "A": "Xác thực người dùng",
      "B": "Tính phí sử dụng share",
      "C": "Cho phép client gửi nhiều yêu cầu song song mà không làm quá tải server",
      "D": "Nén dữ liệu"
    },
    "ans": "C",
    "explain": "Server cấp 'Credits' (hạn mức) cho client để client biết mình được gửi đồng thời bao nhiêu yêu cầu, vừa tăng tốc vừa bảo vệ server khỏi bị quá tải.",
    "tip": "Credits = Hạn mức gửi song song chống quá tải server."
  },
  {
    "id": 127,
    "topic": 5,
    "q": "Cơ chế \"Compounding\" trong SMB là gì?",
    "hl": "Compounding",
    "cue": "Cơ chế 'Compounding' trong SMB",
    "anchor": "Gộp nhiều lệnh vào 1 gói giảm vòng truyền",
    "opts": {
      "A": "Gộp nhiều share thành một namespace",
      "B": "Nén file trước khi gửi",
      "C": "Kết hợp nhiều card mạng",
      "D": "Gộp nhiều lệnh vào một gói để giảm số vòng truyền"
    },
    "ans": "D",
    "explain": "Compounding gom nhiều lệnh liên tiếp (VD: CREATE + READ + CLOSE) vào chung 1 gói tin để tiết kiệm độ trễ mạng (giảm số vòng đi-về).",
    "tip": "Compounding = Gom đơn nhiều lệnh vào 1 gói tin cho nhanh."
  },
  {
    "id": 128,
    "topic": 5,
    "q": "SMB Multichannel mang lại lợi ích gì?",
    "hl": "SMB Multichannel",
    "cue": "Lợi ích SMB Multichannel",
    "anchor": "Dùng nhiều NIC/RSS: cộng băng thông + chịu lỗi",
    "opts": {
      "A": "Giảm số lệnh SMB còn 19",
      "B": "Truy cập qua Internet không cần VPN",
      "C": "Mã hóa dữ liệu bằng TLS 1.3",
      "D": "Dùng nhiều card mạng/hàng đợi RSS cùng lúc, cộng gộp băng thông và chịu lỗi"
    },
    "ans": "D",
    "explain": "SMB Multichannel tận dụng đồng thời nhiều đường mạng/hàng đợi RSS: vừa cộng dồn tốc độ truyền, vừa tự chuyển đường nếu một card mạng bị đứt.",
    "tip": "Multichannel = Đi nhiều làn đường cùng lúc: Nhanh hơn + Chịu lỗi!"
  },
  {
    "id": 129,
    "topic": 6,
    "q": "NTFS permission chỉ có trên ổ đĩa định dạng gì?",
    "hl": "định dạng gì",
    "cue": "NTFS permission chỉ có trên ổ đĩa nào?",
    "anchor": "NTFS",
    "opts": {
      "A": "FAT32",
      "B": "NTFS",
      "C": "exFAT",
      "D": "CDFS"
    },
    "ans": "B",
    "explain": "Đúng như tên gọi, NTFS permission là tính năng gắn liền với hệ thống tệp NTFS; các ổ định dạng FAT32, exFAT hay CDFS không có quyền này.",
    "tip": "NTFS permission chỉ sống được trên ổ đĩa NTFS!"
  },
  {
    "id": 130,
    "topic": 6,
    "q": "Để cấu hình NTFS permission, ta vào tab nào trong Properties của file/folder?",
    "hl": "vào tab nào",
    "cue": "Tab cấu hình NTFS permission",
    "anchor": "Tab Security",
    "opts": {
      "A": "Sharing",
      "B": "Security",
      "C": "Previous Versions",
      "D": "General"
    },
    "ans": "B",
    "explain": "Tab Sharing dùng cho quyền Share, còn muốn chỉnh quyền NTFS cho file/folder ta vào Properties → tab Security.",
    "tip": "NTFS → tab Security; Share → tab Sharing."
  },
  {
    "id": 131,
    "topic": 6,
    "q": "NTFS permission được lưu ở đâu?",
    "hl": "được lưu ở đâu",
    "cue": "NTFS permission được lưu ở đâu?",
    "anchor": "Security Descriptor của từng file/thư mục",
    "opts": {
      "A": "Trong file Registry.pol",
      "B": "Trong Security Descriptor của từng file/thư mục",
      "C": "Trong file SAM",
      "D": "Trong SYSVOL"
    },
    "ans": "B",
    "explain": "Mỗi file hoặc thư mục trên ổ NTFS đều tự mang theo một 'tờ lý lịch bảo mật' gọi là Security Descriptor chứa thông tin phân quyền của chính nó.",
    "tip": "Quyền NTFS nằm ngay trong Security Descriptor của từng file/thư mục."
  },
  {
    "id": 132,
    "topic": 6,
    "q": "Thành phần nào trong Security Descriptor chứa danh sách ACE cấp/chặn quyền?",
    "hl": "chứa danh sách ACE cấp/chặn quyền",
    "cue": "Thành phần chứa ACE cấp/chặn quyền",
    "anchor": "DACL",
    "opts": {
      "A": "SID",
      "B": "SACL",
      "C": "Owner",
      "D": "DACL"
    },
    "ans": "D",
    "explain": "Trong Security Descriptor, DACL (Discretionary Access Control List) chứa danh sách các ACE quy định ai được Allow và ai bị Deny.",
    "tip": "DACL = Danh sách cấp/chặn quyền (Allow/Deny)."
  },
  {
    "id": 133,
    "topic": 6,
    "q": "SACL dùng cho mục đích gì?",
    "hl": "SACL",
    "cue": "SACL dùng để làm gì?",
    "anchor": "Cấu hình kiểm tra truy cập (Audit)",
    "opts": {
      "A": "Cấp quyền truy cập",
      "B": "Cấu hình kiểm tra truy cập (Audit)",
      "C": "Xác định chủ sở hữu",
      "D": "Mã hóa file"
    },
    "ans": "B",
    "explain": "SACL (System Access Control List) không dùng để cấp hay chặn quyền, mà dùng để cấu hình Audit — ghi nhật ký theo dõi ai đã truy cập đối tượng.",
    "tip": "SACL = Sổ camera giám sát (Audit)."
  },
  {
    "id": 134,
    "topic": 6,
    "q": "NTFS permission chia thành hai nhóm nào?",
    "hl": "chia thành hai nhóm nào",
    "cue": "2 nhóm của NTFS permission",
    "anchor": "Basic (Standard) & Advanced (Special)",
    "opts": {
      "A": "Read và Write",
      "B": "Basic (Standard) permission và Advanced (Special) permission",
      "C": "Share và Local",
      "D": "Allow và Deny"
    },
    "ans": "B",
    "explain": "Quyền NTFS chia làm 2 mức: Basic (Standard) là các gói quyền gộp sẵn dễ dùng, còn Advanced (Special) là các quyền chi tiết lẻ bên trong.",
    "tip": "2 nhóm NTFS: Basic (gói sẵn) và Advanced/Special (chi tiết lẻ)."
  },
  {
    "id": 135,
    "topic": 6,
    "q": "Quyền NTFS cơ bản nào cao nhất?",
    "hl": "cao nhất",
    "cue": "Quyền NTFS cơ bản cao nhất",
    "anchor": "Full Control",
    "opts": {
      "A": "Read & Execute",
      "B": "Modify",
      "C": "Write",
      "D": "Full Control"
    },
    "ans": "D",
    "explain": "Full Control là quyền NTFS cơ bản cao nhất, bao gồm toàn bộ quyền đọc/ghi/xóa cộng thêm Change permissions và Take ownership.",
    "tip": "Đỉnh cao nhất trong NTFS = Full Control."
  },
  {
    "id": 136,
    "topic": 6,
    "q": "Bảng phân quyền NTFS có hai cột nào?",
    "hl": "có hai cột nào",
    "cue": "2 cột của bảng phân quyền NTFS",
    "anchor": "Allow và Deny",
    "opts": {
      "A": "Read và Write",
      "B": "Grant và Revoke",
      "C": "Allow và Deny",
      "D": "Local và Network"
    },
    "ans": "C",
    "explain": "Bảng phân quyền NTFS luôn có 2 cột để tích chọn: Allow (cho phép) và Deny (cấm tường minh).",
    "tip": "2 cột quyền NTFS: Allow (Cho) và Deny (Cấm)."
  },
  {
    "id": 137,
    "topic": 6,
    "q": "Hai special permission đặc biệt quan trọng là gì?",
    "hl": "Hai special permission",
    "cue": "2 special permission đặc biệt quan trọng",
    "anchor": "Change permissions & Take ownership",
    "opts": {
      "A": "List Folder và Traverse Folder",
      "B": "Read Data và Write Data",
      "C": "Change permissions và Take ownership",
      "D": "Delete và Create Files"
    },
    "ans": "C",
    "explain": "Hai special permission cực kỳ nhạy cảm là Change permissions (sửa phân quyền của file) và Take ownership (chiếm làm chủ sở hữu file).",
    "tip": "2 quyền đặc biệt tối cao: Đổi quyền (Change permissions) & Chiếm chủ (Take ownership)."
  },
  {
    "id": 138,
    "topic": 6,
    "q": "Owner mặc định của một đối tượng NTFS là ai?",
    "hl": "Owner mặc định",
    "cue": "Owner mặc định của đối tượng NTFS",
    "anchor": "Người tạo ra đối tượng",
    "opts": {
      "A": "Người tạo ra đối tượng (nếu là thành viên Administrators có thể là nhóm Administrators)",
      "B": "Luôn là group Everyone",
      "C": "Luôn là SYSTEM",
      "D": "Luôn là Guest"
    },
    "ans": "A",
    "explain": "Ai tạo ra file/thư mục thì mặc định là Owner của đối tượng đó (riêng nếu người tạo thuộc nhóm Administrators thì Owner thường là nhóm Administrators).",
    "tip": "Ai đẻ ra file thì mặc định làm Owner (chủ sở hữu)."
  },
  {
    "id": 139,
    "topic": 6,
    "q": "Quyền Modify trên thư mục tương đương tổ hợp nào?",
    "hl": "Quyền Modify",
    "cue": "Modify trên thư mục = tổ hợp nào?",
    "anchor": "Read & Execute + Write + Delete",
    "opts": {
      "A": "Read + Write",
      "B": "Read & Execute + Write + Delete",
      "C": "Full Control trừ Read",
      "D": "List Folder Contents + Write"
    },
    "ans": "B",
    "explain": "Modify mạnh hơn Read & Execute + Write ở chỗ có thêm quyền xóa (Delete), nhưng vẫn chưa có Change permissions và Take ownership như Full Control.",
    "tip": "Modify = Read & Execute + Write + Delete."
  },
  {
    "id": 140,
    "topic": 6,
    "q": "Điểm khác nhau giữa \"List Folder Contents\" và \"Read & Execute\" là gì?",
    "hl": "List Folder Contents",
    "cue": "Khác biệt List Folder vs Read & Execute",
    "anchor": "List chỉ kế thừa thư mục · R&E cả file + thư mục",
    "opts": {
      "A": "List Folder Contents cho phép xóa file",
      "B": "List Folder Contents chỉ kế thừa cho thư mục, Read & Execute kế thừa xuống cả file và thư mục con",
      "C": "Read & Execute chỉ áp dụng cho thư mục",
      "D": "Không có khác biệt"
    },
    "ans": "B",
    "explain": "Hai quyền này có tập quyền con giống nhau nhưng khác phạm vi kế thừa: List Folder Contents chỉ truyền xuống thư mục, còn Read & Execute truyền xuống cả file lẫn thư mục con.",
    "tip": "List Folder = Chỉ thư mục; Read & Execute = Cả file lẫn thư mục."
  },
  {
    "id": 141,
    "topic": 6,
    "q": "Quyền Read cơ bản gồm những special permission nào?",
    "hl": "Quyền Read cơ bản",
    "cue": "Quyền Read cơ bản gồm 4 special nào?",
    "anchor": "Read Data · Attributes · Ext. Attributes · Permissions",
    "opts": {
      "A": "Read Data, Read Attributes, Read Extended Attributes, Read Permissions",
      "B": "Read Data và Write Data",
      "C": "Read Attributes và Take Ownership",
      "D": "Read Data và Delete"
    },
    "ans": "A",
    "explain": "Quyền Read cơ bản là gói gộp của 4 quyền đọc chi tiết: đọc dữ liệu, đọc thuộc tính, đọc thuộc tính mở rộng và đọc phân quyền.",
    "tip": "Read cơ bản = 4 chữ Read (Data, Attributes, Extended Attributes, Permissions)."
  },
  {
    "id": 142,
    "topic": 6,
    "q": "\"Cấm tường minh\" (Deny Explicitly) là gì?",
    "hl": "Deny Explicitly",
    "cue": "Cấm tường minh (Deny Explicitly)",
    "anchor": "Đánh dấu tích vào cột Deny",
    "opts": {
      "A": "Quyền bị kế thừa từ thư mục cha",
      "B": "Đánh dấu chọn vào cột Deny cho user/group",
      "C": "User bị disable",
      "D": "User không được phân quyền nào cả"
    },
    "ans": "B",
    "explain": "Cấm tường minh (Deny Explicitly) là khi quản trị viên chủ động tích thẳng vào cột Deny cho user hoặc group đó.",
    "tip": "Tường minh (Explicit) = Tích thẳng tay vào ô Deny."
  },
  {
    "id": 143,
    "topic": 6,
    "q": "\"Cấm ngầm định\" (Deny Implicitly) xảy ra khi nào?",
    "hl": "Deny Implicitly",
    "cue": "Cấm ngầm định (Deny Implicitly)",
    "anchor": "Không được gán bất kỳ quyền nào",
    "opts": {
      "A": "User bị khóa tài khoản",
      "B": "User thuộc group Guests",
      "C": "Đánh dấu Deny cho user",
      "D": "User không được gán bất kỳ quyền nào"
    },
    "ans": "D",
    "explain": "Cấm ngầm định (Deny Implicitly) xảy ra tự nhiên khi user không hề có mặt trong danh sách Allow (không được cấp quyền nào → mặc nhiên không vào được).",
    "tip": "Ngầm định (Implicit) = Không cho quyền gì thì tự hiểu là cấm!"
  },
  {
    "id": 144,
    "topic": 6,
    "q": "Tính kế thừa (inheritance) trong NTFS là gì?",
    "hl": "Tính kế thừa",
    "cue": "Tính kế thừa (Inheritance) trong NTFS",
    "anchor": "Tự chép ACL từ thư mục cha xuống con",
    "opts": {
      "A": "Sao chép quyền share sang NTFS",
      "B": "Tự động sao chép ACL từ thư mục cha xuống đối tượng con",
      "C": "Chuyển owner từ cha sang con",
      "D": "Sao chép quyền giữa các ổ đĩa"
    },
    "ans": "B",
    "explain": "Tính kế thừa (Inheritance) giúp các file và thư mục con tự động thừa hưởng bộ quyền ACL từ thư mục cha để admin đỡ phải chỉnh tay từng file.",
    "tip": "Inheritance = Con tự thừa hưởng quyền từ thư mục Cha."
  },
  {
    "id": 145,
    "topic": 6,
    "q": "Khi Disable inheritance, Windows đưa ra hai lựa chọn nào?",
    "hl": "Disable inheritance",
    "cue": "2 lựa chọn khi Disable inheritance",
    "anchor": "Convert thành explicit HOẶC Remove hết",
    "opts": {
      "A": "Copy hoặc Move",
      "B": "Allow hoặc Deny",
      "C": "Convert inherited permissions into explicit permissions hoặc Remove all inherited permissions",
      "D": "Take ownership hoặc Change permissions"
    },
    "ans": "C",
    "explain": "Khi tắt kế thừa (Disable inheritance), Windows luôn hỏi bạn muốn: chuyển quyền kế thừa thành quyền gán trực tiếp (Convert) hay xóa sạch chúng đi (Remove).",
    "tip": "Tắt kế thừa = 2 lựa chọn: Convert (giữ lại sửa) hoặc Remove (xóa sạch)."
  },
  {
    "id": 146,
    "topic": 6,
    "q": "Tùy chọn \"Replace all child object permission entries with inheritable permission entries from this object\" có tác dụng gì?",
    "hl": "Replace all child object",
    "cue": "Replace all child object permission entries...",
    "anchor": "Ép toàn bộ cây con lấy lại quyền từ cha",
    "opts": {
      "A": "Ép toàn bộ cây con lấy lại quyền từ thư mục hiện tại",
      "B": "Chuyển owner cho Administrator",
      "C": "Xóa toàn bộ quyền của thư mục con",
      "D": "Tắt kế thừa cho thư mục con"
    },
    "ans": "A",
    "explain": "Tùy chọn này đẩy mạnh toàn bộ quyền có thể kế thừa từ thư mục cha ghi đè xuống mọi thư mục con và file bên dưới, xóa sạch các chỉnh tay lẻ tẻ trước đó.",
    "tip": "Replace all child... = Đẩy quyền từ cha xuống đè lại toàn bộ cây con."
  },
  {
    "id": 147,
    "topic": 6,
    "q": "U1 thuộc G1 (Allow Read) và G2 (Allow Write) trên folder DATA. Quyền hiệu lực của U1 là gì?",
    "hl": "Allow Read) và G2 (Allow Write",
    "cue": "U1: G1 (Allow Read) + G2 (Allow Write)",
    "anchor": "Read + Write (Allow cộng dồn)",
    "opts": {
      "A": "Không có quyền",
      "B": "Chỉ Write",
      "C": "Read + Write",
      "D": "Chỉ Read"
    },
    "ans": "C",
    "explain": "Quy tắc tổng hợp quyền NTFS: các quyền Allow từ nhiều group khác nhau sẽ được CỘNG DỒN lại (Allow Read + Allow Write = Read + Write).",
    "tip": "Nhiều Allow từ các nhóm khác nhau → CỘNG DỒN lại hết!"
  },
  {
    "id": 148,
    "topic": 6,
    "q": "U1 thuộc G1 (Allow Read) và G2 (Deny Read) trên folder DATA. Quyền hiệu lực của U1 là gì?",
    "hl": "Deny Read",
    "cue": "U1: G1 (Allow Read) + G2 (Deny Read)",
    "anchor": "Deny Read (Cùng cấp: Deny thắng Allow!)",
    "opts": {
      "A": "Deny Read",
      "B": "Allow Read",
      "C": "Full Control",
      "D": "Read + Write"
    },
    "ans": "A",
    "explain": "Ở cùng cấp (cùng gán trên folder DATA), Deny luôn có độ ưu tiên cao hơn và phủ quyết Allow (lưu ý: nếu khác cấp thì Explicit Allow thắng Inherited Deny). U1 vừa có Allow Read vừa bị Deny Read trên DATA → kết quả là Deny Read.",
    "tip": "Cùng cấp thì 1 phiếu Deny phủ quyết Allow (còn khác cấp: Explicit Allow > Inherited Deny)!"
  },
  {
    "id": 149,
    "topic": 6,
    "q": "Để xem quyền tổng hợp (effective permission) của một user, ta vào đâu?",
    "hl": "effective permission",
    "cue": "Xem quyền tổng hợp (Effective Permissions)",
    "anchor": "Security → Advanced → Effective Permissions",
    "opts": {
      "A": "Properties → Sharing → Permissions",
      "B": "lusrmgr.msc → Properties của user",
      "C": "Computer Management → Shared Folders",
      "D": "Properties → Security → Advanced → Effective Permissions"
    },
    "ans": "D",
    "explain": "Để Windows tự tính hộ quyền thực tế cuối cùng của một user (đã cộng nhóm và xét Deny), ta mở Properties → Security → Advanced → Effective Permissions.",
    "tip": "Xem quyền tổng hợp → Security → Advanced → Effective Permissions."
  },
  {
    "id": 150,
    "topic": 6,
    "q": "Trường \"Applies to\" trong Advanced Security Settings quyết định điều gì?",
    "hl": "Applies to",
    "cue": "Trường 'Applies to' quyết định gì?",
    "anchor": "Phạm vi áp dụng (thư mục, thư mục con, file)",
    "opts": {
      "A": "Thời gian quyền có hiệu lực",
      "B": "User nào là owner",
      "C": "Phạm vi áp dụng của quyền (thư mục, thư mục con, file)",
      "D": "Loại hệ thống tập tin"
    },
    "ans": "C",
    "explain": "Trường 'Applies to' cho phép chỉ định quyền này áp vào đâu: chỉ thư mục này, thư mục này + thư mục con + file, hay chỉ file bên trong...",
    "tip": "Applies to = Áp dụng tới đâu (thư mục, thư mục con, hay file)."
  },
  {
    "id": 151,
    "topic": 6,
    "q": "Copy một folder sang vị trí khác (cùng hoặc khác volume), quyền NTFS của bản copy thế nào?",
    "hl": "Copy một folder",
    "cue": "Copy folder sang vị trí khác (NTFS)",
    "anchor": "Kế thừa quyền đích · Người copy là Owner",
    "opts": {
      "A": "Chuyển thành Everyone Full Control",
      "B": "Kế thừa quyền thư mục đích, người copy thành Owner",
      "C": "Mất toàn bộ quyền",
      "D": "Giữ nguyên quyền gốc"
    },
    "ans": "B",
    "explain": "Khi Copy, hệ điều hành tạo ra một bản sao hoàn toàn mới tại thư mục đích → nó kế thừa quyền của thư mục đích và người thực hiện copy trở thành Owner.",
    "tip": "Copy = Tạo file mới → Kế thừa quyền đích + Người copy làm Owner."
  },
  {
    "id": 152,
    "topic": 6,
    "q": "Move folder trong cùng một volume thì quyền NTFS gán trực tiếp (explicit) thế nào?",
    "hl": "trong cùng một volume",
    "cue": "Move folder TRONG CÙNG 1 volume NTFS",
    "anchor": "GIỮ NGUYÊN quyền explicit!",
    "opts": {
      "A": "Chuyển owner sang Administrator",
      "B": "Bị thay bằng quyền thư mục đích",
      "C": "Được giữ nguyên",
      "D": "Bị xóa toàn bộ"
    },
    "ans": "C",
    "explain": "Move trong CÙNG một ổ (volume NTFS) chỉ thay đổi con trỏ vị trí trong bảng MFT chứ không tạo lại file, nên quyền NTFS gán trực tiếp (explicit) được GIỮ NGUYÊN!",
    "tip": "Move CÙNG ổ NTFS = Duy nhất trường hợp GIỮ NGUYÊN quyền cũ!"
  },
  {
    "id": 153,
    "topic": 6,
    "q": "Move folder sang volume khác thì quyền NTFS thế nào?",
    "hl": "sang volume khác",
    "cue": "Move folder SANG VOLUME KHÁC",
    "anchor": "Kế thừa quyền đích (Copy + Delete)",
    "opts": {
      "A": "Chỉ giữ quyền Deny",
      "B": "Kế thừa quyền thư mục đích (thực chất là copy + delete)",
      "C": "Giữ nguyên quyền gốc",
      "D": "Mất toàn bộ quyền"
    },
    "ans": "B",
    "explain": "Move sang một volume (ổ đĩa) khác về bản chất là Copy sang ổ mới rồi Delete ở ổ cũ → bản mới ở ổ đích sẽ kế thừa quyền của thư mục đích.",
    "tip": "Move KHÁC ổ = Copy + Delete → Kế thừa quyền đích!"
  },
  {
    "id": 154,
    "topic": 6,
    "q": "Copy file từ ổ NTFS sang ổ FAT32 thì quyền NTFS thế nào?",
    "hl": "sang ổ FAT32",
    "cue": "Copy file từ NTFS sang FAT32",
    "anchor": "MẤT toàn bộ quyền NTFS",
    "opts": {
      "A": "Chỉ giữ quyền của Owner",
      "B": "Mất toàn bộ quyền",
      "C": "Chuyển thành share permission",
      "D": "Giữ nguyên quyền"
    },
    "ans": "B",
    "explain": "Vì hệ thống tập tin FAT32 hoàn toàn không có cấu trúc lưu trữ quyền NTFS, nên copy từ NTFS sang FAT32 sẽ mất sạch mọi quyền NTFS.",
    "tip": "Sang FAT32 = Mất trắng toàn bộ quyền NTFS."
  },
  {
    "id": 155,
    "topic": 6,
    "q": "Ai luôn có quyền thay đổi permission trên một đối tượng NTFS?",
    "hl": "luôn có quyền thay đổi permission",
    "cue": "Ai LUÔN có quyền sửa permission NTFS?",
    "anchor": "Owner (chủ sở hữu)",
    "opts": {
      "A": "Guest",
      "B": "Group Users",
      "C": "Owner (chủ sở hữu)",
      "D": "Group Everyone"
    },
    "ans": "C",
    "explain": "Chủ sở hữu (Owner) có đặc quyền tối thượng là luôn được phép sửa đổi phân quyền (Change permissions) trên đối tượng NTFS mà mình sở hữu.",
    "tip": "Chủ nhà (Owner) luôn có quyền đổi ổ khóa!"
  },
  {
    "id": 156,
    "topic": 7,
    "q": "FSRM là viết tắt của gì?",
    "hl": "FSRM là viết tắt",
    "cue": "FSRM viết tắt của gì?",
    "anchor": "File Server Resource Manager",
    "opts": {
      "A": "File Security Rights Manager",
      "B": "File Share Remote Monitor",
      "C": "File System Recovery Manager",
      "D": "File Server Resource Manager"
    },
    "ans": "D",
    "explain": "FSRM là viết tắt của File Server Resource Manager — bộ công cụ quản trị tài nguyên lưu trữ nâng cao trên Windows Server.",
    "tip": "FSRM = File Server Resource Manager."
  },
  {
    "id": 157,
    "topic": 7,
    "q": "FSRM quản lý dữ liệu chủ yếu ở mức nào?",
    "hl": "chủ yếu ở mức nào",
    "cue": "FSRM quản lý dữ liệu chủ yếu ở mức nào?",
    "anchor": "Thư mục (Folder)",
    "opts": {
      "A": "Từng user trên toàn forest",
      "B": "Từng gói tin mạng",
      "C": "Thư mục",
      "D": "Từng tiến trình"
    },
    "ans": "C",
    "explain": "Điểm mạnh lớn nhất của FSRM so với Disk Quota truyền thống là quản lý hạn ngạch và chặn file trực tiếp ở mức Thư mục (Folder).",
    "tip": "Disk Quota = Mức Volume; FSRM = Mức Thư mục (Folder)."
  },
  {
    "id": 158,
    "topic": 7,
    "q": "Chức năng nào của FSRM chặn loại file được lưu theo phần mở rộng?",
    "hl": "chặn loại file được lưu theo phần mở rộng",
    "cue": "Chức năng FSRM chặn file theo đuôi",
    "anchor": "File Screening",
    "opts": {
      "A": "Storage Reports",
      "B": "File Screening",
      "C": "Quota Management",
      "D": "Classification"
    },
    "ans": "B",
    "explain": "File Screening (sàng lọc tập tin) cho phép chặn hoặc giám sát các file được lưu dựa trên phần mở rộng (như *.mp3, *.mp4, *.exe).",
    "tip": "Chặn đuôi file (.mp3, .exe) → File Screening."
  },
  {
    "id": 159,
    "topic": 7,
    "q": "Hard quota trong FSRM có đặc điểm gì?",
    "hl": "Hard quota",
    "cue": "Đặc điểm Hard quota (FSRM)",
    "anchor": "CHẶN cứng không cho ghi vượt giới hạn",
    "opts": {
      "A": "Chỉ tạo báo cáo",
      "B": "Chặn không cho ghi vượt giới hạn",
      "C": "Tự động xóa file cũ",
      "D": "Cho phép vượt, chỉ cảnh báo"
    },
    "ans": "B",
    "explain": "Hard quota là hạn ngạch cứng: chạm trần dung lượng là chặn đứng, không cho user lưu thêm bất kỳ dữ liệu nào nữa.",
    "tip": "Hard (Cứng) = Đầy là chặn thẳng tay."
  },
  {
    "id": 160,
    "topic": 7,
    "q": "Soft quota trong FSRM có đặc điểm gì?",
    "hl": "Soft quota",
    "cue": "Đặc điểm Soft quota (FSRM)",
    "anchor": "CHO VƯỢT, chỉ cảnh báo để giám sát",
    "opts": {
      "A": "Xóa file vượt giới hạn",
      "B": "Chặn ghi khi vượt giới hạn",
      "C": "Khóa tài khoản người dùng",
      "D": "Cho phép vượt giới hạn, chỉ cảnh báo – dùng để giám sát"
    },
    "ans": "D",
    "explain": "Soft quota là hạn ngạch mềm: vẫn cho phép ghi vượt mức nhưng sẽ phát thông báo/cảnh báo để quản trị viên theo dõi, giám sát.",
    "tip": "Soft (Mềm) = Vẫn cho vượt, chỉ nhắc nhở để giám sát."
  },
  {
    "id": 161,
    "topic": 7,
    "q": "Disk Quota là tính năng của hệ thống tập tin nào?",
    "hl": "Disk Quota là tính năng",
    "cue": "Disk Quota thuộc hệ thống tập tin nào?",
    "anchor": "NTFS",
    "opts": {
      "A": "exFAT",
      "B": "FAT32",
      "C": "NTFS",
      "D": "CDFS"
    },
    "ans": "C",
    "explain": "NTFS Disk Quota là tính năng tích hợp sẵn của hệ thống tệp NTFS (FAT32, exFAT hay CDFS không có tab Quota).",
    "tip": "Disk Quota cũng chỉ có trên NTFS!"
  },
  {
    "id": 162,
    "topic": 7,
    "q": "Disk Quota được cấu hình ở đâu?",
    "hl": "Disk Quota được cấu hình ở đâu",
    "cue": "Nơi cấu hình NTFS Disk Quota",
    "anchor": "Volume Properties → tab Quota",
    "opts": {
      "A": "Volume Properties → tab Quota",
      "B": "Server Manager → Features",
      "C": "FSRM → File Screens",
      "D": "Folder Properties → tab Security"
    },
    "ans": "A",
    "explain": "Vì Disk Quota áp dụng cho toàn bộ phân vùng ổ đĩa, ta cấu hình nó bằng cách chuột phải vào ổ đĩa (Volume Properties) → chọn tab Quota.",
    "tip": "Chỉnh Disk Quota → Chuột phải Ổ đĩa (Volume) → tab Quota."
  },
  {
    "id": 163,
    "topic": 7,
    "q": "File Screening trong FSRM có hai chế độ nào?",
    "hl": "hai chế độ nào",
    "cue": "2 chế độ File Screening (FSRM)",
    "anchor": "Active Screening & Passive Screening",
    "opts": {
      "A": "Include và Exclude",
      "B": "Active Screening và Passive Screening",
      "C": "Hard và Soft",
      "D": "Allow và Deny"
    },
    "ans": "B",
    "explain": "File Screening có 2 chế độ: Active Screening (chặn thật không cho lưu) và Passive Screening (cho lưu nhưng ghi log/cảnh báo).",
    "tip": "2 chế độ Screening: Active (Chặn) và Passive (Chỉ báo)."
  },
  {
    "id": 164,
    "topic": 7,
    "q": "Báo cáo \"Duplicate Files\" trong FSRM liệt kê gì?",
    "hl": "Duplicate Files",
    "cue": "Báo cáo 'Duplicate Files' liệt kê gì?",
    "anchor": "Các tập tin có dấu hiệu trùng lặp",
    "opts": {
      "A": "Các tập tin theo owner",
      "B": "Các quota vượt ngưỡng",
      "C": "Các tập tin có dấu hiệu trùng lặp",
      "D": "Các tập tin lớn"
    },
    "ans": "C",
    "explain": "Báo cáo Duplicate Files quét và liệt kê các tập tin bị lưu trùng lặp nhiều nơi trên server giúp admin tiết kiệm dung lượng.",
    "tip": "Duplicate = Trùng lặp."
  },
  {
    "id": 165,
    "topic": 7,
    "q": "Trên Windows Server 2008 R2, FSRM được cài dưới dạng Role Service của role nào?",
    "hl": "Role Service của role nào",
    "cue": "Server 2008 R2: FSRM thuộc Role nào?",
    "anchor": "File Services",
    "opts": {
      "A": "Print and Document Services",
      "B": "Active Directory Domain Services",
      "C": "File Services",
      "D": "Remote Desktop Services"
    },
    "ans": "C",
    "explain": "Trên Windows Server 2008 R2, để có FSRM ta vào Server Manager cài nó dưới dạng một Role Service nằm trong role File Services.",
    "tip": "FSRM nằm trong role File Services."
  },
  {
    "id": 166,
    "topic": 7,
    "q": "Active Screening khác Passive Screening ở điểm nào?",
    "hl": "Active Screening khác Passive Screening",
    "cue": "Active vs Passive Screening",
    "anchor": "Active = NGĂN lưu · Passive = CHO lưu + báo",
    "opts": {
      "A": "Active chỉ ghi log; Passive chặn file",
      "B": "Active ngăn lưu file bị cấm; Passive cho lưu nhưng giám sát/thông báo",
      "C": "Không khác nhau",
      "D": "Active áp dụng cho volume; Passive cho thư mục"
    },
    "ans": "B",
    "explain": "Active = hành động mạnh (chặn lưu file cấm); Passive = thụ động (vẫn cho lưu để theo dõi/thông báo).",
    "tip": "Active = Chặn thật; Passive = Cho lưu để theo dõi."
  },
  {
    "id": 167,
    "topic": 7,
    "q": "File Group trong FSRM gồm hai thành phần nào?",
    "hl": "File Group trong FSRM",
    "cue": "2 thành phần của File Group (FSRM)",
    "anchor": "Files to include & Files to exclude",
    "opts": {
      "A": "Hard và Soft",
      "B": "Files to include và Files to exclude",
      "C": "Owner và Path",
      "D": "Template và Auto apply"
    },
    "ans": "B",
    "explain": "Một File Group định nghĩa nhóm định dạng file thông qua 2 danh sách: Files to include (đưa vào nhóm) và Files to exclude (ngoại lệ loại trừ ra).",
    "tip": "File Group = Include (đưa vào) + Exclude (loại trừ)."
  },
  {
    "id": 168,
    "topic": 7,
    "q": "Tính năng Auto apply quota trong FSRM dùng để làm gì?",
    "hl": "Auto apply quota",
    "cue": "Auto apply quota (FSRM) dùng để làm gì?",
    "anchor": "Mỗi thư mục con tự có quota riêng (Home Folder)",
    "opts": {
      "A": "Tự động xóa file khi đầy",
      "B": "Tự động gửi email cho mọi user",
      "C": "Tự động tạo File Group",
      "D": "Mỗi thư mục con tự có quota riêng (ví dụ Home Folder)"
    },
    "ans": "D",
    "explain": "Auto apply quota giúp gán mẫu quota lên thư mục cha (VD: \\Homes) để mỗi thư mục con của từng user (hiện có và tạo sau này) tự động có 1 quota riêng độc lập.",
    "tip": "Auto apply quota = Sinh quota riêng cho từng thư mục con (rất hợp Home Folder)."
  },
  {
    "id": 169,
    "topic": 7,
    "q": "Biến [Source Io Owner] trong thông báo FSRM có ý nghĩa gì?",
    "hl": "[Source Io Owner]",
    "cue": "Biến [Source Io Owner] nghĩa là gì?",
    "anchor": "Tên user thực hiện thao tác I/O gây vượt",
    "opts": {
      "A": "Tỷ lệ quota đã dùng",
      "B": "Đường dẫn đang áp dụng quota",
      "C": "Email quản trị mặc định",
      "D": "Tên người dùng thực hiện thao tác I/O gây vượt ngưỡng"
    },
    "ans": "D",
    "explain": "Trong email/log cảnh báo của FSRM, biến [Source Io Owner] tự động điền tên user vừa thực hiện thao tác ghi (I/O) làm vượt ngưỡng.",
    "tip": "[Source Io Owner] = Thủ phạm (user) vừa ghi làm đầy quota."
  },
  {
    "id": 170,
    "topic": 7,
    "q": "Biến [Quota Used Percent] có ý nghĩa gì?",
    "hl": "[Quota Used Percent]",
    "cue": "Biến [Quota Used Percent] nghĩa là gì?",
    "anchor": "Tỷ lệ % dung lượng quota đã dùng",
    "opts": {
      "A": "Ngưỡng phát sinh thông báo",
      "B": "Dung lượng còn trống",
      "C": "Giới hạn quota theo MB",
      "D": "Tỷ lệ dung lượng quota đã sử dụng"
    },
    "ans": "D",
    "explain": "Biến [Quota Used Percent] hiển thị con số phần trăm (%) dung lượng hạn ngạch đã dùng tới thời điểm phát sinh cảnh báo.",
    "tip": "[Quota Used Percent] = Phần trăm (%) quota đã dùng."
  },
  {
    "id": 171,
    "topic": 7,
    "q": "Để FSRM gửi email cảnh báo, cấu hình SMTP ở đâu?",
    "hl": "cấu hình SMTP ở đâu",
    "cue": "Cấu hình SMTP gửi email trong FSRM",
    "anchor": "Configure Options → tab E-mail Notifications",
    "opts": {
      "A": "FSRM → Configure Options → tab E-mail Notifications",
      "B": "Event Viewer → Subscriptions",
      "C": "Group Policy → Administrative Templates",
      "D": "Disk Properties → Quota"
    },
    "ans": "A",
    "explain": "Muốn FSRM gửi được email cảnh báo, ta phải khai báo địa chỉ SMTP server trong FSRM → Configure Options → tab E-mail Notifications.",
    "tip": "Cấu hình SMTP cho FSRM → Configure Options → E-mail Notifications."
  },
  {
    "id": 172,
    "topic": 7,
    "q": "Với mỗi ngưỡng thông báo quota (ví dụ 85%), FSRM có thể thực hiện những hành động nào?",
    "hl": "những hành động nào",
    "cue": "4 hành động tại ngưỡng quota FSRM",
    "anchor": "Email · Event log · Command/Script · Report",
    "opts": {
      "A": "Chỉ xóa file",
      "B": "Chỉ ghi Event log",
      "C": "Gửi email, ghi Event log, chạy Command/Script, tạo báo cáo",
      "D": "Chỉ khóa tài khoản"
    },
    "ans": "C",
    "explain": "Tại mỗi ngưỡng cảnh báo (VD: 85%), FSRM hỗ trợ đủ 4 loại hành động tự động: Gửi E-mail, ghi Event Log, chạy Command/Script và sinh Report.",
    "tip": "4 tuyệt chiêu của ngưỡng FSRM: Email – Event log – Script – Report."
  },
  {
    "id": 173,
    "topic": 7,
    "q": "Báo cáo \"Least Recently Accessed\" liệt kê gì?",
    "hl": "Least Recently Accessed",
    "cue": "Báo cáo 'Least Recently Accessed'",
    "anchor": "File lâu ngày không được truy cập",
    "opts": {
      "A": "Các tập tin không được truy cập trong khoảng thời gian đã cấu hình",
      "B": "Các tập tin bị trùng",
      "C": "Các quota vượt ngưỡng",
      "D": "Các tập tin lớn nhất"
    },
    "ans": "A",
    "explain": "Least Recently Accessed (ít được truy cập gần đây nhất) tìm ra các file 'bám bụi' lâu ngày không ai mở để cân nhắc lưu trữ hoặc xóa.",
    "tip": "Least Recently Accessed = File bỏ quên lâu ngày không ai mở."
  },
  {
    "id": 174,
    "topic": 7,
    "q": "Disk Quota tính dung lượng của user dựa trên yếu tố nào?",
    "hl": "tính dung lượng của user dựa trên",
    "cue": "Disk Quota tính dung lượng theo yếu tố nào?",
    "anchor": "Quyền sở hữu (Ownership) của file",
    "opts": {
      "A": "Share permission",
      "B": "Vị trí folder chứa file",
      "C": "Tên file",
      "D": "Quyền sở hữu (ownership) của file"
    },
    "ans": "D",
    "explain": "NTFS Disk Quota cộng tổng dung lượng của một user dựa trên việc user đó là Owner (chủ sở hữu) của những file nào trên volume — không phụ thuộc file nằm ở folder nào.",
    "tip": "Disk Quota tính tiền theo Chủ sở hữu (Ownership) của file!"
  },
  {
    "id": 175,
    "topic": 7,
    "q": "Phạm vi và đối tượng áp dụng của NTFS Disk Quota là gì?",
    "hl": "Phạm vi và đối tượng áp dụng",
    "cue": "Phạm vi & đối tượng NTFS Disk Quota",
    "anchor": "Toàn volume · Theo từng user",
    "opts": {
      "A": "Toàn domain",
      "B": "Từng file",
      "C": "Từng thư mục, không phân biệt user",
      "D": "Toàn volume, theo từng user"
    },
    "ans": "D",
    "explain": "NTFS Disk Quota có phạm vi áp dụng trên cả phân vùng ổ đĩa (toàn volume) và theo dõi giới hạn riêng cho từng tài khoản user.",
    "tip": "NTFS Disk Quota = Toàn Volume + Theo từng User."
  },
  {
    "id": 176,
    "topic": 7,
    "q": "NTFS Disk Quota thông báo khi vượt ngưỡng bằng cách nào?",
    "hl": "thông báo khi vượt ngưỡng",
    "cue": "NTFS Disk Quota thông báo vượt ngưỡng bằng",
    "anchor": "Chỉ ghi Event log",
    "opts": {
      "A": "Gửi email",
      "B": "Chạy script",
      "C": "Ghi Event log",
      "D": "Tạo báo cáo HTML"
    },
    "ans": "C",
    "explain": "Khác với FSRM gửi được email và chạy script, NTFS Disk Quota cơ bản chỉ hỗ trợ ghi thông báo vào Event Log khi user vượt ngưỡng cảnh báo hoặc giới hạn.",
    "tip": "Disk Quota đơn giản → chỉ biết ghi Event Log."
  },
  {
    "id": 177,
    "topic": 7,
    "q": "Mục \"Quota Entries\" trong Disk Quota dùng để làm gì?",
    "hl": "Quota Entries",
    "cue": "Mục 'Quota Entries' dùng để làm gì?",
    "anchor": "Đặt mức riêng từng user · Export/Import",
    "opts": {
      "A": "Bật Shadow Copy",
      "B": "Tạo File Group",
      "C": "Đặt mức quota riêng cho từng user, export/import sang volume khác",
      "D": "Xem file trùng lặp"
    },
    "ans": "C",
    "explain": "Cửa sổ Quota Entries liệt kê mức dùng của từng user, cho phép admin tạo ngoại lệ mức quota riêng cho user bất kỳ và Export/Import danh sách sang ổ khác.",
    "tip": "Quota Entries = Chỉnh hạn mức riêng từng user + Export/Import."
  },
  {
    "id": 178,
    "topic": 8,
    "q": "Domain là gì?",
    "hl": "Domain là gì",
    "cue": "Domain là gì?",
    "anchor": "Nhóm máy tính quản lý tập trung",
    "opts": {
      "A": "Một ổ đĩa mạng dùng chung",
      "B": "Một nhóm máy được quản lý riêng lẻ trên từng máy",
      "C": "Khái niệm logic chỉ một nhóm máy tính được quản lý tập trung",
      "D": "Một loại cáp mạng"
    },
    "ans": "C",
    "explain": "Domain là một tập hợp logic gồm máy tính, user, máy in... dùng chung một cơ sở dữ liệu danh bạ và được quản trị tập trung tại Domain Controller.",
    "tip": "Domain = Nhóm máy quản lý tập trung."
  },
  {
    "id": 179,
    "topic": 8,
    "q": "Môi trường mà việc quản lý được thực hiện trên từng máy được gọi là gì?",
    "hl": "trên từng máy",
    "cue": "Môi trường quản lý riêng từng máy",
    "anchor": "Workgroup",
    "opts": {
      "A": "Workgroup",
      "B": "Tree",
      "C": "Forest",
      "D": "Domain"
    },
    "ans": "A",
    "explain": "Trong môi trường Workgroup (mạng ngang hàng), không có máy chủ trung tâm; mỗi máy tự quản lý tài khoản và chính sách riêng trên chính máy đó.",
    "tip": "Tự quản từng máy = Workgroup; Tập trung = Domain."
  },
  {
    "id": 180,
    "topic": 8,
    "q": "Thành phần nào bắt buộc phải có ít nhất một máy để tạo nên domain?",
    "hl": "bắt buộc phải có ít nhất một máy",
    "cue": "Thành phần bắt buộc ít nhất 1 máy tạo Domain",
    "anchor": "Domain Controller (DC)",
    "opts": {
      "A": "Domain Controller",
      "B": "Workstation",
      "C": "Print Server",
      "D": "Member Server"
    },
    "ans": "A",
    "explain": "Để hình thành một Domain, bắt buộc phải có ít nhất một máy chủ đóng vai trò Domain Controller (DC) lưu giữ cơ sở dữ liệu Active Directory.",
    "tip": "Không có DC thì không thể có Domain!"
  },
  {
    "id": 181,
    "topic": 8,
    "q": "Microsoft sử dụng cơ chế quản lý danh bạ có tên thương mại là gì?",
    "hl": "tên thương mại là gì",
    "cue": "Tên thương mại dịch vụ danh bạ Microsoft",
    "anchor": "Active Directory Service",
    "opts": {
      "A": "Novell Directory Service",
      "B": "Directory Manager",
      "C": "OpenLDAP",
      "D": "Active Directory Service"
    },
    "ans": "D",
    "explain": "Hệ thống dịch vụ danh bạ tập trung do Microsoft phát triển trên Windows Server mang tên thương mại là Active Directory Service (AD).",
    "tip": "Dịch vụ danh bạ của Microsoft = Active Directory Service."
  },
  {
    "id": 182,
    "topic": 8,
    "q": "User được tạo và quản lý trong Active Directory gọi là gì?",
    "hl": "trong Active Directory gọi là gì",
    "cue": "User tạo và quản lý trong AD gọi là gì?",
    "anchor": "Domain User",
    "opts": {
      "A": "Domain User",
      "B": "Local User",
      "C": "Built-in User",
      "D": "Guest User"
    },
    "ans": "A",
    "explain": "Tài khoản người dùng được tạo và quản lý tập trung trong Active Directory gọi là Domain User (đăng nhập được trên nhiều máy đã join domain).",
    "tip": "Tạo trong AD = Domain User; tạo trong SAM máy lẻ = Local User."
  },
  {
    "id": 183,
    "topic": 8,
    "q": "Lệnh nào mở trình cài đặt Active Directory trên Windows Server 2008 R2?",
    "hl": "trình cài đặt Active Directory",
    "cue": "Lệnh cài Active Directory trên Server 2008 R2",
    "anchor": "dcpromo",
    "opts": {
      "A": "dsa.msc",
      "B": "adprep",
      "C": "dcpromo",
      "D": "gpmc.msc"
    },
    "ans": "C",
    "explain": "Trên Windows Server 2008 R2 (và 2003/2008), lệnh dcpromo (Domain Controller Promotion) dùng để mở trình hướng dẫn cài đặt Active Directory và nâng cấp máy thành DC.",
    "tip": "DC-PROMO = Thăng chức máy lên Domain Controller!"
  },
  {
    "id": 184,
    "topic": 8,
    "q": "Để tạo Domain Controller cần phải có dịch vụ nào?",
    "hl": "cần phải có dịch vụ nào",
    "cue": "Dịch vụ bắt buộc phải có khi tạo DC",
    "anchor": "DNS server",
    "opts": {
      "A": "IIS",
      "B": "DHCP server",
      "C": "WINS",
      "D": "DNS server"
    },
    "ans": "D",
    "explain": "Active Directory phụ thuộc hoàn toàn vào DNS (đặc biệt là các bản ghi SRV) để máy trạm và các DC tìm thấy nhau. Không có DNS sẽ không tạo được DC.",
    "tip": "AD và DNS như hình với bóng → Tạo DC bắt buộc có DNS!"
  },
  {
    "id": 185,
    "topic": 8,
    "q": "Trong mô hình single domain, domain, tree và forest có quan hệ gì?",
    "hl": "single domain",
    "cue": "Single domain: Domain, Tree & Forest ra sao?",
    "anchor": "Trùng nhau (là một)",
    "opts": {
      "A": "Trùng nhau",
      "B": "Tree nằm trong domain",
      "C": "Forest nằm trong domain",
      "D": "Khác nhau hoàn toàn"
    },
    "ans": "A",
    "explain": "Khi doanh nghiệp chỉ xây dựng duy nhất một domain (single domain), thì 1 domain đó vừa là Domain, vừa là Tree, vừa là cả Forest — ba khái niệm trùng nhau.",
    "tip": "Single domain: 1 cái kiêm luôn cả 3 (Domain = Tree = Forest)."
  },
  {
    "id": 186,
    "topic": 8,
    "q": "Có tổng cộng bao nhiêu vai trò FSMO?",
    "hl": "bao nhiêu vai trò FSMO",
    "cue": "Tổng cộng có mấy vai trò FSMO?",
    "anchor": "5 vai trò (2 Forest + 3 Domain)",
    "opts": {
      "A": "3",
      "B": "7",
      "C": "2",
      "D": "5"
    },
    "ans": "D",
    "explain": "Active Directory có tổng cộng đúng 5 vai trò FSMO: 2 vai trò phạm vi toàn Forest và 3 vai trò phạm vi từng Domain.",
    "tip": "FSMO = Tổng cộng 5 vai trò (2 Forest + 3 Domain)."
  },
  {
    "id": 187,
    "topic": 8,
    "q": "Vai trò FSMO nào là DC duy nhất được sửa Schema?",
    "hl": "duy nhất được sửa Schema",
    "cue": "FSMO duy nhất được phép sửa Schema",
    "anchor": "Schema Master",
    "opts": {
      "A": "RID Master",
      "B": "Domain Naming Master",
      "C": "Schema Master",
      "D": "PDC Emulator"
    },
    "ans": "C",
    "explain": "Schema Master là DC duy nhất trong cả Forest được phép chỉnh sửa Schema (bộ định nghĩa cấu trúc lớp và thuộc tính của AD).",
    "tip": "Sửa Schema → chỉ có Schema Master!"
  },
  {
    "id": 188,
    "topic": 8,
    "q": "Trên máy muốn join domain, Preferred DNS cần trỏ về đâu?",
    "hl": "Preferred DNS",
    "cue": "Join domain: Preferred DNS trỏ về đâu?",
    "anchor": "Máy làm DNS của domain",
    "opts": {
      "A": "Default gateway",
      "B": "Máy làm DNS của domain",
      "C": "8.8.8.8",
      "D": "Chính máy đó"
    },
    "ans": "B",
    "explain": "Trước khi join domain, máy client phải trỏ Preferred DNS về đúng IP của DNS Server quản lý domain (thường là DC) để phân giải được tên domain và tìm thấy DC.",
    "tip": "Muốn join domain → trỏ Preferred DNS về DNS của domain!"
  },
  {
    "id": 189,
    "topic": 8,
    "q": "Sau khi join domain thành công, máy client yêu cầu làm gì?",
    "hl": "Sau khi join domain thành công",
    "cue": "Sau khi join domain thành công phải làm gì?",
    "anchor": "Restart máy",
    "opts": {
      "A": "Đổi tên máy",
      "B": "Restart",
      "C": "Format ổ C",
      "D": "Cài lại Windows"
    },
    "ans": "B",
    "explain": "Sau khi nhập thông tin domain và hiện thông báo 'Welcome to the ... domain', Windows yêu cầu Restart máy trạm để hoàn tất áp dụng thay đổi.",
    "tip": "Join domain xong luôn phải Restart!"
  },
  {
    "id": 190,
    "topic": 8,
    "q": "Các domain trong cùng forest thuộc cùng một tree khi nào?",
    "hl": "thuộc cùng một tree khi nào",
    "cue": "Các domain cùng Forest thuộc cùng 1 Tree khi",
    "anchor": "Có kế thừa về cách đặt tên",
    "opts": {
      "A": "Khi dùng chung một DC",
      "B": "Khi có kế thừa về cách đặt tên",
      "C": "Khi cùng nằm trong một site",
      "D": "Khi có cùng số lượng user"
    },
    "ans": "B",
    "explain": "Các domain trong cùng forest thuộc chung một Tree khi chúng tạo thành không gian tên phân cấp liên tục (VD: fit.local → hcm.fit.local → q1.hcm.fit.local).",
    "tip": "Cùng Tree = Cùng 'họ' (kế thừa cách đặt tên miền)."
  },
  {
    "id": 191,
    "topic": 8,
    "q": "Hai vai trò FSMO có phạm vi toàn forest là gì?",
    "hl": "Hai vai trò FSMO có phạm vi toàn forest",
    "cue": "2 vai trò FSMO phạm vi toàn Forest",
    "anchor": "Schema Master & Domain Naming Master",
    "opts": {
      "A": "RID Master và PDC Emulator",
      "B": "Schema Master và RID Master",
      "C": "PDC Emulator và Infrastructure Master",
      "D": "Schema Master và Domain Naming Master"
    },
    "ans": "D",
    "explain": "Hai vai trò FSMO chỉ có 1 duy nhất cho toàn bộ Forest là Schema Master (sửa cấu trúc chung) và Domain Naming Master (thêm/xóa domain trong forest).",
    "tip": "2 vai trò toàn Forest: S-D ('Sếp Đầu': Schema & Domain Naming)."
  },
  {
    "id": 192,
    "topic": 8,
    "q": "Ba vai trò FSMO có phạm vi domain là gì?",
    "hl": "Ba vai trò FSMO có phạm vi domain",
    "cue": "3 vai trò FSMO phạm vi Domain",
    "anchor": "RID Master · PDC Emulator · Infrastructure Master",
    "opts": {
      "A": "Schema Master, Domain Naming Master, PDC Emulator",
      "B": "Domain Naming Master, RID Master, Infrastructure Master",
      "C": "Schema Master, RID Master, PDC Emulator",
      "D": "RID Master, PDC Emulator, Infrastructure Master"
    },
    "ans": "D",
    "explain": "Ba vai trò FSMO có ở mỗi Domain riêng biệt là: RID Master, PDC Emulator và Infrastructure Master.",
    "tip": "3 vai trò theo Domain: R-P-I (RID, PDC, Infrastructure)."
  },
  {
    "id": 193,
    "topic": 8,
    "q": "FSMO là viết tắt của gì?",
    "hl": "FSMO là viết tắt",
    "cue": "FSMO viết tắt của gì?",
    "anchor": "Flexible Single Master Operations",
    "opts": {
      "A": "Forest Schema Master Operations",
      "B": "Flexible Server Management Options",
      "C": "File System Management Objects",
      "D": "Flexible Single Master Operations"
    },
    "ans": "D",
    "explain": "FSMO viết tắt của Flexible Single Master Operations — các tác vụ vận hành chỉ giao cho 1 DC chủ duy nhất tại một thời điểm nhưng có thể chuyển đổi linh hoạt giữa các DC.",
    "tip": "FSMO = Flexible Single Master Operations."
  },
  {
    "id": 194,
    "topic": 8,
    "q": "Vai trò FSMO nào cấp khối RID cho các DC để tạo SID?",
    "hl": "cấp khối RID",
    "cue": "FSMO cấp khối RID cho các DC tạo SID",
    "anchor": "RID Master",
    "opts": {
      "A": "PDC Emulator",
      "B": "Schema Master",
      "C": "RID Master",
      "D": "Infrastructure Master"
    },
    "ans": "C",
    "explain": "RID Master cấp phát từng khối số RID (Relative ID) riêng biệt cho từng DC trong domain để khi DC tạo user mới sẽ ghép thành SID không bao giờ bị trùng.",
    "tip": "Cấp khối RID để tạo SID → RID Master!"
  },
  {
    "id": 195,
    "topic": 8,
    "q": "Vai trò FSMO nào là nguồn thời gian chuẩn của domain?",
    "hl": "nguồn thời gian chuẩn",
    "cue": "FSMO là nguồn thời gian chuẩn của Domain",
    "anchor": "PDC Emulator",
    "opts": {
      "A": "Infrastructure Master",
      "B": "RID Master",
      "C": "Schema Master",
      "D": "PDC Emulator"
    },
    "ans": "D",
    "explain": "PDC Emulator đóng vai trò là nguồn đồng bộ thời gian chuẩn (time server) cho toàn domain (để Kerberos hoạt động chính xác), ngoài ra còn xử lý đổi pass và khóa tài khoản.",
    "tip": "Đồng hồ chuẩn của domain = PDC Emulator."
  },
  {
    "id": 196,
    "topic": 8,
    "q": "Vai trò FSMO nào điều phối việc thêm/xóa domain trong forest?",
    "hl": "thêm/xóa domain trong forest",
    "cue": "FSMO điều phối thêm/xóa Domain trong Forest",
    "anchor": "Domain Naming Master",
    "opts": {
      "A": "Schema Master",
      "B": "PDC Emulator",
      "C": "Domain Naming Master",
      "D": "RID Master"
    },
    "ans": "C",
    "explain": "Domain Naming Master chịu trách nhiệm quản lý không gian tên của forest — kiểm soát việc thêm mới hoặc xóa bỏ một domain trong forest.",
    "tip": "Thêm/xóa domain trong forest → Domain Naming Master."
  },
  {
    "id": 197,
    "topic": 8,
    "q": "Vai trò FSMO nào cập nhật tham chiếu đối tượng liên domain (DN, SID)?",
    "hl": "tham chiếu đối tượng liên domain",
    "cue": "FSMO cập nhật tham chiếu liên domain (DN, SID)",
    "anchor": "Infrastructure Master",
    "opts": {
      "A": "RID Master",
      "B": "Domain Naming Master",
      "C": "Infrastructure Master",
      "D": "PDC Emulator"
    },
    "ans": "C",
    "explain": "Infrastructure Master chuyên cập nhật các tham chiếu (DN, SID) của những đối tượng đến từ domain khác khi chúng bị đổi tên hoặc di chuyển.",
    "tip": "Cập nhật tham chiếu liên domain → Infrastructure Master."
  },
  {
    "id": 198,
    "topic": 8,
    "q": "Theo tài liệu, mặc định một domain user có thể join tối đa bao nhiêu máy vào domain?",
    "hl": "join tối đa bao nhiêu máy",
    "cue": "Mặc định 1 Domain User join tối đa mấy máy?",
    "anchor": "10 máy",
    "opts": {
      "A": "5",
      "B": "Không giới hạn",
      "C": "1",
      "D": "10"
    },
    "ans": "D",
    "explain": "Theo thuộc tính mặc định ms-DS-MachineAccountQuota của Active Directory, một tài khoản Domain User thường có thể join tối đa 10 máy tính vào domain.",
    "tip": "1 Domain User thường join tối đa 10 máy!"
  },
  {
    "id": 199,
    "topic": 8,
    "q": "Sau khi máy join domain, group nào tự động được thêm vào group Administrators local của máy trạm?",
    "hl": "tự động được thêm vào group Administrators local",
    "cue": "Join domain: Group nào tự vào local Admin?",
    "anchor": "Domain Admins",
    "opts": {
      "A": "Domain Users",
      "B": "Domain Admins",
      "C": "Authenticated Users",
      "D": "Domain Guests"
    },
    "ans": "B",
    "explain": "Ngay khi máy trạm gia nhập domain, nhóm Domain Admins tự động được thêm vào nhóm Administrators cục bộ của máy trạm để admin domain toàn quyền quản trị.",
    "tip": "Join domain xong: Domain Admins tự chui vào Administrators local!"
  },
  {
    "id": 200,
    "topic": 8,
    "q": "Sau khi nâng cấp lên DC, điều gì xảy ra với Local Users and Groups trên máy DC?",
    "hl": "Local Users and Groups trên máy DC",
    "cue": "Nâng cấp lên DC → Local Users and Groups?",
    "anchor": "Không còn xuất hiện trong Server Manager",
    "opts": {
      "A": "Tự động sao chép sang client",
      "B": "Không còn xuất hiện trong Server Manager",
      "C": "Được chuyển sang ổ D",
      "D": "Vẫn hoạt động như máy thường"
    },
    "ans": "B",
    "explain": "Khi nâng cấp lên DC, máy không còn dùng cơ sở dữ liệu SAM local nữa mà chuyển sang AD (NTDS.dit), nên mục Local Users and Groups biến mất khỏi Server Manager.",
    "tip": "Lên DC rồi thì mất luôn Local Users and Groups!"
  },
  {
    "id": 201,
    "topic": 8,
    "q": "Mặc định Domain User có quyền log on locally trên máy DC không?",
    "hl": "log on locally trên máy DC",
    "cue": "Domain User mặc định được log on locally DC?",
    "anchor": "KHÔNG",
    "opts": {
      "A": "Không",
      "B": "Có nhưng chỉ trong giờ hành chính",
      "C": "Có",
      "D": "Có nếu thuộc group Guests"
    },
    "ans": "A",
    "explain": "Vì Domain Controller chứa toàn bộ dữ liệu mật của hệ thống nên mặc định Domain User thường KHÔNG được phép ngồi đăng nhập trực tiếp (log on locally) trên DC.",
    "tip": "DC là phòng mật → Domain User thường KHÔNG được Log on locally."
  },
  {
    "id": 202,
    "topic": 8,
    "q": "Schema định nghĩa gì trong Active Directory?",
    "hl": "Schema định nghĩa gì",
    "cue": "Schema định nghĩa gì trong AD?",
    "anchor": "Các lớp đối tượng & thuộc tính được phép tồn tại",
    "opts": {
      "A": "Các lớp đối tượng và thuộc tính được phép tồn tại",
      "B": "Thứ tự áp dụng GPO",
      "C": "Danh sách bản ghi DNS",
      "D": "Cấu trúc thư mục SYSVOL"
    },
    "ans": "A",
    "explain": "Schema là 'bản thiết kế khung' của Active Directory, định nghĩa danh sách tất cả các lớp đối tượng (User, Computer, Group...) và thuộc tính hợp lệ của chúng.",
    "tip": "Schema = Bộ khuôn mẫu định nghĩa lớp đối tượng & thuộc tính."
  },
  {
    "id": 203,
    "topic": 8,
    "q": "Khi tạo domain đầu tiên fit.local trong lab, ta chọn tùy chọn triển khai nào?",
    "hl": "domain đầu tiên fit.local",
    "cue": "Tạo domain đầu tiên fit.local chọn gì?",
    "anchor": "Create a new domain in a new forest",
    "opts": {
      "A": "Join to a workgroup",
      "B": "Existing forest - Add a domain controller to an existing domain",
      "C": "Create a new domain in an existing forest",
      "D": "Create a new domain in a new forest"
    },
    "ans": "D",
    "explain": "Khi dựng domain đầu tiên (như fit.local trong bài lab) trên hạ tầng chưa có AD, ta phải tạo đồng thời cả Forest mới lẫn Domain mới: 'Create a new domain in a new forest'.",
    "tip": "Domain đầu tiên của hệ thống = New domain in a new forest."
  },
  {
    "id": 204,
    "topic": 9,
    "q": "Công cụ dùng để tạo domain user và domain group là gì?",
    "hl": "tạo domain user và domain group",
    "cue": "Công cụ tạo Domain User & Domain Group",
    "anchor": "Active Directory Users and Computers (ADUC)",
    "opts": {
      "A": "DFS Management",
      "B": "Active Directory Users and Computers",
      "C": "Disk Management",
      "D": "Local Users and Groups"
    },
    "ans": "B",
    "explain": "Active Directory Users and Computers (ADUC / dsa.msc) là công cụ quản trị trung tâm dùng để tạo và quản lý Domain User, Domain Group, Computer và OU.",
    "tip": "Tạo Domain User/Group/OU → ADUC (Active Directory Users and Computers)."
  },
  {
    "id": 205,
    "topic": 9,
    "q": "OU là viết tắt của gì?",
    "hl": "OU là viết tắt",
    "cue": "OU viết tắt của gì?",
    "anchor": "Organizational Unit",
    "opts": {
      "A": "Operational Unit",
      "B": "Organizational Unit",
      "C": "Object User",
      "D": "Organization User"
    },
    "ans": "B",
    "explain": "OU là viết tắt của Organizational Unit (Đơn vị tổ chức) — thùng chứa logic giúp phân chia đối tượng AD theo phòng ban/chi nhánh để áp GPO và ủy quyền.",
    "tip": "OU = Organizational Unit."
  },
  {
    "id": 206,
    "topic": 9,
    "q": "Để tạo OU, ta chuột phải vào domain và chọn gì?",
    "hl": "Để tạo OU",
    "cue": "Thao tác tạo OU trong ADUC",
    "anchor": "Chuột phải domain → New → Organizational Unit",
    "opts": {
      "A": "New → Organizational Unit",
      "B": "New → Site",
      "C": "Delegate Control",
      "D": "New → Group"
    },
    "ans": "A",
    "explain": "Trong ADUC, để tạo OU mới ta chỉ cần chuột phải vào tên domain (hoặc OU cha) → chọn New → Organizational Unit.",
    "tip": "Tạo OU = Chuột phải → New → Organizational Unit."
  },
  {
    "id": 207,
    "topic": 9,
    "q": "Để xóa OU, trước tiên cần tắt tùy chọn nào?",
    "hl": "Để xóa OU",
    "cue": "Trước khi xóa OU phải tắt tùy chọn nào?",
    "anchor": "Protect object from accidental deletion",
    "opts": {
      "A": "Enforced",
      "B": "Account is disabled",
      "C": "Protect object from accidental deletion",
      "D": "Block Inheritance"
    },
    "ans": "C",
    "explain": "Mặc định khi tạo OU, Windows tự tích sẵn 'Protect object from accidental deletion' để chống xóa nhầm. Muốn xóa OU phải bỏ chọn tùy chọn này trước.",
    "tip": "Xóa OU bị chặn → nhớ tắt 'Protect object from accidental deletion'!"
  },
  {
    "id": 208,
    "topic": 9,
    "q": "Tùy chọn \"Protect object from accidental deletion\" nằm ở tab nào (sau khi bật Advanced Features)?",
    "hl": "nằm ở tab nào",
    "cue": "Tab chứa 'Protect object from accidental deletion'",
    "anchor": "Tab Object (sau khi bật Advanced Features)",
    "opts": {
      "A": "Security",
      "B": "General",
      "C": "Managed By",
      "D": "Object"
    },
    "ans": "D",
    "explain": "Sau khi bật View → Advanced Features, mở Properties của OU thì tùy chọn 'Protect object from accidental deletion' nằm trong tab Object.",
    "tip": "Bật Advanced Features → Properties OU → tab Object để gỡ bảo vệ xóa."
  },
  {
    "id": 209,
    "topic": 9,
    "q": "Để thấy tab Attribute Editor, cần bật tùy chọn nào trong ADUC?",
    "hl": "Attribute Editor",
    "cue": "Bật gì trong ADUC để thấy Attribute Editor?",
    "anchor": "View → Advanced Features",
    "opts": {
      "A": "Action → Find",
      "B": "View → Advanced Features",
      "C": "View → Users, Contacts, Groups and Computers as containers",
      "D": "View → Filter Options"
    },
    "ans": "B",
    "explain": "Mặc định ADUC ẩn các tab nâng cao (như Attribute Editor, Object, Security). Phải vào menu View → tích chọn Advanced Features thì các tab này mới hiện ra.",
    "tip": "Muốn thấy Attribute Editor hay tab Object → View → Advanced Features!"
  },
  {
    "id": 210,
    "topic": 9,
    "q": "Home Folder và Roaming Profile của user được cấu hình ở tab nào?",
    "hl": "Home Folder và Roaming Profile",
    "cue": "Tab cấu hình Home Folder & Roaming Profile",
    "anchor": "Tab Profile",
    "opts": {
      "A": "General",
      "B": "Account",
      "C": "Profile",
      "D": "Member Of"
    },
    "ans": "C",
    "explain": "Cả đường dẫn Roaming Profile (Profile path) lẫn thư mục cá nhân Home Folder đều được cấu hình chung tại tab Profile trong Properties của User.",
    "tip": "Home Folder + Roaming Profile → cùng ở tab Profile."
  },
  {
    "id": 211,
    "topic": 9,
    "q": "Roaming Profile có đặc điểm gì?",
    "hl": "Roaming Profile",
    "cue": "Đặc điểm Roaming Profile",
    "anchor": "Lưu trên Server · Đi theo user qua mọi máy",
    "opts": {
      "A": "Profile chỉ tồn tại trên máy user log on",
      "B": "Profile chỉ dùng cho Administrator",
      "C": "Profile bị xóa mỗi lần log off",
      "D": "Profile được lưu trên server và đi theo user khi đăng nhập ở máy khác"
    },
    "ans": "D",
    "explain": "Roaming Profile được đồng bộ lưu trên thư mục chia sẻ của Server, nên user ngồi ở bất kỳ máy trạm nào trong domain cũng tải về đúng giao diện và dữ liệu cá nhân của mình.",
    "tip": "Roaming = Di động → Lưu trên Server, đi theo user khắp mọi máy."
  },
  {
    "id": 212,
    "topic": 9,
    "q": "Local Profile có đặc điểm gì?",
    "hl": "Local Profile",
    "cue": "Đặc điểm Local Profile",
    "anchor": "Chỉ tồn tại trên đúng máy user log on",
    "opts": {
      "A": "Chỉ tồn tại trên máy mà user log on",
      "B": "Được lưu trong SYSVOL",
      "C": "Được đồng bộ lên server",
      "D": "Dùng chung cho mọi user"
    },
    "ans": "A",
    "explain": "Local Profile chỉ được lưu cục bộ trên ổ cứng của đúng máy tính nơi user đăng nhập; khi sang máy khác sẽ không có các file cá nhân đó.",
    "tip": "Local Profile = Ở yên trên đúng 1 máy."
  },
  {
    "id": 213,
    "topic": 9,
    "q": "RSAT là gì?",
    "hl": "RSAT là gì",
    "cue": "RSAT là gì?",
    "anchor": "Remote Server Administration Tools (cài trên Client)",
    "opts": {
      "A": "Công cụ quét virus",
      "B": "Dịch vụ Remote Desktop",
      "C": "Remote Server Administration Tools – bộ công cụ quản trị server cài trên máy client",
      "D": "Công cụ sao lưu hệ thống"
    },
    "ans": "C",
    "explain": "RSAT (Remote Server Administration Tools) là bộ công cụ cài lên máy trạm Windows để quản trị viên điều khiển và quản lý Server/AD từ xa mà không cần ngồi trực tiếp trên DC.",
    "tip": "RSAT = Bộ remote quản trị Server cài trên máy Client."
  },
  {
    "id": 214,
    "topic": 9,
    "q": "Trong lab tạo group NhanSu, Group Scope được chọn là gì?",
    "hl": "group NhanSu, Group Scope",
    "cue": "Lab tạo group NhanSu chọn Group Scope nào?",
    "anchor": "Global",
    "opts": {
      "A": "Universal",
      "B": "Global",
      "C": "Domain Local",
      "D": "Local"
    },
    "ans": "B",
    "explain": "Khi tạo nhóm phòng ban chứa các user cùng domain (như group NhanSu trong bài lab), Group Scope chuẩn được chọn là Global.",
    "tip": "Nhóm nhân sự/phòng ban (như NhanSu) → Group Scope = Global."
  },
  {
    "id": 215,
    "topic": 9,
    "q": "Để giới hạn khung giờ user được đăng nhập, ta dùng nút nào trong tab Account?",
    "hl": "giới hạn khung giờ",
    "cue": "Nút giới hạn khung giờ đăng nhập (tab Account)",
    "anchor": "Logon Hours",
    "opts": {
      "A": "Log On To",
      "B": "Unlock account",
      "C": "Account expires",
      "D": "Logon Hours"
    },
    "ans": "D",
    "explain": "Trong Properties của user → tab Account, nút Logon Hours mở bảng lịch 7 ngày × 24 giờ cho phép giới hạn khung giờ user được phép đăng nhập.",
    "tip": "Giới hạn giờ đăng nhập → tab Account → Logon Hours."
  },
  {
    "id": 216,
    "topic": 9,
    "q": "Biến %username% trong đường dẫn \\\\PC01\\Homes\\%username% được thay bằng gì?",
    "hl": "%username%",
    "cue": "Biến %username% được thay bằng gì?",
    "anchor": "Tên đăng nhập của user (VD: u1)",
    "opts": {
      "A": "Tên máy tính",
      "B": "Tên đăng nhập của user (ví dụ u1)",
      "C": "SID của user",
      "D": "Tên domain"
    },
    "ans": "B",
    "explain": "Biến môi trường %username% là biến động: Windows tự động thay nó bằng đúng tên đăng nhập (logon name) của user đang cấu hình (VD: u1) và tự tạo thư mục tương ứng.",
    "tip": "%username% = Tự điền tên đăng nhập của user!"
  },
  {
    "id": 217,
    "topic": 9,
    "q": "User Template trong AD được sử dụng như thế nào?",
    "hl": "User Template",
    "cue": "Cách dùng User Template trong AD",
    "anchor": "Tạo user mẫu (Disable) rồi Copy ra user mới",
    "opts": {
      "A": "Dùng lệnh dcpromo",
      "B": "Export user ra file CSV",
      "C": "Tạo GPO cho user",
      "D": "Tạo user mẫu (thường để disable) rồi Copy để tạo user mới mang các thuộc tính chung"
    },
    "ans": "D",
    "explain": "Admin tạo sẵn 1 tài khoản mẫu (template) gắn đủ group, profile, home folder rồi disable nó đi; mỗi lần có nhân viên mới chỉ cần chuột phải → Copy là xong cực nhanh.",
    "tip": "User Template = Bản mẫu (để Disable) rồi Copy nhân bản cho lẹ."
  },
  {
    "id": 218,
    "topic": 9,
    "q": "Khi Copy user template NS1 thành NS2, thuộc tính nào được giữ lại?",
    "hl": "Copy user template NS1",
    "cue": "Copy user template NS1 → NS2 giữ lại gì?",
    "anchor": "Group membership · Roaming Profile · Home Folder",
    "opts": {
      "A": "Password của NS1",
      "B": "SID của NS1",
      "C": "Tên đăng nhập của NS1",
      "D": "Group membership, Roaming Profile và Home Folder"
    },
    "ans": "D",
    "explain": "Khi Copy từ user template NS1 sang NS2, các cấu hình dùng chung như danh sách Group tham gia, đường dẫn Roaming Profile và Home Folder sẽ được chép sang (còn Password, SID, Tên thì tạo mới).",
    "tip": "Copy template giữ lại đồ chung: Group + Profile + Home Folder."
  },
  {
    "id": 219,
    "topic": 9,
    "q": "Vì sao user template thường được đặt trạng thái \"Account is disabled\"?",
    "hl": "Account is disabled",
    "cue": "Vì sao User Template đặt 'Account is disabled'?",
    "anchor": "Để không ai đăng nhập được bằng tài khoản mẫu",
    "opts": {
      "A": "Để tăng tốc nhân bản",
      "B": "Để không ai đăng nhập được bằng tài khoản mẫu",
      "C": "Để bảo vệ khỏi bị xóa",
      "D": "Để giữ nguyên SID"
    },
    "ans": "B",
    "explain": "User template chỉ sinh ra làm khuôn để Copy tạo user thật, nên luôn phải đặt 'Account is disabled' để tránh lỗ hổng bảo mật khiến người khác đăng nhập bằng tài khoản mẫu.",
    "tip": "Tắt (Disable) user mẫu để không ai lén đăng nhập bằng nó!"
  },
  {
    "id": 220,
    "topic": 9,
    "q": "Có thể chỉnh Logon Hours cho nhiều user cùng lúc không?",
    "hl": "nhiều user cùng lúc",
    "cue": "Chỉnh Logon Hours cho nhiều user cùng lúc?",
    "anchor": "Có — giữ Ctrl chọn nhiều user → Properties → Account",
    "opts": {
      "A": "Không, phải chỉnh từng user",
      "B": "Chỉ chỉnh được qua GPO",
      "C": "Chỉ chỉnh được bằng lệnh dsmod",
      "D": "Có, chọn nhiều user (giữ Ctrl) → Properties → tab Account"
    },
    "ans": "D",
    "explain": "ADUC hỗ trợ chỉnh sửa hàng loạt: giữ phím Ctrl chọn nhiều user cùng lúc → chuột phải Properties → tab Account để đặt chung Logon Hours cho tất cả.",
    "tip": "Giữ Ctrl chọn nhiều user → chỉnh Logon Hours 1 phát ăn hết!"
  },
  {
    "id": 221,
    "topic": 9,
    "q": "Tab \"Managed By\" của group với tùy chọn \"Manager can update membership list\" cho phép gì?",
    "hl": "Manager can update membership list",
    "cue": "Tab Managed By + 'Manager can update membership'",
    "anchor": "User quản lý được thêm/bớt thành viên group",
    "opts": {
      "A": "User quản lý được thêm/bớt thành viên của group",
      "B": "User được xóa group",
      "C": "User được reset mật khẩu mọi user",
      "D": "User được toàn quyền domain"
    },
    "ans": "A",
    "explain": "Tích chọn 'Manager can update membership list' ở tab Managed By cho phép đúng user quản lý đó tự thêm hoặc xóa thành viên của group mà không cần quyền Domain Admin.",
    "tip": "Managed By + tick update membership = Tự thêm/bớt người trong group."
  },
  {
    "id": 222,
    "topic": 9,
    "q": "Tính năng Delegate Control trên OU dùng để làm gì?",
    "hl": "Delegate Control",
    "cue": "Delegate Control trên OU dùng để làm gì?",
    "anchor": "Ủy quyền tác vụ quản trị trên OU đó",
    "opts": {
      "A": "Sao lưu OU",
      "B": "Áp đặt GPO cho OU",
      "C": "Ủy quyền cho user/group thực hiện tác vụ quản trị trên OU",
      "D": "Chặn kế thừa GPO"
    },
    "ans": "C",
    "explain": "Delegate Control (Trình hướng dẫn ủy quyền) cho phép Domain Admin chia bớt một số quyền quản trị cụ thể (như tạo user, reset mật khẩu) cho user/group khác trong phạm vi 1 OU.",
    "tip": "Delegate Control = Giao phó quyền quản trị trên một OU."
  },
  {
    "id": 223,
    "topic": 9,
    "q": "Sau khi ủy quyền \"Create, delete and manage user accounts\" cho U1 trên OU saigon, U1 có tạo được user trong container Users không?",
    "hl": "OU saigon",
    "cue": "Ủy quyền U1 trên OU saigon → tạo ở Users được?",
    "anchor": "KHÔNG — chỉ quản lý trong OU saigon",
    "opts": {
      "A": "Có, nếu là thành viên Domain Users",
      "B": "Không, U1 chỉ quản lý được user trong OU saigon",
      "C": "Chỉ khi có RSAT",
      "D": "Có, trong toàn domain"
    },
    "ans": "B",
    "explain": "Quyền ủy quyền qua Delegate Control được khoanh vùng chặt chẽ theo phạm vi OU được giao. U1 chỉ tạo/quản lý user trong OU saigon, không đụng được vào container Users hay OU khác.",
    "tip": "Ủy quyền trên OU nào thì chỉ có quyền trong đúng OU đó!"
  },
  {
    "id": 224,
    "topic": 9,
    "q": "Để tước quyền đã ủy quyền của U1 trên OU saigon, ta làm thế nào?",
    "hl": "tước quyền đã ủy quyền",
    "cue": "Tước quyền đã ủy quyền trên OU saigon",
    "anchor": "Properties OU → tab Security → Remove U1",
    "opts": {
      "A": "Xóa user U1",
      "B": "Properties của OU → tab Security → Remove U1",
      "C": "Block Inheritance trên OU",
      "D": "Disable OU"
    },
    "ans": "B",
    "explain": "Vì bản chất Delegate Control là ghi thêm quyền ACL cho U1 vào OU đó, nên muốn tước quyền ta vào Properties của OU → tab Security → chọn U1 và bấm Remove.",
    "tip": "Thu hồi ủy quyền OU → Properties OU → tab Security → Remove."
  },
  {
    "id": 225,
    "topic": 9,
    "q": "Thuộc tính nào trong Attribute Editor lưu đường dẫn Home Folder?",
    "hl": "đường dẫn Home Folder",
    "cue": "Attribute Editor: thuộc tính Home Folder",
    "anchor": "homeDirectory",
    "opts": {
      "A": "profilePath",
      "B": "userPrincipalName",
      "C": "scriptPath",
      "D": "homeDirectory"
    },
    "ans": "D",
    "explain": "Trong Attribute Editor của user, thuộc tính lưu đường dẫn thư mục Home Folder mang tên homeDirectory (còn homeDrive lưu ký tự ổ đĩa như Z:).",
    "tip": "Home Folder → thuộc tính homeDirectory."
  },
  {
    "id": 226,
    "topic": 9,
    "q": "Thuộc tính nào trong Attribute Editor lưu đường dẫn Roaming Profile?",
    "hl": "đường dẫn Roaming Profile",
    "cue": "Attribute Editor: thuộc tính Roaming Profile",
    "anchor": "profilePath",
    "opts": {
      "A": "homeDrive",
      "B": "homeDirectory",
      "C": "profilePath",
      "D": "distinguishedName"
    },
    "ans": "C",
    "explain": "Trong Attribute Editor của user, thuộc tính lưu đường dẫn mạng của Roaming Profile mang tên profilePath.",
    "tip": "Roaming Profile → thuộc tính profilePath."
  },
  {
    "id": 227,
    "topic": 9,
    "q": "Sau khi cấu hình Connect Z: tới \\\\PC01\\Homes\\%username%, user U1 log on tại PC02 sẽ thấy gì?",
    "hl": "Connect Z:",
    "cue": "Connect Z: \\\\PC01\\Homes\\%username% → U1 thấy gì?",
    "anchor": "Ổ đĩa mạng Z: trỏ tới thư mục riêng U1",
    "opts": {
      "A": "Thư mục Homes trên desktop",
      "B": "Không có thay đổi gì",
      "C": "Ổ Z: chứa thư mục của mọi user",
      "D": "Ổ đĩa mạng Z: trỏ tới thư mục U1 trên server"
    },
    "ans": "D",
    "explain": "Khi cấu hình Home Folder dạng Connect Z: tới \\\\PC01\\Homes\\%username%, mỗi khi U1 đăng nhập ở máy trạm (PC02), Windows tự map ổ mạng Z: trỏ thẳng vào thư mục riêng U1 trên server.",
    "tip": "Connect Z: + %username% → Đăng nhập thấy ngay ổ Z: là thư mục riêng của mình."
  },
  {
    "id": 228,
    "topic": 9,
    "q": "Thư mục Profiles dùng cho Roaming Profile trong lab được cấp share permission gì?",
    "hl": "Thư mục Profiles",
    "cue": "Lab: Share permission thư mục Profiles",
    "anchor": "Everyone - Full Control",
    "opts": {
      "A": "Users - Change",
      "B": "Everyone - Full Control",
      "C": "Everyone - Read",
      "D": "Administrators - Read"
    },
    "ans": "B",
    "explain": "Theo cấu hình thực hành bài lab, thư mục share Profiles cho Roaming Profile được mở Share Permission là Everyone - Full Control (sau đó siết chặt bảo mật ở mức NTFS).",
    "tip": "Lab Roaming Profile: Share = Everyone Full Control."
  },
  {
    "id": 229,
    "topic": 9,
    "q": "Sau khi chạy gói RSAT trên Windows 7, cần làm thêm bước gì để dùng các công cụ quản trị?",
    "hl": "gói RSAT trên Windows 7",
    "cue": "Sau khi chạy gói RSAT trên Win 7 cần làm gì?",
    "anchor": "Vào Turn Windows features on or off tích chọn công cụ",
    "opts": {
      "A": "Vào Turn Windows features on or off và chọn các công cụ cần dùng",
      "B": "Join lại domain",
      "C": "Chạy dcpromo trên client",
      "D": "Restart DC"
    },
    "ans": "A",
    "explain": "Trên Windows 7, chạy file cài RSAT mới chỉ nạp gói công cụ vào máy; bạn phải mở Control Panel → Turn Windows features on or off để bật các công cụ quản trị muốn dùng.",
    "tip": "Cài RSAT trên Win 7 xong nhớ bật trong 'Turn Windows features on or off'!"
  },
  {
    "id": 230,
    "topic": 9,
    "q": "Trên PC02 đã cài RSAT, đăng nhập fit\\Administrator và tạo user U2. Kết quả trên DC?",
    "hl": "tạo user U2",
    "cue": "PC02 cài RSAT tạo user U2 → Kết quả trên DC?",
    "anchor": "U2 xuất hiện ngay trong ADUC trên DC",
    "opts": {
      "A": "U2 xuất hiện trong ADUC trên DC",
      "B": "U2 bị disable",
      "C": "U2 chỉ xuất hiện sau khi restart DC",
      "D": "U2 chỉ tồn tại local trên PC02"
    },
    "ans": "A",
    "explain": "RSAT kết nối trực tiếp vào Active Directory của Domain Controller, nên mọi thao tác tạo user U2 từ máy trạm PC02 đều được lưu trực tiếp trên DC và thấy ngay trong ADUC trên DC.",
    "tip": "RSAT điều khiển trực tiếp DC → tạo U2 ở client là có ngay trên DC!"
  },
  {
    "id": 231,
    "topic": 10,
    "q": "Công cụ quản lý Group Policy trên domain là gì?",
    "hl": "quản lý Group Policy trên domain",
    "cue": "Công cụ quản lý Group Policy trên Domain",
    "anchor": "Group Policy Management (gpmc.msc)",
    "opts": {
      "A": "Group Policy Management (gpmc.msc)",
      "B": "Local Security Policy",
      "C": "Computer Management",
      "D": "Event Viewer"
    },
    "ans": "A",
    "explain": "Trên môi trường Domain, công cụ quản trị tập trung mọi GPO là Group Policy Management Console, mở nhanh bằng lệnh gpmc.msc.",
    "tip": "Local GP = gpedit.msc; Domain GP = gpmc.msc!"
  },
  {
    "id": 232,
    "topic": 10,
    "q": "GPO là viết tắt của gì?",
    "hl": "GPO là viết tắt",
    "cue": "GPO viết tắt của gì?",
    "anchor": "Group Policy Object",
    "opts": {
      "A": "Global Policy Option",
      "B": "Group Policy Object",
      "C": "General Policy Organization",
      "D": "Group Permission Object"
    },
    "ans": "B",
    "explain": "GPO là viết tắt của Group Policy Object — một đối tượng chứa tập hợp các thiết lập chính sách nhóm để gán (link) vào Site, Domain hoặc OU.",
    "tip": "GPO = Group Policy Object."
  },
  {
    "id": 233,
    "topic": 10,
    "q": "Để một GPO đã tạo có tác dụng lên OU, ta thực hiện thao tác gì?",
    "hl": "có tác dụng lên OU",
    "cue": "Để GPO đã tạo có tác dụng lên OU",
    "anchor": "Link an Existing GPO vào OU",
    "opts": {
      "A": "Copy GPO vào OU",
      "B": "Link an Existing GPO vào OU",
      "C": "Backup GPO",
      "D": "Import GPO"
    },
    "ans": "B",
    "explain": "Một GPO mới tạo nằm trong kho Group Policy Objects chưa tác dụng lên ai cả; muốn nó áp lên một OU ta phải thực hiện thao tác Link (Link an Existing GPO) vào OU đó.",
    "tip": "GPO tạo xong phải LINK vào OU mới có tác dụng!"
  },
  {
    "id": 234,
    "topic": 10,
    "q": "Tính năng Block Inheritance trên OU có tác dụng gì?",
    "hl": "Block Inheritance",
    "cue": "Tác dụng Block Inheritance trên OU",
    "anchor": "Chặn OU nhận GPO kế thừa từ cấp trên",
    "opts": {
      "A": "Ngăn xóa OU",
      "B": "Ngăn user đăng nhập",
      "C": "Chặn OU nhận các GPO kế thừa từ cấp trên",
      "D": "Chặn GPO của OU áp dụng xuống máy"
    },
    "ans": "C",
    "explain": "Bật Block Inheritance trên một OU sẽ dựng 'tấm khiên' chặn không cho các GPO bình thường từ Domain hoặc OU cha truyền xuống áp dụng lên OU này.",
    "tip": "Block Inheritance = Dựng khiên chặn GPO từ cấp trên rơi xuống."
  },
  {
    "id": 235,
    "topic": 10,
    "q": "Tính năng Enforced trên GPO link có tác dụng gì?",
    "hl": "Enforced",
    "cue": "Tác dụng Enforced trên GPO link",
    "anchor": "Bắt buộc GPO áp dụng, vượt qua Block Inheritance",
    "opts": {
      "A": "Tạm tắt GPO",
      "B": "Xóa GPO",
      "C": "Chặn GPO",
      "D": "Bắt buộc GPO áp dụng xuống, vượt qua Block Inheritance"
    },
    "ans": "D",
    "explain": "Enforced (cưỡng chế) gắn lên một GPO link sẽ ép GPO đó luôn có hiệu lực cao nhất, xuyên thủng cả Block Inheritance ở các OU con bên dưới.",
    "tip": "Enforced = Lệnh tối thượng, đè bẹp cả Block Inheritance!"
  },
  {
    "id": 236,
    "topic": 10,
    "q": "Trong GPMC, OU đã bật Block Inheritance được nhận biết bằng biểu tượng gì?",
    "hl": "biểu tượng gì",
    "cue": "Biểu tượng OU đã bật Block Inheritance",
    "anchor": "Dấu chấm than (!)",
    "opts": {
      "A": "Dấu ổ khóa",
      "B": "Dấu chấm than",
      "C": "Dấu X màu đỏ",
      "D": "Dấu mũi tên xuống"
    },
    "ans": "B",
    "explain": "Trong giao diện GPMC, một OU đã bật Block Inheritance sẽ có biểu tượng dấu chấm than (!) màu xanh nằm trên icon OU (còn Enforced có biểu tượng ổ khóa).",
    "tip": "Block Inheritance = Dấu chấm than (!); Enforced = Ổ khóa."
  },
  {
    "id": 237,
    "topic": 10,
    "q": "GPO mặc định link vào toàn domain là gì?",
    "hl": "mặc định link vào toàn domain",
    "cue": "GPO mặc định link vào toàn Domain",
    "anchor": "Default Domain Policy",
    "opts": {
      "A": "Default Site Policy",
      "B": "Default Domain Controllers Policy",
      "C": "Local Computer Policy",
      "D": "Default Domain Policy"
    },
    "ans": "D",
    "explain": "Khi dựng xong Domain, Active Directory tạo sẵn 2 GPO mặc định: Default Domain Policy (link vào toàn Domain) và Default Domain Controllers Policy (chỉ link vào OU Domain Controllers).",
    "tip": "Link vào toàn Domain = Default Domain Policy."
  },
  {
    "id": 238,
    "topic": 10,
    "q": "Trong lab, Password Policy của domain được chỉnh trong GPO nào?",
    "hl": "Password Policy của domain",
    "cue": "Password Policy của Domain chỉnh trong GPO nào?",
    "anchor": "Default Domain Policy",
    "opts": {
      "A": "Default Domain Controllers Policy",
      "B": "Local Computer Policy của client",
      "C": "An Control Panel",
      "D": "Default Domain Policy"
    },
    "ans": "D",
    "explain": "Trong môi trường Domain chuẩn (và bài lab), chính sách mật khẩu (Password Policy) áp dụng ở cấp độ Domain nên phải chỉnh trong Default Domain Policy.",
    "tip": "Password Policy của Domain → chỉnh trong Default Domain Policy!"
  },
  {
    "id": 239,
    "topic": 10,
    "q": "Các file của GPO được lưu tại thư mục nào trên DC?",
    "hl": "file của GPO được lưu",
    "cue": "Thư mục lưu các file GPO trên DC",
    "anchor": "C:\\Windows\\SYSVOL\\sysvol\\<domain>\\Policies",
    "opts": {
      "A": "C:\\Windows\\System32\\config",
      "B": "C:\\Windows\\INF",
      "C": "C:\\Windows\\SYSVOL\\sysvol\\<tên domain>\\Policies",
      "D": "C:\\Users\\Default"
    },
    "ans": "C",
    "explain": "Phần file thực tế (GPT - Group Policy Template) của mọi GPO được lưu và nhân bản giữa các DC tại thư mục C:\\Windows\\SYSVOL\\sysvol\\<tên domain>\\Policies.",
    "tip": "Nhà của file GPO nằm trong SYSVOL\\...\\Policies."
  },
  {
    "id": 240,
    "topic": 10,
    "q": "Các setting Administrative Templates của User Configuration được lưu trong file nào trong thư mục GPO?",
    "hl": "Administrative Templates",
    "cue": "File lưu Administrative Templates trong GPO",
    "anchor": "Registry.pol",
    "opts": {
      "A": "Policy.xml",
      "B": "SAM",
      "C": "NTDS.dit",
      "D": "Registry.pol"
    },
    "ans": "D",
    "explain": "Các thiết lập nằm trong nhánh Administrative Templates (cả User và Computer) được Windows lưu trữ thành tệp Registry.pol bên trong thư mục của GPO.",
    "tip": "Administrative Templates lưu trong file Registry.pol."
  },
  {
    "id": 241,
    "topic": 10,
    "q": "Mục Security Filtering của GPO mới mặc định chứa group nào?",
    "hl": "Security Filtering",
    "cue": "Security Filtering mặc định của GPO mới",
    "anchor": "Authenticated Users",
    "opts": {
      "A": "Authenticated Users",
      "B": "Domain Admins",
      "C": "Domain Users",
      "D": "Everyone"
    },
    "ans": "A",
    "explain": "Mọi GPO mới tạo đều có sẵn nhóm Authenticated Users trong mục Security Filtering để toàn bộ user và máy tính đã xác thực trong phạm vi link đều đọc và nhận chính sách.",
    "tip": "Security Filtering mặc định luôn là Authenticated Users."
  },
  {
    "id": 242,
    "topic": 10,
    "q": "Trong cùng một OU có nhiều GPO (không Enforce), GPO nào có độ ưu tiên cao nhất?",
    "hl": "độ ưu tiên cao nhất",
    "cue": "Nhiều GPO trong 1 OU (không Enforce): ai ưu tiên nhất?",
    "anchor": "Link Order NHỎ nhất (số 1)",
    "opts": {
      "A": "GPO được tạo trước",
      "B": "GPO có Link Order lớn nhất",
      "C": "GPO được tạo sau",
      "D": "GPO có Link Order nhỏ nhất"
    },
    "ans": "D",
    "explain": "Trong cùng 1 OU (không có Enforce), GPO có Link Order nhỏ nhất (số 1) được ưu tiên cao nhất — hiểu như bảng xếp hạng: hạng 1 luôn thắng hạng 2, hạng 3!",
    "tip": "Link Order càng NHỎ (số 1) = Hạng nhất = Ưu tiên CAO nhất!"
  },
  {
    "id": 243,
    "topic": 10,
    "q": "Trong tab Group Policy Inheritance, cột Precedence có ý nghĩa gì?",
    "hl": "cột Precedence",
    "cue": "Cột Precedence trong Group Policy Inheritance",
    "anchor": "Giá trị càng NHỎ → ưu tiên càng CAO",
    "opts": {
      "A": "Giá trị càng nhỏ thì độ ưu tiên càng cao",
      "B": "Số lượng setting trong GPO",
      "C": "Thứ tự tạo GPO",
      "D": "Giá trị càng lớn thì độ ưu tiên càng cao"
    },
    "ans": "A",
    "explain": "Tương tự Link Order, trong tab Group Policy Inheritance của OU, cột Precedence xếp thứ tự ưu tiên tổng thể: số 1 là quyền lực cao nhất, càng nhỏ càng mạnh.",
    "tip": "Precedence càng NHỎ = Càng MẠNH (số 1 là trùm cuối)!"
  },
  {
    "id": 244,
    "topic": 10,
    "q": "Group Policy Modeling Wizard dùng để làm gì?",
    "hl": "Group Policy Modeling Wizard",
    "cue": "Group Policy Modeling Wizard dùng để làm gì?",
    "anchor": "Mô phỏng policy sẽ áp lên user/computer tại vị trí AD",
    "opts": {
      "A": "Tạo GPO mới",
      "B": "Mô phỏng các policy sẽ được áp lên user/computer tại một vị trí trong AD",
      "C": "Sao lưu GPO",
      "D": "Xóa GPO không dùng"
    },
    "ans": "B",
    "explain": "Group Policy Modeling Wizard giúp quản trị viên chạy thử 'giả lập' (what-if) xem nếu một user/máy tính nằm ở OU nào đó thì tổng hợp các GPO áp lên sẽ ra sao.",
    "tip": "Modeling = Mô phỏng thử trước khi áp dụng thật."
  },
  {
    "id": 245,
    "topic": 10,
    "q": "Item-level targeting là tính năng của thành phần nào trong GPO?",
    "hl": "Item-level targeting",
    "cue": "Item-level targeting thuộc thành phần nào GPO?",
    "anchor": "Preferences",
    "opts": {
      "A": "Security Settings",
      "B": "Software Installation",
      "C": "Administrative Templates",
      "D": "Preferences"
    },
    "ans": "D",
    "explain": "Item-level targeting là tính năng lọc điều kiện siêu chi tiết (theo IP, hệ điều hành, laptop/desktop, nhóm...) chỉ có trong phần Group Policy Preferences.",
    "tip": "Item-level targeting = Vũ khí đặc trưng của Preferences."
  },
  {
    "id": 246,
    "topic": 10,
    "q": "GPO chỉ dùng phần User Configuration. Để tăng tốc xử lý, ta làm gì?",
    "hl": "tăng tốc xử lý",
    "cue": "GPO chỉ dùng User Config → tối ưu tốc độ?",
    "anchor": "Đặt GPO Status: Computer Config settings disabled",
    "opts": {
      "A": "Enforce GPO",
      "B": "Đặt GPO Status: Computer Configuration settings disabled",
      "C": "Block Inheritance",
      "D": "Xóa nhánh Computer Configuration"
    },
    "ans": "B",
    "explain": "Nếu GPO chỉ có cấu hình ở User Configuration, ta tắt nhánh Computer Configuration đi (Computer Configuration settings disabled) để client không mất công xử lý nhánh rỗng, tăng tốc độ đăng nhập.",
    "tip": "Không dùng nhánh nào → Disable nhánh đó để GPO chạy nhanh hơn!"
  },
  {
    "id": 247,
    "topic": 10,
    "q": "Tab Settings của GPO trong GPMC dùng để làm gì?",
    "hl": "Tab Settings",
    "cue": "Tab Settings của GPO trong GPMC dùng để",
    "anchor": "Xem báo cáo các setting đã cấu hình trong GPO",
    "opts": {
      "A": "Xóa GPO",
      "B": "Chỉnh Security Filtering",
      "C": "Link GPO",
      "D": "Xem báo cáo các setting đã cấu hình trong GPO"
    },
    "ans": "D",
    "explain": "Tab Settings hiển thị bản báo cáo dạng trang web liệt kê gọn gàng tất cả các mục đã bật/tắt trong GPO, giúp kiểm tra nhanh mà không cần bấm Edit.",
    "tip": "Tab Settings = Bản tóm tắt mọi cài đặt đã chỉnh trong GPO."
  },
  {
    "id": 248,
    "topic": 10,
    "q": "Unique ID của GPO xem ở đâu?",
    "hl": "Unique ID của GPO",
    "cue": "Xem Unique ID (GUID) của GPO ở đâu?",
    "anchor": "Tab Details của GPO",
    "opts": {
      "A": "Tab Settings",
      "B": "Tab Delegation",
      "C": "Tab Details của GPO",
      "D": "Tab Scope"
    },
    "ans": "C",
    "explain": "Thông tin kỹ thuật của GPO gồm Unique ID (GUID), ngày tạo, phiên bản (version) và GPO Status đều nằm tại tab Details.",
    "tip": "Xem Unique ID (GUID) & GPO Status → tab Details."
  },
  {
    "id": 249,
    "topic": 10,
    "q": "Thư mục của GPO trong SYSVOL được đặt tên theo gì?",
    "hl": "được đặt tên theo gì",
    "cue": "Thư mục GPO trong SYSVOL đặt tên theo gì?",
    "anchor": "Unique ID (GUID) của GPO",
    "opts": {
      "A": "Ngày tạo GPO",
      "B": "Unique ID (GUID) của GPO",
      "C": "Tên OU được link",
      "D": "Tên GPO"
    },
    "ans": "B",
    "explain": "Để tránh trùng tên và vẫn chạy ổn khi admin đổi tên hiển thị của GPO, thư mục lưu GPO trong SYSVOL được đặt tên theo mã Unique ID (GUID) duy nhất của nó.",
    "tip": "Tên thư mục GPO trong SYSVOL = Unique ID (GUID)."
  },
  {
    "id": 250,
    "topic": 10,
    "q": "Để vừa tạo GPO vừa link ngay vào OU, ta chọn thao tác nào?",
    "hl": "vừa tạo GPO vừa link ngay",
    "cue": "Vừa tạo GPO vừa link ngay vào OU",
    "anchor": "Create a GPO in this domain, and Link it here...",
    "opts": {
      "A": "Create a GPO in this domain, and Link it here...",
      "B": "Link an Existing GPO...",
      "C": "Group Policy Modeling Wizard",
      "D": "Block Inheritance"
    },
    "ans": "A",
    "explain": "Thay vì tạo GPO riêng rồi mới đi link, chuột phải vào OU chọn 'Create a GPO in this domain, and Link it here...' sẽ làm gọn cả 2 bước trong 1 lần bấm.",
    "tip": "Vừa tạo vừa link ngay = 'Create a GPO in this domain, and Link it here...'."
  },
  {
    "id": 251,
    "topic": 1,
    "q": "Trong SID S-1-5-21-1111111111-2222222222-3333333333-1001, phần '1001' là gì?",
    "hl": "1001",
    "cue": "Phần '1001' cuối chuỗi SID là gì?",
    "anchor": "RID (định danh tương đối)",
    "opts": {
      "A": "Mã định danh duy nhất của máy tính hoặc domain",
      "B": "RID – định danh tương đối của tài khoản trên máy/domain",
      "C": "Số phiên bản cấu trúc SID đang sử dụng",
      "D": "Định danh authority cấp phát SID (NT Authority)"
    },
    "ans": "B",
    "explain": "RID là phần cuối của SID, phân biệt một đối tượng trong cùng namespace SID.",
    "tip": "Số cuối cùng của SID luôn là RID — phân biệt từng tài khoản trong cùng máy/domain.",
    "isNew": true,
    "origId": 14,
    "sourceTag": "Mới thêm · 100 Bảo mật #014",
    "batch": "p1"
  },
  {
    "id": 252,
    "topic": 1,
    "q": "Tài khoản Administrator tạo sẵn có RID (Relative ID) là bao nhiêu?",
    "hl": "RID",
    "cue": "RID của tài khoản Administrator tạo sẵn",
    "anchor": "500",
    "opts": {
      "A": "512",
      "B": "501",
      "C": "500",
      "D": "1000"
    },
    "ans": "C",
    "explain": "RID 500 thuộc tài khoản Administrator mặc định, dù đã đổi tên tài khoản.",
    "tip": "Administrator = RID 500 · Guest = 501 · DefaultAccount = 503 · User tự tạo từ 1000 trở lên!",
    "isNew": true,
    "origId": 52,
    "sourceTag": "Mới thêm · 100 Bảo mật #052",
    "batch": "p1"
  },
  {
    "id": 253,
    "topic": 1,
    "q": "Tài khoản DefaultAccount (RID 503) là gì?",
    "hl": "DefaultAccount",
    "cue": "Tài khoản DefaultAccount (RID 503) là gì?",
    "anchor": "Hệ thống quản lý (DSMA), mặc định disabled",
    "opts": {
      "A": "Tài khoản Administrator dự phòng khi quên mật khẩu",
      "B": "Tài khoản khách thay thế cho Guest",
      "C": "Tài khoản dùng riêng cho Windows Defender Application Guard (WDAG)",
      "D": "Tài khoản do hệ thống quản lý (DSMA), mặc định disabled"
    },
    "ans": "D",
    "explain": "DefaultAccount là tài khoản hệ thống do Windows quản lý, không phải Guest/WDAGUtilityAccount.",
    "tip": "RID 503 = DefaultAccount do Windows tự quản (DSMA), mặc định Disabled.",
    "isNew": true,
    "origId": 82,
    "sourceTag": "Mới thêm · 100 Bảo mật #082",
    "batch": "p1"
  },
  {
    "id": 254,
    "topic": 1,
    "q": "Đối tượng nào là Special Identity (hệ thống tự gán, admin không quản lý được thành viên)?",
    "hl": "Special Identity",
    "cue": "Special Identity (hệ thống tự gán thành viên)",
    "anchor": "Authenticated Users",
    "opts": {
      "A": "Administrators",
      "B": "Backup Operators",
      "C": "Authenticated Users",
      "D": "Users"
    },
    "ans": "C",
    "explain": "Authenticated Users là special identity, không phải local group quản lý thành viên thủ công.",
    "tip": "Authenticated Users là nhóm đặc biệt (Special Identity), Admin không tự thêm/xóa thành viên được.",
    "isNew": true,
    "origId": 80,
    "sourceTag": "Mới thêm · 100 Bảo mật #080",
    "batch": "p1"
  },
  {
    "id": 255,
    "topic": 1,
    "q": "Lệnh CMD nào tạo tài khoản cục bộ u1 với mật khẩu P@ssw0rd?",
    "hl": "tạo tài khoản cục bộ",
    "cue": "Lệnh CMD tạo local user u1 / P@ssw0rd",
    "anchor": "net user u1 P@ssw0rd /add",
    "opts": {
      "A": "net share u1 P@ssw0rd /add",
      "B": "net user u1 P@ssw0rd /add",
      "C": "net use u1 P@ssw0rd /add",
      "D": "net localgroup u1 P@ssw0rd /add"
    },
    "ans": "B",
    "explain": "net user <user> <password> /add tạo local user trong ngữ cảnh máy cục bộ.",
    "tip": "Tạo user bằng CMD: net user <tên> <pass> /add.",
    "isNew": true,
    "origId": 49,
    "sourceTag": "Mới thêm · 100 Bảo mật #049",
    "batch": "p1"
  },
  {
    "id": 256,
    "topic": 1,
    "q": "Cmdlet PowerShell nào thêm user u1 vào nhóm cục bộ KeToan?",
    "hl": "nhóm cục bộ",
    "cue": "PowerShell thêm u1 vào nhóm cục bộ KeToan",
    "anchor": "Add-LocalGroupMember -Group KeToan -Member u1",
    "opts": {
      "A": "Add-LocalGroupMember -Group KeToan -Member u1",
      "B": "Set-LocalUser -Name u1 -Group KeToan",
      "C": "New-LocalGroup -Name KeToan -Member u1",
      "D": "Add-ADGroupMember -Identity KeToan -Members u1"
    },
    "ans": "A",
    "explain": "Add-LocalGroupMember thêm thành viên vào local group; AD cmdlet làm việc với domain group.",
    "tip": "Nhớ phân biệt Local vs AD: nhóm cục bộ dùng Add-LocalGroupMember (không phải Add-ADGroupMember!).",
    "isNew": true,
    "origId": 15,
    "sourceTag": "Mới thêm · 100 Bảo mật #015",
    "batch": "p1"
  },
  {
    "id": 257,
    "topic": 1,
    "q": "Cmdlet nào đổi tên tài khoản Administrator thành SrvAdmin để chống dò mật khẩu?",
    "hl": "đổi tên tài khoản",
    "cue": "PowerShell đổi tên Administrator → SrvAdmin",
    "anchor": "Rename-LocalUser -Name Administrator -NewName SrvAdmin",
    "opts": {
      "A": "Rename-Item -Path Administrator -NewName SrvAdmin",
      "B": "Rename-LocalUser -Name Administrator -NewName SrvAdmin",
      "C": "net user Administrator /rename:SrvAdmin",
      "D": "Set-LocalUser -Name Administrator -NewName SrvAdmin -Force"
    },
    "ans": "B",
    "explain": "Rename-LocalUser là cmdlet PowerShell chuẩn đổi tên local user; SID/RID không đổi.",
    "tip": "Đổi tên local user bằng PowerShell = Rename-LocalUser (RID 500 & SID vẫn giữ nguyên).",
    "isNew": true,
    "origId": 79,
    "sourceTag": "Mới thêm · 100 Bảo mật #079",
    "batch": "p1"
  },
  {
    "id": 258,
    "topic": 1,
    "q": "Lệnh nào chỉ cho user u1 đăng nhập từ thứ Hai đến thứ Sáu, 8:00–17:00?",
    "hl": "8:00–17:00",
    "cue": "CMD giới hạn giờ đăng nhập T2–T6, 8:00–17:00",
    "anchor": "net user u1 /times:M-F,08:00-17:00",
    "opts": {
      "A": "net user u1 /expires:M-F,08:00-17:00",
      "B": "net user u1 /times:M-F,08:00-17:00",
      "C": "net user u1 /active:M-F,08:00-17:00",
      "D": "net user u1 /logonhours:M-F,08:00-17:00"
    },
    "ans": "B",
    "explain": "net user /times dùng để giới hạn logon hours; /expires dùng thời hạn tài khoản.",
    "tip": "Giới hạn khung giờ đăng nhập = /times (còn /expires là ngày hết hạn tài khoản!).",
    "isNew": true,
    "origId": 74,
    "sourceTag": "Mới thêm · 100 Bảo mật #074",
    "batch": "p1"
  },
  {
    "id": 259,
    "topic": 1,
    "q": "Muốn cho một user cục bộ đăng nhập từ xa qua RDP, cần đưa user vào nhóm nào?",
    "hl": "RDP",
    "cue": "Nhóm cục bộ cho phép đăng nhập RDP",
    "anchor": "Remote Desktop Users",
    "opts": {
      "A": "Remote Desktop Users",
      "B": "Network Configuration Operators",
      "C": "Event Log Readers",
      "D": "Remote Management Users"
    },
    "ans": "A",
    "explain": "Remote Desktop Users hỗ trợ quyền đăng nhập RDP; còn tùy chính sách Allow/Deny log on through RDS.",
    "tip": "Vào RDP (màn hình đồ họa) = Remote Desktop Users; vào WinRM = Remote Management Users.",
    "isNew": true,
    "origId": 34,
    "sourceTag": "Mới thêm · 100 Bảo mật #034",
    "batch": "p1"
  },
  {
    "id": 260,
    "topic": 1,
    "q": "Nhóm Remote Management Users cho phép thành viên làm gì?",
    "hl": "Remote Management Users",
    "cue": "Nhóm Remote Management Users cho phép gì?",
    "anchor": "Truy cập WinRM / PowerShell Remoting",
    "opts": {
      "A": "Quản lý máy in và hàng đợi in",
      "B": "Thay đổi cấu hình TCP/IP",
      "C": "Truy cập máy qua WinRM / PowerShell Remoting",
      "D": "Đăng nhập từ xa qua Remote Desktop (RDP) vào phiên đồ họa"
    },
    "ans": "C",
    "explain": "Nhóm này liên quan quản trị từ xa qua Windows Remote Management, không tự đồng nghĩa quyền RDP.",
    "tip": "Remote Management = WinRM / PowerShell Remoting (KHÔNG phải RDP đồ họa!).",
    "isNew": true,
    "origId": 41,
    "sourceTag": "Mới thêm · 100 Bảo mật #041",
    "batch": "p1"
  },
  {
    "id": 261,
    "topic": 1,
    "q": "Khi nhân viên nghỉ việc, cách xử lý tài khoản được khuyến nghị là gì?",
    "hl": "nhân viên nghỉ việc",
    "cue": "Nhân viên nghỉ việc: xử lý tài khoản sao?",
    "anchor": "Disable trước, chờ 1 thời gian rồi mới xóa",
    "opts": {
      "A": "Disable tài khoản, chờ một thời gian rồi mới xóa",
      "B": "Xóa ngay tài khoản để bảo mật",
      "C": "Chỉ đổi mật khẩu và giữ tài khoản hoạt động cho người kế nhiệm",
      "D": "Đổi tên tài khoản thành tên nhân viên mới"
    },
    "ans": "A",
    "explain": "Vô hiệu hóa tài khoản ngay, bảo toàn dữ liệu/audit và thực hiện quy trình lưu trữ trước khi xóa.",
    "tip": "Không xóa ngay kẻo mất dữ liệu/log/SID đối chiếu → Disable trước, để lắng rồi mới xóa.",
    "isNew": true,
    "origId": 44,
    "sourceTag": "Mới thêm · 100 Bảo mật #044",
    "batch": "p1"
  },
  {
    "id": 262,
    "topic": 1,
    "q": "Một user bị xóa rồi tạo lại với đúng tên và mật khẩu cũ. Điều gì xảy ra với các quyền cũ?",
    "hl": "xóa rồi tạo lại",
    "cue": "Xóa user rồi tạo lại cùng tên & pass cũ",
    "anchor": "Mất hết quyền cũ vì SID mới khác",
    "opts": {
      "A": "Giữ nguyên quyền vì Windows ánh xạ lại theo tên và mật khẩu",
      "B": "Giữ nguyên quyền vì trùng tên đăng nhập",
      "C": "Mất toàn bộ quyền cũ vì tài khoản mới có SID khác",
      "D": "Quyền được khôi phục tự động từ Recycle Bin"
    },
    "ans": "C",
    "explain": "Tạo tài khoản mới sinh SID khác, ACE cũ chỉ gắn với SID cũ.",
    "tip": "Tạo lại cùng tên = cấp CCCD (SID) mới tinh → Mọi quyền cũ gắn theo SID cũ đều mất sạch!",
    "isNew": true,
    "origId": 94,
    "sourceTag": "Mới thêm · 100 Bảo mật #094",
    "batch": "p1"
  },
  {
    "id": 263,
    "topic": 2,
    "q": "Local Security Policy tương ứng với nhánh nào trong Local Group Policy?",
    "hl": "tương ứng với nhánh nào",
    "cue": "Local Security Policy tương ứng nhánh nào ở GP?",
    "anchor": "Computer Config → Windows Settings → Security Settings",
    "opts": {
      "A": "User Configuration → Administrative Templates → Control Panel",
      "B": "User Configuration → Windows Settings → Security Settings",
      "C": "Computer Configuration → Administrative Templates → System",
      "D": "Computer Configuration → Windows Settings → Security Settings"
    },
    "ans": "D",
    "explain": "Security Settings nằm trong Windows Settings của Computer Configuration.",
    "tip": "secpol.msc thực chất là đường tắt mở nhanh nhánh Computer → Windows Settings → Security Settings.",
    "isNew": true,
    "origId": 24,
    "sourceTag": "Mới thêm · 100 Bảo mật #024",
    "batch": "p1"
  },
  {
    "id": 264,
    "topic": 2,
    "q": "Dữ liệu Local GPO chính được lưu tại đâu?",
    "hl": "Local GPO chính được lưu",
    "cue": "Thư mục lưu dữ liệu Local GPO chính",
    "anchor": "%SystemRoot%\\System32\\GroupPolicy",
    "opts": {
      "A": "C:\\Users\\Default",
      "B": "\\\\<domain>\\SYSVOL\\<domain>\\Policies",
      "C": "%SystemRoot%\\System32\\config",
      "D": "%SystemRoot%\\System32\\GroupPolicy"
    },
    "ans": "D",
    "explain": "Local GPO chủ yếu nằm ở thư mục System32\\\\GroupPolicy cùng các thành phần liên quan.",
    "tip": "Local GPO nằm ở System32\\GroupPolicy (còn Domain GPO nằm ở SYSVOL\\...\\Policies!).",
    "isNew": true,
    "origId": 54,
    "sourceTag": "Mới thêm · 100 Bảo mật #054",
    "batch": "p1"
  },
  {
    "id": 265,
    "topic": 2,
    "q": "Trong thứ tự LSDOU, Local Policy có mức ưu tiên như thế nào khi xung đột?",
    "hl": "Local Policy có mức ưu tiên",
    "cue": "Trong LSDOU, mức ưu tiên của Local Policy?",
    "anchor": "Thấp nhất — bị GPO Domain/OU ghi đè",
    "opts": {
      "A": "Chỉ thấp hơn GPO cấp Site",
      "B": "Cao nhất, ghi đè mọi GPO vì được áp dụng đầu tiên",
      "C": "Thấp nhất, bị GPO domain ghi đè",
      "D": "Ngang bằng GPO cấp domain"
    },
    "ans": "C",
    "explain": "Local được áp dụng đầu tiên nên thường bị Site/Domain/OU áp dụng sau ghi đè.",
    "tip": "L đứng đầu LSDOU → áp đầu tiên nên yếu nhất, luôn bị Site/Domain/OU ghi đè.",
    "isNew": true,
    "origId": 58,
    "sourceTag": "Mới thêm · 100 Bảo mật #058",
    "batch": "p1"
  },
  {
    "id": 266,
    "topic": 2,
    "q": "Máy đã join domain có thiết lập trong Local Policy xung đột với GPO liên kết OU. Thiết lập nào có hiệu lực?",
    "hl": "xung đột với GPO liên kết OU",
    "cue": "Local Policy xung đột GPO liên kết OU → ai thắng?",
    "anchor": "GPO liên kết OU thắng",
    "opts": {
      "A": "Thiết lập nào được cấu hình sau cùng về thời gian",
      "B": "Thiết lập của Local Policy",
      "C": "Không thiết lập nào, Windows dùng giá trị mặc định",
      "D": "Thiết lập của GPO liên kết OU"
    },
    "ans": "D",
    "explain": "Theo LSDOU, GPO OU thường có mức ưu tiên cao hơn Local; trừ trường hợp cấu hình khác biệt đặc biệt.",
    "tip": "LSDOU: Local áp trước, OU áp cuối cùng → OU luôn thắng Local!",
    "isNew": true,
    "origId": 33,
    "sourceTag": "Mới thêm · 100 Bảo mật #033",
    "batch": "p1"
  },
  {
    "id": 267,
    "topic": 2,
    "q": "Thứ tự áp dụng các lớp Multiple Local GPO (MLGPO) là gì?",
    "hl": "MLGPO",
    "cue": "Thứ tự các lớp Multiple Local GPO (MLGPO)",
    "anchor": "Local Computer → Admin/Non-Admin → User-specific",
    "opts": {
      "A": "Local Computer Policy → User-specific → Administrators/Non-Administrators",
      "B": "Administrators/Non-Administrators → Local Computer Policy → User-specific",
      "C": "User-specific → Administrators/Non-Administrators → Local Computer Policy",
      "D": "Local Computer Policy → Administrators/Non-Administrators → User-specific"
    },
    "ans": "D",
    "explain": "MLGPO: Local Computer trước, kế đến Admin/Non-admin, cuối cùng user-specific.",
    "tip": "MLGPO đi từ rộng đến hẹp: Cả máy → Nhóm (Admin/Non-Admin) → Từng user riêng.",
    "isNew": true,
    "origId": 97,
    "sourceTag": "Mới thêm · 100 Bảo mật #097",
    "batch": "p1"
  },
  {
    "id": 268,
    "topic": 2,
    "q": "Trên máy workgroup, muốn khóa Control Panel cho user thường nhưng admin vẫn dùng được, nên làm gì?",
    "hl": "user thường nhưng admin vẫn dùng",
    "cue": "Workgroup: khóa Control Panel user thường, trừ Admin",
    "anchor": "Cấu hình lớp MLGPO Non-Administrators",
    "opts": {
      "A": "Cấu hình Local Computer Policy cho mọi user",
      "B": "Xóa user khỏi nhóm Users",
      "C": "Cấu hình lớp MLGPO Non-Administrators",
      "D": "Cấu hình lớp MLGPO Administrators"
    },
    "ans": "C",
    "explain": "Non-Administrators Local GPO nhắm chính xác tài khoản thường, không tác động admin cùng kiểu.",
    "tip": "Muốn khóa user thường mà chừa Admin trên máy Workgroup → dùng lớp MLGPO Non-Administrators.",
    "isNew": true,
    "origId": 68,
    "sourceTag": "Mới thêm · 100 Bảo mật #068",
    "batch": "p1"
  },
  {
    "id": 269,
    "topic": 2,
    "q": "Bản chất của các thiết lập Administrative Templates là gì?",
    "hl": "Bản chất của các thiết lập Administrative Templates",
    "cue": "Bản chất Administrative Templates là gì?",
    "anchor": "Ghi Registry vào HKLM/HKCU\\Software\\Policies",
    "opts": {
      "A": "Ghi thuộc tính vào đối tượng máy tính trong Active Directory",
      "B": "Ghi giá trị registry vào HKLM/HKCU\\Software\\Policies",
      "C": "Ghi vào file mẫu bảo mật .inf",
      "D": "Ghi thông tin vào cơ sở dữ liệu SAM"
    },
    "ans": "B",
    "explain": "Administrative Templates chủ yếu điều khiển thiết lập registry-based policy.",
    "tip": "Admin Templates = Tự động ghi khóa Registry vào nhánh Software\\Policies (Computer=HKLM, User=HKCU).",
    "isNew": true,
    "origId": 17,
    "sourceTag": "Mới thêm · 100 Bảo mật #017",
    "batch": "p1"
  },
  {
    "id": 270,
    "topic": 2,
    "q": "Các thiết lập Administrative Templates được định nghĩa bởi loại file nào?",
    "hl": "định nghĩa bởi loại file nào",
    "cue": "Administrative Templates định nghĩa bởi file nào?",
    "anchor": ".admx và .adml",
    "opts": {
      "A": ".msi và .mst",
      "B": ".inf và .sdb",
      "C": ".admx và .adml",
      "D": ".pol và .ini"
    },
    "ans": "C",
    "explain": "ADMX định nghĩa chính sách, ADML chứa chuỗi hiển thị theo ngôn ngữ.",
    "tip": "ADMX = cấu trúc chính sách (XML) · ADML = ngôn ngữ hiển thị (Language).",
    "isNew": true,
    "origId": 86,
    "sourceTag": "Mới thêm · 100 Bảo mật #086",
    "batch": "p1"
  },
  {
    "id": 271,
    "topic": 2,
    "q": "Thiết lập 'Prevent access to the command prompt' nằm ở đâu?",
    "hl": "Prevent access to the command prompt",
    "cue": "Nhánh 'Prevent access to the command prompt'",
    "anchor": "User Config → Admin Templates → System",
    "opts": {
      "A": "Computer Configuration → Windows Settings → Scripts",
      "B": "User Configuration → Administrative Templates → System",
      "C": "Computer Configuration → Security Settings → Local Policies",
      "D": "User Configuration → Administrative Templates → Desktop"
    },
    "ans": "B",
    "explain": "Đây là chính sách User Configuration/Administrative Templates/System.",
    "tip": "Cấm user mở CMD là hạn chế theo người dùng → User Configuration → Administrative Templates → System.",
    "isNew": true,
    "origId": 61,
    "sourceTag": "Mới thêm · 100 Bảo mật #061",
    "batch": "p1"
  },
  {
    "id": 272,
    "topic": 2,
    "q": "Startup script của máy được cấu hình ở nhánh nào?",
    "hl": "Startup script",
    "cue": "Startup script của máy cấu hình ở nhánh nào?",
    "anchor": "Computer Config → Windows Settings → Scripts",
    "opts": {
      "A": "User Configuration → Windows Settings → Scripts (Logon/Logoff)",
      "B": "Computer Configuration → Administrative Templates → System → Logon (Startup)",
      "C": "User Configuration → Administrative Templates → System",
      "D": "Computer Configuration → Windows Settings → Scripts (Startup/Shutdown)"
    },
    "ans": "D",
    "explain": "Startup và Shutdown scripts nằm trong Computer Configuration; Logon/Logoff là User Configuration.",
    "tip": "Startup/Shutdown thuộc Máy (Computer → Scripts); Logon/Logoff thuộc Người (User → Scripts).",
    "isNew": true,
    "origId": 77,
    "sourceTag": "Mới thêm · 100 Bảo mật #077",
    "batch": "p1"
  },
  {
    "id": 273,
    "topic": 2,
    "q": "Lệnh nào xuất báo cáo HTML chi tiết các chính sách đang áp dụng?",
    "hl": "báo cáo HTML",
    "cue": "Lệnh xuất báo cáo HTML chi tiết GPO đang áp",
    "anchor": "gpresult /h C:\\rsop.html",
    "opts": {
      "A": "secedit /export /cfg C:\\rsop.html",
      "B": "gpresult /h C:\\rsop.html",
      "C": "rsop.msc /html C:\\rsop.html",
      "D": "gpupdate /h C:\\rsop.html"
    },
    "ans": "B",
    "explain": "gpresult /h lưu báo cáo Resultant Set of Policy thành HTML.",
    "tip": "H = HTML → gpresult /h C:\\rsop.html (còn /r là tóm tắt nhanh trên màn hình CMD).",
    "isNew": true,
    "origId": 11,
    "sourceTag": "Mới thêm · 100 Bảo mật #011",
    "batch": "p1"
  },
  {
    "id": 274,
    "topic": 2,
    "q": "Lệnh gpresult /r dùng để làm gì?",
    "hl": "gpresult /r",
    "cue": "Lệnh gpresult /r dùng để làm gì?",
    "anchor": "Hiển thị tóm tắt GPO đang áp cho máy & user",
    "opts": {
      "A": "Hiển thị tóm tắt các GPO đang áp dụng cho máy và user",
      "B": "Xuất cấu hình bảo mật ra file .inf",
      "C": "Khôi phục Local Policy về mặc định",
      "D": "Áp dụng lại toàn bộ GPO cho máy và user ngay lập tức"
    },
    "ans": "A",
    "explain": "gpresult /r chỉ báo cáo; gpupdate mới làm mới chính sách.",
    "tip": "gpresult /r (Result summary) = xem tóm tắt nhanh GPO đang áp ngay trong cửa sổ CMD.",
    "isNew": true,
    "origId": 32,
    "sourceTag": "Mới thêm · 100 Bảo mật #032",
    "batch": "p1"
  },
  {
    "id": 275,
    "topic": 2,
    "q": "Công cụ nào sao lưu và nhập Local GPO giữa các máy (thuộc Security Compliance Toolkit)?",
    "hl": "sao lưu và nhập Local GPO",
    "cue": "Công cụ backup & import Local GPO (SCT)",
    "anchor": "LGPO.exe",
    "opts": {
      "A": "gpupdate.exe",
      "B": "auditpol.exe",
      "C": "LGPO.exe",
      "D": "dcgpofix.exe"
    },
    "ans": "C",
    "explain": "LGPO.exe quản lý sao lưu/khôi phục cấu hình Local Group Policy.",
    "tip": "LGPO.exe (Local GPO tool) trong Microsoft Security Compliance Toolkit dùng sao lưu/nhập Local GPO.",
    "isNew": true,
    "origId": 12,
    "sourceTag": "Mới thêm · 100 Bảo mật #012",
    "batch": "p1"
  },
  {
    "id": 276,
    "topic": 2,
    "q": "Cấu hình sai Local Policy khiến máy khó dùng. Cách đưa Local Policy về mặc định là gì?",
    "hl": "đưa Local Policy về mặc định",
    "cue": "Reset Local Policy về mặc định khi cấu hình lỗi",
    "anchor": "Xóa GroupPolicy & GroupPolicyUsers rồi gpupdate /force",
    "opts": {
      "A": "Xóa nhánh registry HKLM\\SAM rồi khởi động lại máy",
      "B": "Chạy gpresult /reset để xóa kết quả RSoP rồi khởi động lại máy",
      "C": "Chạy dcgpofix để tạo lại GPO mặc định trên máy workgroup",
      "D": "Xóa thư mục GroupPolicy và GroupPolicyUsers trong System32 rồi chạy gpupdate /force"
    },
    "ans": "D",
    "explain": "Xóa cấu hình Local Group Policy và cập nhật lại chính sách; không xóa SAM. Lưu ý đây là cách reset Local GPO, không đảm bảo reset mọi Security Policy do secedit đặt riêng.",
    "tip": "Xóa 2 thư mục GroupPolicy + GroupPolicyUsers trong System32 rồi chạy gpupdate /force để làm sạch.",
    "isNew": true,
    "origId": 4,
    "sourceTag": "Mới thêm · 100 Bảo mật #004",
    "batch": "p1"
  },
  {
    "id": 277,
    "topic": 3,
    "q": "Trên một server độc lập (stand-alone, không join domain), giá trị mặc định của 'Minimum password length' là bao nhiêu?",
    "hl": "server độc lập",
    "cue": "Server độc lập: Min password length mặc định",
    "anchor": "0 ký tự",
    "opts": {
      "A": "0 ký tự",
      "B": "14 ký tự",
      "C": "8 ký tự",
      "D": "7 ký tự"
    },
    "ans": "A",
    "explain": "Giá trị mặc định truyền thống trên stand-alone server là 0; cấu hình thực tế có thể cao hơn.",
    "tip": "Đừng nhầm Domain (7 ký tự) với Stand-alone server (mặc định Minimum password length = 0 ký tự!).",
    "isNew": true,
    "origId": 65,
    "sourceTag": "Mới thêm · 100 Bảo mật #065",
    "batch": "p1"
  },
  {
    "id": 278,
    "topic": 3,
    "q": "Vì sao nên để 'Store passwords using reversible encryption' ở trạng thái Disabled?",
    "hl": "reversible encryption",
    "cue": "Vì sao 'Store passwords using reversible encryption' = Disabled?",
    "anchor": "Vì có thể giải mã lại được (chỉ dùng cho CHAP/Digest)",
    "opts": {
      "A": "Vì mật khẩu lưu theo cách này có thể giải mã, chỉ cần cho CHAP/Digest",
      "B": "Vì tùy chọn này chỉ dùng cho tài khoản Guest",
      "C": "Vì bật lên sẽ làm toàn bộ mật khẩu hiện có hết hạn ngay và user phải đổi lại",
      "D": "Vì bật lên sẽ tắt chính sách độ phức tạp"
    },
    "ans": "A",
    "explain": "Reversible encryption có thể khôi phục mật khẩu; chỉ dùng nếu hệ thống tương thích cũ thật sự yêu cầu.",
    "tip": "Reversible = giải mã ngược lại thành bản rõ được (gần như lưu pass trần) → luôn để Disabled!",
    "isNew": true,
    "origId": 36,
    "sourceTag": "Mới thêm · 100 Bảo mật #036",
    "batch": "p1"
  },
  {
    "id": 279,
    "topic": 3,
    "q": "Giải pháp nào tự động xoay vòng mật khẩu Administrator cục bộ trên các máy trong domain?",
    "hl": "tự động xoay vòng mật khẩu Administrator cục bộ",
    "cue": "Giải pháp tự động xoay vòng pass Admin cục bộ Domain",
    "anchor": "Windows LAPS",
    "opts": {
      "A": "Fine-Grained Password Policy (PSO)",
      "B": "Windows LAPS",
      "C": "Group Managed Service Account (gMSA)",
      "D": "File Server Resource Manager"
    },
    "ans": "B",
    "explain": "Windows LAPS quản lý và xoay vòng mật khẩu tài khoản quản trị cục bộ.",
    "tip": "LAPS (Local Administrator Password Solution) = tự động đổi & lưu mật khẩu Admin local từng máy.",
    "isNew": true,
    "origId": 2,
    "sourceTag": "Mới thêm · 100 Bảo mật #002",
    "batch": "p1"
  },
  {
    "id": 280,
    "topic": 3,
    "q": "Phát biểu nào đúng về tùy chọn 'Account is locked out' trong thuộc tính tài khoản?",
    "hl": "Account is locked out",
    "cue": "Tùy chọn 'Account is locked out' trong Properties",
    "anchor": "Chỉ bỏ chọn để mở khóa, KHÔNG tích để tự khóa",
    "opts": {
      "A": "Chỉ có thể bỏ chọn để mở khóa, không thể tích để chủ động khóa",
      "B": "Tích chọn sẽ xóa tài khoản sau 30 phút",
      "C": "Admin tích chọn để chủ động khóa tài khoản trong một khoảng thời gian",
      "D": "Hoàn toàn tương đương với 'Account is disabled'"
    },
    "ans": "A",
    "explain": "Đây là trạng thái bị khóa do cơ chế lockout; quản trị viên có thể bỏ chọn để mở khóa chứ không dùng nó để chủ động khóa.",
    "tip": "Ô 'Account is locked out' chỉ là đèn báo khi bị khóa lockout → Admin chỉ gỡ tích để mở, không tích để khóa!",
    "isNew": true,
    "origId": 21,
    "sourceTag": "Mới thêm · 100 Bảo mật #021",
    "batch": "p1"
  },
  {
    "id": 281,
    "topic": 3,
    "q": "Trên máy đã join domain, Password Policy được đặt trong GPO liên kết với OU chứa máy. Phát biểu nào đúng?",
    "hl": "GPO liên kết với OU chứa máy",
    "cue": "Password Policy đặt ở GPO cấp OU chứa máy (Domain)",
    "anchor": "Chỉ áp cho tài khoản cục bộ; Domain cần GPO Domain hoặc PSO",
    "opts": {
      "A": "Không có tác dụng với bất kỳ tài khoản nào, kể cả tài khoản cục bộ",
      "B": "Chỉ ảnh hưởng tới tài khoản cục bộ của các máy trong OU; tài khoản domain cần GPO cấp domain hoặc PSO",
      "C": "Áp dụng cho mọi tài khoản domain nằm trong OU đó, thay cho Default Domain Policy",
      "D": "Áp dụng cho toàn bộ domain và ghi đè Default Domain Policy vì GPO liên kết OU có ưu tiên cao hơn"
    },
    "ans": "B",
    "explain": "Password Policy liên kết OU máy tính tác động vào local accounts; domain accounts áp dụng domain password policy hoặc PSO.",
    "tip": "Bẫy kinh điển: Password Policy đặt ở OU CHỈ tác dụng lên Local account của máy đó; Domain User phải chỉnh ở Default Domain Policy hoặc PSO!",
    "isNew": true,
    "origId": 39,
    "sourceTag": "Mới thêm · 100 Bảo mật #039",
    "batch": "p1"
  },
  {
    "id": 282,
    "topic": 3,
    "q": "Quyền User Rights nào được xem là rủi ro nguy hiểm vì các công cụ dump mật khẩu thường lợi dụng?",
    "hl": "dump mật khẩu",
    "cue": "Quyền User Rights hay bị công cụ dump mật khẩu lợi dụng",
    "anchor": "Debug programs",
    "opts": {
      "A": "Debug programs",
      "B": "Log on as a batch job",
      "C": "Access this computer from the network",
      "D": "Shut down the system"
    },
    "ans": "A",
    "explain": "Debug programs cho phép gỡ lỗi/đụng vào tiến trình đặc quyền cao; cần giới hạn rất chặt.",
    "tip": "Debug programs (SeDebugPrivilege) cho phép đọc bộ nhớ tiến trình khác (như LSASS) để dump mật khẩu!",
    "isNew": true,
    "origId": 1,
    "sourceTag": "Mới thêm · 100 Bảo mật #001",
    "batch": "p1"
  },
  {
    "id": 283,
    "topic": 3,
    "q": "User thuộc nhóm có 'Allow log on locally' nhưng chính user lại có 'Deny log on locally'. Kết quả là gì?",
    "hl": "Deny log on locally",
    "cue": "Vừa có 'Allow log on locally' vừa bị 'Deny log on locally'",
    "anchor": "Không đăng nhập được — Deny thắng Allow",
    "opts": {
      "A": "Đăng nhập được vì Allow được xét trước",
      "B": "Đăng nhập được vì quyền gán cho nhóm luôn ưu tiên hơn quyền gán cho user",
      "C": "Chỉ đăng nhập được ở chế độ Safe Mode",
      "D": "Không đăng nhập được tại máy vì Deny thắng Allow"
    },
    "ans": "D",
    "explain": "Deny log on locally chặn đăng nhập tương tác cho danh tính được áp dụng, dù có Allow.",
    "tip": "Trong Windows, quyền Deny luôn phủ quyết Allow ở mọi mặt trận!",
    "isNew": true,
    "origId": 9,
    "sourceTag": "Mới thêm · 100 Bảo mật #009",
    "batch": "p1"
  },
  {
    "id": 284,
    "topic": 3,
    "q": "Quyền 'Back up files and directories' cho phép điều gì?",
    "hl": "Back up files and directories",
    "cue": "Quyền 'Back up files and directories' cho phép gì?",
    "anchor": "Đọc file để sao lưu, bỏ qua quyền NTFS",
    "opts": {
      "A": "Đọc file để sao lưu, bỏ qua quyền NTFS",
      "B": "Ghi đè file khi phục hồi, bỏ qua quyền NTFS",
      "C": "Thay đổi quyền NTFS trên mọi thư mục",
      "D": "Chiếm quyền sở hữu mọi file"
    },
    "ans": "A",
    "explain": "Đặc quyền SeBackupPrivilege cho phép phần mềm sao lưu đọc dữ liệu qua backup APIs khi được kích hoạt.",
    "tip": "SeBackupPrivilege = chỉ ĐỌC xuyên qua mọi quyền NTFS để sao lưu (còn ghi đè phục hồi là Restore!).",
    "isNew": true,
    "origId": 10,
    "sourceTag": "Mới thêm · 100 Bảo mật #010",
    "batch": "p1"
  },
  {
    "id": 285,
    "topic": 3,
    "q": "Thành viên nhóm Backup Operators có khả năng đặc biệt nào?",
    "hl": "Backup Operators",
    "cue": "Khả năng đặc biệt của nhóm Backup Operators",
    "anchor": "Sao lưu & phục hồi file, bỏ qua quyền NTFS",
    "opts": {
      "A": "Thay đổi mọi cấu hình hệ thống như Administrators",
      "B": "Sao lưu và phục hồi file, bỏ qua quyền NTFS",
      "C": "Đọc nhật ký Security mà không cần thêm quyền",
      "D": "Tạo và xóa tài khoản người dùng cục bộ"
    },
    "ans": "B",
    "explain": "Backup/Restore privileges dùng cho phần mềm backup, không tương đương quyền quản trị toàn hệ thống.",
    "tip": "Backup Operators có cặp quyền Backup + Restore → đọc/ghi dữ liệu bỏ qua NTFS nhưng không toàn quyền như Admin.",
    "isNew": true,
    "origId": 91,
    "sourceTag": "Mới thêm · 100 Bảo mật #091",
    "batch": "p1"
  },
  {
    "id": 286,
    "topic": 3,
    "q": "Giá trị khuyến nghị cho 'Network security: LAN Manager authentication level' là gì?",
    "hl": "LAN Manager authentication level",
    "cue": "Khuyến nghị 'LAN Manager authentication level'",
    "anchor": "Send NTLMv2 response only. Refuse LM & NTLM",
    "opts": {
      "A": "Send LM & NTLM – use NTLMv2 session security if negotiated",
      "B": "Send LM & NTLM responses",
      "C": "Send NTLMv2 response only. Refuse LM & NTLM",
      "D": "Send NTLM response only"
    },
    "ans": "C",
    "explain": "Chọn NTLMv2 và từ chối các biến thể LM/NTLM cũ khi hệ thống tương thích.",
    "tip": "Luôn chốt mức an toàn nhất: Chỉ gửi NTLMv2 và từ chối sạch LM & NTLM cũ!",
    "isNew": true,
    "origId": 3,
    "sourceTag": "Mới thêm · 100 Bảo mật #003",
    "batch": "p1"
  },
  {
    "id": 287,
    "topic": 3,
    "q": "Vì sao cần hạn chế quyền 'Change the system time'?",
    "hl": "Change the system time",
    "cue": "Vì sao phải hạn chế quyền 'Change the system time'?",
    "anchor": "Ảnh hưởng xác thực Kerberos và tính chính xác của Log",
    "opts": {
      "A": "Vì dễ gây làm hỏng cơ sở dữ liệu SAM và làm mất toàn bộ tài khoản cục bộ",
      "B": "Vì có thể ảnh hưởng xác thực Kerberos và tính chính xác của log",
      "C": "Vì có nguy cơ vô hiệu hóa chính sách mật khẩu và khóa tài khoản",
      "D": "Vì có rủi ro làm thay đổi Owner của các file đã tạo"
    },
    "ans": "B",
    "explain": "Thời gian không chuẩn ảnh hưởng Kerberos, nhật ký audit và xác thực sự kiện.",
    "tip": "Lệch giờ > 5 phút làm Kerberos lỗi đăng nhập và làm sai lệch mốc thời gian điều tra nhật ký (Audit log)!",
    "isNew": true,
    "origId": 35,
    "sourceTag": "Mới thêm · 100 Bảo mật #035",
    "batch": "p1"
  },
  {
    "id": 288,
    "topic": 3,
    "q": "AppLocker yêu cầu dịch vụ nào đang chạy để các quy tắc có hiệu lực?",
    "hl": "AppLocker",
    "cue": "Dịch vụ bắt buộc phải chạy để AppLocker có hiệu lực",
    "anchor": "Application Identity (AppIDSvc)",
    "opts": {
      "A": "Windows Installer (msiserver)",
      "B": "Security Accounts Manager (SamSs)",
      "C": "Application Identity (AppIDSvc)",
      "D": "Group Policy Client (gpsvc)"
    },
    "ans": "C",
    "explain": "AppIDSvc cung cấp thông tin định danh app cần để thực thi quy tắc AppLocker.",
    "tip": "AppLocker cần dịch vụ AppIDSvc (Application Identity) chạy mới nhận diện và chặn ứng dụng được!",
    "isNew": true,
    "origId": 59,
    "sourceTag": "Mới thêm · 100 Bảo mật #059",
    "batch": "p1"
  },
  {
    "id": 289,
    "topic": 3,
    "q": "Thiết lập nào trong Local Policy dùng để chặn toàn bộ thiết bị lưu trữ USB?",
    "hl": "chặn toàn bộ thiết bị lưu trữ USB",
    "cue": "Local Policy chặn toàn bộ thiết bị lưu trữ USB",
    "anchor": "Removable Storage Access → All Removable Storage classes: Deny all access",
    "opts": {
      "A": "Removable Storage Access → All Removable Storage classes: Deny all access",
      "B": "Control Panel → Prohibit access to Control Panel",
      "C": "System → Prevent access to registry editing tools",
      "D": "Device Installation → Allow installation of devices using drivers that match these setup classes"
    },
    "ans": "A",
    "explain": "Deny all access ở Removable Storage chặn truy cập các lớp lưu trữ rời; không đồng nhất với chặn mọi thiết bị USB.",
    "tip": "Chặn USB lưu trữ = Removable Storage Access → All Removable Storage classes: Deny all access.",
    "isNew": true,
    "origId": 89,
    "sourceTag": "Mới thêm · 100 Bảo mật #089",
    "batch": "p1"
  },
  {
    "id": 290,
    "topic": 4,
    "q": "Mô hình phân quyền chia sẻ được khuyến nghị hiện nay là gì?",
    "hl": "khuyến nghị hiện nay",
    "cue": "Mô hình phân quyền chia sẻ khuyến nghị hiện nay",
    "anchor": "Share: Authenticated Users Full/Change + kiểm soát chi tiết bằng NTFS",
    "opts": {
      "A": "Chỉ dùng Share permission, tắt NTFS permission",
      "B": "Share cấp quyền chi tiết cho từng user, còn NTFS để Everyone Full Control cho đơn giản",
      "C": "Share cho Authenticated Users Full Control (hoặc Change), kiểm soát chi tiết bằng NTFS",
      "D": "Share và NTFS đều cấp Full Control cho Everyone"
    },
    "ans": "C",
    "explain": "Dùng Share để cho phép phạm vi chung; giới hạn chi tiết người dùng qua NTFS ACL.",
    "tip": "Best practice: Mở rộng Share (Authenticated Users Full/Change), rồi khóa chi tiết chuẩn xác bằng NTFS!",
    "isNew": true,
    "origId": 6,
    "sourceTag": "Mới thêm · 100 Bảo mật #006",
    "batch": "p1"
  },
  {
    "id": 291,
    "topic": 4,
    "q": "Khi user truy cập qua mạng, quyền hiệu lực được xác định như thế nào?",
    "hl": "truy cập qua mạng, quyền hiệu lực",
    "cue": "Truy cập qua mạng: cách tính quyền hiệu lực Share + NTFS",
    "anchor": "Lấy quyền CHẶT HƠN giữa Share và NTFS",
    "opts": {
      "A": "Lấy quyền chặt hơn giữa kết quả Share permission và kết quả NTFS permission",
      "B": "Lấy quyền rộng hơn giữa kết quả Share permission và kết quả NTFS permission",
      "C": "Chỉ xét NTFS permission, Share permission chỉ dùng để hiển thị share",
      "D": "Chỉ xét Share permission, bỏ qua NTFS permission khi truy cập qua mạng"
    },
    "ans": "A",
    "explain": "Cả hai lớp cùng áp dụng, chỉ hành động được nếu Share và NTFS đều cho phép.",
    "tip": "Cùng loại (nhiều group Share hoặc nhiều group NTFS) → CỘNG DỒN; khác loại (Share vs NTFS) → LẤY CHẶT HƠN!",
    "isNew": true,
    "origId": 78,
    "sourceTag": "Mới thêm · 100 Bảo mật #078",
    "batch": "p1"
  },
  {
    "id": 292,
    "topic": 4,
    "q": "Share: Everyone – Full Control; NTFS: u1 – Read. Qua mạng u1 có quyền gì?",
    "hl": "Everyone – Full Control; NTFS: u1 – Read",
    "cue": "Share: Everyone Full · NTFS: u1 Read → qua mạng?",
    "anchor": "Read",
    "opts": {
      "A": "Full Control",
      "B": "Change",
      "C": "Không có quyền",
      "D": "Read"
    },
    "ans": "D",
    "explain": "Share không thể mở rộng quyền đã bị NTFS giới hạn; kết quả chỉ Read.",
    "tip": "Qua mạng lấy giao (chặt hơn) giữa Full Control và Read → chốt Read!",
    "isNew": true,
    "origId": 43,
    "sourceTag": "Mới thêm · 100 Bảo mật #043",
    "batch": "p1"
  },
  {
    "id": 293,
    "topic": 4,
    "q": "Share: Everyone – Read; NTFS: nhóm KeToan – Modify. User u1 thuộc KeToan truy cập qua mạng có quyền gì?",
    "hl": "Everyone – Read; NTFS: nhóm KeToan – Modify",
    "cue": "Share: Everyone Read · NTFS: KeToan Modify → qua mạng?",
    "anchor": "Read",
    "opts": {
      "A": "Modify",
      "B": "Read",
      "C": "Change",
      "D": "Full Control"
    },
    "ans": "B",
    "explain": "Share Read giới hạn quyền qua SMB, dù NTFS Modify.",
    "tip": "Qua mạng lấy chặt hơn giữa Share Read và NTFS Modify → chốt Read!",
    "isNew": true,
    "origId": 57,
    "sourceTag": "Mới thêm · 100 Bảo mật #057",
    "batch": "p1"
  },
  {
    "id": 294,
    "topic": 4,
    "q": "Share: Everyone – Read; NTFS: u1 – Modify. u1 đăng nhập trực tiếp lên server và mở thư mục bằng đường dẫn D:\\Data. u1 có quyền gì?",
    "hl": "đăng nhập trực tiếp lên server",
    "cue": "Share: Everyone Read · NTFS: u1 Modify → mở LOCAL D:\\Data?",
    "anchor": "Modify (Local bỏ qua Share!)",
    "opts": {
      "A": "Không có quyền",
      "B": "Modify",
      "C": "Read",
      "D": "Full Control"
    },
    "ans": "B",
    "explain": "Mở trực tiếp đường dẫn cục bộ chỉ xét NTFS; Share permission không tác động.",
    "tip": "Bẫy kinh điển: Ngồi trực tiếp (Local) mở D:\\Data thì KHÔNG tính Share permission → ăn trọn NTFS Modify!",
    "isNew": true,
    "origId": 81,
    "sourceTag": "Mới thêm · 100 Bảo mật #081",
    "batch": "p1"
  },
  {
    "id": 295,
    "topic": 4,
    "q": "u1 thuộc nhóm G1 (share Read) và G2 (share Change), không có Deny. Share permission hiệu lực của u1 là gì?",
    "hl": "G1 (share Read) và G2 (share Change)",
    "cue": "Share: u1 thuộc G1 (Read) & G2 (Change), không Deny",
    "anchor": "Change (cùng Share → cộng dồn)",
    "opts": {
      "A": "Không có quyền vì xung đột",
      "B": "Full Control",
      "C": "Read",
      "D": "Change"
    },
    "ans": "D",
    "explain": "Allow permissions có thể cộng dồn giữa nhóm; Change rộng hơn Read.",
    "tip": "Trong cùng lớp Share (không có Deny), quyền từ nhiều nhóm được CỘNG DỒN: Read + Change = Change.",
    "isNew": true,
    "origId": 88,
    "sourceTag": "Mới thêm · 100 Bảo mật #088",
    "batch": "p1"
  },
  {
    "id": 296,
    "topic": 4,
    "q": "Hai share mặc định chỉ có trên Domain Controller là gì?",
    "hl": "chỉ có trên Domain Controller",
    "cue": "2 share mặc định CHỈ có trên Domain Controller",
    "anchor": "SYSVOL và NETLOGON",
    "opts": {
      "A": "C$ và print$",
      "B": "PROFILES$ và HOME$",
      "C": "SYSVOL và NETLOGON",
      "D": "ADMIN$ và IPC$"
    },
    "ans": "C",
    "explain": "DC cung cấp SYSVOL/NETLOGON phục vụ chính sách và đăng nhập domain.",
    "tip": "Chỉ máy DC mới chia sẻ sẵn bộ đôi SYSVOL (GPO/scripts) và NETLOGON (logon scripts).",
    "isNew": true,
    "origId": 84,
    "sourceTag": "Mới thêm · 100 Bảo mật #084",
    "batch": "p1"
  },
  {
    "id": 297,
    "topic": 4,
    "q": "Khi tạo share bằng Advanced Sharing, quyền mặc định là gì?",
    "hl": "Advanced Sharing, quyền mặc định",
    "cue": "Tạo share bằng Advanced Sharing: quyền mặc định?",
    "anchor": "Everyone – Read",
    "opts": {
      "A": "Everyone – Full Control",
      "B": "Everyone – Read",
      "C": "Authenticated Users – Change",
      "D": "Administrators – Full Control, không có ai khác"
    },
    "ans": "B",
    "explain": "Advanced Sharing mặc định thường cấp Everyone Read; kiểm tra thực tế tùy phiên bản/cách tạo share.",
    "tip": "Khi vừa bật Advanced Sharing, Windows gán mặc định Everyone – Read (rất hay quên nâng lên Change!).",
    "isNew": true,
    "origId": 55,
    "sourceTag": "Mới thêm · 100 Bảo mật #055",
    "batch": "p1"
  },
  {
    "id": 298,
    "topic": 4,
    "q": "Cmdlet nào tạo share và bật Access-based Enumeration ngay khi tạo?",
    "hl": "bật Access-based Enumeration ngay khi tạo",
    "cue": "PowerShell tạo share & bật ABE ngay lúc tạo",
    "anchor": "New-SmbShare -Name Data -Path D:\\Data -FolderEnumerationMode AccessBased",
    "opts": {
      "A": "Grant-SmbShareAccess -Name Data -AccessRight AccessBased",
      "B": "New-SmbShare -Name Data -Path D:\\Data -FolderEnumerationMode AccessBased",
      "C": "Set-SmbServerConfiguration -EnableABE $true",
      "D": "New-SmbShare -Name Data -Path D:\\Data -EncryptData $true -CachingMode None"
    },
    "ans": "B",
    "explain": "New-SmbShare hỗ trợ -FolderEnumerationMode AccessBased để chỉ hiện các mục được phép.",
    "tip": "Tạo share bật ABE bằng PowerShell = New-SmbShare ... -FolderEnumerationMode AccessBased.",
    "isNew": true,
    "origId": 76,
    "sourceTag": "Mới thêm · 100 Bảo mật #076",
    "batch": "p1"
  },
  {
    "id": 299,
    "topic": 4,
    "q": "Một file trên share bị khóa do user khác đang mở. Admin có thể đóng file đó bằng cách nào?",
    "hl": "file trên share bị khóa",
    "cue": "Đóng file trên share đang bị user khác mở khóa",
    "anchor": "Shared Folders → Open Files hoặc Close-SmbOpenFile",
    "opts": {
      "A": "Xóa share rồi tạo lại với cùng tên và cùng quyền",
      "B": "Tắt Access-based Enumeration để giải phóng khóa file",
      "C": "Chạy gpupdate /force trên server để làm mới toàn bộ phiên SMB đang mở",
      "D": "Computer Management → Shared Folders → Open Files, hoặc Close-SmbOpenFile"
    },
    "ans": "D",
    "explain": "Đóng SMB Open File handle trên server để giải phóng khóa; cẩn thận vì có nguy cơ mất dữ liệu chưa lưu.",
    "tip": "Đóng file đang bị chiếm giữ qua mạng: Computer Management → Open Files hoặc lệnh Close-SmbOpenFile.",
    "isNew": true,
    "origId": 92,
    "sourceTag": "Mới thêm · 100 Bảo mật #092",
    "batch": "p1"
  },
  {
    "id": 300,
    "topic": 5,
    "q": "Lệnh nào tắt giao thức SMBv1 trên server?",
    "hl": "tắt giao thức SMBv1",
    "cue": "Lệnh PowerShell tắt giao thức SMBv1 trên Server",
    "anchor": "Set-SmbServerConfiguration -EnableSMB1Protocol $false",
    "opts": {
      "A": "Set-SmbShare -Name * -EnableSMB1Protocol $false -Force",
      "B": "Set-SmbClientConfiguration -RequireSMB2 $true",
      "C": "Set-SmbServerConfiguration -EnableSMB1Protocol $false",
      "D": "Disable-SmbShare -Protocol SMB1 -Force"
    },
    "ans": "C",
    "explain": "EnableSMB1Protocol là tùy chọn của Set-SmbServerConfiguration; cần chạy với quyền quản trị.",
    "tip": "Tắt SMBv1 (chống mã độc kiểu WannaCry) = Set-SmbServerConfiguration -EnableSMB1Protocol $false.",
    "isNew": true,
    "origId": 40,
    "sourceTag": "Mới thêm · 100 Bảo mật #040",
    "batch": "p1"
  },
  {
    "id": 301,
    "topic": 6,
    "q": "Một đối tượng có Null DACL (không có DACL) thì quyền truy cập ra sao?",
    "hl": "Null DACL",
    "cue": "Đối tượng có Null DACL (không có DACL)",
    "anchor": "Mọi người có TOÀN QUYỀN truy cập",
    "opts": {
      "A": "Chỉ Owner truy cập được",
      "B": "Chỉ Administrators truy cập được",
      "C": "Mọi người có toàn quyền truy cập",
      "D": "Không ai truy cập được, kể cả Owner"
    },
    "ans": "C",
    "explain": "NULL DACL thông thường không giới hạn truy cập bằng ACE: cực kỳ nguy hiểm.",
    "tip": "Cặp bẫy đối ngược: Null DACL (không có ổ khóa) = Ai cũng toàn quyền ≠ Empty DACL (khóa trắng) = Cấm sạch!",
    "isNew": true,
    "origId": 37,
    "sourceTag": "Mới thêm · 100 Bảo mật #037",
    "batch": "p1"
  },
  {
    "id": 302,
    "topic": 6,
    "q": "Một đối tượng có Empty DACL (có DACL, nhưng không có ACE nào) thì quyền truy cập ra sao?",
    "hl": "Empty DACL",
    "cue": "Đối tượng có Empty DACL (có DACL nhưng 0 ACE)",
    "anchor": "Không ai vào được — trừ Owner vẫn sửa được DACL",
    "opts": {
      "A": "Mọi người có quyền Read",
      "B": "Chỉ SYSTEM truy cập được và không ai, kể cả Owner, sửa được DACL",
      "C": "Không ai truy cập được, nhưng Owner vẫn sửa được DACL",
      "D": "Mọi người có toàn quyền truy cập"
    },
    "ans": "C",
    "explain": "DACL rỗng không cấp quyền cho danh tính nào; Owner thường có khả năng sửa DACL.",
    "tip": "Empty DACL = Có danh sách khách mời nhưng không ghi tên ai → Cấm sạch mọi người (trừ Owner sửa khóa).",
    "isNew": true,
    "origId": 38,
    "sourceTag": "Mới thêm · 100 Bảo mật #038",
    "batch": "p1"
  },
  {
    "id": 303,
    "topic": 6,
    "q": "NTFS có bao nhiêu quyền nâng cao (special permissions), tính cả Synchronize?",
    "hl": "bao nhiêu quyền nâng cao",
    "cue": "NTFS có bao nhiêu quyền nâng cao (Special Permissions)?",
    "anchor": "14 (tính cả Synchronize)",
    "opts": {
      "A": "6",
      "B": "14",
      "C": "10",
      "D": "13"
    },
    "ans": "B",
    "explain": "Windows liệt kê 14 mục quyền chi tiết khi tính cả Synchronize.",
    "tip": "NTFS có 6 quyền Basic và 14 quyền Special (tính cả Synchronize).",
    "isNew": true,
    "origId": 8,
    "sourceTag": "Mới thêm · 100 Bảo mật #008",
    "batch": "p1"
  },
  {
    "id": 304,
    "topic": 6,
    "q": "Thứ tự ưu tiên giữa các loại ACE trong NTFS là gì?",
    "hl": "Thứ tự ưu tiên giữa các loại ACE",
    "cue": "Thứ tự ưu tiên chuẩn giữa các loại ACE trong NTFS",
    "anchor": "Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow",
    "opts": {
      "A": "Inherited Deny > Explicit Deny > Explicit Allow > Inherited Allow",
      "B": "Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow",
      "C": "Explicit Allow > Explicit Deny > Inherited Allow > Inherited Deny",
      "D": "Mọi Deny luôn thắng mọi Allow"
    },
    "ans": "B",
    "explain": "Thứ tự ACE chuẩn ưu tiên các explicit ACE trước inherited ACE và Deny trước Allow cùng cấp.",
    "tip": "Gán trực tiếp (Explicit) LUÔN thắng Kế thừa (Inherited)! Thứ tự: Trực tiếp Cấm → Trực tiếp Cho → Kế thừa Cấm → Kế thừa Cho.",
    "isNew": true,
    "origId": 64,
    "sourceTag": "Mới thêm · 100 Bảo mật #064",
    "batch": "p1"
  },
  {
    "id": 305,
    "topic": 6,
    "q": "Thư mục cha Deny Write cho u1 (kế thừa xuống), file con gán trực tiếp Allow Write cho u1 có ghi được file không?",
    "hl": "file con gán trực tiếp Allow Write",
    "cue": "Cha Deny Write (kế thừa) + Con Allow Write (trực tiếp)",
    "anchor": "CÓ ghi được (Explicit Allow > Inherited Deny)",
    "opts": {
      "A": "Chỉ ghi được khi truy cập qua mạng",
      "B": "Không, vì quyền của thư mục cha luôn ưu tiên",
      "C": "Có, vì Allow gán trực tiếp được ưu tiên hơn Deny kế thừa",
      "D": "Không, vì Deny luôn thắng Allow bất kể gán trực tiếp hay kế thừa"
    },
    "ans": "C",
    "explain": "Trong ACL chuẩn, explicit allow xét trước inherited deny; cần xét các quyền khác nếu thực hiện thao tác phức tạp.",
    "tip": "Đừng nhầm 'Deny luôn thắng'! Deny KẾ THỪA vẫn THUA Allow GÁN TRỰC TIẾP (Explicit Allow > Inherited Deny)!",
    "isNew": true,
    "origId": 30,
    "sourceTag": "Mới thêm · 100 Bảo mật #030",
    "batch": "p1"
  },
  {
    "id": 306,
    "topic": 6,
    "q": "Trong icacls, quyền 'CORP\\KeToan:(OI)(CI)M' có nghĩa là gì?",
    "hl": "(OI)(CI)M",
    "cue": "Trong icacls: CORP\\KeToan:(OI)(CI)M nghĩa là gì?",
    "anchor": "Modify, kế thừa cho file (OI) & thư mục con (CI)",
    "opts": {
      "A": "Full Control, kế thừa cho mọi cấp",
      "B": "Modify, chỉ kế thừa cho file, không cho thư mục con",
      "C": "Modify, chỉ áp dụng cho thư mục hiện tại",
      "D": "Modify, kế thừa cho file (OI) và thư mục con (CI)"
    },
    "ans": "D",
    "explain": "OI = Object Inherit; CI = Container Inherit; M = Modify.",
    "tip": "OI = Object Inherit (file) · CI = Container Inherit (thư mục con) · M = Modify.",
    "isNew": true,
    "origId": 83,
    "sourceTag": "Mới thêm · 100 Bảo mật #083",
    "batch": "p1"
  },
  {
    "id": 307,
    "topic": 6,
    "q": "Tùy chọn 'Only apply these permissions to objects and/or containers within this container' tương ứng với cờ icacls nào?",
    "hl": "Only apply these permissions to objects",
    "cue": "Cờ icacls: chỉ áp cho cấp con trực tiếp, không lan tiếp",
    "anchor": "(NP) – No Propagate",
    "opts": {
      "A": "(CI) – kế thừa cho thư mục con",
      "B": "(NP) – không lan truyền quá cấp con trực tiếp",
      "C": "(OI) – kế thừa cho file",
      "D": "(IO) – chỉ kế thừa, không áp dụng cho chính đối tượng"
    },
    "ans": "B",
    "explain": "Tùy chọn trong câu hỏi tương ứng với No Propagate (NP): ACE được truyền cho các đối tượng con trực tiếp phù hợp nhưng không tiếp tục truyền xuống các thế hệ sâu hơn. Khác với Inherit Only (IO) nghĩa là ACE không áp dụng cho chính đối tượng chứa ACE.",
    "tip": "NP = No Propagate (chỉ truyền 1 đời con trực tiếp rồi dừng; khác với IO = Inherit Only chỉ cho con, bỏ qua cha!).",
    "isNew": true,
    "origId": 27,
    "sourceTag": "Mới thêm · 100 Bảo mật #027",
    "batch": "p1"
  },
  {
    "id": 308,
    "topic": 6,
    "q": "Lệnh 'icacls D:\\Data /inheritance:d' làm gì?",
    "hl": "/inheritance:d",
    "cue": "Lệnh 'icacls D:\\Data /inheritance:d' làm gì?",
    "anchor": "Tắt kế thừa & chuyển thành quyền gán trực tiếp (Convert)",
    "opts": {
      "A": "Xóa toàn bộ ACL của thư mục",
      "B": "Tắt kế thừa và chuyển quyền kế thừa thành quyền gán trực tiếp",
      "C": "Bật lại kế thừa từ thư mục cha",
      "D": "Tắt kế thừa và xóa toàn bộ các quyền kế thừa đang có trên thư mục"
    },
    "ans": "B",
    "explain": "/inheritance:d bảo vệ DACL và chuyển ACE inherited sang explicit; /inheritance:r mới loại bỏ ACE inherited.",
    "tip": "Nhớ 3 cờ icacls: :e = Enable · :d = Disable + Copy/Convert (giữ lại) · :r = Remove sạch quyền kế thừa!",
    "isNew": true,
    "origId": 90,
    "sourceTag": "Mới thêm · 100 Bảo mật #090",
    "batch": "p1"
  },
  {
    "id": 309,
    "topic": 6,
    "q": "User có quyền 'Delete subfolders and files' trên thư mục cha, còn file con chặn quyền Delete với user. User có xóa được file không?",
    "hl": "Delete subfolders and files",
    "cue": "Cha có 'Delete subfolders and files' + File con Deny Delete",
    "anchor": "CÓ xóa được file con!",
    "opts": {
      "A": "Chỉ xóa được nếu user là Owner của cả thư mục cha và file",
      "B": "Không, vì Deny gán trên file luôn thắng quyền ở thư mục cha trong mọi trường hợp",
      "C": "Có, vì quyền 'Delete subfolders and files' ở thư mục cha cho phép xóa",
      "D": "Không, vì cần thêm quyền Take ownership trên file trước"
    },
    "ans": "C",
    "explain": "Quyền DELETE_CHILD trên thư mục cha vẫn có thể cho phép xóa file ngay cả khi file con có Deny DELETE; xem tài liệu Windows về FILE_DELETE_CHILD.",
    "tip": "Bẫy siêu khó: Quyền FILE_DELETE_CHILD (Delete subfolders and files) trên thư mục cha cho phép xóa cả file con đang bị Deny Delete!",
    "isNew": true,
    "origId": 48,
    "sourceTag": "Mới thêm · 100 Bảo mật #048",
    "batch": "p1"
  },
  {
    "id": 310,
    "topic": 6,
    "q": "Thư mục NopBai: mọi user nộp được bài nhưng không sửa, xóa bài người khác. Cấu hình nào đúng?",
    "hl": "Thư mục NopBai",
    "cue": "Thư mục NopBai: ai cũng nộp được, chỉ sửa/xóa bài mình",
    "anchor": "Users: Create (This folder only) + CREATOR OWNER: Modify (Subfolders & files)",
    "opts": {
      "A": "Users: Modify – This folder, subfolders and files",
      "B": "CREATOR OWNER: Read – This folder only; Users: Full Control – Subfolders and files only; Everyone: Write",
      "C": "Users: Create files/Create folders – This folder only; CREATOR OWNER: Modify – Subfolders and files only",
      "D": "Users: Write – This folder only; Everyone: Full Control – Files only"
    },
    "ans": "C",
    "explain": "Cho phép tạo bài trong thư mục cha; Creator Owner có Modify ở đối tượng do mình tạo, không cấp quyền rộng cho mọi user trên file người khác.",
    "tip": "Bài toán hòm thư NopBai kinh điển: Users chỉ tạo ở thư mục gốc + CREATOR OWNER có Modify trên file do chính mình tạo!",
    "isNew": true,
    "origId": 87,
    "sourceTag": "Mới thêm · 100 Bảo mật #087",
    "batch": "p1"
  },
  {
    "id": 311,
    "topic": 6,
    "q": "Lệnh robocopy nào sao chép dữ liệu và giữ nguyên quyền NTFS?",
    "hl": "robocopy",
    "cue": "Lệnh robocopy sao chép dữ liệu GIỮ NGUYÊN quyền NTFS",
    "anchor": "robocopy D:\\Data E:\\Data /E /COPYALL",
    "opts": {
      "A": "robocopy D:\\Data E:\\Data /E /XO",
      "B": "robocopy D:\\Data E:\\Data /E /PURGE",
      "C": "robocopy D:\\Data E:\\Data /E /MOV /R:1",
      "D": "robocopy D:\\Data E:\\Data /E /COPYALL"
    },
    "ans": "D",
    "explain": "/COPYALL yêu cầu sao chép đầy đủ thông tin bảo mật, gồm ACL và owner (cần quyền phù hợp).",
    "tip": "Copy bình thường sẽ mất quyền cũ → dùng robocopy /E /COPYALL để chép trọn cả thư mục con lẫn ACL/Owner/Audit!",
    "isNew": true,
    "origId": 66,
    "sourceTag": "Mới thêm · 100 Bảo mật #066",
    "batch": "p1"
  },
  {
    "id": 312,
    "topic": 7,
    "q": "FSRM gồm bao nhiêu nhóm chức năng chính?",
    "hl": "bao nhiêu nhóm chức năng chính",
    "cue": "FSRM gồm mấy nhóm chức năng chính?",
    "anchor": "5 nhóm chức năng",
    "opts": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "ans": "C",
    "explain": "FSRM gồm 5 nhóm chức năng chính: Quota Management, File Screening Management, Storage Reports Management, Classification Management và File Management Tasks.",
    "tip": "FSRM = 5 nhóm: Quota · Screening · Reports · Classification · File Management Tasks.",
    "isNew": true,
    "batch": "p2",
    "origId": 2,
    "sourceTag": "Mới thêm · Ảnh P2 #002"
  },
  {
    "id": 313,
    "topic": 7,
    "q": "Chức năng Classification của FSRM là nền tảng của công nghệ nào?",
    "hl": "Classification của FSRM",
    "cue": "Classification của FSRM là nền tảng công nghệ nào?",
    "anchor": "Dynamic Access Control (DAC)",
    "opts": {
      "A": "Windows Server Update Services",
      "B": "Distributed File System Replication",
      "C": "Dynamic Access Control",
      "D": "BitLocker Drive Encryption"
    },
    "ans": "C",
    "explain": "File Classification Infrastructure (Classification) gắn nhãn phân loại tài liệu (VD: Confidential) làm cơ sở để Dynamic Access Control (DAC) tự động kiểm soát truy cập.",
    "tip": "Classification (phân loại file) → nền tảng của Dynamic Access Control!",
    "isNew": true,
    "batch": "p2",
    "origId": 4,
    "sourceTag": "Mới thêm · Ảnh P2 #004"
  },
  {
    "id": 314,
    "topic": 7,
    "q": "Trong FSRM, Quota Template được dùng để làm gì?",
    "hl": "Quota Template",
    "cue": "Quota Template trong FSRM dùng để làm gì?",
    "anchor": "Tạo mẫu quota áp dụng lại nhiều lần",
    "opts": {
      "A": "Tạo mẫu thiết lập quota để áp dụng lại nhiều lần",
      "B": "Sao lưu dữ liệu của thư mục có quota",
      "C": "Chặn các loại file theo phần mở rộng",
      "D": "Tạo báo cáo file trùng lặp"
    },
    "ans": "A",
    "explain": "Quota Template đóng gói sẵn giới hạn dung lượng, chế độ Hard/Soft và các ngưỡng cảnh báo để áp nhanh, đồng bộ cho nhiều thư mục mà không phải cấu hình lặp lại.",
    "tip": "Template = Khuôn mẫu → tạo 1 lần, áp cho hàng loạt thư mục!",
    "isNew": true,
    "batch": "p2",
    "origId": 6,
    "sourceTag": "Mới thêm · Ảnh P2 #006"
  },
  {
    "id": 315,
    "topic": 7,
    "q": "Báo cáo Duplicate Files xác định tập tin trùng lặp dựa trên tiêu chí nào?",
    "hl": "Duplicate Files xác định",
    "cue": "Duplicate Files nhận diện file trùng theo tiêu chí nào?",
    "anchor": "Kích thước & thời điểm sửa đổi cuối",
    "opts": {
      "A": "Chủ sở hữu và quyền NTFS",
      "B": "Phần mở rộng và thư mục chứa",
      "C": "Kích thước và thời điểm sửa đổi cuối",
      "D": "Ngày tạo và thuộc tính ẩn"
    },
    "ans": "C",
    "explain": "Báo cáo Duplicate Files của FSRM đối chiếu các tập tin có cùng kích thước (size) và cùng thời điểm sửa đổi cuối (last modified time) để phát hiện bản sao trùng lặp.",
    "tip": "Duplicate Files = Trùng Kích thước (Size) + Thời điểm sửa cuối (Last Modified).",
    "isNew": true,
    "batch": "p2",
    "origId": 9,
    "sourceTag": "Mới thêm · Ảnh P2 #009"
  },
  {
    "id": 316,
    "topic": 7,
    "q": "Theo tài liệu, sự khác biệt cốt lõi giữa Quota và File Screening là gì?",
    "hl": "sự khác biệt cốt lõi giữa Quota và File Screening",
    "cue": "Khác biệt cốt lõi Quota vs File Screening",
    "anchor": "Quota = bao nhiêu dung lượng · Screening = loại file nào",
    "opts": {
      "A": "Cả hai đều chỉ dùng để tạo báo cáo",
      "B": "Quota quản lý loại file, File Screening quản lý dung lượng",
      "C": "Quota chỉ dùng cho volume, File Screening chỉ dùng cho user",
      "D": "Quota quản lý “được lưu bao nhiêu”, File Screening quản lý “được lưu những loại file nào”"
    },
    "ans": "D",
    "explain": "Quota kiểm soát dung lượng tối đa ('lưu được bao nhiêu MB/GB'), còn File Screening sàng lọc phần mở rộng ('được phép lưu loại file gì').",
    "tip": "Quota = Bao nhiêu (Size) · Screening = Loại gì (Extension).",
    "isNew": true,
    "batch": "p2",
    "origId": 12,
    "sourceTag": "Mới thêm · Ảnh P2 #012"
  },
  {
    "id": 317,
    "topic": 7,
    "q": "Thư mục D:\\Data có quota template “200 MB with 50 MB Extension”. Ý nghĩa hợp lý nhất của template này là gì?",
    "hl": "200 MB with 50 MB Extension",
    "cue": "Template '200 MB with 50 MB Extension' nghĩa là gì?",
    "anchor": "Giới hạn 200 MB, chạm ngưỡng tự nới thêm 50 MB (1 lần)",
    "opts": {
      "A": "Giới hạn 200 MB, khi chạm ngưỡng có thể tự nới thêm 50 MB một lần",
      "B": "Mỗi user được 200 MB, mỗi file tối đa 50 MB",
      "C": "Giới hạn 50 MB, cảnh báo ở mức 200 MB",
      "D": "Giới hạn 250 MB cố định ngay từ đầu, không thông báo"
    },
    "ans": "A",
    "explain": "Template có sẵn của FSRM '200 MB Limit Reports to User' / 'with 50 MB Extension' đặt trần ban đầu 200 MB và khi đạt ngưỡng sẽ tự động mở rộng thêm 50 MB một lần để tránh gián đoạn công việc.",
    "tip": "200 MB with 50 MB Extension = Trần 200 MB + tự nới thêm 50 MB một lần!",
    "isNew": true,
    "batch": "p2",
    "origId": 16,
    "sourceTag": "Mới thêm · Ảnh P2 #016"
  },
  {
    "id": 318,
    "topic": 7,
    "q": "Một thư mục được đặt ngưỡng thông báo 85%, 95%, 100%. Với mỗi ngưỡng, hành động nào KHÔNG nằm trong các hành động FSRM hỗ trợ theo tài liệu?",
    "hl": "KHÔNG nằm trong các hành động FSRM",
    "cue": "Hành động KHÔNG có tại ngưỡng quota FSRM?",
    "anchor": "Tự động xóa file lớn nhất",
    "opts": {
      "A": "Ghi Event log",
      "B": "Gửi email",
      "C": "Chạy Command/Script",
      "D": "Tự động xóa file lớn nhất"
    },
    "ans": "D",
    "explain": "Tại mỗi ngưỡng quota, FSRM hỗ trợ đúng 4 hành động: gửi Email, ghi Event log, chạy Command/Script và tạo Storage Report — KHÔNG có tính năng tự xóa file lớn nhất.",
    "tip": "4 hành động FSRM: Email · Event log · Script · Report (KHÔNG tự xóa file!).",
    "isNew": true,
    "batch": "p2",
    "origId": 17,
    "sourceTag": "Mới thêm · Ảnh P2 #017"
  },
  {
    "id": 319,
    "topic": 7,
    "q": "Trong ô “Default administrator recipients” của FSRM, nhiều địa chỉ email được phân tách bằng ký tự nào?",
    "hl": "Default administrator recipients",
    "cue": "Phân tách nhiều email trong FSRM bằng ký tự nào?",
    "anchor": "Dấu chấm phẩy (;)",
    "opts": {
      "A": "Dấu chấm phẩy (;)",
      "B": "Khoảng trắng",
      "C": "Dấu phẩy (,)",
      "D": "Dấu gạch đứng (|)"
    },
    "ans": "A",
    "explain": "Giống chuẩn Microsoft Outlook/Windows Server, danh sách nhiều email trong ô Default administrator recipients của FSRM được ngăn cách bằng dấu chấm phẩy (;).",
    "tip": "Nhiều email trong FSRM → cách nhau bằng dấu chấm phẩy (;).",
    "isNew": true,
    "batch": "p2",
    "origId": 18,
    "sourceTag": "Mới thêm · Ảnh P2 #018"
  },
  {
    "id": 320,
    "topic": 7,
    "q": "Nhược điểm lớn nhất của File Screening được nêu trong tài liệu là gì?",
    "hl": "Nhược điểm lớn nhất của File Screening",
    "cue": "Nhược điểm lớn nhất của File Screening?",
    "anchor": "Đổi đuôi file là vượt qua được!",
    "opts": {
      "A": "Đổi đuôi file sẽ vượt qua được File Screening",
      "B": "Chỉ áp dụng được trên ổ FAT32",
      "C": "Không thể gửi email cảnh báo",
      "D": "Không áp dụng được cho thư mục con"
    },
    "ans": "A",
    "explain": "File Screening chỉ kiểm tra dựa theo mẫu tên/phần mở rộng (VD: *.mp4, *.exe) chứ không phân tích nội dung thật bên trong file, nên user chỉ cần đổi đuôi (VD: .mp4 → .dat) là qua mặt được.",
    "tip": "File Screening chỉ nhìn 'vỏ' (đuôi file) → đổi đuôi là lọt qua!",
    "isNew": true,
    "batch": "p2",
    "origId": 19,
    "sourceTag": "Mới thêm · Ảnh P2 #019"
  },
  {
    "id": 321,
    "topic": 7,
    "q": "Để dùng FSRM hỗ trợ chống ransomware, cách triển khai đúng theo tài liệu là gì?",
    "hl": "chống ransomware",
    "cue": "Cách dùng FSRM hỗ trợ chống ransomware",
    "anchor": "Tạo File Group đuôi mã độc + gán hành động chặn user",
    "opts": {
      "A": "Tạo báo cáo Files by Owner hằng ngày",
      "B": "Tạo File Group chứa đuôi file mã độc và gán hành động (ví dụ chặn user) khi phát hiện",
      "C": "Tạo Hard quota 0 MB cho toàn bộ ổ đĩa hệ thống",
      "D": "Chỉ dùng Passive Screening và tắt toàn bộ hành động thông báo"
    },
    "ans": "B",
    "explain": "Khi ransomware mã hóa file sẽ tạo ra các phần mở rộng đặc trưng (.locked, .encrypted...). Ta tạo File Group chứa các đuôi mã độc đó và gắn Active File Screen kèm Command/Script để lập tức chặn quyền share của user bị nhiễm!",
    "tip": "Chống ransomware bằng FSRM = File Group đuôi mã độc + Script chặn user ngay!",
    "isNew": true,
    "batch": "p2",
    "origId": 20,
    "sourceTag": "Mới thêm · Ảnh P2 #020"
  },
  {
    "id": 322,
    "topic": 7,
    "q": "Lệnh PowerShell nào cài đặt vai trò FSRM kèm công cụ quản trị trên Windows Server?",
    "hl": "cài đặt vai trò FSRM",
    "cue": "PowerShell cài FSRM kèm công cụ quản trị",
    "anchor": "Install-WindowsFeature FS-Resource-Manager -IncludeManagementTools",
    "opts": {
      "A": "Install-WindowsFeature FS-Resource-Manager -IncludeManagementTools",
      "B": "Install-WindowsFeature AD-Domain-Services -IncludeManagementTools",
      "C": "Enable-FsrmFeature -All",
      "D": "Add-WindowsCapability -Name FSRM -Online"
    },
    "ans": "A",
    "explain": "Tên tính năng của FSRM trong Windows Server là FS-Resource-Manager; cài bằng Install-WindowsFeature kèm cờ -IncludeManagementTools để có luôn giao diện quản lý.",
    "tip": "Cài FSRM = Install-WindowsFeature FS-Resource-Manager -IncludeManagementTools.",
    "isNew": true,
    "batch": "p2",
    "origId": 21,
    "sourceTag": "Mới thêm · Ảnh P2 #021"
  },
  {
    "id": 323,
    "topic": 7,
    "q": "Đoạn lệnh sau tạo loại quota nào trên thư mục D:\\Share\\KeToan? New-FsrmQuota -Path \"D:\\Share\\KeToan\" -Size 500MB -SoftLimit",
    "hl": "-SoftLimit",
    "cue": "New-FsrmQuota ... -Size 500MB -SoftLimit tạo gì?",
    "anchor": "Soft quota 500 MB (cho vượt, chỉ cảnh báo)",
    "opts": {
      "A": "Quota 500 MB áp cho từng user trên volume",
      "B": "Auto apply quota 500 MB cho mọi thư mục con",
      "C": "Hard quota 500 MB: chặn ghi khi vượt",
      "D": "Soft quota 500 MB: cho vượt, chỉ cảnh báo"
    },
    "ans": "D",
    "explain": "Mặc định New-FsrmQuota tạo Hard quota; khi thêm tham số -SoftLimit sẽ biến thành Soft quota (cho phép ghi vượt 500 MB, chỉ cảnh báo để giám sát).",
    "tip": "Thấy cờ -SoftLimit = Soft quota (cho vượt, chỉ cảnh báo)!",
    "isNew": true,
    "batch": "p2",
    "origId": 22,
    "sourceTag": "Mới thêm · Ảnh P2 #022"
  },
  {
    "id": 324,
    "topic": 7,
    "q": "Lệnh nào áp dụng Auto apply quota theo template “2 GB Limit” cho thư mục D:\\Home để mỗi thư mục con có quota riêng?",
    "hl": "Auto apply quota",
    "cue": "PowerShell tạo Auto apply quota cho D:\\Home",
    "anchor": "New-FsrmAutoQuota -Path \"D:\\Home\" -Template \"2 GB Limit\"",
    "opts": {
      "A": "New-FsrmAutoQuota -Path \"D:\\Home\" -Template \"2 GB Limit\"",
      "B": "New-FsrmQuotaTemplate -Path \"D:\\Home\" -Size 2GB",
      "C": "New-FsrmQuota -Path \"D:\\Home\" -Template \"2 GB Limit\"",
      "D": "Set-FsrmSetting -AutoQuota \"D:\\Home\" -Size 2GB"
    },
    "ans": "A",
    "explain": "New-FsrmQuota chỉ áp 1 quota chung cho chính thư mục đó, còn muốn Auto apply quota cho từng thư mục con phải dùng cmdlet New-FsrmAutoQuota.",
    "tip": "Auto apply quota → nhớ đúng chữ Auto: New-FsrmAutoQuota!",
    "isNew": true,
    "batch": "p2",
    "origId": 23,
    "sourceTag": "Mới thêm · Ảnh P2 #023"
  },
  {
    "id": 325,
    "topic": 7,
    "q": "Lệnh nào cấu hình máy chủ SMTP, email quản trị và địa chỉ người gửi mặc định của FSRM?",
    "hl": "cấu hình máy chủ SMTP",
    "cue": "PowerShell cấu hình SMTP & email mặc định FSRM",
    "anchor": "Set-FsrmSetting -SmtpServer ... -AdminEmailAddress ... -FromEmailAddress ...",
    "opts": {
      "A": "New-FsrmAction -Type Email -SmtpServer \"mail.congty.vn\"",
      "B": "Set-FsrmSetting -SmtpServer \"mail.congty.vn\" -AdminEmailAddress \"admin@congty.vn\" -FromEmailAddress \"fsrm@congty.vn\"",
      "C": "Set-FsrmQuota -SmtpServer \"mail.congty.vn\"",
      "D": "Send-MailMessage -SmtpServer \"mail.congty.vn\" -To \"admin@congty.vn\""
    },
    "ans": "B",
    "explain": "Set-FsrmSetting tương ứng với hộp thoại Configure Options của FSRM, dùng để thiết lập SMTP server, email quản trị và địa chỉ gửi đi mặc định.",
    "tip": "Cấu hình chung FSRM (SMTP/Email) = Set-FsrmSetting!",
    "isNew": true,
    "batch": "p2",
    "origId": 24,
    "sourceTag": "Mới thêm · Ảnh P2 #024"
  },
  {
    "id": 326,
    "topic": 7,
    "q": "Sau khi cấu hình SMTP, lệnh PowerShell nào tương đương nút “Send Test E-mail”?",
    "hl": "Send Test E-mail",
    "cue": "PowerShell tương đương nút 'Send Test E-mail'",
    "anchor": "Send-FsrmTestEmail -ToEmailAddress ...",
    "opts": {
      "A": "Get-FsrmSetting -Test",
      "B": "Send-FsrmTestEmail -ToEmailAddress \"admin@congty.vn\"",
      "C": "Test-FsrmSmtp -Address \"admin@congty.vn\"",
      "D": "Invoke-FsrmEmail -Test"
    },
    "ans": "B",
    "explain": "Cmdlet Send-FsrmTestEmail gửi ngay một email thử nghiệm qua SMTP đã cấu hình trong FSRM để kiểm tra kết nối mail.",
    "tip": "Send Test E-mail → đọc đúng tiếng Anh: Send-FsrmTestEmail!",
    "isNew": true,
    "batch": "p2",
    "origId": 25,
    "sourceTag": "Mới thêm · Ảnh P2 #025"
  },
  {
    "id": 327,
    "topic": 7,
    "q": "Đoạn lệnh sau tạo đối tượng gì? New-FsrmFileGroup -Name \"Video\" -IncludePattern @(\"*.mp4\",\"*.avi\",\"*.mkv\")",
    "hl": "New-FsrmFileGroup",
    "cue": "New-FsrmFileGroup -Name 'Video' -IncludePattern ... tạo gì?",
    "anchor": "File Group 'Video' gồm các mẫu tên tệp video",
    "opts": {
      "A": "Một File Screen chặn file video",
      "B": "Một báo cáo Large Files cho file video",
      "C": "Một quota template tên “Video”",
      "D": "Một File Group tên “Video” gồm các mẫu tên tệp video"
    },
    "ans": "D",
    "explain": "New-FsrmFileGroup chỉ định nghĩa nhóm mẫu đuôi file (File Group); để thực sự chặn/giám sát ta phải gắn nhóm này vào một File Screen bằng New-FsrmFileScreen.",
    "tip": "New-FsrmFileGroup = tạo Nhóm đuôi file (chưa phải File Screen!).",
    "isNew": true,
    "batch": "p2",
    "origId": 26,
    "sourceTag": "Mới thêm · Ảnh P2 #026"
  },
  {
    "id": 328,
    "topic": 7,
    "q": "Đoạn lệnh sau tạo File Screen ở chế độ nào? New-FsrmFileScreen -Path \"D:\\TaiLieu\" -IncludeGroup \"Video\" -Active",
    "hl": "-Active",
    "cue": "New-FsrmFileScreen ... -IncludeGroup 'Video' -Active",
    "anchor": "Active Screening (chặn không cho lưu file video)",
    "opts": {
      "A": "Passive Screening: cho lưu nhưng thông báo",
      "B": "Hard quota cho file video",
      "C": "File Screen Exception cho file video",
      "D": "Active Screening: không cho lưu file video vào D:\\TaiLieu"
    },
    "ans": "D",
    "explain": "Cờ -Active kích hoạt Active Screening: ngăn chặn trực tiếp không cho người dùng lưu các file thuộc File Group 'Video' vào D:\\TaiLieu.",
    "tip": "Có cờ -Active = Active Screening (chặn thẳng tay!).",
    "isNew": true,
    "batch": "p2",
    "origId": 27,
    "sourceTag": "Mới thêm · Ảnh P2 #027"
  },
  {
    "id": 329,
    "topic": 7,
    "q": "Quản trị viên muốn gửi email cho quản trị viên mặc định khi quota đạt 85%. Đoạn lệnh nào đúng?",
    "hl": "khi quota đạt 85%",
    "cue": "Chuỗi 3 lệnh PowerShell gắn cảnh báo Email ở ngưỡng 85%",
    "anchor": "New-FsrmAction → New-FsrmQuotaThreshold → New-FsrmQuota",
    "opts": {
      "A": "$t = New-FsrmQuotaThreshold -Email \"admin\" -Size 85; New-FsrmQuota -Path \"D:\\Data\" -Threshold $t",
      "B": "Set-FsrmSetting -Threshold 85 -MailTo \"[Admin Email]\"",
      "C": "New-FsrmQuota -Path \"D:\\Data\" -Size 1GB -Email 85%",
      "D": "$a = New-FsrmAction -Type Email -MailTo \"[Admin Email]\" -Subject \"Quota [Quota Path] đạt [Quota Threshold]%\"; $t = New-FsrmQuotaThreshold -Percentage 85 -Action $a; New-FsrmQuota -Path \"D:\\Data\" -Size 1GB -Threshold $t"
    },
    "ans": "D",
    "explain": "Trong PowerShell FSRM, cấu hình ngưỡng cảnh báo đi theo đúng chuỗi 3 bước lồng nhau: tạo Action (New-FsrmAction) → gắn vào Threshold (New-FsrmQuotaThreshold -Percentage 85) → gắn vào Quota (New-FsrmQuota).",
    "tip": "Luồng 3 bước chuẩn: Action ($a) → Threshold ($t) → Quota!",
    "isNew": true,
    "batch": "p2",
    "origId": 28,
    "sourceTag": "Mới thêm · Ảnh P2 #028"
  },
  {
    "id": 330,
    "topic": 7,
    "q": "Hành động FSRM nào cho phép tự động chạy script chặn user khi phát hiện file mã độc (ứng dụng chống ransomware)?",
    "hl": "tự động chạy script chặn user",
    "cue": "Action FSRM chạy script chặn user (chống ransomware)",
    "anchor": "New-FsrmAction -Type Command ... [Source Io Owner] -SecurityLevel LocalSystem",
    "opts": {
      "A": "New-FsrmAction -Type Command -Command \"C:\\Windows\\System32\\cmd.exe\" -CommandParameters \"/c C:\\Scripts\\block.cmd [Source Io Owner]\" -SecurityLevel LocalSystem",
      "B": "New-FsrmAction -Type Report -ReportTypes DuplicateFiles",
      "C": "New-FsrmAction -Type Email -MailTo \"[Admin Email]\"",
      "D": "New-FsrmAction -Type Event -EventType Warning"
    },
    "ans": "A",
    "explain": "Để chạy script chặn user (VD: thu hồi quyền share), ta dùng New-FsrmAction -Type Command truyền biến [Source Io Owner] và chạy dưới mức quyền -SecurityLevel LocalSystem.",
    "tip": "Chạy script tự động = New-FsrmAction -Type Command + [Source Io Owner]!",
    "isNew": true,
    "batch": "p2",
    "origId": 30,
    "sourceTag": "Mới thêm · Ảnh P2 #030"
  },
  {
    "id": 331,
    "topic": 7,
    "q": "Lệnh nào tạo ngay một báo cáo liệt kê file lớn và file trùng lặp trên D:\\Share?",
    "hl": "tạo ngay một báo cáo",
    "cue": "PowerShell tạo ngay báo cáo LargeFiles & DuplicateFiles",
    "anchor": "New-FsrmStorageReport ... -ReportType @('LargeFiles','DuplicateFiles') -Interactive",
    "opts": {
      "A": "New-FsrmStorageReport -Name \"BaoCao\" -Namespace @(\"D:\\Share\") -ReportType @(\"LargeFiles\",\"DuplicateFiles\") -Interactive",
      "B": "Get-FsrmFileScreen -Path \"D:\\Share\" -ReportType DuplicateFiles",
      "C": "New-FsrmFileGroup -Name \"BaoCao\" -IncludePattern \"*.*\"",
      "D": "New-FsrmQuota -Path \"D:\\Share\" -Report LargeFiles"
    },
    "ans": "A",
    "explain": "New-FsrmStorageReport tạo tác vụ báo cáo lưu trữ; cờ -Interactive yêu cầu chạy tạo báo cáo ngay lập tức thay vì đợi lịch định kỳ.",
    "tip": "Báo cáo lưu trữ = New-FsrmStorageReport (có -Interactive để chạy ngay!).",
    "isNew": true,
    "batch": "p2",
    "origId": 31,
    "sourceTag": "Mới thêm · Ảnh P2 #031"
  },
  {
    "id": 332,
    "topic": 7,
    "q": "Đoạn lệnh sau dùng để làm gì? Get-FsrmQuota | Where-Object { $_.Usage -ge 0.9 * $_.Size } | Select-Object Path, Size, Usage",
    "hl": "0.9 * $_.Size",
    "cue": "Get-FsrmQuota | Where { $_.Usage -ge 0.9 * $_.Size }",
    "anchor": "Liệt kê các quota đã dùng ≥ 90% giới hạn",
    "opts": {
      "A": "Tăng giới hạn quota lên 90%",
      "B": "Xóa các quota vượt 90%",
      "C": "Tạo ngưỡng thông báo 90% cho mọi quota",
      "D": "Liệt kê các quota đã dùng từ 90% giới hạn trở lên"
    },
    "ans": "D",
    "explain": "Get-FsrmQuota lấy danh sách quota, Where-Object lọc các mục có Usage lớn hơn hoặc bằng (-ge) 0.9 * Size (tức ≥ 90%), rồi Select-Object chỉ in ra 3 cột Path, Size, Usage.",
    "tip": "Get + Where (-ge 0.9) + Select = Liệt kê quota đã dùng từ 90% trở lên!",
    "isNew": true,
    "batch": "p2",
    "origId": 32,
    "sourceTag": "Mới thêm · Ảnh P2 #032"
  },
  {
    "id": 333,
    "topic": 7,
    "q": "Để thiết lập Disk quota, người thực hiện cần điều kiện gì?",
    "hl": "cần điều kiện gì",
    "cue": "Điều kiện để thiết lập NTFS Disk Quota",
    "anchor": "Quyền Admin + Ổ đĩa NTFS + Cấu hình theo từng ổ đĩa",
    "opts": {
      "A": "Ổ đĩa phải định dạng FAT32",
      "B": "Có quyền admin, trên ổ NTFS và cấu hình theo từng ổ đĩa",
      "C": "Chỉ cần là Domain User",
      "D": "Phải cài vai trò FSRM trước"
    },
    "ans": "B",
    "explain": "NTFS Disk Quota có sẵn trên mọi ổ NTFS (không cần cài FSRM), nhưng bắt buộc có quyền Administrator và phải bật/cấu hình riêng trên từng phân vùng ổ đĩa.",
    "tip": "3 điều kiện Disk Quota: Admin + NTFS + Từng ổ đĩa (Volume).",
    "isNew": true,
    "batch": "p2",
    "origId": 35,
    "sourceTag": "Mới thêm · Ảnh P2 #035"
  },
  {
    "id": 334,
    "topic": 7,
    "q": "Trong NTFS Disk Quota, tùy chọn nào xác định chế độ hard hoặc soft?",
    "hl": "xác định chế độ hard hoặc soft",
    "cue": "Ô tích quyết định Hard vs Soft trong NTFS Disk Quota",
    "anchor": "Deny disk space to users exceeding quota limit",
    "opts": {
      "A": "Deny disk space to users exceeding quota limit",
      "B": "Log event when a user exceeds quota limit",
      "C": "Quota Entries",
      "D": "Enable quota management"
    },
    "ans": "A",
    "explain": "Tích chọn 'Deny disk space to users exceeding quota limit' = Hard quota (chặn không cho ghi thêm); bỏ tích = Soft quota (chỉ theo dõi/ghi log, vẫn cho ghi vượt).",
    "tip": "Tích 'Deny disk space...' = Hard (chặn); bỏ tích = Soft (cho vượt)!",
    "isNew": true,
    "batch": "p2",
    "origId": 37,
    "sourceTag": "Mới thêm · Ảnh P2 #037"
  },
  {
    "id": 335,
    "topic": 7,
    "q": "User A di chuyển (move) file 100 MB của mình sang thư mục khác trong CÙNG ổ đĩa đã bật quota. Dung lượng quota của A thay đổi thế nào?",
    "hl": "di chuyển (move) file 100 MB",
    "cue": "Move file 100 MB trong CÙNG ổ có Disk Quota → quota đổi sao?",
    "anchor": "Không đổi",
    "opts": {
      "A": "Tăng thêm 100 MB",
      "B": "Tăng gấp ba",
      "C": "Giảm 100 MB",
      "D": "Không đổi"
    },
    "ans": "D",
    "explain": "NTFS Disk Quota tính trên toàn bộ ổ đĩa theo quyền sở hữu. Di chuyển file trong cùng ổ đĩa không tạo thêm bản sao và không đổi Owner nên dung lượng quota giữ nguyên.",
    "tip": "Move cùng ổ = Vẫn 1 file đó, vẫn chủ đó → Quota KHÔNG đổi!",
    "isNew": true,
    "batch": "p2",
    "origId": 39,
    "sourceTag": "Mới thêm · Ảnh P2 #039"
  },
  {
    "id": 336,
    "topic": 7,
    "q": "User A copy file 100 MB của mình sang thư mục khác trong CÙNG ổ đĩa đã bật quota. Dung lượng A sử dụng cho file này là bao nhiêu?",
    "hl": "copy file 100 MB",
    "cue": "Copy file 100 MB trong CÙNG ổ có Disk Quota → dung lượng dùng?",
    "anchor": "200 MB (tăng gấp đôi)",
    "opts": {
      "A": "0 MB vì copy không tính quota",
      "B": "100 MB (không đổi)",
      "C": "50 MB do NTFS nén",
      "D": "200 MB (tăng gấp đôi)"
    },
    "ans": "D",
    "explain": "Copy tạo ra thêm 1 bản sao 100 MB nữa và A cũng là Owner của bản copy mới → tổng cộng A đang sở hữu 2 file × 100 MB = 200 MB trên ổ đĩa đó.",
    "tip": "Copy cùng ổ = Thành 2 file giống nhau của cùng chủ → Gấp đôi (200 MB)!",
    "isNew": true,
    "batch": "p2",
    "origId": 40,
    "sourceTag": "Mới thêm · Ảnh P2 #040"
  },
  {
    "id": 337,
    "topic": 7,
    "q": "Quản trị viên thực hiện Take ownership một file 1 GB của user B trên ổ có Disk quota. Kết quả nào đúng?",
    "hl": "Take ownership một file 1 GB",
    "cue": "Admin Take ownership file 1 GB của user B → quota ra sao?",
    "anchor": "Tính sang quota Admin · Quota của B giảm 1 GB",
    "opts": {
      "A": "Dung lượng file được tính sang quota của quản trị viên, quota của B giảm 1 GB",
      "B": "Quota của cả hai cùng tăng 1 GB",
      "C": "Quota của B không đổi vì file vẫn nằm trong thư mục của B",
      "D": "File bị xóa khỏi quota của mọi user"
    },
    "ans": "A",
    "explain": "Vì NTFS Disk Quota tính chặt theo Owner (chủ sở hữu) chứ không theo vị trí thư mục, khi Admin chiếm quyền sở hữu (Take ownership), 1 GB đó lập tức chuyển từ quota của B sang Admin.",
    "tip": "Đổi chủ (Take ownership) = Chuyển hóa đơn quota sang chủ mới!",
    "isNew": true,
    "batch": "p2",
    "origId": 41,
    "sourceTag": "Mới thêm · Ảnh P2 #041"
  },
  {
    "id": 338,
    "topic": 7,
    "q": "Yêu cầu: giới hạn mỗi thư mục phòng ban 5 GB, không phân biệt user, có gửi email khi đạt 90%. Giải pháp phù hợp nhất?",
    "hl": "mỗi thư mục phòng ban 5 GB",
    "cue": "Giới hạn theo THƯ MỤC + gửi Email 90% → chọn gì?",
    "anchor": "FSRM Quota",
    "opts": {
      "A": "File Screening Passive",
      "B": "Quota Entries",
      "C": "FSRM Quota",
      "D": "NTFS Disk Quota"
    },
    "ans": "C",
    "explain": "NTFS Disk Quota chỉ áp theo toàn volume + theo user và không gửi được email. Yêu cầu giới hạn theo từng thư mục + gửi email cảnh báo chính là thế mạnh độc quyền của FSRM Quota.",
    "tip": "Theo Thư mục + Gửi Email = Chốt ngay FSRM Quota!",
    "isNew": true,
    "batch": "p2",
    "origId": 43,
    "sourceTag": "Mới thêm · Ảnh P2 #043"
  },
  {
    "id": 339,
    "topic": 7,
    "q": "Nhận định nào ĐÚNG khi so sánh NTFS Disk Quota và FSRM Quota?",
    "hl": "so sánh NTFS Disk Quota và FSRM Quota",
    "cue": "Điểm đúng khi so sánh NTFS Disk Quota vs FSRM Quota",
    "anchor": "Cả 2 đều có Soft & Hard · Chỉ FSRM có Template / Auto apply",
    "opts": {
      "A": "FSRM quota tính theo ownership của user",
      "B": "NTFS Disk Quota có template nhưng không có soft quota",
      "C": "Cả hai đều hỗ trợ soft và hard; chỉ FSRM có template/auto apply",
      "D": "Chỉ FSRM hỗ trợ hard quota"
    },
    "ans": "C",
    "explain": "Cả NTFS Disk Quota lẫn FSRM đều hỗ trợ Soft và Hard limit, nhưng chỉ FSRM mới quản lý ở mức thư mục, có Quota Template, Auto apply quota và gửi email/chạy script.",
    "tip": "Cả 2 đều có Soft/Hard — chỉ FSRM có Template & Auto apply!",
    "isNew": true,
    "batch": "p2",
    "origId": 44,
    "sourceTag": "Mới thêm · Ảnh P2 #044"
  },
  {
    "id": 340,
    "topic": 7,
    "q": "Lệnh nào bật VÀ thực thi (enforce) Disk quota trên ổ D: bằng dòng lệnh?",
    "hl": "bật VÀ thực thi (enforce)",
    "cue": "Lệnh CMD bật VÀ thực thi (Hard) Disk Quota ổ D:",
    "anchor": "fsutil quota enforce D:",
    "opts": {
      "A": "fsutil quota disable D:",
      "B": "fsutil quota track D:",
      "C": "fsutil quota query D:",
      "D": "fsutil quota enforce D:"
    },
    "ans": "D",
    "explain": "fsutil quota track D: chỉ bật theo dõi (Soft), còn fsutil quota enforce D: bật và cưỡng chế chặn ghi vượt hạn mức (Hard).",
    "tip": "track = chỉ theo dõi (Soft) · enforce = bật + chặn cứng (Hard)!",
    "isNew": true,
    "batch": "p2",
    "origId": 45,
    "sourceTag": "Mới thêm · Ảnh P2 #045"
  },
  {
    "id": 341,
    "topic": 7,
    "q": "Lệnh dưới đây đặt mức cảnh báo và giới hạn cho user CONGTY\\an. Giá trị nào là giới hạn (limit)? fsutil quota modify D: 900000000 1000000000 CONGTY\\an",
    "hl": "Giá trị nào là giới hạn (limit)",
    "cue": "fsutil quota modify D: <threshold> <limit> <user>",
    "anchor": "Số đứng SAU (1000000000 byte ≈ 1 GB) là Limit",
    "opts": {
      "A": "Không có giới hạn, chỉ ghi log",
      "B": "Cả hai đều là mức cảnh báo",
      "C": "900000000 byte (khoảng 900 MB)",
      "D": "1000000000 byte (khoảng 1 GB)"
    },
    "ans": "D",
    "explain": "Cú pháp chuẩn là: fsutil quota modify <ổ> <mức_cảnh_báo> <giới_hạn_limit> <user>. Số nhỏ đứng trước (900 MB) là ngưỡng cảnh báo, số lớn đứng sau (1 GB) là giới hạn tối đa.",
    "tip": "Cảnh báo trước (nhỏ), Giới hạn sau (lớn): 900M cảnh báo → 1G giới hạn!",
    "isNew": true,
    "batch": "p2",
    "origId": 46,
    "sourceTag": "Mới thêm · Ảnh P2 #046"
  },
  {
    "id": 342,
    "topic": 7,
    "q": "Để quota của user B được giải phóng khi chuyển file cho quản trị viên, lệnh nào thực hiện Take ownership file D:\\Data\\baocao.docx?",
    "hl": "Take ownership file",
    "cue": "Lệnh CMD chiếm quyền sở hữu (Take ownership) file",
    "anchor": "takeown /f D:\\Data\\baocao.docx",
    "opts": {
      "A": "icacls D:\\Data\\baocao.docx /grant B:F",
      "B": "takeown /f D:\\Data\\baocao.docx",
      "C": "cacls D:\\Data\\baocao.docx /e /r B",
      "D": "attrib +r D:\\Data\\baocao.docx"
    },
    "ans": "B",
    "explain": "Lệnh takeown /f <đường_dẫn_file> cho phép quản trị viên chiếm quyền sở hữu tập tin (có thể thêm /a để gán chủ sở hữu cho nhóm Administrators).",
    "tip": "Take ownership = takeown /f <file>!",
    "isNew": true,
    "batch": "p2",
    "origId": 47,
    "sourceTag": "Mới thêm · Ảnh P2 #047"
  },
  {
    "id": 343,
    "topic": 8,
    "q": "Account, OU, Site trong domain được gọi chung là gì?",
    "hl": "Account, OU, Site",
    "cue": "Account, OU, Site trong Domain gọi chung là gì?",
    "anchor": "Đối tượng (Object)",
    "opts": {
      "A": "Đối tượng (Object)",
      "B": "Phân vùng (Partition)",
      "C": "Thuộc tính (Attribute)",
      "D": "Vai trò (Role)"
    },
    "ans": "A",
    "explain": "Trong Active Directory, mọi thực thể được lưu trữ và quản lý (User, Group, Computer, Printer, OU, Site...) đều được gọi chung là Đối tượng (Object).",
    "tip": "Mọi thứ trong AD (User, OU, Site...) đều gọi là Đối tượng (Object).",
    "isNew": true,
    "batch": "p2",
    "origId": 50,
    "sourceTag": "Mới thêm · Ảnh P2 #050"
  },
  {
    "id": 344,
    "topic": 8,
    "q": "Trong mô hình Workgroup, tài khoản người dùng được lưu ở đâu?",
    "hl": "mô hình Workgroup",
    "cue": "Trong Workgroup, tài khoản người dùng lưu ở đâu?",
    "anchor": "Trong file SAM trên từng máy riêng lẻ",
    "opts": {
      "A": "Tập trung trên Domain Controller",
      "B": "Trong Global Catalog",
      "C": "Trong SAM trên từng máy",
      "D": "Trên DNS server"
    },
    "ans": "C",
    "explain": "Workgroup không có máy chủ quản lý tập trung; mỗi máy tự lưu danh sách user cục bộ trong cơ sở dữ liệu SAM của riêng mình.",
    "tip": "Workgroup = Mạnh máy nào máy nấy tự giữ SAM!",
    "isNew": true,
    "batch": "p2",
    "origId": 53,
    "sourceTag": "Mới thêm · Ảnh P2 #053"
  },
  {
    "id": 345,
    "topic": 8,
    "q": "Workgroup phù hợp với quy mô khoảng bao nhiêu máy theo tài liệu?",
    "hl": "quy mô khoảng bao nhiêu máy",
    "cue": "Workgroup phù hợp quy mô bao nhiêu máy?",
    "anchor": "Dưới 10–20 máy",
    "opts": {
      "A": "Không giới hạn",
      "B": "Dưới 100–200 máy",
      "C": "Dưới 10–20 máy",
      "D": "Dưới 1.000 máy"
    },
    "ans": "C",
    "explain": "Vì phải tạo tài khoản và phân quyền thủ công trên từng máy, mô hình Workgroup chỉ phù hợp mạng nhỏ khoảng dưới 10–20 máy tính.",
    "tip": "Workgroup chỉ hợp quy mô nhỏ: dưới 10–20 máy!",
    "isNew": true,
    "batch": "p2",
    "origId": 54,
    "sourceTag": "Mới thêm · Ảnh P2 #054"
  },
  {
    "id": 346,
    "topic": 8,
    "q": "Tính năng nào chỉ có trong môi trường Domain mà Workgroup không có?",
    "hl": "chỉ có trong môi trường Domain",
    "cue": "Tính năng chỉ Domain mới có (Workgroup không có)",
    "anchor": "Group Policy (Domain), Single Sign-On & Kerberos",
    "opts": {
      "A": "Kết nối peer-to-peer",
      "B": "Tài khoản local",
      "C": "Group Policy, Single Sign-On, Kerberos",
      "D": "Chia sẻ thư mục qua mạng"
    },
    "ans": "C",
    "explain": "Workgroup vẫn có tài khoản local và chia sẻ file, nhưng chỉ môi trường Domain mới cung cấp xác thực tập trung Kerberos, đăng nhập 1 lần (SSO) và triển khai Domain Group Policy tập trung.",
    "tip": "Đặc sản riêng của Domain: Group Policy tập trung + SSO + Kerberos!",
    "isNew": true,
    "batch": "p2",
    "origId": 55,
    "sourceTag": "Mới thêm · Ảnh P2 #055"
  },
  {
    "id": 347,
    "topic": 8,
    "q": "Mô hình mạng của Workgroup và Domain lần lượt là gì?",
    "hl": "Mô hình mạng của Workgroup và Domain",
    "cue": "Mô hình mạng của Workgroup vs Domain lần lượt",
    "anchor": "Workgroup = Peer-to-peer · Domain = Client/server tập trung",
    "opts": {
      "A": "Client/server; Peer-to-peer",
      "B": "Peer-to-peer cho cả hai",
      "C": "Peer-to-peer; Client/server quản lý tập trung",
      "D": "Client/server cho cả hai"
    },
    "ans": "C",
    "explain": "Workgroup là mạng ngang hàng (Peer-to-peer) mọi máy bình đẳng tự quản; Domain là mô hình Client/server quản lý tập trung qua Domain Controller.",
    "tip": "Workgroup = Ngang hàng (Peer-to-peer) · Domain = Client/server tập trung.",
    "isNew": true,
    "batch": "p2",
    "origId": 56,
    "sourceTag": "Mới thêm · Ảnh P2 #056"
  },
  {
    "id": 348,
    "topic": 8,
    "q": "Trong sơ đồ, congty.vn và sanpham.vn cùng một forest. Nhận định nào đúng?",
    "hl": "congty.vn và sanpham.vn cùng một forest",
    "cue": "2 domain khác họ (congty.vn & sanpham.vn) cùng 1 Forest",
    "anchor": "Thuộc 2 Tree khác nhau · Có Trust 2 chiều bắc cầu tự động",
    "opts": {
      "A": "Chúng thuộc hai tree khác nhau, có trust hai chiều bắc cầu trong forest",
      "B": "Chúng không thể truy cập nhau vì khác tên miền",
      "C": "Chúng thuộc cùng một tree",
      "D": "Cần tạo Forest Trust giữa hai domain này"
    },
    "ans": "A",
    "explain": "Hai tên miền không kế thừa nhau → nằm ở 2 Tree khác nhau. Nhưng vì ở chung 1 Forest nên Active Directory tự động thiết lập quan hệ tin cậy (trust) 2 chiều bắc cầu giữa tất cả các domain trong forest.",
    "tip": "Khác họ tên miền = Khác Tree · Cùng Forest = Tự có Trust 2 chiều bắc cầu!",
    "isNew": true,
    "batch": "p2",
    "origId": 59,
    "sourceTag": "Mới thêm · Ảnh P2 #059"
  },
  {
    "id": 349,
    "topic": 8,
    "q": "Theo sơ đồ quan hệ AD, các domain trong cùng forest dùng chung thành phần nào?",
    "hl": "dùng chung thành phần nào",
    "cue": "Các domain cùng 1 Forest dùng chung thành phần nào?",
    "anchor": "Schema & Configuration (+ Global Catalog tra cứu toàn forest)",
    "opts": {
      "A": "Cùng một cơ sở dữ liệu SAM",
      "B": "Cùng một OU gốc",
      "C": "Schema và Configuration; GC tra cứu toàn forest",
      "D": "Cùng một mật khẩu Administrator"
    },
    "ans": "C",
    "explain": "Mọi domain trong cùng 1 Forest đều chia sẻ chung phân vùng Schema (định nghĩa đối tượng/thuộc tính), Configuration (cấu trúc site/dịch vụ) và dùng Global Catalog (GC) để tìm kiếm toàn forest.",
    "tip": "Cùng Forest = Chung Schema + Configuration + tra cứu bằng Global Catalog (GC)!",
    "isNew": true,
    "batch": "p2",
    "origId": 60,
    "sourceTag": "Mới thêm · Ảnh P2 #060"
  },
  {
    "id": 350,
    "topic": 8,
    "q": "Để congty.vn và doitac.vn (forest khác) truy cập tài nguyên của nhau, cần thiết lập gì?",
    "hl": "forest khác",
    "cue": "2 domain ở 2 Forest KHÁC nhau muốn truy cập tài nguyên nhau",
    "anchor": "Thiết lập Forest Trust",
    "opts": {
      "A": "Không cần gì, trust tự động bắc cầu",
      "B": "Đổi tên doitac.vn thành doitac.congty.vn",
      "C": "Gộp hai domain vào cùng OU",
      "D": "Forest Trust (tùy cấu hình)"
    },
    "ans": "D",
    "explain": "Forest là ranh giới bảo mật mặc định — không tự có trust giữa 2 forest khác nhau. Muốn xác thực chéo giữa 2 forest phải tạo Forest Trust (1 chiều hoặc 2 chiều).",
    "tip": "Khác Forest = Không tự tin nhau → phải tạo Forest Trust!",
    "isNew": true,
    "batch": "p2",
    "origId": 61,
    "sourceTag": "Mới thêm · Ảnh P2 #061"
  },
  {
    "id": 351,
    "topic": 9,
    "q": "Theo sơ đồ, OU (Organizational Unit) được dùng để làm gì?",
    "hl": "OU (Organizational Unit) được dùng",
    "cue": "3 công dụng chính của OU (Organizational Unit)",
    "anchor": "Tổ chức đối tượng · Link GPO · Ủy quyền quản trị",
    "opts": {
      "A": "Tổ chức đối tượng, liên kết GPO, ủy quyền quản trị",
      "B": "Nhân bản dữ liệu giữa các forest",
      "C": "Cấp RID cho Domain Controller",
      "D": "Làm ranh giới bảo mật của forest"
    },
    "ans": "A",
    "explain": "OU là thùng chứa nhỏ nhất có thể gắn GPO và ủy quyền quản trị (Delegate Control), đồng thời giúp phân loại User/Computer/Group ngăn nắp theo phòng ban hoặc chi nhánh.",
    "tip": "3 việc vàng của OU: Gom đối tượng + Gắn GPO + Ủy quyền (Delegate)!",
    "isNew": true,
    "batch": "p2",
    "origId": 62,
    "sourceTag": "Mới thêm · Ảnh P2 #062"
  },
  {
    "id": 352,
    "topic": 8,
    "q": "Nhận định nào ĐÚNG về trust trong cùng forest?",
    "hl": "trust trong cùng forest",
    "cue": "Bản chất đúng về Trust trong Active Directory",
    "anchor": "Trust chỉ phục vụ XÁC THỰC · Quyền truy cập phải cấp riêng",
    "opts": {
      "A": "Trust thay thế cho quyền NTFS",
      "B": "Trust phục vụ xác thực; quyền truy cập tài nguyên vẫn phải được cấp riêng",
      "C": "Có trust là user tự động có toàn quyền trên domain kia",
      "D": "Trust chỉ là một chiều và không bắc cầu"
    },
    "ans": "B",
    "explain": "Trust giống như 'hộ chiếu được công nhận' giúp domain B tin danh tính của user từ domain A (xác thực), nhưng user A muốn đọc file ở domain B thì vẫn phải được phân quyền NTFS/Share cụ thể!",
    "tip": "Trust = Chỉ XÁC THỰC danh tính, KHÔNG tự tặng quyền truy cập tài nguyên!",
    "isNew": true,
    "batch": "p2",
    "origId": 63,
    "sourceTag": "Mới thêm · Ảnh P2 #063"
  },
  {
    "id": 353,
    "topic": 9,
    "q": "Distinguished Name (DN) nào đúng cho user An nằm trong OU KeToan của domain hcm.congty.vn?",
    "hl": "Distinguished Name (DN)",
    "cue": "Cú pháp Distinguished Name (DN) cho An / KeToan / hcm.congty.vn",
    "anchor": "CN=An,OU=KeToan,DC=hcm,DC=congty,DC=vn",
    "opts": {
      "A": "DC=vn,DC=congty,DC=hcm,OU=KeToan,CN=An",
      "B": "CN=An,OU=KeToan,DC=hcm,DC=congty,DC=vn",
      "C": "OU=An,CN=KeToan,DC=hcm,DC=congty,DC=vn",
      "D": "CN=An,OU=KeToan,DC=hcm.congty.vn"
    },
    "ans": "B",
    "explain": "DN luôn viết từ NHỎ nhất (tên đối tượng CN) ra LỚN nhất (OU rồi tách từng nhãn tên miền thành DC=): CN=An,OU=KeToan,DC=hcm,DC=congty,DC=vn.",
    "tip": "DN đi từ trong ra ngoài: CN (tên) → OU (phòng) → từng DC tách dấu chấm!",
    "isNew": true,
    "batch": "p2",
    "origId": 64,
    "sourceTag": "Mới thêm · Ảnh P2 #064"
  },
  {
    "id": 354,
    "topic": 9,
    "q": "Đoạn PowerShell sau thực hiện công việc gì? New-ADOrganizationalUnit -Name \"NhanSu\" -Path \"DC=hcm,DC=congty,DC=vn\" ; New-ADUser -Name \"Binh\" -SamAccountName \"binh\" -Path \"OU=NhanSu,DC=hcm,DC=congty,DC=vn\" -AccountPassword (Read-Host -AsSecureString \"Mat khau\") -Enabled $true",
    "hl": "New-ADOrganizationalUnit",
    "cue": "New-ADOrganizationalUnit + New-ADUser làm gì?",
    "anchor": "Tạo OU NhanSu trong hcm.congty.vn và tạo user binh trong OU đó",
    "opts": {
      "A": "Tạo local user binh trên máy hcm",
      "B": "Tạo group NhanSu và thêm binh vào group",
      "C": "Tạo OU NhanSu trong hcm.congty.vn và tạo domain user binh trong OU đó",
      "D": "Tạo domain con nhansu.hcm.congty.vn"
    },
    "ans": "C",
    "explain": "Lệnh 1 (New-ADOrganizationalUnit) tạo OU NhanSu trong domain hcm.congty.vn; lệnh 2 (New-ADUser) tạo domain user binh, đặt mật khẩu, bật trạng thái Enabled và đặt ngay bên trong OU NhanSu.",
    "tip": "New-ADOrganizationalUnit = Tạo OU · New-ADUser = Tạo Domain User bên trong!",
    "isNew": true,
    "batch": "p2",
    "origId": 65,
    "sourceTag": "Mới thêm · Ảnh P2 #065"
  },
  {
    "id": 355,
    "topic": 8,
    "q": "Lệnh nào liệt kê toàn bộ domain và các Global Catalog trong forest hiện tại?",
    "hl": "toàn bộ domain và các Global Catalog",
    "cue": "PowerShell liệt kê tất cả Domain & Global Catalog trong Forest",
    "anchor": "Get-ADForest | Select-Object Domains, GlobalCatalogs",
    "opts": {
      "A": "Get-ADDomain | Select-Object Forest",
      "B": "Get-ADForest | Select-Object Domains, GlobalCatalogs",
      "C": "Get-ADUser -Filter * | Select-Object Domain",
      "D": "Get-LocalGroup | Select-Object Domains"
    },
    "ans": "B",
    "explain": "Get-ADForest trả về thông tin cấp Forest gồm thuộc tính Domains (danh sách domain) và GlobalCatalogs (danh sách DC làm Global Catalog).",
    "tip": "Thông tin toàn Forest (Domains, GlobalCatalogs) → Get-ADForest!",
    "isNew": true,
    "batch": "p2",
    "origId": 66,
    "sourceTag": "Mới thêm · Ảnh P2 #066"
  },
  {
    "id": 356,
    "topic": 8,
    "q": "Lệnh nào kiểm tra các quan hệ trust của domain hiện tại?",
    "hl": "quan hệ trust",
    "cue": "PowerShell kiểm tra các quan hệ Trust của domain",
    "anchor": "Get-ADTrust -Filter *",
    "opts": {
      "A": "Test-Connection -Trust",
      "B": "Get-ADTrust -Filter *",
      "C": "Get-ADForest -Trust",
      "D": "Get-ADOrganizationalUnit -Filter *"
    },
    "ans": "B",
    "explain": "Cmdlet Get-ADTrust -Filter * trong module ActiveDirectory liệt kê toàn bộ các quan hệ tin cậy (trust) mà domain hiện tại đang có.",
    "tip": "Xem Trust của AD = Get-ADTrust -Filter *!",
    "isNew": true,
    "batch": "p2",
    "origId": 67,
    "sourceTag": "Mới thêm · Ảnh P2 #067"
  },
  {
    "id": 357,
    "topic": 8,
    "q": "Vì sao Active Directory cần FSMO dù đã dùng cơ chế multi-master?",
    "hl": "cần FSMO dù đã dùng cơ chế multi-master",
    "cue": "Vì sao AD có Multi-master rồi vẫn cần 5 FSMO?",
    "anchor": "Một số thao tác nhạy cảm cần 1 đầu mối duy nhất để tránh xung đột",
    "opts": {
      "A": "Để tăng tốc độ đăng nhập cho user",
      "B": "Một số thao tác cần một đầu mối duy nhất tại một thời điểm để tránh xung đột",
      "C": "FSMO thay thế hoàn toàn multi-master",
      "D": "Multi-master không cho phép nhân bản dữ liệu"
    },
    "ans": "B",
    "explain": "Phần lớn tác vụ AD cho phép sửa ở bất kỳ DC nào (multi-master), nhưng 5 tác vụ nhạy cảm (sửa Schema, thêm Domain, cấp RID...) nếu 2 DC làm cùng lúc sẽ gây xung đột nghiêm trọng nên phải giao độc quyền cho 1 DC chủ (FSMO).",
    "tip": "Multi-master cho phép nhiều DC ghi, nhưng 5 việc nhạy cảm cần 1 'trọng tài' FSMO tránh đụng độ!",
    "isNew": true,
    "batch": "p2",
    "origId": 73,
    "sourceTag": "Mới thêm · Ảnh P2 #073"
  },
  {
    "id": 358,
    "topic": 8,
    "q": "Theo tài liệu, công thức hình thành SID của một đối tượng bảo mật là gì?",
    "hl": "công thức hình thành SID",
    "cue": "Công thức tạo SID của một đối tượng trong Domain",
    "anchor": "SID đối tượng = SID của Domain + RID",
    "opts": {
      "A": "SID của đối tượng = SID của DC + mật khẩu",
      "B": "SID của đối tượng = GUID + tên đăng nhập",
      "C": "SID của đối tượng = DN + RID",
      "D": "SID của đối tượng = SID của domain + RID"
    },
    "ans": "D",
    "explain": "Mỗi đối tượng bảo mật trong domain có SID gồm 2 phần ghép lại: phần đầu là SID duy nhất của Domain (S-1-5-21-...), phần đuôi là số RID do DC lấy từ khối RID của RID Master.",
    "tip": "Công thức vàng: SID đối tượng = SID Domain + RID!",
    "isNew": true,
    "batch": "p2",
    "origId": 74,
    "sourceTag": "Mới thêm · Ảnh P2 #074"
  },
  {
    "id": 359,
    "topic": 8,
    "q": "RID Master đang offline. Một DC vẫn còn RID trong khối đã được cấp. Điều gì xảy ra khi tạo user mới trên DC đó?",
    "hl": "vẫn còn RID trong khối đã được cấp",
    "cue": "RID Master offline nhưng DC vẫn còn RID pool → tạo user được?",
    "anchor": "Vẫn tạo được user bình thường!",
    "opts": {
      "A": "DC tự động trở thành RID Master",
      "B": "Không tạo được user nào",
      "C": "User được tạo nhưng không có SID",
      "D": "Vẫn tạo được user bình thường"
    },
    "ans": "D",
    "explain": "Mỗi DC được RID Master cấp sẵn một khối dự trữ (mặc định 500 RID). Miễn là DC chưa dùng cạn khối RID dự trữ đó thì vẫn tạo user/group mới bình thường dù RID Master đang tắt!",
    "tip": "Còn 'đạn' (RID pool) trong kho thì DC vẫn tạo user bình thường dù RID Master offline!",
    "isNew": true,
    "batch": "p2",
    "origId": 75,
    "sourceTag": "Mới thêm · Ảnh P2 #075"
  },
  {
    "id": 360,
    "topic": 8,
    "q": "Khi nào việc RID Master không liên lạc được gây ảnh hưởng thực sự?",
    "hl": "RID Master không liên lạc được",
    "cue": "RID Master offline gây sự cố thực sự khi nào?",
    "anchor": "Khi DC dùng hết pool và cần xin khối RID mới",
    "opts": {
      "A": "Khi DC cần khối RID mới để tạo thêm đối tượng bảo mật",
      "B": "Khi sửa Schema",
      "C": "Khi user đổi mật khẩu",
      "D": "Khi máy trạm đồng bộ thời gian"
    },
    "ans": "A",
    "explain": "Chỉ khi DC tiêu hết số RID dự trữ đã được cấp trước đó và cần xin thêm khối RID mới để tạo user/group/computer mới thì việc mất RID Master mới gây lỗi không tạo được đối tượng.",
    "tip": "Hết RID pool cần xin thêm → lúc đó mất RID Master mới 'tắc'!",
    "isNew": true,
    "batch": "p2",
    "origId": 76,
    "sourceTag": "Mới thêm · Ảnh P2 #076"
  },
  {
    "id": 361,
    "topic": 8,
    "q": "User vừa đổi mật khẩu trên DC1, sau đó đăng nhập qua DC2 chưa kịp nhân bản. DC2 xử lý thế nào trước khi kết luận mật khẩu sai?",
    "hl": "chưa kịp nhân bản",
    "cue": "Vừa đổi pass trên DC1, đăng nhập DC2 chưa kịp đồng bộ → DC2 làm gì?",
    "anchor": "Kiểm tra lại với PDC Emulator",
    "opts": {
      "A": "Hỏi RID Master",
      "B": "Hỏi Schema Master",
      "C": "Hỏi Infrastructure Master",
      "D": "Kiểm tra với PDC Emulator"
    },
    "ans": "D",
    "explain": "Khi đổi mật khẩu, DC1 lập tức đẩy gấp mật khẩu mới lên PDC Emulator. Nếu DC2 thấy sai mật khẩu, DC2 sẽ hỏi xác nhận lại với PDC Emulator trước khi từ chối đăng nhập!",
    "tip": "Đổi mật khẩu khẩn cấp & xác nhận lại khi sai pass → luôn hỏi PDC Emulator!",
    "isNew": true,
    "batch": "p2",
    "origId": 77,
    "sourceTag": "Mới thêm · Ảnh P2 #077"
  },
  {
    "id": 362,
    "topic": 8,
    "q": "Nhận định nào về Domain Naming Master là ĐÚNG?",
    "hl": "Domain Naming Master",
    "cue": "Bản chất đúng của Domain Naming Master",
    "anchor": "Bảo đảm duy nhất tên Domain trong Forest (KHÔNG phải DNS server)",
    "opts": {
      "A": "Có một bản trong mỗi domain",
      "B": "Cấp SID cho các domain mới",
      "C": "Bảo đảm tính duy nhất của tên domain trong forest, không phải máy quản lý mọi bản ghi DNS",
      "D": "Là máy chủ quản lý toàn bộ bản ghi DNS"
    },
    "ans": "C",
    "explain": "Domain Naming Master (phạm vi toàn Forest) chỉ kiểm soát việc thêm/xóa domain và phân vùng ứng dụng để tránh trùng tên trong Forest — đừng nhầm với máy chủ DNS quản lý bản ghi!",
    "tip": "Domain Naming Master ≠ DNS Server! Nó chỉ kiểm soát thêm/xóa domain duy nhất trong Forest.",
    "isNew": true,
    "batch": "p2",
    "origId": 79,
    "sourceTag": "Mới thêm · Ảnh P2 #079"
  },
  {
    "id": 363,
    "topic": 8,
    "q": "Forest congty.vn có 3 domain: congty.vn, hcm.congty.vn, sanpham.vn. Tổng số vai trò FSMO trong forest là bao nhiêu?",
    "hl": "3 domain",
    "cue": "Forest có 3 Domain → tổng cộng bao nhiêu vai trò FSMO?",
    "anchor": "11 vai trò (2 Forest + 3 × 3 Domain = 11)",
    "opts": {
      "A": "9",
      "B": "15",
      "C": "11",
      "D": "5"
    },
    "ans": "C",
    "explain": "Công thức tính tổng FSMO cho Forest có N domain: 2 vai trò cấp Forest (Schema + Domain Naming) + 3 × N vai trò cấp Domain (RID + PDC + Infrastructure). Với N = 3 → 2 + 3×3 = 11!",
    "tip": "Công thức siêu hay thi: Tổng FSMO = 2 + (3 × số domain) → 3 domain = 2 + 9 = 11!",
    "isNew": true,
    "batch": "p2",
    "origId": 80,
    "sourceTag": "Mới thêm · Ảnh P2 #080"
  },
  {
    "id": 364,
    "topic": 8,
    "q": "Domain có nhiều DC nhưng không phải DC nào cũng là Global Catalog. Khuyến nghị đặt Infrastructure Master thế nào?",
    "hl": "đặt Infrastructure Master",
    "cue": "Quy tắc đặt Infrastructure Master khi có nhiều DC (chỉ 1 số là GC)",
    "anchor": "KHÔNG đặt chung trên DC là Global Catalog (trừ khi MỌI DC đều là GC)",
    "opts": {
      "A": "Không đặt trên DC là Global Catalog (trừ khi mọi DC đều là GC)",
      "B": "Bắt buộc đặt trên DC là Global Catalog",
      "C": "Đặt trên DC ở forest khác",
      "D": "Đặt trên máy Member Server"
    },
    "ans": "A",
    "explain": "Vì Global Catalog đã giữ sẵn bản sao đối tượng toàn forest nên nếu Infrastructure Master nằm chung trên GC, nó sẽ nghĩ mọi thứ đều đầy đủ và KHÔNG đi cập nhật tham chiếu sang các DC thường khác (chỉ đặt chung được nếu MỌI DC đều là GC).",
    "tip": "Infrastructure Master 'kỵ' ở chung với Global Catalog (trừ khi tất cả DC đều là GC)!",
    "isNew": true,
    "batch": "p2",
    "origId": 81,
    "sourceTag": "Mới thêm · Ảnh P2 #081"
  },
  {
    "id": 365,
    "topic": 8,
    "q": "Lệnh nào hiển thị nhanh DC đang giữ cả 5 vai trò FSMO?",
    "hl": "giữ cả 5 vai trò FSMO",
    "cue": "Lệnh CMD xem nhanh DC nào đang giữ 5 vai trò FSMO",
    "anchor": "netdom query fsmo",
    "opts": {
      "A": "dcdiag /test:dns",
      "B": "nltest /dclist",
      "C": "repadmin /showrepl",
      "D": "netdom query fsmo"
    },
    "ans": "D",
    "explain": "Chạy lệnh netdom query fsmo trong CMD sẽ in gọn cả 5 dòng: Schema master, Domain naming master, PDC, RID pool manager và Infrastructure master.",
    "tip": "Hỏi nhanh 5 vai trò FSMO → netdom query fsmo!",
    "isNew": true,
    "batch": "p2",
    "origId": 82,
    "sourceTag": "Mới thêm · Ảnh P2 #082"
  },
  {
    "id": 366,
    "topic": 8,
    "q": "Đoạn lệnh nào trả về đúng ba vai trò FSMO phạm vi domain?",
    "hl": "ba vai trò FSMO phạm vi domain",
    "cue": "PowerShell lấy 3 vai trò FSMO cấp Domain",
    "anchor": "Get-ADDomain | Select-Object RIDMaster, PDCEmulator, InfrastructureMaster",
    "opts": {
      "A": "Get-ADForest | Select-Object SchemaMaster, DomainNamingMaster",
      "B": "Get-ADForest | Select-Object RIDMaster, PDCEmulator, InfrastructureMaster",
      "C": "Get-ADDomainController | Select-Object SchemaMaster",
      "D": "Get-ADDomain | Select-Object RIDMaster, PDCEmulator, InfrastructureMaster"
    },
    "ans": "D",
    "explain": "2 vai trò cấp Forest lấy từ Get-ADForest; còn 3 vai trò cấp Domain (RIDMaster, PDCEmulator, InfrastructureMaster) phải lấy từ cmdlet Get-ADDomain.",
    "tip": "Forest FSMO → Get-ADForest · Domain FSMO → Get-ADDomain!",
    "isNew": true,
    "batch": "p2",
    "origId": 83,
    "sourceTag": "Mới thêm · Ảnh P2 #083"
  },
  {
    "id": 367,
    "topic": 8,
    "q": "Lệnh sau thực hiện gì? Move-ADDirectoryServerOperationMasterRole -Identity \"DC02\" -OperationMasterRole PDCEmulator, RIDMaster",
    "hl": "Move-ADDirectoryServerOperationMasterRole",
    "cue": "Move-ADDirectoryServerOperationMasterRole (không có -Force)",
    "anchor": "Chuyển (Transfer) vai trò FSMO sang DC02",
    "opts": {
      "A": "Nâng cấp DC02 thành Global Catalog",
      "B": "Chuyển vai trò PDC Emulator và RID Master sang DC02",
      "C": "Tạo DC02 mới với vai trò PDC",
      "D": "Xóa vai trò PDC Emulator khỏi DC02"
    },
    "ans": "B",
    "explain": "Move-ADDirectoryServerOperationMasterRole (không kèm -Force) thực hiện chuyển giao êm đẹp (Transfer) các vai trò FSMO được liệt kê sang DC02 khi DC cũ vẫn đang hoạt động.",
    "tip": "Không có -Force = Transfer (chuyển êm) · Có -Force = Seize (cưỡng đoạt khi DC cũ chết)!",
    "isNew": true,
    "batch": "p2",
    "origId": 84,
    "sourceTag": "Mới thêm · Ảnh P2 #084"
  },
  {
    "id": 368,
    "topic": 8,
    "q": "DC giữ Schema Master hỏng vĩnh viễn, không thể khởi động lại. Thao tác đúng là gì?",
    "hl": "hỏng vĩnh viễn",
    "cue": "DC giữ FSMO chết hẳn vĩnh viễn → thao tác gì?",
    "anchor": "Seize vai trò bằng thêm cờ -Force",
    "opts": {
      "A": "Chạy gpupdate /force trên mọi DC",
      "B": "Seize vai trò sang DC khác: Move-ADDirectoryServerOperationMasterRole -Identity DC02 -OperationMasterRole SchemaMaster -Force",
      "C": "Chờ DC cũ online để transfer bình thường",
      "D": "Tạo forest mới vì mất Schema"
    },
    "ans": "B",
    "explain": "Khi DC giữ FSMO hỏng vĩnh viễn không thể bật lại để Transfer, ta bắt buộc phải cưỡng đoạt (Seize) vai trò sang DC sống bằng cách thêm tham số -Force (và không bao giờ được cắm DC cũ quay lại mạng!).",
    "tip": "DC cũ chết hẳn = Seize (thêm -Force vào lệnh Move-ADDirectoryServerOperationMasterRole)!",
    "isNew": true,
    "batch": "p2",
    "origId": 85,
    "sourceTag": "Mới thêm · Ảnh P2 #085"
  },
  {
    "id": 369,
    "topic": 8,
    "q": "Lệnh sau chạy trên PDC Emulator của domain gốc forest có mục đích gì? w32tm /config /manualpeerlist:\"pool.ntp.org\" /syncfromflags:manual /reliable:yes /update",
    "hl": "w32tm /config",
    "cue": "w32tm /config ... /manualpeerlist:'pool.ntp.org' /reliable:yes",
    "anchor": "Cấu hình PDC Emulator lấy giờ NTP ngoài làm chuẩn cho domain",
    "opts": {
      "A": "Đồng bộ mật khẩu với nguồn ngoài",
      "B": "Cấu hình PDC Emulator lấy giờ từ nguồn NTP bên ngoài, làm nguồn thời gian tin cậy cho domain",
      "C": "Tắt đồng bộ thời gian trên toàn domain",
      "D": "Đặt máy trạm đồng bộ giờ từ PDC"
    },
    "ans": "B",
    "explain": "PDC Emulator ở domain gốc forest là đỉnh của cây đồng bộ thời gian AD. Lệnh w32tm trên trỏ nó ra máy chủ NTP chuẩn (pool.ntp.org) và đánh dấu /reliable:yes để toàn bộ DC và máy trạm trong domain đồng bộ giờ theo.",
    "tip": "w32tm + pool.ntp.org + /reliable:yes = PDC lấy giờ chuẩn ngoài cho cả Domain!",
    "isNew": true,
    "batch": "p2",
    "origId": 86,
    "sourceTag": "Mới thêm · Ảnh P2 #086"
  },
  {
    "id": 370,
    "topic": 8,
    "q": "Đoạn PowerShell sau dùng để làm gì? Search-ADAccount -LockedOut | Unlock-ADAccount",
    "hl": "Search-ADAccount -LockedOut | Unlock-ADAccount",
    "cue": "Search-ADAccount -LockedOut | Unlock-ADAccount",
    "anchor": "Tìm & mở khóa tất cả tài khoản đang bị Lockout",
    "opts": {
      "A": "Tìm và mở khóa tất cả tài khoản đang bị lockout",
      "B": "Khóa toàn bộ tài khoản trong domain",
      "C": "Liệt kê tài khoản hết hạn và xóa đi",
      "D": "Đặt lại mật khẩu cho user bị khóa"
    },
    "ans": "A",
    "explain": "Search-ADAccount -LockedOut tìm mọi tài khoản AD đang ở trạng thái bị khóa (lockout), rồi chuyển qua đường ống (|) cho Unlock-ADAccount mở khóa hàng loạt.",
    "tip": "Search -LockedOut | Unlock = Tìm và mở khóa sạch mọi tài khoản đang bị lockout!",
    "isNew": true,
    "batch": "p2",
    "origId": 88,
    "sourceTag": "Mới thêm · Ảnh P2 #088"
  },
  {
    "id": 371,
    "topic": 8,
    "q": "Vì sao DC bắt buộc phải có DNS?",
    "hl": "DC bắt buộc phải có DNS",
    "cue": "Vì sao Domain Controller bắt buộc phải có DNS?",
    "anchor": "Máy trạm dùng DNS (bản ghi SRV) để định vị DC",
    "opts": {
      "A": "DNS dùng để cấp phát địa chỉ IP",
      "B": "Máy trạm dùng DNS (bản ghi SRV) để định vị Domain Controller",
      "C": "DNS thay thế cho Kerberos",
      "D": "DNS lưu trữ mật khẩu của user"
    },
    "ans": "B",
    "explain": "Active Directory đăng ký các dịch vụ của DC (LDAP, Kerberos, GC...) dưới dạng bản ghi SRV trong DNS. Máy trạm truy vấn bản ghi SRV để biết địa chỉ IP của DC khi đăng nhập hoặc join domain.",
    "tip": "Không có DNS (bản ghi SRV) → Máy trạm mù đường, không tìm thấy DC!",
    "isNew": true,
    "batch": "p2",
    "origId": 96,
    "sourceTag": "Mới thêm · Ảnh P2 #096"
  },
  {
    "id": 372,
    "topic": 8,
    "q": "Lệnh PowerShell nào tạo forest mới congty.vn kèm DNS (thay cho DCPROMO trên Windows Server 2012 trở lên)?",
    "hl": "tạo forest mới",
    "cue": "PowerShell tạo Forest mới kèm DNS (Server 2012+)",
    "anchor": "Install-ADDSForest -DomainName 'congty.vn' ... -InstallDns",
    "opts": {
      "A": "Add-Computer -DomainName \"congty.vn\" -Restart",
      "B": "Install-ADDSForest -DomainName \"congty.vn\" -DomainNetbiosName \"CONGTY\" -InstallDns",
      "C": "Install-ADDSDomain -NewDomainName \"congty.vn\" -DomainType ChildDomain",
      "D": "New-ADDomain -Name \"congty.vn\""
    },
    "ans": "B",
    "explain": "Từ Windows Server 2012 trở lên, lệnh DCPROMO đã bị thay thế bằng bộ cmdlet ADDSDeployment: tạo forest mới dùng Install-ADDSForest (kèm -InstallDns).",
    "tip": "Tạo Forest mới = Install-ADDSForest · Tạo Domain con = Install-ADDSDomain!",
    "isNew": true,
    "batch": "p2",
    "origId": 97,
    "sourceTag": "Mới thêm · Ảnh P2 #097"
  },
  {
    "id": 373,
    "topic": 8,
    "q": "Lệnh nào tạo domain con hcm.congty.vn dưới domain cha congty.vn?",
    "hl": "tạo domain con hcm.congty.vn",
    "cue": "PowerShell tạo Domain con hcm.congty.vn dưới congty.vn",
    "anchor": "Install-ADDSDomain -NewDomainName 'hcm' -ParentDomainName 'congty.vn' -DomainType ChildDomain",
    "opts": {
      "A": "Install-ADDSDomainController -DomainName \"hcm\"",
      "B": "Install-ADDSDomain -NewDomainName \"sanpham.vn\" -DomainType TreeDomain",
      "C": "Install-ADDSForest -DomainName \"hcm.congty.vn\"",
      "D": "Install-ADDSDomain -NewDomainName \"hcm\" -ParentDomainName \"congty.vn\" -DomainType ChildDomain -InstallDns"
    },
    "ans": "D",
    "explain": "Để dựng domain con trong forest có sẵn, ta dùng Install-ADDSDomain với -DomainType ChildDomain, chỉ rõ tên con (-NewDomainName) và tên domain cha (-ParentDomainName).",
    "tip": "Domain con = Install-ADDSDomain + -ParentDomainName + -DomainType ChildDomain!",
    "isNew": true,
    "batch": "p2",
    "origId": 98,
    "sourceTag": "Mới thêm · Ảnh P2 #098"
  },
  {
    "id": 374,
    "topic": 8,
    "q": "Đoạn lệnh sau chạy trên máy trạm thực hiện các bước nào trong quy trình join domain? Set-DnsClientServerAddress -InterfaceAlias \"Ethernet\" -ServerAddresses 192.168.1.10 ; Add-Computer -DomainName \"congty.vn\" -Credential CONGTY\\Administrator -Restart",
    "hl": "Set-DnsClientServerAddress",
    "cue": "Set-DnsClientServerAddress + Add-Computer -DomainName ... -Restart",
    "anchor": "Trỏ DNS về DC → Join domain → Khởi động lại",
    "opts": {
      "A": "Chỉ kiểm tra kết nối tới DNS server",
      "B": "Đặt Preferred DNS về DNS của domain, join domain bằng tài khoản domain rồi khởi động lại",
      "C": "Tạo DC mới và cài DNS",
      "D": "Đổi tên máy và join workgroup"
    },
    "ans": "B",
    "explain": "Đúng chuẩn 3 bước join domain bằng PowerShell: (1) Set-DnsClientServerAddress trỏ Preferred DNS về IP của DNS domain, (2) Add-Computer gia nhập domain congty.vn, (3) -Restart tự động khởi động lại.",
    "tip": "3 bước Join Domain bằng PowerShell: Trỏ DNS → Add-Computer → -Restart!",
    "isNew": true,
    "batch": "p2",
    "origId": 99,
    "sourceTag": "Mới thêm · Ảnh P2 #099"
  },
  {
    "id": 375,
    "topic": 8,
    "q": "Lệnh nào kiểm tra giới hạn số máy mà một domain user được phép join (mặc định 10)?",
    "hl": "giới hạn số máy mà một domain user được phép join",
    "cue": "Thuộc tính & lệnh xem giới hạn 10 máy join domain của User",
    "anchor": "ms-DS-MachineAccountQuota (Get-ADObject ... -Properties ms-DS-MachineAccountQuota)",
    "opts": {
      "A": "Get-ADComputer -Filter * | Measure-Object",
      "B": "Get-ADDefaultDomainPasswordPolicy",
      "C": "Get-ADObject (Get-ADDomain).DistinguishedName -Properties ms-DS-MachineAccountQuota",
      "D": "Get-ADUser -Filter * -Properties MaxComputers"
    },
    "ans": "C",
    "explain": "Giới hạn số máy tính một Domain User thường được join vào domain (mặc định 10) được lưu trong thuộc tính ms-DS-MachineAccountQuota trên đối tượng gốc của Domain.",
    "tip": "Thuộc tính giới hạn 10 máy join domain = ms-DS-MachineAccountQuota!",
    "isNew": true,
    "batch": "p2",
    "origId": 100,
    "sourceTag": "Mới thêm · Ảnh P2 #100"
  },
  {
    "id": 376,
    "topic": 1,
    "q": "Theo slide bài giảng, chỉ nên dùng 4 loại ký tự nào khi đặt tên User và Group trong Windows?",
    "hl": "4 loại ký tự",
    "cue": "4 loại ký tự nên dùng đặt tên User/Group",
    "anchor": "a-z, A-Z, 0-9 và dấu gạch ngang (-)",
    "opts": {
      "A": "a-z, A-Z, 0-9 và dấu gạch ngang (-)",
      "B": "a-z, A-Z, dấu cách và dấu @",
      "C": "Chỉ chữ thường a-z và chữ số 0-9",
      "D": "Mọi ký tự kể cả / \\ : * ? \" < > |"
    },
    "ans": "A",
    "explain": "Slide bài giảng khuyến nghị chỉ nên dùng 4 loại ký tự an toàn khi đặt tên User & Group là chữ thường (a-z), chữ hoa (A-Z), chữ số (0-9) và dấu gạch ngang (-) để tránh lỗi tương thích.",
    "tip": "Nhớ gọn: Chữ (a-z, A-Z) + Số (0-9) + dấu gạch ngang (-).",
    "isNew": true,
    "batch": "p3",
    "origId": 1,
    "sourceTag": "Mới thêm · Thực hành P3 #001"
  },
  {
    "id": 377,
    "topic": 1,
    "q": "Ba tài khoản hệ thống đặc biệt mà Windows tạo sẵn để chạy các dịch vụ nền là gì?",
    "hl": "tài khoản hệ thống",
    "cue": "3 tài khoản hệ thống Windows tạo sẵn",
    "anchor": "SYSTEM, LOCAL SERVICE, NETWORK SERVICE",
    "opts": {
      "A": "Administrator, Guest, DefaultAccount",
      "B": "SYSTEM, LOCAL SERVICE, NETWORK SERVICE",
      "C": "Users, Power Users, Backup Operators",
      "D": "Domain Admins, Enterprise Admins, Schema Admins"
    },
    "ans": "B",
    "explain": "Ngoài 2 built-in user (Administrator, Guest), Windows tạo sẵn 3 tài khoản hệ thống để chạy service: SYSTEM (quyền cao nhất cục bộ), LOCAL SERVICE và NETWORK SERVICE.",
    "tip": "Bộ 3 dịch vụ nền: SYSTEM · LOCAL SERVICE · NETWORK SERVICE.",
    "isNew": true,
    "batch": "p3",
    "origId": 2,
    "sourceTag": "Mới thêm · Thực hành P3 #002"
  },
  {
    "id": 378,
    "topic": 1,
    "q": "Trong bài thực hành, trước khi cấu hình tài khoản và chia sẻ trên Windows Server/Client, thao tác đầu tiên thường làm để tránh hộp thoại nhắc quyền liên tục là gì?",
    "hl": "tránh hộp thoại nhắc quyền",
    "cue": "Thao tác đầu tiên trong bài lab Local User",
    "anchor": "Tắt UAC (User Account Control)",
    "opts": {
      "A": "Tắt dịch vụ LSASS",
      "B": "Xóa tài khoản Administrator",
      "C": "Tắt UAC (User Account Control)",
      "D": "Format lại ổ đĩa sang FAT32"
    },
    "ans": "C",
    "explain": "Trong bài thực hành Lab_BTHT (trang 1–2), bước chuẩn bị đầu tiên là hạ mức / tắt UAC (User Account Control) để thao tác quản trị lab nhanh gọn (lưu ý trên môi trường thật luôn giữ UAC bật).",
    "tip": "Lab hay tắt UAC (Never notify) ở bước chuẩn bị đầu tiên.",
    "isNew": true,
    "batch": "p3",
    "origId": 3,
    "sourceTag": "Mới thêm · Thực hành P3 #003"
  },
  {
    "id": 379,
    "topic": 1,
    "q": "Tài khoản Guest tạo sẵn trong Windows có mã RID (Relative ID) mặc định là bao nhiêu?",
    "hl": "Guest",
    "cue": "RID mặc định của tài khoản Guest",
    "anchor": "501",
    "opts": {
      "A": "500",
      "B": "501",
      "C": "503",
      "D": "1000"
    },
    "ans": "B",
    "explain": "Bộ RID built-in kinh điển của Windows: 500 = Administrator, 501 = Guest, 503 = DefaultAccount, còn user do admin tạo thêm thường bắt đầu từ 1000 trở đi.",
    "tip": "500 Admin · 501 Guest · 503 DefaultAccount · 1000+ User mới.",
    "isNew": true,
    "batch": "p3",
    "origId": 4,
    "sourceTag": "Mới thêm · Thực hành P3 #004"
  },
  {
    "id": 380,
    "topic": 1,
    "q": "Các tài khoản user cục bộ do quản trị viên tạo mới trên Windows thường được cấp RID bắt đầu từ giá trị nào?",
    "hl": "RID bắt đầu từ",
    "cue": "User mới tạo có RID bắt đầu từ mấy?",
    "anchor": "1000 trở lên",
    "opts": {
      "A": "100 trở lên",
      "B": "500 trở lên",
      "C": "1000 trở lên",
      "D": "10000 trở lên"
    },
    "ans": "C",
    "explain": "Windows dành dải RID dưới 1000 cho tài khoản và nhóm built-in hệ thống; các user/group do người dùng tạo thêm luôn bắt đầu từ RID 1000 (1000, 1001, 1002...).",
    "tip": "Dưới 1000 = Built-in; từ 1000 trở lên = User/Group tự tạo.",
    "isNew": true,
    "batch": "p3",
    "origId": 5,
    "sourceTag": "Mới thêm · Thực hành P3 #005"
  },
  {
    "id": 381,
    "topic": 1,
    "q": "Lệnh CMD nào hiển thị nhanh tên tài khoản đang đăng nhập kèm mã SID đầy đủ của user đó?",
    "hl": "mã SID đầy đủ",
    "cue": "Lệnh CMD xem nhanh Username + SID hiện tại",
    "anchor": "whoami /user",
    "opts": {
      "A": "whoami /user",
      "B": "net share /sid",
      "C": "ipconfig /sid",
      "D": "gpresult /user"
    },
    "ans": "A",
    "explain": "Chạy lệnh whoami /user trong CMD hoặc PowerShell sẽ in ngay tên tài khoản hiện tại cùng chuỗi SID đầy đủ (S-1-5-21-...-RID).",
    "tip": "Muốn biết 'tôi là ai + SID bao nhiêu' → whoami /user.",
    "isNew": true,
    "batch": "p3",
    "origId": 6,
    "sourceTag": "Mới thêm · Thực hành P3 #006"
  },
  {
    "id": 382,
    "topic": 1,
    "q": "Local Group được lưu trữ ở đâu và có phạm vi hiệu lực như thế nào?",
    "hl": "Local Group",
    "cue": "Nơi lưu & phạm vi của Local Group",
    "anchor": "Trong file SAM · Chỉ có giá trị trên đúng 1 máy",
    "opts": {
      "A": "Trong NTDS.dit và có giá trị toàn domain",
      "B": "Trong file SAM và chỉ có giá trị trên đúng máy đang lưu nó",
      "C": "Trong SYSVOL và áp dụng cho mọi máy cùng workgroup",
      "D": "Trong Registry.pol và tự động đồng bộ qua mạng"
    },
    "ans": "B",
    "explain": "Giống Local User, Local Group được lưu ngay trong file SAM cục bộ (C:\\Windows\\system32\\config) và chỉ có hiệu lực trên đúng chiếc máy đó.",
    "tip": "Local User & Local Group đều nằm chung trong file SAM của đúng 1 máy.",
    "isNew": true,
    "batch": "p3",
    "origId": 7,
    "sourceTag": "Mới thêm · Thực hành P3 #007"
  },
  {
    "id": 383,
    "topic": 1,
    "q": "Lệnh CMD nào thêm tài khoản cục bộ u1 vào nhóm Administrators cục bộ?",
    "hl": "thêm tài khoản cục bộ u1",
    "cue": "CMD thêm u1 vào nhóm local Administrators",
    "anchor": "net localgroup Administrators u1 /add",
    "opts": {
      "A": "net user Administrators u1 /add",
      "B": "net group Administrators u1 /add",
      "C": "net localgroup Administrators u1 /add",
      "D": "net share Administrators u1 /add"
    },
    "ans": "C",
    "explain": "Trên máy cục bộ (Workgroup/Member), quản lý thành viên nhóm cục bộ bằng CMD dùng lệnh net localgroup <TênNhóm> <TênUser> /add.",
    "tip": "Tạo user = net user; thêm vào nhóm cục bộ = net localgroup ... /add.",
    "isNew": true,
    "batch": "p3",
    "origId": 8,
    "sourceTag": "Mới thêm · Thực hành P3 #008"
  },
  {
    "id": 384,
    "topic": 1,
    "q": "Cmdlet PowerShell nào vô hiệu hóa (disable) tài khoản cục bộ u1 mà không xóa tài khoản?",
    "hl": "vô hiệu hóa (disable)",
    "cue": "PowerShell vô hiệu hóa local user u1",
    "anchor": "Disable-LocalUser -Name u1",
    "opts": {
      "A": "Remove-LocalUser -Name u1",
      "B": "Disable-LocalUser -Name u1",
      "C": "Lock-LocalUser -Name u1",
      "D": "Stop-LocalUser -Name u1"
    },
    "ans": "B",
    "explain": "Disable-LocalUser -Name u1 tắt trạng thái hoạt động của tài khoản cục bộ (tương đương tích Account is disabled), còn Remove-LocalUser sẽ xóa hẳn tài khoản.",
    "tip": "Tắt giữ lại = Disable-LocalUser; xóa vĩnh viễn = Remove-LocalUser.",
    "isNew": true,
    "batch": "p3",
    "origId": 9,
    "sourceTag": "Mới thêm · Thực hành P3 #009"
  },
  {
    "id": 385,
    "topic": 1,
    "q": "Cmdlet PowerShell nào liệt kê tất cả thành viên đang nằm trong nhóm cục bộ Administrators?",
    "hl": "liệt kê tất cả thành viên",
    "cue": "PowerShell xem danh sách thành viên local group",
    "anchor": "Get-LocalGroupMember -Group Administrators",
    "opts": {
      "A": "Get-LocalGroupMember -Group Administrators",
      "B": "Get-LocalUser -Group Administrators",
      "C": "Show-LocalGroup -Name Administrators",
      "D": "Get-ADGroupMember -Identity Administrators"
    },
    "ans": "A",
    "explain": "Get-LocalGroupMember -Group <TênNhóm> liệt kê toàn bộ user/group đang là thành viên của một Local Group trên máy hiện tại.",
    "tip": "Xem thành viên nhóm cục bộ: Get-LocalGroupMember.",
    "isNew": true,
    "batch": "p3",
    "origId": 10,
    "sourceTag": "Mới thêm · Thực hành P3 #010"
  },
  {
    "id": 386,
    "topic": 1,
    "q": "Trong menu Ctrl+Alt+Del, tùy chọn nào khóa màn hình bảo vệ máy ngay lập tức mà vẫn giữ user hiện tại đang đăng nhập?",
    "hl": "khóa màn hình",
    "cue": "Khóa màn hình giữ nguyên user đang đăng nhập",
    "anchor": "Lock this computer (Win + L)",
    "opts": {
      "A": "Log off",
      "B": "Lock this computer",
      "C": "Switch user",
      "D": "Shut down"
    },
    "ans": "B",
    "explain": "Lock this computer (phím tắt Win + L) khóa màn hình yêu cầu nhập lại mật khẩu của user đang dùng để tiếp tục, không đóng ứng dụng và không chuyển sang user khác.",
    "tip": "Lock = khóa màn hình chính mình · Switch user = nhường máy cho user khác · Log off = thoát sạch.",
    "isNew": true,
    "batch": "p3",
    "origId": 11,
    "sourceTag": "Mới thêm · Thực hành P3 #011"
  },
  {
    "id": 387,
    "topic": 1,
    "q": "Ở chế độ Classic khi log on from network: PC01 đang đăng nhập U1/123 truy cập \\\\PC02. Trên PC02 KHÔNG có tài khoản U1, nhưng tài khoản Guest đang được ENABLED. Kết quả là gì?",
    "hl": "Guest đang được ENABLED",
    "cue": "Classic: PC02 không có U1 nhưng Guest đang BẬT",
    "anchor": "Xác thực qua bước 2 bằng tài khoản Guest",
    "opts": {
      "A": "Bật ngay hộp thoại hỏi username/password trước khi thử Guest",
      "B": "PC02 tự tạo tài khoản U1 mới để cho vào",
      "C": "PC01 được xác thực qua bước 2 bằng tài khoản Guest trên PC02",
      "D": "Bị từ chối kết nối hoàn toàn không thể truy cập"
    },
    "ans": "C",
    "explain": "Theo đúng thứ tự 3 bước của chế độ Classic: Bước 1 thử Current user (U1/123) không khớp trên PC02 → Bước 2 thử tài khoản Guest; vì Guest đang bật nên xác thực bằng Guest luôn mà chưa cần bật hộp thoại.",
    "tip": "Nhớ dây chuyền Classic: Current user (trượt) → Guest (đang bật → khớp luôn!).",
    "isNew": true,
    "batch": "p3",
    "origId": 12,
    "sourceTag": "Mới thêm · Thực hành P3 #012"
  },
  {
    "id": 388,
    "topic": 1,
    "q": "Một tài khoản cục bộ u1 đang bị tích 'Account is disabled'. Khi u1 cố gắng đăng nhập trực tiếp hoặc truy cập share qua mạng thì điều gì xảy ra?",
    "hl": "Account is disabled",
    "cue": "User bị 'Account is disabled' cố đăng nhập local/mạng",
    "anchor": "Bị từ chối đăng nhập ở cả hai cách",
    "opts": {
      "A": "Vẫn đăng nhập được qua mạng, chỉ chặn đăng nhập cục bộ",
      "B": "Vẫn đăng nhập được cục bộ, chỉ chặn truy cập qua mạng",
      "C": "Bị từ chối đăng nhập ở cả cục bộ lẫn qua mạng",
      "D": "Tự động chuyển sang quyền Guest để truy cập"
    },
    "ans": "C",
    "explain": "Khi một tài khoản bị Disable (vô hiệu hóa), LSASS sẽ từ chối mọi yêu cầu xác thực của tài khoản đó dù là Log on locally hay Log on from network (chỉ riêng built-in Administrator có ngoại lệ cứu hộ trong Safe Mode).",
    "tip": "Disable = tạm ngưng mọi đăng nhập (chỉ built-in Admin có cửa thoát Safe Mode).",
    "isNew": true,
    "batch": "p3",
    "origId": 13,
    "sourceTag": "Mới thêm · Thực hành P3 #013"
  },
  {
    "id": 389,
    "topic": 2,
    "q": "Theo slide bài giảng, các thay đổi Group Policy có thể phát huy hiệu lực ở 3 thời điểm nào?",
    "hl": "3 thời điểm",
    "cue": "3 thời điểm hiệu lực của Policy (Slide 41)",
    "anchor": "Ngay lập tức · gpupdate /force · Restart (Computer) / Log off (User)",
    "opts": {
      "A": "Ngay lập tức; sau gpupdate /force; hoặc sau Restart (Computer) / Log off (User)",
      "B": "Chỉ sau khi cài lại Windows; sau khi tạo user mới; hoặc sau khi tắt Firewall",
      "C": "Chỉ sau 24 giờ; sau khi vào Safe Mode; hoặc sau khi đổi mật khẩu",
      "D": "Chỉ sau khi chạy chkdsk; sau khi chạy net share; hoặc sau khi đổi IP"
    },
    "ans": "A",
    "explain": "Slide 41 nêu rõ 3 mốc hiệu lực của Policy: (1) Một số policy có tác dụng ngay lập tức, (2) Ép cập nhật ngay bằng gpupdate /force, (3) Chờ Restart máy với Computer Configuration hoặc Log off/Log on lại với User Configuration.",
    "tip": "3 mốc: Ngay lập tức · gpupdate /force · Restart (Máy) / Log off (User).",
    "isNew": true,
    "batch": "p3",
    "origId": 14,
    "sourceTag": "Mới thêm · Thực hành P3 #014"
  },
  {
    "id": 390,
    "topic": 2,
    "q": "Policy ví dụ trong slide: 'Don’t Display the Getting Started Welcome at Logon' nằm ở nhánh nào?",
    "hl": "Getting Started Welcome",
    "cue": "Nhánh 'Don't Display the Getting Started Welcome at Logon'",
    "anchor": "Computer Config → Admin Templates → System → Logon",
    "opts": {
      "A": "User Configuration → Administrative Templates → Desktop",
      "B": "Computer Configuration → Administrative Templates → System → Logon",
      "C": "Computer Configuration → Windows Settings → Security Settings",
      "D": "User Configuration → Windows Settings → Scripts"
    },
    "ans": "B",
    "explain": "Slide 21 dùng chính ví dụ 'Don’t Display the Getting Started Welcome at Logon' thuộc Computer Configuration → Administrative Templates → System → Logon để minh họa Computer Configuration.",
    "tip": "Welcome at Logon (Slide 21) = Computer Config → System → Logon.",
    "isNew": true,
    "batch": "p3",
    "origId": 15,
    "sourceTag": "Mới thêm · Thực hành P3 #015"
  },
  {
    "id": 391,
    "topic": 2,
    "q": "Policy ví dụ trong slide: 'Remove My Computer Icon on the Desktop' khi đặt Enabled sẽ làm gì và nằm ở nhánh nào?",
    "hl": "Remove My Computer Icon",
    "cue": "'Remove My Computer Icon on the Desktop' = Enabled",
    "anchor": "Ẩn icon My Computer · User Config → Admin Templates → Desktop",
    "opts": {
      "A": "Ẩn biểu tượng My Computer · User Configuration → Administrative Templates → Desktop",
      "B": "Xóa toàn bộ ổ đĩa C: · Computer Configuration → Administrative Templates → System",
      "C": "Hiện thêm biểu tượng My Computer · Computer Configuration → Windows Settings",
      "D": "Khóa Control Panel · User Configuration → Administrative Templates → Control Panel"
    },
    "ans": "A",
    "explain": "Slide 22 nêu rõ: 'Remove My Computer Icon on the Desktop' nằm ở User Configuration → Administrative Templates → Desktop; khi chọn Enabled sẽ ẩn biểu tượng My Computer trên Desktop.",
    "tip": "Desktop icon thuộc giao diện cá nhân → User Configuration → Desktop.",
    "isNew": true,
    "batch": "p3",
    "origId": 16,
    "sourceTag": "Mới thêm · Thực hành P3 #016"
  },
  {
    "id": 392,
    "topic": 2,
    "q": "Trong thứ tự áp dụng LSDOU, khi có nhiều OU lồng nhau (OU cha chứa OU con - Child OU), chính sách của OU nào được áp dụng cuối cùng (ưu tiên cao nhất nếu không Enforced)?",
    "hl": "OU lồng nhau",
    "cue": "OU cha & OU con (Child OU) xung đột (không Enforced)",
    "anchor": "OU con (Child OU) áp dụng cuối cùng → ưu tiên cao nhất",
    "opts": {
      "A": "OU cha áp dụng cuối cùng nên ghi đè OU con",
      "B": "OU con (Child OU) áp dụng cuối cùng nên ghi đè OU cha",
      "C": "Hai chính sách tự hủy nhau và quay về Not Configured",
      "D": "Local Policy ghi đè cả OU cha và OU con"
    },
    "ans": "B",
    "explain": "Slide 24 nhấn mạnh: trong LSDOU, nếu có nhiều OU lồng nhau, Windows áp từ OU cha xuống OU con; OU con áp dụng sau cùng nên mặc định ghi đè OU cha khi xung đột.",
    "tip": "Càng gần đối tượng (OU con sâu nhất) áp càng sau → càng mạnh!",
    "isNew": true,
    "batch": "p3",
    "origId": 17,
    "sourceTag": "Mới thêm · Thực hành P3 #017"
  },
  {
    "id": 393,
    "topic": 2,
    "q": "Trong bài thực hành MLGPO (Lab Local Policy), để tạo chính sách User Configuration riêng cho từng tài khoản U1 hoặc nhóm Non-Administrators bằng mmc, ta thực hiện bước nào sau khi chọn Group Policy Object Editor?",
    "hl": "từng tài khoản U1",
    "cue": "Mở MLGPO riêng cho U1 / Non-Administrators trong mmc",
    "anchor": "Bấm Browse → tab Users → chọn Non-Administrators hoặc U1",
    "opts": {
      "A": "Bấm Browse → tab Users → chọn Non-Administrators hoặc tài khoản U1",
      "B": "Mở lusrmgr.msc rồi kéo thả user vào gpedit.msc",
      "C": "Chỉnh trực tiếp trong file SAM",
      "D": "Cài thêm dịch vụ DNS trước khi mở mmc"
    },
    "ans": "A",
    "explain": "Trong bài Lab Local Policy (trang 12–15), sau khi Add Snap-in 'Group Policy Object Editor', ta bấm nút Browse → qua tab Users để chọn lớp Administrators, Non-Administrators hoặc một user cụ thể (như U1).",
    "tip": "Muốn chỉnh riêng User/Non-Admin trong mmc → nhớ bấm Browse → tab Users!",
    "isNew": true,
    "batch": "p3",
    "origId": 18,
    "sourceTag": "Mới thêm · Thực hành P3 #018"
  },
  {
    "id": 394,
    "topic": 2,
    "q": "Trên một máy Workgroup: lớp MLGPO 'Non-Administrators' chặn Control Panel (Enabled), nhưng lớp MLGPO riêng cho user thường U1 đặt 'Prohibit access to Control Panel = Disabled'. Khi U1 đăng nhập thì sao?",
    "hl": "lớp MLGPO riêng cho user thường U1",
    "cue": "MLGPO: Non-Admin = Enabled vs User-specific U1 = Disabled",
    "anchor": "U1 mở được Control Panel (User-specific ghi đè Non-Admin)",
    "opts": {
      "A": "U1 vẫn bị chặn Control Panel vì Non-Administrators ưu tiên cao hơn",
      "B": "U1 mở được Control Panel vì lớp User-specific áp sau cùng nên ghi đè Non-Administrators",
      "C": "Administrator bị chặn theo U1",
      "D": "Cả hai lớp đều bị vô hiệu hóa khi xung đột"
    },
    "ans": "B",
    "explain": "Thứ tự áp dụng MLGPO là Local Computer → Administrators/Non-Administrators → User-specific. Vì lớp User-specific của U1 áp sau cùng nên thiết lập Disabled của U1 ghi đè thiết lập Enabled ở lớp Non-Administrators.",
    "tip": "Càng cụ thể (User-specific) áp càng sau → đè lớp chung (Non-Administrators)!",
    "isNew": true,
    "batch": "p3",
    "origId": 19,
    "sourceTag": "Mới thêm · Thực hành P3 #019"
  },
  {
    "id": 395,
    "topic": 2,
    "q": "Trong bài Lab Local Policy, nếu cấu hình ẩn Desktop trên lớp MLGPO 'Administrators' (Enabled), khi user thường U2 (không phải admin) đăng nhập thì Desktop của U2 thế nào?",
    "hl": "lớp MLGPO 'Administrators'",
    "cue": "MLGPO Administrators bật ẩn Desktop → user thường U2 ra sao?",
    "anchor": "U2 KHÔNG bị ảnh hưởng (Desktop vẫn bình thường)",
    "opts": {
      "A": "U2 cũng bị ẩn toàn bộ Desktop",
      "B": "U2 không thể đăng nhập vào máy",
      "C": "U2 không bị ảnh hưởng vì U2 không thuộc nhóm Administrators",
      "D": "Windows tự thêm U2 vào nhóm Administrators"
    },
    "ans": "C",
    "explain": "Lớp MLGPO 'Administrators' chỉ tác động lên các tài khoản thuộc nhóm Administrators cục bộ; các tài khoản thường (như U2) thuộc phạm vi Non-Administrators nên không bị ảnh hưởng.",
    "tip": "Lớp nào chỉ đánh đúng nhóm đó: Administrators ≠ Non-Administrators.",
    "isNew": true,
    "batch": "p3",
    "origId": 20,
    "sourceTag": "Mới thêm · Thực hành P3 #020"
  },
  {
    "id": 396,
    "topic": 2,
    "q": "Lệnh nào chỉ ép cập nhật lại các chính sách thuộc nhánh User Configuration mà không chạy lại nhánh Computer Configuration?",
    "hl": "chỉ ép cập nhật lại các chính sách thuộc nhánh User",
    "cue": "Chỉ gpupdate riêng nhánh User Configuration",
    "anchor": "gpupdate /target:user /force",
    "opts": {
      "A": "gpupdate /useronly",
      "B": "gpupdate /target:user /force",
      "C": "gpresult /target:user",
      "D": "secedit /target:user"
    },
    "ans": "B",
    "explain": "Tham số /target:user (hoặc /target:computer) của lệnh gpupdate cho phép làm mới riêng nhánh User hoặc nhánh Computer để tiết kiệm thời gian.",
    "tip": "gpupdate /target:user /force hoặc /target:computer /force.",
    "isNew": true,
    "batch": "p3",
    "origId": 21,
    "sourceTag": "Mới thêm · Thực hành P3 #021"
  },
  {
    "id": 397,
    "topic": 2,
    "q": "Logon và Logoff scripts của người dùng được cấu hình ở nhánh nào trong Group Policy?",
    "hl": "Logon và Logoff scripts",
    "cue": "Nhánh cấu hình Logon / Logoff scripts",
    "anchor": "User Configuration → Windows Settings → Scripts (Logon/Logoff)",
    "opts": {
      "A": "Computer Configuration → Windows Settings → Scripts (Startup/Shutdown)",
      "B": "User Configuration → Windows Settings → Scripts (Logon/Logoff)",
      "C": "Computer Configuration → Administrative Templates → System",
      "D": "Local Policies → Security Options"
    },
    "ans": "B",
    "explain": "Startup/Shutdown là sự kiện của Máy (Computer Configuration), còn Logon/Logoff là sự kiện của Người dùng nên nằm trong User Configuration → Windows Settings → Scripts (Logon/Logoff).",
    "tip": "Máy = Startup/Shutdown · Người = Logon/Logoff.",
    "isNew": true,
    "batch": "p3",
    "origId": 22,
    "sourceTag": "Mới thêm · Thực hành P3 #022"
  },
  {
    "id": 398,
    "topic": 2,
    "q": "Khi một thiết lập chuẩn trong Administrative Templates được chuyển từ Enabled trở lại trạng thái Not Configured, điều gì xảy ra với giá trị Registry tương ứng trong nhánh Policies?",
    "hl": "Not Configured",
    "cue": "Đổi Admin Templates từ Enabled → Not Configured",
    "anchor": "Windows tự xóa giá trị policy trong Registry (trả về mặc định)",
    "opts": {
      "A": "Giá trị cũ vẫn dính vĩnh viễn không bao giờ quay lại mặc định",
      "B": "Windows tự xóa giá trị cấu hình trong nhánh Software\\Policies để trả về mặc định",
      "C": "Máy tính bắt buộc phải cài lại hệ điều hành",
      "D": "File .admx tương ứng bị xóa khỏi ổ cứng"
    },
    "ans": "B",
    "explain": "Các policy chuẩn nằm trong nhánh Software\\Policies được Windows quản lý tự động: khi trả về Not Configured (hoặc gỡ GPO), giá trị registry tương ứng sẽ được gỡ bỏ sạch sẽ (không gây 'tattooing').",
    "tip": "Trả Admin Templates về Not Configured → Windows dọn sạch key trong Software\\Policies.",
    "isNew": true,
    "batch": "p3",
    "origId": 23,
    "sourceTag": "Mới thêm · Thực hành P3 #023"
  },
  {
    "id": 399,
    "topic": 2,
    "q": "Trên máy tính cục bộ, các tệp định nghĩa .admx chuẩn của hệ điều hành được lưu ở thư mục mặc định nào?",
    "hl": "tệp định nghĩa .admx",
    "cue": "Thư mục mặc định chứa file .admx trên máy local",
    "anchor": "%SystemRoot%\\PolicyDefinitions",
    "opts": {
      "A": "%SystemRoot%\\PolicyDefinitions",
      "B": "%SystemRoot%\\System32\\config",
      "C": "C:\\Users\\Default\\Policies",
      "D": "C:\\ProgramData\\ADMX"
    },
    "ans": "A",
    "explain": "Trên máy cục bộ Windows, các tệp mẫu chính sách .admx nằm tại C:\\Windows\\PolicyDefinitions (và file ngôn ngữ .adml nằm trong thư mục con như en-US bên trong đó).",
    "tip": "ADMX local nằm ở C:\\Windows\\PolicyDefinitions (Domain Central Store nằm trong SYSVOL).",
    "isNew": true,
    "batch": "p3",
    "origId": 24,
    "sourceTag": "Mới thêm · Thực hành P3 #024"
  },
  {
    "id": 400,
    "topic": 2,
    "q": "Nếu một chính sách trong User Configuration của Local Policy được đổi sang Enabled nhưng chưa chạy gpupdate /force và user chỉ bấm 'Lock this computer' rồi mở khóa lại, chính sách đã có hiệu lực chưa?",
    "hl": "Lock this computer",
    "cue": "Đổi User Policy nhưng chỉ Lock màn hình (chưa Log off/gpupdate)",
    "anchor": "Chưa — phải Log off rồi Log on lại hoặc chạy gpupdate /force",
    "opts": {
      "A": "Đã có hiệu lực ngay vì Lock giống hệt Log off",
      "B": "Chưa — vì Lock không tạo phiên đăng nhập mới; cần Log off → Log on lại hoặc chạy gpupdate /force",
      "C": "Chỉ có hiệu lực nếu rút dây mạng",
      "D": "Chính sách tự chuyển sang Disabled"
    },
    "ans": "B",
    "explain": "Lock màn hình không kết thúc phiên làm việc nên Windows không nạp lại User Configuration lúc mở khóa. Muốn áp dụng ngay phải chạy gpupdate /force hoặc Log off rồi Log on lại.",
    "tip": "Lock ≠ Log off! Muốn nạp User Policy: gpupdate /force hoặc Log off → Log on.",
    "isNew": true,
    "batch": "p3",
    "origId": 25,
    "sourceTag": "Mới thêm · Thực hành P3 #025"
  },
  {
    "id": 401,
    "topic": 3,
    "q": "Ngoài lệnh secpol.msc trong Run, theo slide ta có thể mở Local Security Policy bằng đường dẫn giao diện nào?",
    "hl": "đường dẫn giao diện",
    "cue": "Mở Local Security Policy bằng giao diện (ngoài secpol.msc)",
    "anchor": "Administrative Tools → Local Security Policy",
    "opts": {
      "A": "Device Manager → Security",
      "B": "Administrative Tools → Local Security Policy",
      "C": "Disk Management → Local Security Policy",
      "D": "Task Manager → Security Policy"
    },
    "ans": "B",
    "explain": "Slide 26 nêu 2 cách mở trực tiếp Local Security Policy: (1) Vào Administrative Tools → Local Security Policy, hoặc (2) Run → gõ secpol.msc.",
    "tip": "Administrative Tools → Local Security Policy hoặc Run → secpol.msc.",
    "isNew": true,
    "batch": "p3",
    "origId": 26,
    "sourceTag": "Mới thêm · Thực hành P3 #026"
  },
  {
    "id": 402,
    "topic": 3,
    "q": "Trong cấu trúc cây của Local Security Policy (secpol.msc), nhánh 'Local Policies' bao gồm 3 mục con nào?",
    "hl": "3 mục con",
    "cue": "3 mục con trong nhánh Local Policies (secpol.msc)",
    "anchor": "Audit Policy · User Rights Assignment · Security Options",
    "opts": {
      "A": "Password Policy, Account Lockout Policy, Kerberos Policy",
      "B": "Audit Policy, User Rights Assignment, Security Options",
      "C": "File Screening, Quota Management, Storage Reports",
      "D": "Software Installation, Scripts, Folder Redirection"
    },
    "ans": "B",
    "explain": "Slide 28 vẽ rõ cây Local Security Policy: Account Policies (Password + Lockout) và Local Policies gồm đúng 3 mục: Audit Policy, User Rights Assignment và Security Options.",
    "tip": "Local Policies = 3 mục: Audit · User Rights · Security Options.",
    "isNew": true,
    "batch": "p3",
    "origId": 27,
    "sourceTag": "Mới thêm · Thực hành P3 #027"
  },
  {
    "id": 403,
    "topic": 3,
    "q": "Tác dụng bảo mật chính của chính sách 'Maximum password age' (ví dụ 42 hoặc 90 ngày) là gì?",
    "hl": "Tác dụng bảo mật chính",
    "cue": "Tác dụng bảo mật của Maximum password age",
    "anchor": "Đổi mật khẩu định kỳ, giảm rủi ro nếu pass bị lộ mà không biết",
    "opts": {
      "A": "Ngăn user đổi mật khẩu liên tiếp để lách Password history",
      "B": "Đảm bảo mật khẩu được đổi định kỳ, giảm thiểu rủi ro nếu mật khẩu bị rò rỉ mà user không biết",
      "C": "Khóa tài khoản sau nhiều lần nhập sai liên tiếp",
      "D": "Mã hóa mật khẩu bằng AES-256 trong file SAM"
    },
    "ans": "B",
    "explain": "Slide 32 giải thích rõ: Maximum password age ép mật khẩu thay đổi định kỳ, hạn chế khoảng thời gian kẻ xấu có thể lạm dụng nếu mật khẩu lỡ bị lộ mà chủ tài khoản không hay biết.",
    "tip": "Max age = đổi định kỳ giảm rủi ro lộ pass · Min age = chặn lách History.",
    "isNew": true,
    "batch": "p3",
    "origId": 28,
    "sourceTag": "Mới thêm · Thực hành P3 #028"
  },
  {
    "id": 404,
    "topic": 3,
    "q": "Chính sách Lockout đặt: Threshold = 5 lần, Duration = 30 phút, Reset counter = 15 phút. User nhập sai 3 lần, dừng lại 20 phút, rồi nhập sai thêm 3 lần nữa. Tài khoản có bị khóa không?",
    "hl": "dừng lại 20 phút",
    "cue": "Threshold=5, Reset=15p: sai 3 lần → nghỉ 20p → sai 3 lần",
    "anchor": "KHÔNG bị khóa (bộ đếm đã reset về 0 sau 15 phút)",
    "opts": {
      "A": "Có, vì tổng cộng đã nhập sai 6 lần (≥ 5)",
      "B": "Không bị khóa, vì sau 15 phút bộ đếm đã tự reset về 0 nên đợt sau mới tính là 3 lần sai",
      "C": "Bị khóa vĩnh viễn cho đến khi Admin mở",
      "D": "Bị vô hiệu hóa (Account is disabled)"
    },
    "ans": "B",
    "explain": "Vì Reset account lockout counter after = 15 phút, sau khi user nghỉ 20 phút (> 15 phút) bộ đếm sai đã tự về 0. Đợt sau chỉ sai 3 lần (< 5) nên tài khoản KHÔNG bị khóa.",
    "tip": "Nghỉ lâu hơn thời gian Reset counter → bộ đếm quay về 0 từ đầu!",
    "isNew": true,
    "batch": "p3",
    "origId": 29,
    "sourceTag": "Mới thêm · Thực hành P3 #029"
  },
  {
    "id": 405,
    "topic": 3,
    "q": "Chính sách Password Complexity đang bật. Tài khoản có username 'tinnt' và tên hiển thị 'Nguyen Trung Tin'. Mật khẩu 'Tin@2026!' có hợp lệ không?",
    "hl": "Tin@2026!",
    "cue": "Username 'tinnt', pass 'Tin@2026!' với Complexity bật",
    "anchor": "KHÔNG hợp lệ — chứa 'Tin' (3 ký tự liên tiếp > 2) của tên tài khoản/hiển thị",
    "opts": {
      "A": "Hợp lệ vì có đủ 4 nhóm ký tự và dài 9 ký tự",
      "B": "Không hợp lệ vì chứa chuỗi 'Tin' dài 3 ký tự liên tiếp (> 2 ký tự) trùng tên tài khoản/hiển thị",
      "C": "Hợp lệ vì chữ 'T' viết hoa khác với chữ 't' thường trong 'tinnt'",
      "D": "Chỉ hợp lệ trên máy Workgroup"
    },
    "ans": "B",
    "explain": "Luật Password Complexity kiểm tra KHÔNG phân biệt hoa/thường khi so khớp chuỗi con tên tài khoản/tên hiển thị: 'Tin' có 3 ký tự liên tiếp (> 2 ký tự) trùng 'tinnt' và 'Tin' nên bị từ chối ngay!",
    "tip": "Trùng ≥ 3 ký tự liên tiếp của username/display name (kể cả khác hoa/thường) → BỊ CHẶN!",
    "isNew": true,
    "batch": "p3",
    "origId": 30,
    "sourceTag": "Mới thêm · Thực hành P3 #030"
  },
  {
    "id": 406,
    "topic": 3,
    "q": "Trong bài Lab Local Security Policy, để chuyển chế độ chứng thực qua mạng giữa 'Classic' và 'Guest only', ta chỉnh policy nào trong Security Options?",
    "hl": "Classic",
    "cue": "Policy chỉnh Classic vs Guest only trong secpol.msc",
    "anchor": "Network access: Sharing and security model for local accounts",
    "opts": {
      "A": "Network access: Sharing and security model for local accounts",
      "B": "Interactive logon: Do not require CTRL+ALT+DEL",
      "C": "Accounts: Limit local account use of blank passwords",
      "D": "Network security: LAN Manager authentication level"
    },
    "ans": "A",
    "explain": "Trong Lab Local Security Policy (mục 4 - Network Access, trang 19), chế độ Classic vs Guest only được cấu hình tại Local Policies → Security Options → 'Network access: Sharing and security model for local accounts'.",
    "tip": "Classic / Guest only = Network access: Sharing and security model for local accounts.",
    "isNew": true,
    "batch": "p3",
    "origId": 31,
    "sourceTag": "Mới thêm · Thực hành P3 #031"
  },
  {
    "id": 407,
    "topic": 3,
    "q": "Quyền User Rights 'Restore files and directories' (SeRestorePrivilege) cho phép thực hiện thao tác nào?",
    "hl": "Restore files and directories",
    "cue": "Quyền 'Restore files and directories' cho phép gì?",
    "anchor": "Ghi đè / khôi phục file & thiết lập chủ sở hữu khi restore, bỏ qua NTFS",
    "opts": {
      "A": "Chỉ đọc file để sao lưu, không được ghi",
      "B": "Ghi đè, khôi phục tập tin/thư mục từ bản sao lưu mà bỏ qua kiểm tra quyền NTFS",
      "C": "Tự động mở khóa tài khoản bị lockout",
      "D": "Đổi tên Domain Controller"
    },
    "ans": "B",
    "explain": "Slide 39 liệt kê cặp quyền đi đôi với nhau: 'Back up files and directories' (đọc bỏ qua NTFS để sao lưu) và 'Restore files and directories' (ghi/phục hồi bỏ qua NTFS từ bản sao lưu).",
    "tip": "Back up = đọc bỏ qua NTFS · Restore = ghi/khôi phục bỏ qua NTFS.",
    "isNew": true,
    "batch": "p3",
    "origId": 32,
    "sourceTag": "Mới thêm · Thực hành P3 #032"
  },
  {
    "id": 408,
    "topic": 3,
    "q": "Trên Windows Server, các tùy chọn 'Accounts: Rename administrator account' và 'Accounts: Rename guest account' thực tế nằm trong nhánh nào của secpol.msc?",
    "hl": "Rename administrator account",
    "cue": "Nhánh chuẩn của Rename administrator / guest account trong Windows",
    "anchor": "Local Policies → Security Options",
    "opts": {
      "A": "Account Policies → Password Policy",
      "B": "Local Policies → Audit Policy",
      "C": "Local Policies → Security Options",
      "D": "Account Policies → Account Lockout Policy"
    },
    "ans": "C",
    "explain": "Trong Windows thực tế, nhóm thiết lập mang tiền tố 'Accounts:' (Rename administrator/guest account, Guest account status...) nằm ở Local Policies → Security Options.",
    "tip": "Tiền tố 'Accounts:', 'Interactive logon:', 'Network access:' đều nằm ở Security Options!",
    "isNew": true,
    "batch": "p3",
    "origId": 33,
    "sourceTag": "Mới thêm · Thực hành P3 #033"
  },
  {
    "id": 409,
    "topic": 3,
    "q": "Policy nào trong Security Options giúp ẩn tên tài khoản vừa đăng nhập gần nhất trên màn hình đăng nhập Windows để tăng bảo mật?",
    "hl": "ẩn tên tài khoản vừa đăng nhập gần nhất",
    "cue": "Ẩn username đăng nhập gần nhất trên màn hình logon",
    "anchor": "Interactive logon: Don't display last signed-in (last user name)",
    "opts": {
      "A": "Interactive logon: Do not require CTRL+ALT+DEL",
      "B": "Interactive logon: Don't display last signed-in (Do not display last user name)",
      "C": "Accounts: Limit local account use of blank passwords",
      "D": "System objects: Require case insensitivity"
    },
    "ans": "B",
    "explain": "Bật 'Interactive logon: Don't display last signed-in' buộc người dùng phải gõ cả Username lẫn Password mỗi lần đăng nhập, tránh để lộ tên tài khoản quản trị cho người nhìn màn hình.",
    "tip": "Ẩn tên người đăng nhập trước = Don't display last signed-in / last user name.",
    "isNew": true,
    "batch": "p3",
    "origId": 34,
    "sourceTag": "Mới thêm · Thực hành P3 #034"
  },
  {
    "id": 410,
    "topic": 3,
    "q": "Lệnh CMD nào xem nhanh các thông số Password Policy và Lockout Policy đang có hiệu lực trên máy cục bộ?",
    "hl": "xem nhanh các thông số Password Policy",
    "cue": "CMD xem nhanh Password & Lockout Policy đang áp",
    "anchor": "net accounts",
    "opts": {
      "A": "net share",
      "B": "net accounts",
      "C": "net use",
      "D": "netdom query fsmo"
    },
    "ans": "B",
    "explain": "Chạy lệnh net accounts trong CMD hiển thị gọn Minimum/Maximum password age, Minimum password length, Length of password history, Lockout threshold/duration/observation window.",
    "tip": "Xem nhanh luật pass & lockout bằng CMD → gõ net accounts!",
    "isNew": true,
    "batch": "p3",
    "origId": 35,
    "sourceTag": "Mới thêm · Thực hành P3 #035"
  },
  {
    "id": 411,
    "topic": 3,
    "q": "User u1 nằm trong nhóm Remote Desktop Users (có quyền Allow log on through RDS), nhưng đồng thời thuộc nhóm bị gán 'Deny log on through Remote Desktop Services'. Khi u1 kết nối RDP thì kết quả là gì?",
    "hl": "Deny log on through Remote Desktop Services",
    "cue": "Vừa có Allow vừa bị Deny log on through RDS",
    "anchor": "Không kết nối RDP được vì Deny luôn thắng Allow",
    "opts": {
      "A": "Kết nối RDP thành công vì đã thuộc Remote Desktop Users",
      "B": "Không kết nối RDP được vì quyền Deny trong User Rights Assignment luôn thắng Allow",
      "C": "Chỉ kết nối được ở chế độ chỉ đọc",
      "D": "Tự động chuyển sang PowerShell Remoting"
    },
    "ans": "B",
    "explain": "Trong User Rights Assignment, mọi quyền Deny log on... (locally, through RDS, from network...) luôn phủ quyết quyền Allow tương ứng.",
    "tip": "Trong User Rights Assignment: hễ dính Deny log on là bị chặn ngay!",
    "isNew": true,
    "batch": "p3",
    "origId": 36,
    "sourceTag": "Mới thêm · Thực hành P3 #036"
  },
  {
    "id": 412,
    "topic": 3,
    "q": "Công cụ dòng lệnh tích hợp sẵn trên Windows dùng để xuất (/export) hoặc cấu hình (/configure) chính sách bảo mật từ file mẫu .inf là gì?",
    "hl": "file mẫu .inf",
    "cue": "Lệnh CMD export/configure Security Policy (.inf)",
    "anchor": "secedit",
    "opts": {
      "A": "secedit",
      "B": "gpresult",
      "C": "lusrmgr",
      "D": "takeown"
    },
    "ans": "A",
    "explain": "secedit.exe là công cụ dòng lệnh chuẩn của Windows để xuất cấu hình Local Security Policy ra file .inf (secedit /export /cfg ...) hoặc áp dụng/phân tích file mẫu bảo mật.",
    "tip": "Xuất/nhập Security Policy .inf = secedit; backup Local GPO = LGPO.exe.",
    "isNew": true,
    "batch": "p3",
    "origId": 37,
    "sourceTag": "Mới thêm · Thực hành P3 #037"
  },
  {
    "id": 413,
    "topic": 4,
    "q": "Ngoài C$, D$ và ADMIN$, slide bài giảng liệt kê thêm những Administrative Shares (Default Shares) mặc định nào khác của Windows?",
    "hl": "Administrative Shares",
    "cue": "Các Default/Admin Shares khác ngoài C$, ADMIN$ (Slide 46)",
    "anchor": "FAX$, IPC$, PRINT$",
    "opts": {
      "A": "FAX$, IPC$, PRINT$",
      "B": "HOME$, PROFILE$, DATA$",
      "C": "USER$, GROUP$, POLICY$",
      "D": "SMB$, NTFS$, QUOTA$"
    },
    "ans": "A",
    "explain": "Slide 46 liệt kê các Administrative/Default Shares ẩn mặc định của Windows: gốc ổ đĩa (C$, D$...), ADMIN$ (%Systemroot%), cùng FAX$, IPC$ (Inter-Process Communication) và PRINT$ (driver máy in).",
    "tip": "Nhớ bộ 3 thêm ở Slide 46: FAX$, IPC$, PRINT$.",
    "isNew": true,
    "batch": "p3",
    "origId": 38,
    "sourceTag": "Mới thêm · Thực hành P3 #038"
  },
  {
    "id": 414,
    "topic": 4,
    "q": "Trong Computer Management → Shared Folders, mục 'Shares' cung cấp thông tin nào?",
    "hl": "mục 'Shares'",
    "cue": "Mục 'Shares' trong Shared Folders cho biết gì?",
    "anchor": "Các thư mục đang chia sẻ & số lượng kết nối tới từng share",
    "opts": {
      "A": "Các thư mục đang chia sẻ và số lượng kết nối tới từng thư mục chia sẻ",
      "B": "Chi tiết từng file cụ thể đang bị mở khóa",
      "C": "Danh sách mật khẩu của user đang đăng nhập",
      "D": "Báo cáo dung lượng file trùng lặp trên ổ đĩa"
    },
    "ans": "A",
    "explain": "Slide 45 phân biệt rõ 3 mục trong Shared Folders: Shares (xem các thư mục đang share + số kết nối tới từng share), Sessions (máy nào đang kết nối), Open Files (tệp nào đang bị người dùng mạng mở).",
    "tip": "Shares = danh sách share + số kết nối · Sessions = máy đang nối · Open Files = file đang mở.",
    "isNew": true,
    "batch": "p3",
    "origId": 39,
    "sourceTag": "Mới thêm · Thực hành P3 #039"
  },
  {
    "id": 415,
    "topic": 4,
    "q": "Lệnh CMD nào ngắt (xóa) kết nối ổ đĩa mạng Y: đã được ánh xạ bằng Map Network Drive?",
    "hl": "ngắt (xóa) kết nối ổ đĩa mạng Y:",
    "cue": "Lệnh CMD ngắt ổ đĩa mạng Y:",
    "anchor": "net use Y: /delete",
    "opts": {
      "A": "net share Y: /delete",
      "B": "net use Y: /delete",
      "C": "del Y:",
      "D": "format Y:"
    },
    "ans": "B",
    "explain": "Lệnh net use Y: \\\\PC01\\Share dùng để map ổ đĩa mạng, còn muốn ngắt kết nối ổ mạng Y: ta chạy net use Y: /delete.",
    "tip": "Map = net use Y: \\\\... · Ngắt = net use Y: /delete.",
    "isNew": true,
    "batch": "p3",
    "origId": 40,
    "sourceTag": "Mới thêm · Thực hành P3 #040"
  },
  {
    "id": 416,
    "topic": 4,
    "q": "Trong lệnh map ổ đĩa mạng bằng CMD, tham số nào giúp Windows tự động kết nối lại ổ đĩa mạng đó sau khi khởi động lại máy?",
    "hl": "tự động kết nối lại",
    "cue": "Tham số net use giữ ổ đĩa mạng sau khi restart",
    "anchor": "/persistent:yes",
    "opts": {
      "A": "/auto:on",
      "B": "/persistent:yes",
      "C": "/save:true",
      "D": "/keep:all"
    },
    "ans": "B",
    "explain": "Thêm /persistent:yes vào lệnh net use (VD: net use Y: \\\\PC01\\Data /persistent:yes) tương đương tích ô 'Reconnect at logon' trên giao diện đồ họa.",
    "tip": "Giữ kết nối bền vững sau restart = /persistent:yes.",
    "isNew": true,
    "batch": "p3",
    "origId": 41,
    "sourceTag": "Mới thêm · Thực hành P3 #041"
  },
  {
    "id": 417,
    "topic": 4,
    "q": "Trong bài thực hành Windows Server 2008 R2 (Lab Share Permission), công cụ nào được mở để bật tính năng Access-based Enumeration (ABE) qua mục Advanced?",
    "hl": "Windows Server 2008 R2",
    "cue": "Lab 2008 R2: công cụ bật Access-based Enumeration (ABE)",
    "anchor": "Share and Storage Management",
    "opts": {
      "A": "Disk Management",
      "B": "Share and Storage Management",
      "C": "Local Security Policy",
      "D": "Event Viewer"
    },
    "ans": "B",
    "explain": "Trong Lab_BTHT (trang 27–28) trên Windows Server 2008 R2, để bật Access-based Enumeration cho một share, ta mở Administrative Tools → Share and Storage Management → Properties của share → Advanced → tích Enable access-based enumeration.",
    "tip": "Lab 2008 R2 bật ABE trong Share and Storage Management (Server mới hơn dùng Server Manager / PowerShell).",
    "isNew": true,
    "batch": "p3",
    "origId": 42,
    "sourceTag": "Mới thêm · Thực hành P3 #042"
  },
  {
    "id": 418,
    "topic": 4,
    "q": "Thư mục D:\\DuLieu được chia sẻ với 2 tên khác nhau: 'Xem' (Share: Everyone – Read) và 'Sua' (Share: KeToan – Change). NTFS của D:\\DuLieu cấp KeToan – Modify. User kt1 thuộc KeToan mở \\\\PC01\\Xem thì có quyền gì?",
    "hl": "\\\\PC01\\Xem",
    "cue": "1 folder share 2 tên (Xem=Read, Sua=Change) → vào qua \\\\PC01\\Xem?",
    "anchor": "Chỉ có quyền Read (theo đúng share name đang truy cập)",
    "opts": {
      "A": "Modify, vì kt1 cũng có quyền Change ở tên share 'Sua'",
      "B": "Chỉ có quyền Read, vì quyền Share áp riêng cho từng share name đang kết nối ('Xem')",
      "C": "Full Control",
      "D": "Không truy cập được vì trùng thư mục vật lý"
    },
    "ans": "B",
    "explain": "Mỗi share name trên cùng 1 thư mục vật lý mang bộ Share Permission độc lập. Khi kt1 truy cập qua \\\\PC01\\Xem (Share = Read) kết hợp NTFS Modify → quyền hiệu lực qua đường đó chỉ là Read!",
    "tip": "Đi qua cửa nào chịu khóa của cửa đó! Qua \\\\PC01\\Xem chỉ được Read.",
    "isNew": true,
    "batch": "p3",
    "origId": 43,
    "sourceTag": "Mới thêm · Thực hành P3 #043"
  },
  {
    "id": 419,
    "topic": 4,
    "q": "Thư mục share có Share permission: Everyone – Change; NTFS permission: u1 – Full Control. Khi u1 truy cập qua mạng, u1 có đổi được phân quyền NTFS của file bên trong không?",
    "hl": "đổi được phân quyền NTFS",
    "cue": "Share: Change + NTFS: Full Control → qua mạng đổi quyền được không?",
    "anchor": "KHÔNG (Share Change không có Change permissions → tối đa Change)",
    "opts": {
      "A": "Có, vì NTFS của u1 là Full Control",
      "B": "Không, vì qua mạng quyền Share chỉ là Change nên chặn thao tác đổi phân quyền và chiếm sở hữu",
      "C": "Có, nhưng chỉ khi dùng đường dẫn ẩn $",
      "D": "Không, u1 thậm chí không tạo được file mới"
    },
    "ans": "B",
    "explain": "Truy cập qua mạng phải đi qua cả 2 lớp Share và NTFS (lấy chặt hơn). Share 'Change' chỉ cho đọc/thêm/sửa/xóa chứ KHÔNG có Change permissions/Take ownership, nên dù NTFS là Full Control u1 vẫn không đổi được quyền qua mạng.",
    "tip": "Share Change + NTFS Full Control → qua mạng chỉ còn Change (không đổi quyền được)!",
    "isNew": true,
    "batch": "p3",
    "origId": 44,
    "sourceTag": "Mới thêm · Thực hành P3 #044"
  },
  {
    "id": 420,
    "topic": 4,
    "q": "Trên một thư mục share, Share permission cấp: nhóm G1 (Allow Full Control) và u1 (Deny Change). u1 thuộc nhóm G1. Khi u1 truy cập qua mạng, u1 có xóa/sửa được file không?",
    "hl": "Deny Change",
    "cue": "Share: G1 (Allow Full) + u1 (Deny Change) → qua mạng sửa/xóa được?",
    "anchor": "KHÔNG (Deny Change phủ quyết Allow trong cùng lớp Share)",
    "opts": {
      "A": "Có, vì G1 có Full Control rộng hơn",
      "B": "Không, vì Deny trong Share permission ưu tiên hơn Allow",
      "C": "Có, nếu NTFS cấp Full Control",
      "D": "Chỉ sửa được tên file, không xóa được"
    },
    "ans": "B",
    "explain": "Trong lớp Share permission, cũng giống NTFS cùng cấp, Deny luôn thắng Allow. Vì u1 bị Deny Change nên không thể thêm/sửa/xóa qua mạng dù thuộc G1 (Allow Full Control).",
    "tip": "Trong lớp Share: Allow cộng dồn, nhưng gặp Deny là bị chặn ngay!",
    "isNew": true,
    "batch": "p3",
    "origId": 45,
    "sourceTag": "Mới thêm · Thực hành P3 #045"
  },
  {
    "id": 421,
    "topic": 4,
    "q": "Share permission: Everyone – Read; NTFS permission: u1 – Write (không có Read). Khi u1 truy cập qua mạng thì kết quả là gì?",
    "hl": "Share: Everyone – Read; NTFS: u1 – Write",
    "cue": "Share: Read · NTFS: chỉ Write (không Read) → qua mạng?",
    "anchor": "Không đọc cũng không ghi được (giao của Read và Write = rỗng!)",
    "opts": {
      "A": "Có cả Read và Write",
      "B": "Chỉ có quyền Read",
      "C": "Chỉ có quyền Write",
      "D": "Không đọc và cũng không ghi được vì giao nhau giữa Share (chỉ Read) và NTFS (chỉ Write) là rỗng"
    },
    "ans": "D",
    "explain": "Qua mạng, một hành động chỉ thành công khi CẢ HAI lớp đều cho phép: muốn đọc thì NTFS thiếu Read; muốn ghi thì Share chỉ có Read (thiếu Change). Kết quả giao nhau là không làm được cả hai!",
    "tip": "Share ∩ NTFS = phần GIAO nhau! Read ∩ Write = không có gì chung!",
    "isNew": true,
    "batch": "p3",
    "origId": 46,
    "sourceTag": "Mới thêm · Thực hành P3 #046"
  },
  {
    "id": 422,
    "topic": 4,
    "q": "Cmdlet PowerShell nào liệt kê các phiên kết nối SMB đang hoạt động từ máy trạm tới File Server (tương đương mục Sessions)?",
    "hl": "phiên kết nối SMB đang hoạt động",
    "cue": "PowerShell xem các phiên SMB đang kết nối tới Server",
    "anchor": "Get-SmbSession",
    "opts": {
      "A": "Get-SmbShare",
      "B": "Get-SmbSession",
      "C": "Get-SmbMapping",
      "D": "Get-SmbConnection"
    },
    "ans": "B",
    "explain": "Trên File Server: Get-SmbSession liệt kê các phiên máy khách đang kết nối tới server (tương đương Shared Folders → Sessions); còn Get-SmbOpenFile liệt kê file đang mở.",
    "tip": "Server xem ai nối vào = Get-SmbSession · xem file đang mở = Get-SmbOpenFile.",
    "isNew": true,
    "batch": "p3",
    "origId": 47,
    "sourceTag": "Mới thêm · Thực hành P3 #047"
  },
  {
    "id": 423,
    "topic": 4,
    "q": "Cmdlet PowerShell nào xem danh sách phân quyền Share (Share ACL) của thư mục chia sẻ tên 'Data'?",
    "hl": "phân quyền Share",
    "cue": "PowerShell xem quyền Share của thư mục 'Data'",
    "anchor": "Get-SmbShareAccess -Name Data",
    "opts": {
      "A": "Get-Acl -Path D:\\Data",
      "B": "Get-SmbShareAccess -Name Data",
      "C": "Get-SmbOpenFile -Name Data",
      "D": "Test-SmbShare -Name Data"
    },
    "ans": "B",
    "explain": "Get-SmbShareAccess -Name Data hiển thị Share permission (Read/Change/Full); còn Get-Acl -Path D:\\Data hiển thị NTFS permission.",
    "tip": "Quyền Share = Get-SmbShareAccess · Quyền NTFS = Get-Acl / icacls.",
    "isNew": true,
    "batch": "p3",
    "origId": 48,
    "sourceTag": "Mới thêm · Thực hành P3 #048"
  },
  {
    "id": 424,
    "topic": 4,
    "q": "Lệnh CMD nào tạo chia sẻ tên 'Data' trỏ tới thư mục D:\\Data và cấp quyền Change cho nhóm KeToan?",
    "hl": "tạo chia sẻ tên 'Data'",
    "cue": "CMD tạo share Data=D:\\Data cấp Change cho KeToan",
    "anchor": "net share Data=D:\\Data /grant:KeToan,CHANGE",
    "opts": {
      "A": "net use Data=D:\\Data /grant:KeToan,CHANGE",
      "B": "net share Data=D:\\Data /grant:KeToan,CHANGE",
      "C": "net localgroup Data=D:\\Data /add:KeToan",
      "D": "icacls D:\\Data /share:KeToan,CHANGE"
    },
    "ans": "B",
    "explain": "Cú pháp CMD chuẩn để tạo share kèm phân quyền là: net share <TênShare>=<ĐườngDẫn> /grant:<UserHoặcGroup>,<READ|CHANGE|FULL>.",
    "tip": "Tạo share CMD: net share Tên=ĐườngDẫn /grant:Ai,CHANGE.",
    "isNew": true,
    "batch": "p3",
    "origId": 49,
    "sourceTag": "Mới thêm · Thực hành P3 #049"
  },
  {
    "id": 425,
    "topic": 5,
    "q": "Theo slide bài giảng, hai tài liệu đặc tả chính thức của Microsoft dành cho SMB 1.0 và SMB 2.x/3.x có ký hiệu lần lượt là gì?",
    "hl": "đặc tả chính thức",
    "cue": "2 đặc tả Microsoft cho SMB1 và SMB 2.x/3.x (Slide 49)",
    "anchor": "MS-SMB (SMB1) và MS-SMB2 (SMB 2.x & 3.x)",
    "opts": {
      "A": "MS-CIFS và MS-NTFS",
      "B": "MS-SMB (SMB1) và MS-SMB2 (SMB 2.x và 3.x)",
      "C": "RFC-445 và RFC-443",
      "D": "MS-NETBIOS và MS-QUIC"
    },
    "ans": "B",
    "explain": "Slide 49 nêu rõ 2 bộ đặc tả giao thức chính thức của Microsoft: MS-SMB (cho SMB 1.0) và MS-SMB2 (bao trùm cả SMB 2.x và SMB 3.x).",
    "tip": "Đặc tả chính thức: MS-SMB (SMB1) và MS-SMB2 (cho cả 2.x lẫn 3.x).",
    "isNew": true,
    "batch": "p3",
    "origId": 50,
    "sourceTag": "Mới thêm · Thực hành P3 #050"
  },
  {
    "id": 426,
    "topic": 5,
    "q": "Cổng mặc định của SMB Direct (RDMA - iWARP) theo slide bài giảng là bao nhiêu?",
    "hl": "SMB Direct (RDMA",
    "cue": "Cổng mặc định của SMB Direct (RDMA / iWARP)",
    "anchor": "5445",
    "opts": {
      "A": "445",
      "B": "443",
      "C": "5445",
      "D": "3389"
    },
    "ans": "C",
    "explain": "Slide 51 ghi rõ bảng cổng: TCP trực tiếp = 445, SMB over QUIC = UDP 443, còn SMB Direct (RDMA - iWARP) dùng cổng mặc định 5445 cho hiệu năng cao trong datacenter.",
    "tip": "3 cổng hiện đại (Slide 51): TCP 445 · QUIC UDP 443 · RDMA 5445!",
    "isNew": true,
    "batch": "p3",
    "origId": 51,
    "sourceTag": "Mới thêm · Thực hành P3 #051"
  },
  {
    "id": 427,
    "topic": 5,
    "q": "Theo slide bài giảng, từ phiên bản Windows Server nào cho phép SMB client kết nối qua cổng TCP tùy chỉnh (khác cổng mặc định 445)?",
    "hl": "cổng TCP tùy chỉnh",
    "cue": "Từ Windows Server nào hỗ trợ SMB qua cổng khác 445?",
    "anchor": "Windows Server 2025",
    "opts": {
      "A": "Windows Server 2008 R2",
      "B": "Windows Server 2012",
      "C": "Windows Server 2016",
      "D": "Windows Server 2025"
    },
    "ans": "D",
    "explain": "Slide 51 nêu rõ: từ Windows Server 2025, SMB client có thể kết nối qua cổng thay thế (alternative port) khác 445 nếu server được cấu hình lắng nghe trên cổng đó.",
    "tip": "Cổng SMB tùy chỉnh & nén LZ4 = dấu ấn của Windows Server 2025!",
    "isNew": true,
    "batch": "p3",
    "origId": 52,
    "sourceTag": "Mới thêm · Thực hành P3 #052"
  },
  {
    "id": 428,
    "topic": 5,
    "q": "Ở bước SESSION_SETUP trong môi trường Domain, khi nào SMB sẽ quay về dùng NTLM thay vì Kerberos?",
    "hl": "quay về dùng NTLM",
    "cue": "SESSION_SETUP quay về NTLM khi nào? (Slide 52)",
    "anchor": "Khi truy cập bằng địa chỉ IP, dùng tài khoản local hoặc không gọi được KDC",
    "opts": {
      "A": "Khi truy cập bằng tên máy đầy đủ (FQDN) trong domain",
      "B": "Khi truy cập bằng địa chỉ IP, dùng tài khoản cục bộ hoặc không liên hệ được KDC",
      "C": "Khi dùng SMB 3.1.1 trên Windows Server 2016 trở lên",
      "D": "Khi bật SMB Multichannel trên nhiều card mạng"
    },
    "ans": "B",
    "explain": "Slide 52 giải thích chi tiết: SPNEGO ưu tiên Kerberos khi truy cập bằng tên máy trong domain; hệ thống sẽ fallback về NTLM khi client gọi trực tiếp bằng địa chỉ IP (VD \\\\192.168.1.10\\share), dùng tài khoản cục bộ hoặc không liên lạc được KDC.",
    "tip": "Gõ tên máy (\\\\PC01\\share) → Kerberos · Gõ IP (\\\\192.168.1.10\\share) → NTLM!",
    "isNew": true,
    "batch": "p3",
    "origId": 53,
    "sourceTag": "Mới thêm · Thực hành P3 #053"
  },
  {
    "id": 429,
    "topic": 5,
    "q": "Cơ chế Oplocks và Leases trong SMB cho phép client cache dữ liệu cục bộ theo 3 loại quyền cache nào?",
    "hl": "3 loại quyền cache",
    "cue": "3 loại quyền cache của Oplocks/Leases (Slide 54)",
    "anchor": "Read, Write, Handle",
    "opts": {
      "A": "Read, Change, Full Control",
      "B": "Read, Write, Handle",
      "C": "Allow, Deny, Audit",
      "D": "Local, Site, Domain"
    },
    "ans": "B",
    "explain": "Slide 54 nêu rõ: Oplocks và Leases hỗ trợ 3 loại quyền cache cục bộ là Read (đọc), Write (ghi) và Handle (giữ mở handle). Khi client khác mở cùng file, server gửi 'break' để ghi trả cache về trước.",
    "tip": "3 quyền cache của Lease/Oplock = R-W-H (Read, Write, Handle).",
    "isNew": true,
    "batch": "p3",
    "origId": 54,
    "sourceTag": "Mới thêm · Thực hành P3 #054"
  },
  {
    "id": 430,
    "topic": 5,
    "q": "Điểm cải tiến giúp Lease (từ SMB 2.1) hiệu quả hơn Oplock truyền thống là gì?",
    "hl": "Lease",
    "cue": "Vì sao Lease (SMB 2.1) hiệu quả hơn Oplock? (Slide 54)",
    "anchor": "Lease gắn với File thay vì gắn với từng Handle",
    "opts": {
      "A": "Lease tắt hoàn toàn việc kiểm tra NTFS ACL",
      "B": "Lease gắn với file thay vì gắn với từng handle mở riêng lẻ",
      "C": "Lease chỉ chạy trên giao thức UDP",
      "D": "Lease nén dữ liệu bằng thuật toán LZ4"
    },
    "ans": "B",
    "explain": "Slide 54 nêu rõ: Oplock gắn với từng handle mở file nên cùng 1 client mở 2 handle vào 1 file vẫn có thể tự làm vỡ cache; còn Lease (từ SMB 2.1) gắn với đối tượng file nên linh hoạt và hiệu quả hơn nhiều.",
    "tip": "Oplock gắn Handle · Lease gắn File (hiệu quả hơn!).",
    "isNew": true,
    "batch": "p3",
    "origId": 55,
    "sourceTag": "Mới thêm · Thực hành P3 #055"
  },
  {
    "id": 431,
    "topic": 5,
    "q": "Điểm khác nhau cốt lõi giữa Durable Handle và Persistent Handle (SMB 3.0) là gì?",
    "hl": "Durable Handle và Persistent Handle",
    "cue": "Khác biệt Durable Handle vs Persistent Handle (Slide 55)",
    "anchor": "Durable giữ khi mạng chập chờn ngắn · Persistent giữ cả khi cluster failover",
    "opts": {
      "A": "Durable giữ file khi mạng chập chờn ngắn; Persistent giữ cả khi một node cluster chuyển đổi dự phòng (failover)",
      "B": "Durable chỉ có trên SMB 3.1.1; Persistent chỉ có trên SMB 1.0",
      "C": "Durable dùng cho Hyper-V cluster; Persistent chỉ dùng cho máy in",
      "D": "Hai cơ chế hoàn toàn giống nhau, chỉ khác tên gọi"
    },
    "ans": "A",
    "explain": "Slide 55 phân biệt rõ: Durable handle (từ SMB 2.0.2) chịu đứt mạng tạm thời ngắn; Persistent handle (SMB 3.0, đi kèm Continuous Availability) chịu được cả khi failover node trong cluster — là nền tảng Transparent Failover cho Hyper-V & SQL Server.",
    "tip": "Durable = chập chờn mạng ngắn · Persistent = chuyển node cluster (Transparent Failover).",
    "isNew": true,
    "batch": "p3",
    "origId": 56,
    "sourceTag": "Mới thêm · Thực hành P3 #056"
  },
  {
    "id": 432,
    "topic": 5,
    "q": "SMB Direct chạy trên công nghệ mạng nào để đạt độ trễ cực thấp và ít tốn CPU trong datacenter?",
    "hl": "SMB Direct",
    "cue": "SMB Direct chạy trên công nghệ nào? (Slide 56)",
    "anchor": "RDMA (iWARP, RoCE, InfiniBand)",
    "opts": {
      "A": "NetBIOS over TCP/IP (NBT)",
      "B": "RDMA (iWARP, RoCE, InfiniBand)",
      "C": "Dial-up PPP",
      "D": "Wi-Fi Direct"
    },
    "ans": "B",
    "explain": "Slide 56 nêu: SMB Direct chạy SMB trực tiếp trên RDMA (Remote Direct Memory Access: iWARP, RoCE, InfiniBand), truyền dữ liệu thẳng giữa bộ nhớ máy chủ nên độ trễ rất thấp và giải phóng CPU.",
    "tip": "SMB Direct = chạy trên RDMA (dùng cho Storage Spaces Direct & Hyper-V Live Migration).",
    "isNew": true,
    "batch": "p3",
    "origId": 57,
    "sourceTag": "Mới thêm · Thực hành P3 #057"
  },
  {
    "id": 433,
    "topic": 5,
    "q": "Mô hình Scale-Out File Server (SOFS) trong cụm máy chủ SMB có đặc điểm gì nổi bật?",
    "hl": "Scale-Out File Server (SOFS)",
    "cue": "Đặc điểm Scale-Out File Server (SOFS) (Slide 56)",
    "anchor": "Share chạy active-active đồng thời trên mọi node cluster (Hyper-V VHDX / SQL)",
    "opts": {
      "A": "Chỉ chạy trên 1 máy chủ đơn lẻ không cần cluster",
      "B": "Share hoạt động đồng thời trên mọi node cluster (active-active), chuyên cho dữ liệu ứng dụng như VHDX và SQL",
      "C": "Tự động chuyển mọi file sang định dạng FAT32",
      "D": "Thay thế hoàn toàn vai trò Domain Controller"
    },
    "ans": "B",
    "explain": "Slide 56 mô tả: Scale-Out File Server (SOFS) cho phép share chạy active-active song song trên tất cả node cluster, tối ưu lưu trữ file ứng dụng liên tục như máy ảo VHDX của Hyper-V và database SQL Server.",
    "tip": "SOFS = Active-Active mọi node cluster, chuyên trị Hyper-V VHDX & SQL.",
    "isNew": true,
    "batch": "p3",
    "origId": 58,
    "sourceTag": "Mới thêm · Thực hành P3 #058"
  },
  {
    "id": 434,
    "topic": 5,
    "q": "Về tính năng nén SMB (SMB Compression), Windows Server 2022 hỗ trợ XPRESS, XPRESS Huffman, LZNT1; đến Windows Server 2025 bổ sung thêm thuật toán nén nào?",
    "hl": "Windows Server 2025 bổ sung",
    "cue": "Thuật toán nén SMB mới trên Windows Server 2025 (Slide 56)",
    "anchor": "LZ4",
    "opts": {
      "A": "GZIP",
      "B": "LZ4",
      "C": "SHA-512",
      "D": "AES-256"
    },
    "ans": "B",
    "explain": "Slide 56 ghi rõ: Windows Server 2022 hỗ trợ nén SMB với XPRESS, XPRESS Huffman, LZNT1; sang Windows Server 2025 bổ sung thêm thuật toán nén siêu nhanh LZ4.",
    "tip": "Server 2022: XPRESS / Huffman / LZNT1 · Server 2025 thêm: LZ4!",
    "isNew": true,
    "batch": "p3",
    "origId": 59,
    "sourceTag": "Mới thêm · Thực hành P3 #059"
  },
  {
    "id": 435,
    "topic": 5,
    "q": "Thuật toán ký số (signing) được giới thiệu ở SMB 3.0 và thuật toán mã hóa cải tiến ở SMB 3.1.1 lần lượt là gì?",
    "hl": "SMB 3.0 và thuật toán mã hóa cải tiến ở SMB 3.1.1",
    "cue": "Signing ở SMB 3.0 & Encryption cải tiến ở SMB 3.1.1 (Slide 50)",
    "anchor": "AES-CMAC (SMB 3.0) và AES-128-GCM (SMB 3.1.1)",
    "opts": {
      "A": "MD5 và DES",
      "B": "AES-CMAC (SMB 3.0) và AES-128-GCM (SMB 3.1.1)",
      "C": "HMAC-SHA256 và RC4",
      "D": "SHA-1 và Triple-DES"
    },
    "ans": "B",
    "explain": "Slide 50 tóm tắt bảng nâng cấp bảo mật: SMB 2.0.2 ký HMAC-SHA256 → SMB 3.0 nâng lên ký AES-CMAC & mã hóa AES-128-CCM → SMB 3.1.1 nâng mã hóa lên AES-128-GCM (nhanh & an toàn hơn) cùng Pre-auth SHA-512.",
    "tip": "2.0.2: HMAC-SHA256 → 3.0: AES-CMAC + CCM → 3.1.1: AES-128-GCM + SHA-512.",
    "isNew": true,
    "batch": "p3",
    "origId": 60,
    "sourceTag": "Mới thêm · Thực hành P3 #060"
  },
  {
    "id": 436,
    "topic": 5,
    "q": "Những tính năng nào của Windows Server hoạt động dựa trên nền tảng giao thức SMB theo slide bài giảng?",
    "hl": "nền tảng giao thức SMB",
    "cue": "Tính năng Windows Server dựa trên SMB (Slide 48)",
    "anchor": "Share/Home Folder, SYSVOL/NETLOGON (GPO), DFS, Folder Redirection, Roaming Profile",
    "opts": {
      "A": "Chỉ dùng cho việc duyệt web HTTP và gửi email SMTP",
      "B": "Share permission, Home Folder, SYSVOL/NETLOGON (GPO), DFS, Folder Redirection và Roaming Profile",
      "C": "Chỉ dùng để cấp phát IP tự động thay cho DHCP",
      "D": "Chỉ dùng để phân giải tên miền thay cho DNS"
    },
    "ans": "B",
    "explain": "Slide 48 liệt kê SMB là xương sống của hầu hết dịch vụ tệp trên Windows Server: Share permission, Home Folder, SYSVOL/NETLOGON nhân bản GPO, DFS, Folder Redirection, Roaming Profile, cả Hyper-V/SQL trên file share.",
    "tip": "Mọi dịch vụ file/GPO/profile qua mạng Windows (SYSVOL, Homes, Roaming, DFS) đều chạy trên SMB!",
    "isNew": true,
    "batch": "p3",
    "origId": 61,
    "sourceTag": "Mới thêm · Thực hành P3 #061"
  },
  {
    "id": 437,
    "topic": 6,
    "q": "Theo slide NTFS Permission, trường 'Applies to' trong Advanced Security Settings cung cấp tổng cộng mấy phạm vi áp dụng quyền?",
    "hl": "trường 'Applies to'",
    "cue": "Trường 'Applies to' trong NTFS có mấy phạm vi? (Slide 61)",
    "anchor": "7 phạm vi (This folder only → Files only)",
    "opts": {
      "A": "3 phạm vi",
      "B": "5 phạm vi",
      "C": "7 phạm vi",
      "D": "14 phạm vi"
    },
    "ans": "C",
    "explain": "Slide 61 liệt kê đủ 7 phạm vi của trường Applies to: (1) This folder only; (2) This folder, subfolders and files; (3) This folder and subfolders; (4) This folder and files; (5) Subfolders and files only; (6) Subfolders only; (7) Files only.",
    "tip": "Nhớ con số: 7 phạm vi Applies to · 14 Special permissions.",
    "isNew": true,
    "batch": "p3",
    "origId": 62,
    "sourceTag": "Mới thêm · Thực hành P3 #062"
  },
  {
    "id": 438,
    "topic": 6,
    "q": "Theo slide NTFS Permission, khi so sánh quyền gán trực tiếp trên file và quyền gán trên thư mục chứa nó, quyền nào được ưu tiên hơn?",
    "hl": "quyền trên file",
    "cue": "So sánh quyền trên File vs quyền trên Thư mục cha (Slide 63)",
    "anchor": "Quyền trên File ưu tiên hơn (vì file có ACL riêng)",
    "opts": {
      "A": "Quyền trên thư mục luôn ghi đè mọi quyền gán trên file",
      "B": "Quyền trên file ưu tiên hơn quyền thư mục vì file có ACL riêng (explicit)",
      "C": "Hai quyền cộng gộp bất kể Allow hay Deny",
      "D": "Windows bỏ qua ACL của file nếu file nhỏ hơn 1 MB"
    },
    "ans": "B",
    "explain": "Slide 63 nhấn mạnh: 'Quyền trên file ưu tiên hơn quyền thư mục (file có ACL riêng)' — phù hợp với tháp ưu tiên Explicit trên file > Inherited từ thư mục cha.",
    "tip": "File có ACL riêng nên quyền gán trực tiếp trên file thắng quyền kế thừa từ thư mục!",
    "isNew": true,
    "batch": "p3",
    "origId": 63,
    "sourceTag": "Mới thêm · Thực hành P3 #063"
  },
  {
    "id": 439,
    "topic": 6,
    "q": "Khi một user rời công ty và tài khoản bị xóa để lại thư mục dữ liệu mà không ai truy cập được, Administrator cứu dữ liệu bằng cách nào theo slide?",
    "hl": "Administrator cứu dữ liệu",
    "cue": "Cách Admin cứu dữ liệu NTFS khi user bị xóa / không ai vào được (Slide 67)",
    "anchor": "Take ownership (Admin luôn có quyền chiếm sở hữu mọi đối tượng)",
    "opts": {
      "A": "Format ổ đĩa sang FAT32 rồi copy lại",
      "B": "Thực hiện Take ownership (Admin luôn có quyền chiếm sở hữu), sau đó tự cấp lại quyền NTFS",
      "C": "Tạo lại user có cùng tên để tự lấy lại quyền cũ",
      "D": "Chạy gpupdate /force để xóa DACL"
    },
    "ans": "B",
    "explain": "Slide 60 & 67 nhấn mạnh: nhóm Administrators luôn có đặc quyền Take ownership (SeTakeOwnershipPrivilege) với mọi đối tượng NTFS. Chiếm làm Owner xong thì Owner luôn được phép sửa DACL để đọc/cứu dữ liệu!",
    "tip": "Cứu dữ liệu bị khóa kín NTFS: Admin → Take ownership → tự cấp quyền!",
    "isNew": true,
    "batch": "p3",
    "origId": 64,
    "sourceTag": "Mới thêm · Thực hành P3 #064"
  },
  {
    "id": 440,
    "topic": 6,
    "q": "Theo bảng Copy/Move ở slide 66, khi Move một thư mục trong CÙNG volume bằng Windows Explorer, ngoài việc giữ nguyên quyền gán trực tiếp (explicit) thì quyền kế thừa (inherited) có thể thay đổi thế nào?",
    "hl": "Windows Explorer",
    "cue": "Move cùng volume bằng Explorer: Explicit & Inherited ra sao? (Slide 66)",
    "anchor": "Giữ nguyên quyền Explicit · Quyền kế thừa có thể cập nhật theo đích",
    "opts": {
      "A": "Giữ nguyên quyền gán trực tiếp (explicit), còn quyền kế thừa có thể thay đổi theo thư mục đích (khi dùng Explorer)",
      "B": "Xóa sạch cả quyền explicit lẫn quyền kế thừa",
      "C": "Biến mọi quyền thành Null DACL",
      "D": "Chuyển Owner sang nhóm Everyone"
    },
    "ans": "A",
    "explain": "Slide 66 ghi chú rất chính xác hành vi của Windows Explorer hiện đại: Move cùng volume giữ nguyên các quyền gán trực tiếp (explicit), trong khi các ACE kế thừa (inherited) có thể được Explorer tính lại theo thư mục đích.",
    "tip": "Move cùng volume: Explicit GIỮ NGUYÊN (Explorer có thể cập nhật lại phần Inherited theo đích).",
    "isNew": true,
    "batch": "p3",
    "origId": 65,
    "sourceTag": "Mới thêm · Thực hành P3 #065"
  },
  {
    "id": 441,
    "topic": 6,
    "q": "Theo bảng Basic Permission ở slide 59, quyền cơ bản 'Write' trên một THƯ MỤC cho phép user làm gì?",
    "hl": "'Write' trên một THƯ MỤC",
    "cue": "Quyền Basic 'Write' trên Thư mục cho phép gì? (Slide 59)",
    "anchor": "Tạo file/thư mục con mới và ghi thuộc tính (chưa có Read hay Delete)",
    "opts": {
      "A": "Đọc, chạy chương trình và xóa mọi file bên trong",
      "B": "Tạo file/thư mục con và ghi thuộc tính",
      "C": "Thay đổi phân quyền và chiếm quyền sở hữu",
      "D": "Chỉ xem danh sách tên file bên trong"
    },
    "ans": "B",
    "explain": "Slide 59 định nghĩa: Basic 'Write' trên thư mục cho phép tạo file/thư mục con và ghi thuộc tính; còn 'Write' trên file cho phép ghi đè dữ liệu và ghi thuộc tính (chưa bao gồm quyền đọc hay xóa).",
    "tip": "Write trên thư mục = tạo mới & ghi thuộc tính (muốn xóa phải có Modify/Delete).",
    "isNew": true,
    "batch": "p3",
    "origId": 66,
    "sourceTag": "Mới thêm · Thực hành P3 #066"
  },
  {
    "id": 442,
    "topic": 6,
    "q": "User u1 chỉ được cấp 'Read & Execute' và 'Write' trên thư mục D:\\DuAn (KHÔNG cấp Modify). Hỏi u1 có thể XÓA một file cũ nằm trong D:\\DuAn không?",
    "hl": "KHÔNG cấp Modify",
    "cue": "Chỉ có Read & Execute + Write (không Modify) → xóa file được không?",
    "anchor": "KHÔNG (phải có thêm Delete — tức tổ hợp Modify)",
    "opts": {
      "A": "Có, vì Write đã bao gồm quyền xóa mọi file",
      "B": "Không, vì tổ hợp Read & Execute + Write chưa có quyền Delete (muốn xóa cần Modify hoặc quyền Delete)",
      "C": "Có, nếu truy cập qua mạng",
      "D": "Có, nếu tắt kế thừa"
    },
    "ans": "B",
    "explain": "Theo công thức chuẩn: Modify = Read & Execute + Write + Delete. Do đó nếu chỉ cấp Read & Execute + Write thì user xem/tạo/ghi được nhưng KHÔNG xóa được file (rất hay dùng để chống xóa nhầm!).",
    "tip": "Nhớ công thức: Modify = R&E + Write + Delete → thiếu Delete là KHÔNG xóa được!",
    "isNew": true,
    "batch": "p3",
    "origId": 67,
    "sourceTag": "Mới thêm · Thực hành P3 #067"
  },
  {
    "id": 443,
    "topic": 6,
    "q": "User U1 thuộc nhóm G1 (Allow Modify) và nhóm G2 (Deny Write) cùng được gán trực tiếp trên thư mục DATA. Kết quả quyền hiệu lực của U1 trên DATA là gì?",
    "hl": "Allow Modify",
    "cue": "DATA: G1 (Allow Modify) + G2 (Deny Write) → U1 làm được gì?",
    "anchor": "Đọc/chạy được nhưng KHÔNG ghi hay tạo mới được (Deny Write phủ quyết phần Write)",
    "opts": {
      "A": "Bị chặn hoàn toàn, không thể đọc file nào",
      "B": "Vẫn có toàn bộ quyền Modify vì Modify mạnh hơn Write",
      "C": "Đọc và chạy được file, nhưng không thể tạo mới hay ghi sửa dữ liệu (Deny Write phủ quyết phần Write)",
      "D": "Chỉ ghi được, không đọc được"
    },
    "ans": "C",
    "explain": "Deny chỉ phủ quyết đúng những special permission bị tích Deny (ở đây là Write) cùng cấp. Các quyền đọc/chạy (Read & Execute) không bị Deny nên U1 vẫn đọc được nhưng không ghi/tạo file được.",
    "tip": "Deny Write chỉ cắt phần Write; các quyền Read không bị Deny vẫn giữ nguyên!",
    "isNew": true,
    "batch": "p3",
    "origId": 68,
    "sourceTag": "Mới thêm · Thực hành P3 #068"
  },
  {
    "id": 444,
    "topic": 6,
    "q": "Vì sao trong Windows mặc định, một user không có quyền xem thư mục cha C:\\Cha vẫn có thể truy cập thẳng vào thư mục con C:\\Cha\\Con (nơi user có quyền Read) nếu gõ đúng đường dẫn?",
    "hl": "không có quyền xem thư mục cha",
    "cue": "Không có quyền trên C:\\Cha vẫn vào thẳng C:\\Cha\\Con nhờ gì?",
    "anchor": "Quyền hệ thống 'Bypass traverse checking' (mặc định cấp cho Everyone)",
    "opts": {
      "A": "Nhờ đặc quyền 'Bypass traverse checking' mặc định cấp cho Everyone",
      "B": "Vì NTFS không kiểm tra quyền ở thư mục cha",
      "C": "Vì quyền trên thư mục con tự động mở khóa thư mục cha",
      "D": "Vì Windows tự bật chế độ Guest only"
    },
    "ans": "A",
    "explain": "Mặc định Windows cấp User Right 'Bypass traverse checking' cho Everyone (Users, Authenticated Users...), cho phép đi xuyên qua các thư mục trung gian không có quyền List/Traverse nếu biết chính xác đường dẫn đến đích.",
    "tip": "Đi tắt xuyên thư mục cha không có quyền = nhờ 'Bypass traverse checking'!",
    "isNew": true,
    "batch": "p3",
    "origId": 69,
    "sourceTag": "Mới thêm · Thực hành P3 #069"
  },
  {
    "id": 445,
    "topic": 6,
    "q": "Một quản trị viên bấm Disable inheritance trên D:\\Mat rồi chọn 'Remove all inherited permissions' và bấm OK ngay khi danh sách quyền đang trống (chưa thêm ai). Kết quả tạo ra loại DACL nào?",
    "hl": "Remove all inherited permissions",
    "cue": "Disable inheritance → Remove hết & chưa thêm ai → loại DACL gì?",
    "anchor": "Empty DACL (không ai truy cập được, trừ Owner/Admin sửa lại)",
    "opts": {
      "A": "Null DACL (mọi người có toàn quyền)",
      "B": "Empty DACL (không ai truy cập được, nhưng Owner vẫn sửa lại được DACL)",
      "C": "Default DACL (Everyone – Read)",
      "D": "SACL (tự bật Audit toàn bộ)"
    },
    "ans": "B",
    "explain": "Xóa hết mọi ACE khiến đối tượng có một DACL rỗng (Empty DACL): không một ai được cấp quyền truy cập, nhưng Owner (hoặc Admin sau khi Take ownership) vẫn có thể mở tab Security để cấp lại quyền.",
    "tip": "0 ACE = Empty DACL (khóa kín, trừ Owner) ≠ Null DACL (mở toang cho tất cả!).",
    "isNew": true,
    "batch": "p3",
    "origId": 70,
    "sourceTag": "Mới thêm · Thực hành P3 #070"
  },
  {
    "id": 446,
    "topic": 6,
    "q": "Trong lệnh icacls, sự khác nhau giữa '/grant' và '/grant:r' là gì?",
    "hl": "/grant:r",
    "cue": "icacls: khác biệt giữa /grant và /grant:r",
    "anchor": "/grant cộng thêm quyền · /grant:r THAY THẾ quyền explicit cũ của user/group đó",
    "opts": {
      "A": "/grant cộng thêm quyền mới; /grant:r thay thế (replace) các quyền explicit trước đó của cùng user/group",
      "B": "/grant chỉ áp cho file; /grant:r chỉ áp cho thư mục",
      "C": "/grant:r dùng để xóa sạch toàn bộ ACL",
      "D": "Hai tham số hoàn toàn giống nhau"
    },
    "ans": "A",
    "explain": "Trong icacls: /grant User:R sẽ thêm quyền mới (giữ nguyên quyền explicit cũ nếu có), còn /grant:r User:R (r = replace) sẽ thay thế toàn bộ quyền explicit hiện có của User đó bằng đúng quyền mới chỉ định.",
    "tip": "Chữ :r trong /grant:r = Replace (thay thế quyền explicit cũ)!",
    "isNew": true,
    "batch": "p3",
    "origId": 71,
    "sourceTag": "Mới thêm · Thực hành P3 #071"
  },
  {
    "id": 447,
    "topic": 6,
    "q": "Lệnh icacls nào loại bỏ hoàn toàn các quyền kế thừa (tương đương Disable inheritance → Remove all inherited permissions)?",
    "hl": "loại bỏ hoàn toàn các quyền kế thừa",
    "cue": "icacls tắt kế thừa VÀ XÓA SẠCH quyền kế thừa (Remove)",
    "anchor": "icacls D:\\Data /inheritance:r",
    "opts": {
      "A": "icacls D:\\Data /inheritance:e",
      "B": "icacls D:\\Data /inheritance:d",
      "C": "icacls D:\\Data /inheritance:r",
      "D": "icacls D:\\Data /reset"
    },
    "ans": "C",
    "explain": "3 chế độ /inheritance của icacls rất dễ nhớ theo chữ cái đầu: :e = Enable (bật lại kế thừa), :d = Disable + Convert (tắt & chuyển sang explicit), :r = Remove (tắt & xóa sạch quyền kế thừa).",
    "tip": "icacls /inheritance → :e (Enable) · :d (Disable+Convert) · :r (Remove)!",
    "isNew": true,
    "batch": "p3",
    "origId": 72,
    "sourceTag": "Mới thêm · Thực hành P3 #072"
  },
  {
    "id": 448,
    "topic": 6,
    "q": "Lệnh icacls nào sao lưu (backup) toàn bộ phân quyền NTFS của cây thư mục D:\\Data ra tệp acl_backup.txt để khôi phục khi cần?",
    "hl": "sao lưu (backup) toàn bộ phân quyền NTFS",
    "cue": "Lệnh icacls sao lưu toàn bộ ACL của cây thư mục",
    "anchor": "icacls D:\\Data /save acl_backup.txt /t",
    "opts": {
      "A": "icacls D:\\Data /export acl_backup.txt",
      "B": "icacls D:\\Data /save acl_backup.txt /t",
      "C": "icacls D:\\Data /backup acl_backup.txt /r",
      "D": "robocopy D:\\Data acl_backup.txt /ACL"
    },
    "ans": "B",
    "explain": "Lệnh icacls D:\\Data /save acl_backup.txt /t lưu toàn bộ danh sách ACL của D:\\Data và các mục con (/t) ra file văn bản; sau này phục hồi bằng icacls D:\\ /restore acl_backup.txt.",
    "tip": "Sao lưu ACL = /save ... /t · Khôi phục = /restore.",
    "isNew": true,
    "batch": "p3",
    "origId": 73,
    "sourceTag": "Mới thêm · Thực hành P3 #073"
  },
  {
    "id": 449,
    "topic": 6,
    "q": "Lệnh icacls nào gỡ bỏ toàn bộ các mục quyền Allow (grant) của user u1 trên thư mục D:\\Data mà giữ nguyên các mục Deny nếu có?",
    "hl": "gỡ bỏ toàn bộ các mục quyền Allow",
    "cue": "icacls xóa riêng các ACE Allow của u1",
    "anchor": "icacls D:\\Data /remove:g u1",
    "opts": {
      "A": "icacls D:\\Data /remove:g u1",
      "B": "icacls D:\\Data /remove:d u1",
      "C": "icacls D:\\Data /deny u1:F",
      "D": "icacls D:\\Data /grant:r u1:N"
    },
    "ans": "A",
    "explain": "Trong icacls: /remove:g (grant) chỉ gỡ các ACE Allow của danh tính chỉ định, /remove:d (deny) chỉ gỡ các ACE Deny, còn /remove (không hậu tố) gỡ cả hai.",
    "tip": "/remove:g = gỡ Grant (Allow) · /remove:d = gỡ Deny.",
    "isNew": true,
    "batch": "p3",
    "origId": 74,
    "sourceTag": "Mới thêm · Thực hành P3 #074"
  },
  {
    "id": 450,
    "topic": 7,
    "q": "Thư mục D:\\BaoCao đã áp Active File Screen chặn tất cả file *.exe. Bây giờ muốn riêng thư mục con D:\\BaoCao\\Tools ĐƯỢC PHÉP lưu file *.exe, ta dùng tính năng nào trong FSRM?",
    "hl": "riêng thư mục con D:\\BaoCao\\Tools ĐƯỢC PHÉP",
    "cue": "Chặn *.exe ở cha nhưng mở ngoại lệ cho thư mục con (FSRM)",
    "anchor": "File Screen Exception",
    "opts": {
      "A": "Passive Screening",
      "B": "File Screen Exception",
      "C": "Auto apply quota",
      "D": "Quota Entries"
    },
    "ans": "B",
    "explain": "File Screen Exception (Ngoại lệ sàng lọc tập tin) được tạo trên thư mục con để ghi đè quy tắc File Screen đang kế thừa từ thư mục cha, cho phép lưu riêng một nhóm đuôi file bị chặn ở cha.",
    "tip": "Cha cấm đuôi file, muốn mở ngoại lệ cho thư mục con → File Screen Exception!",
    "isNew": true,
    "batch": "p3",
    "origId": 75,
    "sourceTag": "Mới thêm · Thực hành P3 #075"
  },
  {
    "id": 451,
    "topic": 7,
    "q": "Lệnh PowerShell nào tạo File Screen Exception cho phép lưu các file thuộc nhóm 'Executable Files' bên trong thư mục con D:\\BaoCao\\Tools?",
    "hl": "tạo File Screen Exception",
    "cue": "PowerShell tạo ngoại lệ File Screen cho D:\\BaoCao\\Tools",
    "anchor": "New-FsrmFileScreenException -Path 'D:\\BaoCao\\Tools' -IncludeGroup 'Executable Files'",
    "opts": {
      "A": "New-FsrmFileScreen -Path \"D:\\BaoCao\\Tools\" -ExcludeGroup \"Executable Files\"",
      "B": "New-FsrmFileScreenException -Path \"D:\\BaoCao\\Tools\" -IncludeGroup \"Executable Files\"",
      "C": "Remove-FsrmFileGroup -Name \"Executable Files\"",
      "D": "Set-FsrmQuota -Path \"D:\\BaoCao\\Tools\" -AllowExe"
    },
    "ans": "B",
    "explain": "Cmdlet New-FsrmFileScreenException khai báo đường dẫn thư mục con (-Path) và các nhóm file được miễn chặn (-IncludeGroup).",
    "tip": "Tạo ngoại lệ chặn file bằng PowerShell: New-FsrmFileScreenException.",
    "isNew": true,
    "batch": "p3",
    "origId": 76,
    "sourceTag": "Mới thêm · Thực hành P3 #076"
  },
  {
    "id": 452,
    "topic": 7,
    "q": "Khi tạo một Quota mới trong FSRM từ Quota Template, chọn 'Derive properties from this quota template (recommended)' có lợi ích gì so với 'Define custom quota properties'?",
    "hl": "Derive properties from this quota template",
    "cue": "Lợi ích của 'Derive properties from this quota template'",
    "anchor": "Liên kết với Template — sau sửa Template có thể đẩy cập nhật đồng loạt xuống các quota",
    "opts": {
      "A": "Liên kết quota với Template để khi chỉnh sửa Template có thể cập nhật đồng loạt cho mọi quota liên quan",
      "B": "Tự động chuyển sang NTFS Disk Quota",
      "C": "Tự động mở rộng dung lượng ổ cứng vật lý",
      "D": "Cho phép bỏ qua hoàn toàn giới hạn dung lượng"
    },
    "ans": "A",
    "explain": "Khi chọn Derive properties from template, FSRM ghi nhận mối liên kết giữa quota và template; sau này chỉ cần sửa Template 1 lần rồi chọn áp dụng xuống tất cả các quota kế thừa từ nó.",
    "tip": "Derive from template = liên kết sống với mẫu, sửa 1 chỗ cập nhật cả loạt!",
    "isNew": true,
    "batch": "p3",
    "origId": 77,
    "sourceTag": "Mới thêm · Thực hành P3 #077"
  },
  {
    "id": 453,
    "topic": 7,
    "q": "Cmdlet PowerShell nào chỉnh sửa dung lượng giới hạn của một FSRM Quota đã tồn tại trên thư mục D:\\Data thành 2 GB?",
    "hl": "chỉnh sửa dung lượng giới hạn của một FSRM Quota đã tồn tại",
    "cue": "PowerShell sửa giới hạn của FSRM Quota đã có",
    "anchor": "Set-FsrmQuota -Path 'D:\\Data' -Size 2GB",
    "opts": {
      "A": "New-FsrmQuota -Path \"D:\\Data\" -Size 2GB",
      "B": "Set-FsrmQuota -Path \"D:\\Data\" -Size 2GB",
      "C": "Get-FsrmQuota -Path \"D:\\Data\" -Size 2GB",
      "D": "Add-FsrmQuota -Path \"D:\\Data\" -Size 2GB"
    },
    "ans": "B",
    "explain": "Theo quy ước PowerShell chuẩn: New-FsrmQuota tạo mới, Get-FsrmQuota xem, còn Set-FsrmQuota sửa đổi thuộc tính (như -Size, -SoftLimit, -Threshold) của quota đã tồn tại.",
    "tip": "Tạo = New- · Xem = Get- · Sửa = Set- · Xóa = Remove-.",
    "isNew": true,
    "batch": "p3",
    "origId": 78,
    "sourceTag": "Mới thêm · Thực hành P3 #078"
  },
  {
    "id": 454,
    "topic": 7,
    "q": "Trong FSRM Storage Reports, muốn thống kê dung lượng các loại file theo nhóm định dạng (như Video, Audio, Executable...) đang chiếm chỗ trên server, ta chọn loại báo cáo nào?",
    "hl": "theo nhóm định dạng",
    "cue": "Báo cáo FSRM thống kê dung lượng theo nhóm định dạng file",
    "anchor": "Files by File Group",
    "opts": {
      "A": "Duplicate Files",
      "B": "Files by File Group",
      "C": "Least Recently Accessed",
      "D": "Quota Usage"
    },
    "ans": "B",
    "explain": "Báo cáo 'Files by File Group' phân loại tổng dung lượng theo từng File Group (Audio/Video, Backup, Office, Executable...), giúp admin nhìn ra ngay loại file nào đang ngốn đĩa nhất.",
    "tip": "Theo nhóm đuôi file = Files by File Group · Theo chủ sở hữu = Files by Owner.",
    "isNew": true,
    "batch": "p3",
    "origId": 79,
    "sourceTag": "Mới thêm · Thực hành P3 #079"
  },
  {
    "id": 455,
    "topic": 7,
    "q": "Trong FSRM Storage Reports, báo cáo 'Files by Owner' giúp quản trị viên xác định điều gì?",
    "hl": "Files by Owner",
    "cue": "Báo cáo FSRM 'Files by Owner' liệt kê gì?",
    "anchor": "Danh sách file và dung lượng chiếm dụng phân theo từng chủ sở hữu (user)",
    "opts": {
      "A": "Danh sách file và dung lượng chiếm dụng phân theo từng người sở hữu (Owner)",
      "B": "Các file bị virus mã hóa",
      "C": "Các thư mục chưa bật chia sẻ SMB",
      "D": "Danh sách các tài khoản đang bị khóa lockout"
    },
    "ans": "A",
    "explain": "Báo cáo 'Files by Owner' gom các tập tin theo tài khoản sở hữu (Owner) để biết chính xác nhân viên nào đang lưu nhiều dữ liệu nhất trong thư mục được quét.",
    "tip": "Files by Owner = soi xem AI đang chiếm nhiều dung lượng nhất.",
    "isNew": true,
    "batch": "p3",
    "origId": 80,
    "sourceTag": "Mới thêm · Thực hành P3 #080"
  },
  {
    "id": 456,
    "topic": 7,
    "q": "Trong cấu hình thông báo của FSRM File Screening, biến [Source File Path] tự động thay bằng thông tin nào?",
    "hl": "[Source File Path]",
    "cue": "Biến [Source File Path] trong cảnh báo File Screening",
    "anchor": "Đường dẫn đầy đủ của tập tin vi phạm vừa bị user cố lưu",
    "opts": {
      "A": "Địa chỉ IP của SMTP server",
      "B": "Đường dẫn đầy đủ của tập tin bị chặn/vi phạm mà user vừa cố ghi",
      "C": "Tỷ lệ phần trăm dung lượng ổ cứng còn trống",
      "D": "Tên miền Active Directory"
    },
    "ans": "B",
    "explain": "Trong email/event log của File Screening, [Source File Path] hiển thị đường dẫn đầy đủ đến tập tin vi phạm (VD D:\\BaoCao\\virus.exe) kết hợp với [Source Io Owner] để truy vết ngay lập tức.",
    "tip": "[Source Io Owner] = ai làm · [Source File Path] = file nào vi phạm.",
    "isNew": true,
    "batch": "p3",
    "origId": 81,
    "sourceTag": "Mới thêm · Thực hành P3 #081"
  },
  {
    "id": 457,
    "topic": 7,
    "q": "Trong bài Lab FSRM (trang 40–46), quản trị viên đặt Hard quota 5 MB cho thư mục 'BAO CAO' và chặn *.exe. Khi user chép 1 file ảnh 6 MB vào 'BAO CAO' thì kết quả là gì?",
    "hl": "Hard quota 5 MB",
    "cue": "Lab FSRM: Hard quota 5 MB, chép file ảnh 6 MB vào 'BAO CAO'",
    "anchor": "Bị chặn báo không đủ dung lượng (Not enough space)",
    "opts": {
      "A": "Chép thành công vì file ảnh không phải đuôi *.exe",
      "B": "Bị chặn với thông báo không đủ dung lượng (Hard quota 5 MB không cho ghi vượt)",
      "C": "Hệ thống tự nén file xuống còn 5 MB rồi lưu",
      "D": "Cho lưu tạm rồi xóa sau 24 giờ"
    },
    "ans": "B",
    "explain": "File ảnh không vi phạm File Screen (*.exe) nhưng dung lượng 6 MB vượt mức Hard quota 5 MB nên FSRM chặn cứng và Windows báo 'There is not enough space on ...'.",
    "tip": "Một file vào được thư mục phải qua CẢ HAI cửa: đủ Quota VÀ không dính File Screen!",
    "isNew": true,
    "batch": "p3",
    "origId": 82,
    "sourceTag": "Mới thêm · Thực hành P3 #082"
  },
  {
    "id": 458,
    "topic": 7,
    "q": "User A có một tập tin 500 MB trên ổ NTFS bật nén (NTFS Compression) nên thực tế chỉ chiếm 300 MB trên đĩa. Hệ thống NTFS Disk Quota sẽ tính dung lượng file này cho user A là bao nhiêu?",
    "hl": "bật nén (NTFS Compression)",
    "cue": "NTFS Disk Quota tính file nén 500 MB (chiếm 300 MB đĩa) là bao nhiêu?",
    "anchor": "500 MB (tính theo kích thước KHÔNG nén!)",
    "opts": {
      "A": "300 MB (kích thước sau khi nén trên đĩa)",
      "B": "500 MB (kích thước logic ban đầu chưa nén)",
      "C": "0 MB vì file nén được miễn tính quota",
      "D": "800 MB (tổng cả hai)"
    },
    "ans": "B",
    "explain": "Một quy tắc chuẩn nổi tiếng của Microsoft NTFS Disk Quota: dung lượng quota luôn tính theo kích thước KHÔNG nén (uncompressed size = 500 MB) để user không thể lạm dụng nén nhằm vượt giới hạn.",
    "tip": "Bẫy chuẩn Microsoft: NTFS Disk Quota tính theo kích thước CHƯA NÉN (500 MB)!",
    "isNew": true,
    "batch": "p3",
    "origId": 83,
    "sourceTag": "Mới thêm · Thực hành P3 #083"
  },
  {
    "id": 459,
    "topic": 7,
    "q": "Trong NTFS Disk Quota, khi user A vượt quá 'Warning level' (ví dụ 800 MB) nhưng CHƯA chạm 'Quota limit' (1 GB) ở chế độ Hard (Deny disk space), điều gì xảy ra?",
    "hl": "vượt quá 'Warning level'",
    "cue": "NTFS Disk Quota: vượt Warning level nhưng chưa tới Limit",
    "anchor": "Vẫn lưu thêm dữ liệu bình thường · Ghi Event log cảnh báo (nếu bật)",
    "opts": {
      "A": "User A bị chặn ngay không lưu thêm được gì",
      "B": "User A vẫn lưu được dữ liệu bình thường; hệ thống ghi Event log cảnh báo nếu tùy chọn log được bật",
      "C": "Hệ thống tự xóa bớt file cũ của A về dưới 800 MB",
      "D": "Tài khoản A bị khóa lockout"
    },
    "ans": "B",
    "explain": "Warning level chỉ là mốc cảnh báo (ghi Event Log khi tích 'Log event when a user exceeds their warning level'); hệ thống chỉ chặn ghi khi vượt Quota limit và có tích 'Deny disk space...'.",
    "tip": "Warning level = nhắc nhở/ghi log · Limit + Deny = mới chặn ghi!",
    "isNew": true,
    "batch": "p3",
    "origId": 84,
    "sourceTag": "Mới thêm · Thực hành P3 #084"
  },
  {
    "id": 460,
    "topic": 7,
    "q": "Theo mặc định khi bật NTFS Disk Quota trên một ổ đĩa, nhóm tài khoản nào KHÔNG bị áp giới hạn dung lượng (No Limit)?",
    "hl": "KHÔNG bị áp giới hạn dung lượng",
    "cue": "Mặc định ai KHÔNG bị giới hạn bởi NTFS Disk Quota?",
    "anchor": "Nhóm Administrators (tài khoản Built-in Administrator)",
    "opts": {
      "A": "Nhóm Users",
      "B": "Nhóm Everyone",
      "C": "Nhóm Administrators",
      "D": "Nhóm Guests"
    },
    "ans": "C",
    "explain": "Theo mặc định, NTFS Disk Quota không giới hạn dung lượng đối với nhóm Administrators để tránh làm gián đoạn các tác vụ quản trị hệ thống (tuy nhiên vẫn theo dõi mức dùng trong Quota Entries).",
    "tip": "Mặc định Administrators có trạng thái No Limit trong NTFS Disk Quota.",
    "isNew": true,
    "batch": "p3",
    "origId": 85,
    "sourceTag": "Mới thêm · Thực hành P3 #085"
  },
  {
    "id": 461,
    "topic": 7,
    "q": "Lệnh CMD nào xem danh sách thống kê mức sử dụng Disk Quota của các user trên ổ D:?",
    "hl": "xem danh sách thống kê mức sử dụng Disk Quota",
    "cue": "CMD xem thống kê sử dụng NTFS Disk Quota trên ổ D:",
    "anchor": "fsutil quota query D:",
    "opts": {
      "A": "fsutil quota enforce D:",
      "B": "fsutil quota disable D:",
      "C": "fsutil quota query D:",
      "D": "fsutil quota track D:"
    },
    "ans": "C",
    "explain": "4 lệnh con phổ biến của fsutil quota: query (truy vấn/xem thống kê), track (bật theo dõi Soft), enforce (bật & chặn Hard), disable (tắt Disk Quota), modify (chỉnh hạn mức từng user).",
    "tip": "query = xem · track = Soft · enforce = Hard · disable = tắt · modify = đặt mức.",
    "isNew": true,
    "batch": "p3",
    "origId": 86,
    "sourceTag": "Mới thêm · Thực hành P3 #086"
  },
  {
    "id": 462,
    "topic": 7,
    "q": "Lệnh CMD nào tắt hoàn toàn tính năng NTFS Disk Quota trên ổ đĩa D:?",
    "hl": "tắt hoàn toàn tính năng NTFS Disk Quota",
    "cue": "CMD tắt NTFS Disk Quota trên ổ D:",
    "anchor": "fsutil quota disable D:",
    "opts": {
      "A": "fsutil quota stop D:",
      "B": "fsutil quota disable D:",
      "C": "fsutil quota delete D:",
      "D": "fsutil quota off D:"
    },
    "ans": "B",
    "explain": "Chạy fsutil quota disable D: bằng quyền Administrator sẽ tắt hoàn toàn tính năng quản lý NTFS Disk Quota trên phân vùng ổ D:.",
    "tip": "Tắt Disk Quota bằng CMD: fsutil quota disable D:.",
    "isNew": true,
    "batch": "p3",
    "origId": 87,
    "sourceTag": "Mới thêm · Thực hành P3 #087"
  },
  {
    "id": 463,
    "topic": 8,
    "q": "Cơ sở dữ liệu chính của Active Directory lưu trữ tất cả đối tượng (User, Group, Computer, OU...) nằm trong tệp nào và ở thư mục mặc định nào trên Domain Controller?",
    "hl": "Cơ sở dữ liệu chính của Active Directory",
    "cue": "File & thư mục mặc định lưu CSDL Active Directory trên DC",
    "anchor": "NTDS.dit tại C:\\Windows\\NTDS",
    "opts": {
      "A": "SAM tại C:\\Windows\\System32\\config",
      "B": "NTDS.dit tại C:\\Windows\\NTDS",
      "C": "Registry.pol tại C:\\Windows\\SYSVOL",
      "D": "AD.mdb tại C:\\ProgramData\\AD"
    },
    "ans": "B",
    "explain": "Toàn bộ cơ sở dữ liệu Active Directory (Schema, Configuration, Domain partitions) được lưu trong tệp NTDS.dit (NT Directory Services) mặc định nằm tại C:\\Windows\\NTDS.",
    "tip": "Local = SAM (System32\\config) · Domain AD = NTDS.dit (C:\\Windows\\NTDS)!",
    "isNew": true,
    "batch": "p3",
    "origId": 88,
    "sourceTag": "Mới thêm · Thực hành P3 #088"
  },
  {
    "id": 464,
    "topic": 8,
    "q": "Trong quá trình nâng cấp máy lên Domain Controller (bằng dcpromo hoặc Install-ADDSForest), quản trị viên bắt buộc phải đặt mật khẩu DSRM. Mật khẩu này dùng để làm gì?",
    "hl": "mật khẩu DSRM",
    "cue": "Mật khẩu DSRM khi dựng DC dùng để làm gì?",
    "anchor": "Đăng nhập vào Directory Services Restore Mode để sửa chữa / khôi phục AD khi lỗi",
    "opts": {
      "A": "Làm mật khẩu đăng nhập hàng ngày cho mọi Domain User",
      "B": "Đăng nhập vào chế độ cứu hộ Directory Services Restore Mode (DSRM) khi cần khôi phục hoặc sửa lỗi AD",
      "C": "Làm mật khẩu chia sẻ thư mục SYSVOL",
      "D": "Dùng để mã hóa toàn bộ ổ cứng bằng BitLocker"
    },
    "ans": "B",
    "explain": "DSRM (Directory Services Restore Mode) là chế độ khởi động an toàn riêng cho Domain Controller khi dịch vụ AD không chạy; mật khẩu DSRM dùng cho tài khoản Administrator cục bộ trong chế độ cứu hộ này.",
    "tip": "DSRM = Safe Mode cứu hộ AD của Domain Controller (không phải pass Domain Admin hằng ngày).",
    "isNew": true,
    "batch": "p3",
    "origId": 89,
    "sourceTag": "Mới thêm · Thực hành P3 #089"
  },
  {
    "id": 465,
    "topic": 8,
    "q": "Trước khi nâng cấp một Windows Server thành Domain Controller, yêu cầu bắt buộc về cấu hình địa chỉ IP của máy chủ đó là gì?",
    "hl": "địa chỉ IP",
    "cue": "Yêu cầu về địa chỉ IP của máy chủ trước khi lên DC",
    "anchor": "Phải đặt địa chỉ IP tĩnh (Static IP)",
    "opts": {
      "A": "Phải nhận IP động qua DHCP",
      "B": "Phải đặt địa chỉ IP tĩnh (Static IP)",
      "C": "Phải đặt địa chỉ APIPA 169.254.x.x",
      "D": "Không cần cấu hình địa chỉ IP"
    },
    "ans": "B",
    "explain": "Domain Controller (và DNS server) phải có địa chỉ IP tĩnh cố định để mọi máy trạm và DC khác luôn tìm đến đúng địa chỉ không bị thay đổi sau mỗi lần gia hạn DHCP.",
    "tip": "Dựng DC = IP tĩnh (Static IP) + DNS Server!",
    "isNew": true,
    "batch": "p3",
    "origId": 90,
    "sourceTag": "Mới thêm · Thực hành P3 #090"
  },
  {
    "id": 466,
    "topic": 8,
    "q": "Loại bản ghi DNS đặc biệt nào được DC đăng ký (ví dụ _ldap._tcp.dc._msdcs.fit.local) giúp máy trạm tìm đúng Domain Controller khi đăng nhập hoặc join domain?",
    "hl": "_ldap._tcp.dc._msdcs",
    "cue": "Bản ghi DNS giúp máy trạm định vị dịch vụ trên DC",
    "anchor": "Bản ghi SRV (Service Locator)",
    "opts": {
      "A": "Bản ghi MX",
      "B": "Bản ghi SRV (Service Locator)",
      "C": "Bản ghi PTR",
      "D": "Bản ghi TXT"
    },
    "ans": "B",
    "explain": "Bản ghi SRV (Service Locator) trong DNS chỉ rõ máy chủ nào cung cấp dịch vụ LDAP, Kerberos, Global Catalog, PDC Emulator... cùng số cổng tương ứng.",
    "tip": "Định vị dịch vụ DC trong DNS = bản ghi SRV!",
    "isNew": true,
    "batch": "p3",
    "origId": 91,
    "sourceTag": "Mới thêm · Thực hành P3 #091"
  },
  {
    "id": 467,
    "topic": 8,
    "q": "Global Catalog (GC) lưu trữ dữ liệu gì và sử dụng cổng mặc định nào để phục vụ truy vấn tìm kiếm toàn Forest?",
    "hl": "Global Catalog (GC)",
    "cue": "Nội dung lưu & cổng của Global Catalog (GC)",
    "anchor": "Đầy đủ domain mình + rút gọn các domain khác · Cổng TCP 3268 (3269 LDAPS)",
    "opts": {
      "A": "Bản sao đầy đủ của domain mình và bản sao rút gọn (các thuộc tính hay tìm) của mọi domain khác trong forest; cổng TCP 3268 (3269 SSL)",
      "B": "Chỉ lưu file GPO trong SYSVOL; cổng TCP 445",
      "C": "Chỉ lưu mật khẩu dạng chữ rõ; cổng UDP 53",
      "D": "Chỉ lưu bản ghi DNS; cổng TCP 80"
    },
    "ans": "A",
    "explain": "Global Catalog lưu toàn bộ thuộc tính của domain chứa nó và tập thuộc tính rút gọn (Partial Attribute Set) của tất cả domain khác trong forest, lắng nghe truy vấn trên TCP 3268 (và 3269 cho GC over SSL).",
    "tip": "LDAP thường = 389/636 · Global Catalog = 3268/3269.",
    "isNew": true,
    "batch": "p3",
    "origId": 92,
    "sourceTag": "Mới thêm · Thực hành P3 #092"
  },
  {
    "id": 468,
    "topic": 8,
    "q": "Read-Only Domain Controller (RODC) được thiết kế phù hợp nhất cho kịch bản triển khai nào?",
    "hl": "Read-Only Domain Controller (RODC)",
    "cue": "Khi nào nên triển khai Read-Only Domain Controller (RODC)?",
    "anchor": "Chi nhánh xa có bảo mật vật lý kém (CSDL AD chỉ đọc, không lưu mật khẩu mặc định)",
    "opts": {
      "A": "Trụ sở chính cần giữ toàn bộ 5 vai trò FSMO",
      "B": "Văn phòng chi nhánh xa có điều kiện bảo mật vật lý thấp, cần xác thực nhanh nhưng hạn chế lộ mật khẩu nếu máy chủ bị đánh cắp",
      "C": "Thay thế máy chủ lưu trữ file FSRM",
      "D": "Làm máy trạm cho nhân viên kế toán"
    },
    "ans": "B",
    "explain": "RODC chứa bản sao AD chỉ đọc (read-only) và mặc định KHÔNG lưu cache mật khẩu người dùng (trừ những tài khoản được chỉ định rõ trong Password Replication Policy), cực kỳ an toàn cho chi nhánh xa.",
    "tip": "RODC = Chi nhánh xa ít bảo mật vật lý (chỉ đọc, không giữ FSMO, hạn chế lưu mật khẩu).",
    "isNew": true,
    "batch": "p3",
    "origId": 93,
    "sourceTag": "Mới thêm · Thực hành P3 #093"
  },
  {
    "id": 469,
    "topic": 8,
    "q": "Ngoài vai trò nguồn thời gian chuẩn và xác thực mật khẩu/lockout, PDC Emulator còn là máy chủ mặc định mà công cụ GPMC kết nối tới để thực hiện thao tác nào nhằm tránh xung đột?",
    "hl": "công cụ GPMC kết nối tới",
    "cue": "Ngoài giờ & pass, PDC Emulator còn mặc định phục vụ việc gì với GPO?",
    "anchor": "Chỉnh sửa GPO (tránh xung đột khi 2 admin sửa cùng 1 GPO trên 2 DC khác nhau)",
    "opts": {
      "A": "Cấp khối RID cho GPO",
      "B": "Mở và chỉnh sửa các GPO (Group Policy Object) mặc định trên PDC Emulator để tránh xung đột nhân bản",
      "C": "Tạo thêm domain con trong forest",
      "D": "Chỉnh sửa Schema của forest"
    },
    "ans": "B",
    "explain": "Mặc định GPMC luôn trỏ thẳng vào PDC Emulator khi bạn bấm Edit một GPO, giúp mọi chỉnh sửa tập trung vào 1 DC rồi mới nhân bản đi, tránh việc 2 quản trị viên sửa đè cùng 1 GPO trên 2 DC khác nhau.",
    "tip": "PDC Emulator = 4 việc nhớ gọn: Thời gian (NTP) · Mật khẩu · Lockout · Chỉnh sửa GPO!",
    "isNew": true,
    "batch": "p3",
    "origId": 94,
    "sourceTag": "Mới thêm · Thực hành P3 #094"
  },
  {
    "id": 470,
    "topic": 8,
    "q": "Nhóm bảo mật mặc định nào trong Active Directory có quyền quản trị cao nhất ở cấp độ TOÀN FOREST (ví dụ thêm/xóa domain, thiết lập Forest Trust)?",
    "hl": "TOÀN FOREST",
    "cue": "Nhóm quyền quản trị cấp độ toàn Forest",
    "anchor": "Enterprise Admins",
    "opts": {
      "A": "Domain Admins",
      "B": "Enterprise Admins",
      "C": "Account Operators",
      "D": "Backup Operators"
    },
    "ans": "B",
    "explain": "Phân biệt 3 nhóm Admin đỉnh của AD: Domain Admins (quản trị trong 1 domain), Enterprise Admins (quản trị cấp toàn Forest, chỉ tồn tại ở Forest Root Domain), Schema Admins (quyền sửa Schema của Forest).",
    "tip": "1 Domain = Domain Admins · Cả Forest = Enterprise Admins · Sửa Schema = Schema Admins.",
    "isNew": true,
    "batch": "p3",
    "origId": 95,
    "sourceTag": "Mới thêm · Thực hành P3 #095"
  },
  {
    "id": 471,
    "topic": 8,
    "q": "Theo mặc định, snap-in 'Active Directory Schema' bị ẩn trong MMC để tránh sửa nhầm. Muốn mở được snap-in này để quản lý Schema Master cần chạy lệnh đăng ký DLL nào trước?",
    "hl": "Active Directory Schema",
    "cue": "Lệnh đăng ký để mở snap-in Active Directory Schema trong MMC",
    "anchor": "regsvr32 schmmgmt.dll",
    "opts": {
      "A": "regsvr32 schmmgmt.dll",
      "B": "dcpromo /schema",
      "C": "netdom enable schema",
      "D": "gpupdate /schema"
    },
    "ans": "A",
    "explain": "Để tránh chỉnh sửa Schema ngoài ý muốn, Microsoft ẩn snap-in Active Directory Schema; thành viên nhóm Schema Admins phải chạy lệnh 'regsvr32 schmmgmt.dll' rồi mới thêm được nó trong mmc.",
    "tip": "Mở khóa Schema snap-in = regsvr32 schmmgmt.dll.",
    "isNew": true,
    "batch": "p3",
    "origId": 96,
    "sourceTag": "Mới thêm · Thực hành P3 #096"
  },
  {
    "id": 472,
    "topic": 8,
    "q": "Lệnh CMD nào giúp kiểm tra nhanh tóm tắt trạng thái nhân bản (replication) và lỗi đồng bộ giữa các Domain Controller trong AD?",
    "hl": "trạng thái nhân bản (replication)",
    "cue": "CMD kiểm tra tóm tắt nhân bản giữa các DC",
    "anchor": "repadmin /replsummary",
    "opts": {
      "A": "repadmin /replsummary",
      "B": "netdom query fsmo",
      "C": "fsutil quota query",
      "D": "gpresult /r"
    },
    "ans": "A",
    "explain": "repadmin /replsummary (hoặc repadmin /showrepl) là công cụ chuẩn của Microsoft để kiểm tra xem các Domain Controller có đang nhân bản AD bình thường hay gặp lỗi trễ/đứt đồng bộ không.",
    "tip": "Kiểm tra nhân bản AD = repadmin /replsummary · Kiểm tra sức khỏe DC/DNS = dcdiag.",
    "isNew": true,
    "batch": "p3",
    "origId": 97,
    "sourceTag": "Mới thêm · Thực hành P3 #097"
  },
  {
    "id": 473,
    "topic": 8,
    "q": "Công cụ dòng lệnh nào chuyên dùng để chẩn đoán tổng quát sức khỏe Domain Controller (kiểm tra DNS, SYSVOL, dịch vụ AD, kết nối FSMO...)?",
    "hl": "chẩn đoán tổng quát sức khỏe Domain Controller",
    "cue": "Lệnh CMD chẩn đoán sức khỏe DC & DNS",
    "anchor": "dcdiag",
    "opts": {
      "A": "dcdiag",
      "B": "chkdsk",
      "C": "diskpart",
      "D": "lusrmgr.msc"
    },
    "ans": "A",
    "explain": "dcdiag (Domain Controller Diagnostics — VD: dcdiag /v hoặc dcdiag /test:dns) thực hiện hàng loạt bài kiểm tra sức khỏe DC, DNS, SYSVOL, NetLogon và báo rõ mục nào Passed/Failed.",
    "tip": "Bác sĩ khám tổng quát Domain Controller = dcdiag.",
    "isNew": true,
    "batch": "p3",
    "origId": 98,
    "sourceTag": "Mới thêm · Thực hành P3 #098"
  },
  {
    "id": 474,
    "topic": 8,
    "q": "Phát biểu nào ĐÚNG về Functional Level (Domain / Forest Functional Level) trong Active Directory?",
    "hl": "Functional Level",
    "cue": "Bản chất của Domain / Forest Functional Level trong AD",
    "anchor": "Quyết định các tính năng AD được bật (VD AD Recycle Bin) dựa theo đời Windows Server thấp nhất của các DC",
    "opts": {
      "A": "Quyết định các tính năng AD mới được mở khóa dựa theo phiên bản Windows Server thấp nhất của các DC trong domain/forest",
      "B": "Chỉ quyết định tốc độ card mạng của DC",
      "C": "Bắt buộc mọi máy trạm Windows 7/10 phải cài cùng hệ điều hành với DC",
      "D": "Chỉ dùng trong môi trường Workgroup"
    },
    "ans": "A",
    "explain": "Functional Level phụ thuộc vào phiên bản Windows Server của các Domain Controller (không phụ thuộc máy trạm client). Khi nâng lên cấp cao hơn (VD 2008 R2+) sẽ mở khóa tính năng mới như AD Recycle Bin.",
    "tip": "Functional Level phụ thuộc đời Windows Server của các DC, mở khóa tính năng AD mới!",
    "isNew": true,
    "batch": "p3",
    "origId": 99,
    "sourceTag": "Mới thêm · Thực hành P3 #099"
  },
  {
    "id": 475,
    "topic": 8,
    "q": "Cmdlet PowerShell nào dùng trên máy trạm để rời khỏi Domain (chuyển về Workgroup) và tự khởi động lại?",
    "hl": "rời khỏi Domain",
    "cue": "PowerShell đưa máy trạm rời Domain về Workgroup",
    "anchor": "Remove-Computer -WorkgroupName 'WORKGROUP' -Restart",
    "opts": {
      "A": "Add-Computer -WorkgroupName \"WORKGROUP\"",
      "B": "Remove-Computer -WorkgroupName \"WORKGROUP\" -Restart",
      "C": "Uninstall-ADDSDomainController",
      "D": "Remove-ADDomain"
    },
    "ans": "B",
    "explain": "Nếu gia nhập domain dùng Add-Computer -DomainName ..., thì đưa máy trạm rời domain về Workgroup dùng Remove-Computer (kèm -WorkgroupName và -Restart).",
    "tip": "Vào Domain = Add-Computer · Rời Domain = Remove-Computer.",
    "isNew": true,
    "batch": "p3",
    "origId": 100,
    "sourceTag": "Mới thêm · Thực hành P3 #100"
  },
  {
    "id": 476,
    "topic": 9,
    "q": "Điểm khác biệt quản trị quan trọng nhất giữa Container mặc định (như Users, Computers) và Organizational Unit (OU) trong ADUC là gì?",
    "hl": "Container mặc định",
    "cue": "Khác biệt lớn nhất giữa Container mặc định (Users/Computers) và OU",
    "anchor": "Container mặc định KHÔNG thể link GPO trực tiếp; OU thì link GPO & Delegate Control được",
    "opts": {
      "A": "Container mặc định không thể chứa tài khoản user",
      "B": "Container mặc định KHÔNG thể liên kết (link) GPO trực tiếp, còn OU có thể link GPO và ủy quyền quản trị",
      "C": "OU không thể chứa máy tính",
      "D": "Không có khác biệt nào giữa Container và OU"
    },
    "ans": "B",
    "explain": "Trong AD, các thùng chứa mặc định (Users, Computers — biểu tượng thư mục thường) KHÔNG hỗ trợ link GPO trực tiếp; đó là lý do admin luôn tạo các OU (biểu tượng thư mục có hình sách nhỏ) rồi di chuyển user/máy vào đó.",
    "tip": "Container (Users/Computers) = KHÔNG link GPO được · OU = Link GPO + Ủy quyền!",
    "isNew": true,
    "batch": "p3",
    "origId": 101,
    "sourceTag": "Mới thêm · Thực hành P3 #101"
  },
  {
    "id": 477,
    "topic": 9,
    "q": "Active Directory có hai loại nhóm (Group Type) là Security Group và Distribution Group. Khác biệt cốt lõi giữa chúng là gì?",
    "hl": "Security Group và Distribution Group",
    "cue": "Khác biệt Security Group vs Distribution Group trong AD",
    "anchor": "Security Group phân quyền được (có SID) · Distribution Group chỉ dùng gửi email",
    "opts": {
      "A": "Security Group dùng để phân quyền tài nguyên (NTFS/Share/GPO); Distribution Group chỉ dùng cho ứng dụng email, không phân quyền được",
      "B": "Distribution Group dùng để phân quyền NTFS; Security Group chỉ để gửi email",
      "C": "Cả hai đều có thể gán quyền NTFS như nhau",
      "D": "Distribution Group chỉ tồn tại trên máy Workgroup"
    },
    "ans": "A",
    "explain": "Security Group được cấp SID để đưa vào danh sách ACL (phân quyền NTFS, Share, GPO Security Filtering), còn Distribution Group chỉ dùng làm danh sách gửi thư (như trong Exchange), không có tác dụng phân quyền.",
    "tip": "Phân quyền = Security Group · Chỉ gửi mail = Distribution Group.",
    "isNew": true,
    "batch": "p3",
    "origId": 102,
    "sourceTag": "Mới thêm · Thực hành P3 #102"
  },
  {
    "id": 478,
    "topic": 9,
    "q": "Theo mô hình khuyến nghị chuẩn Microsoft 'A-G-DL-P' khi phân quyền trong Active Directory, thứ tự các chữ cái viết tắt của quy trình nào?",
    "hl": "A-G-DL-P",
    "cue": "Mô hình phân quyền chuẩn AD 'A-G-DL-P' là gì?",
    "anchor": "Accounts → Global group → Domain Local group → Permissions",
    "opts": {
      "A": "Accounts → Global group → Domain Local group → Permissions",
      "B": "Admins → Guest → Domain → Policy",
      "C": "Allow → Group → Deny → Local Permission",
      "D": "Active → Group → Delegate → Profile"
    },
    "ans": "A",
    "explain": "Quy tắc vàng phân quyền AD (A-G-DL-P): đưa tài khoản (Accounts) vào nhóm theo vai trò (Global Group) → lồng Global Group vào nhóm đại diện tài nguyên (Domain Local Group) → gán quyền (Permissions) lên Domain Local Group.",
    "tip": "A-G-DL-P = Đưa User (A) vào Global (G) → bỏ vào Domain Local (DL) → gán Quyền (P)!",
    "isNew": true,
    "batch": "p3",
    "origId": 103,
    "sourceTag": "Mới thêm · Thực hành P3 #103"
  },
  {
    "id": 479,
    "topic": 9,
    "q": "Để biến một Roaming Profile thành Mandatory Profile (user có thể sửa giao diện trong phiên nhưng khi log off mọi thay đổi không được lưu lại), quản trị viên đổi tên file nào trong thư mục profile?",
    "hl": "Mandatory Profile",
    "cue": "Biến Roaming Profile thành Mandatory Profile bằng cách đổi file nào?",
    "anchor": "Đổi NTUSER.DAT thành NTUSER.MAN",
    "opts": {
      "A": "Đổi SAM thành SAM.MAN",
      "B": "Đổi NTUSER.DAT thành NTUSER.MAN",
      "C": "Đổi Registry.pol thành Registry.man",
      "D": "Đổi NTDS.dit thành NTDS.man"
    },
    "ans": "B",
    "explain": "Tệp NTUSER.DAT lưu cấu hình cá nhân (HKCU) của user. Đổi phần mở rộng sang NTUSER.MAN (Mandatory) khiến Windows chỉ đọc mẫu này khi logon và không ghi đè thay đổi của user lúc logoff.",
    "tip": "Mandatory Profile = đổi đuôi .DAT → .MAN (NTUSER.DAT → NTUSER.MAN)!",
    "isNew": true,
    "batch": "p3",
    "origId": 104,
    "sourceTag": "Mới thêm · Thực hành P3 #104"
  },
  {
    "id": 480,
    "topic": 9,
    "q": "Trong Properties của Domain User → tab Account, nút 'Log On To...' có tác dụng gì?",
    "hl": "Log On To...",
    "cue": "Nút 'Log On To...' (tab Account) dùng để làm gì?",
    "anchor": "Giới hạn user chỉ được đăng nhập trên các máy tính cụ thể",
    "opts": {
      "A": "Giới hạn khung giờ user được phép đăng nhập",
      "B": "Chỉ định danh sách các máy tính cụ thể mà user được phép đăng nhập",
      "C": "Đặt ngày hết hạn của tài khoản",
      "D": "Cấu hình đường dẫn Roaming Profile"
    },
    "ans": "B",
    "explain": "Phân biệt 3 mục trong tab Account của ADUC: Logon Hours = giới hạn khung giờ; Log On To = giới hạn tên máy tính được phép ngồi đăng nhập; Account expires = ngày hết hạn tài khoản.",
    "tip": "Logon Hours = mấy GIỜ · Log On To = máy NÀO · Account expires = hết hạn NGÀY NÀO.",
    "isNew": true,
    "batch": "p3",
    "origId": 105,
    "sourceTag": "Mới thêm · Thực hành P3 #105"
  },
  {
    "id": 481,
    "topic": 9,
    "q": "Công ty nhận sinh viên thực tập trong đúng 2 tháng. Trong tab Account của ADUC, quản trị viên cấu hình mục nào để tài khoản tự động ngừng hoạt động đúng ngày kết thúc kỳ thực tập?",
    "hl": "tự động ngừng hoạt động đúng ngày",
    "cue": "Đặt ngày tự hết hạn tài khoản cho thực tập sinh (tab Account)",
    "anchor": "Account expires → End of <ngày kết thúc>",
    "opts": {
      "A": "Password never expires",
      "B": "Account expires (chọn End of <ngày>)",
      "C": "User cannot change password",
      "D": "Logon Hours"
    },
    "ans": "B",
    "explain": "Mục Account expires (chọn End of <ngày>) trong tab Account giúp tài khoản tự động hết hạn vào cuối ngày quy định mà admin không sợ quên khóa tay sau khi thực tập sinh nghỉ.",
    "tip": "Nhân viên thời vụ / thực tập sinh → đặt Account expires!",
    "isNew": true,
    "batch": "p3",
    "origId": 106,
    "sourceTag": "Mới thêm · Thực hành P3 #106"
  },
  {
    "id": 482,
    "topic": 9,
    "q": "Hai định dạng đăng nhập phổ biến của Domain User là UPN (userPrincipalName, VD: u1@fit.local) và Pre-Windows 2000 (sAMAccountName, VD: FIT\\u1). Thuộc tính nào trong Attribute Editor lưu dạng u1@fit.local?",
    "hl": "u1@fit.local",
    "cue": "Thuộc tính lưu tên đăng nhập dạng u1@fit.local (UPN)",
    "anchor": "userPrincipalName",
    "opts": {
      "A": "homeDirectory",
      "B": "userPrincipalName",
      "C": "profilePath",
      "D": "scriptPath"
    },
    "ans": "B",
    "explain": "userPrincipalName (UPN) có định dạng giống email (<user>@<domain>, VD u1@fit.local), còn sAMAccountName lưu tên đăng nhập cũ dạng pre-Windows 2000 (u1 trong FIT\\u1).",
    "tip": "Dạng email u1@fit.local = userPrincipalName (UPN).",
    "isNew": true,
    "batch": "p3",
    "origId": 107,
    "sourceTag": "Mới thêm · Thực hành P3 #107"
  },
  {
    "id": 483,
    "topic": 9,
    "q": "Trong Attribute Editor của Domain User, thuộc tính 'scriptPath' lưu thông tin gì?",
    "hl": "scriptPath",
    "cue": "Thuộc tính 'scriptPath' trong Attribute Editor lưu gì?",
    "anchor": "Tên / đường dẫn Logon script chạy khi user đăng nhập (thường đặt trong NETLOGON)",
    "opts": {
      "A": "Đường dẫn thư mục Home Folder",
      "B": "Đường dẫn Roaming Profile",
      "C": "Tên hoặc đường dẫn tương đối của Logon script chạy khi user đăng nhập",
      "D": "Mã SID của user"
    },
    "ans": "C",
    "explain": "Tại tab Profile có 3 ô: Profile path (profilePath), Logon script (scriptPath — thường lưu file .bat/.vbs trong share NETLOGON của DC), và Home folder (homeDirectory / homeDrive).",
    "tip": "Bộ 3 ở tab Profile: profilePath · scriptPath · homeDirectory (+ homeDrive).",
    "isNew": true,
    "batch": "p3",
    "origId": 108,
    "sourceTag": "Mới thêm · Thực hành P3 #108"
  },
  {
    "id": 484,
    "topic": 9,
    "q": "Trong AD, nếu đã bật tính năng 'Active Directory Recycle Bin' và lỡ xóa nhầm một Domain User, khi khôi phục lại user đó điều gì xảy ra với SID và các Group membership cũ?",
    "hl": "Active Directory Recycle Bin",
    "cue": "Khôi phục user từ AD Recycle Bin: SID & Group ra sao?",
    "anchor": "Giữ nguyên toàn bộ SID, GUID và danh sách Group membership cũ!",
    "opts": {
      "A": "Sinh SID mới nên mất hết quyền NTFS cũ",
      "B": "Giữ nguyên nguyên vẹn SID và toàn bộ thuộc tính, bao gồm các Group membership cũ",
      "C": "Chỉ khôi phục được tên đăng nhập, mất toàn bộ group",
      "D": "Bắt buộc phải khởi động lại DC vào chế độ Safe Mode"
    },
    "ans": "B",
    "explain": "Khác với việc tạo lại user mới (ra SID khác), khôi phục từ Active Directory Recycle Bin phục hồi nguyên vẹn đối tượng cũ với đúng SID và tất cả thuộc tính/group membership mà không cần reboot DC!",
    "tip": "Tạo lại tay = mất SID · Khôi phục bằng AD Recycle Bin = GIỮ NGUYÊN SID & Group!",
    "isNew": true,
    "batch": "p3",
    "origId": 109,
    "sourceTag": "Mới thêm · Thực hành P3 #109"
  },
  {
    "id": 485,
    "topic": 9,
    "q": "Trên máy trạm Windows 10/11 hiện đại (khác gói tải riêng trên Windows 7), cách chuẩn để cài các công cụ quản trị RSAT (như ADUC, GPMC) là gì?",
    "hl": "Windows 10/11",
    "cue": "Cách cài RSAT trên Windows 10/11 hiện đại",
    "anchor": "Settings → Optional Features hoặc Add-WindowsCapability -Online -Name Rsat.*",
    "opts": {
      "A": "Chạy lệnh dcpromo trên Windows 10/11",
      "B": "Cài qua Settings → Optional Features hoặc lệnh PowerShell Add-WindowsCapability -Online -Name Rsat.*",
      "C": "Copy file dsa.msc từ DC sang ổ C:",
      "D": "Cài lại máy trạm sang Windows Server"
    },
    "ans": "B",
    "explain": "Từ Windows 10 bản 1809 trở lên và Windows 11, RSAT là Features on Demand cài trực tiếp trong Optional Features hoặc bằng PowerShell Add-WindowsCapability -Online (không cần tải file .msu lẻ như Windows 7).",
    "tip": "Win 7 = tải gói + Turn Windows features on or off · Win 10/11 = Optional Features / Add-WindowsCapability.",
    "isNew": true,
    "batch": "p3",
    "origId": 110,
    "sourceTag": "Mới thêm · Thực hành P3 #110"
  },
  {
    "id": 486,
    "topic": 9,
    "q": "Đoạn lệnh PowerShell sau dùng để làm gì? Get-ADUser -Filter * -SearchBase \"OU=KeToan,DC=fit,DC=local\" | Select-Object Name, SamAccountName, Enabled",
    "hl": "-SearchBase",
    "cue": "Get-ADUser -Filter * -SearchBase 'OU=KeToan,...'",
    "anchor": "Liệt kê tất cả Domain User nằm trong OU KeToan kèm tên và trạng thái Enabled",
    "opts": {
      "A": "Xóa toàn bộ user trong OU KeToan",
      "B": "Liệt kê tất cả Domain User nằm trong OU KeToan kèm tên, SamAccountName và trạng thái Enabled",
      "C": "Tạo mới OU KeToan",
      "D": "Khóa toàn bộ tài khoản trong domain fit.local"
    },
    "ans": "B",
    "explain": "Tham số -SearchBase khoanh vùng tìm kiếm của Get-ADUser chỉ trong phạm vi OU KeToan (thay vì quét toàn domain), rồi Select-Object in ra 3 cột thông tin chính.",
    "tip": "-SearchBase = khoanh vùng tìm kiếm đúng trong 1 OU cụ thể.",
    "isNew": true,
    "batch": "p3",
    "origId": 111,
    "sourceTag": "Mới thêm · Thực hành P3 #111"
  },
  {
    "id": 487,
    "topic": 9,
    "q": "Cmdlet PowerShell nào dùng để di chuyển một đối tượng AD (như tài khoản user hoặc computer) từ container mặc định sang một OU khác?",
    "hl": "di chuyển một đối tượng AD",
    "cue": "PowerShell di chuyển User/Computer sang OU khác",
    "anchor": "Move-ADObject -Identity ... -TargetPath 'OU=...'",
    "opts": {
      "A": "Move-Item",
      "B": "Move-ADObject -Identity ... -TargetPath \"OU=...\"",
      "C": "Set-ADUser -MoveOU",
      "D": "Rename-ADObject"
    },
    "ans": "B",
    "explain": "Move-ADObject nhận đối tượng nguồn (-Identity) và Distinguished Name của OU đích (-TargetPath) để di chuyển user, group hoặc computer giữa các container/OU trong AD.",
    "tip": "Di chuyển đối tượng AD giữa các OU = Move-ADObject -TargetPath.",
    "isNew": true,
    "batch": "p3",
    "origId": 112,
    "sourceTag": "Mới thêm · Thực hành P3 #112"
  },
  {
    "id": 488,
    "topic": 9,
    "q": "Trong ADUC, sau khi tạo OU 'PhongIT', quản trị viên muốn dùng lệnh PowerShell để tắt cờ chống xóa nhầm (Protect object from accidental deletion) trước khi xóa OU đó. Tham số nào đúng?",
    "hl": "tắt cờ chống xóa nhầm",
    "cue": "PowerShell tắt Protect from accidental deletion trên OU",
    "anchor": "Set-ADOrganizationalUnit ... -ProtectedFromAccidentalDeletion $false",
    "opts": {
      "A": "Set-ADOrganizationalUnit -Identity \"OU=PhongIT,DC=fit,DC=local\" -ProtectedFromAccidentalDeletion $false",
      "B": "Remove-ADOrganizationalUnit -Identity \"OU=PhongIT,DC=fit,DC=local\" -NoProtect",
      "C": "Disable-ADAccount -Identity \"PhongIT\"",
      "D": "Unlock-ADAccount -Identity \"PhongIT\""
    },
    "ans": "A",
    "explain": "Để gỡ khóa bảo vệ chống xóa nhầm của OU bằng PowerShell, ta đặt -ProtectedFromAccidentalDeletion $false bằng cmdlet Set-ADOrganizationalUnit rồi mới chạy Remove-ADOrganizationalUnit.",
    "tip": "GUI = tab Object → bỏ Protect... · PowerShell = -ProtectedFromAccidentalDeletion $false.",
    "isNew": true,
    "batch": "p3",
    "origId": 113,
    "sourceTag": "Mới thêm · Thực hành P3 #113"
  },
  {
    "id": 489,
    "topic": 10,
    "q": "Một Group Policy Object (GPO) trên Domain được cấu thành từ hai phần vật lý lưu ở hai nơi khác nhau. Hai phần đó là gì?",
    "hl": "hai phần vật lý",
    "cue": "2 thành phần cấu tạo nên một Domain GPO",
    "anchor": "GPC (lưu trong Active Directory) & GPT (lưu file trong SYSVOL)",
    "opts": {
      "A": "GPC (Group Policy Container lưu trong AD) và GPT (Group Policy Template lưu trong SYSVOL)",
      "B": "SAM và NTDS.dit",
      "C": "DACL và SACL",
      "D": "RID và SID"
    },
    "ans": "A",
    "explain": "Mỗi Domain GPO gồm 2 phần song hành: GPC (Group Policy Container — thông tin đối tượng, phiên bản lưu trong CSDL AD) và GPT (Group Policy Template — thư mục chứa file Registry.pol, scripts... lưu trong SYSVOL).",
    "tip": "GPC = Container trong AD · GPT = Template (file thực tế) trong SYSVOL!",
    "isNew": true,
    "batch": "p3",
    "origId": 114,
    "sourceTag": "Mới thêm · Thực hành P3 #114"
  },
  {
    "id": 490,
    "topic": 10,
    "q": "Theo mặc định, nếu không chạy gpupdate /force và không khởi động lại, máy trạm trong Domain sẽ tự động làm mới Group Policy nền (Background Refresh) sau khoảng thời gian bao lâu?",
    "hl": "tự động làm mới Group Policy nền",
    "cue": "Chu kỳ tự làm mới GPO nền mặc định trên Client (và DC)",
    "anchor": "Client: 90 phút (± 30 phút ngẫu nhiên) · DC: 5 phút",
    "opts": {
      "A": "Client: 90 phút (± 30 phút ngẫu nhiên); Domain Controller: 5 phút",
      "B": "Client: 5 phút; Domain Controller: 90 phút",
      "C": "Cả Client và DC đều 24 giờ một lần",
      "D": "Không bao giờ tự làm mới nếu không gõ gpupdate"
    },
    "ans": "A",
    "explain": "Chuẩn Windows AD: máy trạm/member server tự làm mới GPO nền mỗi 90 phút cộng thêm độ trễ ngẫu nhiên 0–30 phút (để tránh hàng nghìn máy đồng loạt gọi DC cùng 1 giây); riêng các DC làm mới mỗi 5 phút.",
    "tip": "Con số vàng GPMC: Client = 90 ± 30 phút · DC = 5 phút!",
    "isNew": true,
    "batch": "p3",
    "origId": 115,
    "sourceTag": "Mới thêm · Thực hành P3 #115"
  },
  {
    "id": 491,
    "topic": 10,
    "q": "GPO mặc định 'Default Domain Controllers Policy' được liên kết (link) vào vị trí nào trong Active Directory?",
    "hl": "Default Domain Controllers Policy",
    "cue": "Default Domain Controllers Policy link vào đâu?",
    "anchor": "OU 'Domain Controllers'",
    "opts": {
      "A": "Trực tiếp vào gốc toàn bộ Domain",
      "B": "Vào OU mặc định 'Domain Controllers'",
      "C": "Vào container 'Users'",
      "D": "Vào từng máy trạm Windows 10"
    },
    "ans": "B",
    "explain": "AD có 2 GPO mặc định: Default Domain Policy (link vào gốc Domain cho mọi máy/user, chỉnh Password Policy) và Default Domain Controllers Policy (link riêng vào OU Domain Controllers để siết User Rights/Audit cho các DC).",
    "tip": "Default Domain Policy → gốc Domain · Default Domain Controllers Policy → OU Domain Controllers.",
    "isNew": true,
    "batch": "p3",
    "origId": 116,
    "sourceTag": "Mới thêm · Thực hành P3 #116"
  },
  {
    "id": 492,
    "topic": 10,
    "q": "Trong GPMC, khi quản trị viên chuột phải vào một GPO đang link dưới OU KeToan và chọn 'Delete' (xóa link), điều gì xảy ra với GPO gốc nằm trong mục 'Group Policy Objects'?",
    "hl": "xóa link",
    "cue": "Xóa GPO Link ở OU KeToan → GPO gốc có bị xóa không?",
    "anchor": "KHÔNG bị xóa — chỉ gỡ liên kết khỏi OU KeToan, các OU khác vẫn dùng bình thường",
    "opts": {
      "A": "GPO gốc bị xóa vĩnh viễn khỏi toàn bộ Domain và SYSVOL",
      "B": "Chỉ gỡ bỏ liên kết khỏi OU KeToan; bản thân GPO vẫn còn nguyên trong kho Group Policy Objects và các OU khác vẫn áp dụng bình thường",
      "C": "Toàn bộ user trong OU KeToan bị xóa theo",
      "D": "GPO tự động chuyển thành Enforced"
    },
    "ans": "B",
    "explain": "Thao tác Delete trên một GPO Link dưới OU chỉ gỡ mối liên kết đó thôi; muốn xóa hẳn GPO khỏi domain phải vào thư mục trung tâm 'Group Policy Objects' để xóa.",
    "tip": "Xóa ở dưới OU = gỡ Link · Xóa trong kho 'Group Policy Objects' = xóa hẳn GPO!",
    "isNew": true,
    "batch": "p3",
    "origId": 117,
    "sourceTag": "Mới thêm · Thực hành P3 #117"
  },
  {
    "id": 493,
    "topic": 10,
    "q": "Để một user/máy tính chịu tác dụng của một GPO (Security Filtering), đối tượng đó cần tối thiểu hai quyền nào trên GPO?",
    "hl": "Security Filtering",
    "cue": "2 quyền tối thiểu trên GPO để đối tượng nhận chính sách",
    "anchor": "Read và Apply Group Policy",
    "opts": {
      "A": "Full Control và Take Ownership",
      "B": "Read và Apply Group Policy",
      "C": "Write và Delete",
      "D": "Change và List Folder Contents"
    },
    "ans": "B",
    "explain": "Một GPO chỉ áp dụng lên đối tượng nếu đối tượng đó vừa có quyền Read (đọc được nội dung GPO) vừa có quyền Apply Group Policy. Muốn loại trừ riêng 1 nhóm (VD BanGiamDoc) khỏi GPO, chỉ cần đặt Deny cho quyền Apply Group Policy!",
    "tip": "Nhận GPO = Read + Apply Group Policy · Muốn loại trừ 1 nhóm = Deny Apply Group Policy!",
    "isNew": true,
    "batch": "p3",
    "origId": 118,
    "sourceTag": "Mới thêm · Thực hành P3 #118"
  },
  {
    "id": 494,
    "topic": 10,
    "q": "Tính năng 'WMI Filtering' trong GPMC dùng để làm gì?",
    "hl": "WMI Filtering",
    "cue": "WMI Filtering trong GPMC dùng để làm gì?",
    "anchor": "Lọc phạm vi áp GPO theo điều kiện động (HĐH, RAM, dung lượng ổ trống, kiến trúc...)",
    "opts": {
      "A": "Lọc áp dụng GPO theo các thuộc tính động của máy đích (như phiên bản HĐH, dung lượng RAM, ổ cứng trống) bằng câu truy vấn WMI",
      "B": "Lọc chặn các file *.mp3 và *.exe trên File Server",
      "C": "Lọc mật khẩu yếu khi tạo user mới",
      "D": "Chặn các bản ghi DNS giả mạo"
    },
    "ans": "A",
    "explain": "WMI Filtering gắn một câu truy vấn WQL (VD: chỉ chọn máy chạy Windows 10 hoặc máy có ổ C: còn trống > 20 GB) lên GPO; máy nào thỏa truy vấn mới áp dụng GPO đó.",
    "tip": "Lọc theo nhóm/user = Security Filtering · Lọc theo cấu hình máy/OS = WMI Filtering.",
    "isNew": true,
    "batch": "p3",
    "origId": 119,
    "sourceTag": "Mới thêm · Thực hành P3 #119"
  },
  {
    "id": 495,
    "topic": 10,
    "q": "Tình huống xung đột 3 tầng trong GPMC: Domain link GPO1 (đặt Enforced); OU Cha bật Block Inheritance và link GPO2; OU Con (nằm trong OU Cha) link GPO3. Cả 3 cùng chỉnh 1 thiết lập xung đột. GPO nào thắng cho user trong OU Con?",
    "hl": "Domain link GPO1 (đặt Enforced)",
    "cue": "Domain GPO1 (Enforced) vs OU Cha (Block + GPO2) vs OU Con (GPO3)",
    "anchor": "GPO1 (Enforced) thắng tuyệt đối!",
    "opts": {
      "A": "GPO3 vì nằm ở OU Con gần user nhất",
      "B": "GPO2 vì OU Cha đã bật Block Inheritance chặn GPO1",
      "C": "GPO1 vì được gắn Enforced — xuyên thủng Block Inheritance và có độ ưu tiên cao nhất",
      "D": "Không GPO nào có hiệu lực vì cả 3 xung đột"
    },
    "ans": "C",
    "explain": "Enforced không chỉ xuyên thủng Block Inheritance mà còn đẩy GPO đó lên độ ưu tiên cao nhất (không cho OU con ghi đè lại). Vì vậy GPO1 (Enforced) ở Domain thắng cả GPO2 lẫn GPO3!",
    "tip": "Hễ thấy Enforced là xuyên Block Inheritance và đè hết các GPO thường bên dưới!",
    "isNew": true,
    "batch": "p3",
    "origId": 120,
    "sourceTag": "Mới thêm · Thực hành P3 #120"
  },
  {
    "id": 496,
    "topic": 10,
    "q": "Tình huống đặc biệt: GPO1 ở cấp Domain được gắn Enforced, VÀ GPO2 ở cấp OU Con cũng được gắn Enforced. Nếu hai GPO này xung đột cùng một thiết lập thì GPO nào thắng?",
    "hl": "cả hai cùng gắn Enforced",
    "cue": "GPO1 (Domain - Enforced) xung đột GPO2 (OU Con - Enforced)",
    "anchor": "GPO1 ở cấp CHA (Domain) thắng! (Với Enforced, cấp CAO hơn ưu tiên hơn)",
    "opts": {
      "A": "GPO2 ở OU Con thắng giống quy tắc LSDOU thường",
      "B": "GPO1 ở cấp Domain thắng vì giữa các GPO cùng Enforced, cấp cao hơn (cha) được ưu tiên hơn cấp thấp (con)",
      "C": "Hai GPO tự tắt nhau về Not Configured",
      "D": "GPO nào tạo sau cùng về thời gian sẽ thắng"
    },
    "ans": "B",
    "explain": "Một quy tắc cực hay bị lừa trong GPMC: với GPO thường thì con đè cha (LSDOU), nhưng giữa các GPO CÙNG ĐẶT ENFORCED thì cấp CHA (Domain) có quyền lực cao hơn và thắng cấp CON (OU)!",
    "tip": "GPO thường: Con đè Cha · Cùng Enforced: CHA (Domain) đè CON (OU)!",
    "isNew": true,
    "batch": "p3",
    "origId": 121,
    "sourceTag": "Mới thêm · Thực hành P3 #121"
  },
  {
    "id": 497,
    "topic": 10,
    "q": "Trong các phòng máy dùng chung (Kiosk hoặc Remote Desktop Server), muốn áp dụng User Configuration theo vị trí OU của CHIẾC MÁY TÍNH bất kể user nào đăng nhập vào, ta bật tính năng nào của Group Policy?",
    "hl": "theo vị trí OU của CHIẾC MÁY TÍNH",
    "cue": "Áp User Configuration theo OU của MÁY (Kiosk / RDS)",
    "anchor": "Group Policy Loopback Processing (chế độ Replace hoặc Merge)",
    "opts": {
      "A": "Block Inheritance",
      "B": "Group Policy Loopback Processing (Replace / Merge)",
      "C": "WMI Filtering",
      "D": "Item-level targeting"
    },
    "ans": "B",
    "explain": "Bình thường User Config chạy theo OU chứa tài khoản User. Bật 'Configure user Group Policy loopback processing mode' (Replace hoặc Merge) ép Windows lấy User Config từ các GPO gắn vào OU chứa MÁY TÍNH đó.",
    "tip": "Máy dùng chung/Kiosk muốn áp User Policy theo vị trí của MÁY → Loopback Processing!",
    "isNew": true,
    "batch": "p3",
    "origId": 122,
    "sourceTag": "Mới thêm · Thực hành P3 #122"
  },
  {
    "id": 498,
    "topic": 10,
    "q": "Điểm khác nhau giữa 'Group Policy Results Wizard' và 'Group Policy Modeling Wizard' trong GPMC là gì?",
    "hl": "Group Policy Results Wizard",
    "cue": "Khác biệt GP Results Wizard vs GP Modeling Wizard",
    "anchor": "Results thu thập thực tế từ máy đang online · Modeling mô phỏng (giả lập) tình huống",
    "opts": {
      "A": "Results thu thập chính sách THỰC TẾ đang áp trên một máy tính đang online; Modeling chạy mô phỏng giả lập (what-if) trước khi triển khai",
      "B": "Results dùng để tạo GPO mới; Modeling dùng để xóa GPO",
      "C": "Modeling chỉ chạy trên Workgroup; Results chỉ chạy trên Linux",
      "D": "Hai công cụ có chức năng giống hệt nhau"
    },
    "ans": "A",
    "explain": "Group Policy Results Wizard (tương tự gpresult từ xa) kết nối thẳng vào một máy tính thật đang bật để lấy báo cáo RSoP thực tế; còn Group Policy Modeling Wizard giả lập thử nghiệm trên DC mà không cần đụng máy trạm.",
    "tip": "Results = kết quả THẬT trên máy đang chạy · Modeling = MÔ PHỎNG giả lập!",
    "isNew": true,
    "batch": "p3",
    "origId": 123,
    "sourceTag": "Mới thêm · Thực hành P3 #123"
  },
  {
    "id": 499,
    "topic": 10,
    "q": "Cmdlet PowerShell nào xuất báo cáo HTML chi tiết toàn bộ các GPO hiện có trong Domain ra tệp C:\\gpo_report.html?",
    "hl": "xuất báo cáo HTML chi tiết toàn bộ các GPO",
    "cue": "PowerShell xuất báo cáo HTML tất cả GPO trong Domain",
    "anchor": "Get-GPOReport -All -ReportType Html -Path C:\\gpo_report.html",
    "opts": {
      "A": "gpresult /all /h C:\\gpo_report.html",
      "B": "Get-GPOReport -All -ReportType Html -Path C:\\gpo_report.html",
      "C": "Export-GPO -All -Path C:\\gpo_report.html",
      "D": "Show-GPO -Html C:\\gpo_report.html"
    },
    "ans": "B",
    "explain": "Cmdlet Get-GPOReport trong module GroupPolicy (kèm -All -ReportType Html -Path ...) xuất toàn bộ thiết lập của mọi GPO trong domain ra báo cáo HTML gọn đẹp để kiểm tra/lưu hồ sơ.",
    "tip": "Xuất báo cáo HTML GPO bằng PowerShell: Get-GPOReport -All -ReportType Html.",
    "isNew": true,
    "batch": "p3",
    "origId": 124,
    "sourceTag": "Mới thêm · Thực hành P3 #124"
  },
  {
    "id": 500,
    "topic": 10,
    "q": "Cặp cmdlet PowerShell nào dùng để sao lưu tất cả GPO trong Domain ra thư mục lưu trữ và khôi phục lại GPO khi lỡ cấu hình hỏng?",
    "hl": "sao lưu tất cả GPO",
    "cue": "PowerShell sao lưu & khôi phục GPO trên Domain",
    "anchor": "Backup-GPO và Restore-GPO",
    "opts": {
      "A": "Save-GPO và Load-GPO",
      "B": "Backup-GPO và Restore-GPO",
      "C": "Copy-GPO và Paste-GPO",
      "D": "LGPO.exe và secedit"
    },
    "ans": "B",
    "explain": "Module GroupPolicy cung cấp bộ lệnh chuẩn Backup-GPO (VD: Backup-GPO -All -Path C:\\GPOBackup) và Restore-GPO để sao lưu và phục hồi nguyên vẹn các GPO trên Domain.",
    "tip": "Local GPO dùng LGPO.exe · Domain GPO dùng Backup-GPO / Restore-GPO!",
    "isNew": true,
    "batch": "p3",
    "origId": 125,
    "sourceTag": "Mới thêm · Thực hành P3 #125"
  },
  {
    "id": 501,
    "topic": 9,
    "q": "Trong 3 loại Group Scope của Active Directory, nhóm phạm vi Global Group có đặc điểm gì về thành viên và phạm vi được cấp quyền?",
    "hl": "Global Group",
    "cue": "Global Group chứa ai & cấp quyền ở đâu?",
    "anchor": "Chứa tài khoản/Global group CÙNG domain · Cấp quyền ở MỌI domain tin cậy",
    "opts": {
      "A": "Chứa tài khoản và Global Group trong cùng domain; có thể được cấp quyền ở bất kỳ domain nào có trust trong forest",
      "B": "Chứa tài khoản từ mọi domain; chỉ cấp quyền được trong chính domain của nó",
      "C": "Chỉ dùng trên máy Workgroup, không dùng được trên Domain",
      "D": "Không thể chứa Domain User, chỉ chứa máy tính"
    },
    "ans": "A",
    "explain": "Trong mô hình phân quyền AD: Global Group gom người dùng cùng vai trò/phòng ban trong CÙNG domain (VD: NhanSu, KeToan), và có thể được lồng vào Domain Local Group để cấp quyền ở mọi domain tin cậy.",
    "tip": "Global = gom người CÙNG domain → đem đi cấp quyền ở MỌI domain!",
    "isNew": true,
    "batch": "p3",
    "origId": 126,
    "sourceTag": "Mới thêm · Thực hành P3 #126"
  },
  {
    "id": 502,
    "topic": 9,
    "q": "Nhóm phạm vi Domain Local Group trong Active Directory được thiết kế chủ yếu cho mục đích nào?",
    "hl": "Domain Local Group",
    "cue": "Mục đích chính của Domain Local Group trong AD",
    "anchor": "Đại diện tài nguyên & gán quyền (NTFS/Share) trong CHÍNH domain của nó",
    "opts": {
      "A": "Gán trực tiếp quyền truy cập lên tài nguyên nằm trong CHÍNH domain của nó (có thể chứa thành viên từ mọi domain tin cậy)",
      "B": "Thay thế hoàn toàn tài khoản Administrator cục bộ trên mọi máy trạm",
      "C": "Nhân bản danh sách thành viên lên Global Catalog toàn Forest",
      "D": "Chỉ chứa các tài khoản cục bộ trong file SAM"
    },
    "ans": "A",
    "explain": "Theo nguyên tắc A-G-DL-P: Domain Local Group đại diện cho tài nguyên (VD: DL_Data_Modify) nằm trong CHÍNH domain đó, nhận thành viên (user/Global/Universal group) từ mọi domain tin cậy.",
    "tip": "Domain Local = nhận từ MỌI domain → chỉ gán quyền cho tài nguyên TRONG domain mình!",
    "isNew": true,
    "batch": "p3",
    "origId": 127,
    "sourceTag": "Mới thêm · Thực hành P3 #127"
  },
  {
    "id": 503,
    "topic": 9,
    "q": "Điểm đặc biệt của Universal Group liên quan đến Global Catalog (GC) là gì?",
    "hl": "Universal Group",
    "cue": "Đặc điểm Universal Group liên quan tới Global Catalog",
    "anchor": "Danh sách thành viên được lưu & nhân bản trong Global Catalog toàn Forest",
    "opts": {
      "A": "Danh sách thành viên của Universal Group được lưu và nhân bản trong Global Catalog trên toàn Forest",
      "B": "Universal Group không cần đến Global Catalog khi đăng nhập",
      "C": "Universal Group chỉ chứa được tài khoản cục bộ",
      "D": "Universal Group không thể dùng để phân quyền"
    },
    "ans": "A",
    "explain": "Universal Group có thể chứa thành viên từ mọi domain trong Forest và cấp quyền trên toàn Forest. Vì danh sách thành viên được lưu trong Global Catalog nên không nên thay đổi thành viên quá thường xuyên để tránh tốn băng thông nhân bản GC.",
    "tip": "Universal Group = thành viên nhân bản toàn Forest qua Global Catalog (GC)!",
    "isNew": true,
    "batch": "p3",
    "origId": 128,
    "sourceTag": "Mới thêm · Thực hành P3 #128"
  },
  {
    "id": 504,
    "topic": 9,
    "q": "Lệnh gõ trong hộp thoại Run để mở nhanh công cụ Active Directory Users and Computers (ADUC) là gì?",
    "hl": "mở nhanh công cụ Active Directory Users and Computers",
    "cue": "Lệnh Run mở nhanh ADUC",
    "anchor": "dsa.msc",
    "opts": {
      "A": "lusrmgr.msc",
      "B": "dsa.msc",
      "C": "gpmc.msc",
      "D": "secpol.msc"
    },
    "ans": "B",
    "explain": "Cặp lệnh cực dễ nhầm: lusrmgr.msc mở Local Users and Groups (máy cục bộ), còn dsa.msc (Directory Service Administration) mở Active Directory Users and Computers (ADUC) trên Domain.",
    "tip": "Local User = lusrmgr.msc · Domain User (ADUC) = dsa.msc!",
    "isNew": true,
    "batch": "p3",
    "origId": 129,
    "sourceTag": "Mới thêm · Thực hành P3 #129"
  },
  {
    "id": 505,
    "topic": 9,
    "q": "Tính năng 'Saved Queries' trong ADUC dùng để làm gì?",
    "hl": "Saved Queries",
    "cue": "Công dụng của 'Saved Queries' trong ADUC",
    "anchor": "Lưu các bộ lọc truy vấn LDAP tái sử dụng (VD tìm nhanh user bị disabled / sắp hết hạn)",
    "opts": {
      "A": "Sao lưu toàn bộ tệp NTDS.dit ra ổ đĩa ngoài",
      "B": "Tạo và lưu các bộ lọc truy vấn tìm kiếm đối tượng AD để dùng lại nhiều lần (VD: tìm mọi user đang bị disable)",
      "C": "Ghi lại lịch sử mật khẩu cũ của user",
      "D": "Cấu hình đường dẫn Roaming Profile tự động"
    },
    "ans": "B",
    "explain": "Saved Queries trong ADUC giúp admin tạo các câu truy vấn LDAP (như tất cả tài khoản đang Disabled, tài khoản không đổi mật khẩu 90 ngày...) và lưu lại để bấm xem nhanh bất cứ lúc nào.",
    "tip": "Saved Queries = bộ lọc tìm kiếm nhanh đối tượng AD dùng lại được nhiều lần.",
    "isNew": true,
    "batch": "p3",
    "origId": 130,
    "sourceTag": "Mới thêm · Thực hành P3 #130"
  },
  {
    "id": 506,
    "topic": 9,
    "q": "Khi tạo mới một tài khoản Domain User trong ADUC, tài khoản đó mặc định được gán vào nhóm chính (Primary Group) nào?",
    "hl": "Primary Group",
    "cue": "Domain User mới tạo mặc định thuộc nhóm chính nào?",
    "anchor": "Domain Users",
    "opts": {
      "A": "Users (cục bộ)",
      "B": "Domain Users",
      "C": "Domain Admins",
      "D": "Domain Guests"
    },
    "ans": "B",
    "explain": "Local user mới mặc định vào nhóm Users, còn mọi Domain User mới tạo trong AD mặc định thuộc nhóm Domain Users (là Primary Group).",
    "tip": "Local user → Users · Domain user → Domain Users!",
    "isNew": true,
    "batch": "p3",
    "origId": 131,
    "sourceTag": "Mới thêm · Thực hành P3 #131"
  },
  {
    "id": 507,
    "topic": 9,
    "q": "Khi một máy trạm mới gia nhập Domain theo cách thông thường (không tạo trước tài khoản máy trong OU riêng), đối tượng Computer của máy đó mặc định xuất hiện ở đâu trong ADUC?",
    "hl": "mặc định xuất hiện ở đâu",
    "cue": "Máy mới join Domain mặc định nằm ở đâu trong ADUC?",
    "anchor": "Container mặc định 'Computers'",
    "opts": {
      "A": "OU Domain Controllers",
      "B": "Container mặc định Computers",
      "C": "Container mặc định Users",
      "D": "Container Builtin"
    },
    "ans": "B",
    "explain": "Mặc định mọi máy trạm/member server mới join domain sẽ được AD đặt vào container 'Computers'. Vì container này không link GPO được, admin thường phải chuyển máy sang OU phù hợp (hoặc đổi nơi mặc định bằng redircmp).",
    "tip": "Máy mới join Domain mặc định rơi vào container 'Computers' (chưa gắn GPO được!).",
    "isNew": true,
    "batch": "p3",
    "origId": 132,
    "sourceTag": "Mới thêm · Thực hành P3 #132"
  },
  {
    "id": 508,
    "topic": 9,
    "q": "Lệnh CMD nào trên Domain Controller đổi vị trí lưu mặc định của các máy tính mới join domain từ container 'Computers' sang một OU tự tạo (VD OU=MayTram)?",
    "hl": "đổi vị trí lưu mặc định của các máy tính mới join domain",
    "cue": "CMD đổi nơi chứa mặc định cho máy mới join domain sang 1 OU",
    "anchor": "redircmp OU=MayTram,DC=fit,DC=local",
    "opts": {
      "A": "redircmp OU=MayTram,DC=fit,DC=local",
      "B": "redirusr OU=MayTram,DC=fit,DC=local",
      "C": "netdom move Computers",
      "D": "dcpromo /redirect"
    },
    "ans": "A",
    "explain": "redircmp (Redirect Computers) đổi thùng chứa mặc định cho máy tính mới join domain sang một OU để máy tự nhận GPO ngay lập tức sau khi join!",
    "tip": "Đổi đích mặc định Computer = redircmp · Đổi đích mặc định User = redirusr!",
    "isNew": true,
    "batch": "p3",
    "origId": 133,
    "sourceTag": "Mới thêm · Thực hành P3 #133"
  },
  {
    "id": 509,
    "topic": 9,
    "q": "Lệnh CMD nào tương tự redircmp nhưng dùng để đổi vị trí lưu mặc định của các Domain User mới tạo bằng công cụ cũ (như net user /domain) sang một OU chỉ định?",
    "hl": "vị trí lưu mặc định của các Domain User mới tạo",
    "cue": "CMD đổi thùng chứa mặc định cho Domain User mới sang 1 OU",
    "anchor": "redirusr OU=NhanVien,DC=fit,DC=local",
    "opts": {
      "A": "redircmp OU=NhanVien,DC=fit,DC=local",
      "B": "redirusr OU=NhanVien,DC=fit,DC=local",
      "C": "moveuser OU=NhanVien",
      "D": "dsadd user /default"
    },
    "ans": "B",
    "explain": "Cặp lệnh song sinh của Windows Server AD: redircmp chuyển hướng container mặc định cho Computers, còn redirusr (Redirect Users) chuyển hướng container mặc định cho Users sang một OU.",
    "tip": "cmp = Computer (redircmp) · usr = User (redirusr).",
    "isNew": true,
    "batch": "p3",
    "origId": 134,
    "sourceTag": "Mới thêm · Thực hành P3 #134"
  },
  {
    "id": 510,
    "topic": 9,
    "q": "Công cụ quản trị đồ họa hiện đại (có từ Windows Server 2008 R2 trở đi, chạy trên nền PowerShell) giúp quản trị đối tượng AD, bật AD Recycle Bin và tạo Fine-Grained Password Policy (PSO) trực quan là gì?",
    "hl": "chạy trên nền PowerShell",
    "cue": "Công cụ đồ họa hiện đại bật AD Recycle Bin & tạo PSO trực quan",
    "anchor": "Active Directory Administrative Center (ADAC / dsac.exe)",
    "opts": {
      "A": "Active Directory Administrative Center (ADAC / dsac.exe)",
      "B": "Local Users and Groups (lusrmgr.msc)",
      "C": "Computer Management (compmgmt.msc)",
      "D": "Disk Management (diskmgmt.msc)"
    },
    "ans": "A",
    "explain": "Active Directory Administrative Center (ADAC, mở bằng dsac.exe) là công cụ quản trị AD thế hệ mới dựa trên PowerShell (có sẵn PowerShell History Viewer), hỗ trợ giao diện đồ họa để bật AD Recycle Bin và tạo PSO rất tiện.",
    "tip": "Bật AD Recycle Bin / tạo PSO bằng giao diện dễ nhất = ADAC (dsac.exe)!",
    "isNew": true,
    "batch": "p3",
    "origId": 135,
    "sourceTag": "Mới thêm · Thực hành P3 #135"
  },
  {
    "id": 511,
    "topic": 9,
    "q": "Khi triển khai Roaming Profile cho máy trạm Windows 7 / Windows 10, vì sao trên Server thư mục profile của user u1 thường tự được gắn thêm hậu tố như 'u1.V2' hoặc 'u1.V6'?",
    "hl": "hậu tố như 'u1.V2' hoặc 'u1.V6'",
    "cue": "Vì sao thư mục Roaming Profile trên server có đuôi .V2 / .V6?",
    "anchor": "Tách phiên bản cấu trúc Profile giữa các đời Windows khác nhau để tránh hỏng/xung đột",
    "opts": {
      "A": "Do bị lỗi phân quyền Share nên Windows đổi tên",
      "B": "Windows tự thêm hậu tố phiên bản để phân tách cấu trúc Profile giữa các đời Windows khác nhau, tránh xung đột/hỏng profile",
      "C": "Do hệ thống tạo ra nhiều bản sao trùng lặp",
      "D": "Vì user đăng nhập quá 2 lần trong ngày"
    },
    "ans": "B",
    "explain": "Các thế hệ Windows (Vista/7 = V2, Win 8 = V3, Win 10/11 = V6...) có cấu trúc thư mục profile khác nhau. Hậu tố .V2/.V6 giúp cùng 1 user đăng nhập trên nhiều đời Windows không bị ghi đè làm hỏng profile của nhau.",
    "tip": "Đuôi .V2 / .V6 = tách biệt phiên bản Windows tránh xung đột Roaming Profile.",
    "isNew": true,
    "batch": "p3",
    "origId": 136,
    "sourceTag": "Mới thêm · Thực hành P3 #136"
  },
  {
    "id": 512,
    "topic": 9,
    "q": "Điểm khác nhau cốt lõi về cách hoạt động giữa Home Folder và Roaming Profile là gì?",
    "hl": "Home Folder và Roaming Profile",
    "cue": "Khác biệt cốt lõi Home Folder vs Roaming Profile",
    "anchor": "Roaming Profile tải toàn bộ cài đặt/Desktop về máy lúc logon · Home Folder chỉ map ổ mạng mở trực tiếp trên server",
    "opts": {
      "A": "Roaming Profile đồng bộ cấu hình & Desktop về máy lúc logon/logoff; Home Folder chỉ map ổ mạng lưu dữ liệu trực tiếp trên server nên không làm chậm logon",
      "B": "Home Folder bắt buộc tải toàn bộ dữ liệu về máy trạm mỗi lần đăng nhập",
      "C": "Roaming Profile chỉ dùng trên máy Workgroup, Home Folder chỉ dùng trên Domain",
      "D": "Cả hai đều lưu cục bộ trên ổ C: của máy trạm và không đi theo user"
    },
    "ans": "A",
    "explain": "Roaming Profile đồng bộ nguyên gói hồ sơ cá nhân (Desktop, AppData, cài đặt) qua mạng lúc đăng nhập và đăng xuất; còn Home Folder chỉ ánh xạ 1 ký tự ổ đĩa (VD Z:) trỏ trực tiếp lên server, mở file nào tải file đó nên đăng nhập rất nhanh.",
    "tip": "Roaming Profile = tải cả ba-lô lúc logon/logoff · Home Folder = mở thẳng ổ đĩa mạng Z:!",
    "isNew": true,
    "batch": "p3",
    "origId": 137,
    "sourceTag": "Mới thêm · Thực hành P3 #137"
  },
  {
    "id": 513,
    "topic": 9,
    "q": "Nhân viên sử dụng Roaming Profile có thói quen lưu hàng chục GB video và bộ cài phần mềm ngay trên màn hình Desktop. Hậu quả dễ thấy nhất là gì?",
    "hl": "hàng chục GB video",
    "cue": "Lưu file cực nặng trên Desktop khi dùng Roaming Profile → hậu quả?",
    "anchor": "Quá trình Log on và Log off cực kỳ chậm (phải copy cả chục GB qua mạng mỗi lần)",
    "opts": {
      "A": "Mật khẩu user tự động bị reset",
      "B": "Quá trình Log on và Log off trở nên rất chậm và nghẽn mạng vì phải đồng bộ toàn bộ dữ liệu đó qua mạng",
      "C": "Máy trạm bị đẩy ra khỏi Domain",
      "D": "Không ảnh hưởng gì vì Desktop không thuộc Roaming Profile"
    },
    "ans": "B",
    "explain": "Thư mục Desktop nằm bên trong User Profile! Nếu để dữ liệu hàng chục GB trên Desktop mà không dùng Folder Redirection hay Home Folder, mỗi lần logon/logoff mạng sẽ phải copy toàn bộ số GB đó gây treo chậm nặng.",
    "tip": "Khắc phục nhược điểm này của Roaming Profile: kết hợp Home Folder hoặc Folder Redirection!",
    "isNew": true,
    "batch": "p3",
    "origId": 138,
    "sourceTag": "Mới thêm · Thực hành P3 #138"
  },
  {
    "id": 514,
    "topic": 9,
    "q": "Trong ADUC → Properties của Domain User → tab Account, tùy chọn 'User must change password at next logon' KHÔNG thể bật đồng thời với tùy chọn nào?",
    "hl": "KHÔNG thể bật đồng thời",
    "cue": "Tùy chọn xung đột với 'User must change password at next logon'",
    "anchor": "'Password never expires' hoặc 'User cannot change password'",
    "opts": {
      "A": "Account is disabled",
      "B": "Password never expires hoặc User cannot change password",
      "C": "Logon Hours",
      "D": "Log On To"
    },
    "ans": "B",
    "explain": "Về mặt logic, không thể vừa ép user đổi mật khẩu ở lần đăng nhập sau, vừa cấm user đổi mật khẩu ('User cannot change password') hoặc đặt mật khẩu không bao giờ hết hạn ('Password never expires') — ADUC sẽ báo lỗi xung đột ngay!",
    "tip": "Bắt đổi pass lần tới ≠ Cấm đổi pass / Pass không bao giờ hết hạn.",
    "isNew": true,
    "batch": "p3",
    "origId": 139,
    "sourceTag": "Mới thêm · Thực hành P3 #139"
  },
  {
    "id": 515,
    "topic": 9,
    "q": "Khi nhân viên quên mật khẩu và nhờ admin đặt lại mật khẩu tạm bằng chuột phải → Reset Password... trong ADUC, tùy chọn nào nên tích kèm theo đúng chuẩn bảo mật?",
    "hl": "Reset Password...",
    "cue": "Chuẩn bảo mật khi Admin Reset Password cho user trong ADUC",
    "anchor": "User must change password at next logon",
    "opts": {
      "A": "Password never expires",
      "B": "User must change password at next logon",
      "C": "User cannot change password",
      "D": "Store password using reversible encryption"
    },
    "ans": "B",
    "explain": "Khi cấp mật khẩu tạm qua Reset Password, luôn tích 'User must change password at next logon' để ngay khi đăng nhập nhân viên tự đặt mật khẩu riêng mà ngay cả admin cũng không biết.",
    "tip": "Reset Password tạm → luôn tích 'User must change password at next logon'!",
    "isNew": true,
    "batch": "p3",
    "origId": 140,
    "sourceTag": "Mới thêm · Thực hành P3 #140"
  },
  {
    "id": 516,
    "topic": 9,
    "q": "Trong ADUC, để kiểm tra nhanh một Domain User đang là thành viên của những nhóm nào, ta mở Properties của user đó và xem ở tab nào?",
    "hl": "đang là thành viên của những nhóm nào",
    "cue": "Tab xem danh sách nhóm mà 1 User đang tham gia trong ADUC",
    "anchor": "Tab Member Of",
    "opts": {
      "A": "Tab Members",
      "B": "Tab Member Of",
      "C": "Tab Managed By",
      "D": "Tab Profile"
    },
    "ans": "B",
    "explain": "Rất dễ phân biệt theo ngữ nghĩa tiếng Anh: trên đối tượng User là tab 'Member Of' (tôi là thành viên của nhóm nào), còn trên đối tượng Group là tab 'Members' (ai là thành viên của nhóm này) và 'Managed By' (ai quản lý nhóm này).",
    "tip": "Trên User = Member Of · Trên Group = Members (ai trong nhóm) & Managed By (ai quản lý).",
    "isNew": true,
    "batch": "p3",
    "origId": 141,
    "sourceTag": "Mới thêm · Thực hành P3 #141"
  },
  {
    "id": 517,
    "topic": 9,
    "q": "Trong Delegation of Control Wizard trên OU KinhDoanh, quản trị viên chỉ muốn ủy quyền cho nhóm Helpdesk đặt lại mật khẩu nhân viên (KHÔNG cho tạo hay xóa tài khoản). Tác vụ chuẩn nào nên tích?",
    "hl": "chỉ muốn ủy quyền cho nhóm Helpdesk đặt lại mật khẩu",
    "cue": "Delegate Control: chỉ ủy quyền reset pass (không tạo/xóa user)",
    "anchor": "Reset user passwords and force password change at next logon",
    "opts": {
      "A": "Create, delete, and manage user accounts",
      "B": "Reset user passwords and force password change at next logon",
      "C": "Create, delete, and manage groups",
      "D": "Manage Group Policy links"
    },
    "ans": "B",
    "explain": "Theo nguyên tắc quyền tối thiểu (Least Privilege), Delegation of Control Wizard có sẵn tác vụ tách riêng 'Reset user passwords and force password change at next logon' cho Helpdesk mà không trao quyền tạo/xóa tài khoản.",
    "tip": "Nguyên tắc quyền tối thiểu: Helpdesk chỉ cần reset pass → chọn đúng tác vụ Reset user passwords!",
    "isNew": true,
    "batch": "p3",
    "origId": 142,
    "sourceTag": "Mới thêm · Thực hành P3 #142"
  },
  {
    "id": 518,
    "topic": 9,
    "q": "Quản trị viên cài bộ RSAT lên máy trạm của nhân viên Helpdesk (đăng nhập bằng tài khoản Domain User thường, chỉ được Delegate quyền reset password trên OU BanHang). Nhân viên này mở ADUC từ máy trạm thì làm được gì?",
    "hl": "cài bộ RSAT lên máy trạm của nhân viên Helpdesk",
    "cue": "User thường cài RSAT + chỉ được Delegate trên OU BanHang → làm được gì?",
    "anchor": "Chỉ thực hiện đúng quyền reset password trên OU BanHang (RSAT không tự tăng quyền!)",
    "opts": {
      "A": "Có toàn quyền Domain Admin vì đã cài RSAT",
      "B": "Chỉ thực hiện được đúng quyền reset password trong OU BanHang; không tạo/xóa hay chỉnh sửa OU khác được",
      "C": "Không mở được ADUC nếu không thuộc nhóm Domain Admins",
      "D": "Có thể xóa toàn bộ OU trong Domain"
    },
    "ans": "B",
    "explain": "RSAT chỉ là giao diện quản trị từ xa; mọi thao tác gửi lên DC vẫn bị kiểm tra theo quyền ACL thực tế của tài khoản đang đăng nhập. Vì vậy nhân viên Helpdesk chỉ làm được đúng quyền đã ủy quyền!",
    "tip": "RSAT = 'cái điều khiển từ xa' · Quyền thật sự vẫn do AD/Delegate Control quyết định!",
    "isNew": true,
    "batch": "p3",
    "origId": 143,
    "sourceTag": "Mới thêm · Thực hành P3 #143"
  },
  {
    "id": 519,
    "topic": 9,
    "q": "Cmdlet PowerShell nào thêm Domain User 'u1' vào Domain Group 'NhanSu' trong Active Directory?",
    "hl": "Domain User 'u1' vào Domain Group 'NhanSu'",
    "cue": "PowerShell thêm Domain User u1 vào Domain Group NhanSu",
    "anchor": "Add-ADGroupMember -Identity 'NhanSu' -Members 'u1'",
    "opts": {
      "A": "Add-LocalGroupMember -Group \"NhanSu\" -Member \"u1\"",
      "B": "Add-ADGroupMember -Identity \"NhanSu\" -Members \"u1\"",
      "C": "New-ADGroup -Name \"NhanSu\" -User \"u1\"",
      "D": "Set-ADUser -Identity \"u1\" -Group \"NhanSu\""
    },
    "ans": "B",
    "explain": "So sánh cặp lệnh dễ nhầm: Local Group dùng Add-LocalGroupMember (-Group, -Member), còn Domain Group trong Active Directory dùng Add-ADGroupMember (-Identity, -Members).",
    "tip": "Local = Add-LocalGroupMember · AD Domain = Add-ADGroupMember!",
    "isNew": true,
    "batch": "p3",
    "origId": 144,
    "sourceTag": "Mới thêm · Thực hành P3 #144"
  },
  {
    "id": 520,
    "topic": 9,
    "q": "Đoạn lệnh PowerShell sau làm gì cho tài khoản Domain User 'u1'? Set-ADUser -Identity \"u1\" -ChangePasswordAtLogon $true",
    "hl": "-ChangePasswordAtLogon $true",
    "cue": "Set-ADUser -Identity 'u1' -ChangePasswordAtLogon $true",
    "anchor": "Bật tùy chọn bắt buộc u1 đổi mật khẩu ở lần đăng nhập kế tiếp",
    "opts": {
      "A": "Đặt mật khẩu của u1 không bao giờ hết hạn",
      "B": "Bật tùy chọn 'User must change password at next logon' cho u1",
      "C": "Khóa tài khoản u1 ngay lập tức",
      "D": "Xóa tài khoản u1 khỏi Active Directory"
    },
    "ans": "B",
    "explain": "Tham số -ChangePasswordAtLogon $true của Set-ADUser tương ứng trực tiếp với ô tích 'User must change password at next logon' trong giao diện ADUC.",
    "tip": "-ChangePasswordAtLogon $true = User must change password at next logon.",
    "isNew": true,
    "batch": "p3",
    "origId": 145,
    "sourceTag": "Mới thêm · Thực hành P3 #145"
  },
  {
    "id": 521,
    "topic": 10,
    "q": "Trong tab Details của một GPO trong GPMC, thuộc tính 'GPO Status' hỗ trợ đúng 4 trạng thái nào?",
    "hl": "GPO Status",
    "cue": "4 trạng thái của 'GPO Status' trong tab Details (GPMC)",
    "anchor": "Enabled · All settings disabled · Computer config disabled · User config disabled",
    "opts": {
      "A": "Enabled; Disabled; Not Configured; Enforced",
      "B": "Enabled; All settings disabled; Computer configuration settings disabled; User configuration settings disabled",
      "C": "Allow; Deny; Inherited; Explicit",
      "D": "Local; Site; Domain; OU"
    },
    "ans": "B",
    "explain": "Đừng nhầm với 3 trạng thái của từng Policy! Một đối tượng GPO (ở tab Details → GPO Status) có 4 trạng thái: bật cả 2 nhánh (Enabled), tắt cả 2 nhánh (All settings disabled), tắt riêng nhánh Computer, hoặc tắt riêng nhánh User.",
    "tip": "1 Policy lẻ = 3 trạng thái · 1 GPO (GPO Status) = 4 trạng thái (Cả 2 / Tắt hết / Tắt Computer / Tắt User)!",
    "isNew": true,
    "batch": "p3",
    "origId": 146,
    "sourceTag": "Mới thêm · Thực hành P3 #146"
  },
  {
    "id": 522,
    "topic": 10,
    "q": "GPO 'KhoaUSB' đang được link đồng thời vào 3 OU: KeToan, NhanSu, KinhDoanh. Muốn tạm ngưng tác dụng của GPO này CHỈ riêng trên OU KeToan (2 OU kia vẫn áp dụng bình thường), ta làm gì?",
    "hl": "CHỈ riêng trên OU KeToan",
    "cue": "Tạm tắt GPO chỉ riêng trên 1 OU (giữ nguyên link & các OU khác)",
    "anchor": "Chuột phải GPO link dưới OU KeToan → bỏ tích 'Link Enabled'",
    "opts": {
      "A": "Đặt GPO Status = All settings disabled",
      "B": "Chuột phải vào GPO link dưới OU KeToan và bỏ tích 'Link Enabled'",
      "C": "Xóa GPO 'KhoaUSB' trong mục Group Policy Objects",
      "D": "Bật Enforced cho GPO link ở OU KeToan"
    },
    "ans": "B",
    "explain": "Bỏ chọn 'Link Enabled' chỉ tạm tắt liên kết tại đúng OU KeToan (2 OU kia vẫn chạy bình thường), còn đặt 'All settings disabled' sẽ làm tê liệt GPO trên cả 3 OU!",
    "tip": "Tắt riêng 1 OU = bỏ Link Enabled · Tắt toàn bộ mọi OU = All settings disabled.",
    "isNew": true,
    "batch": "p3",
    "origId": 147,
    "sourceTag": "Mới thêm · Thực hành P3 #147"
  },
  {
    "id": 523,
    "topic": 10,
    "q": "Trên OU KeToan có 2 GPO (không Enforced): GPO1 (Link Order = 1) đặt Chính sách X = Enabled; GPO2 (Link Order = 2) đặt Chính sách X = Disabled và Chính sách Y = Enabled. Kết quả cuối cùng áp cho user trong OU KeToan là gì?",
    "hl": "Chính sách X = Enabled",
    "cue": "OU có GPO1 (Order 1: X=On) & GPO2 (Order 2: X=Off, Y=On)",
    "anchor": "X = Enabled (Order 1 thắng xung đột) VÀ Y = Enabled (không xung đột vẫn áp!)",
    "opts": {
      "A": "X = Enabled và Y = Not Configured (GPO2 bị bỏ qua hoàn toàn)",
      "B": "X = Enabled và Y = Enabled (X lấy theo Order 1 vì xung đột; Y không xung đột nên vẫn nhận từ GPO2)",
      "C": "X = Disabled và Y = Enabled",
      "D": "Cả X và Y đều Disabled"
    },
    "ans": "B",
    "explain": "Nguyên tắc cộng gộp GPO cực kỳ quan trọng: các thiết lập KHÔNG xung đột (như Y ở GPO2) luôn được cộng gộp áp dụng; chỉ thiết lập nào XUNG ĐỘT (như X) mới xét theo Link Order nhỏ nhất (GPO1 thắng)!",
    "tip": "Không xung đột = CỘNG GỘP cả hai · Xung đột = Order nhỏ nhất (số 1) thắng!",
    "isNew": true,
    "batch": "p3",
    "origId": 148,
    "sourceTag": "Mới thêm · Thực hành P3 #148"
  },
  {
    "id": 524,
    "topic": 10,
    "q": "Trong tab 'Group Policy Inheritance' của một OU trong GPMC, danh sách GPO hiển thị theo nguyên tắc nào?",
    "hl": "Group Policy Inheritance",
    "cue": "Tab 'Group Policy Inheritance' của OU hiển thị gì?",
    "anchor": "Toàn bộ GPO áp lên OU xếp theo Precedence 1, 2, 3... (trên cùng mạnh nhất, đã xét Block & Enforced)",
    "opts": {
      "A": "Chỉ hiển thị các GPO link trực tiếp ở OU, không tính GPO từ Domain",
      "B": "Hiển thị tổng hợp các GPO có hiệu lực lên OU xếp theo cột Precedence (1 là cao nhất), đã tính sẵn Block Inheritance và Enforced",
      "C": "Hiển thị danh sách mật khẩu user trong OU",
      "D": "Chỉ dùng để đổi tên hiển thị của GPO"
    },
    "ans": "B",
    "explain": "Tab Group Policy Inheritance giúp admin nhìn 1 phát ra ngay thứ tự thắng–thua cuối cùng (Precedence 1, 2, 3...) của mọi GPO áp lên OU đó mà không cần tự nhẩm LSDOU + Block + Enforced.",
    "tip": "Muốn biết GPO nào thắng ở 1 OU → mở tab Group Policy Inheritance xem dòng số 1!",
    "isNew": true,
    "batch": "p3",
    "origId": 149,
    "sourceTag": "Mới thêm · Thực hành P3 #149"
  },
  {
    "id": 525,
    "topic": 10,
    "q": "GPO_Site được link ở cấp Site và GPO_Domain (không Enforced) được link ở cấp Domain. Nếu cả hai cùng cấu hình xung đột một thiết lập cho máy tính trong Domain đó thì GPO nào thắng?",
    "hl": "cấp Site và GPO_Domain",
    "cue": "Xung đột giữa GPO cấp Site và GPO cấp Domain (không Enforced)",
    "anchor": "GPO_Domain thắng (theo thứ tự L → S → D → OU, Domain áp sau Site)",
    "opts": {
      "A": "GPO_Site thắng vì Site rộng hơn",
      "B": "GPO_Domain thắng vì trong thứ tự LSDOU, Domain áp dụng sau Site nên ghi đè Site",
      "C": "Hai GPO tự triệt tiêu nhau",
      "D": "Local Policy ghi đè cả hai"
    },
    "ans": "B",
    "explain": "Theo đúng chuỗi LSDOU (Local → Site → Domain → OU), cấp áp dụng sau luôn ghi đè cấp áp trước. Do đó Domain ghi đè Site, và OU ghi đè Domain (trừ khi cấp trên đặt Enforced).",
    "tip": "Nhớ chiều mạnh dần của LSDOU: Local < Site < Domain < OU!",
    "isNew": true,
    "batch": "p3",
    "origId": 150,
    "sourceTag": "Mới thêm · Thực hành P3 #150"
  },
  {
    "id": 526,
    "topic": 10,
    "q": "Một GPO chỉ cấu hình các thiết lập trong nhánh Computer Configuration (nhánh User Configuration để trống). Để tối ưu tốc độ xử lý đăng nhập cho người dùng, nên chỉnh GPO Status thành gì?",
    "hl": "chỉ cấu hình các thiết lập trong nhánh Computer Configuration",
    "cue": "GPO chỉ dùng Computer Config → tắt nhánh nào để tối ưu?",
    "anchor": "User configuration settings disabled",
    "opts": {
      "A": "Computer configuration settings disabled",
      "B": "User configuration settings disabled",
      "C": "All settings disabled",
      "D": "Enforced"
    },
    "ans": "B",
    "explain": "GPO chỉ dùng nhánh nào thì giữ nhánh đó và tắt nhánh rỗng còn lại đi: chỉ dùng Computer Config → đặt 'User configuration settings disabled' (ngược lại chỉ dùng User Config → tắt Computer Config).",
    "tip": "Dùng Computer → tắt User · Dùng User → tắt Computer!",
    "isNew": true,
    "batch": "p3",
    "origId": 151,
    "sourceTag": "Mới thêm · Thực hành P3 #151"
  },
  {
    "id": 527,
    "topic": 10,
    "q": "Central Store dùng để lưu tập trung các tệp mẫu chính sách .admx và .adml cho toàn bộ Domain được đặt tại đường dẫn nào?",
    "hl": "Central Store",
    "cue": "Đường dẫn Central Store (.admx/.adml) của Domain",
    "anchor": "\\\\<domain>\\SYSVOL\\<domain>\\Policies\\PolicyDefinitions",
    "opts": {
      "A": "\\\\<domain>\\SYSVOL\\<domain>\\Policies\\PolicyDefinitions",
      "B": "C:\\Windows\\System32\\config\\PolicyDefinitions",
      "C": "C:\\Windows\\NTDS\\ADMX",
      "D": "\\\\<domain>\\NETLOGON\\Templates"
    },
    "ans": "A",
    "explain": "Tạo thư mục PolicyDefinitions bên trong \\\\<domain>\\SYSVOL\\<domain>\\Policies\\ và chép bộ .admx/.adml vào đó sẽ kích hoạt Central Store — tự động nhân bản tới mọi DC để tất cả admin dùng chung 1 bộ mẫu chuẩn.",
    "tip": "Local = C:\\Windows\\PolicyDefinitions · Domain Central Store = SYSVOL\\...\\Policies\\PolicyDefinitions!",
    "isNew": true,
    "batch": "p3",
    "origId": 152,
    "sourceTag": "Mới thêm · Thực hành P3 #152"
  },
  {
    "id": 528,
    "topic": 10,
    "q": "Lợi ích lớn nhất của việc triển khai Central Store trong SYSVOL cho môi trường có nhiều quản trị viên / nhiều máy cài RSAT là gì?",
    "hl": "nhiều quản trị viên",
    "cue": "Lợi ích chính của Central Store (.admx/.adml) trong Domain",
    "anchor": "Tất cả admin mở GPMC đều thấy chung 1 bộ Administrative Templates đồng nhất, không lệch phiên bản",
    "opts": {
      "A": "Tự động mã hóa ổ cứng các máy trạm",
      "B": "Đảm bảo mọi quản trị viên mở GPMC từ bất kỳ DC hay máy RSAT nào đều dùng chung một bộ Administrative Templates (.admx/.adml) đồng nhất",
      "C": "Thay thế hoàn toàn vai trò DNS Server",
      "D": "Tự động tăng tốc độ mạng LAN lên 10 Gbps"
    },
    "ans": "B",
    "explain": "Nếu không có Central Store, GPMC sẽ đọc file .admx cục bộ trên từng máy admin nên máy Win 10 và máy Server 2012 sẽ hiển thị thiếu/lệch policy nhau. Central Store giải quyết triệt để vấn đề này.",
    "tip": "Central Store = 1 kho ADMX chuẩn chung cho cả team quản trị AD!",
    "isNew": true,
    "batch": "p3",
    "origId": 153,
    "sourceTag": "Mới thêm · Thực hành P3 #153"
  },
  {
    "id": 529,
    "topic": 10,
    "q": "Bên trong thư mục {GUID} của một GPO tại SYSVOL\\<domain>\\Policies\\{GUID}, hai thư mục con chuẩn tách biệt phần cấu hình Máy và phần cấu hình Người dùng tên là gì?",
    "hl": "hai thư mục con chuẩn",
    "cue": "2 thư mục con chuẩn trong mỗi thư mục {GUID} của GPO trên SYSVOL",
    "anchor": "Machine và User",
    "opts": {
      "A": "Computer và Account",
      "B": "Machine và User",
      "C": "Local và Domain",
      "D": "Allow và Deny"
    },
    "ans": "B",
    "explain": "Trong thư mục GPT của mỗi GPO (SYSVOL\\sysvol\\<domain>\\Policies\\{GUID}) luôn có 2 thư mục con tên là 'Machine' (chứa Computer Configuration\\Registry.pol) và 'User' (chứa User Configuration\\Registry.pol), kèm tệp GPT.INI.",
    "tip": "Trong {GUID} của GPO: thư mục Machine + thư mục User + file GPT.INI!",
    "isNew": true,
    "batch": "p3",
    "origId": 154,
    "sourceTag": "Mới thêm · Thực hành P3 #154"
  },
  {
    "id": 530,
    "topic": 10,
    "q": "Tệp GPT.INI nằm ngay trong thư mục {GUID} của mỗi GPO trên SYSVOL lưu thông tin quan trọng nào?",
    "hl": "GPT.INI",
    "cue": "Tệp GPT.INI trong thư mục GPO trên SYSVOL lưu gì?",
    "anchor": "Số phiên bản (Version) của GPO để máy trạm biết GPO có thay đổi hay không",
    "opts": {
      "A": "Danh sách mật khẩu của các user trong OU",
      "B": "Số phiên bản (Version) của GPO để client so sánh và chỉ tải lại khi có thay đổi",
      "C": "Địa chỉ IP của tất cả máy trạm trong Domain",
      "D": "Toàn bộ cơ sở dữ liệu Active Directory"
    },
    "ans": "B",
    "explain": "Mỗi khi admin chỉnh sửa GPO, số Version trong GPC (AD) và trong file GPT.INI (SYSVOL) cùng tăng lên. Máy trạm kiểm tra số Version này để biết có cần xử lý lại GPO hay bỏ qua cho nhanh.",
    "tip": "GPT.INI = lưu số Version của phần GPT (SYSVOL)!",
    "isNew": true,
    "batch": "p3",
    "origId": 155,
    "sourceTag": "Mới thêm · Thực hành P3 #155"
  },
  {
    "id": 531,
    "topic": 10,
    "q": "Trong quá trình quản trị nhiều DC, nếu nhân bản SYSVOL bị lỗi khiến số Version của GPC (trong AD) và GPT (trong SYSVOL) bị lệch nhau, hậu quả là gì?",
    "hl": "bị lệch nhau",
    "cue": "Lỗi lệch Version giữa GPC (AD) và GPT (SYSVOL) gây hậu quả gì?",
    "anchor": "GPO không đồng bộ nhất quán, máy trạm kết nối vào DC lỗi sẽ áp sai/thiếu chính sách mới",
    "opts": {
      "A": "GPO áp dụng nhanh gấp đôi bình thường",
      "B": "GPO bị không nhất quán giữa các DC; máy trạm lấy GPO từ DC lỗi nhân bản SYSVOL sẽ không nhận đúng thay đổi mới",
      "C": "Windows tự chuyển toàn bộ Domain về Workgroup",
      "D": "Không ảnh hưởng gì vì máy trạm không đọc SYSVOL"
    },
    "ans": "B",
    "explain": "Một GPO chỉ hoạt động chuẩn khi cả 2 nửa GPC (AD) và GPT (SYSVOL) đồng bộ cùng phiên bản. Nếu DFSR/SYSVOL lỗi khiến GPT cũ hơn GPC, máy trạm có thể báo lỗi hoặc không nhận được thiết lập mới.",
    "tip": "GPC (AD) + GPT (SYSVOL) phải khớp Version — xem nhanh ở tab Details của GPO!",
    "isNew": true,
    "batch": "p3",
    "origId": 156,
    "sourceTag": "Mới thêm · Thực hành P3 #156"
  },
  {
    "id": 532,
    "topic": 10,
    "q": "Tính năng 'Starter GPO' trong GPMC dùng cho mục đích nào?",
    "hl": "Starter GPO",
    "cue": "Mục đích của 'Starter GPO' trong GPMC",
    "anchor": "Tạo khuôn mẫu (template) chứa sẵn các thiết lập Administrative Templates để sinh nhanh GPO mới đồng nhất",
    "opts": {
      "A": "Tạo một khuôn mẫu (template) chứa sẵn bộ thiết lập Administrative Templates chuẩn để nhanh chóng tạo ra nhiều GPO mới đồng nhất",
      "B": "Tự động khởi động lại toàn bộ máy trạm trong Domain",
      "C": "Khóa không cho tạo thêm OU mới",
      "D": "Thay thế hoàn toàn Default Domain Policy"
    },
    "ans": "A",
    "explain": "Giống như User Template trong ADUC hay Quota Template trong FSRM, Starter GPO đóng vai trò 'khuôn đúc' cho các thiết lập Administrative Templates để tạo mới GPO nhanh và chuẩn hóa.",
    "tip": "Starter GPO = 'khuôn mẫu' tạo nhanh GPO mới (chỉ chứa Administrative Templates).",
    "isNew": true,
    "batch": "p3",
    "origId": 157,
    "sourceTag": "Mới thêm · Thực hành P3 #157"
  },
  {
    "id": 533,
    "topic": 10,
    "q": "Muốn một GPO liên kết vào OU CongTy áp dụng cho TẤT CẢ mọi người trong OU TRỪ nhóm BanGiamDoc, cách cấu hình sạch và chuẩn nhất trong GPMC là gì?",
    "hl": "TRỪ nhóm BanGiamDoc",
    "cue": "Áp GPO cho cả OU nhưng LOẠI TRỪ riêng nhóm BanGiamDoc",
    "anchor": "Vào tab Delegation → Advanced → thêm BanGiamDoc với quyền 'Deny – Apply Group Policy'",
    "opts": {
      "A": "Xóa tài khoản của BanGiamDoc khỏi Active Directory",
      "B": "Vào tab Delegation → Advanced → thêm nhóm BanGiamDoc và đánh dấu Deny cho quyền 'Apply Group Policy'",
      "C": "Bật Enforced cho GPO đó",
      "D": "Đặt GPO Status = All settings disabled"
    },
    "ans": "B",
    "explain": "Thay vì phải liệt kê thủ công từng nhóm được áp, ta giữ nguyên Authenticated Users ở Security Filtering rồi vào tab Delegation → Advanced đặt Deny 'Apply Group Policy' cho đúng nhóm BanGiamDoc (vì Deny thắng Allow!).",
    "tip": "Loại trừ 1 nhóm khỏi GPO mà không cần tách OU = Deny 'Apply Group Policy'!",
    "isNew": true,
    "batch": "p3",
    "origId": 158,
    "sourceTag": "Mới thêm · Thực hành P3 #158"
  },
  {
    "id": 534,
    "topic": 10,
    "q": "Từ bản vá bảo mật MS16-072 trở đi, khi bạn gỡ 'Authenticated Users' khỏi Security Filtering của một User GPO và chỉ để lại nhóm 'KeToan', vì sao phải cấp thêm quyền Read cho 'Authenticated Users' (hoặc 'Domain Computers') ở tab Delegation?",
    "hl": "MS16-072",
    "cue": "Bỏ Authenticated Users khỏi Security Filtering → vì sao phải cấp Read cho Domain Computers?",
    "anchor": "Vì máy trạm đọc tải GPO bằng tài khoản MÁY TÍNH trước (thiếu Read là không áp được GPO!)",
    "opts": {
      "A": "Vì từ MS16-072, Windows dùng ngữ cảnh tài khoản MÁY TÍNH (Computer account) để đọc/tải GPO — nếu máy tính thiếu quyền Read thì User GPO sẽ không áp dụng được",
      "B": "Vì Domain Computers cần quyền Full Control để sửa GPO",
      "C": "Vì không có quyền Read thì máy không thể bật nguồn",
      "D": "Vì chỉ máy chủ DNS mới đọc được GPO"
    },
    "ans": "A",
    "explain": "Lỗi kinh điển cực hay gặp khi đi làm thật! Từ bản vá MS16-072, mọi GPO (kể cả User GPO) đều được tải về bằng tài khoản máy tính trước khi áp cho user. Nếu bỏ Authenticated Users mà quên cấp Read (chỉ Read, không Apply) cho Authenticated Users/Domain Computers ở tab Delegation thì GPO sẽ im thin thít không chạy!",
    "tip": "Bẫy thực chiến MS16-072: Security Filtering chỉ để nhóm KeToan → PHẢI giữ quyền Read ở Delegation cho Domain Computers / Authenticated Users!",
    "isNew": true,
    "batch": "p3",
    "origId": 159,
    "sourceTag": "Mới thêm · Thực hành P3 #159"
  },
  {
    "id": 535,
    "topic": 10,
    "q": "Sự khác biệt cốt lõi giữa mục 'Policies' và mục 'Preferences' bên trong Group Policy Management Editor là gì?",
    "hl": "'Policies' và mục 'Preferences'",
    "cue": "Khác biệt giữa GPO Policies vs GPO Preferences",
    "anchor": "Policies cưỡng chế chặt (user không đổi được) · Preferences linh hoạt (user sửa lại được & có Item-level targeting)",
    "opts": {
      "A": "Policies cưỡng chế chặt (user không tự đổi lại được); Preferences cấu hình linh hoạt (cho phép user chỉnh lại, hỗ trợ Item-level targeting như map ổ đĩa, shortcut)",
      "B": "Preferences chỉ chạy trên Windows XP; Policies chỉ chạy trên Linux",
      "C": "Preferences cưỡng chế chặt hơn Policies và không thể sửa đổi",
      "D": "Policies có Item-level targeting còn Preferences thì không"
    },
    "ans": "A",
    "explain": "Policies khóa cứng cài đặt (làm mờ ô chỉnh trên máy user); Preferences giống 'gợi ý/tiện ích triển khai' (tạo shortcut, map drive, chỉnh registry ngoài nhánh Policies) linh hoạt hơn và có tính năng lọc cực mạnh là Item-level targeting.",
    "tip": "Policies = Cưỡng chế cứng · Preferences = Linh hoạt + Item-level targeting!",
    "isNew": true,
    "batch": "p3",
    "origId": 160,
    "sourceTag": "Mới thêm · Thực hành P3 #160"
  },
  {
    "id": 536,
    "topic": 10,
    "q": "Quản trị viên lỡ chỉnh sửa hỏng nặng hai GPO mặc định (Default Domain Policy và Default Domain Controllers Policy). Công cụ dòng lệnh nào của Windows Server dùng để khôi phục chúng về trạng thái mặc định ban đầu?",
    "hl": "hai GPO mặc định",
    "cue": "Lệnh khôi phục Default Domain Policy & Default DC Policy về mặc định",
    "anchor": "dcgpofix",
    "opts": {
      "A": "gpupdate /reset",
      "B": "dcgpofix",
      "C": "LGPO.exe",
      "D": "netdom reset"
    },
    "ans": "B",
    "explain": "dcgpofix.exe là công cụ tích hợp trên Domain Controller dùng để tái tạo/khôi phục 2 GPO mặc định (Default Domain Policy và Default Domain Controllers Policy) về cấu hình chuẩn ban đầu của hệ điều hành.",
    "tip": "Reset Local GPO = xóa System32\\GroupPolicy · Reset 2 GPO mặc định Domain = dcgpofix!",
    "isNew": true,
    "batch": "p3",
    "origId": 161,
    "sourceTag": "Mới thêm · Thực hành P3 #161"
  },
  {
    "id": 537,
    "topic": 10,
    "q": "Đoạn lệnh PowerShell sau trong module GroupPolicy thực hiện công việc gì? New-GPO -Name \"ChanUSB\" | New-GPLink -Target \"OU=KeToan,DC=fit,DC=local\"",
    "hl": "New-GPO",
    "cue": "New-GPO -Name 'ChanUSB' | New-GPLink -Target 'OU=KeToan,...'",
    "anchor": "Tạo mới GPO tên 'ChanUSB' và liên kết (link) ngay vào OU KeToan",
    "opts": {
      "A": "Xóa GPO 'ChanUSB' khỏi OU KeToan",
      "B": "Tạo mới GPO tên 'ChanUSB' và liên kết (link) ngay GPO đó vào OU KeToan",
      "C": "Sao lưu GPO 'ChanUSB' ra thư mục C:\\Backup",
      "D": "Bật Block Inheritance cho OU KeToan"
    },
    "ans": "B",
    "explain": "Đoạn ống (pipeline) kết hợp New-GPO (tạo GPO mới) truyền sang New-GPLink (gắn vào OU đích), tương đương thao tác chuột phải OU → 'Create a GPO in this domain, and Link it here...' trên GPMC.",
    "tip": "Tạo GPO = New-GPO · Gắn vào OU = New-GPLink!",
    "isNew": true,
    "batch": "p3",
    "origId": 162,
    "sourceTag": "Mới thêm · Thực hành P3 #162"
  },
  {
    "id": 538,
    "topic": 10,
    "q": "Lệnh PowerShell nào bật cờ Enforced cho liên kết của GPO 'ChinhSachChung' tại gốc domain fit.local?",
    "hl": "bật cờ Enforced",
    "cue": "PowerShell bật Enforced cho GPO link trên Domain",
    "anchor": "Set-GPLink -Name 'ChinhSachChung' -Target 'DC=fit,DC=local' -Enforced Yes",
    "opts": {
      "A": "Set-GPLink -Name \"ChinhSachChung\" -Target \"DC=fit,DC=local\" -Enforced Yes",
      "B": "New-GPO -Name \"ChinhSachChung\" -Force",
      "C": "Set-GPInheritance -Target \"DC=fit,DC=local\" -IsBlocked Yes",
      "D": "Enable-GPO -Name \"ChinhSachChung\""
    },
    "ans": "A",
    "explain": "Set-GPLink dùng để thay đổi thuộc tính của một GPO Link như -Enforced Yes/No, -LinkEnabled Yes/No hoặc -Order 1; còn Set-GPInheritance dùng để bật/tắt Block Inheritance trên OU.",
    "tip": "Chỉnh Enforced / Order / LinkEnabled = Set-GPLink · Chỉnh Block Inheritance = Set-GPInheritance!",
    "isNew": true,
    "batch": "p3",
    "origId": 163,
    "sourceTag": "Mới thêm · Thực hành P3 #163"
  },
  {
    "id": 539,
    "topic": 10,
    "q": "Cmdlet PowerShell nào (có từ Windows Server 2012 trở lên) cho phép quản trị viên kích hoạt cập nhật Group Policy từ xa (tương đương chạy gpupdate /force) cho các máy trạm trong OU?",
    "hl": "cập nhật Group Policy từ xa",
    "cue": "PowerShell ép cập nhật GPO từ xa cho các máy trạm trong Domain",
    "anchor": "Invoke-GPUpdate",
    "opts": {
      "A": "Invoke-GPUpdate",
      "B": "Get-GPOReport",
      "C": "Backup-GPO",
      "D": "Remove-GPLink"
    },
    "ans": "A",
    "explain": "Từ Windows Server 2012 trở lên, GPMC có chuột phải OU → 'Group Policy Update...' và PowerShell có cmdlet Invoke-GPUpdate (VD: Invoke-GPUpdate -Computer PC02 -Force) để đẩy cập nhật GPO từ xa xuống máy trạm ngay lập tức.",
    "tip": "Ép cập nhật GPO từ xa xuống máy trạm trong Domain = Invoke-GPUpdate!",
    "isNew": true,
    "batch": "p3",
    "origId": 164,
    "sourceTag": "Mới thêm · Thực hành P3 #164"
  },
  {
    "id": 540,
    "topic": 10,
    "q": "Khi di chuyển (Import) một bản sao lưu GPO từ môi trường Lab/Test sang môi trường Production (khác tên domain, khác tên nhóm hoặc đường dẫn UNC), ta dùng loại tệp nào trong GPMC để ánh xạ lại các tham chiếu đó?",
    "hl": "ánh xạ lại các tham chiếu",
    "cue": "Tệp ánh xạ user/group/UNC khi Import GPO giữa 2 Domain khác nhau",
    "anchor": "Migration Table (.migtable)",
    "opts": {
      "A": "File Registry.pol",
      "B": "Migration Table (.migtable)",
      "C": "File GPT.INI",
      "D": "File .adml"
    },
    "ans": "B",
    "explain": "Migration Table (.migtable) trong GPMC cho phép khai báo quy tắc chuyển đổi (VD: TEST\\KeToan → PROD\\KeToan, \\\\TESTSRV\\Share → \\\\PRODSRV\\Share) để Import/Copy GPO sạch sẽ giữa hai domain khác nhau.",
    "tip": "Chuyển GPO giữa 2 Domain khác tên (Test → Prod) → dùng Migration Table (.migtable)!",
    "isNew": true,
    "batch": "p3",
    "origId": 165,
    "sourceTag": "Mới thêm · Thực hành P3 #165"
  }
];
