"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Edit3,
  Check,
  X,
  Lock,
  LogOut,
} from "lucide-react";

interface DemoOrder {
  id: string;
  customer: string;
  items: string;
  originalTotal: number;
  total: number;
  status: "paid" | "pending" | "shipped";
  note?: string;
}

interface AuthUser {
  id: string;
  email: string;
  full_name?: string;
  role: "guest" | "user" | "admin" | "owner";
}

const SYNTHETIC_ORDERS: DemoOrder[] = [
  {
    id: "ORD-2026-001",
    customer: "สมชาย ใจดี (VIP)",
    items: "ปากกาเจลพรีเมียม x5, สมุดโน้ตปกแข็ง x3",
    originalTotal: 1450,
    total: 1200,
    status: "paid",
    note: "ส่วนลดลูกค้าประจำ -250฿",
  },
  {
    id: "ORD-2026-002",
    customer: "ณัฐชา รักเรียน",
    items: "ชุดเครื่องเขียนเตรียมสอบ x2, ยางลบ x4",
    originalTotal: 680,
    total: 680,
    status: "shipped",
  },
  {
    id: "ORD-2026-003",
    customer: "บริษัท เอบีซี จำกัด (B2B)",
    items: "สมุดโน้ต Pocket x50, ปากกาลูกลื่น x100",
    originalTotal: 8500,
    total: 7200,
    status: "paid",
    note: "ราคาพิเศษสั่งซื้อจำนวนมาก",
  },
  {
    id: "ORD-2026-004",
    customer: "กิตติศักดิ์ มั่นคง",
    items: "หนังสือสรุปคณิตศาสตร์ x1, ไม้บรรทัดเหล็ก x2",
    originalTotal: 420,
    total: 420,
    status: "pending",
  },
];

const TEST_ACCOUNTS = [
  { label: "Owner", email: "owner@kabshop.com", role: "owner" as const },
  { label: "Admin", email: "admin@kabshop.com", role: "admin" as const },
  { label: "User", email: "user@kabshop.com", role: "user" as const },
  { label: "Guest", email: "guest@kabshop.com", role: "guest" as const },
];

