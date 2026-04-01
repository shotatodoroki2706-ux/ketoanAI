import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Exercise } from '../types';
import { cn } from '../lib/utils';

const EXERCISES: Exercise[] = [
  {
    id: '1',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Định khoản nghiệp vụ mua hàng',
    content: 'Doanh nghiệp mua một lô hàng hóa nhập kho, giá mua chưa thuế GTGT là 50.000.000đ, thuế GTGT 10%. Doanh nghiệp chưa thanh toán cho người bán. Hạch toán theo Thông tư 200.',
    solution: `
**Định khoản:**
- Nợ TK 156 (Hàng hóa): 50.000.000đ
- Nợ TK 133 (Thuế GTGT được khấu trừ): 5.000.000đ
- Có TK 331 (Phải trả cho người bán): 55.000.000đ
    `
  },
  {
    id: '2',
    category: 'Kế toán quản trị',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Tính điểm hòa vốn',
    content: 'Công ty A sản xuất sản phẩm X với biến phí đơn vị là 15.000đ, giá bán đơn vị là 25.000đ. Tổng định phí trong tháng là 200.000.000đ. Hãy tính sản lượng hòa vốn của công ty.',
    solution: `
**Công thức:** $Q_{hv} = \\frac{Định\\ phí}{Giá\\ bán - Biến\\ phí\\ đơn\\ vị}$
**Thay số:** $Q_{hv} = \\frac{200.000.000}{25.000 - 15.000} = 20.000$ sản phẩm.
    `
  },
  {
    id: '4',
    category: 'Thuế',
    type: 'Cuối kỳ',
    difficulty: 'Khó',
    title: 'Tính thuế TNDN tạm nộp',
    content: 'Trong quý 1, doanh nghiệp có doanh thu thuần là 1.200.000.000đ, giá vốn hàng bán là 700.000.000đ, chi phí quản lý và bán hàng là 200.000.000đ. Thuế suất thuế TNDN là 20%. Tính số thuế TNDN tạm nộp quý 1.',
    solution: `
**1. Tính lợi nhuận trước thuế:**
$1.200.000.000 - 700.000.000 - 200.000.000 = 300.000.000$đ.
**2. Tính thuế TNDN:**
$300.000.000 \\times 20\\% = 60.000.000$đ.
    `
  },
  {
    id: '5',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Nghiệp vụ bán hàng có chiết khấu thanh toán',
    content: 'Xuất kho bán một lô hàng giá vốn 80tr, giá bán chưa thuế 120tr, thuế GTGT 10%. Khách hàng thanh toán ngay bằng tiền gửi ngân hàng và được hưởng chiết khấu thanh toán 2% trên tổng giá thanh toán.',
    solution: `
**1. Ghi nhận giá vốn:**
- Nợ TK 632: 80.000.000đ
- Có TK 156: 80.000.000đ
**2. Ghi nhận doanh thu và chiết khấu:**
- Nợ TK 112: 129.360.000đ (Tổng thu - Chiết khấu)
- Nợ TK 635: 2.640.000đ (Chiết khấu thanh toán: $132tr \\times 2\\%$)
- Có TK 511: 120.000.000đ
- Có TK 3331: 12.000.000đ
    `
  },
  {
    id: '6',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ trả lương nhân viên',
    content: 'Doanh nghiệp dùng tiền gửi ngân hàng thanh toán lương cho nhân viên bộ phận quản lý, số tiền 45.000.000đ sau khi đã trừ các khoản bảo hiểm và thuế TNCN.',
    solution: `
**Định khoản:**
- Nợ TK 334 (Phải trả người lao động): 45.000.000đ
- Có TK 112 (Tiền gửi ngân hàng): 45.000.000đ
    `
  },
  {
    id: '7',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Mua TSCĐ bằng nguồn vốn kinh doanh',
    content: 'Mua một thiết bị văn phòng giá mua chưa thuế 200tr, thuế GTGT 10%, đã thanh toán bằng chuyển khoản. Chi phí vận chuyển lắp đặt là 5tr trả bằng tiền mặt.',
    solution: `
**1. Giá trị TSCĐ (Nguyên giá):** $200tr + 5tr = 205tr$
**2. Định khoản mua:**
- Nợ TK 211: 200.000.000đ
- Nợ TK 133: 20.000.000đ
- Có TK 112: 220.000.000đ
**3. Chi phí vận chuyển:**
- Nợ TK 211: 5.000.000đ
- Có TK 111: 5.000.000đ
    `
  },
  {
    id: '8',
    category: 'Kế toán quản trị',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Tính giá thành sản phẩm đơn giản',
    content: 'Trong tháng sản xuất hoàn thành 1.000 sản phẩm. Chi phí NVLTT: 500tr, Chi phí NCTT: 200tr, Chi phí SXC: 100tr. Không có sản phẩm dở dang đầu kỳ và cuối kỳ. Tính giá thành đơn vị.',
    solution: `
**Tổng giá thành:** $500 + 200 + 100 = 800$ triệu đồng.
**Giá thành đơn vị:** $800.000.000 / 1.000 = 800.000$đ/sản phẩm.
    `
  },
  {
    id: '9',
    category: 'Thuế',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Thuế GTGT phương pháp trực tiếp',
    content: 'Doanh nghiệp nộp thuế GTGT theo phương pháp trực tiếp. Doanh thu bán hàng trong kỳ là 500tr. Tỷ lệ % tính thuế GTGT trên doanh thu là 1%. Tính số thuế GTGT phải nộp.',
    solution: `
**Thuế GTGT phải nộp:** $500.000.000 \\times 1\\% = 5.000.000$đ.
    `
  },
  {
    id: '10',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Khó',
    title: 'Trích lập dự phòng nợ phải thu khó đòi',
    content: 'Cuối năm, doanh nghiệp có khoản nợ phải thu của khách hàng A là 100tr đã quá hạn 1 năm. Theo quy định, mức trích lập dự phòng là 30%. Hãy định khoản nghiệp vụ trích lập dự phòng.',
    solution: `
**Số tiền dự phòng:** $100tr \\times 30\\% = 30tr$.
**Định khoản:**
- Nợ TK 642 (Chi phí quản lý doanh nghiệp): 30.000.000đ
- Có TK 2293 (Dự phòng nợ phải thu khó đòi): 30.000.000đ
    `
  },
  {
    id: '11',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Nghiệp vụ thanh lý TSCĐ',
    content: 'Doanh nghiệp thanh lý một thiết bị văn phòng, nguyên giá 50tr, đã khấu hao 45tr. Giá bán thanh lý chưa thuế 8tr, thuế GTGT 10% thu bằng tiền mặt. Chi phí thanh lý trả bằng tiền mặt 1tr.',
    solution: `
**1. Ghi giảm TSCĐ:**
- Nợ TK 214: 45.000.000đ
- Nợ TK 811: 5.000.000đ
- Có TK 211: 50.000.000đ
**2. Thu nhập thanh lý:**
- Nợ TK 111: 8.800.000đ
- Có TK 711: 8.000.000đ
- Có TK 3331: 800.000đ
**3. Chi phí thanh lý:**
- Nợ TK 811: 1.000.000đ
- Có TK 111: 1.000.000đ
    `
  },
  {
    id: '12',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ tạm ứng cho nhân viên',
    content: 'Doanh nghiệp chi tiền mặt tạm ứng cho nhân viên A đi mua vật tư, số tiền 10.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 141 (Tạm ứng): 10.000.000đ
- Có TK 111 (Tiền mặt): 10.000.000đ
    `
  },
  {
    id: '13',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Quyết toán tạm ứng',
    content: 'Nhân viên A về quyết toán tạm ứng: Mua vật tư nhập kho giá chưa thuế 8tr, thuế GTGT 10%. Số tiền còn thừa nhân viên nộp lại quỹ bằng tiền mặt.',
    solution: `
**1. Nhập kho vật tư:**
- Nợ TK 152: 8.000.000đ
- Nợ TK 133: 800.000đ
- Có TK 141: 8.800.000đ
**2. Thu hồi tiền thừa:**
- Nợ TK 111: 1.200.000đ ($10tr - 8.8tr$)
- Có TK 141: 1.200.000đ
    `
  },
  {
    id: '14',
    category: 'Kế toán quản trị',
    type: 'Cuối kỳ',
    difficulty: 'Khó',
    title: 'Phân tích biến động chi phí NVLTT',
    content: 'Định mức NVL cho 1 SP là 2kg với giá 10đ/kg. Thực tế sản xuất 1.000 SP đã dùng 2.100kg với giá 11đ/kg. Tính biến động lượng và biến động giá.',
    solution: `
**1. Biến động giá:** $(11 - 10) \\times 2.100 = +2.100$ (Xấu)
**2. Biến động lượng:** $(2.100 - 2.000) \\times 10 = +1.000$ (Xấu)
**Tổng biến động:** $+3.100$ (Xấu)
    `
  },
  {
    id: '15',
    category: 'Thuế',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Tính thuế xuất khẩu',
    content: 'Doanh nghiệp xuất khẩu lô hàng giá FOB là 2 tỷ đồng. Thuế suất thuế xuất khẩu là 2%. Tính thuế XK phải nộp và định khoản.',
    solution: `
**Thuế XK:** $2.000.000.000 \\times 2\\% = 40.000.000$đ.
**Định khoản:**
- Nợ TK 511: 40.000.000đ
- Có TK 3333: 40.000.000đ
    `
  },
  {
    id: '16',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ rút tiền gửi về nhập quỹ',
    content: 'Doanh nghiệp rút tiền gửi ngân hàng về nhập quỹ tiền mặt số tiền 50.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 111: 50.000.000đ
- Có TK 112: 50.000.000đ
    `
  },
  {
    id: '17',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Phân bổ chi phí trả trước',
    content: 'Doanh nghiệp thuê văn phòng trả trước 1 năm số tiền 120tr (chưa thuế), thuế GTGT 10% thanh toán bằng chuyển khoản. Hãy định khoản lúc trả tiền và phân bổ tháng đầu tiên.',
    solution: `
**1. Lúc trả tiền:**
- Nợ TK 242: 120.000.000đ
- Nợ TK 133: 12.000.000đ
- Có TK 112: 132.000.000đ
**2. Phân bổ hàng tháng:**
- Nợ TK 642: 10.000.000đ ($120tr / 12$)
- Có TK 242: 10.000.000đ
    `
  },
  {
    id: '18',
    category: 'Kế toán quản trị',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Tính đòn bẩy hoạt động (DOL)',
    content: 'Doanh nghiệp có doanh thu 1 tỷ, biến phí 600tr, định phí 200tr. Tính DOL.',
    solution: `
**1. Số dư đảm phí:** $1.000 - 600 = 400$tr.
**2. EBIT:** $400 - 200 = 200$tr.
**3. DOL:** $400 / 200 = 2$ lần.
    `
  },
  {
    id: '19',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ góp vốn bằng TSCĐ',
    content: 'Cổ đông góp vốn bằng một xe tải, hội đồng định giá là 500.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 211: 500.000.000đ
- Có TK 411: 500.000.000đ
    `
  },
  {
    id: '20',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Khó',
    title: 'Xử lý chênh lệch tỷ giá cuối kỳ',
    content: 'Cuối kỳ, đánh giá lại số dư tiền gửi ngân hàng bằng ngoại tệ: 10.000 USD. Tỷ giá ghi sổ là 23.000, tỷ giá thực tế là 23.500.',
    solution: `
**Chênh lệch tăng:** $10.000 \\times (23.500 - 23.000) = 5.000.000$đ.
**Định khoản:**
- Nợ TK 1122: 5.000.000đ
- Có TK 413: 5.000.000đ
*(Sau đó kết chuyển sang TK 515)*
    `
  },
  {
    id: '21',
    category: 'Thuế',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Tính thuế TNCN từ tiền lương',
    content: 'Ông A có thu nhập từ tiền lương là 25.000.000đ/tháng. Ông có 2 người phụ thuộc. Các khoản bảo hiểm bắt buộc là 10.5%. Tính thuế TNCN ông A phải nộp.',
    solution: `
**1. Các khoản giảm trừ:**
- Bản thân: 11.000.000đ
- Người phụ thuộc: $4.400.000 \\times 2 = 8.800.000$đ
- Bảo hiểm: $25.000.000 \\times 10.5\\% = 2.625.000$đ
**Tổng giảm trừ:** $11 + 8.8 + 2.625 = 22.425.000$đ.
**2. Thu nhập tính thuế:** $25.000.000 - 22.425.000 = 2.575.000$đ.
**3. Thuế TNCN (Bậc 1: 5%):** $2.575.000 \\times 5\\% = 128.750$đ.
    `
  },
  {
    id: '22',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ mua CCDC phân bổ 2 lần',
    content: 'Mua một số công cụ dụng cụ dùng cho bộ phận bán hàng, giá chưa thuế 10tr, thuế GTGT 10% trả bằng tiền mặt. Loại CCDC này được phân bổ 2 lần (tháng này và tháng sau).',
    solution: `
**1. Khi mua:**
- Nợ TK 242: 10.000.000đ
- Nợ TK 133: 1.000.000đ
- Có TK 111: 11.000.000đ
**2. Phân bổ lần 1:**
- Nợ TK 641: 5.000.000đ
- Có TK 242: 5.000.000đ
    `
  },
  {
    id: '23',
    category: 'Kế toán quản trị',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Lập báo cáo kết quả kinh doanh theo CM',
    content: 'Doanh thu: 500tr, Biến phí: 300tr, Định phí: 150tr. Lập báo cáo thu nhập theo số dư đảm phí.',
    solution: `
**Báo cáo:**
1. Doanh thu: 500.000.000đ
2. Biến phí: 300.000.000đ
3. Số dư đảm phí (1-2): 200.000.000đ
4. Định phí: 150.000.000đ
5. Lợi nhuận thuần (3-4): 50.000.000đ
    `
  },
  {
    id: '24',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ chi tiền mặt nộp thuế TNDN',
    content: 'Doanh nghiệp chi tiền mặt nộp thuế TNDN tạm tính quý 1 số tiền 60.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 3334 (Thuế TNDN): 60.000.000đ
- Có TK 111 (Tiền mặt): 60.000.000đ
    `
  },
  {
    id: '25',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Khấu hao TSCĐ dùng cho bộ phận quản lý',
    content: 'Trích khấu hao TSCĐ dùng cho bộ phận quản lý doanh nghiệp trong tháng là 15.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 642 (Chi phí quản lý doanh nghiệp): 15.000.000đ
- Có TK 214 (Hao mòn TSCĐ): 15.000.000đ
    `
  },
  {
    id: '26',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ khách hàng trả nợ bằng chuyển khoản',
    content: 'Khách hàng A chuyển khoản trả nợ cho doanh nghiệp số tiền 100.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 112: 100.000.000đ
- Có TK 131: 100.000.000đ
    `
  },
  {
    id: '27',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Kết chuyển doanh thu thuần',
    content: 'Cuối kỳ, doanh thu bán hàng là 1.000tr, các khoản giảm trừ doanh thu là 20tr. Hãy kết chuyển doanh thu thuần để xác định kết quả kinh doanh.',
    solution: `
**1. Kết chuyển các khoản giảm trừ:**
- Nợ TK 511: 20.000.000đ
- Có TK 521: 20.000.000đ
**2. Kết chuyển doanh thu thuần:**
- Nợ TK 511: 980.000.000đ
- Có TK 911: 980.000.000đ
    `
  },
  {
    id: '28',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Kết chuyển giá vốn hàng bán',
    content: 'Cuối kỳ, tổng giá vốn hàng bán phát sinh trong kỳ là 700.000.000đ. Hãy kết chuyển để xác định kết quả kinh doanh.',
    solution: `
**Định khoản:**
- Nợ TK 911: 700.000.000đ
- Có TK 632: 700.000.000đ
    `
  },
  {
    id: '29',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Kết chuyển chi phí quản lý doanh nghiệp',
    content: 'Cuối kỳ, tổng chi phí quản lý doanh nghiệp phát sinh là 100.000.000đ. Hãy kết chuyển để xác định kết quả kinh doanh.',
    solution: `
**Định khoản:**
- Nợ TK 911: 100.000.000đ
- Có TK 642: 100.000.000đ
    `
  },
  {
    id: '30',
    category: 'Kế toán tài chính',
    type: 'Cuối kỳ',
    difficulty: 'Trung bình',
    title: 'Xác định lợi nhuận chưa phân phối',
    content: 'Sau khi kết chuyển doanh thu và chi phí, tài khoản 911 có số dư bên Có là 180.000.000đ. Thuế suất thuế TNDN là 20%. Hãy tính thuế TNDN và kết chuyển lợi nhuận sau thuế.',
    solution: `
**1. Thuế TNDN:** $180tr \\times 20\\% = 36tr$
- Nợ TK 821: 36.000.000đ
- Có TK 3334: 36.000.000đ
**2. Kết chuyển chi phí thuế:**
- Nợ TK 911: 36.000.000đ
- Có TK 821: 36.000.000đ
**3. Kết chuyển lợi nhuận sau thuế:**
- Nợ TK 911: 144.000.000đ ($180tr - 36tr$)
- Có TK 421: 144.000.000đ
    `
  },
  {
    id: '31',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ mua vật liệu thanh toán bằng tiền mặt',
    content: 'Mua vật liệu nhập kho giá chưa thuế 5tr, thuế GTGT 10%, thanh toán bằng tiền mặt.',
    solution: `
**Định khoản:**
- Nợ TK 152: 5.000.000đ
- Nợ TK 133: 500.000đ
- Có TK 111: 5.500.000đ
    `
  },
  {
    id: '32',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ xuất kho vật liệu dùng cho sản xuất',
    content: 'Xuất kho vật liệu dùng trực tiếp để sản xuất sản phẩm, trị giá 30.000.000đ.',
    solution: `
**Định khoản:**
- Nợ TK 621: 30.000.000đ
- Có TK 152: 30.000.000đ
    `
  },
  {
    id: '33',
    category: 'Kế toán tài chính',
    type: 'Thường xuyên',
    difficulty: 'Dễ',
    title: 'Nghiệp vụ vay ngắn hạn ngân hàng nhập quỹ',
    content: 'Vay ngắn hạn ngân hàng 200.000.000đ về nhập quỹ tiền mặt.',
    solution: `
**Định khoản:**
- Nợ TK 111: 200.000.000đ
- Có TK 341: 200.000.000đ
    `
  }
];

