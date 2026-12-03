"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, TrendingUp, DollarSign, ShoppingBag, Edit3, Check, X } from "lucide-react";

interface DemoOrder {
  id: string;
  customer: string;
  items: string;
  originalTotal: number;
  total: number;
  status: "paid" | "pending" | "shipped";
  note?: string;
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

export default function OwnerDashboardPage() {
  const [orders, setOrders] = useState<DemoOrder[]>(SYNTHETIC_ORDERS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTotal, setEditTotal] = useState<string>("");
  const [editNote, setEditNote] = useState<string>("");
  const [isDemoMode, setIsDemoMode] = useState(true);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return;

    fetch(`${apiUrl}/api/owner/analytics`)
      .then((res) => {
        if (res.ok) setIsDemoMode(false);
      })
      .catch(() => setIsDemoMode(true));
  }, []);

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

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl && !isDemoMode) {
      try {
        await fetch(`${apiUrl}/api/owner/orders/${orderId}/total`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ total: newTotal }),
        });
      } catch {
        // Keep local state updated in demo fallback
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-sm font-medium mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>OWNER EXCLUSIVE ACCESS</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              ศูนย์ควบคุมเจ้าของกิจการ (Owner Dashboard)
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              ดูข้อมูลยอดขายลับเฉพาะ และปรับแต่งยอดซื้อขาย/ส่วนลดพิเศษให้ลูกค้าเป็นการส่วนตัว
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30 self-start">
            {isDemoMode ? "Demo Mode (Synthetic Data)" : "Connected to Backend"}
          </span>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>ยอดขายรวมสุทธิ</span>
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold mt-2 text-emerald-400">
              ฿{totalRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-slate-500 mt-1">อัปเดตแบบ Real-time เมื่อแก้ไขยอด</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>จำนวนออเดอร์ทั้งหมด</span>
              <ShoppingBag className="w-5 h-5 text-sky-400" />
            </div>
            <div className="text-3xl font-bold mt-2">{orders.length}</div>
            <p className="text-xs text-slate-500 mt-1">รวมทุกสถานะในระบบ</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between text-slate-400 text-sm">
              <span>ออเดอร์ที่ชำระเงินแล้ว</span>
              <TrendingUp className="w-5 h-5 text-amber-400" />
            </div>
            <div className="text-3xl font-bold mt-2">{paidOrders}</div>
            <p className="text-xs text-slate-500 mt-1">พร้อมจัดส่ง / ตรวจสอบแล้ว</p>
          </div>
        </div>

        {/* Orders Table with Private Price Override */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800">
            <h2 className="text-lg font-semibold">
              จัดการยอดซื้อขายและโปรโมชั่นส่วนตัว
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/50 text-slate-400 text-xs uppercase">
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
