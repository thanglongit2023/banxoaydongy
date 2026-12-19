// 2 bàn xoay còn lại: Vận Khí Theo Năm (Ngũ Vận Lục Khí) & Bệnh Thường Gặp Tây Y (tham chiếu).
// Dữ liệu học tập — KHÔNG chứa liều lượng thuốc.

export const VAN_KHI_TAY_Y = [
  {
    id: 'van-khi',
    nhomBan: 'Theo thời',
    ten: 'Vận Khí Theo Năm (Ngũ Vận Lục Khí)',
    ngan: 'Vận Khí',
    moTa: 'Quy luật 10 Thiên Can hoá vận (Thổ, Kim, Thuỷ, Mộc, Hoả thái quá / bất cập) theo Hoàng Đế Nội Kinh.',
    muc: [
      {
        id: 'vk-1',
        nhom: 'Thổ vận',
        ten: 'Năm Giáp · Thổ Thái Quá',
        tangPhu: ['Tỳ', 'Thận'],
        lucKinh: ['Thái Âm', 'Thiếu Âm'],
        tacNhan: ['Thấp'],
        trieuChung: ['Mưa ẩm nhiều', 'Nặng người buồn nôn', 'Tiêu chảy phù nhẹ', 'Bụng đầy'],
        luoi: ['Rêu trắng nhớt'],
        mach: ['Mạch nhu hoãn'],
        phapTri: 'Kiện tỳ táo thấp, ôn thận',
        coChe: 'Giáp Kỷ hoá Thổ; Giáp là dương can → Thổ vận thái quá (Đôn Phụ), thấp khí thịnh lấn thận thuỷ.',
        baiThuoc: [
          { ten: 'Bình Vị Tán (gia giảm)', vi: ['Thương truật', 'Hậu phác', 'Trần bì', 'Cam thảo', 'Phục linh'] }
        ],
        luuY: 'Năm 2024 là Giáp Thìn, 2034 là Giáp Dần. Chú ý giữ khô ráo, ăn ấm nhẹ.'
      },
      {
        id: 'vk-2',
        nhom: 'Kim vận',
        ten: 'Năm Ất · Kim Bất Cập',
        tangPhu: ['Phế', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Nhiệt', 'Táo'],
        trieuChung: ['Ho khan, họng khô', 'Dễ bốc hoả nóng trong', 'Mắt đỏ đau sườn'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch phù sác'],
        phapTri: 'Dưỡng âm nhuận phế, bình can',
        coChe: 'Ất Canh hoá Kim; Ất là âm can → Kim vận bất cập (Tòng Cách), hoả khí lấn phế kim.',
        baiThuoc: [
          { ten: 'Sa Sâm Mạch Đông Thang', vi: ['Sa sâm', 'Mạch môn', 'Ngọc trúc', 'Tang diệp', 'Thiên hoa phấn', 'Cam thảo'] }
        ],
        luuY: 'Năm 2025 là Ất Tỵ. Chú ý bảo vệ đường hô hấp và dưỡng tân dịch.'
      },
      {
        id: 'vk-3',
        nhom: 'Thuỷ vận',
        ten: 'Năm Bính · Thuỷ Thái Quá',
        tangPhu: ['Thận', 'Tâm'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Hàn'],
        trieuChung: ['Khí lạnh kéo dài', 'Đau mỏi lạnh lưng gối', 'Hồi hộp tay chân lạnh', 'Sợ lạnh'],
        luoi: ['Lưỡi nhạt bệu', 'Rêu trắng'],
        mach: ['Mạch trầm trì'],
        phapTri: 'Ôn dương tán hàn, trợ tâm thận',
        coChe: 'Bính Tân hoá Thuỷ; Bính là dương can → Thuỷ vận thái quá (Lưu Diễn), hàn khí thịnh lấn tâm hoả.',
        baiThuoc: [
          { ten: 'Chân Vũ Thang (tham khảo)', vi: ['Phục linh', 'Bạch truật', 'Bạch thược', 'Sinh khương', 'Phụ tử'] }
        ],
        luuY: 'Năm 2026 là Bính Ngọ (Vận Thuỷ thái quá + Tư thiên Thiếu Âm Quân Hoả — chú ý hàn nhiệt xen kẽ!).'
      },
      {
        id: 'vk-4',
        nhom: 'Mộc vận',
        ten: 'Năm Đinh · Mộc Bất Cập',
        tangPhu: ['Can', 'Phế'],
        lucKinh: ['Quyết Âm', 'Thái Âm'],
        tacNhan: ['Táo', 'Hàn'],
        trieuChung: ['Đau tức sườn hông', 'Mệt mỏi uể oải', 'Chân tay tê lạnh', 'Da khô'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch huyền tế'],
        phapTri: 'Dưỡng can thư cân, ôn thông khí huyết',
        coChe: 'Đinh Nhâm hoá Mộc; Đinh là âm can → Mộc vận bất cập (Uỷ Hoà), kim khí thắng mộc.',
        baiThuoc: [
          { ten: 'Tiêu Dao Tán (gia Kỷ tử)', vi: ['Sài hồ', 'Đương quy', 'Bạch thược', 'Bạch truật', 'Phục linh', 'Kỷ tử'] }
        ],
        luuY: 'Năm 2027 là Đinh Mùi. Giữ tinh thần thoải mái và vận động điều hoà.'
      },
      {
        id: 'vk-5',
        nhom: 'Hoả vận',
        ten: 'Năm Mậu · Hoả Thái Quá',
        tangPhu: ['Tâm', 'Phế'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Nhiệt', 'Hoả Độc'],
        trieuChung: ['Nóng bức kéo dài', 'Khát nước bứt rứt', 'Ho khan đau họng', 'Loét miệng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch hồng sác'],
        phapTri: 'Thanh nhiệt sinh tân, nhuận phế',
        coChe: 'Mậu Quý hoá Hoả; Mậu là dương can → Hoả vận thái quá (Hách Hy), viêm nhiệt lấn phế kim.',
        baiThuoc: [
          { ten: 'Sinh Mạch Tán (hợp Bạch Hổ)', vi: ['Nhân sâm', 'Mạch môn', 'Ngũ vị tử', 'Thạch cao', 'Tri mẫu'] }
        ],
        luuY: 'Năm 2028 là Mậu Thân. Bổ sung nước và nghỉ ngơi tránh nắng gắt.'
      },
      {
        id: 'vk-6',
        nhom: 'Thổ vận',
        ten: 'Năm Kỷ · Thổ Bất Cập',
        tangPhu: ['Tỳ', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Phong', 'Thấp'],
        trieuChung: ['Đầy bụng ăn kém', 'Tiêu lỏng dễ tái phát', 'Đau mỏi cơ khớp'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch nhu hoãn'],
        phapTri: 'Kiện tỳ ích khí, sơ can',
        coChe: 'Giáp Kỷ hoá Thổ; Kỷ là âm can → Thổ vận bất cập (Ty Giám), phong mộc thừa cơ lấn tỳ.',
        baiThuoc: [
          { ten: 'Sâm Linh Bạch Truật Tán', vi: ['Đảng sâm', 'Bạch truật', 'Phục linh', 'Sơn dược', 'Liên nhục', 'Ý dĩ'] }
        ],
        luuY: 'Năm 2029 là Kỷ Dậu. Giữ ăn uống ấm sạch, đúng giờ.'
      },
      {
        id: 'vk-7',
        nhom: 'Kim vận',
        ten: 'Năm Canh · Kim Thái Quá',
        tangPhu: ['Phế', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Táo', 'Hàn'],
        trieuChung: ['Khô hanh mũi họng', 'Ho khan ít đờm', 'Đau tức ngực sườn'],
        luoi: ['Rêu trắng khô'],
        mach: ['Mạch phù sáp'],
        phapTri: 'Thanh kim nhuận táo, nhu can',
        coChe: 'Ất Canh hoá Kim; Canh là dương can → Kim vận thái quá (Kiên Thành), túc sát lấn can mộc.',
        baiThuoc: [
          { ten: 'Tang Hạnh Thang', vi: ['Tang diệp', 'Hạnh nhân', 'Sa sâm', 'Bối mẫu', 'Đậu xị', 'Chi tử'] }
        ],
        luuY: 'Năm 2030 là Canh Tuất. Dưỡng ẩm da và đường hô hấp.'
      },
      {
        id: 'vk-8',
        nhom: 'Thuỷ vận',
        ten: 'Năm Tân · Thuỷ Bất Cập',
        tangPhu: ['Thận', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Thấp', 'Hàn'],
        trieuChung: ['Lưng gối mỏi yếu', 'Phù nhẹ', 'Sợ lạnh', 'Đầy bụng phân lỏng'],
        luoi: ['Lưỡi nhạt bệu'],
        mach: ['Mạch trầm tế'],
        phapTri: 'Ôn bổ thận dương, kiện tỳ hoá thấp',
        coChe: 'Bính Tân hoá Thuỷ; Tân là âm can → Thuỷ vận bất cập (Hạc Lưu), thấp thổ thắng thuỷ.',
        baiThuoc: [
          { ten: 'Bát Vị Quế Phụ', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Phục linh', 'Đơn bì', 'Trạch tả', 'Nhục quế'] }
        ],
        luuY: 'Năm 2031 là Tân Hợi. Giữ ấm thắt lưng và bàn chân.'
      },
      {
        id: 'vk-9',
        nhom: 'Mộc vận',
        ten: 'Năm Nhâm · Mộc Thái Quá',
        tangPhu: ['Can', 'Tỳ'],
        lucKinh: ['Quyết Âm', 'Thái Âm'],
        tacNhan: ['Phong', 'Khí Trệ'],
        trieuChung: ['Gió nhiều thay đổi thất thường', 'Đau đầu chóng mặt', 'Đau tức sườn bụng', 'Rối loạn tiêu hoá'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch huyền'],
        phapTri: 'Sơ can bình phong, kiện tỳ',
        coChe: 'Đinh Nhâm hoá Mộc; Nhâm là dương can → Mộc vận thái quá (Phát Sinh), phong khí thịnh lấn tỳ thổ.',
        baiThuoc: [
          { ten: 'Sài Hồ Sơ Can Tán', vi: ['Sài hồ', 'Bạch thược', 'Xuyên khung', 'Chỉ xác', 'Hương phụ', 'Trần bì'] }
        ],
        luuY: 'Năm 2032 là Nhâm Tý. Tránh gió lùa trực tiếp vào đầu gáy.'
      },
      {
        id: 'vk-10',
        nhom: 'Hoả vận',
        ten: 'Năm Quý · Hoả Bất Cập',
        tangPhu: ['Tâm', 'Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Hàn', 'Dương Hư'],
        trieuChung: ['Trời dễ lạnh ẩm', 'Tức ngực hồi hộp', 'Tay chân lạnh', 'Sợ gió lạnh'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch trầm nhược'],
        phapTri: 'Ôn thông tâm dương, tán hàn',
        coChe: 'Mậu Quý hoá Hoả; Quý là âm can → Hoả vận bất cập (Phục Minh), hàn thuỷ thừa cơ.',
        baiThuoc: [
          { ten: 'Quế Chi Cam Thảo Thang (tham khảo)', vi: ['Quế chi', 'Chích cam thảo', 'Sinh khương', 'Đại táo'] }
        ],
        luuY: 'Năm 2033 là Quý Sửu. Bảo vệ tim mạch khi trời trở lạnh đột ngột.'
      }
    ]
  },
  {
    id: 'tay-y',
    nhomBan: 'Tây y',
    ten: 'Bệnh Thường Gặp, Tây Y',
    ngan: 'Tây Y',
    moTa: 'Tham chiếu các bệnh truyền nhiễm & nội khoa Tây y sang xét nghiệm cần lưu ý và hướng phối hợp Đông y.',
    muc: [
      {
        id: 'ty-1',
        nhom: 'Truyền nhiễm',
        ten: 'Cúm Mùa (Influenza)',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Sốt cao đột ngột', 'Đau cơ toàn thân', 'Ho khan, mệt lả', 'Test nhanh cúm A/B'],
        luoi: ['Đầu lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch phù sác'],
        phapTri: 'Nghỉ ngơi, hạ sốt & cân nhắc kháng virus sớm',
        coChe: 'Nhiễm virus Influenza A/B — Đông y quy vào Thời Hành Cảm Mạo.',
        baiThuoc: [
          { ten: 'Ngân Kiều Tán (hỗ trợ triệu chứng)', vi: ['Kim ngân hoa', 'Liên kiều', 'Bạc hà', 'Cát cánh'] }
        ],
        luuY: 'Nhóm nguy cơ cao (người già, thai phụ, bệnh nền) cần khám dùng thuốc kháng virus trong 48 giờ đầu.'
      },
      {
        id: 'ty-2',
        nhom: 'Truyền nhiễm',
        ten: 'Sốt Xuất Huyết Dengue',
        tangPhu: ['Tâm', 'Can'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Hoả Độc', 'Nhiệt'],
        trieuChung: ['Sốt cao liên tục', 'Đau hốc mắt, đau cơ', 'Chấm xuất huyết dưới da', 'Theo dõi tiểu cầu & Hct'],
        luoi: ['Lưỡi đỏ'],
        mach: ['Mạch sác'],
        phapTri: 'Bù dịch, theo dõi dấu hiệu cảnh báo bệnh viện',
        coChe: 'Virus Dengue — cần làm công thức máu mỗi ngày từ ngày thứ 3.',
        baiThuoc: [
          { ten: 'Chỉ theo dõi Tây y ở giai đoạn cấp', vi: ['Không tự uống aspirin/ibuprofen', 'Uống đủ nước điện giải'] }
        ],
        luuY: 'Đau bụng nhiều, nôn liên tục, chảy máu cam/chân răng, lừ đừ là dấu hiệu sốc — nhập viện ngay.'
      },
      {
        id: 'ty-3',
        nhom: 'Tiêu hoá',
        ten: 'Viêm Gan Virus B/C',
        tangPhu: ['Can', 'Tỳ'],
        lucKinh: ['Quyết Âm', 'Thái Âm'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Mệt mỏi chán ăn', 'Đau tức hạ sườn phải', 'Vàng da khi tiến triển', 'Xét nghiệm AST/ALT, HBV-DNA'],
        luoi: ['Rêu vàng nhớt'],
        mach: ['Mạch huyền'],
        phapTri: 'Theo dõi chuyên khoa gan mật & kháng virus khi chỉ định',
        coChe: 'Tổn thương tế bào gan mạn do virus — Đông y gọi Hiệp Thống / Hoàng Đản.',
        baiThuoc: [
          { ten: 'Nhân Trần Ngũ Linh Tán (chỉ phối hợp có theo dõi men gan)', vi: ['Nhân trần', 'Phục linh', 'Trạch tả', 'Bạch truật'] }
        ],
        luuY: 'Tuyệt đối kiêng rượu bia và tránh tự dùng thảo dược không rõ nguồn gốc gây độc gan.'
      },
      {
        id: 'ty-4',
        nhom: 'Hô hấp',
        ten: 'Viêm Phổi Cộng Đồng',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Đàm', 'Nhiệt'],
        trieuChung: ['Sốt cao rét run', 'Ho đờm vàng/xanh', 'Đau ngực, khó thở', 'X-quang phổi & CRP tăng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng dày'],
        mach: ['Mạch sác'],
        phapTri: 'Kháng sinh theo phác đồ bác sĩ & hỗ trợ oxy',
        coChe: 'Nhiễm trùng nhu mô phổi — Đông y gọi Phong Ôn / Phế Nhiệt.',
        baiThuoc: [
          { ten: 'Ma Hạnh Thạch Cam Thang (hỗ trợ khi có bác sĩ)', vi: ['Ma hoàng', 'Hạnh nhân', 'Thạch cao', 'Cam thảo'] }
        ],
        luuY: 'Cần điều trị kháng sinh kịp thời để phòng biến chứng suy hô hấp.'
      },
      {
        id: 'ty-5',
        nhom: 'Chuyển hoá',
        ten: 'Suy Giáp Nguyên Phát',
        tangPhu: ['Thận', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Dương Hư'],
        trieuChung: ['Mệt mỏi ngủ nhiều', 'Sợ lạnh tăng cân nhẹ', 'Da khô táo bón', 'TSH tăng, FT4 giảm'],
        luoi: ['Lưỡi nhạt bệu'],
        mach: ['Mạch trầm trì'],
        phapTri: 'Bổ sung hormon tuyến giáp theo bác sĩ nội tiết',
        coChe: 'Giảm tiết hormon giáp — tương ứng Tỳ Thận Dương Hư trong Đông y.',
        baiThuoc: [
          { ten: 'Bát Vị Quế Phụ (chỉ hỗ trợ theo dõi TSH)', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Phục linh', 'Đơn bì', 'Trạch tả'] }
        ],
        luuY: 'Xét nghiệm TSH định kỳ để chỉnh liều hormon chuẩn xác.'
      },
      {
        id: 'ty-6',
        nhom: 'Thần kinh',
        ten: 'Thiếu Máu Thiếu Sắt',
        tangPhu: ['Tâm', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Huyết Hư'],
        trieuChung: ['Da xanh niêm mạc nhợt', 'Hoa mắt chóng mặt', 'Hồi hộp khó thở khi gắng sức', 'Hb & Ferritin giảm'],
        luoi: ['Lưỡi nhạt'],
        mach: ['Mạch tế nhược'],
        phapTri: 'Bổ sung sắt & tìm nguyên nhân mất máu',
        coChe: 'Giảm hemoglobin vận chuyển oxy — Đông y quy vào Huyết Hư.',
        baiThuoc: [
          { ten: 'Quy Tỳ Thang (phối hợp dinh dưỡng)', vi: ['Đảng sâm', 'Hoàng kỳ', 'Đương quy', 'Long nhãn', 'Đại táo'] }
        ],
        luuY: 'Cần tầm soát nguồn chảy máu tiêu hoá hoặc phụ khoa nếu thiếu máu kéo dài.'
      },
      {
        id: 'ty-7',
        nhom: 'Hô hấp',
        ten: 'Lao Phổi (Tuberculosis)',
        tangPhu: ['Phế', 'Thận'],
        lucKinh: ['Thái Âm', 'Thiếu Âm'],
        tacNhan: ['Âm Hư'],
        trieuChung: ['Ho khạc kéo dài trên 2 tuần', 'Sốt nhẹ chiều, mồ hôi trộm', 'Sụt cân', 'Xét nghiệm đờm AFB / GeneXpert'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tuân thủ đủ phác đồ thuốc kháng lao quốc gia',
        coChe: 'Vi khuẩn lao (Mycobacterium tuberculosis) — Đông y gọi Phế Lao.',
        baiThuoc: [
          { ten: 'Bách Hợp Cố Kim Thang (chỉ hỗ trợ nâng thể trạng)', vi: ['Bách hợp', 'Sinh địa', 'Mạch môn', 'Huyền sâm', 'Bối mẫu'] }
        ],
        luuY: 'Bệnh truyền nhiễm cần điều trị đúng phác đồ chuyên khoa lao và đeo khẩu trang phòng lây.'
      },
      {
        id: 'ty-8',
        nhom: 'Tiết niệu',
        ten: 'Bệnh Thận Mạn (CKD)',
        tangPhu: ['Thận', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Khí Hư', 'Dương Hư'],
        trieuChung: ['Phù chi dưới, tiểu bọt', 'Mệt mỏi tăng huyết áp', 'eGFR giảm, Creatinin tăng'],
        luoi: ['Lưỡi nhạt bệu'],
        mach: ['Mạch trầm tế'],
        phapTri: 'Kiểm soát huyết áp, đường huyết & chế độ ăn giảm đạm/muối',
        coChe: 'Suy giảm chức năng lọc cầu thận tiến triển.',
        baiThuoc: [
          { ten: 'Cẩn trọng mọi thảo dược có độc tính thận', vi: ['Theo dõi sát eGFR & kali máu', 'Tránh tự ý sắc lá nam'] }
        ],
        luuY: 'Người bệnh thận mạn KHÔNG tự dùng thảo dược vì nguy cơ tăng kali máu và suy thận cấp.'
      }
    ]
  }
];
