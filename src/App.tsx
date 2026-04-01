import React, { useState } from 'react';
import { Book, MessageSquare, GraduationCap, Calculator, Menu, X, ChevronRight, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AccountingChat from './components/AccountingChat';
import FormulaLibrary from './components/FormulaLibrary';
import QuizMode from './components/QuizMode';
import ExampleExercises from './components/ExampleExercises';
import PracticeMode from './components/PracticeMode';
import { cn } from './lib/utils';

type Tab = 'chat' | 'library' | 'quiz' | 'exercises' | 'practice';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const tabs = [
    { id: 'chat', label: 'AI Trợ Lý', icon: MessageSquare, color: 'bg-blue-500' },
    { id: 'library', label: 'Thư Viện Công Thức', icon: Calculator, color: 'bg-indigo-500' },
    { id: 'exercises', label: 'Bài Tập Ví Dụ', icon: Book, color: 'bg-orange-500' },
    { id: 'practice', label: 'Luyện Tính Toán', icon: PenTool, color: 'bg-pink-500' },
    { id: 'quiz', label: 'Ôn Luyện Quiz', icon: GraduationCap, color: 'bg-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Book className="text-white" size={20} />
          </div>
          <span className="font-bold text-slate-800">AccounTech AI</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-blue-600 p-2 rounded-xl">
              <Book size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">AccounTech AI</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Accounting Assistant</p>
            </div>
          </div>

          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as Tab);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                  activeTab === tab.id 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                )}
              >
                <tab.icon size={18} className={cn(
                  "transition-colors",
                  activeTab === tab.id ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                )} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="active-pill" className="ml-auto">
                    <ChevronRight size={14} />
                  </motion.div>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
            <p className="text-[10px] text-slate-500 uppercase font-bold mb-2">Trạng thái hệ thống</p>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Gemini 3.0 Flash Ready
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <header className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              {tabs.find(t => t.id === activeTab)?.label}
            </h2>
            <p className="text-slate-500 mt-1">
              {activeTab === 'chat' && "Hỏi đáp nghiệp vụ, định khoản và giải bài tập kế toán cùng AI."}
              {activeTab === 'library' && "Tra cứu nhanh các công thức và chuẩn mực kế toán quan trọng."}
              {activeTab === 'quiz' && "Kiểm tra kiến thức và ôn luyện cho các kỳ thi kế toán."}
              {activeTab === 'exercises' && "Các bài tập mẫu có lời giải chi tiết giúp bạn nắm vững nghiệp vụ."}
              {activeTab === 'practice' && "Thực hành tính toán các chỉ số tài chính và bài tập số liệu."}
            </p>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'chat' && <AccountingChat />}
              {activeTab === 'library' && <FormulaLibrary />}
              {activeTab === 'quiz' && <QuizMode />}
              {activeTab === 'exercises' && <ExampleExercises />}
              {activeTab === 'practice' && <PracticeMode />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
