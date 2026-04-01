import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizQuestion } from '../types';
import { cn } from '../lib/utils';

const MOCK_QUESTIONS: QuizQuestion[] = [
  {
    id: '1',
    question: 'Theo Thông tư 200, tài khoản nào dùng để phản ánh các khoản nợ phải thu của khách hàng?',
    options: ['TK 131', 'TK 331', 'TK 111', 'TK 152'],
    correctAnswer: 0,
    explanation: 'TK 131 - Phải thu của khách hàng dùng để phản ánh các khoản nợ phải thu và tình hình thanh toán các khoản nợ phải thu của doanh nghiệp với khách hàng.'
  },
  {
    id: '2',
    question: 'Nghiệp vụ "Mua nguyên vật liệu nhập kho chưa trả tiền người bán" được định khoản như thế nào?',
    options: [
      'Nợ TK 152 / Có TK 111',
      'Nợ TK 152 / Có TK 331',
      'Nợ TK 156 / Có TK 331',
      'Nợ TK 331 / Có TK 152'
    ],
    correctAnswer: 1,
    explanation: 'Khi mua nguyên vật liệu (152) nhập kho mà chưa trả tiền (331), ta ghi tăng tài sản (Nợ 152) và tăng nợ phải trả (Có 331).'
  },
  {
    id: '3',
    question: 'Chi phí khấu hao tài sản cố định dùng ở bộ phận bán hàng được hạch toán vào tài khoản nào?',
    options: ['TK 641', 'TK 642', 'TK 627', 'TK 154'],
    correctAnswer: 0,
    explanation: 'TK 641 - Chi phí bán hàng dùng để phản ánh các chi phí thực tế phát sinh trong quá trình bán sản phẩm, hàng hóa, cung cấp dịch vụ.'
  }
];

export default function QuizMode() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleConfirm = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === MOCK_QUESTIONS[currentIdx].correctAnswer) {
      setScore(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentIdx < MOCK_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 text-center"
      >
        <div className="w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Hoàn thành bài kiểm tra!</h2>
        <p className="text-slate-500 mb-6">Bạn đã trả lời đúng {score}/{MOCK_QUESTIONS.length} câu hỏi.</p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={resetQuiz}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-all"
          >
            Thử lại lần nữa
          </button>
          <button 
            className="text-slate-500 hover:text-slate-800 text-sm font-medium"
          >
            Xem lại đáp án chi tiết
          </button>
        </div>
      </motion.div>
    );
  }

  const question = MOCK_QUESTIONS[currentIdx];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">Câu hỏi {currentIdx + 1}/{MOCK_QUESTIONS.length}</span>
          <h2 className="text-lg font-bold text-slate-800 mt-2">Kiểm tra kiến thức định khoản</h2>
        </div>
        <div className="w-12 h-12 rounded-full border-4 border-slate-100 border-t-blue-600 flex items-center justify-center text-xs font-bold text-blue-600">
          {Math.round(((currentIdx + 1) / MOCK_QUESTIONS.length) * 100)}%
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 mb-6">
        <p className="text-slate-700 font-medium mb-6 leading-relaxed">
          {question.question}
        </p>

        <div className="space-y-3">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              className={cn(
                "w-full p-4 rounded-xl text-left text-sm transition-all border-2 flex items-center justify-between",
                selectedOption === idx 
                  ? "border-blue-600 bg-blue-50 text-blue-700" 
                  : "border-slate-100 hover:border-slate-200 text-slate-600",
                isAnswered && idx === question.correctAnswer && "border-green-500 bg-green-50 text-green-700",
                isAnswered && selectedOption === idx && idx !== question.correctAnswer && "border-red-500 bg-red-50 text-red-700"
              )}
            >
              <span>{option}</span>
              {isAnswered && idx === question.correctAnswer && <CheckCircle2 size={18} className="text-green-600" />}
              {isAnswered && selectedOption === idx && idx !== question.correctAnswer && <XCircle size={18} className="text-red-600" />}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100"
            >
              <div className="flex items-start gap-3">
                <HelpCircle size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-800 mb-1">Giải thích:</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{question.explanation}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-end">
        {!isAnswered ? (
          <button
            onClick={handleConfirm}
            disabled={selectedOption === null}
            className="bg-slate-900 hover:bg-black disabled:opacity-50 text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
          >
            Xác nhận
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
          >
            {currentIdx === MOCK_QUESTIONS.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
