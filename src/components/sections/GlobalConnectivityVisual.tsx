"use client";

import { motion } from "framer-motion";
import { Cpu, Globe2, ShieldCheck, Sparkles } from "lucide-react";

const NODES = [
  { label: "AI Intelligence", icon: Cpu, position: "top-6 left-6" },
  { label: "Global Edge", icon: Globe2, position: "top-6 right-6" },
  { label: "Security Core", icon: ShieldCheck, position: "bottom-6 left-6" },
  { label: "Continuous Scale", icon: Sparkles, position: "bottom-6 right-6" },
] as const;

export function GlobalConnectivityVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F5F8FF] via-white to-[#EEF4FF] p-6 sm:p-8 shadow-[0_24px_64px_-24px_rgba(8,27,69,0.12)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-blueprint-fine opacity-75"
      />

      <div className="relative h-[340px] sm:h-[380px] w-full flex items-center justify-center">
        {/* Concentric orbital connectivity rings */}
        <svg
          viewBox="0 0 420 320"
          fill="none"
          aria-hidden="true"
          className="h-full w-full max-w-[420px]"
        >
          <defs>
            <linearGradient id="ir-arc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#081B45" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          <circle
            cx="210"
            cy="160"
            r="122"
            stroke="#DBEAFE"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <circle
            cx="210"
            cy="160"
            r="84"
            stroke="url(#ir-arc)"
            strokeWidth="1.5"
          />

          {/* Infinity loop mathematical vector accent */}
          <path
            d="M115 160 C115 112, 178 112, 210 160 C242 208, 305 208, 305 160 C305 112, 242 112, 210 160 C178 208, 115 208, 115 160 Z"
            stroke="#2563EB"
            strokeOpacity="0.28"
            strokeWidth="2"
          />

          {/* Connecting vectors from center hub to corner nodes */}
          <line x1="210" y1="160" x2="65" y2="54" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="210" y1="160" x2="355" y2="54" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="210" y1="160" x2="65" y2="266" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="210" y1="160" x2="355" y2="266" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="4 4" />
        </svg>

        {/* Central Hub */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-[#2563EB]/30 bg-[#081B45] text-white shadow-[0_18px_40px_-10px_rgba(37,99,235,0.45)]"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93C5FD]">
            Core
          </span>
          <span className="mt-1 font-display text-sm font-bold tracking-tight">
            Infinity Rise
          </span>
        </motion.div>

        {/* 4 Corner Capability Nodes */}
        {NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
              className={`absolute ${node.position} z-10 flex items-center gap-2 rounded-xl border border-[#DBEAFE] bg-white/95 px-3 py-2 shadow-[0_8px_24px_-8px_rgba(8,27,69,0.12)] backdrop-blur-sm`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F5F8FF] text-[#2563EB]">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold text-[#081B45]">
                {node.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
