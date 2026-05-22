/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Shield, Activity, Users, Settings, Lock, Sparkles, Terminal, ChevronRight, X } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRequestNewScan: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onRequestNewScan, isMobileOpen, onCloseMobile }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Overview", icon: Activity },
    { id: "new-scan", label: "New scan", icon: Terminal },
    { id: "agent-guard", label: "Agent Guard", icon: Lock },
    { id: "teams", label: "Teams", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      {/* MOBILE BACKDROP OVERLAY */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
          id="sidebar-mobile-backdrop"
        />
      )}

      <aside 
        className={`bg-[#050505] border-r border-[#141414] flex flex-col justify-between h-full text-sm font-sans select-none shrink-0 transition-transform duration-300 ease-in-out z-50
          fixed inset-y-0 left-0 w-64 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:translate-x-0 lg:w-64`}
        id="aegisguard-sidebar"
      >
        <div>
          {/* LOGO AREA */}
          <div className="h-16 flex items-center px-6 border-b border-[#141414] justify-between relative" id="sidebar-brand-header">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded bg-[#FF4D1A]/10 border border-[#FF4D1A]/30 flex items-center justify-center text-[#FF4D1A]">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-display font-medium text-base tracking-tight text-white">AegisGuard</span>
            </div>
            
            {/* Mobile close button inside sidebar header */}
            <button 
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded hover:bg-white/5 border border-white/5 text-zinc-400 hover:text-white transition-colors cursor-pointer focus:outline-none"
              id="sidebar-mobile-close-btn"
            >
              <X className="w-4 h-4" />
            </button>
            
            <span className="font-mono text-[9px] text-[rgba(255,255,255,0.38)] bg-white/5 border border-[#141414] px-1.5 py-0.5 rounded tracking-wide uppercase lg:inline-block hidden">v1.2</span>
            {/* Logo area bottom-right intersection with right border */}
            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
          </div>
   
          {/* PRIMARY CALL TO ACTION */}
          <div className="p-4" id="sidebar-cta-container">
            <button
              onClick={() => {
                onRequestNewScan();
                if (onCloseMobile) onCloseMobile();
              }}
              className="w-full h-10 px-4 bg-[#FF4D1A] hover:bg-[#e63f10] text-white font-medium flex items-center justify-center space-x-2 transition-all duration-150 cursor-pointer focus:outline-none text-xs uppercase tracking-wider"
              id="sidebar-scan-btn"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Audit Instructions</span>
            </button>
          </div>
   
          {/* NAVIGATION LINKS */}
          <nav className="px-3 py-2 space-y-1" id="sidebar-nav-list">
            <span className="block px-3 py-2 text-[10px] font-semibold text-zinc-500 tracking-wider uppercase">Navigation</span>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3 h-10 transition-all duration-150 text-left cursor-pointer group focus:outline-none ${
                    isActive
                      ? "bg-white/[0.02] text-white font-medium border-l border-[#FF4D1A]"
                      : "text-zinc-400 hover:bg-white/[0.01] hover:text-white"
                  }`}
                  id={`nav-${item.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 transition-colors duration-150 ${isActive ? "text-[#FF4D1A]" : "text-zinc-550 group-hover:text-white"}`} />
                    <span className="text-[13px]">{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3 h-3 text-zinc-650" />}
                </button>
              );
            })}
          </nav>
        </div>
 
      {/* FOOTER telemetry section */}
      <div className="p-4 border-t border-[#141414] relative" id="sidebar-telemetry">
        {/* Telemetry top-right intersection with right border */}
        <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
        <div className="mb-4">
          <div className="flex items-center justify-between text-[11px] mb-1.5 font-mono">
            <span className="text-zinc-500">OPERATIONAL CREDIT</span>
            <span className="text-zinc-300 font-bold">96 / 264 Credits</span>
          </div>
          <div className="w-full bg-[#111] h-1.5 rounded-none overflow-hidden border border-white/5" id="credit-progress-track">
            <div className="bg-gradient-to-r from-[#FF4D1A] to-[#C97A2B] h-full w-[36.3%]" id="credit-progress-bar" />
          </div>
          <div className="flex justify-between items-center mt-2.5">
            <span className="text-[10px] text-zinc-550">Upgrade active tier</span>
            <button className="text-[10px] font-medium text-white/85 hover:text-white underline cursor-pointer focus:outline-none">Upgrade</button>
          </div>
        </div>
 
        {/* PROFILE BLOCK */}
        <div className="flex items-center space-x-3 p-2.5 bg-white/[0.01] border border-[#141414] rounded-none" id="sidebar-profile">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#101010] to-[#202020] border border-white/5 flex items-center justify-center font-bold text-xs text-[#FF4D1A]">
            AT
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Arthur Taylor</p>
            <p className="text-[10px] text-[#2FA36B] font-medium uppercase tracking-wider flex items-center space-x-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2FA36B] animate-pulse"></span>
              <span>Enterprise PRO</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  </>
);
}
