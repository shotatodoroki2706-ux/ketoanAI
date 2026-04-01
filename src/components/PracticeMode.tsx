import React, { useState } from 'react';
import { Calculator, CheckCircle2, XCircle, RefreshCw, Lightbulb, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { PracticeQuestion } from '../types';
import { cn } from '../lib/utils';

const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: '1',
    title: 'Tính ROE',
    problem: 'Doanh nghiệp có lợi nhuận sau thuế là 500 triệu đồng. Vốn chủ sở hữu đầu kỳ là 2.000 triệu đồng, cuối kỳ là 3.000 triệu đồng. Hãy tính ROE (%) của doanh nghiệp.',
    correctAnswer: '20',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'Vốn CSH bình quân = (2.000 + 3.000) / 2 = 2.500 triệu. ROE = (500 / 2.500) * 100% = 20%.'
  },
  {
    id: '2',
    title: 'Tính điểm hòa vốn',
    problem: 'Định phí là 100 triệu đồng. Giá bán đơn vị là 50.000đ, biến phí đơn vị là 30.000đ. Tính sản lượng hòa vốn.',
    correctAnswer: '5000',
    unit: 'sản phẩm',
    category: 'Kế toán quản trị',
    explanation: 'Sản lượng hòa vốn = 100.000.000 / (50.000 - 30.000) = 5.000 sản phẩm.'
  },
  {
    id: '3',
    title: 'Tính thuế GTGT phải nộp',
    problem: 'Doanh nghiệp có thuế GTGT đầu ra là 150 triệu đồng, thuế GTGT đầu vào được khấu trừ là 120 triệu đồng. Tính số thuế GTGT phải nộp.',
    correctAnswer: '30',
    unit: 'triệu đồng',
    category: 'Thuế',
    explanation: 'Thuế GTGT phải nộp = Thuế đầu ra - Thuế đầu vào = 150 - 120 = 30 triệu đồng.'
  },
  {
    id: '4',
    title: 'Tính ROA',
    problem: 'Lợi nhuận sau thuế là 200 triệu. Tổng tài sản đầu kỳ là 1.800 triệu, cuối kỳ là 2.200 triệu. Tính ROA (%).',
    correctAnswer: '10',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'Tổng tài sản bình quân = (1.800 + 2.200) / 2 = 2.000 triệu. ROA = (200 / 2.000) * 100% = 10%.'
  },
  {
    id: '5',
    title: 'Tính hệ số thanh toán nhanh',
    problem: 'Tài sản ngắn hạn là 500 triệu, Hàng tồn kho là 200 triệu, Nợ ngắn hạn là 200 triệu. Tính hệ số thanh toán nhanh.',
    correctAnswer: '1.5',
    unit: 'lần',
    category: 'Phân tích tài chính',
    explanation: 'Hệ số TT nhanh = (500 - 200) / 200 = 1.5 lần.'
  },
  {
    id: '6',
    title: 'Tính vốn lưu động',
    problem: 'Tài sản ngắn hạn là 800 triệu, Nợ ngắn hạn là 500 triệu. Tính vốn lưu động.',
    correctAnswer: '300',
    unit: 'triệu đồng',
    category: 'Phân tích tài chính',
    explanation: 'Vốn lưu động = 800 - 500 = 300 triệu đồng.'
  },
  {
    id: '7',
    title: 'Tính giá trị còn lại TSCĐ',
    problem: 'Nguyên giá TSCĐ là 1 tỷ đồng, hao mòn lũy kế là 400 triệu đồng. Tính giá trị còn lại.',
    correctAnswer: '600',
    unit: 'triệu đồng',
    category: 'Kế toán tài chính',
    explanation: 'Giá trị còn lại = 1.000 - 400 = 600 triệu đồng.'
  },
  {
    id: '8',
    title: 'Tính số dư đảm phí đơn vị',
    problem: 'Giá bán đơn vị là 100.000đ, biến phí đơn vị là 60.000đ. Tính số dư đảm phí đơn vị.',
    correctAnswer: '40000',
    unit: 'đồng',
    category: 'Kế toán quản trị',
    explanation: 'Số dư đảm phí đơn vị = 100.000 - 60.000 = 40.000đ.'
  },
  {
    id: '9',
    title: 'Tính hệ số nợ',
    problem: 'Tổng nợ phải trả là 400 triệu, Tổng tài sản là 1 tỷ. Tính hệ số nợ.',
    correctAnswer: '0.4',
    unit: 'lần',
    category: 'Phân tích tài chính',
    explanation: 'Hệ số nợ = 400 / 1.000 = 0.4 lần.'
  },
  {
    id: '10',
    title: 'Tính ROS',
    problem: 'Lợi nhuận sau thuế là 150 triệu, Doanh thu thuần là 1.500 triệu. Tính ROS (%).',
    correctAnswer: '10',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'ROS = (150 / 1.500) * 100% = 10%.'
  },
  {
    id: '11',
    title: 'Tính vòng quay hàng tồn kho',
    problem: 'Giá vốn hàng bán là 1.200 triệu, Hàng tồn kho bình quân là 300 triệu. Tính vòng quay HTK.',
    correctAnswer: '4',
    unit: 'vòng',
    category: 'Phân tích tài chính',
    explanation: 'Vòng quay HTK = 1.200 / 300 = 4 vòng.'
  },
  {
    id: '12',
    title: 'Tính EPS',
    problem: 'Lợi nhuận sau thuế là 1 tỷ, không có cổ tức ưu đãi. Số lượng cổ phiếu phổ thông là 500.000 CP. Tính EPS.',
    correctAnswer: '2000',
    unit: 'đồng/CP',
    category: 'Phân tích tài chính',
    explanation: 'EPS = 1.000.000.000 / 500.000 = 2.000đ/CP.'
  },
  {
    id: '13',
    title: 'Tính đòn bẩy hoạt động (DOL)',
    problem: 'Số dư đảm phí là 500 triệu, EBIT là 250 triệu. Tính DOL.',
    correctAnswer: '2',
    unit: 'lần',
    category: 'Kế toán quản trị',
    explanation: 'DOL = 500 / 250 = 2 lần.'
  },
  {
    id: '14',
    title: 'Tính đòn bẩy tài chính (DFL)',
    problem: 'EBIT là 400 triệu, Chi phí lãi vay là 100 triệu. Tính DFL.',
    correctAnswer: '1.33',
    unit: 'lần',
    category: 'Kế toán quản trị',
    explanation: 'DFL = 400 / (400 - 100) = 1.33 lần.'
  },
  {
    id: '15',
    title: 'Tính thuế TNDN',
    problem: 'Thu nhập tính thuế là 500 triệu, thuế suất 20%. Tính thuế TNDN.',
    correctAnswer: '100',
    unit: 'triệu đồng',
    category: 'Thuế',
    explanation: 'Thuế TNDN = 500 * 20% = 100 triệu đồng.'
  },
  {
    id: '16',
    title: 'Tính giá thành đơn vị',
    problem: 'Tổng chi phí sản xuất là 900 triệu, sản xuất được 3.000 sản phẩm. Tính giá thành đơn vị.',
    correctAnswer: '300000',
    unit: 'đồng',
    category: 'Kế toán tài chính',
    explanation: 'Giá thành đơn vị = 900.000.000 / 3.000 = 300.000đ.'
  },
  {
    id: '17',
    title: 'Tính tỷ suất cổ tức',
    problem: 'Cổ tức mỗi cổ phiếu là 2.000đ, giá thị trường cổ phiếu là 40.000đ. Tính tỷ suất cổ tức (%).',
    correctAnswer: '5',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'Tỷ suất cổ tức = (2.000 / 40.000) * 100% = 5%.'
  },
  {
    id: '18',
    title: 'Tính NPV',
    problem: 'Giá trị hiện tại của dòng tiền là 1.200 triệu, vốn đầu tư ban đầu là 1.000 triệu. Tính NPV.',
    correctAnswer: '200',
    unit: 'triệu đồng',
    category: 'Phân tích tài chính',
    explanation: 'NPV = 1.200 - 1.000 = 200 triệu đồng.'
  },
  {
    id: '19',
    title: 'Tính thuế GTGT phải nộp',
    problem: 'Doanh thu chưa thuế là 1 tỷ đồng, thuế suất 10%. Thuế GTGT đầu vào được khấu trừ là 80 triệu đồng. Tính số thuế GTGT phải nộp.',
    correctAnswer: '20',
    unit: 'triệu đồng',
    category: 'Thuế',
    explanation: 'Thuế đầu ra = 1.000 * 10% = 100 triệu. Thuế phải nộp = 100 - 80 = 20 triệu đồng.'
  },
  {
    id: '20',
    title: 'Tính lợi nhuận gộp',
    problem: 'Doanh revenue thuần là 2 tỷ đồng, giá vốn hàng bán là 1.4 tỷ đồng. Tính lợi nhuận gộp.',
    correctAnswer: '600',
    unit: 'triệu đồng',
    category: 'Phân tích tài chính',
    explanation: 'Lợi nhuận gộp = 2.000 - 1.400 = 600 triệu đồng.'
  },
  {
    id: '21',
    title: 'Tính hệ số thanh toán tổng quát',
    problem: 'Tổng tài sản là 5 tỷ đồng, Tổng nợ phải trả là 2 tỷ đồng. Tính hệ số thanh toán tổng quát.',
    correctAnswer: '2.5',
    unit: 'lần',
    category: 'Phân tích tài chính',
    explanation: 'Hệ số TTTQ = 5 / 2 = 2.5 lần.'
  },
  {
    id: '22',
    title: 'Tính tỷ lệ nợ dài hạn',
    problem: 'Nợ dài hạn là 1.5 tỷ đồng, Tổng tài sản là 6 tỷ đồng. Tính tỷ lệ nợ dài hạn (%).',
    correctAnswer: '25',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'Tỷ lệ nợ dài hạn = (1.5 / 6) * 100% = 25%.'
  },
  {
    id: '23',
    title: 'Tính vòng quay vốn chủ sở hữu',
    problem: 'Doanh thu thuần là 4 tỷ đồng, Vốn chủ sở hữu bình quân là 2 tỷ đồng. Tính vòng quay VCSH.',
    correctAnswer: '2',
    unit: 'vòng',
    category: 'Phân tích tài chính',
    explanation: 'Vòng quay VCSH = 4 / 2 = 2 vòng.'
  },
  {
    id: '24',
    title: 'Tính ROI',
    problem: 'Lợi nhuận thu được là 150 triệu, Vốn đầu tư ban đầu là 100 triệu. Tính ROI (%).',
    correctAnswer: '50',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'ROI = ((150 - 100) / 100) * 100% = 50%.'
  },
  {
    id: '25',
    title: 'Tính giá trị hiện tại (PV)',
    problem: 'Giá trị tương lai (FV) sau 1 năm là 110 triệu, lãi suất r = 10%/năm. Tính PV.',
    correctAnswer: '100',
    unit: 'triệu đồng',
    category: 'Phân tích tài chính',
    explanation: 'PV = 110 / (1 + 0.1)^1 = 100 triệu đồng.'
  },
  {
    id: '26',
    title: 'Tính giá trị tương lai (FV)',
    problem: 'Giá trị hiện tại (PV) là 200 triệu, lãi suất r = 5%/năm. Tính FV sau 1 năm.',
    correctAnswer: '210',
    unit: 'triệu đồng',
    category: 'Phân tích tài chính',
    explanation: 'FV = 200 * (1 + 0.05)^1 = 210 triệu đồng.'
  },
  {
    id: '27',
    title: 'Tính hệ số tự chủ tài chính',
    problem: 'Vốn chủ sở hữu là 3 tỷ đồng, Tổng nguồn vốn là 5 tỷ đồng. Tính hệ số tự chủ tài chính.',
    correctAnswer: '0.6',
    unit: 'lần',
    category: 'Phân tích tài chính',
    explanation: 'Hệ số tự chủ = 3 / 5 = 0.6 lần.'
  },
  {
    id: '28',
    title: 'Tính tỷ lệ chi phí bán hàng',
    problem: 'Chi phí bán hàng là 50 triệu, Doanh thu thuần là 1 tỷ đồng. Tính tỷ lệ chi phí bán hàng (%).',
    correctAnswer: '5',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'Tỷ lệ CPBH = (50 / 1.000) * 100% = 5%.'
  },
  {
    id: '29',
    title: 'Tính tỷ lệ tăng trưởng doanh thu',
    problem: 'Doanh thu kỳ này là 1.2 tỷ, doanh thu kỳ trước là 1 tỷ. Tính tỷ lệ tăng trưởng doanh thu (%).',
    correctAnswer: '20',
    unit: '%',
    category: 'Phân tích tài chính',
    explanation: 'Tăng trưởng DT = ((1.2 - 1) / 1) * 100% = 20%.'
  },
  {
    id: '30',
    title: 'Tính hệ số khả năng chi trả lãi vay',
    problem: 'EBIT là 600 triệu, Chi phí lãi vay là 150 triệu. Tính hệ số trả lãi.',
    correctAnswer: '4',
    unit: 'lần',
    category: 'Phân tích tài chính',
    explanation: 'Hệ số trả lãi = 600 / 150 = 4 lần.'
  }
];

