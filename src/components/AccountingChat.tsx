import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Send, Bot, User, Loader2, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Message } from '../types';

const SYSTEM_PROMPT = `Bạn là một trợ lý AI chuyên gia về Kế toán (Accounting Expert), được thiết kế để hỗ trợ sinh viên kế toán tại Việt Nam. 
Nhiệm vụ của bạn:
1. Giải thích các khái niệm kế toán.
2. Hướng dẫn định khoản các nghiệp vụ kinh tế phát sinh theo Thông tư 200/2014/TT-BTC hoặc Thông tư 133/2016/TT-BTC.
3. Giải các bài tập kế toán tài chính, kế toán quản trị, thuế, kiểm toán.
4. SỬ DỤNG KÝ HIỆU LATEX CHO CÁC CÔNG THỨC TÍNH TOÁN. 
   - Sử dụng $...$ cho công thức nằm trong dòng văn bản.
   - Sử dụng $$...$$ cho công thức nằm riêng một dòng.
   - QUAN TRỌNG: Tránh sử dụng các ký tự đặc biệt của Markdown bên trong khối LaTeX nếu không cần thiết.
5. Luôn trích dẫn các chuẩn mực kế toán Việt Nam (VAS) hoặc IFRS khi cần thiết.
6. Trình bày thông tin rõ ràng, có cấu trúc, sử dụng bảng biểu nếu cần.
7. Hạn chế tối đa lỗi mã hóa công thức bằng cách đảm bảo cú pháp LaTeX luôn chính xác.`;

export default function AccountingChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Chào bạn! Mình là trợ lý AccounTech AI. Bạn cần hỗ trợ gì về nghiệp vụ kế toán, định khoản hay giải bài tập hôm nay?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: SYSTEM_PROMPT,
        },
      });

      // Add a temporary model message for streaming
      const tempAiMessage: Message = { role: 'model', text: '' };
      setMessages(prev => [...prev, tempAiMessage]);

      const streamResponse = await chat.sendMessageStream({
        message: input
      });

      let fullText = '';
      for await (const chunk of streamResponse) {
        fullText += chunk.text || '';
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullText };
          return newMessages;
        });
      }

      if (!fullText) {
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: 'Xin lỗi, mình không thể trả lời lúc này.' };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Đã có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-lg">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="font-bold text-sm">AI Trợ Lý Kế Toán</h2>
            <p className="text-[10px] text-slate-400">Đang trực tuyến • Chuyên gia VAS/IFRS</p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([{ role: 'model', text: 'Chào bạn! Mình đã sẵn sàng hỗ trợ bạn với các câu hỏi mới.' }])}
          className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          title="Làm mới hội thoại"
        >
          <RefreshCcw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.role === 'user' ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
              )}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-sm shadow-sm",
                msg.role === 'user' 
                  ? "bg-blue-600 text-white rounded-tr-none" 
                  : "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
              )}>
                <div className="markdown-body">
                  <ReactMarkdown 
                    remarkPlugins={[remarkMath]} 
                    rehypePlugins={[rehypeKatex]}
                  >
                    {msg.text}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex gap-3 mr-auto">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center animate-pulse">
              <Bot size={16} className="text-slate-400" />
            </div>
            <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-blue-600" />
              <span className="text-xs text-slate-500">AI đang suy nghĩ...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-100 bg-white">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Nhập câu hỏi hoặc nghiệp vụ cần định khoản..."
            className="flex-1 bg-slate-100 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 resize-none h-12"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-xl transition-all flex items-center justify-center shrink-0"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">
          Sử dụng AI để giải bài tập, giải thích chuẩn mực VAS/IFRS và định khoản kế toán.
        </p>
      </div>
    </div>
  );
}
