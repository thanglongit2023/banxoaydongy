// 6 bàn xoay nền tảng & chuyên sâu (Ôn bệnh, Táo-Hoả, Tổng hợp, Nghê Hải Hạ kinh phương, Cấp phúc chứng).
// Dữ liệu Đông y kinh điển mẫu phục vụ học tập — KHÔNG chứa liều lượng thuốc.

export const CHUYEN_SAU = [
  {
    id: 'benh-thuong-gap',
    nhomBan: 'Nền tảng',
    ten: 'Bệnh Thường Gặp (Vệ–Khí–Dinh–Huyết)',
    ngan: 'Vệ–Khí–Dinh',
    moTa: 'Khung biện chứng Ôn bệnh theo Vệ, Khí, Dinh, Huyết và Tam tiêu (Thượng – Trung – Hạ).',
    muc: [
      {
        id: 'btg-1',
        nhom: 'Vệ phận',
        ten: 'Tà Tại Vệ Phận',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Sốt, sợ gió lạnh nhẹ', 'Đau đầu đau họng', 'Khát nhẹ', 'Ho'],
        luoi: ['Đầu lưỡi đỏ', 'Rêu trắng hoặc vàng mỏng'],
        mach: ['Mạch phù sác'],
        phapTri: 'Tân lương giải biểu',
        coChe: 'Ôn tà mới xâm nhập phần vệ biểu và phế.',
        baiThuoc: [
          { ten: 'Ngân Kiều Tán', vi: ['Kim ngân hoa', 'Liên kiều', 'Bạc hà', 'Cát cánh', 'Ngưu bàng tử', 'Trúc diệp'] }
        ],
        luuY: 'Giai đoạn nông nhất của ôn bệnh — phát hiện sớm giúp ngăn truyền biến sâu.'
      },
      {
        id: 'btg-2',
        nhom: 'Khí phận',
        ten: 'Nhiệt Thịnh Khí Phận',
        tangPhu: ['Phế', 'Vị'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Sốt cao không sợ lạnh', 'Mồ hôi nhiều', 'Khát dữ dội', 'Bứt rứt'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch hồng đại'],
        phapTri: 'Tân hàn thanh khí',
        coChe: 'Nhiệt tà đi vào phần khí, dương minh kinh nhiệt cực thịnh.',
        baiThuoc: [
          { ten: 'Bạch Hổ Thang', vi: ['Thạch cao', 'Tri mẫu', 'Cam thảo', 'Ngạnh mễ'] }
        ],
        luuY: 'Theo dõi sát dấu hiệu mất nước và rối loạn điện giải.'
      },
      {
        id: 'btg-3',
        nhom: 'Khí phận',
        ten: 'Phủ Thực Dương Minh',
        tangPhu: ['Đại Trường', 'Vị'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Nhiệt', 'Táo'],
        trieuChung: ['Sốt cơn về chiều', 'Bụng đầy cứng ấn đau', 'Táo bón', 'Nói sảng nhẹ'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô cháy'],
        mach: ['Mạch trầm thực'],
        phapTri: 'Thông phủ tả nhiệt',
        coChe: 'Nhiệt tà kết hợp táo phân ứ tại đại trường.',
        baiThuoc: [
          { ten: 'Điều Vị Thừa Khí Thang', vi: ['Đại hoàng', 'Mang tiêu', 'Chích cam thảo'] }
        ],
        luuY: 'Không tự ý dùng thuốc tẩy xổ mạnh khi chưa loại trừ tắc ruột.'
      },
      {
        id: 'btg-4',
        nhom: 'Dinh phận',
        ten: 'Nhiệt Nhập Dinh Phận',
        tangPhu: ['Tâm', 'Tâm Bào'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Nhiệt', 'Hoả Độc'],
        trieuChung: ['Sốt cao tăng về đêm', 'Bứt rứt mê sảng', 'Nổi ban mờ', 'Không khát nhiều'],
        luoi: ['Lưỡi đỏ giáng', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Thanh dinh thấu nhiệt',
        coChe: 'Nhiệt sâu vào phần dinh âm và nhiễu loạn tâm thần.',
        baiThuoc: [
          { ten: 'Thanh Dinh Thang', vi: ['Sinh địa', 'Huyền sâm', 'Mạch môn', 'Đan sâm', 'Hoàng liên', 'Kim ngân hoa', 'Liên kiều'] }
        ],
        luuY: 'Sốt cao mê sảng là tình trạng cấp cứu y tế — nhập viện ngay.'
      },
      {
        id: 'btg-5',
        nhom: 'Huyết phận',
        ten: 'Nhiệt Thịnh Động Huyết',
        tangPhu: ['Tâm', 'Can'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Hoả Độc', 'Nhiệt'],
        trieuChung: ['Ban xuất huyết tím đỏ', 'Chảy máu mũi hoặc xuất huyết', 'Sốt cao li bì'],
        luoi: ['Lưỡi đỏ sẫm'],
        mach: ['Mạch sác'],
        phapTri: 'Thanh nhiệt giải độc, lương huyết tán ứ',
        coChe: 'Nhiệt độc bức huyết lạc gây xuất huyết nội ngoại.',
        baiThuoc: [
          { ten: 'Tê Giác Địa Hoàng Thang (bản thay thế Thuỷ Ngưu Giác)', vi: ['Thuỷ ngưu giác', 'Sinh địa', 'Xích thược', 'Đơn bì'] }
        ],
        luuY: 'Tình trạng cấp cứu nặng, tuyệt đối điều trị tại bệnh viện.'
      },
      {
        id: 'btg-6',
        nhom: 'Tam tiêu',
        ten: 'Thượng Tiêu Ôn Tà',
        tangPhu: ['Phế', 'Tâm Bào'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Ho khát đau họng', 'Đầu mặt nóng', 'Tức ngực nhẹ'],
        luoi: ['Đầu lưỡi đỏ'],
        mach: ['Mạch phù sác'],
        phapTri: 'Trị thượng tiêu như vũ (nhẹ nhàng thanh tuyên)',
        coChe: 'Tà khí ở thượng tiêu phế vệ, dùng vị nhẹ thanh tán.',
        baiThuoc: [
          { ten: 'Tang Cúc Ẩm', vi: ['Tang diệp', 'Cúc hoa', 'Hạnh nhân', 'Liên kiều', 'Bạc hà', 'Cát cánh'] }
        ],
        luuY: 'Không sắc quá lâu làm bay hơi tinh dầu các vị tân lương.'
      },
      {
        id: 'btg-7',
        nhom: 'Tam tiêu',
        ten: 'Trung Tiêu Thấp Nhiệt',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Sốt âm ỉ chiều', 'Tức ngực buồn nôn', 'Đắng miệng không khát nhiều', 'Người nặng nề'],
        luoi: ['Rêu vàng nhớt'],
        mach: ['Mạch nhu sác'],
        phapTri: 'Trị trung tiêu như hành (cân bằng thăng giáng)',
        coChe: 'Thấp nhiệt đình trệ tại tỳ vị trung tiêu.',
        baiThuoc: [
          { ten: 'Tam Nhân Thang', vi: ['Hạnh nhân', 'Bạch đậu khấu', 'Ý dĩ', 'Bán hạ', 'Hậu phác', 'Thông thảo', 'Hoạt thạch'] }
        ],
        luuY: 'Khai thông khí cơ là mấu chốt giúp trừ thấp.'
      },
      {
        id: 'btg-8',
        nhom: 'Tam tiêu',
        ten: 'Hạ Tiêu Âm Hư Động Phong',
        tangPhu: ['Can', 'Thận'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Phong'],
        trieuChung: ['Sốt nhẹ kéo dài', 'Gầy khô', 'Run tay chân nhẹ', 'Bàn tay chân nóng'],
        luoi: ['Lưỡi đỏ giáng khô', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Trị hạ tiêu như quyền (tư dưỡng trầm hậu)',
        coChe: 'Can thận chân âm suy kiệt ở giai đoạn cuối ôn bệnh.',
        baiThuoc: [
          { ten: 'Tam Giáp Phục Mạch Thang (tham khảo)', vi: ['Sinh địa', 'Mạch môn', 'Bạch thược', 'A giao', 'Mẫu lệ', 'Quy bản', 'Miết giáp'] }
        ],
        luuY: 'Hồi phục sau bệnh nặng cần dinh dưỡng dễ tiêu và nghỉ ngơi đầy đủ.'
      }
    ]
  },
  {
    id: 'luc-ta-tao-hoa',
    nhomBan: 'Nền tảng',
    ten: 'Sáu Khí: Táo & Hoả',
    ngan: 'Táo & Hoả',
    moTa: 'Chuyên sâu về chứng Táo (ngoại táo, nội táo) và Hoả (thực hoả, hư hoả, uất hoả).',
    muc: [
      {
        id: 'th-1',
        nhom: 'Táo chứng',
        ten: 'Ôn Táo Thương Phế Tân',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Táo', 'Nhiệt'],
        trieuChung: ['Ho khan ít đờm dính', 'Mũi họng khô rát', 'Khát nước', 'Sốt nhẹ đầu thu'],
        luoi: ['Lưỡi đỏ', 'Rêu khô'],
        mach: ['Mạch phù sác'],
        phapTri: 'Thanh tuyên nhuận táo',
        coChe: 'Khí thu khô nóng phạm phế vệ làm hao tân dịch.',
        baiThuoc: [
          { ten: 'Tang Hạnh Thang', vi: ['Tang diệp', 'Hạnh nhân', 'Sa sâm', 'Bối mẫu', 'Đậu xị', 'Chi tử', 'Lê bì'] }
        ],
        luuY: 'Uống nhiều nước ấm và giữ ẩm không khí phòng ngủ.'
      },
      {
        id: 'th-2',
        nhom: 'Táo chứng',
        ten: 'Táo Nhiệt Phế Nuy (Thanh Táo)',
        tangPhu: ['Phế', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Táo', 'Nhiệt'],
        trieuChung: ['Sốt đau đầu', 'Ho khan suyễn ngược', 'Bứt rứt khát nhiều', 'Miệng mũi khô ráo'],
        luoi: ['Lưỡi đỏ', 'Ít rêu khô'],
        mach: ['Mạch hư đại nhi sác'],
        phapTri: 'Thanh táo cứu phế, dưỡng âm ích khí',
        coChe: 'Táo nhiệt nặng làm thương tổn cả khí lẫn âm của phế.',
        baiThuoc: [
          { ten: 'Thanh Táo Cứu Phế Thang', vi: ['Tang diệp', 'Thạch cao', 'Nhân sâm', 'Mạch môn', 'Hạnh nhân', 'A giao', 'Hoả ma nhân'] }
        ],
        luuY: 'Khó thở tăng dần cần khám kiểm tra hô hấp ngay.'
      },
      {
        id: 'th-3',
        nhom: 'Táo chứng',
        ten: 'Trường Táo Tân Khuy',
        tangPhu: ['Đại Trường'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Táo', 'Âm Hư'],
        trieuChung: ['Phân khô như phân dê', 'Nhiều ngày mới đi ngoài', 'Miệng họng khô', 'Da khô'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tăng dịch nhuận tràng',
        coChe: 'Âm dịch đại trường suy thiếu không trơn nhuận được phân.',
        baiThuoc: [
          { ten: 'Tăng Dịch Thang', vi: ['Huyền sâm', 'Mạch môn', 'Sinh địa'] }
        ],
        luuY: 'Bổ sung rau xanh, quả mọng và đủ nước hàng ngày.'
      },
      {
        id: 'th-4',
        nhom: 'Táo chứng',
        ten: 'Vị Âm Khuy Táo',
        tangPhu: ['Vị'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Âm Hư', 'Táo'],
        trieuChung: ['Đau âm ỉ nóng rát dạ dày', 'Đói nhưng không muốn ăn', 'Khô miệng nôn khan'],
        luoi: ['Lưỡi đỏ bóng ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư dưỡng vị âm, sinh tân',
        coChe: 'Vị âm bất túc làm niêm mạc dạ dày thiếu nhu nhuận.',
        baiThuoc: [
          { ten: 'Ích Vị Thang', vi: ['Sa sâm', 'Mạch môn', 'Ngọc trúc', 'Sinh địa', 'Đường phèn'] }
        ],
        luuY: 'Tránh cà phê, thức ăn chua cay nóng khi bụng rỗng.'
      },
      {
        id: 'th-5',
        nhom: 'Hoả chứng',
        ten: 'Tam Tiêu Thực Hoả',
        tangPhu: ['Tâm', 'Can', 'Vị'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm', 'Dương Minh'],
        tacNhan: ['Hoả Độc', 'Nhiệt'],
        trieuChung: ['Sốt cao bứt rứt', 'Mặt đỏ mắt đỏ', 'Khô miệng khát nước', 'Mụn nhọt sưng nóng'],
        luoi: ['Lưỡi đỏ sẫm', 'Rêu vàng khô'],
        mach: ['Mạch sác hữu lực'],
        phapTri: 'Tả hoả giải độc',
        coChe: 'Thực hoả độc khí tích tụ ở cả thượng, trung, hạ tiêu.',
        baiThuoc: [
          { ten: 'Hoàng Liên Giải Độc Thang', vi: ['Hoàng liên', 'Hoàng cầm', 'Hoàng bá', 'Chi tử'] }
        ],
        luuY: 'Không dùng kéo dài thuốc đắng lạnh khi chính khí đã hư.'
      },
      {
        id: 'th-6',
        nhom: 'Hoả chứng',
        ten: 'Can Đởm Uất Hoả',
        tangPhu: ['Can', 'Đởm'],
        lucKinh: ['Quyết Âm', 'Thiếu Dương'],
        tacNhan: ['Khí Trệ', 'Nhiệt'],
        trieuChung: ['Đau tức sườn hông', 'Miệng đắng mắt đỏ', 'Ù tai nóng giận', 'Tiểu vàng'],
        luoi: ['Rìa lưỡi đỏ', 'Rêu vàng'],
        mach: ['Mạch huyền sác'],
        phapTri: 'Thanh can tả hoả, lợi thấp',
        coChe: 'Tình chí uất lâu hoá hoả bốc lên theo kinh Can Đởm.',
        baiThuoc: [
          { ten: 'Long Đởm Tả Can Thang', vi: ['Long đởm thảo', 'Hoàng cầm', 'Chi tử', 'Sài hồ', 'Đương quy', 'Sinh địa'] }
        ],
        luuY: 'Hạn chế rượu bia, ngủ trước 23h để dưỡng can đởm.'
      },
      {
        id: 'th-7',
        nhom: 'Hoả chứng',
        ten: 'Âm Hoả Nội Thịnh',
        tangPhu: ['Tỳ', 'Thận'],
        lucKinh: ['Thái Âm', 'Thiếu Âm'],
        tacNhan: ['Khí Hư', 'Nhiệt'],
        trieuChung: ['Người nóng hâm hấp chiều', 'Mệt mỏi hụt hơi', 'Khát thích uống ấm', 'Ăn kém'],
        luoi: ['Lưỡi nhạt', 'Rêu mỏng'],
        mach: ['Mạch hồng đại nhi hư'],
        phapTri: 'Cam ôn trừ nhiệt (ích khí thăng dương)',
        coChe: 'Tỳ vị trung khí hạ hãm sinh hư nhiệt (theo lý luận Lý Đông Viên).',
        baiThuoc: [
          { ten: 'Bổ Trung Ích Khí Thang', vi: ['Hoàng kỳ', 'Nhân sâm', 'Bạch truật', 'Đương quy', 'Trần bì', 'Thăng ma', 'Sài hồ', 'Cam thảo'] }
        ],
        luuY: 'Khác hoàn toàn với thực nhiệt — dùng thuốc thanh tả lạnh sẽ làm bệnh nặng thêm.'
      },
      {
        id: 'th-8',
        nhom: 'Hoả chứng',
        ten: 'Phế Nhiệt Bức Huyết',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Ho khạc đờm vàng có vệt máu', 'Rát ngực', 'Miệng khô'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng'],
        mach: ['Mạch sác'],
        phapTri: 'Thanh phế tả nhiệt, lương huyết chỉ huyết',
        coChe: 'Nhiệt tà nung nấu phế lạc làm tổn thương mao mạch.',
        baiThuoc: [
          { ten: 'Tả Bạch Tán (gia giảm)', vi: ['Tang bạch bì', 'Địa cốt bì', 'Cam thảo', 'Ngạnh mễ', 'Bạch cập', 'Bạch mao căn'] }
        ],
        luuY: 'Ho ra máu luôn cần chụp X-quang / CT phổi để loại trừ lao và khối u.'
      }
    ]
  },
  {
    id: 'tri-bieu',
    nhomBan: 'Nền tảng',
    ten: 'Tổng Hợp Đông Y',
    ngan: 'Tổng Hợp',
    moTa: 'Đối chiếu một số bệnh thường gặp hiện đại sang thể chứng Đông y kinh điển.',
    muc: [
      {
        id: 'tb-1',
        nhom: 'Hô hấp',
        ten: 'Viêm Hô Hấp Trên',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Sốt nhẹ, đau họng', 'Chảy mũi, hắt hơi', 'Ho khan hoặc ít đờm'],
        luoi: ['Đầu lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch phù sác'],
        phapTri: 'Sơ phong thanh nhiệt, tuyên phế',
        coChe: 'Ngoại tà phong nhiệt phạm phế vệ (đa phần khởi phát cấp tính).',
        baiThuoc: [
          { ten: 'Ngân Kiều Tán', vi: ['Kim ngân hoa', 'Liên kiều', 'Cát cánh', 'Bạc hà', 'Ngưu bàng tử'] }
        ],
        luuY: 'Nghỉ ngơi, bù nước ấm; sốt trên 3 ngày hoặc khó thở cần đi khám.'
      },
      {
        id: 'tb-2',
        nhom: 'Tim mạch',
        ten: 'Tăng Huyết Áp (Can Dương)',
        tangPhu: ['Can', 'Thận'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Phong'],
        trieuChung: ['Đau đầu căng tức', 'Chóng mặt ù tai', 'Mặt đỏ dễ nóng giận', 'Mất ngủ'],
        luoi: ['Lưỡi đỏ'],
        mach: ['Mạch huyền tế sác'],
        phapTri: 'Bình can tiềm dương, tư bổ can thận',
        coChe: 'Thận âm bất túc không hàm dưỡng được can mộc sinh dương kháng.',
        baiThuoc: [
          { ten: 'Thiên Ma Câu Đằng Ẩm', vi: ['Thiên ma', 'Câu đằng', 'Thạch quyết minh', 'Hoàng cầm', 'Chi tử', 'Ngưu tất', 'Đỗ trọng'] }
        ],
        luuY: 'Đông y hỗ trợ điều hoà; KHÔNG tự ý bỏ thuốc hạ huyết áp bác sĩ kê.'
      },
      {
        id: 'tb-3',
        nhom: 'Tim mạch',
        ten: 'Mạch Vành (Tâm Huyết Ứ)',
        tangPhu: ['Tâm'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Huyết Ứ', 'Khí Trệ'],
        trieuChung: ['Đau tức ngực trái', 'Nặng ngực khó thở khi gắng sức', 'Môi tím nhẹ'],
        luoi: ['Lưỡi tím ám', 'Điểm ứ huyết'],
        mach: ['Mạch sáp'],
        phapTri: 'Hoạt huyết hoá ứ, thông dương tuyên tý',
        coChe: 'Huyết ứ tâm mạch (Hung Tý), ngăn trở tông khí.',
        baiThuoc: [
          { ten: 'Huyết Phủ Trục Ứ Thang', vi: ['Đào nhân', 'Hồng hoa', 'Đương quy', 'Xuyên khung', 'Xích thược', 'Sinh địa', 'Sài hồ'] }
        ],
        luuY: 'Đau ngực dữ dội lan tay trái/hàm kèm vã mồ hôi là nghi nhồi máu cơ tim — gọi cấp cứu 115 ngay.'
      },
      {
        id: 'tb-4',
        nhom: 'Chuyển hoá',
        ten: 'Rối Loạn Lipid (Đàm Trọc)',
        tangPhu: ['Tỳ', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Đàm', 'Thấp'],
        trieuChung: ['Thừa cân nặng người', 'Đầy bụng sau ăn', 'Đầu nặng chóng mặt nhẹ'],
        luoi: ['Lưỡi bệu', 'Rêu trắng dày nhớt'],
        mach: ['Mạch nhu hoạt'],
        phapTri: 'Kiện tỳ hoá đàm, trừ thấp hoạt huyết',
        coChe: 'Ăn nhiều béo ngọt làm tỳ mất vận hoá tụ thành đàm trọc huyết ứ.',
        baiThuoc: [
          { ten: 'Nhị Trần Thang (gia Sơn tra, Đan sâm)', vi: ['Trần bì', 'Bán hạ', 'Phục linh', 'Sơn tra', 'Đan sâm', 'Trạch tả'] }
        ],
        luuY: 'Chế độ ăn giảm mỡ bão hoà và tập thể dục đều là nền tảng điều trị.'
      },
      {
        id: 'tb-5',
        nhom: 'Tiêu hoá',
        ten: 'Ruột Kích Thích (Can Tỳ)',
        tangPhu: ['Can', 'Tỳ'],
        lucKinh: ['Quyết Âm', 'Thái Âm'],
        tacNhan: ['Khí Trệ', 'Khí Hư'],
        trieuChung: ['Đau bụng rồi đi ngoài lỏng', 'Đi xong giảm đau', 'Bùng phát khi căng thẳng'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch huyền hoãn'],
        phapTri: 'Ức mộc phù thổ (sơ can kiện tỳ)',
        coChe: 'Can khí uất thừa lúc tỳ hư gây mất điều hoà ruột.',
        baiThuoc: [
          { ten: 'Thống Tả Yếu Phương', vi: ['Bạch truật', 'Bạch thược', 'Trần bì', 'Phòng phong'] }
        ],
        luuY: 'Cần loại trừ viêm đại tràng thực thể nếu có sụt cân hoặc máu trong phân.'
      },
      {
        id: 'tb-6',
        nhom: 'Tiêu hoá',
        ten: 'Trào Ngược Dạ Dày',
        tangPhu: ['Can', 'Vị'],
        lucKinh: ['Quyết Âm', 'Dương Minh'],
        tacNhan: ['Khí Trệ', 'Nhiệt'],
        trieuChung: ['Ợ nóng, ợ chua lên họng', 'Đau rát sau xương ức', 'Đầy bụng sau ăn'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch huyền sác'],
        phapTri: 'Sơ can thanh nhiệt, hoà vị giáng nghịch',
        coChe: 'Can vị uất nhiệt làm vị khí thượng nghịch.',
        baiThuoc: [
          { ten: 'Tả Kim Hoàn (hợp Toàn Phúc Đại Giả)', vi: ['Hoàng liên', 'Ngô thù du', 'Toàn phúc hoa', 'Bán hạ', 'Trần bì', 'Sinh khương'] }
        ],
        luuY: 'Không nằm ngay trong 2–3 giờ sau ăn tối; kê cao đầu giường khi ngủ.'
      },
      {
        id: 'tb-7',
        nhom: 'Hô hấp',
        ten: 'Viêm Mũi Dị Ứng (Phế Vệ)',
        tangPhu: ['Phế', 'Tỳ'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Khí Hư', 'Phong'],
        trieuChung: ['Hắt hơi thành tràng sáng sớm', 'Nghẹt mũi, chảy nước mũi trong', 'Nhạy cảm gió lạnh bụi'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng mỏng'],
        mach: ['Mạch hư'],
        phapTri: 'Ích khí cố biểu, khu phong thông khiếu',
        coChe: 'Phế vệ bất cố dễ cảm phong hàn gây dị ứng tái phát.',
        baiThuoc: [
          { ten: 'Ngọc Bình Phong Tán (gia Tân di, Thương nhĩ)', vi: ['Hoàng kỳ', 'Bạch truật', 'Phòng phong', 'Tân di hoa', 'Thương nhĩ tử'] }
        ],
        luuY: 'Rửa mũi bằng nước muối sinh lý và tránh dị nguyên.'
      },
      {
        id: 'tb-8',
        nhom: 'Chuyển hoá',
        ten: 'Tiểu Đường (Âm Hư Nội Nhiệt)',
        tangPhu: ['Phế', 'Vị', 'Thận'],
        lucKinh: ['Thái Âm', 'Dương Minh', 'Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Nhiệt'],
        trieuChung: ['Khát nhiều, ăn nhiều, tiểu nhiều', 'Mệt mỏi sụt cân', 'Khô miệng'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư âm thanh nhiệt, ích khí sinh tân',
        coChe: 'Âm hư táo nhiệt hao tổn thượng trung hạ tiêu.',
        baiThuoc: [
          { ten: 'Lục Vị Địa Hoàng Hoàn (gia Mạch môn, Thiên hoa phấn)', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Trạch tả', 'Đơn bì', 'Phục linh', 'Thiên hoa phấn'] }
        ],
        luuY: 'Kiểm tra HbA1c định kỳ và tuân thủ phác đồ kiểm soát đường huyết.'
      }
    ]
  },
  {
    id: 'nhx-cam-mao',
    nhomBan: 'Kinh phương',
    ten: 'Cảm Cúm, Ho Sốt (Kinh Phương)',
    ngan: 'Cảm Mạo',
    moTa: 'Biện chứng cảm mạo theo Lục Kinh Thương Hàn Luận (Ma Hoàng, Quế Chi, Cát Căn, Tiểu Sài Hồ…).',
    muc: [
      {
        id: 'cm-1',
        nhom: 'Thái Dương',
        ten: 'Quế Chi Thang Chứng',
        tangPhu: ['Phế', 'Bàng Quang'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Sợ gió nhẹ, sốt', 'Tự ra mồ hôi', 'Đau đầu đau mình', 'Không khát'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù hoãn'],
        phapTri: 'Giải cơ phát biểu, điều hoà dinh vệ',
        coChe: 'Thái dương trung phong (vệ cường dinh nhược).',
        baiThuoc: [
          { ten: 'Quế Chi Thang', vi: ['Quế chi', 'Bạch thược', 'Sinh khương', 'Đại táo', 'Chích cam thảo'] }
        ],
        luuY: 'Uống thuốc ấm kèm cháo loãng ấm để ra mồ hôi nhẹ râm rấp.'
      },
      {
        id: 'cm-2',
        nhom: 'Thái Dương',
        ten: 'Ma Hoàng Thang Chứng',
        tangPhu: ['Phế', 'Bàng Quang'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Hàn', 'Phong'],
        trieuChung: ['Sợ lạnh nặng, sốt cao', 'Tuyệt đối không mồ hôi', 'Đau nhức xương khớp', 'Thở gấp'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Phát hãn giải biểu, tuyên phế bình suyễn',
        coChe: 'Thái dương thương hàn biểu thực, vệ khí bị bế kín.',
        baiThuoc: [
          { ten: 'Ma Hoàng Thang', vi: ['Ma hoàng', 'Quế chi', 'Hạnh nhân', 'Chích cam thảo'] }
        ],
        luuY: 'Không dùng khi đã tự vã mồ hôi hoặc người cao tuổi tim mạch suy yếu.'
      },
      {
        id: 'cm-3',
        nhom: 'Thái Dương',
        ten: 'Cát Căn Thang Chứng',
        tangPhu: ['Bàng Quang', 'Đại Trường'],
        lucKinh: ['Thái Dương', 'Dương Minh'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Gáy lưng cứng đau kéo dài', 'Sợ gió không mồ hôi', 'Có thể kèm tiêu chảy nhẹ'],
        luoi: ['Rêu trắng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Phát hãn giải cơ, thăng tân thư cân',
        coChe: 'Thái dương hợp dương minh, tân dịch không vươn lên gáy lưng.',
        baiThuoc: [
          { ten: 'Cát Căn Thang', vi: ['Cát căn', 'Ma hoàng', 'Quế chi', 'Bạch thược', 'Sinh khương', 'Đại táo', 'Cam thảo'] }
        ],
        luuY: 'Giữ ấm gáy cổ sau khi uống thuốc.'
      },
      {
        id: 'cm-4',
        nhom: 'Thái Dương',
        ten: 'Tiểu Thanh Long Chứng',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Dương', 'Thái Âm'],
        tacNhan: ['Hàn', 'Đàm'],
        trieuChung: ['Cảm lạnh không mồ hôi', 'Ho khạc nhiều đờm trắng loãng bọt', 'Khò khè tức ngực'],
        luoi: ['Rêu trắng trơn'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Giải biểu tán hàn, ôn phế hoá ẩm',
        coChe: 'Ngoại hàn câu dẫn nội ẩm đình ở dưới tâm và phế.',
        baiThuoc: [
          { ten: 'Tiểu Thanh Long Thang', vi: ['Ma hoàng', 'Quế chi', 'Thược dược', 'Can khương', 'Tế tân', 'Bán hạ', 'Ngũ vị tử', 'Cam thảo'] }
        ],
        luuY: 'Khi đờm chuyển vàng đặc, đau họng nóng khát thì không dùng thang này.'
      },
      {
        id: 'cm-5',
        nhom: 'Thái Dương',
        ten: 'Đại Thanh Long Chứng',
        tangPhu: ['Phế', 'Vị'],
        lucKinh: ['Thái Dương', 'Dương Minh'],
        tacNhan: ['Hàn', 'Nhiệt'],
        trieuChung: ['Sợ lạnh sốt cao không mồ hôi', 'Bứt rứt phiền táo', 'Đau mình mẩy nặng'],
        luoi: ['Rêu trắng hoặc vàng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Phát hãn giải biểu, kiêm thanh lý nhiệt',
        coChe: 'Ngoại hàn bó chặt kèm nhiệt uất bên trong (ngoại hàn nội nhiệt).',
        baiThuoc: [
          { ten: 'Đại Thanh Long Thang', vi: ['Ma hoàng', 'Quế chi', 'Hạnh nhân', 'Thạch cao', 'Sinh khương', 'Đại táo', 'Cam thảo'] }
        ],
        luuY: 'Thang phát hãn mạnh — chỉ dùng dưới sự theo dõi của thầy thuốc chuyên môn.'
      },
      {
        id: 'cm-6',
        nhom: 'Thiếu Dương',
        ten: 'Tiểu Sài Hồ Chứng',
        tangPhu: ['Đởm', 'Vị'],
        lucKinh: ['Thiếu Dương'],
        tacNhan: ['Khí Trệ', 'Nhiệt'],
        trieuChung: ['Sốt rét xen kẽ (hàn nhiệt vãng lai)', 'Ngực sườn đầy tức', 'Chán ăn buồn nôn', 'Miệng đắng họng khô'],
        luoi: ['Rêu trắng mỏng hoặc vàng mỏng'],
        mach: ['Mạch huyền'],
        phapTri: 'Hoà giải thiếu dương',
        coChe: 'Tà khí ở bán biểu bán lý (chính tà giằng co tại thiếu dương).',
        baiThuoc: [
          { ten: 'Tiểu Sài Hồ Thang', vi: ['Sài hồ', 'Hoàng cầm', 'Nhân sâm', 'Bán hạ', 'Sinh khương', 'Đại táo', 'Chích cam thảo'] }
        ],
        luuY: 'Rất thường gặp sau cảm cúm 3–4 ngày khi tà chưa hết hẳn.'
      },
      {
        id: 'cm-7',
        nhom: 'Thiếu Âm',
        ten: 'Ma Hoàng Phụ Tử Tế Tân',
        tangPhu: ['Thận', 'Phế'],
        lucKinh: ['Thiếu Âm', 'Thái Dương'],
        tacNhan: ['Dương Hư', 'Hàn'],
        trieuChung: ['Cảm sốt nhưng người lừ đừ chỉ muốn ngủ', 'Sợ lạnh rõ', 'Tay chân mát', 'Mạch trầm'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch trầm'],
        phapTri: 'Ôn kinh trợ dương, phát hãn giải biểu',
        coChe: 'Thiếu âm dương hư kèm ngoại cảm phong hàn (tức Thái Thiếu lưỡng cảm).',
        baiThuoc: [
          { ten: 'Ma Hoàng Phụ Tử Tế Tân Thang', vi: ['Ma hoàng', 'Phụ tử chế', 'Tế tân'] }
        ],
        luuY: 'Có vị thuốc độc tính (Phụ tử, Tế tân) — bắt buộc do thầy thuốc có chứng chỉ kê đơn.'
      },
      {
        id: 'cm-8',
        nhom: 'Thái Dương',
        ten: 'Ngũ Linh Tán (Súc Thuỷ)',
        tangPhu: ['Bàng Quang', 'Tỳ'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Thuỷ Đình', 'Thấp'],
        trieuChung: ['Khát nước nhưng uống vào dễ nôn', 'Tiểu ít', 'Sốt nhẹ, đầy tức dưới tim'],
        luoi: ['Rêu trắng trơn'],
        mach: ['Mạch phù'],
        phapTri: 'Hoá khí lợi thuỷ, kiện tỳ thông dương',
        coChe: 'Thái dương phủ chứng, bàng quang khí hoá thất thường gây ứ nước.',
        baiThuoc: [
          { ten: 'Ngũ Linh Tán', vi: ['Trư linh', 'Phục linh', 'Bạch truật', 'Trạch tả', 'Quế chi'] }
        ],
        luuY: 'Khác với khát do vị nhiệt (uống lạnh dễ chịu, tiểu nhiều hoặc vàng).'
      }
    ]
  },
  {
    id: 'nhx-than-chi',
    nhomBan: 'Kinh phương',
    ten: 'Tâm Thần, Mất Ngủ (Kinh Phương)',
    ngan: 'Thần Chí',
    moTa: 'Các cổ phương kinh điển về hồi hộp, căng thẳng, trầm uất, mất ngủ và mai hạch khí.',
    muc: [
      {
        id: 'tc-1',
        nhom: 'Mất ngủ',
        ten: 'Toan Táo Nhân Thang Chứng',
        tangPhu: ['Can', 'Tâm'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Huyết Hư', 'Âm Hư'],
        trieuChung: ['Mệt lả nhưng trằn trọc không ngủ được', 'Bứt rứt nóng nhẹ', 'Khô miệng họng', 'Đổ mồ hôi nhẹ'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch huyền tế sác'],
        phapTri: 'Dưỡng huyết an thần, thanh nhiệt trừ phiền',
        coChe: 'Can huyết bất túc sinh hư nhiệt nhiễu tâm thần.',
        baiThuoc: [
          { ten: 'Toan Táo Nhân Thang', vi: ['Toan táo nhân', 'Phục linh', 'Tri mẫu', 'Xuyên khung', 'Cam thảo'] }
        ],
        luuY: 'Toan táo nhân thường sao đen/vàng khi dùng an thần.'
      },
      {
        id: 'tc-2',
        nhom: 'Trầm uất',
        ten: 'Cam Mạch Đại Táo Chứng',
        tangPhu: ['Tâm', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Huyết Hư', 'Khí Hư'],
        trieuChung: ['Buồn bã hay khóc không rõ lý do', 'Dễ lo âu hồi hộp', 'Ngáp nhiều ngủ chập chờn'],
        luoi: ['Lưỡi nhạt', 'Rêu mỏng'],
        mach: ['Mạch tế sác'],
        phapTri: 'Dưỡng tâm an thần, hoà trung hoãn cấp',
        coChe: 'Tạng táo — tâm âm bất túc, can khí thất điều.',
        baiThuoc: [
          { ten: 'Cam Mạch Đại Táo Thang', vi: ['Cam thảo', 'Phù tiểu mạch', 'Đại táo'] }
        ],
        luuY: 'Thang hoà bình lành tính; nếu có ý nghĩ tự hại cần thăm khám tâm thần ngay.'
      },
      {
        id: 'tc-3',
        nhom: 'Lo âu',
        ten: 'Sài Hồ Gia Long Cốt Mẫu Lệ',
        tangPhu: ['Can', 'Tâm'],
        lucKinh: ['Thiếu Dương', 'Quyết Âm'],
        tacNhan: ['Khí Trệ', 'Đàm'],
        trieuChung: ['Ngực đầy bứt rứt', 'Giật mình sợ hãi', 'Hồi hộp mất ngủ', 'Đau nặng người'],
        luoi: ['Rêu trắng nhớt hoặc vàng'],
        mach: ['Mạch huyền'],
        phapTri: 'Hoà giải thiếu dương, trọng trấn an thần',
        coChe: 'Tà khí lẫn đàm nhiệt nhiễu tâm khiếu và thiếu dương.',
        baiThuoc: [
          { ten: 'Sài Hồ Gia Long Cốt Mẫu Lệ Thang', vi: ['Sài hồ', 'Long cốt', 'Mẫu lệ', 'Hoàng cầm', 'Bán hạ', 'Phục linh', 'Quế chi', 'Nhân sâm'] }
        ],
        luuY: 'Hỗ trợ rất tốt ở người căng thẳng công việc kéo dài kèm tim đập nhanh.'
      },
      {
        id: 'tc-4',
        nhom: 'Uất kết',
        ten: 'Bán Hạ Hậu Phác (Mai Hạch)',
        tangPhu: ['Phế', 'Vị', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Khí Trệ', 'Đàm'],
        trieuChung: ['Cảm giác vướng dị vật ở họng', 'Khạc không ra nuốt không xuống', 'Đầy tức ngực bụng'],
        luoi: ['Rêu trắng nhớt'],
        mach: ['Mạch huyền hoạt'],
        phapTri: 'Hành khí tán kết, giáng nghịch hoá đàm',
        coChe: 'Tình chí uất kết kéo theo đàm khí giao trở tại hầu họng.',
        baiThuoc: [
          { ten: 'Bán Hạ Hậu Phác Thang', vi: ['Bán hạ', 'Hậu phác', 'Phục linh', 'Sinh khương', 'Tô diệp'] }
        ],
        luuY: 'Cần nội soi tai mũi họng loại trừ tổn thương thực thể vùng họng – thanh quản.'
      },
      {
        id: 'tc-5',
        nhom: 'Mất ngủ',
        ten: 'Hoàng Liên A Giao (Thiếu Âm)',
        tangPhu: ['Tâm', 'Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Nhiệt'],
        trieuChung: ['Mất ngủ trắng đêm bứt rứt dữ dội', 'Tim đập nhanh hồi hộp', 'Miệng khô nóng'],
        luoi: ['Lưỡi đỏ sẫm bóng'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư âm giáng hoả, giao thông tâm thận',
        coChe: 'Thận thuỷ khuy kiệt, tâm hoả bùng lên (tâm thận bất giao cấp).',
        baiThuoc: [
          { ten: 'Hoàng Liên A Giao Thang', vi: ['Hoàng liên', 'Hoàng cầm', 'Bạch thược', 'A giao', 'Kê tử hoàng'] }
        ],
        luuY: 'Dùng ngắn ngày khi mất ngủ bứt rứt nặng, không lạm dụng lâu dài.'
      },
      {
        id: 'tc-6',
        nhom: 'Lo âu',
        ten: 'Quế Chi Cam Thảo Long Cốt',
        tangPhu: ['Tâm'],
        lucKinh: ['Thiếu Âm', 'Thái Dương'],
        tacNhan: ['Dương Hư'],
        trieuChung: ['Đánh trống ngực bồn chồn', 'Dễ giật mình sợ hãi', 'Tay chân mát', 'Ngủ nông'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch phù hư'],
        phapTri: 'Ôn thông tâm dương, tiềm trấn an thần',
        coChe: 'Tâm dương hư khiến thần không yên định.',
        baiThuoc: [
          { ten: 'Quế Chi Cam Thảo Long Cốt Mẫu Lệ Thang', vi: ['Quế chi', 'Chích cam thảo', 'Long cốt', 'Mẫu lệ'] }
        ],
        luuY: 'Phân biệt với rối loạn nhịp tim bằng điện tâm đồ khi hồi hộp thường xuyên.'
      }
    ]
  },
  {
    id: 'cap-phuc-chung',
    nhomBan: 'Cấp cứu',
    ten: 'Đau Bụng Cấp (Cấp Phúc Chứng)',
    ngan: 'Đau Bụng Cấp',
    moTa: 'Tham khảo Đông y cho các hội chứng đau bụng cấp (ruột thừa, sỏi mật, tắc ruột, viêm tuỵ) — LUÔN ưu tiên cấp cứu y khoa!',
    muc: [
      {
        id: 'cpc-1',
        nhom: 'Ruột thừa',
        ten: 'Tràng Ung Sơ Khởi (Hố Chậu Phải)',
        tangPhu: ['Đại Trường'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Huyết Ứ', 'Nhiệt'],
        trieuChung: ['Đau khu trú vùng hố chậu phải', 'Ấn đau rõ', 'Có thể sốt nhẹ buồn nôn'],
        luoi: ['Rêu trắng hoặc vàng mỏng'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Tả nhiệt phá ứ, tán kết tiêu thũng',
        coChe: 'Thấp nhiệt ứ huyết tụ lại ở trường vị (tương ứng viêm ruột thừa sớm).',
        baiThuoc: [
          { ten: 'Đại Hoàng Mẫu Đơn Thang', vi: ['Đại hoàng', 'Mẫu đơn bì', 'Đào nhân', 'Đông qua nhân', 'Mang tiêu'] }
        ],
        luuY: 'CẢNH BÁO CẤP CỨU: Đau bụng hố chậu phải phải đến bệnh viện khám ngoại khoa ngay, không tự dùng thuốc tại nhà.'
      },
      {
        id: 'cpc-2',
        nhom: 'Sỏi mật',
        ten: 'Đau Đởm Nang (Đại Sài Hồ)',
        tangPhu: ['Đởm', 'Vị'],
        lucKinh: ['Thiếu Dương', 'Dương Minh'],
        tacNhan: ['Khí Trệ', 'Nhiệt'],
        trieuChung: ['Đau dữ dội hạ sườn phải lan vai', 'Nôn mửa miệng đắng', 'Sốt rét xen kẽ', 'Táo bón'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng dày'],
        mach: ['Mạch huyền thực'],
        phapTri: 'Hoà giải thiếu dương, nội tả nhiệt kết',
        coChe: 'Thiếu dương – dương minh hợp bệnh, đởm khí uất nhiệt.',
        baiThuoc: [
          { ten: 'Đại Sài Hồ Thang', vi: ['Sài hồ', 'Hoàng cầm', 'Bạch thược', 'Bán hạ', 'Chỉ thực', 'Đại hoàng', 'Sinh khương', 'Đại táo'] }
        ],
        luuY: 'CẢNH BÁO CẤP CỨU: Vàng da, sốt cao, đau hạ sườn phải cần cấp cứu ngoại khoa ngay.'
      },
      {
        id: 'cpc-3',
        nhom: 'Tắc ruột',
        ten: 'Dương Minh Phủ Thực (Tắc Phân)',
        tangPhu: ['Đại Trường', 'Vị'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Nhiệt', 'Táo'],
        trieuChung: ['Bụng chướng căng đau từng cơn', 'Bí trung đại tiện', 'Nôn ói', 'Sốt nhẹ'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch trầm thực'],
        phapTri: 'Tuấn hạ nhiệt kết, thông phủ',
        coChe: 'Phân táo nhiệt thực bế tắc đường ruột.',
        baiThuoc: [
          { ten: 'Đại Thừa Khí Thang', vi: ['Đại hoàng', 'Mang tiêu', 'Hậu phác', 'Chỉ thực'] }
        ],
        luuY: 'CẢNH BÁO CẤP CỨU: Nghi tắc ruột phải nhịn ăn uống và chụp X-quang cấp cứu ngay; cấm tự xổ.'
      },
      {
        id: 'cpc-4',
        nhom: 'Đau thượng vị',
        ten: 'Thượng Vị Hàn Thống Cấp',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Hàn', 'Dương Hư'],
        trieuChung: ['Đau quặn lạnh thượng vị', 'Nôn dữ dội không ăn được', 'Thấy cục cứng co thắt'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch trầm khẩn'],
        phapTri: 'Ôn trung bổ hư, giáng nghịch chỉ thống',
        coChe: 'Âm hàn thịnh ở trung tiêu làm cơ trơn dạ dày – ruột co thắt mạnh.',
        baiThuoc: [
          { ten: 'Đại Kiến Trung Thang', vi: ['Thục tiêu', 'Can khương', 'Nhân sâm', 'Di đường'] }
        ],
        luuY: 'CẢNH BÁO CẤP CỨU: Phải loại trừ thủng dạ dày, viêm tuỵ cấp và nhồi máu cơ tim thành dưới.'
      },
      {
        id: 'cpc-5',
        nhom: 'Giun chui ống mật',
        ten: 'Quyết Âm Hồi Quyết (Ô Mai)',
        tangPhu: ['Can', 'Đởm'],
        lucKinh: ['Quyết Âm'],
        tacNhan: ['Hàn', 'Nhiệt'],
        trieuChung: ['Đau quặn thượng vị từng cơn dữ dội', 'Nôn khan', 'Tay chân lạnh vã mồ hôi', 'Giữa cơn dịu'],
        luoi: ['Lưỡi đỏ', 'Rêu trắng'],
        mach: ['Mạch huyền'],
        phapTri: 'Ôn tạng an hồi, hàn nhiệt đồng trị',
        coChe: 'Thượng nhiệt hạ hàn, can đởm khí nghịch.',
        baiThuoc: [
          { ten: 'Ô Mai Hoàn', vi: ['Ô mai', 'Tế tân', 'Can khương', 'Hoàng liên', 'Đương quy', 'Phụ tử', 'Thục tiêu', 'Quế chi'] }
        ],
        luuY: 'Đau quặn bụng dữ dội kèm vã mồ hôi là tình huống cấp cứu bệnh viện.'
      },
      {
        id: 'cpc-6',
        nhom: 'Viêm tụy',
        ten: 'Viêm Tuỵ Thấp Nhiệt (Tâm Hạ Bĩ)',
        tangPhu: ['Tỳ', 'Vị', 'Đởm'],
        lucKinh: ['Dương Minh', 'Thiếu Dương'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Đau dữ dội thượng vị lan sau lưng', 'Chướng bụng nôn nhiều', 'Sốt khát nước'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh nhiệt lợi thấp, thông phủ tả nhiệt',
        coChe: 'Ẩm thực rượu béo làm thấp nhiệt uất kết tỳ vị và can đởm.',
        baiThuoc: [
          { ten: 'Thanh Di Thang (tham khảo bệnh viện)', vi: ['Sài hồ', 'Hoàng cầm', 'Hồ hoàng liên', 'Bạch thược', 'Mộc hương', 'Đại hoàng', 'Mang tiêu'] }
        ],
        luuY: 'CẢNH BÁO CẤP CỨU: Viêm tuỵ cấp nguy cơ tử vong cao — tuyệt đối nhập viện cấp cứu.'
      },
      {
        id: 'cpc-7',
        nhom: 'Phụ khoa cấp',
        ten: 'Ứ Huyết Hạ Vị Cấp',
        tangPhu: ['Can', 'Tiểu Trường'],
        lucKinh: ['Quyết Âm'],
        tacNhan: ['Huyết Ứ'],
        trieuChung: ['Đau nhói cố định bụng dưới', 'Ấn đau chói', 'Có thể chóng mặt tụt huyết áp'],
        luoi: ['Lưỡi tím ám'],
        mach: ['Mạch trầm sáp'],
        phapTri: 'Hoạt huyết hoá ứ',
        coChe: 'Huyết ứ tích đọng hạ tiêu hoặc xuất huyết nội.',
        baiThuoc: [
          { ten: 'Đào Nhân Thừa Khí Thang (tham khảo)', vi: ['Đào nhân', 'Đại hoàng', 'Quế chi', 'Mang tiêu', 'Cam thảo'] }
        ],
        luuY: 'CẢNH BÁO CẤP CỨU: Ở nữ tuổi sinh sản phải loại trừ chửa ngoài tử cung vỡ ngay lập tức.'
      },
      {
        id: 'cpc-8',
        nhom: 'Hạ tiêu',
        ten: 'Hàn Sán Đau Bụng Dưới',
        tangPhu: ['Can'],
        lucKinh: ['Quyết Âm'],
        tacNhan: ['Hàn', 'Khí Trệ'],
        trieuChung: ['Đau co rút vùng bụng dưới lan xuống bẹn', 'Sợ lạnh tay chân mát', 'Ấm dễ chịu'],
        luoi: ['Rêu trắng'],
        mach: ['Mạch trầm huyền'],
        phapTri: 'Ôn kinh tán hàn, hành khí chỉ thống',
        coChe: 'Hàn tà ngưng trệ ở kinh mạch Quyết âm can.',
        baiThuoc: [
          { ten: 'Noãn Can Tiễn', vi: ['Đương quy', 'Kỷ tử', 'Tiểu hồi hương', 'Nhục quế', 'Ô dược', 'Trầm hương', 'Phục linh'] }
        ],
        luuY: 'Cần loại trừ thoát vị bẹn nghẹt hoặc xoắn tinh hoàn/buồng trứng (cấp cứu ngoại khoa).'
      }
    ]
  }
];