export default function OwnerDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState("owner@kabshop.com");
  const [password, setPassword] = useState("123456");
  const [authError, setAuthError] = useState("");

  const [orders, setOrders] = useState<DemoOrder[]>(SYNTHETIC_ORDERS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTotal, setEditTotal] = useState<string>("");
  const [editNote, setEditNote] = useState<string>("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:7860";

  useEffect(() => {
    const token = localStorage.getItem("kabshop_token");
    const savedUser = localStorage.getItem("kabshop_user");
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    fetch(`${apiUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setUser(data);
        else if (savedUser) setUser(JSON.parse(savedUser));
      })
      .catch(() => {
        if (savedUser) setUser(JSON.parse(savedUser));
      })
      .finally(() => setCheckingAuth(false));
  }, [apiUrl]);

  const handleLogin = async (loginEmail: string, loginPass: string, fallbackRole?: AuthUser["role"]) => {
    setAuthError("");
    try {
      const res = await fetch(`${apiUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setAuthError(err.detail || "เข้าสู่ระบบไม่สำเร็จ");
        return;
      }
      const data = await res.json();
      localStorage.setItem("kabshop_token", data.access_token);
      localStorage.setItem("kabshop_user", JSON.stringify(data.user));
      setUser(data.user);
    } catch {
      // Fallback for offline UI demo if backend is not running
      if (fallbackRole) {
        const demoUser: AuthUser = { id: "demo", email: loginEmail, role: fallbackRole };
        localStorage.setItem("kabshop_token", "demo-token");
        localStorage.setItem("kabshop_user", JSON.stringify(demoUser));
        setUser(demoUser);
      } else {
        setAuthError("ไม่สามารถเชื่อมต่อ Backend ได้");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("kabshop_token");
    localStorage.removeItem("kabshop_user");
    setUser(null);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen text-amber-200 flex items-center justify-center">
        กำลังตรวจสอบสิทธิ์การเข้าถึง...
      </div>
    );
  }

  // Auth Guard: Only "owner" is allowed
  if (!user || user.role !== "owner") {
    return (
      <div className="min-h-screen text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-black/55 backdrop-blur-md border border-amber-400/30 rounded-2xl p-8 space-y-6 shadow-2xl">
          <div className="flex items-center gap-3 text-amber-300">
            <Lock className="w-6 h-6" />
            <h1 className="text-xl font-bold">Owner Exclusive Only</h1>
          </div>

          {user && user.role !== "owner" ? (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm space-y-2">
              <p className="font-semibold">ไม่มีสิทธิ์เข้าถึงหน้านี้ (403 Forbidden)</p>
              <p>
                คุณกำลังเข้าสู่ระบบด้วยสิทธิ์ <span className="font-mono uppercase">{user.role}</span> ({user.email}) ซึ่งไม่สามารถเข้าถึงข้อมูลลับของเจ้าของกิจการได้
              </p>
              <button
                onClick={handleLogout}
                className="mt-2 inline-flex items-center gap-1.5 text-xs underline text-rose-200"
              >
                <LogOut className="w-3.5 h-3.5" /> ออกจากระบบเพื่อเปลี่ยนบัญชี
              </button>
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              กรุณาเข้าสู่ระบบด้วยบัญชี <strong>Owner</strong> เพื่อเข้าถึงศูนย์ควบคุมเจ้าของกิจการ
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin(email, password);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-amber-200/80 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/60 border border-amber-400/30 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-amber-200/80 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/60 border border-amber-400/30 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                required
              />
            </div>
            {authError && <p className="text-xs text-rose-400">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-semibold text-sm transition shadow-lg"
            >
              เข้าสู่ระบบ
            </button>
          </form>

          <div className="border-t border-amber-400/20 pt-4">
            <p className="text-xs text-white/70 mb-2">บัญชีทดสอบด่วน (รหัสผ่าน: 123456):</p>
            <div className="grid grid-cols-2 gap-2">
              {TEST_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => handleLogin(acc.email, "123456", acc.role)}
                  className="px-3 py-2 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/70 border border-amber-400/20 text-xs text-left transition"
                >
                  <div className="font-semibold text-amber-300">{acc.label}</div>
                  <div className="text-[11px] text-white/60 truncate">{acc.email}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const paidOrders = orders.filter((o) => o.status === "paid").length;

  const startEdit = (order: DemoOrder) => {
    setEditingId(order.id);
    setEditTotal(String(order.total));
    setEditNote(order.note || "");
  };

  const saveEdit = async (orderId: string) => {
    const newTotal = parseFloat(editTotal);
    if (isNaN(newTotal) || newTotal < 0) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, total: newTotal, note: editNote || undefined } : o
      )
    );
    setEditingId(null);

    const token = localStorage.getItem("kabshop_token");
    if (token && token !== "demo-token") {
      try {
        await fetch(`${apiUrl}/api/owner/orders/${orderId}/total`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ total: newTotal }),
        });
      } catch {
        // Keep local state updated in demo fallback
      }
    }
  };

  return (
    <div className="min-h-screen text-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-amber-400/20 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-300 text-sm font-medium mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>OWNER EXCLUSIVE ACCESS</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              ศูนย์ควบคุมเจ้าของกิจการ (Owner Dashboard)
            </h1>
            <p className="text-white/70 text-sm mt-1">
              เข้าสู่ระบบในชื่อ: {user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/50 hover:bg-black/70 border border-amber-400/30 text-xs font-medium text-amber-200 self-start transition"
          >
            <LogOut className="w-4 h-4" />
            ออกจากระบบ / สลับบัญชี
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-black/50 backdrop-blur-md border border-amber-400/30 rounded-2xl p-6">
            <div className="flex items-center justify-between text-white/70 text-sm">
              <span>ยอดขายรวมสุทธิ</span>
              <DollarSign className="w-5 h-5 text-amber-300" />
            </div>
            <div className="text-3xl font-bold mt-2 text-amber-300">
              ฿{totalRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-white/50 mt-1">อัปเดตแบบ Real-time เมื่อแก้ไขยอด</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-amber-400/30 rounded-2xl p-6">
            <div className="flex items-center justify-between text-white/70 text-sm">
              <span>จำนวนออเดอร์ทั้งหมด</span>
              <ShoppingBag className="w-5 h-5 text-emerald-300" />
            </div>
            <div className="text-3xl font-bold mt-2 text-white">{orders.length}</div>
            <p className="text-xs text-white/50 mt-1">รวมทุกสถานะในระบบ</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-amber-400/30 rounded-2xl p-6">
            <div className="flex items-center justify-between text-white/70 text-sm">
              <span>ออเดอร์ที่ชำระเงินแล้ว</span>
              <TrendingUp className="w-5 h-5 text-amber-300" />
            </div>
            <div className="text-3xl font-bold mt-2 text-white">{paidOrders}</div>
            <p className="text-xs text-white/50 mt-1">พร้อมจัดส่ง / ตรวจสอบแล้ว</p>
          </div>
        </div>

        {/* Orders Table with Private Price Override */}
        <div className="bg-black/50 backdrop-blur-md border border-amber-400/30 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-amber-400/20">
            <h2 className="text-lg font-semibold text-amber-200">
              จัดการยอดซื้อขายและโปรโมชั่นส่วนตัว
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/40 text-amber-200/70 text-xs uppercase">
                  <th className="py-3.5 px-6">รหัสออเดอร์</th>
                  <th className="py-3.5 px-6">ลูกค้า</th>
                  <th className="py-3.5 px-6">รายการสินค้า</th>
                  <th className="py-3.5 px-6">ยอดสุทธิ (บาท)</th>
                  <th className="py-3.5 px-6">หมายเหตุ / โปรโมชั่น</th>
                  <th className="py-3.5 px-6 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {orders.map((order) => {
                  const isEditing = editingId === order.id;
                  return (
                    <tr key={order.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-4 px-6 font-mono text-xs text-slate-300">
                        {order.id}
                      </td>
                      <td className="py-4 px-6 font-medium">{order.customer}</td>
                      <td className="py-4 px-6 text-slate-400">{order.items}</td>
                      <td className="py-4 px-6">
                        {isEditing ? (
                          <input
                            type="number"
                            value={editTotal}
                            onChange={(e) => setEditTotal(e.target.value)}
                            className="w-28 bg-slate-950 border border-amber-500/50 rounded-lg px-2.5 py-1 text-sm focus:outline-none"
                          />
                        ) : (
                          <div>
                            <span className="font-semibold text-emerald-400">
                              ฿{order.total.toLocaleString()}
                            </span>
                            {order.total < order.originalTotal && (
                              <span className="ml-2 text-xs line-through text-slate-500">
                                ฿{order.originalTotal.toLocaleString()}
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        {isEditing ? (
                          <input
                            type="text"
                            placeholder="ระบุเหตุผล/โปรโมชั่น..."
                            value={editNote}
                            onChange={(e) => setEditNote(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-sm focus:outline-none"
                          />
                        ) : (
                          <span className="text-xs text-amber-300/90">
                            {order.note || "-"}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right">
                        {isEditing ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => saveEdit(order.id)}
                              className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                              title="บันทึก"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
                              title="ยกเลิก"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEdit(order)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            แก้ไขยอด
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
