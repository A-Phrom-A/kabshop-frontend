'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, ChevronDown, Smile, Bot, ArrowLeft } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { ProductCarousel } from './ProductCarousel';

const STICKERS = [
  { id: 'Wecandoit', url: '/stickers/Wecandoit.png' },
  { id: 'receive', url: '/stickers/receive.png' },
  { id: 'wait', url: '/stickers/wait.png' },
  { id: 'in_progress', url: '/stickers/in%20progress.png' },
  { id: 'stun', url: '/stickers/stun.png' },
  { id: 'cry', url: '/stickers/cry.png' },
  { id: 'dizzy', url: '/stickers/dizzy.png' },
  { id: 'Happy', url: '/stickers/Happy.png' },
  { id: 'hello', url: '/stickers/hello.png' },
  { id: 'sad', url: '/stickers/sad.png' },
  { id: 'sorry', url: '/stickers/sorry.png' },
  { id: 'Thank_you', url: '/stickers/Thank%20you.png' },
];

export function UserChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [selectedRoomType, setSelectedRoomType] = useState<string>('menu');
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [isReceivingAI, setIsReceivingAI] = useState(false);
  const [showStickers, setShowStickers] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem('kabshop_user');
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
      } catch {}
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const sendMessage = async (
    type: 'text' | 'image' | 'video' | 'audio' | 'sticker',
    content: string
  ) => {
    if (type === 'text' && !content.trim()) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender_id: currentUser?.id || 'guest',
      sender_role: 'user',
      message_type: type,
      content,
      created_at: new Date().toISOString(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (type === 'text') setInputText('');
    scrollToBottom();

    if (selectedRoomType === 'ai_recommender') {
      setIsReceivingAI(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:7860';
      const context = updatedMessages.map((m) => ({
        role: m.sender_role === 'ai' ? 'assistant' : 'user',
        content: m.content,
      }));

      try {
        const res = await fetch(`${apiUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            roomType: 'ai_recommender',
            messages: context,
          }),
        });

        let aiText = '⚠️ ขออภัยครับ ไม่สามารถประมวลผลคำตอบได้ในขณะนี้';
        if (res.ok) {
          const data = await res.json();
          aiText = data.reply || '';
          if (Array.isArray(data.productIds) && data.productIds.length > 0) {
            aiText += `\n$$PRODUCT_IDS: ${data.productIds.join(',')}$$`;
          }
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender_id: 'ai',
            sender_role: 'ai',
            message_type: 'text',
            content: aiText,
            created_at: new Date().toISOString(),
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender_id: 'ai',
            sender_role: 'ai',
            message_type: 'text',
            content: '⚠️ ไม่สามารถเชื่อมต่อกับระบบ AI Backend ได้ในขณะนี้ครับ',
            created_at: new Date().toISOString(),
          },
        ]);
      } finally {
        setIsReceivingAI(false);
        scrollToBottom();
      }
    } else if (selectedRoomType === 'support') {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `adm-${Date.now()}`,
            sender_id: 'admin',
            sender_role: 'admin',
            message_type: 'text',
            content: 'ได้รับข้อความของคุณแล้วครับ แอดมินจะติดต่อกลับโดยเร็วที่สุด (สามารถลองใช้ AI Recommender ค้นหาสินค้าได้ทันทีครับ)',
            created_at: new Date().toISOString(),
          },
        ]);
        scrollToBottom();
      }, 500);
    }
  };

  if (pathname.startsWith('/admin')) return null;

  const handleMenuSelect = (type: string) => {
    setSelectedRoomType(type);
    setMessages([]);
  };

  const handleBackToMenu = () => {
    setSelectedRoomType('menu');
    setMessages([]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[350px] h-[550px] max-h-[75vh] glass-dark rounded-2xl border border-white/20 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          {/* Header */}
          <div className="p-4 bg-black/60 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {selectedRoomType !== 'menu' && (
                <button
                  onClick={handleBackToMenu}
                  className="text-white/50 hover:text-white transition-colors mr-1"
                >
                  <ArrowLeft size={18} />
                </button>
              )}
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-black font-bold">
                {selectedRoomType === 'menu' ? 'K' : selectedRoomType === 'support' ? 'H' : <Bot size={18} />}
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">
                  {selectedRoomType === 'menu'
                    ? 'KabShop Support'
                    : selectedRoomType === 'support'
                    ? 'Talk to Admin'
                    : 'AI Recommender (RAG)'}
                </h3>
                <p className="text-[10px] text-green-400 font-medium">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/50 hover:text-white transition-colors"
            >
              <ChevronDown size={20} />
            </button>
          </div>

          {/* MENU VIEW */}
          {selectedRoomType === 'menu' && (
            <div className="flex-1 flex flex-col p-6 items-center justify-center gap-4 bg-gradient-to-b from-black/20 to-transparent">
              <div className="text-center mb-4">
                <MessageSquare className="w-12 h-12 text-gold mx-auto mb-2 opacity-50" />
                <h2 className="text-white font-bold text-lg">How can we help?</h2>
                <p className="text-white/50 text-xs mt-1">Select an option below to get started</p>
              </div>

              <button
                onClick={() => handleMenuSelect('ai_recommender')}
                className="w-full bg-white/5 hover:bg-white/10 border border-gold/30 p-4 rounded-xl flex items-center gap-4 text-left transition-all hover:scale-105"
              >
                <div className="bg-gold/20 text-gold p-2 rounded-lg">
                  <Bot size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">AI Recommender (RAG)</p>
                  <p className="text-white/40 text-xs">ค้นหาและแนะนำสินค้าตามความต้องการ</p>
                </div>
              </button>

              <button
                onClick={() => handleMenuSelect('support')}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-xl flex items-center gap-4 text-left transition-all hover:scale-105"
              >
                <div className="bg-blue-500/20 text-blue-400 p-2 rounded-lg">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Talk to Admin</p>
                  <p className="text-white/40 text-xs">ติดต่อสอบถามแอดมินร้านโดยตรง</p>
                </div>
              </button>
            </div>
          )}

          {/* CHAT VIEW */}
          {selectedRoomType !== 'menu' && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center text-white/50 text-sm mt-10 px-4">
                    {selectedRoomType === 'ai_recommender'
                      ? 'ลองพิมพ์ถามได้เลย เช่น "อยากได้ปากกาเขียนลื่นๆ" หรือ "แนะนำสมุดโน้ตไว้จดเลคเชอร์"'
                      : 'พิมพ์ข้อความหรือส่งสติกเกอร์เพื่อเริ่มคุยกับแอดมิน'}
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.sender_role === 'user';
                    let displayContent = msg.content || '';
                    let productIds: string[] = [];

                    if (msg.message_type === 'text' || !msg.message_type) {
                      const productMatch = displayContent.match(/\$\$PRODUCT_IDS:\s*([a-zA-Z0-9\-_,]+)\$\$/);
                      if (productMatch) {
                        productIds = productMatch[1].split(',').filter(Boolean);
                        displayContent = displayContent.replace(productMatch[0], '').trim();
                      }
                    }

                    return (
                      <div key={msg.id} className={`flex flex-col gap-1 ${isMine ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[85%] rounded-2xl px-3 py-2 ${
                            isMine
                              ? 'bg-gold text-black rounded-tr-sm'
                              : 'bg-white/10 border border-white/10 text-white rounded-tl-sm'
                          }`}
                        >
                          {!isMine && msg.sender_role === 'admin' && (
                            <p className="text-[10px] font-bold text-gold/80 mb-1">Admin</p>
                          )}
                          {msg.message_type === 'sticker' ? (
                            <img src={msg.content} alt="สติกเกอร์" className="w-24 h-24 object-contain" />
                          ) : (
                            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{displayContent}</p>
                          )}
                          <p className={`text-[10px] text-right mt-1 ${isMine ? 'text-black/60' : 'text-white/40'}`}>
                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>

                        {productIds.length > 0 && !isMine && (
                          <div className="w-full max-w-[320px]">
                            <ProductCarousel ids={productIds} />
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                {isReceivingAI && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl p-3 bg-black/60 border border-white/10 rounded-tl-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="relative p-3 bg-black/40 border-t border-white/10">
                {selectedRoomType === 'support' && showStickers && (
                  <div className="absolute bottom-full left-0 mb-2 w-[320px] bg-neutral-900 border border-white/20 rounded-xl p-3 shadow-2xl z-50">
                    <div className="flex justify-between items-center mb-2 px-1">
                      <span className="text-xs font-bold text-white/50 uppercase tracking-wider">Stickers</span>
                      <button onClick={() => setShowStickers(false)} className="text-white/40 hover:text-white">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2 max-h-[200px] overflow-y-auto p-1 custom-scrollbar">
                      {STICKERS.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => {
                            sendMessage('sticker', s.url);
                            setShowStickers(false);
                          }}
                          className="hover:scale-110 hover:bg-white/5 transition-all p-2 rounded-lg flex items-center justify-center"
                        >
                          <img src={s.url} alt={s.id} className="w-16 h-16 object-contain" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center bg-black/40 border border-white/10 rounded-xl overflow-hidden focus-within:border-gold transition-colors">
                  {selectedRoomType === 'support' && (
                    <button
                      onClick={() => setShowStickers(!showStickers)}
                      className={`p-2.5 ml-1 rounded-full transition-colors ${
                        showStickers ? 'text-gold bg-white/10' : 'text-white/50 hover:text-gold'
                      }`}
                      title="ส่งสติกเกอร์"
                    >
                      <Smile size={18} />
                    </button>
                  )}
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') sendMessage('text', inputText);
                    }}
                    disabled={isReceivingAI}
                    placeholder="พิมพ์ข้อความ..."
                    className="flex-1 bg-transparent px-3 py-3 text-sm outline-none w-full text-white placeholder-white/40"
                  />
                  <button
                    onClick={() => sendMessage('text', inputText)}
                    disabled={!inputText.trim() || isReceivingAI}
                    className="px-4 text-gold hover:bg-white/5 disabled:opacity-50 transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Bubble Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-110 transition-transform ${
          isOpen ? 'bg-black border border-white/20 text-white' : 'bg-gold text-black'
        }`}
        aria-label="Toggle chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}
