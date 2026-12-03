'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, X, LogIn, UserPlus } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export function AuthPromptModal() {
  const authPromptOpen = useCartStore((s) => s.authPromptOpen);
  const closeAuthPrompt = useCartStore((s) => s.closeAuthPrompt);

  if (!authPromptOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative max-w-md w-full bg-emerald-950/90 border border-amber-400/40 rounded-2xl p-6 shadow-2xl text-white space-y-5">
        <button
          onClick={closeAuthPrompt}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 text-amber-300">
          <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">กรุณาเข้าสู่ระบบก่อน</h3>
            <p className="text-xs text-amber-200/80">Guest Mode — สำหรับดูสินค้าเท่านั้น</p>
          </div>
        </div>

        <p className="text-sm text-white/80 leading-relaxed">
          คุณกำลังใช้งานในโหมดผู้เยี่ยมชม (Guest) กรุณา <strong>Login</strong> หรือ <strong>Register</strong> ก่อนเพื่อเพิ่มสินค้าลงตะกร้าและทำรายการชำระเงิน
        </p>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link
            href="/auth/login"
            onClick={closeAuthPrompt}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-semibold text-sm transition shadow-lg"
          >
            <LogIn className="w-4 h-4" />
            เข้าสู่ระบบ
          </Link>
          <Link
            href="/auth/register"
            onClick={closeAuthPrompt}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-black/50 hover:bg-black/70 border border-amber-400/30 text-amber-200 font-semibold text-sm transition"
          >
            <UserPlus className="w-4 h-4" />
            สมัครสมาชิก
          </Link>
        </div>
      </div>
    </div>
  );
}
