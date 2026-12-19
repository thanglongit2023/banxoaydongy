// 5 bàn xoay theo chuyên khoa: Ngoại khoa, Phụ khoa, Nhi khoa, Tiết niệu – Nam khoa, Xương khớp – Thần kinh.
// Dữ liệu Đông y kinh điển mẫu phục vụ học tập — KHÔNG chứa liều lượng thuốc.

export const CHUYEN_KHOA = [
  {
    id: 'ngoai-khoa',
    nhomBan: 'Theo khoa',
    ten: 'Bệnh Ngoại Khoa',
    ngan: 'Ngoại Khoa',
    moTa: 'Mụn nhọt, mề đay, zona, viêm da, viêm vú — các chứng ngoài da & ung thư (sang dương).',
    muc: [
      {
        id: 'ngk-1',
        nhom: 'Mụn nhọt',
        ten: 'Nhọt Nhiệt Độc',
        tangPhu: ['Tâm', 'Phế'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Hoả Độc', 'Nhiệt'],
        trieuChung: ['Nốt sưng nóng đỏ đau khu trú', 'Có thể có đầu mủ vàng', 'Sốt nhẹ khát nước', 'Tiểu vàng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch sác'],
        phapTri: 'Thanh nhiệt giải độc, tiêu thũng',
        coChe: 'Hoả độc nhiệt tà uất kết ở cơ nhục và huyết lạc gây sưng đỏ hoá mủ.',
        baiThuoc: [
          { ten: 'Ngũ Vị Tiêu Độc Ẩm', vi: ['Kim ngân hoa', 'Bồ công anh', 'Tử hoa địa đinh', 'Cúc hoa dại', 'Thiên quỳ tử'] }
        ],
        luuY: 'Không tự ý nặn nhọt ở vùng mũi – môi trên (“tam giác nguy hiểm”) vì dễ nhiễm trùng lan sâu.'
      },
      {
        id: 'ngk-2',
        nhom: 'Mề đay',
        ten: 'Mề Đay Phong Nhiệt',
        tangPhu: ['Phế', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Nổi mẩn đỏ ngứa dữ dội', 'Gặp nóng ngứa tăng', 'Tâm phiền khát nước', 'Khởi phát nhanh'],
        luoi: ['Đầu lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch phù sác'],
        phapTri: 'Sơ phong thanh nhiệt, chỉ dưỡng',
        coChe: 'Phong nhiệt uất tại tấu lý bì phu làm dinh vệ bất hoà.',
        baiThuoc: [
          { ten: 'Tiêu Phong Tán', vi: ['Kinh giới', 'Phòng phong', 'Ngưu bàng tử', 'Thuyền thoái', 'Thương truật', 'Khổ sâm', 'Sinh địa'] }
        ],
        luuY: 'Nếu nổi mề đay kèm khó thở, sưng môi lưỡi là phản vệ cấp cứu — gọi cấp cứu ngay.'
      },
      {
        id: 'ngk-3',
        nhom: 'Mề đay',
        ten: 'Mề Đay Phong Hàn',
        tangPhu: ['Phế', 'Bàng Quang'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Sẩn phù màu trắng hoặc hồng nhạt', 'Gặp lạnh gió nổi nhiều', 'Gặp ấm dịu đi', 'Không khát'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Sơ phong tán hàn, điều hoà dinh vệ',
        coChe: 'Phong hàn phạm bì phu khiến vệ khí ứ trệ ngoài da.',
        baiThuoc: [
          { ten: 'Quế Chi Thang (gia giảm)', vi: ['Quế chi', 'Bạch thược', 'Sinh khương', 'Đại táo', 'Cam thảo', 'Phòng phong'] }
        ],
        luuY: 'Giữ ấm da, tránh tắm nước lạnh đột ngột.'
      },
      {
        id: 'ngk-4',
        nhom: 'Zona',
        ten: 'Zona Can Kinh Thấp Nhiệt',
        tangPhu: ['Can', 'Đởm'],
        lucKinh: ['Quyết Âm', 'Thiếu Dương'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Mụn nước mọc thành chùm một bên mạng sườn', 'Đau rát như bỏng', 'Miệng đắng dễ cáu', 'Tiểu vàng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch huyền sác'],
        phapTri: 'Thanh can tả hoả, giải độc lợi thấp',
        coChe: 'Thấp nhiệt hoả độc uất ở kinh Can Đởm phát ra ngoài da.',
        baiThuoc: [
          { ten: 'Long Đởm Tả Can Thang', vi: ['Long đởm thảo', 'Hoàng cầm', 'Chi tử', 'Sài hồ', 'Sinh địa', 'Đương quy', 'Trạch tả'] }
        ],
        luuY: 'Zona quanh mắt hoặc ở người lớn tuổi nên khám sớm để phối hợp thuốc kháng virus.'
      },
      {
        id: 'ngk-5',
        nhom: 'Viêm da',
        ten: 'Viêm Da Thấp Nhiệt',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Da đỏ ẩm rỉ dịch vàng', 'Ngứa nhiều về đêm', 'Đóng vảy tiết', 'Ăn kém bụng đầy'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh nhiệt lợi thấp, giải độc',
        coChe: 'Tỳ hư nội thấp kết hợp nhiệt tà xông ra bì phu.',
        baiThuoc: [
          { ten: 'Tỳ Giải Thấm Thấp Thang', vi: ['Tỳ giải', 'Ý dĩ', 'Hoàng bá', 'Phục linh', 'Đơn bì', 'Trạch tả', 'Thông thảo'] }
        ],
        luuY: 'Giữ vùng da sạch khô, tránh gãi trầy xước gây bội nhiễm.'
      },
      {
        id: 'ngk-6',
        nhom: 'Viêm vú',
        ten: 'Nhũ Ung Sơ Khởi',
        tangPhu: ['Can', 'Vị'],
        lucKinh: ['Quyết Âm', 'Dương Minh'],
        tacNhan: ['Khí Trệ', 'Nhiệt'],
        trieuChung: ['Bầu vú căng tức sưng cục cứng', 'Tắc sữa đau nhức', 'Có thể ớn lạnh phát sốt', 'Ngực sườn đầy'],
        luoi: ['Rêu trắng mỏng hoặc vàng mỏng'],
        mach: ['Mạch sác'],
        phapTri: 'Sơ can thanh vị, thông nhũ tiêu thũng',
        coChe: 'Can khí uất kết và vị nhiệt tích sữa gây bế tắc lạc mạch.',
        baiThuoc: [
          { ten: 'Qua Lâu Ngưu Bàng Thang', vi: ['Qua lâu', 'Ngưu bàng tử', 'Thiên hoa phấn', 'Hoàng cầm', 'Chi tử', 'Kim ngân hoa', 'Sài hồ'] }
        ],
        luuY: 'Sốt cao, mảng đỏ lan rộng hoặc nghi áp xe vú cần khám chuyên khoa ngay.'
      },
      {
        id: 'ngk-7',
        nhom: 'Trĩ',
        ten: 'Trĩ Thấp Nhiệt Hạ Chú',
        tangPhu: ['Đại Trường'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Đi ngoài ra máu đỏ tươi', 'Hậu môn sưng đau rát', 'Ẩm ngứa', 'Táo bón tiểu vàng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch nhu sác'],
        phapTri: 'Thanh nhiệt lợi thấp, lương huyết chỉ huyết',
        coChe: 'Thấp nhiệt dồn xuống đại trường và tĩnh mạch hậu môn.',
        baiThuoc: [
          { ten: 'Hoè Hoa Tán', vi: ['Hoè hoa', 'Trắc bá diệp', 'Kinh giới sao', 'Chỉ xác'] }
        ],
        luuY: 'Đi ngoài ra máu kéo dài cần nội soi đại trực tràng để loại trừ tổn thương ác tính.'
      },
      {
        id: 'ngk-8',
        nhom: 'Viêm da',
        ten: 'Ngứa Da Huyết Hư Phong Táo',
        tangPhu: ['Can', 'Phế'],
        lucKinh: ['Quyết Âm', 'Thái Âm'],
        tacNhan: ['Huyết Hư', 'Táo'],
        trieuChung: ['Da khô bong vảy dày', 'Ngứa kéo dài tăng về đêm', 'Ít rỉ dịch', 'Ngủ kém'],
        luoi: ['Lưỡi nhạt', 'Ít rêu'],
        mach: ['Mạch tế'],
        phapTri: 'Dưỡng huyết nhuận táo, khu phong chỉ dưỡng',
        coChe: 'Bệnh lâu ngày hao âm huyết sinh nội phong, da thiếu nuôi dưỡng.',
        baiThuoc: [
          { ten: 'Đương Quy Ẩm Tử', vi: ['Đương quy', 'Thục địa', 'Xuyên khung', 'Bạch thược', 'Hà thủ ô', 'Kinh giới', 'Phòng phong'] }
        ],
        luuY: 'Dưỡng ẩm da thường xuyên và tránh tắm nước quá nóng.'
      }
    ]
  },
  {
    id: 'phu-khoa',
    nhomBan: 'Theo khoa',
    ten: 'Bệnh Phụ Nữ',
    ngan: 'Phụ Khoa',
    moTa: 'Kinh nguyệt, thống kinh, khí hư (đới hạ), thai sản và rối loạn tiền mãn kinh.',
    muc: [
      {
        id: 'pk-1',
        nhom: 'Kinh nguyệt',
        ten: 'Thống Kinh Khí Trệ Huyết Ứ',
        tangPhu: ['Can'],
        lucKinh: ['Quyết Âm'],
        tacNhan: ['Khí Trệ', 'Huyết Ứ'],
        trieuChung: ['Đau bụng dưới dữ dội trước và trong hành kinh', 'Máu kinh sẫm có cục', 'Đau giảm khi cục máu ra', 'Căng tức ngực sườn'],
        luoi: ['Lưỡi tím ám', 'Điểm ứ huyết'],
        mach: ['Mạch huyền sáp'],
        phapTri: 'Lý khí hoá ứ chỉ thống',
        coChe: 'Can khí uất trệ kéo theo huyết ứ ở bào cung và Xung – Nhâm.',
        baiThuoc: [
          { ten: 'Cách Hạ Trục Ứ Thang', vi: ['Đương quy', 'Xuyên khung', 'Đào nhân', 'Hồng hoa', 'Diên hồ sách', 'Ngũ linh chi', 'Hương phụ'] }
        ],
        luuY: 'Cần loại trừ lạc nội mạc tử cung, u xơ hoặc thai ngoài tử cung nếu đau bất thường.'
      },
      {
        id: 'pk-2',
        nhom: 'Kinh nguyệt',
        ten: 'Thống Kinh Hàn Ngưng',
        tangPhu: ['Can', 'Thận'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Hàn', 'Huyết Ứ'],
        trieuChung: ['Bụng dưới đau lạnh gặp ấm đỡ', 'Máu kinh sẫm ít có cục', 'Tay chân lạnh', 'Sợ lạnh'],
        luoi: ['Lưỡi nhạt ám', 'Rêu trắng'],
        mach: ['Mạch trầm khẩn'],
        phapTri: 'Ôn kinh tán hàn, hoá ứ chỉ thống',
        coChe: 'Hàn tà xâm nhập bào cung làm huyết mạch co thắt ngưng trệ.',
        baiThuoc: [
          { ten: 'Ôn Kinh Thang', vi: ['Ngô thù du', 'Đương quy', 'Xuyên khung', 'Bạch thược', 'Quế chi', 'Đơn bì', 'A giao', 'Nhân sâm'] }
        ],
        luuY: 'Tránh ăn uống lạnh và ngâm nước lạnh trong kỳ kinh.'
      },
      {
        id: 'pk-3',
        nhom: 'Kinh nguyệt',
        ten: 'Kinh Nguyệt Đến Sớm Huyết Nhiệt',
        tangPhu: ['Can', 'Tâm'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Chu kỳ kinh ngắn dưới 21 ngày', 'Lượng nhiều màu đỏ tươi hoặc tím sẫm', 'Chất đặc', 'Bứt rứt khát nước'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh nhiệt lương huyết, điều kinh',
        coChe: 'Nhiệt tà bức huyết vọng hành làm Xung Nhâm mất chế ước.',
        baiThuoc: [
          { ten: 'Thanh Kinh Tán', vi: ['Đơn bì', 'Địa cốt bì', 'Bạch thược', 'Thục địa', 'Thanh hao', 'Bạch phục linh', 'Hoàng bá'] }
        ],
        luuY: 'Ra máu nhiều kéo dài dễ gây thiếu máu — nên khám phụ khoa kiểm tra.'
      },
      {
        id: 'pk-4',
        nhom: 'Kinh nguyệt',
        ten: 'Kinh Ít Huyết Hư',
        tangPhu: ['Tỳ', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Huyết Hư'],
        trieuChung: ['Kinh đến muộn, lượng ít, màu nhạt', 'Đau bụng dưới âm ỉ', 'Hoa mắt chóng mặt', 'Hồi hộp'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng mỏng'],
        mach: ['Mạch tế nhược'],
        phapTri: 'Bổ huyết dưỡng kinh, ích khí',
        coChe: 'Huyết hải không đầy làm kinh nguyệt kém nguồn sinh.',
        baiThuoc: [
          { ten: 'Tứ Vật Thang (gia giảm)', vi: ['Thục địa', 'Đương quy', 'Bạch thược', 'Xuyên khung', 'Hoàng kỳ', 'Đảng sâm'] }
        ],
        luuY: 'Nếu trễ kinh kèm nghi ngờ mang thai cần thử thai trước khi dùng bất kỳ phương nào.'
      },
      {
        id: 'pk-5',
        nhom: 'Đới hạ',
        ten: 'Đới Hạ Tỳ Hư Thấp Thịnh',
        tangPhu: ['Tỳ'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Khí Hư', 'Thấp'],
        trieuChung: ['Khí hư nhiều màu trắng hoặc vàng nhạt', 'Không mùi hôi gắt', 'Mệt mỏi ăn kém', 'Chân tay nặng'],
        luoi: ['Lưỡi nhạt bệu', 'Rêu trắng nhớt'],
        mach: ['Mạch hoãn nhược'],
        phapTri: 'Kiện tỳ ích khí, thăng dương trừ thấp',
        coChe: 'Tỳ mất kiện vận làm thuỷ thấp chảy xuống tổn thương Đới mạch.',
        baiThuoc: [
          { ten: 'Hoàn Đới Thang', vi: ['Bạch truật', 'Sơn dược', 'Nhân sâm', 'Bạch thược', 'Xa tiền tử', 'Thương truật', 'Sài hồ', 'Trần bì'] }
        ],
        luuY: 'Giữ vệ sinh vùng kín khô thoáng; khí hư đổi màu hoặc mùi hôi cần khám phụ khoa.'
      },
      {
        id: 'pk-6',
        nhom: 'Đới hạ',
        ten: 'Đới Hạ Thấp Nhiệt',
        tangPhu: ['Can', 'Tỳ'],
        lucKinh: ['Quyết Âm', 'Thái Âm'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Khí hư vàng đặc hoặc xanh, có mùi', 'Ngứa rát âm hộ', 'Miệng đắng', 'Tiểu vàng nóng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch nhu sác'],
        phapTri: 'Thanh nhiệt lợi thấp, chỉ đới',
        coChe: 'Thấp nhiệt hạ chú làm tổn hại Nhâm – Đới mạch.',
        baiThuoc: [
          { ten: 'Chỉ Đới Phương', vi: ['Trư linh', 'Phục linh', 'Xa tiền tử', 'Trạch tả', 'Nhân trần', 'Xích thược', 'Đơn bì', 'Hoàng bá'] }
        ],
        luuY: 'Cần xét nghiệm soi tươi tìm tác nhân nấm, vi khuẩn để điều trị đúng đích.'
      },
      {
        id: 'pk-7',
        nhom: 'Tiền mãn kinh',
        ten: 'Bốc Hoả Can Thận Âm Hư',
        tangPhu: ['Thận', 'Can'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Âm Hư', 'Nhiệt'],
        trieuChung: ['Cơn bốc hoả nóng mặt', 'Vã mồ hôi đêm', 'Dễ cáu mất ngủ', 'Đau mỏi lưng gối'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư bổ can thận, thanh hư nhiệt',
        coChe: 'Thiên quý suy kiệt, thận thuỷ bất túc sinh nội nhiệt và can dương động.',
        baiThuoc: [
          { ten: 'Tri Bá Địa Hoàng Hoàn', vi: ['Thục địa', 'Sơn thù du', 'Sơn dược', 'Đơn bì', 'Phục linh', 'Trạch tả', 'Tri mẫu', 'Hoàng bá'] }
        ],
        luuY: 'Khám phụ khoa và kiểm tra mật độ xương định kỳ ở tuổi tiền mãn kinh.'
      },
      {
        id: 'pk-8',
        nhom: 'Thai sản',
        ten: 'Ốm Nghén Vị Khí Nghịch',
        tangPhu: ['Vị', 'Tỳ'],
        lucKinh: ['Dương Minh', 'Thái Âm'],
        tacNhan: ['Khí Trệ'],
        trieuChung: ['Buồn nôn, nôn sau khi ăn', 'Đầy tức thượng vị', 'Mệt mỏi chán ăn đầu thai kỳ'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch hoạt'],
        phapTri: 'Kiện tỳ hoà vị, giáng nghịch chỉ ẩu',
        coChe: 'Sau thụ thai kinh khí dồn nuôi thai làm xung khí và vị khí nghịch lên.',
        baiThuoc: [
          { ten: 'Hương Sa Lục Quân Tử Thang (tham khảo)', vi: ['Đảng sâm', 'Bạch truật', 'Phục linh', 'Trần bì', 'Cam thảo', 'Sinh khương'] }
        ],
        luuY: 'Phụ nữ có thai TUYỆT ĐỐI không tự dùng thuốc khi chưa có bác sĩ sản/YHCT khám; nôn mất nước phải đi viện ngay.'
      }
    ]
  },
  {
    id: 'nhi-khoa',
    nhomBan: 'Theo khoa',
    ten: 'Bệnh Trẻ Em',
    ngan: 'Nhi Khoa',
    moTa: 'Cảm sốt, ho phế quản, hen, tiêu chảy, cam tích (suy dinh dưỡng) ở trẻ nhỏ.',
    muc: [
      {
        id: 'nhk-1',
        nhom: 'Hô hấp',
        ten: 'Cảm Sốt Phong Nhiệt (Nhi)',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Sốt cao sợ gió', 'Đau họng đỏ amidan', 'Chảy mũi vàng', 'Ho khan ít đờm'],
        luoi: ['Đầu lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch phù sác'],
        phapTri: 'Tân lương giải biểu, thanh nhiệt',
        coChe: 'Trẻ nhỏ thuần dương, ngoại cảm dễ hoá nhiệt nhanh.',
        baiThuoc: [
          { ten: 'Ngân Kiều Tán', vi: ['Kim ngân hoa', 'Liên kiều', 'Bạc hà', 'Cát cánh', 'Ngưu bàng tử', 'Trúc diệp'] }
        ],
        luuY: 'Trẻ sốt cao li bì, co giật, bỏ bú hoặc thở rút lõm lồng ngực phải đi cấp cứu ngay.'
      },
      {
        id: 'nhk-2',
        nhom: 'Hô hấp',
        ten: 'Ho Đờm Nhiệt Phế',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Đàm', 'Nhiệt'],
        trieuChung: ['Ho nặng tiếng nhiều đờm vàng dính', 'Thở khò khè', 'Sốt mặt đỏ', 'Khát nước'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng dày'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh phế hoá đàm, chỉ khái',
        coChe: 'Đàm nhiệt bế trở phế khí làm khí đạo không thông.',
        baiThuoc: [
          { ten: 'Ma Hạnh Thạch Cam Thang (gia giảm)', vi: ['Ma hoàng', 'Hạnh nhân', 'Thạch cao', 'Cam thảo', 'Hoàng cầm', 'Tang bạch bì'] }
        ],
        luuY: 'Cần nghe phổi loại trừ viêm phổi, viêm tiểu phế quản cấp ở trẻ.'
      },
      {
        id: 'nhk-3',
        nhom: 'Tiêu hoá',
        ten: 'Tiêu Chảy Thương Thực',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Thực Tích'],
        trieuChung: ['Bụng đầy chướng đau trước khi đi ngoài', 'Phân chua mùi khẳm lẫn cặn thức ăn', 'Ợ chua buồn nôn'],
        luoi: ['Rêu dày nhớt'],
        mach: ['Mạch hoạt'],
        phapTri: 'Tiêu thực đạo trệ, hoà trung',
        coChe: 'Tỳ vị trẻ còn non yếu (“Tỳ thường bất túc”), ăn quá mức gây đình trệ.',
        baiThuoc: [
          { ten: 'Bảo Hoà Hoàn', vi: ['Sơn tra', 'Thần khúc', 'Lai phục tử', 'Bán hạ', 'Trần bì', 'Phục linh', 'Liên kiều'] }
        ],
        luuY: 'Luôn ưu tiên bù nước điện giải (Oresol) đúng cách khi trẻ tiêu chảy.'
      },
      {
        id: 'nhk-4',
        nhom: 'Tiêu hoá',
        ten: 'Tiêu Chảy Tỳ Hư',
        tangPhu: ['Tỳ'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Khí Hư', 'Thấp'],
        trieuChung: ['Đi ngoài phân lỏng nát kéo dài', 'Ăn vào là đi', 'Sắc mặt vàng nhạt', 'Người mệt'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch hoãn nhược'],
        phapTri: 'Kiện tỳ ích khí, trừ thấp chỉ tả',
        coChe: 'Tỳ khí suy nhược lâu ngày không vận hoá được thuỷ cốc.',
        baiThuoc: [
          { ten: 'Sâm Linh Bạch Truật Tán', vi: ['Đảng sâm', 'Bạch truật', 'Phục linh', 'Sơn dược', 'Liên nhục', 'Ý dĩ'] }
        ],
        luuY: 'Theo dõi sát dấu hiệu mất nước (khô môi, khóc không nước mắt, tiểu ít).'
      },
      {
        id: 'nhk-5',
        nhom: 'Cam tích',
        ten: 'Biếng Ăn Cam Tích',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Khí Hư', 'Thực Tích'],
        trieuChung: ['Chậm tăng cân, người gầy', 'Bụng ỏng da xanh xao', 'Biếng ăn hay cáu khóc', 'Ngủ trằn trọc'],
        luoi: ['Lưỡi nhạt', 'Rêu mỏng'],
        mach: ['Mạch tế nhược'],
        phapTri: 'Kiện tỳ tiêu cam, ích khí dưỡng vị',
        coChe: 'Tỳ vị suy yếu lâu ngày sinh thiếu khí huyết nuôi dưỡng cơ thể.',
        baiThuoc: [
          { ten: 'Tư Sinh Hoàn (tham khảo)', vi: ['Đảng sâm', 'Bạch truật', 'Phục linh', 'Sơn dược', 'Liên nhục', 'Ý dĩ', 'Mạch nha', 'Sơn tra'] }
        ],
        luuY: 'Tránh tự ý dùng thuốc bổ khi chưa đánh giá dinh dưỡng và tẩy giun định kỳ.'
      },
      {
        id: 'nhk-6',
        nhom: 'Mồ hôi',
        ten: 'Đạo Hãn Âm Hư (Nhi)',
        tangPhu: ['Tâm', 'Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Âm Hư'],
        trieuChung: ['Vã mồ hôi trộm khi ngủ sâu', 'Lòng bàn tay chân ấm nóng', 'Ngủ không yên giấc', 'Khô miệng'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư âm thanh nhiệt, liễm hãn',
        coChe: 'Âm dịch bất túc không thu liễm được vệ dương khi ngủ.',
        baiThuoc: [
          { ten: 'Mẫu Lệ Tán (gia giảm)', vi: ['Mẫu lệ', 'Hoàng kỳ', 'Ma hoàng căn', 'Phù tiểu mạch', 'Sinh địa'] }
        ],
        luuY: 'Cần phân biệt với mồ hôi sinh lý ở trẻ hiếu động hoặc thiếu vitamin D.'
      },
      {
        id: 'nhk-7',
        nhom: 'Hô hấp',
        ten: 'Hen Phế Quản Hàn Đàm',
        tangPhu: ['Phế', 'Tỳ'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Hàn', 'Đàm'],
        trieuChung: ['Khò khè thở rít khi trở trời lạnh', 'Ho đờm trắng bọt', 'Sợ lạnh tay chân mát'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng trơn'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Ôn phế tán hàn, hoá đàm bình suyễn',
        coChe: 'Phục đàm gặp ngoại hàn dẫn phát gây co thắt khí đạo.',
        baiThuoc: [
          { ten: 'Tiểu Thanh Long Thang (gia giảm)', vi: ['Ma hoàng', 'Quế chi', 'Can khương', 'Tế tân', 'Bán hạ', 'Ngũ vị tử'] }
        ],
        luuY: 'Cơn hen cấp khó thở tím tái là cấp cứu y khoa — phải dùng thuốc cắt cơn theo phác đồ bác sĩ.'
      },
      {
        id: 'nhk-8',
        nhom: 'Tiết niệu',
        ten: 'Đái Dầm Thận Khí Bất Cố',
        tangPhu: ['Thận', 'Bàng Quang'],
        lucKinh: ['Thiếu Âm', 'Thái Dương'],
        tacNhan: ['Khí Hư', 'Dương Hư'],
        trieuChung: ['Tiểu không tự chủ trong giấc ngủ', 'Sắc mặt nhợt', 'Sợ lạnh mỏi lưng', 'Trẻ trên 5 tuổi vẫn còn'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch trầm trì nhược'],
        phapTri: 'Ôn thận cố sáp, súc niệu',
        coChe: 'Hạ nguyên bất cố khiến bàng quang mất chức năng ước thúc.',
        baiThuoc: [
          { ten: 'Súc Tuyền Hoàn', vi: ['Ích trí nhân', 'Ô dược', 'Sơn dược'] }
        ],
        luuY: 'Cần loại trừ nhiễm trùng đường tiểu hoặc bệnh lý nội tiết ở trẻ.'
      }
    ]
  },
  {
    id: 'tiet-nieu',
    nhomBan: 'Theo khoa',
    ten: 'Đường Tiểu, Nam Giới',
    ngan: 'Tiết Niệu',
    moTa: 'Viêm bàng quang, sỏi thận, phì đại tiền liệt tuyến, di tinh và thận hư nam khoa.',
    muc: [
      {
        id: 'tn-1',
        nhom: 'Tiểu tiện',
        ten: 'Nhiệt Lâm (Viêm Tiểu)',
        tangPhu: ['Bàng Quang', 'Tiểu Trường'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Tiểu buốt, tiểu rắt nóng rát', 'Tiểu vàng đục', 'Đau tức vùng hạ vị', 'Có thể sốt nhẹ'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch sác'],
        phapTri: 'Thanh nhiệt lợi thấp thông lâm',
        coChe: 'Thấp nhiệt uất kết tại bàng quang làm khí hoá trở ngại.',
        baiThuoc: [
          { ten: 'Bát Chính Tán', vi: ['Cù mạch', 'Biển súc', 'Xa tiền tử', 'Hoạt thạch', 'Chi tử', 'Mộc thông', 'Đại hoàng', 'Cam thảo'] }
        ],
        luuY: 'Sốt cao rét run, đau hông lưng dữ dội cần khám ngay vì nguy cơ viêm thận – bể thận cấp.'
      },
      {
        id: 'tn-2',
        nhom: 'Sỏi tiết niệu',
        ten: 'Thạch Lâm (Sỏi Đường Tiểu)',
        tangPhu: ['Bàng Quang', 'Thận'],
        lucKinh: ['Thái Dương', 'Thiếu Âm'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Đau quặn hông lưng lan xuống bẹn', 'Tiểu ra máu hoặc cặn sỏi', 'Tiểu ngắt quãng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng'],
        mach: ['Mạch huyền sác'],
        phapTri: 'Thanh nhiệt lợi thấp, bài thạch thông lâm',
        coChe: 'Thấp nhiệt lâu ngày nung nấu thuỷ dịch kết thành cát sỏi.',
        baiThuoc: [
          { ten: 'Thạch Vi Tán (gia giảm)', vi: ['Thạch vi', 'Kim tiền thảo', 'Hải kim sa', 'Kê nội kim', 'Xa tiền tử', 'Đông quỳ tử'] }
        ],
        luuY: 'Cần siêu âm xác định kích thước sỏi; sỏi gây ứ nước thận hoặc vô niệu phải can thiệp ngoại khoa.'
      },
      {
        id: 'tn-3',
        nhom: 'Tiền liệt tuyến',
        ten: 'Tiền Liệt Tuyến Khí Trệ Huyết Ứ',
        tangPhu: ['Bàng Quang', 'Thận'],
        lucKinh: ['Thái Dương', 'Thiếu Âm'],
        tacNhan: ['Khí Trệ', 'Huyết Ứ'],
        trieuChung: ['Tiểu khó, tia tiểu yếu', 'Tiểu đêm nhiều lần', 'Cảm giác tiểu không hết', 'Đau tức hạ vị'],
        luoi: ['Lưỡi tím ám', 'Rêu mỏng'],
        mach: ['Mạch trầm sáp'],
        phapTri: 'Hoạt huyết hoá ứ, hành khí thông bế',
        coChe: 'Ứ huyết đàm trọc kết khối ở hạ tiêu chèn ép đường niệu.',
        baiThuoc: [
          { ten: 'Trầm Hương Tán (gia giảm)', vi: ['Trầm hương', 'Thạch vi', 'Hoạt thạch', 'Đương quy', 'Xích thược', 'Đào nhân', 'Vương bất lưu hành'] }
        ],
        luuY: 'Nam giới trên 50 tuổi nên siêu âm và kiểm tra PSA định kỳ.'
      },
      {
        id: 'tn-4',
        nhom: 'Nam khoa',
        ten: 'Thận Dương Hư Suy Giảm',
        tangPhu: ['Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Dương Hư'],
        trieuChung: ['Lưng gối mỏi lạnh', 'Sợ lạnh tay chân mát', 'Tiểu đêm trong dài', 'Mệt mỏi giảm sinh lực'],
        luoi: ['Lưỡi nhạt bệu'],
        mach: ['Mạch trầm trì nhược'],
        phapTri: 'Ôn bổ thận dương, cố tinh',
        coChe: 'Mệnh môn hoả suy khiến chức năng tàng tinh và khí hoá kém.',
        baiThuoc: [
          { ten: 'Bát Vị Quế Phụ', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Phục linh', 'Đơn bì', 'Trạch tả', 'Nhục quế', 'Phụ tử'] }
        ],
        luuY: 'Không tự ý lạm dụng thuốc tráng dương khi có tăng huyết áp hoặc bệnh tim mạch.'
      },
      {
        id: 'tn-5',
        nhom: 'Nam khoa',
        ten: 'Di Tinh Âm Hư Hoả Vượng',
        tangPhu: ['Thận', 'Tâm'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Nhiệt'],
        trieuChung: ['Mộng tinh, di tinh thường xuyên', 'Bứt rứt ngủ kém', 'Tai ù lưng mỏi', 'Ngũ tâm phiền nhiệt'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư âm giáng hoả, cố tinh sáp niệu',
        coChe: 'Tướng hoả vượng nhiễu động tinh thất do thận âm bất túc.',
        baiThuoc: [
          { ten: 'Đại Bổ Âm Hoàn (tham khảo)', vi: ['Hoàng bá', 'Tri mẫu', 'Thục địa', 'Quy bản', 'Mẫu lệ', 'Kim anh tử'] }
        ],
        luuY: 'Điều chỉnh lối sống, ngủ sớm và giảm căng thẳng tinh thần.'
      },
      {
        id: 'tn-6',
        nhom: 'Tiểu tiện',
        ten: 'Huyết Lâm (Tiểu Ra Máu)',
        tangPhu: ['Tâm', 'Bàng Quang'],
        lucKinh: ['Thiếu Âm', 'Thái Dương'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Tiểu buốt có lẫn máu đỏ tươi', 'Bứt rứt miệng khát', 'Đầu lưỡi đỏ'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng'],
        mach: ['Mạch sác'],
        phapTri: 'Thanh nhiệt thông lâm, lương huyết chỉ huyết',
        coChe: 'Nhiệt thịnh di xuống bàng quang làm tổn thương huyết lạc.',
        baiThuoc: [
          { ten: 'Tiểu Kế Ẩm Tử', vi: ['Tiểu kế', 'Sinh địa', 'Hoạt thạch', 'Đương quy', 'Bồ hoàng', 'Trúc diệp', 'Chi tử', 'Cam thảo'] }
        ],
        luuY: 'Tiểu ra máu đại thể luôn cần khám chuyên khoa tiết niệu để tìm nguyên nhân chính xác.'
      },
      {
        id: 'tn-7',
        nhom: 'Tiểu tiện',
        ten: 'Lao Lâm (Tiểu Đục Mạn)',
        tangPhu: ['Tỳ', 'Thận'],
        lucKinh: ['Thái Âm', 'Thiếu Âm'],
        tacNhan: ['Khí Hư'],
        trieuChung: ['Tiểu buốt âm ỉ tái phát nhiều lần', 'Mệt mỏi tăng lên khi lao lực', 'Lưng gối mỏi'],
        luoi: ['Lưỡi nhạt', 'Rêu mỏng'],
        mach: ['Mạch hư tế'],
        phapTri: 'Ích khí bổ tỳ thận, lợi thấp',
        coChe: 'Bệnh lâu ngày tổn hao tỳ thận, chính khí suy mà tà lưu luyến.',
        baiThuoc: [
          { ten: 'Vô Tỷ Sơn Dược Hoàn', vi: ['Sơn dược', 'Đỗ trọng', 'Ba kích thiên', 'Thỏ ty tử', 'Sơn thù du', 'Phục linh'] }
        ],
        luuY: 'Khám sàng lọc viêm đường tiết niệu mạn tính hoặc bất thường giải phẫu.'
      },
      {
        id: 'tn-8',
        nhom: 'Phù nề',
        ten: 'Tiểu Đục Cao Lâm',
        tangPhu: ['Tỳ', 'Thận'],
        lucKinh: ['Thái Âm', 'Thiếu Âm'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Nước tiểu đục như nước vo gạo hoặc có váng', 'Đôi khi nóng rát đường tiểu'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch nhu sác'],
        phapTri: 'Thanh nhiệt lợi thấp, phân thanh bí trọc',
        coChe: 'Thấp nhiệt hạ chú làm thanh trọc bất phân.',
        baiThuoc: [
          { ten: 'Trình Thị Tỳ Giải Phân Thanh Ẩm', vi: ['Tỳ giải', 'Hoàng bá', 'Thạch xương bồ', 'Phục linh', 'Bạch truật', 'Đan sâm'] }
        ],
        luuY: 'Nước tiểu đục nhiều bọt cần xét nghiệm nước tiểu kiểm tra protein niệu.'
      }
    ]
  },
  {
    id: 'cxk',
    nhomBan: 'Theo khoa',
    ten: 'Xương Khớp, Thần Kinh',
    ngan: 'Xương Khớp',
    moTa: 'Đau lưng, thoái hoá khớp, gout, thần kinh toạ, đau vai gáy và phục hồi sau đột quỵ.',
    muc: [
      {
        id: 'cxk-1',
        nhom: 'Khớp',
        ten: 'Đau Khớp Phong Hàn Thấp',
        tangPhu: ['Can', 'Thận'],
        lucKinh: ['Thái Dương', 'Thái Âm'],
        tacNhan: ['Phong', 'Hàn', 'Thấp'],
        trieuChung: ['Đau nhức khớp cố định hoặc nặng mỏi', 'Trời lạnh ẩm đau tăng', 'Cứng khớp buổi sáng', 'Co duỗi khó'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng trơn'],
        mach: ['Mạch trầm khẩn', 'Mạch nhu'],
        phapTri: 'Khu phong tán hàn trừ thấp, bổ can thận',
        coChe: 'Ngoại tà lưu trú kinh lạc kèm can thận suy yếu.',
        baiThuoc: [
          { ten: 'Độc Hoạt Ký Sinh Thang', vi: ['Độc hoạt', 'Tang ký sinh', 'Tần giao', 'Phòng phong', 'Đỗ trọng', 'Ngưu tất', 'Đương quy', 'Bạch thược'] }
        ],
        luuY: 'Giữ ấm khớp và duy trì vận động nhẹ nhàng phù hợp.'
      },
      {
        id: 'cxk-2',
        nhom: 'Gout',
        ten: 'Khớp Sưng Đỏ Thấp Nhiệt (Gout)',
        tangPhu: ['Tỳ', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Khớp ngón chân cái hoặc cổ chân sưng nóng đỏ đau dữ dội', 'Đau tăng về đêm', 'Tiểu vàng khát nước'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh nhiệt lợi thấp, thông lạc chỉ thống',
        coChe: 'Thấp nhiệt đàm ứ kết tụ tại khớp sinh chứng Nhiệt Tý.',
        baiThuoc: [
          { ten: 'Tứ Diệu Hoàn (gia giảm)', vi: ['Thương truật', 'Hoàng bá', 'Ngưu tất', 'Ý dĩ', 'Tỳ giải', 'Thổ phục linh'] }
        ],
        luuY: 'Cần xét nghiệm acid uric và hạn chế rượu bia, phủ tạng động vật, hải sản giàu purin.'
      },
      {
        id: 'cxk-3',
        nhom: 'Cột sống',
        ten: 'Đau Vai Gáy Phong Hàn',
        tangPhu: ['Bàng Quang', 'Đởm'],
        lucKinh: ['Thái Dương', 'Thiếu Dương'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Đau cứng cổ gáy lan vai tay', 'Quay cổ khó', 'Trời lạnh hoặc nằm điều hoà đau tăng'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Phát hãn giải cơ, thư cân thông lạc',
        coChe: 'Kinh thái dương vùng vai gáy bị phong hàn bó cơ mạch.',
        baiThuoc: [
          { ten: 'Cát Căn Thang (gia giảm)', vi: ['Cát căn', 'Ma hoàng', 'Quế chi', 'Bạch thược', 'Sinh khương', 'Đại táo', 'Cam thảo'] }
        ],
        luuY: 'Đau lan tay kèm tê yếu rõ hoặc mất vận động cần chụp phim kiểm tra thoát vị đĩa đệm cổ.'
      },
      {
        id: 'cxk-4',
        nhom: 'Cột sống',
        ten: 'Đau Lưng Thận Hư',
        tangPhu: ['Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Dương Hư', 'Khí Hư'],
        trieuChung: ['Đau mỏi âm ỉ vùng thắt lưng kéo dài', 'Đứng lâu hoặc mệt tăng', 'Nằm nghỉ hoặc xoa bóp đỡ'],
        luoi: ['Lưỡi nhạt bệu'],
        mach: ['Mạch trầm tế nhược'],
        phapTri: 'Bổ thận cường cân cốt',
        coChe: '“Yêu vi thận chi phủ”, thận tinh bất túc không nuôi dưỡng cột sống.',
        baiThuoc: [
          { ten: 'Hữu Quy Hoàn', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Đỗ trọng', 'Kỷ tử', 'Thỏ ty tử', 'Nhục quế'] }
        ],
        luuY: 'Tập cơ lưng bụng nhẹ nhàng, tránh mang vác nặng sai tư thế.'
      },
      {
        id: 'cxk-5',
        nhom: 'Thần kinh toạ',
        ten: 'Đau Thần Kinh Toạ Huyết Ứ',
        tangPhu: ['Can', 'Bàng Quang'],
        lucKinh: ['Thái Dương', 'Thiếu Dương'],
        tacNhan: ['Huyết Ứ', 'Khí Trệ'],
        trieuChung: ['Đau chói như dao đâm từ thắt lưng lan mông xuống chân', 'Đau tăng khi ho hắt hơi hoặc về đêm'],
        luoi: ['Lưỡi tím ám', 'Điểm ứ huyết'],
        mach: ['Mạch sáp'],
        phapTri: 'Hoạt huyết hoá ứ, thư cân thông lạc',
        coChe: 'Khí huyết ứ tắc lạc mạch kinh Bàng Quang và Đởm.',
        baiThuoc: [
          { ten: 'Thân Thống Trục Ứ Thang', vi: ['Đào nhân', 'Hồng hoa', 'Đương quy', 'Xuyên khung', 'Tần giao', 'Khương hoạt', 'Ngưu tất', 'Địa long'] }
        ],
        luuY: 'Tê vùng yên ngựa hoặc rối loạn tiểu tiện là dấu hiệu chèn ép tuỷ cấp cứu.'
      },
      {
        id: 'cxk-6',
        nhom: 'Đột quỵ',
        ten: 'Di Chứng Đột Quỵ Khí Hư Huyết Ứ',
        tangPhu: ['Tâm', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Khí Hư', 'Huyết Ứ'],
        trieuChung: ['Yếu liệt nửa người sau đột quỵ', 'Méo miệng, nói khó', 'Mệt mỏi, tê bì tay chân'],
        luoi: ['Lưỡi nhạt tím'],
        mach: ['Mạch tế sáp'],
        phapTri: 'Ích khí hoạt huyết, thông lạc',
        coChe: 'Khí hư không đẩy được huyết hành khiến mạch lạc tắc trở.',
        baiThuoc: [
          { ten: 'Bổ Dương Hoàn Ngũ Thang', vi: ['Hoàng kỳ', 'Đương quy vĩ', 'Xích thược', 'Địa long', 'Xuyên khung', 'Đào nhân', 'Hồng hoa'] }
        ],
        luuY: 'Đột quỵ cấp (méo miệng, yếu tay chân đột ngột, nói ngọng) phải gọi cấp cứu 115 ngay; bài thuốc chỉ dùng giai đoạn hồi phục theo chỉ định bác sĩ.'
      },
      {
        id: 'cxk-7',
        nhom: 'Thần kinh',
        ten: 'Liệt Mặt Phong Hàn (Dây VII)',
        tangPhu: ['Vị', 'Đởm'],
        lucKinh: ['Dương Minh', 'Thiếu Dương'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Mắt nhắm không kín', 'Méo miệng sang bên lành', 'Rãnh mũi má mờ', 'Thường sau khi trúng gió lạnh'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Khu phong tán hàn, thông lạc',
        coChe: 'Phong hàn thừa hư xâm nhập kinh lạc dương minh vùng mặt.',
        baiThuoc: [
          { ten: 'Khiên Chính Tán (gia giảm)', vi: ['Bạch phụ tử', 'Bạch cương tàm', 'Toàn yết', 'Phòng phong', 'Khương hoạt'] }
        ],
        luuY: 'Cần khám phân biệt liệt mặt ngoại biên (Bell) với đột quỵ trung ương ngay lập tức.'
      },
      {
        id: 'cxk-8',
        nhom: 'Khớp',
        ten: 'Loãng Xương Can Thận Âm Hư',
        tangPhu: ['Thận', 'Can'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Âm Hư'],
        trieuChung: ['Đau nhức trong ống xương', 'Mỏi lưng gối chuột rút', 'Giảm chiều cao dần', 'Người gầy nóng nhẹ'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư bổ can thận, tráng cốt',
        coChe: 'Thận chủ cốt sinh tuỷ; thận tinh suy giảm làm xương giòn xốp.',
        baiThuoc: [
          { ten: 'Tả Quy Hoàn', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Kỷ tử', 'Ngưu tất', 'Thỏ ty tử'] }
        ],
        luuY: 'Đo mật độ xương DEXA và phòng ngừa té ngã ở người lớn tuổi.'
      }
    ]
  }
];
