"use client";

import { useState } from "react";
import {
  Send,
  Download,
  QrCode,
  Receipt,
  ArrowUpRight,
  Copy,
  Check,
  Wifi,
  Droplets,
  ShoppingCart,
  Zap,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { GlowButton } from "@/components/ui/GlowButton";

const QUICK_ACTIONS = [
  { id: "send", label: "Send Money", icon: Send, color: "bg-indigo-500/15 text-indigo-400" },
  { id: "receive", label: "Receive", icon: Download, color: "bg-emerald-500/15 text-emerald-400" },
  { id: "scan", label: "Scan QR", icon: QrCode, color: "bg-cyan-500/15 text-cyan-400" },
  { id: "bills", label: "Pay Bills", icon: Receipt, color: "bg-amber-500/15 text-amber-400" },
];

const CONTACTS = [
  { name: "Aarav Sharma", phone: "+977 9841xxxx", avatar: "AS" },
  { name: "Priya Patel", phone: "+977 9851xxxx", avatar: "PP" },
  { name: "Rohan Gurung", phone: "+977 9861xxxx", avatar: "RG" },
  { name: "Sita Magar", phone: "+977 9812xxxx", avatar: "SM" },
];

const BILL_CATEGORIES = [
  { id: "electricity", label: "Electricity", icon: Zap, color: "bg-amber-500/15 text-amber-400" },
  { id: "internet", label: "Internet", icon: Wifi, color: "bg-cyan-500/15 text-cyan-400" },
  { id: "water", label: "Water", icon: Droplets, color: "bg-blue-500/15 text-blue-400" },
  { id: "merchant", label: "Merchant", icon: ShoppingCart, color: "bg-violet-500/15 text-violet-400" },
];

export function QuickActions() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<number | null>(null);
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);
  const [billCategory, setBillCategory] = useState<string | null>(null);

  const handleSend = () => {
    if (!amount || !selectedContact) return;
    setActiveModal(null);
    setAmount("");
    setSelectedContact(null);
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => setActiveModal(action.id)}
              className="rounded-xl p-4 flex flex-col items-center gap-2.5 border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-300 group"
            >
              <div className={`w-11 h-11 rounded-xl ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon size={20} />
              </div>
              <span className="text-xs text-slate-400 font-medium">{action.label}</span>
            </button>
          );
        })}
      </div>

      <Modal isOpen={activeModal === "send"} onClose={() => setActiveModal(null)} title="Send Money" size="md">
        <div className="space-y-4">
          <div>
            <p className="text-[11px] text-slate-500 mb-3 uppercase tracking-wider font-medium">Select Contact</p>
            <div className="space-y-2">
              {CONTACTS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedContact(i)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    selectedContact === i
                      ? "bg-indigo-500/10 border border-indigo-500/30"
                      : "bg-white/[0.03] border border-transparent hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500/40 to-cyan-500/40 flex items-center justify-center text-[11px] font-bold text-white">
                    {c.avatar}
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-slate-200">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.phone}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] text-slate-500 mb-2 uppercase tracking-wider font-medium">Amount (Rs.)</p>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-xl font-mono text-white placeholder-slate-600 outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
          <GlowButton variant="primary" size="lg" className="w-full" onClick={handleSend} disabled={!amount || selectedContact === null}>
            <div className="flex items-center justify-center gap-2">
              <ArrowUpRight size={18} />
              Send Rs. {amount || "0"}
            </div>
          </GlowButton>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "receive"} onClose={() => setActiveModal(null)} title="Receive Money" size="sm">
        <div className="flex flex-col items-center gap-4">
          <div className="w-48 h-48 rounded-2xl bg-white p-4 flex items-center justify-center">
            <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-[2px]">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className={`rounded-[1px] ${[0,1,2,6,7,8,14,15,56,57,63,62,54,55,48,49,10,11,12,18,19,20,42,43,44,50,51,52,30,31,32,38,39,40,34,35,36].includes(i) ? "bg-black" : ""}`} />
              ))}
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-400">Scan to receive payment</p>
            <p className="text-lg font-mono font-bold text-white mt-1">nexa://sukrit.thap</p>
          </div>
          <button onClick={handleCopy} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-slate-400">
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "scan"} onClose={() => setActiveModal(null)} title="Scan QR Code" size="md">
        <div className="relative aspect-square max-h-[280px] mx-auto rounded-2xl bg-black/50 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 relative">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-indigo-400 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-indigo-400 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-indigo-400 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-indigo-400 rounded-br-lg" />
              <div className="absolute inset-x-0 top-1/2 h-0.5 bg-indigo-400/60 animate-pulse" />
            </div>
          </div>
          <div className="absolute bottom-4 inset-x-0 text-center">
            <p className="text-xs text-slate-500">Point camera at QR code</p>
          </div>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "bills"} onClose={() => { setActiveModal(null); setBillCategory(null); }} title="Pay Bills" size="md">
        {!billCategory ? (
          <div className="grid grid-cols-2 gap-3">
            {BILL_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setBillCategory(cat.id)}
                  className="flex flex-col items-center gap-3 p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center`}>
                    <Icon size={22} />
                  </div>
                  <span className="text-sm text-slate-300 font-medium">{cat.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-[11px] text-slate-500 mb-2 uppercase tracking-wider font-medium">Amount (Rs.)</p>
              <input type="number" placeholder="0.00" className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-xl font-mono text-white placeholder-slate-600 outline-none focus:border-indigo-500/50 transition-colors" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 mb-2 uppercase tracking-wider font-medium">Account / Reference</p>
              <input type="text" placeholder="Enter account number" className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none focus:border-indigo-500/50 transition-colors" />
            </div>
            <GlowButton variant="primary" size="lg" className="w-full">
              <div className="flex items-center justify-center gap-2">
                <Receipt size={18} />
                Pay Bill
              </div>
            </GlowButton>
          </div>
        )}
      </Modal>
    </>
  );
}