export default function PracticeMode() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = PRACTICE_QUESTIONS[currentIndex];

  const handleSubmit = () => {
    const correct = userAnswer.trim() === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PRACTICE_QUESTIONS.length);
    setUserAnswer('');
    setIsSubmitted(false);
    setShowExplanation(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-bottom border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Calculator size={18} className="text-blue-600" />
            <span className="text-sm font-bold text-slate-700">{currentQuestion.title}</span>
          </div>
          <span className="text-[10px] font-bold px-2 py-1 bg-blue-100 text-blue-700 rounded-full uppercase">
            {currentQuestion.category}
          </span>
        </div>

        <div className="p-8">
          <p className="text-lg text-slate-800 font-medium leading-relaxed mb-8">
            {currentQuestion.problem}
          </p>

          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={isSubmitted}
                placeholder="Nhập kết quả số..."
                className={cn(
                  "w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-xl font-bold transition-all outline-none",
                  isSubmitted 
                    ? isCorrect 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                      : "border-red-500 bg-red-50 text-red-700"
                    : "border-slate-100 focus:border-blue-500 focus:bg-white"
                )}
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                {currentQuestion.unit}
              </div>
            </div>

            {!isSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={!userAnswer}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
              >
                Kiểm tra kết quả
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExplanation(!showExplanation)}
                  className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <Lightbulb size={18} />
                  {showExplanation ? "Ẩn lời giải" : "Xem lời giải"}
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                >
                  Câu tiếp theo
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>

          <AnimatePresence>
            {isSubmitted && showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100"
              >
                <div className="flex items-center gap-2 text-blue-700 mb-2">
                  <CheckCircle2 size={18} />
                  <span className="font-bold text-sm uppercase tracking-wider">Giải thích chi tiết</span>
                </div>
                <p className="text-blue-800 text-sm leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex justify-center gap-8 text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium">Chính xác: {isSubmitted && isCorrect ? "1" : "0"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-xs font-medium">Sai: {isSubmitted && !isCorrect ? "1" : "0"}</span>
        </div>
      </div>
    </div>
  );
}
