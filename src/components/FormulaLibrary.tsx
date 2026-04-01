import React, { useState } from 'react';
import { Calculator, BookOpen, FileText, TrendingUp, ShieldCheck, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { AccountingConcept } from '../types';

const CONCEPTS: AccountingConcept[] = [
  {
    id: '1',
    title: 'Phương trình kế toán cơ bản',
    description: 'Nền tảng của hệ thống kế toán kép, đảm bảo bảng cân đối kế toán luôn cân bằng.',
    formula: '$$Tài\\ sản = Nợ\\ phải\\ trả + Vốn\\ chủ\\ sở\\ hữu$$',
    example: 'Nếu doanh nghiệp vay nợ 100tr để mua máy móc, Tài sản tăng 100tr và Nợ phải trả tăng 100tr.'
  },
  {
    id: '2',
    title: 'Lợi nhuận thuần',
    description: 'Số tiền còn lại sau khi trừ tất cả chi phí khỏi doanh thu.',
    formula: '$$Lợi\\ nhuận\\ thuần = Doanh\\ thu - Giá\\ vốn - Chi\\ phí\\ vận\\ hành - Thuế$$',
  },
  {
    id: '3',
    title: 'Tỷ suất lợi nhuận trên vốn chủ sở hữu (ROE)',
    description: 'Đo lường khả năng sinh lời trên mỗi đồng vốn của cổ đông.',
    formula: '$$ROE = \\frac{Lợi\\ nhuận\\ sau\\ thuế}{Vốn\\ chủ\\ sở\\ hữu\\ bình\\ quân} \\times 100\\%$$',
  },
  {
    id: '4',
    title: 'Điểm hòa vốn',
    description: 'Mức doanh số mà tại đó tổng doanh thu bằng tổng chi phí.',
    formula: '$$Q_{hv} = \\frac{Định\\ phí}{Giá\\ bán - Biến\\ phí\\ đơn\\ vị}$$',
  },
  {
    id: '5',
    title: 'Hệ số thanh toán hiện hành',
    description: 'Đo lường khả năng thanh toán các khoản nợ ngắn hạn bằng tài sản ngắn hạn.',
    formula: '$$Hệ\\ số\\ thanh\\ toán\\ hiện\\ hành = \\frac{Tài\\ sản\\ ngắn\\ hạn}{Nợ\\ ngắn\\ hạn}$$',
  },
  {
    id: '6',
    title: 'Vòng quay hàng tồn kho',
    description: 'Cho biết số lần hàng tồn kho được bán and thay thế trong một kỳ.',
    formula: '$$Vòng\\ quay\\ HTK = \\frac{Giá\\ vốn\\ hàng\\ bán}{Hàng\\ tồn\\ kho\\ bình\\ quân}$$',
  },
  {
    id: '7',
    title: 'Tỷ suất lợi nhuận gộp',
    description: 'Phần trăm doanh thu còn lại sau khi trừ giá vốn hàng bán.',
    formula: '$$GPM = \\frac{Doanh\\ thu\\ thuần - Giá\\ vốn}{Doanh\\ thu\\ thuần} \\times 100\\%$$',
  },
  {
    id: '8',
    title: 'Hệ số nợ trên vốn chủ sở hữu (D/E)',
    description: 'Đo lường đòn bẩy tài chính của doanh nghiệp.',
    formula: '$$D/E = \\frac{Tổng\\ nợ\\ phải\\ trả}{Vốn\\ chủ\\ sở\\ hữu}$$',
  },
  {
    id: '9',
    title: 'Lãi cơ bản trên cổ phiếu (EPS)',
    description: 'Phần lợi nhuận phân bổ cho mỗi cổ phiếu phổ thông đang lưu hành.',
    formula: '$$EPS = \\frac{Lợi\\ nhuận\\ sau\\ thuế - Cổ\\ tức\\ ưu\\ đãi}{Số\\ lượng\\ CP\\ phổ\\ thông\\ bình\\ quân}$$',
  },
  {
    id: '10',
    title: 'Vốn lưu động (Working Capital)',
    description: 'Đo lường tính thanh khoản và hiệu quả hoạt động ngắn hạn.',
    formula: '$$Vốn\\ lưu\\ động = Tài\\ sản\\ ngắn\\ hạn - Nợ\\ ngắn\\ hạn$$',
  },
  {
    id: '11',
    title: 'Giá trị sổ sách của tài sản',
    description: 'Giá trị còn lại của tài sản sau khi trừ hao mòn.',
    formula: '$$Giá\\ trị\\ còn\\ lại = Nguyên\\ giá - Hao\\ mòn\\ lũy\\ kế$$',
  },
  {
    id: '12',
    title: 'Số dư đảm phí (Contribution Margin)',
    description: 'Phần doanh thu còn lại sau khi bù đắp biến phí.',
    formula: '$$CM = Doanh\\ thu - Biến\\ phí$$',
  },
  {
    id: '13',
    title: 'Tỷ lệ số dư đảm phí',
    description: 'Tỷ lệ CM trên doanh thu.',
    formula: '$$CMR = \\frac{Số\\ dư\\ đảm\\ phí}{Doanh\\ thu} \\times 100\\%$$',
  },
  {
    id: '14',
    title: 'ROA (Lợi nhuận trên tổng tài sản)',
    description: 'Hiệu quả sử dụng tổng tài sản.',
    formula: '$$ROA = \\frac{Lợi\\ nhuận\\ sau\\ thuế}{Tổng\\ tài\\ sản\\ bình\\ quân} \\times 100\\%$$',
  },
  {
    id: '15',
    title: 'Hệ số thanh toán nhanh',
    description: 'Khả năng trả nợ không phụ thuộc hàng tồn kho.',
    formula: '$$Hệ\\ số\\ TTN = \\frac{TSNH - Hàng\\ tồn\\ kho}{Nợ\\ ngắn\\ hạn}$$',
  },
  {
    id: '16',
    title: 'Thuế TNDN phải nộp',
    description: 'Nghĩa vụ thuế thu nhập doanh nghiệp.',
    formula: '$$Thuế\\ TNDN = Thu\\ nhập\\ tính\\ thuế \\times Thuế\\ suất$$',
  },
  {
    id: '17',
    title: 'Giá thành sản xuất đơn vị',
    description: 'Chi phí để tạo ra một đơn vị sản phẩm.',
    formula: '$$Z_{dv} = \\frac{Chi\\ phí\\ SX}{Số\\ lượng\\ sản\\ phẩm}$$',
  },
  {
    id: '18',
    title: 'Hệ số vòng quay tổng tài sản',
    description: 'Đo lường hiệu quả sử dụng tổng tài sản để tạo ra doanh thu.',
    formula: '$$Vòng\\ quay\\ tài\\ sản = \\frac{Doanh\\ thu\\ thuần}{Tổng\\ tài\\ sản\\ bình\\ quân}$$',
  },
  {
    id: '19',
    title: 'Kỳ thu tiền bình quân',
    description: 'Số ngày trung bình để thu hồi các khoản phải thu.',
    formula: '$$Kỳ\\ thu\\ tiền = \\frac{Phải\\ thu\\ khách\\ hàng\\ bình\\ quân \\times 365}{Doanh\\ thu\\ thuần}$$',
  },
  {
    id: '20',
    title: 'Hệ số thanh toán lãi vay (TIE)',
    description: 'Khả năng chi trả lãi vay từ lợi nhuận hoạt động.',
    formula: '$$TIE = \\frac{Lợi\\ nhuận\\ trước\\ lãi\\ vay\\ và\\ thuế\\ (EBIT)}{Chi\\ phí\\ lãi\\ vay}$$',
  },
  {
    id: '21',
    title: 'Hệ số nợ (Debt Ratio)',
    description: 'Tỷ lệ tổng nợ trên tổng tài sản.',
    formula: '$$Hệ\\ số\\ nợ = \\frac{Tổng\\ nợ\\ phải\\ trả}{Tổng\\ tài\\ sản}$$',
  },
  {
    id: '22',
    title: 'Hệ số tự tài trợ',
    description: 'Tỷ lệ vốn chủ sở hữu trên tổng tài sản.',
    formula: '$$Hệ\\ số\\ tự\\ tài\\ trợ = \\frac{Vốn\\ chủ\\ sở\\ hữu}{Tổng\\ tài\\ sản}$$',
  },
  {
    id: '23',
    title: 'Vòng quay các khoản phải thu',
    description: 'Số lần các khoản phải thu được chuyển thành tiền trong kỳ.',
    formula: '$$Vòng\\ quay\\ phải\\ thu = \\frac{Doanh\\ thu\\ thuần}{Phải\\ thu\\ khách\\ hàng\\ bình\\ quân}$$',
  },
  {
    id: '24',
    title: 'Vòng quay các khoản phải trả',
    description: 'Số lần các khoản phải trả được thanh toán trong kỳ.',
    formula: '$$Vòng\\ quay\\ phải\\ trả = \\frac{Doanh\\ số\\ mua\\ hàng\\ trả\\ chậm}{Phải\\ trả\\ người\\ bán\\ bình\\ quân}$$',
  },
  {
    id: '25',
    title: 'Kỳ trả tiền bình quân',
    description: 'Số ngày trung bình để thanh toán các khoản phải trả.',
    formula: '$$Kỳ\\ trả\\ tiền = \\frac{Phải\\ trả\\ người\\ bán\\ bình\\ quân \\times 365}{Doanh\\ số\\ mua\\ hàng\\ trả\\ chậm}$$',
  },
  {
    id: '26',
    title: 'Vòng quay vốn lưu động',
    description: 'Hiệu quả sử dụng vốn lưu động để tạo doanh thu.',
    formula: '$$Vòng\\ quay\\ VLĐ = \\frac{Doanh\\ thu\\ thuần}{Vốn\\ lưu\\ động\\ bình\\ quân}$$',
  },
  {
    id: '27',
    title: 'Tỷ suất sinh lời trên doanh thu (ROS)',
    description: 'Phần trăm lợi nhuận thu được từ mỗi đồng doanh thu.',
    formula: '$$ROS = \\frac{Lợi\\ nhuận\\ sau\\ thuế}{Doanh\\ thu\\ thuần} \\times 100\\%$$',
  },
  {
    id: '28',
    title: 'Hệ số khả năng chi trả ngắn hạn',
    description: 'Khả năng thanh toán nợ ngắn hạn từ dòng tiền hoạt động.',
    formula: '$$Hệ\\ số\\ chi\\ trả = \\frac{Dòng\\ tiền\\ thuần\\ từ\\ HĐKD}{Nợ\\ ngắn\\ hạn\\ bình\\ quân}$$',
  },
  {
    id: '29',
    title: 'Giá trị gia tăng (Value Added)',
    description: 'Giá trị doanh nghiệp tạo thêm cho sản phẩm.',
    formula: '$$VA = Giá\\ trị\\ sản\\ xuất - Chi\\ phí\\ trung\\ gian$$',
  },
  {
    id: '30',
    title: 'Tỷ lệ chi trả cổ tức (Dividend Payout Ratio)',
    description: 'Phần trăm lợi nhuận được dùng để trả cổ tức.',
    formula: '$$Tỷ\\ lệ\\ trả\\ cổ\\ tức = \\frac{Cổ\\ tức\\ bằng\\ tiền}{Lợi\\ nhuận\\ sau\\ thuế} \\times 100\\%$$',
  },
  {
    id: '31',
    title: 'Tỷ suất cổ tức (Dividend Yield)',
    description: 'Tỷ lệ cổ tức trên mỗi cổ phiếu so với giá thị trường.',
    formula: '$$Tỷ\\ suất\\ cổ\\ tức = \\frac{Cổ\\ tức\\ trên\\ mỗi\\ cổ\\ phiếu}{Giá\\ thị\\ trường\\ cổ\\ phiếu}$$',
  },
  {
    id: '32',
    title: 'Hệ số P/E (Price-to-Earnings)',
    description: 'Tỷ lệ giữa giá thị trường và lợi nhuận trên mỗi cổ phiếu.',
    formula: '$$P/E = \\frac{Giá\\ thị\\ trường\\ cổ\\ phiếu}{EPS}$$',
  },
  {
    id: '33',
    title: 'Hệ số P/B (Price-to-Book)',
    description: 'Tỷ lệ giữa giá thị trường và giá trị sổ sách của cổ phiếu.',
    formula: '$$P/B = \\frac{Giá\\ thị\\ trường\\ cổ\\ phiếu}{Giá\\ trị\\ sổ\\ sách\\ cổ\\ phiếu}$$',
  },
  {
    id: '34',
    title: 'Đòn bẩy hoạt động (DOL)',
    description: 'Mức độ thay đổi của EBIT khi doanh thu thay đổi.',
    formula: '$$DOL = \\frac{Số\\ dư\\ đảm\\ phí}{EBIT}$$',
  },
  {
    id: '35',
    title: 'Đòn bẩy tài chính (DFL)',
    description: 'Mức độ thay đổi của EPS khi EBIT thay đổi.',
    formula: '$$DFL = \\frac{EBIT}{EBIT - I}$$',
  },
  {
    id: '36',
    title: 'Đòn bẩy tổng hợp (DTL)',
    description: 'Mức độ thay đổi của EPS khi doanh thu thay đổi.',
    formula: '$$DTL = DOL \\times DFL$$',
  },
  {
    id: '37',
    title: 'Chi phí sử dụng vốn vay (Sau thuế)',
    description: 'Chi phí thực tế của việc vay vốn.',
    formula: '$$r_d = Lãi\\ suất\\ vay \\times (1 - Thuế\\ suất\\ TNDN)$$',
  },
  {
    id: '38',
    title: 'Giá trị hiện tại thuần (NPV)',
    description: 'Giá trị hiện tại của các dòng tiền trong tương lai.',
    formula: '$$NPV = \\sum_{t=1}^{n} \\frac{CF_t}{(1+r)^t} - I_0$$',
  },
  {
    id: '39',
    title: 'Chỉ số sinh lời (PI)',
    description: 'Tỷ lệ giữa giá trị hiện tại của dòng tiền và vốn đầu tư.',
    formula: '$$PI = \\frac{\\sum_{t=1}^{n} \\frac{CF_t}{(1+r)^t}}{I_0}$$',
  },
  {
    id: '40',
    title: 'Thời gian hoàn vốn (Payback Period)',
    description: 'Thời gian cần thiết để thu hồi vốn đầu tư ban đầu.',
    formula: '$$PP = \\frac{Vốn\\ đầu\\ tư\\ ban\\ đầu}{Dòng\\ tiền\\ thuần\\ hàng\\ năm}$$',
  },
  {
    id: '41',
    title: 'Thuế GTGT phải nộp (Khấu trừ)',
    description: 'Phương pháp phổ biến cho doanh nghiệp lớn.',
    formula: '$$Thuế\\ GTGT = Thuế\\ đầu\\ ra - Thuế\\ đầu\\ vào\\ được\\ khấu\\ trừ$$',
  },
  {
    id: '42',
    title: 'Thuế TNCN từ tiền lương',
    description: 'Cách tính thuế thu nhập cá nhân lũy tiến.',
    formula: '$$Thuế\\ TNCN = (Thu\\ nhập\\ chịu\\ thuế - Giảm\\ trừ)\\times Thuế\\ suất - Lũy\\ kế$$',
  },
  {
    id: '43',
    title: 'Giá trị ròng (Net Worth)',
    description: 'Giá trị thực tế của chủ sở hữu.',
    formula: '$$Vốn\\ chủ\\ sở\\ hữu = Tổng\\ tài\\ sản - Tổng\\ nợ\\ phải\\ trả$$',
  },
  {
    id: '44',
    title: 'Tỷ lệ nợ trên tài sản',
    description: 'Đo lường mức độ rủi ro tài chính.',
    formula: '$$Tỷ\\ lệ\\ nợ = \\frac{Tổng\\ nợ}{Tổng\\ tài\\ sản} \\times 100\\%$$',
  },
  {
    id: '45',
    title: 'Dòng tiền thuần (Net Cash Flow)',
    description: 'Chênh lệch giữa dòng tiền vào và dòng tiền ra.',
    formula: '$$NCF = Dòng\\ tiền\\ vào - Dòng\\ tiền\\ ra$$',
  },
  {
    id: '46',
    title: 'Tỷ lệ thanh toán bằng tiền mặt',
    description: 'Khả năng thanh toán nợ ngay lập tức.',
    formula: '$$Hệ\\ số\\ tiền\\ mặt = \\frac{Tiền\\ và\\ tương\\ đương\\ tiền}{Nợ\\ ngắn\\ hạn}$$',
  },
  {
    id: '47',
    title: 'Vòng quay các khoản phải trả',
    description: 'Số lần thanh toán nợ cho nhà cung cấp.',
    formula: '$$Vòng\\ quay\\ phải\\ trả = \\frac{Giá\\ vốn\\ hàng\\ bán}{Phải\\ trả\\ người\\ bán\\ bình\\ quân}$$',
  },
  {
    id: '48',
    title: 'Hệ số đòn bẩy tài chính',
    description: 'Mức độ sử dụng nợ để tài trợ tài sản.',
    formula: '$$Đòn\\ bẩy = \\frac{Tổng\\ tài\\ sản}{Vốn\\ chủ\\ sở\\ hữu}$$',
  },
  {
    id: '49',
    title: 'Lợi nhuận gộp (Gross Profit)',
    description: 'Lợi nhuận cơ bản từ hoạt động bán hàng.',
    formula: '$$Lợi\\ nhuận\\ gộp = Doanh\\ thu\\ thuần - Giá\\ vốn\\ hàng\\ bán$$',
  },
  {
    id: '50',
    title: 'Tỷ suất sinh lời của tài sản (ROA)',
    description: 'Hiệu quả sử dụng tổng tài sản.',
    formula: '$$ROA = \\frac{Lợi\\ nhuận\\ sau\\ thuế}{Tổng\\ tài\\ sản\\ bình\\ quân}$$',
  },
  {
    id: '51',
    title: 'Nguyên tắc Giá gốc (Historical Cost)',
    description: 'Tài sản phải được ghi nhận theo giá gốc tại thời điểm mua.',
    formula: '$$Giá\\ trị = Giá\\ mua + Chi\\ phí\\ liên\\ quan$$',
  },
  {
    id: '52',
    title: 'Nguyên tắc Phù hợp (Matching)',
    description: 'Doanh thu và chi phí phải được ghi nhận tương ứng trong cùng một kỳ.',
    formula: '$$Lợi\\ nhuận = Doanh\\ thu_{kỳ} - Chi\\ phí_{kỳ}$$',
  },
  {
    id: '53',
    title: 'Nguyên tắc Thận trọng (Prudence)',
    description: 'Không đánh giá cao hơn giá trị tài sản và thu nhập, không thấp hơn nợ và chi phí.',
  },
  {
    id: '54',
    title: 'Nguyên tắc Cơ sở dồn tích (Accrual Basis)',
    description: 'Ghi nhận nghiệp vụ tại thời điểm phát sinh, không phụ thuộc vào thời điểm thu/chi tiền.',
  },
  {
    id: '55',
    title: 'Tỷ lệ chi phí quản lý doanh nghiệp',
    description: 'Tỷ lệ chi phí quản lý trên doanh thu thuần.',
    formula: '$$Tỷ\\ lệ\\ CPQL = \\frac{Chi\\ phí\\ quản\\ lý\\ DN}{Doanh\\ thu\\ thuần} \\times 100\\%$$',
  },
  {
    id: '56',
    title: 'Tỷ lệ chi phí bán hàng',
    description: 'Tỷ lệ chi phí bán hàng trên doanh thu thuần.',
    formula: '$$Tỷ\\ lệ\\ CPBH = \\frac{Chi\\ phí\\ bán\\ hàng}{Doanh\\ thu\\ thuần} \\times 100\\%$$',
  },
  {
    id: '57',
    title: 'Hệ số vòng quay vốn chủ sở hữu',
    description: 'Hiệu quả sử dụng vốn chủ sở hữu tạo doanh thu.',
    formula: '$$Vòng\\ quay\\ VCSH = \\frac{Doanh\\ thu\\ thuần}{Vốn\\ chủ\\ sở\\ hữu\\ bình\\ quân}$$',
  },
  {
    id: '58',
    title: 'Tỷ suất sinh lời trên vốn đầu tư (ROI)',
    description: 'Đo lường hiệu quả của một khoản đầu tư.',
    formula: '$$ROI = \\frac{Lợi\\ nhuận\\ thu\\ được - Vốn\\ đầu\\ tư}{Vốn\\ đầu\\ tư} \\times 100\\%$$',
  },
  {
    id: '59',
    title: 'Giá trị hiện tại (PV)',
    description: 'Giá trị của một khoản tiền trong tương lai tại thời điểm hiện tại.',
    formula: '$$PV = \\frac{FV}{(1 + r)^n}$$',
  },
  {
    id: '60',
    title: 'Giá trị tương lai (FV)',
    description: 'Giá trị của một khoản tiền hiện tại tại một thời điểm trong tương lai.',
    formula: '$$FV = PV \\times (1 + r)^n$$',
  },
  {
    id: '61',
    title: 'Hệ số khả năng thanh toán tổng quát',
    description: 'Khả năng thanh toán tất cả các khoản nợ bằng tổng tài sản.',
    formula: '$$Hệ\\ số\\ TTTQ = \\frac{Tổng\\ tài\\ sản}{Tổng\\ nợ\\ phải\\ trả}$$',
  },
  {
    id: '62',
    title: 'Tỷ lệ nợ dài hạn',
    description: 'Tỷ lệ nợ dài hạn trên tổng tài sản.',
    formula: '$$Tỷ\\ lệ\\ nợ\\ dài\\ hạn = \\frac{Nợ\\ dài\\ hạn}{Tổng\\ tài\\ sản}$$',
  },
  {
    id: '63',
    title: 'Hệ số nợ trên vốn chủ sở hữu',
    description: 'Tỷ lệ nợ phải trả so với vốn chủ sở hữu.',
    formula: '$$D/E = \\frac{Tổng\\ nợ\\ phải\\ trả}{Vốn\\ chủ\\ sở\\ hữu}$$',
  },
  {
    id: '64',
    title: 'Vòng quay tài sản cố định',
    description: 'Hiệu quả sử dụng tài sản cố định tạo doanh thu.',
    formula: '$$Vòng\\ quay\\ TSCĐ = \\frac{Doanh\\ thu\\ thuần}{Giá\\ trị\\ còn\\ lại\\ bình\\ quân\\ TSCĐ}$$',
  },
  {
    id: '65',
    title: 'Tỷ suất lợi nhuận từ hoạt động kinh doanh (EBIT Margin)',
    description: 'Tỷ lệ EBIT trên doanh thu thuần.',
    formula: '$$EBIT\\ Margin = \\frac{EBIT}{Doanh\\ thu\\ thuần} \\times 100\\%$$',
  },
  {
    id: '66',
    title: 'Hệ số chi trả lãi vay',
    description: 'Khả năng dùng lợi nhuận để trả lãi vay.',
    formula: '$$Hệ\\ số\\ trả\\ lãi = \\frac{EBIT}{Chi\\ phí\\ lãi\\ vay}$$',
  },
  {
    id: '67',
    title: 'Tỷ lệ chi phí tài chính',
    description: 'Tỷ lệ chi phí tài chính trên doanh thu thuần.',
    formula: '$$Tỷ\\ lệ\\ CPTC = \\frac{Chi\\ phí\\ tài\\ chính}{Doanh\\ thu\\ thuần} \\times 100\\%$$',
  },
  {
    id: '68',
    title: 'Hệ số vốn lưu động trên tổng tài sản',
    description: 'Tỷ lệ vốn lưu động chiếm trong tổng tài sản.',
    formula: '$$VLĐ/TTS = \\frac{Vốn\\ lưu\\ động}{Tổng\\ tài\\ sản}$$',
  },
  {
    id: '69',
    title: 'Tỷ lệ nợ ngắn hạn',
    description: 'Tỷ lệ nợ ngắn hạn trên tổng nợ phải trả.',
    formula: '$$Tỷ\\ lệ\\ nợ\\ ngắn\\ hạn = \\frac{Nợ\\ ngắn\\ hạn}{Tổng\\ nợ\\ phải\\ trả}$$',
  },
  {
    id: '70',
    title: 'Tỷ suất sinh lời trên vốn sử dụng (ROCE)',
    description: 'Hiệu quả sử dụng vốn dài hạn.',
    formula: '$$ROCE = \\frac{EBIT}{Vốn\\ chủ\\ sở\\ hữu + Nợ\\ dài\\ hạn}$$',
  },
  {
    id: '71',
    title: 'Hệ số bảo đảm nợ bằng tài sản',
    description: 'Mức độ tài sản đảm bảo cho các khoản nợ.',
    formula: '$$Hệ\\ số\\ bảo\\ đảm = \\frac{Tổng\\ tài\\ sản}{Tổng\\ nợ}$$',
  },
  {
    id: '72',
    title: 'Tỷ lệ tăng trưởng doanh thu',
    description: 'Tốc độ tăng trưởng doanh thu so với kỳ trước.',
    formula: '$$Tăng\\ trưởng\\ DT = \\frac{DT_{kỳ\\ này} - DT_{kỳ\\ trước}}{DT_{kỳ\\ trước}} \\times 100\\%$$',
  },
  {
    id: '73',
    title: 'Tỷ lệ tăng trưởng lợi nhuận',
    description: 'Tốc độ tăng trưởng lợi nhuận so với kỳ trước.',
    formula: '$$Tăng\\ trưởng\\ LN = \\frac{LN_{kỳ\\ này} - LN_{kỳ\\ trước}}{LN_{kỳ\\ trước}} \\times 100\\%$$',
  },
  {
    id: '74',
    title: 'Hệ số tự chủ tài chính',
    description: 'Khả năng tự chủ về tài chính của doanh nghiệp.',
    formula: '$$Hệ\\ số\\ tự\\ chủ = \\frac{Vốn\\ chủ\\ sở\\ hữu}{Tổng\\ nguồn\\ vốn}$$',
  }
];

export default function FormulaLibrary() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConcepts = CONCEPTS.filter(concept => 
    concept.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    concept.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search size={18} className="text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Tìm kiếm công thức (ví dụ: ROE, thanh toán, lợi nhuận...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredConcepts.map((concept) => (
            <motion.div
              key={concept.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                  <Calculator size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 mb-1">{concept.title}</h3>
                  <p className="text-xs text-slate-500 mb-4">{concept.description}</p>
                  
                  {concept.formula && (
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 overflow-x-auto mb-3">
                      <div className="text-blue-700 text-center markdown-body">
                        <ReactMarkdown 
                          remarkPlugins={[remarkMath]} 
                          rehypePlugins={[rehypeKatex]}
                        >
                          {concept.formula}
                        </ReactMarkdown>
                      </div>
                    </div>
                  )}
                  
                  {concept.example && (
                    <div className="text-[11px] text-slate-400 italic">
                      <span className="font-bold not-italic">Ví dụ: </span>
                      {concept.example}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredConcepts.length === 0 && (
          <div className="col-span-full py-12 text-center">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Search size={32} />
            </div>
            <h3 className="text-slate-800 font-bold">Không tìm thấy công thức</h3>
            <p className="text-slate-500 text-sm">Thử tìm kiếm với từ khóa khác xem sao!</p>
          </div>
        )}
      </div>

      <div className="bg-blue-600 rounded-2xl p-6 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-2">Tài liệu ôn tập VAS</h2>
          <p className="text-blue-100 text-sm mb-4 max-w-md">
            Tổng hợp các thông tư, chuẩn mực kế toán Việt Nam mới nhất hỗ trợ sinh viên tra cứu nhanh.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <FileText size={16} /> Thông tư 200
            </button>
            <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <FileText size={16} /> Thông tư 133
            </button>
            <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <ShieldCheck size={16} /> Chuẩn mực Kiểm toán
            </button>
          </div>
        </div>
        <TrendingUp className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 rotate-12" />
      </div>
    </div>
  );
}