export default function ExampleExercises() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'Tất cả' | 'Thường xuyên' | 'Cuối kỳ'>('Tất cả');

  const filteredExercises = EXERCISES.filter(ex => filter === 'Tất cả' || ex.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit">
        {['Tất cả', 'Thường xuyên', 'Cuối kỳ'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
              filter === f ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredExercises.map((ex) => (
          <div 
            key={ex.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all hover:border-blue-200"
          >
            <div 
              className="p-5 cursor-pointer flex items-center justify-between"
              onClick={() => setExpandedId(expandedId === ex.id ? null : ex.id)}
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600 shrink-0">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{ex.category}</span>
                    <span className={cn(
                      "text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase",
                      ex.difficulty === 'Dễ' ? "bg-emerald-50 text-emerald-600" :
                      ex.difficulty === 'Trung bình' ? "bg-orange-50 text-orange-600" : "bg-red-50 text-red-600"
                    )}>
                      {ex.difficulty}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800">{ex.title}</h3>
                </div>
              </div>
              <div className="text-slate-400">
                {expandedId === ex.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-700 leading-relaxed border border-slate-100">
                {ex.content}
              </div>

              <AnimatePresence>
                {expandedId === ex.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-dashed border-slate-200">
                      <div className="flex items-center gap-2 text-blue-600 mb-3">
                        <Lightbulb size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Hướng dẫn giải chi tiết</span>
                      </div>
                      <div className="bg-blue-50/50 p-5 rounded-xl border border-blue-100/50">
                        <div className="markdown-body prose prose-slate prose-sm max-w-none">
                          <ReactMarkdown 
                            remarkPlugins={[remarkMath]} 
                            rehypePlugins={[rehypeKatex]}
                          >
                            {ex.solution}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!expandedId && (
                <button 
                  onClick={() => setExpandedId(ex.id)}
                  className="mt-4 text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                >
                  Xem cách giải <ChevronDown size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
