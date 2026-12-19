// Dữ liệu mẫu Đông y kinh điển (tự biên soạn cho mục đích học tập & minh hoạ UI).
// KHÔNG chứa liều lượng thuốc. Để thêm bàn mới, chỉ cần thêm 1 object vào BAN_XOAY.
import { CHUYEN_KHOA } from './chuyen-khoa.js';
import { CHUYEN_SAU } from './chuyen-sau.js';
import { VAN_KHI_TAY_Y } from './van-khi-tay-y.js';

const BAN_COT_LOI = [
  {
    id: 'co-so',
    nhomBan: 'Nền tảng',
    ten: 'Cơ Sở Đông Y',
    ngan: 'Cơ Sở',
    moTa: 'Khí, huyết, âm, dương, đàm, thấp, thực tích — khung nền tảng khi biện chứng.',
    muc: [
      {
        id: 'cs-1',
        nhom: 'Hư chứng',
        ten: 'Khí Hư',
        tangPhu: ['Tỳ', 'Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Khí Hư'],
        trieuChung: ['Mệt mỏi thiếu sức', 'Hụt hơi ngại nói', 'Tự ra mồ hôi', 'Ăn kém'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng mỏng'],
        mach: ['Mạch hư', 'Mạch nhược'],
        phapTri: 'Bổ khí kiện tỳ',
        coChe: 'Chính khí suy giảm làm công năng vận hoá và hô hấp yếu, hay gặp ở tỳ và phế.',
        baiThuoc: [
          { ten: 'Tứ Quân Tử Thang', vi: ['Nhân sâm', 'Bạch truật', 'Phục linh', 'Chích cam thảo'] },
          { ten: 'Bảo Nguyên Thang', vi: ['Hoàng kỳ', 'Nhân sâm', 'Cam thảo', 'Nhục quế'] }
        ],
        luuY: 'Phân biệt với dương hư: khí hư chưa có biểu hiện sợ lạnh, tay chân lạnh rõ.'
      },
      {
        id: 'cs-2',
        nhom: 'Hư chứng',
        ten: 'Huyết Hư',
        tangPhu: ['Tâm', 'Can'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Huyết Hư'],
        trieuChung: ['Sắc mặt nhợt hoặc vàng úa', 'Hoa mắt chóng mặt', 'Hồi hộp mất ngủ', 'Tê bì chân tay'],
        luoi: ['Lưỡi nhạt', 'Lưỡi gầy'],
        mach: ['Mạch tế', 'Mạch nhược'],
        phapTri: 'Dưỡng huyết bổ tâm can',
        coChe: 'Huyết dịch không đủ nuôi dưỡng tạng phủ, não tuỷ và cân mạch.',
        baiThuoc: [
          { ten: 'Tứ Vật Thang', vi: ['Thục địa', 'Đương quy', 'Bạch thược', 'Xuyên khung'] },
          { ten: 'Quy Tỳ Thang', vi: ['Đảng sâm', 'Hoàng kỳ', 'Bạch truật', 'Đương quy', 'Long nhãn', 'Toan táo nhân'] }
        ],
        luuY: 'Tránh dùng vị quá cay nóng làm hao tổn thêm âm huyết.'
      },
      {
        id: 'cs-3',
        nhom: 'Hư chứng',
        ten: 'Âm Hư',
        tangPhu: ['Thận', 'Phế'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Âm Hư'],
        trieuChung: ['Nóng trong về chiều', 'Ngũ tâm phiền nhiệt', 'Mồ hôi trộm', 'Họng khô khát'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư âm thanh hư nhiệt',
        coChe: 'Phần âm tân dịch suy hao không chế ước được dương, sinh nội nhiệt.',
        baiThuoc: [
          { ten: 'Lục Vị Địa Hoàng Hoàn', vi: ['Thục địa', 'Sơn thù du', 'Sơn dược', 'Trạch tả', 'Đơn bì', 'Phục linh'] }
        ],
        luuY: 'Kiêng thức ăn cay nóng, thức khuya kéo dài.'
      },
      {
        id: 'cs-4',
        nhom: 'Hư chứng',
        ten: 'Dương Hư',
        tangPhu: ['Thận', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Dương Hư', 'Hàn'],
        trieuChung: ['Sợ lạnh', 'Tay chân lạnh', 'Sắc mặt trắng bệch', 'Tiêu chảy sáng sớm', 'Tiểu trong dài'],
        luoi: ['Lưỡi nhạt bệu', 'Rêu trắng trơn'],
        mach: ['Mạch trầm trì'],
        phapTri: 'Ôn dương bổ thận tỳ',
        coChe: 'Dương khí suy yếu làm giảm khả năng sưởi ấm và khí hoá thuỷ dịch.',
        baiThuoc: [
          { ten: 'Bát Vị Quế Phụ', vi: ['Thục địa', 'Sơn thù du', 'Sơn dược', 'Trạch tả', 'Đơn bì', 'Phục linh', 'Nhục quế', 'Phụ tử'] },
          { ten: 'Lý Trung Hoàn', vi: ['Nhân sâm', 'Can khương', 'Bạch truật', 'Chích cam thảo'] }
        ],
        luuY: 'Dương hư lâu ngày thường kéo theo thuỷ thấp đình trệ.'
      },
      {
        id: 'cs-5',
        nhom: 'Thực chứng',
        ten: 'Khí Trệ',
        tangPhu: ['Can', 'Vị'],
        lucKinh: ['Quyết Âm', 'Dương Minh'],
        tacNhan: ['Khí Trệ'],
        trieuChung: ['Đau tức di chuyển', 'Ngực sườn đầy chướng', 'Hay thở dài', 'Ợ hơi nhiều'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch huyền'],
        phapTri: 'Sơ can lý khí',
        coChe: 'Tình chí uất ức hoặc ngoại tà làm khí cơ lưu thông không thông suốt.',
        baiThuoc: [
          { ten: 'Sài Hồ Sơ Can Tán', vi: ['Sài hồ', 'Bạch thược', 'Xuyên khung', 'Chỉ xác', 'Hương phụ', 'Trần bì', 'Cam thảo'] }
        ],
        luuY: 'Đau kiểu khí trệ thường tăng khi căng thẳng và giảm sau khi ợ hơi hoặc trung tiện.'
      },
      {
        id: 'cs-6',
        nhom: 'Thực chứng',
        ten: 'Huyết Ứ',
        tangPhu: ['Can', 'Tâm'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Huyết Ứ'],
        trieuChung: ['Đau cố định như kim châm', 'Đau tăng về đêm', 'Sắc mặt sạm', 'Môi tím'],
        luoi: ['Lưỡi tím ám', 'Điểm ứ huyết'],
        mach: ['Mạch sáp'],
        phapTri: 'Hoạt huyết hoá ứ',
        coChe: 'Huyết hành không thông gây tắc trở lạc mạch và sinh khối hoặc điểm đau cố định.',
        baiThuoc: [
          { ten: 'Huyết Phủ Trục Ứ Thang', vi: ['Đào nhân', 'Hồng hoa', 'Đương quy', 'Sinh địa', 'Xuyên khung', 'Xích thược', 'Sài hồ', 'Ngưu tất'] }
        ],
        luuY: 'Phụ nữ có thai tuyệt đối tránh các vị phá huyết, hoạt huyết mạnh.'
      },
      {
        id: 'cs-7',
        nhom: 'Thực chứng',
        ten: 'Đàm Thấp',
        tangPhu: ['Tỳ', 'Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Đàm', 'Thấp'],
        trieuChung: ['Đầu nặng thân mỏi', 'Ngực bụng đầy tức', 'Ho nhiều đờm trắng', 'Buồn nôn'],
        luoi: ['Rêu trắng dày nhớt'],
        mach: ['Mạch hoạt', 'Mạch nhu'],
        phapTri: 'Táo thấp hoá đàm',
        coChe: 'Tỳ mất kiện vận làm thuỷ thấp ứ đọng hoá thành đàm, cản trở thanh dương.',
        baiThuoc: [
          { ten: 'Nhị Trần Thang', vi: ['Bán hạ', 'Trần bì', 'Phục linh', 'Cam thảo'] }
        ],
        luuY: 'Hạn chế đồ ngọt, béo, lạnh vì dễ trợ thấp sinh đàm.'
      },
      {
        id: 'cs-8',
        nhom: 'Thực chứng',
        ten: 'Thực Tích',
        tangPhu: ['Vị', 'Đại Trường'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Thực Tích'],
        trieuChung: ['Bụng đầy chướng đau', 'Ợ chua mùi thức ăn', 'Chán ăn', 'Đại tiện phân hôi khẳm'],
        luoi: ['Rêu dày nhớt'],
        mach: ['Mạch hoạt'],
        phapTri: 'Tiêu thực đạo trệ',
        coChe: 'Ăn uống quá độ hoặc khó tiêu tích trệ tại trung tiêu.',
        baiThuoc: [
          { ten: 'Bảo Hoà Hoàn', vi: ['Sơn tra', 'Thần khúc', 'Lai phục tử', 'Bán hạ', 'Trần bì', 'Phục linh', 'Liên kiều'] }
        ],
        luuY: 'Sau khi tiêu tích nên điều dưỡng tỳ vị ăn uống thanh đạm.'
      },
      {
        id: 'cs-9',
        nhom: 'Bát cương',
        ten: 'Thực Nhiệt',
        tangPhu: ['Vị', 'Đại Trường'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Phát sốt mặt đỏ', 'Khát nước thích uống lạnh', 'Táo bón', 'Tiểu vàng sẻn'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch hồng sác'],
        phapTri: 'Thanh nhiệt tả hoả',
        coChe: 'Dương thịnh sinh nhiệt tà ứ ở khí phận hoặc phủ dương minh.',
        baiThuoc: [
          { ten: 'Bạch Hổ Thang', vi: ['Thạch cao', 'Tri mẫu', 'Cam thảo', 'Ngạnh mễ'] }
        ],
        luuY: 'Chỉ thanh tả khi chính khí còn mạnh; gặp âm hư nội nhiệt phải dùng phép tư âm.'
      },
      {
        id: 'cs-10',
        nhom: 'Bát cương',
        ten: 'Thực Hàn',
        tangPhu: ['Vị', 'Tỳ'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Hàn'],
        trieuChung: ['Đau bụng dữ dội gặp lạnh tăng', 'Chườm ấm dễ chịu', 'Không khát', 'Tay chân mát'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng'],
        mach: ['Mạch trầm khẩn'],
        phapTri: 'Ôn trung tán hàn',
        coChe: 'Hàn tà xâm nhập trực tiếp trung tiêu làm khí huyết ngưng trệ.',
        baiThuoc: [
          { ten: 'Đại Kiến Trung Thang', vi: ['Thục tiêu', 'Can khương', 'Nhân sâm', 'Di đường'] }
        ],
        luuY: 'Cần loại trừ các nguyên nhân đau bụng ngoại khoa cấp cứu.'
      }
    ]
  },
  {
    id: 'luc-ta',
    nhomBan: 'Nền tảng',
    ten: 'Lục Tà (Sáu Khí)',
    ngan: 'Lục Tà',
    moTa: 'Phong, Hàn, Thử, Thấp, Táo, Hoả — sáu ngoại tà gây bệnh thường gặp.',
    muc: [
      {
        id: 'lt-1',
        nhom: 'Biểu chứng',
        ten: 'Ngoại Cảm Phong Hàn',
        tangPhu: ['Phế', 'Bàng Quang'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Sợ lạnh nhiều, sốt nhẹ', 'Không ra mồ hôi', 'Đau đầu cứng gáy', 'Chảy nước mũi trong'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Tân ôn giải biểu',
        coChe: 'Phong hàn bó chặt vệ biểu khiến tấu lý đóng kín, phế khí mất tuyên giáng.',
        baiThuoc: [
          { ten: 'Ma Hoàng Thang', vi: ['Ma hoàng', 'Quế chi', 'Hạnh nhân', 'Chích cam thảo'] },
          { ten: 'Kinh Phòng Bại Độc Tán', vi: ['Kinh giới', 'Phòng phong', 'Khương hoạt', 'Độc hoạt', 'Sài hồ', 'Tiền hồ'] }
        ],
        luuY: 'Nếu có mồ hôi tự ra, mạch phù hoãn thì tham khảo Quế Chi Thang (vệ bất hoà).'
      },
      {
        id: 'lt-2',
        nhom: 'Biểu chứng',
        ten: 'Ngoại Cảm Phong Nhiệt',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Phong', 'Nhiệt'],
        trieuChung: ['Sốt cao, sợ gió nhẹ', 'Đau rát họng', 'Khát nước', 'Ho đờm vàng dính'],
        luoi: ['Đầu lưỡi đỏ', 'Rêu vàng mỏng'],
        mach: ['Mạch phù sác'],
        phapTri: 'Tân lương giải biểu',
        coChe: 'Phong nhiệt phạm vào phần vệ và phế lạc gây sưng đau hầu họng.',
        baiThuoc: [
          { ten: 'Ngân Kiều Tán', vi: ['Kim ngân hoa', 'Liên kiều', 'Cát cánh', 'Bạc hà', 'Ngưu bàng tử', 'Trúc diệp'] },
          { ten: 'Tang Cúc Ẩm', vi: ['Tang diệp', 'Cúc hoa', 'Hạnh nhân', 'Liên kiều', 'Bạc hà', 'Cát cánh'] }
        ],
        luuY: 'Không lạm dụng thuốc phát hãn vị cay nóng khi đã có đau họng, sốt cao.'
      },
      {
        id: 'lt-3',
        nhom: 'Hàn thấp',
        ten: 'Phong Hàn Thấp Tý',
        tangPhu: ['Tỳ', 'Thận'],
        lucKinh: ['Thái Dương', 'Thái Âm'],
        tacNhan: ['Phong', 'Hàn', 'Thấp'],
        trieuChung: ['Đau nhức khớp', 'Tê mỏi nặng chân tay', 'Trời ẩm lạnh đau tăng', 'Co duỗi khó'],
        luoi: ['Rêu trắng trơn'],
        mach: ['Mạch phù khẩn', 'Mạch nhu hoãn'],
        phapTri: 'Khu phong tán hàn trừ thấp',
        coChe: 'Tam khí phong hàn thấp hợp lại bế tắc kinh lạc, gây chứng Tý.',
        baiThuoc: [
          { ten: 'Độc Hoạt Ký Sinh Thang', vi: ['Độc hoạt', 'Tang ký sinh', 'Tần giao', 'Phòng phong', 'Tế tân', 'Đỗ trọng', 'Ngưu tất'] }
        ],
        luuY: 'Giữ ấm khớp, tránh ngâm nước lạnh hoặc nằm gió lùa.'
      },
      {
        id: 'lt-4',
        nhom: 'Thấp nhiệt',
        ten: 'Thấp Nhiệt Trung Tiêu',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Sốt âm ỉ', 'Đầu nặng người mỏi', 'Đắng miệng buồn nôn', 'Tiểu vàng đục'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch nhu sác'],
        phapTri: 'Thanh nhiệt hoá thấp',
        coChe: 'Thấp và nhiệt câu kết tại tỳ vị làm khí cơ khó thông.',
        baiThuoc: [
          { ten: 'Cam Lộ Tiêu Độc Đan', vi: ['Hoạt thạch', 'Nhân trần', 'Hoàng cầm', 'Thạch xương bồ', 'Hoắc hương', 'Liên kiều'] }
        ],
        luuY: 'Thấp nhiệt dễ dây dưa kéo dài nếu ăn nhiều đồ cay béo, uống rượu bia.'
      },
      {
        id: 'lt-5',
        nhom: 'Thử tà',
        ten: 'Thử Nhiệt Thương Khí',
        tangPhu: ['Tâm', 'Phế'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Thử', 'Nhiệt'],
        trieuChung: ['Sốt cao mùa hè', 'Ra mồ hôi nhiều', 'Khát nước phiền táo', 'Hụt hơi mệt lả'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch hồng đại mà hư'],
        phapTri: 'Thanh thử ích khí sinh tân',
        coChe: 'Thử tà tính thăng tán, dễ làm hao tổn cả tân dịch lẫn nguyên khí.',
        baiThuoc: [
          { ten: 'Thanh Thử Ích Khí Thang', vi: ['Tây dương sâm', 'Thạch hộc', 'Mạch môn', 'Hoàng liên', 'Trúc diệp', 'Hà diệp'] },
          { ten: 'Sinh Mạch Tán', vi: ['Nhân sâm', 'Mạch môn', 'Ngũ vị tử'] }
        ],
        luuY: 'Say nắng nặng kèm lơ mơ là tình trạng cấp cứu cần đưa đến cơ sở y tế ngay.'
      },
      {
        id: 'lt-6',
        nhom: 'Táo tà',
        ten: 'Ôn Táo Thương Phế',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Táo', 'Nhiệt'],
        trieuChung: ['Ho khan ít đờm', 'Mũi họng khô rát', 'Khát nước', 'Sốt nhẹ mùa thu'],
        luoi: ['Lưỡi đỏ', 'Ít rêu', 'Rêu khô'],
        mach: ['Mạch phù sác'],
        phapTri: 'Thanh tuyên nhuận táo',
        coChe: 'Khí hanh khô kèm nhiệt làm hao tân dịch phế.',
        baiThuoc: [
          { ten: 'Tang Hạnh Thang', vi: ['Tang diệp', 'Hạnh nhân', 'Sa sâm', 'Bối mẫu', 'Đậu xị', 'Chi tử', 'Lê bì'] }
        ],
        luuY: 'Khác với lương táo (thường kèm sợ lạnh, không khát nhiều).'
      },
      {
        id: 'lt-7',
        nhom: 'Táo tà',
        ten: 'Lương Táo Phạm Phế',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Táo', 'Hàn'],
        trieuChung: ['Đau đầu sợ lạnh', 'Không mồ hôi', 'Nghẹt mũi', 'Ho khan họng khô'],
        luoi: ['Rêu trắng khô'],
        mach: ['Mạch phù'],
        phapTri: 'Khinh tuyên lương táo',
        coChe: 'Khí khô lạnh cuối thu phạm biểu và làm phế tân kém nhuận.',
        baiThuoc: [
          { ten: 'Hạnh Tô Tán', vi: ['Tô diệp', 'Hạnh nhân', 'Bán hạ', 'Phục linh', 'Tiền hồ', 'Cát cánh', 'Trần bì'] }
        ],
        luuY: 'Không dùng thuốc quá đắng lạnh hoặc quá cay ráo.'
      },
      {
        id: 'lt-8',
        nhom: 'Hoả độc',
        ten: 'Nhiệt Độc Thịnh',
        tangPhu: ['Tâm', 'Tâm Bào'],
        lucKinh: ['Thiếu Âm', 'Quyết Âm'],
        tacNhan: ['Hoả Độc', 'Nhiệt'],
        trieuChung: ['Sốt cao bứt rứt', 'Mụn nhọt sưng nóng đỏ đau', 'Miệng khô khát', 'Táo bón'],
        luoi: ['Lưỡi đỏ sẫm', 'Rêu vàng khô'],
        mach: ['Mạch sác hữu lực'],
        phapTri: 'Thanh nhiệt giải độc tả hoả',
        coChe: 'Nhiệt độc tích tụ mạnh ở tam tiêu hoặc huyết lạc.',
        baiThuoc: [
          { ten: 'Hoàng Liên Giải Độc Thang', vi: ['Hoàng liên', 'Hoàng cầm', 'Hoàng bá', 'Chi tử'] }
        ],
        luuY: 'Sốt cao li bì, ban xuất huyết, co giật cần đi cấp cứu ngay.'
      }
    ]
  },
  {
    id: 'tang-phu',
    nhomBan: 'Nền tảng',
    ten: 'Tạng Phủ Thường Gặp',
    ngan: 'Tạng Phủ',
    moTa: 'Biện chứng năm tạng chính: Tâm, Can, Tỳ, Phế, Thận và phủ liên quan.',
    muc: [
      {
        id: 'tp-1',
        nhom: 'Tâm',
        ten: 'Tâm Hoả Vượng',
        tangPhu: ['Tâm', 'Tiểu Trường'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Bứt rứt mất ngủ', 'Loét miệng lưỡi đau rát', 'Mặt đỏ', 'Tiểu vàng nóng rát'],
        luoi: ['Đầu lưỡi đỏ sẫm'],
        mach: ['Mạch sác'],
        phapTri: 'Thanh tâm tả hoả',
        coChe: 'Tâm hoả bốc lên miệng lưỡi và truyền xuống tiểu trường.',
        baiThuoc: [
          { ten: 'Đạo Xích Tán', vi: ['Sinh địa', 'Mộc thông', 'Cam thảo sao', 'Trúc diệp'] }
        ],
        luuY: 'Hạn chế chất kích thích, cà phê đậm, thức khuya.'
      },
      {
        id: 'tp-2',
        nhom: 'Tâm',
        ten: 'Tâm Thận Bất Giao',
        tangPhu: ['Tâm', 'Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Nhiệt'],
        trieuChung: ['Mất ngủ hay mơ', 'Hồi hộp hay quên', 'Đau mỏi lưng gối', 'Ù tai'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư âm giáng hoả, giao thông tâm thận',
        coChe: 'Thận thuỷ hư không chế được tâm hoả, trên nhiệt dưới hư.',
        baiThuoc: [
          { ten: 'Thiên Vương Bổ Tâm Đan', vi: ['Sinh địa', 'Nhân sâm', 'Huyền sâm', 'Đan sâm', 'Phục linh', 'Toan táo nhân', 'Bá tử nhân'] }
        ],
        luuY: 'Kết hợp điều chỉnh nhịp ngủ, thư giãn trước khi ngủ.'
      },
      {
        id: 'tp-3',
        nhom: 'Can',
        ten: 'Can Khí Uất Kết',
        tangPhu: ['Can', 'Đởm'],
        lucKinh: ['Quyết Âm', 'Thiếu Dương'],
        tacNhan: ['Khí Trệ'],
        trieuChung: ['Dễ cáu gắt hoặc buồn bã', 'Đau tức mạng sườn', 'Hay thở dài', 'Kinh nguyệt không đều'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch huyền'],
        phapTri: 'Sơ can giải uất',
        coChe: 'Can mất chức năng sơ tiết làm khí cơ uất kết.',
        baiThuoc: [
          { ten: 'Tiêu Dao Tán', vi: ['Sài hồ', 'Đương quy', 'Bạch thược', 'Bạch truật', 'Phục linh', 'Cam thảo', 'Bạc hà'] }
        ],
        luuY: 'Vận động nhẹ và điều hoà tinh thần giúp thông khí cơ hiệu quả.'
      },
      {
        id: 'tp-4',
        nhom: 'Can',
        ten: 'Can Dương Thượng Kháng',
        tangPhu: ['Can', 'Thận'],
        lucKinh: ['Quyết Âm', 'Thiếu Âm'],
        tacNhan: ['Âm Hư', 'Phong'],
        trieuChung: ['Đau đầu căng tức', 'Chóng mặt ù tai', 'Mặt đỏ dễ nóng giận', 'Miệng đắng'],
        luoi: ['Lưỡi đỏ'],
        mach: ['Mạch huyền tế sác'],
        phapTri: 'Bình can tiềm dương',
        coChe: 'Can thận âm hư không kiềm giữ được can dương, dương kháng lên đầu mặt.',
        baiThuoc: [
          { ten: 'Thiên Ma Câu Đằng Ẩm', vi: ['Thiên ma', 'Câu đằng', 'Thạch quyết minh', 'Chi tử', 'Hoàng cầm', 'Ngưu tất', 'Đỗ trọng'] }
        ],
        luuY: 'Người có đau đầu đột ngột, tê yếu tay chân cần khám cấp cứu để loại trừ tai biến.'
      },
      {
        id: 'tp-5',
        nhom: 'Tỳ',
        ten: 'Tỳ Khí Hư Nhược',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Khí Hư', 'Thấp'],
        trieuChung: ['Ăn kém đầy bụng sau ăn', 'Đi ngoài phân lỏng nát', 'Sắc mặt vàng nhạt', 'Người mệt'],
        luoi: ['Lưỡi nhạt có dấu răng', 'Rêu trắng'],
        mach: ['Mạch hoãn nhược'],
        phapTri: 'Kiện tỳ ích khí',
        coChe: 'Tỳ mất kiện vận làm thuỷ cốc không hoá thành tinh vi khí huyết.',
        baiThuoc: [
          { ten: 'Sâm Linh Bạch Truật Tán', vi: ['Nhân sâm', 'Bạch truật', 'Phục linh', 'Sơn dược', 'Liên nhục', 'Ý dĩ', 'Sa nhân'] }
        ],
        luuY: 'Nên ăn chín uống ấm, chia bữa vừa phải.'
      },
      {
        id: 'tp-6',
        nhom: 'Vị',
        ten: 'Vị Hoả Thượng Viêm',
        tangPhu: ['Vị'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Nhiệt'],
        trieuChung: ['Đau nóng rát thượng vị', 'Hôi miệng', 'Sưng đau lợi', 'Mau đói khát lạnh'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng dày'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh vị tả hoả',
        coChe: 'Hoả nhiệt uất tích ở vị kinh bốc lên theo đường kinh.',
        baiThuoc: [
          { ten: 'Thanh Vị Tán', vi: ['Hoàng liên', 'Đơn bì', 'Sinh địa', 'Đương quy', 'Thăng ma'] }
        ],
        luuY: 'Tránh đồ nướng, ớt, rượu bia làm vị hoả thêm thịnh.'
      },
      {
        id: 'tp-7',
        nhom: 'Phế',
        ten: 'Phế Âm Hư',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Âm Hư', 'Táo'],
        trieuChung: ['Ho khan kéo dài', 'Đờm ít dính', 'Khàn tiếng họng khô', 'Sốt nhẹ về chiều'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Dưỡng âm nhuận phế',
        coChe: 'Tân dịch phế hao tổn khiến phế kim khô ráo, mất thanh túc.',
        baiThuoc: [
          { ten: 'Sa Sâm Mạch Đông Thang', vi: ['Sa sâm', 'Mạch môn', 'Ngọc trúc', 'Thiên hoa phấn', 'Tang diệp', 'Cam thảo'] }
        ],
        luuY: 'Ho kéo dài trên 2 tuần hoặc ho ra máu cần đi khám chuyên khoa hô hấp.'
      },
      {
        id: 'tp-8',
        nhom: 'Phế',
        ten: 'Phế Khí Hư',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Khí Hư'],
        trieuChung: ['Ho yếu ngắn hơi', 'Vận động dễ hụt hơi', 'Dễ cảm lạnh', 'Tự ra mồ hôi'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng mỏng'],
        mach: ['Mạch hư'],
        phapTri: 'Bổ phế cố biểu',
        coChe: 'Phế khí suy khiến vệ khí bên ngoài kém vững chắc.',
        baiThuoc: [
          { ten: 'Ngọc Bình Phong Tán', vi: ['Hoàng kỳ', 'Bạch truật', 'Phòng phong'] }
        ],
        luuY: 'Tập thở sâu nhẹ nhàng và giữ ấm vùng cổ ngực.'
      },
      {
        id: 'tp-9',
        nhom: 'Thận',
        ten: 'Thận Dương Hư',
        tangPhu: ['Thận', 'Bàng Quang'],
        lucKinh: ['Thiếu Âm', 'Thái Dương'],
        tacNhan: ['Dương Hư'],
        trieuChung: ['Đau mỏi lạnh vùng lưng gối', 'Sợ lạnh', 'Tiểu đêm nhiều lần', 'Phù nhẹ chi dưới'],
        luoi: ['Lưỡi nhạt bệu'],
        mach: ['Mạch trầm trì nhược'],
        phapTri: 'Ôn bổ thận dương',
        coChe: 'Mệnh môn hoả suy khiến thuỷ dịch không được khí hoá đầy đủ.',
        baiThuoc: [
          { ten: 'Hữu Quy Hoàn', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Kỷ tử', 'Đỗ trọng', 'Thỏ ty tử', 'Nhục quế'] }
        ],
        luuY: 'Phân biệt với phù thận cấp cần thăm khám tây y kiểm tra chức năng thận.'
      },
      {
        id: 'tp-10',
        nhom: 'Thận',
        ten: 'Thận Âm Hư',
        tangPhu: ['Thận'],
        lucKinh: ['Thiếu Âm'],
        tacNhan: ['Âm Hư'],
        trieuChung: ['Đau mỏi lưng gối', 'Hoa mắt ù tai', 'Lòng bàn tay chân nóng', 'Mồ hôi trộm'],
        luoi: ['Lưỡi đỏ', 'Ít rêu'],
        mach: ['Mạch tế sác'],
        phapTri: 'Tư bổ thận âm',
        coChe: 'Thận tinh thận âm bất túc không nuôi dưỡng được cốt tuỷ và sinh hư nhiệt.',
        baiThuoc: [
          { ten: 'Tả Quy Hoàn', vi: ['Thục địa', 'Sơn dược', 'Sơn thù du', 'Kỷ tử', 'Ngưu tất', 'Thỏ ty tử'] }
        ],
        luuY: 'Hạn chế lao lực quá sức và dùng kéo dài các vị quá táo nhiệt.'
      }
    ]
  },
  {
    id: 'noi-khoa',
    nhomBan: 'Theo khoa',
    ten: 'Bệnh Nội Khoa',
    ngan: 'Nội Khoa',
    moTa: 'Các chứng bệnh nội khoa thường gặp: đau đầu, mất ngủ, ho, đau dạ dày, huyễn vựng, tiêu khát, phù thũng, tiêu chảy, táo bón.',
    muc: [
      {
        id: 'nk-1',
        nhom: 'Đau đầu',
        ten: 'Đau Đầu Phong Hàn',
        tangPhu: ['Bàng Quang', 'Phế'],
        lucKinh: ['Thái Dương'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Đau đầu lan cổ gáy', 'Gặp gió lạnh đau tăng', 'Sợ lạnh', 'Không khát'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Sơ phong tán hàn chỉ thống',
        coChe: 'Phong hàn phạm kinh thái dương làm khí huyết vùng đầu gáy ngưng trệ.',
        baiThuoc: [
          { ten: 'Xuyên Khung Trà Điều Tán', vi: ['Xuyên khung', 'Kinh giới', 'Bạc hà', 'Khương hoạt', 'Bạch chỉ', 'Phòng phong', 'Cam thảo'] }
        ],
        luuY: 'Đau đầu đột ngột dữ dội kèm sốt cao cứng gáy hoặc yếu liệt phải đi cấp cứu ngay.'
      },
      {
        id: 'nk-2',
        nhom: 'Đau đầu',
        ten: 'Đau Đầu Can Hoả',
        tangPhu: ['Can', 'Đởm'],
        lucKinh: ['Quyết Âm', 'Thiếu Dương'],
        tacNhan: ['Nhiệt', 'Phong'],
        trieuChung: ['Đau căng hai bên thái dương hoặc đỉnh đầu', 'Dễ cáu giận', 'Mặt đỏ mắt đỏ', 'Miệng đắng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng'],
        mach: ['Mạch huyền sác'],
        phapTri: 'Bình can thanh hoả',
        coChe: 'Can khí uất hoá hoả bốc lên thanh khiếu gây căng nhức.',
        baiThuoc: [
          { ten: 'Long Đởm Tả Can Thang', vi: ['Long đởm thảo', 'Hoàng cầm', 'Chi tử', 'Sài hồ', 'Đương quy', 'Sinh địa', 'Trạch tả'] }
        ],
        luuY: 'Nên theo dõi huyết áp định kỳ khi hay đau đầu kèm mặt đỏ, ù tai.'
      },
      {
        id: 'nk-3',
        nhom: 'Mất ngủ',
        ten: 'Mất Ngủ Tâm Tỳ Hư',
        tangPhu: ['Tâm', 'Tỳ'],
        lucKinh: ['Thiếu Âm', 'Thái Âm'],
        tacNhan: ['Huyết Hư', 'Khí Hư'],
        trieuChung: ['Khó vào giấc, hay tỉnh giấc mơ nhiều', 'Hồi hộp hay quên', 'Mệt mỏi ăn kém', 'Sắc mặt kém tươi'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng mỏng'],
        mach: ['Mạch tế nhược'],
        phapTri: 'Bổ ích tâm tỳ, dưỡng huyết an thần',
        coChe: 'Tỳ hư sinh hoá huyết kém khiến tâm huyết bất túc, thần không có chỗ nương.',
        baiThuoc: [
          { ten: 'Quy Tỳ Thang', vi: ['Đảng sâm', 'Hoàng kỳ', 'Bạch truật', 'Phục thần', 'Đương quy', 'Long nhãn', 'Toan táo nhân', 'Viễn chí'] }
        ],
        luuY: 'Giữ giờ ngủ cố định, hạn chế thiết bị phát sáng xanh trước giờ ngủ.'
      },
      {
        id: 'nk-4',
        nhom: 'Ho',
        ten: 'Ho Phong Hàn',
        tangPhu: ['Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Phong', 'Hàn'],
        trieuChung: ['Ho tiếng nặng', 'Ngứa họng', 'Đờm trắng loãng', 'Nghẹt mũi chảy nước mũi trong'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch phù khẩn'],
        phapTri: 'Sơ phong tán hàn, tuyên phế chỉ khái',
        coChe: 'Ngoại tà phong hàn làm phế khí mất tuyên thông.',
        baiThuoc: [
          { ten: 'Chỉ Thấu Tán', vi: ['Tử uyển', 'Bách bộ', 'Bạch tiền', 'Cát cánh', 'Kinh giới', 'Trần bì', 'Cam thảo'] }
        ],
        luuY: 'Khó thở, sốt cao kéo dài hoặc ho ra máu cần đi khám ngay.'
      },
      {
        id: 'nk-5',
        nhom: 'Ho',
        ten: 'Ho Đàm Thấp',
        tangPhu: ['Tỳ', 'Phế'],
        lucKinh: ['Thái Âm'],
        tacNhan: ['Đàm', 'Thấp'],
        trieuChung: ['Ho nhiều đờm trắng dính dễ khạc', 'Đờm tăng buổi sáng hoặc sau ăn', 'Ngực tức', 'Nặng mỏi người'],
        luoi: ['Lưỡi nhạt', 'Rêu trắng dày nhớt'],
        mach: ['Mạch nhu hoạt'],
        phapTri: 'Kiện tỳ táo thấp, hoá đàm chỉ khái',
        coChe: 'Tỳ hư sinh thấp tụ đàm, đàm trọc đưa lên phế (“Tỳ vi sinh đàm chi nguyên”).',
        baiThuoc: [
          { ten: 'Nhị Trần Thang', vi: ['Bán hạ', 'Trần bì', 'Phục linh', 'Cam thảo'] },
          { ten: 'Tam Tử Dưỡng Thân Thang', vi: ['Tô tử', 'Bạch giới tử', 'Lai phục tử'] }
        ],
        luuY: 'Tránh nước đá, đồ ngọt béo vì dễ sinh thêm đàm.'
      },
      {
        id: 'nk-6',
        nhom: 'Đau dạ dày',
        ten: 'Can Khí Phạm Vị',
        tangPhu: ['Can', 'Vị'],
        lucKinh: ['Quyết Âm', 'Dương Minh'],
        tacNhan: ['Khí Trệ'],
        trieuChung: ['Đau thượng vị lan mạng sườn', 'Đầy chướng ợ hơi', 'Ợ chua', 'Căng thẳng đau tăng'],
        luoi: ['Rêu trắng mỏng'],
        mach: ['Mạch huyền'],
        phapTri: 'Sơ can giải uất, hoà vị chỉ thống',
        coChe: 'Can mất sơ tiết đánh ngang sang vị khiến vị khí nghịch lên.',
        baiThuoc: [
          { ten: 'Sài Hồ Sơ Can Tán', vi: ['Sài hồ', 'Bạch thược', 'Xuyên khung', 'Chỉ xác', 'Hương phụ', 'Trần bì', 'Cam thảo'] }
        ],
        luuY: 'Đau thượng vị kèm nôn ra máu, đi ngoài phân đen là cấp cứu tiêu hoá.'
      },
      {
        id: 'nk-7',
        nhom: 'Đau dạ dày',
        ten: 'Tỳ Vị Hư Hàn',
        tangPhu: ['Tỳ', 'Vị'],
        lucKinh: ['Thái Âm', 'Dương Minh'],
        tacNhan: ['Dương Hư', 'Hàn'],
        trieuChung: ['Đau âm ỉ thượng vị', 'Thích chườm ấm và xoa bóp', 'Đói đau ăn đỡ', 'Nôn nước trong, tay chân mát'],
        luoi: ['Lưỡi nhạt bệu', 'Rêu trắng'],
        mach: ['Mạch hư trì'],
        phapTri: 'Ôn trung kiện tỳ, hoà vị chỉ thống',
        coChe: 'Trung dương suy yếu khiến vị lạc thiếu sưởi ấm và co thắt.',
        baiThuoc: [
          { ten: 'Hoàng Kỳ Kiến Trung Thang', vi: ['Hoàng kỳ', 'Quế chi', 'Bạch thược', 'Sinh khương', 'Đại táo', 'Cam thảo'] }
        ],
        luuY: 'Nên nội soi kiểm tra nếu đau dạ dày kéo dài hoặc sụt cân không rõ nguyên nhân.'
      },
      {
        id: 'nk-8',
        nhom: 'Huyễn vựng',
        ten: 'Chóng Mặt Đàm Trọc',
        tangPhu: ['Tỳ', 'Can'],
        lucKinh: ['Thái Âm', 'Quyết Âm'],
        tacNhan: ['Đàm', 'Thấp'],
        trieuChung: ['Đầu nặng như đội mũ', 'Hoa mắt quay cuồng', 'Buồn nôn tức ngực', 'Ăn kém buồn ngủ'],
        luoi: ['Rêu trắng nhớt'],
        mach: ['Mạch nhu hoạt'],
        phapTri: 'Hoá đàm trừ thấp, kiện tỳ tức phong',
        coChe: 'Đàm trọc che lấp thanh dương không đưa lên đầu não được.',
        baiThuoc: [
          { ten: 'Bán Hạ Bạch Truật Thiên Ma Thang', vi: ['Bán hạ', 'Thiên ma', 'Bạch truật', 'Phục linh', 'Trần bì', 'Cam thảo'] }
        ],
        luuY: 'Chóng mặt kèm nói ngọng, nhìn đôi, tê yếu nửa người cần cấp cứu đột quỵ ngay.'
      },
      {
        id: 'nk-9',
        nhom: 'Tiêu khát',
        ten: 'Tiêu Khát Vị Nhiệt',
        tangPhu: ['Vị', 'Phế'],
        lucKinh: ['Dương Minh', 'Thái Âm'],
        tacNhan: ['Nhiệt', 'Âm Hư'],
        trieuChung: ['Hay đói mau đói', 'Khát nước uống nhiều', 'Gầy sút', 'Táo bón'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Thanh vị tả hoả, dưỡng âm sinh tân',
        coChe: 'Vị hoả nung nấu làm tiêu hao tân dịch và cốc khí.',
        baiThuoc: [
          { ten: 'Ngọc Nữ Tiễn', vi: ['Thạch cao', 'Thục địa', 'Mạch môn', 'Tri mẫu', 'Ngưu tất'] }
        ],
        luuY: 'Cần theo dõi đường huyết và tuân thủ điều trị bác sĩ đối với đái tháo đường.'
      },
      {
        id: 'nk-10',
        nhom: 'Phù thũng',
        ten: 'Phù Thận Dương Hư',
        tangPhu: ['Thận', 'Bàng Quang'],
        lucKinh: ['Thiếu Âm', 'Thái Dương'],
        tacNhan: ['Dương Hư', 'Thấp'],
        trieuChung: ['Phù rõ từ thắt lưng trở xuống, ấn lõm', 'Tiểu ít', 'Đau lạnh lưng gối', 'Sợ lạnh mệt mỏi'],
        luoi: ['Lưỡi nhạt bệu', 'Rêu trắng trơn'],
        mach: ['Mạch trầm tế'],
        phapTri: 'Ôn thận trợ dương, hoá khí hành thuỷ',
        coChe: 'Thận dương suy không khí hoá được thuỷ dịch khiến nước ứ ngoài cơ biểu.',
        baiThuoc: [
          { ten: 'Chân Vũ Thang', vi: ['Phục linh', 'Bạch truật', 'Bạch thược', 'Sinh khương', 'Phụ tử'] }
        ],
        luuY: 'Phù toàn thân, khó thở khi nằm cần đi khám tim – thận ngay.'
      },
      {
        id: 'nk-11',
        nhom: 'Tiêu chảy',
        ten: 'Tiêu Chảy Thấp Nhiệt',
        tangPhu: ['Đại Trường', 'Tiểu Trường'],
        lucKinh: ['Dương Minh', 'Thái Dương'],
        tacNhan: ['Thấp', 'Nhiệt'],
        trieuChung: ['Đi ngoài gấp phân lỏng vàng nặng mùi', 'Nóng rát hậu môn', 'Đau bụng từng cơn', 'Tiểu vàng sẻn'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng nhớt'],
        mach: ['Mạch nhu sác'],
        phapTri: 'Thanh nhiệt lợi thấp chỉ tả',
        coChe: 'Thấp nhiệt dồn xuống đại trường làm mất chức năng truyền tống.',
        baiThuoc: [
          { ten: 'Cát Căn Cầm Liên Thang', vi: ['Cát căn', 'Hoàng cầm', 'Hoàng liên', 'Cam thảo'] }
        ],
        luuY: 'Bù nước điện giải là ưu tiên hàng đầu; đi ngoài ra máu hoặc sốt cao cần đi khám.'
      },
      {
        id: 'nk-12',
        nhom: 'Táo bón',
        ten: 'Táo Bón Táo Nhiệt',
        tangPhu: ['Đại Trường', 'Vị'],
        lucKinh: ['Dương Minh'],
        tacNhan: ['Táo', 'Nhiệt'],
        trieuChung: ['Đại tiện khô cứng nhiều ngày', 'Bụng đầy tức', 'Miệng khô hôi', 'Tiểu vàng'],
        luoi: ['Lưỡi đỏ', 'Rêu vàng khô'],
        mach: ['Mạch hoạt sác'],
        phapTri: 'Tả nhiệt thông tiện, nhuận tràng',
        coChe: 'Nhiệt kết dương minh làm hao tân dịch ở đại trường.',
        baiThuoc: [
          { ten: 'Ma Tử Nhân Hoàn', vi: ['Hoả ma nhân', 'Bạch thược', 'Chỉ thực', 'Đại hoàng', 'Hậu phác', 'Hạnh nhân'] }
        ],
        luuY: 'Tăng chất xơ, uống đủ nước; không tự lạm dụng thuốc tả hạ kéo dài.'
      }
    ]
  }
];

export const BAN_XOAY = [
  ...BAN_COT_LOI,
  ...CHUYEN_SAU.filter((b) => b.nhomBan === 'Nền tảng'),
  ...CHUYEN_KHOA,
  ...CHUYEN_SAU.filter((b) => b.nhomBan !== 'Nền tảng'),
  ...VAN_KHI_TAY_Y
];
