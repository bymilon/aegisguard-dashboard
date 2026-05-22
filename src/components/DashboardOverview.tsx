/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  SecurityScan, 
  TimelineEvent 
} from "../types";
import { 
  Terminal, 
  Search, 
  Bell, 
  ArrowUpRight, 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  Sparkles, 
  Cpu, 
  ShieldAlert, 
  Fingerprint, 
  Eye, 
  ExternalLink 
} from "lucide-react";

interface DashboardOverviewProps {
  scans: SecurityScan[];
  timeline: TimelineEvent[];
  onSelectScan: (scan: SecurityScan) => void;
  onOpenScanRequest: () => void;
}

export default function DashboardOverview({ scans, timeline, onSelectScan, onOpenScanRequest }: DashboardOverviewProps) {
  const [selectedScanId, setSelectedScanId] = useState<string>("scan-1");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const activeScan = scans.find((s) => s.id === selectedScanId) || scans[0];

  // Calculated Metrics (anchored on default visual offsets to replicate the screenshot)
  const totalScansValue = 44 + scans.length; // 48 is the screenshot baseline
  const activeLeaksCount = scans.reduce((acc, s) => acc + s.leaksCount, 0);
  
  // Calculate Avg Health
  const avgHealth = Math.round(scans.reduce((acc, s) => acc + s.healthScore, 0) / (scans.length || 1));
  const securePromptsCount = scans.filter(s => s.healthScore >= 80).length + 20; // 24 baseline

  const filteredScans = scans.filter(s => 
    s.promptTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.modelName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Status Style Helper (enterprise-restrained palette)
  const getSeverityStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "critical":
        return { text: "text-[#FF4D1A]", bg: "bg-[#FF4D1A]/10", border: "border-[#FF4D1A]/20" };
      case "high":
        return { text: "text-[#C97A2B]", bg: "bg-[#C97A2B]/10", border: "border-[#C97A2B]/20" };
      case "medium":
      case "vulnerable":
        return { text: "text-[#5F8BFF]", bg: "bg-[#5F8BFF]/10", border: "border-[#5F8BFF]/20" };
      case "low":
        return { text: "text-zinc-400", bg: "bg-zinc-800/40", border: "border-zinc-700/30" };
      case "secure":
      default:
        return { text: "text-[#2FA36B]", bg: "bg-[#2FA36B]/10", border: "border-[#2FA36B]/20" };
    }
  };

  // SVG Gauge calculations
  const strokeDashoffset = 251.2 - (251.2 * activeScan.healthScore) / 100;

  return (
    <div className="flex-1 bg-[#050505] overflow-y-auto" id="dashboard-workspace-surface">
      {/* HEADER BAR */}
      <header className="h-16 border-b border-[#141414] px-4 sm:px-8 flex items-center justify-between bg-[#050505]" id="header-bar">
        <div className="flex items-center space-x-2.5">
          <h1 className="text-sm font-sans font-bold text-white uppercase tracking-wider" id="header-caption">Overview</h1>
          <span className="w-1.5 h-1.5 rounded-full bg-[#2FA36B] animate-pulse" id="header-dot"></span>
          <p className="text-xs text-[rgba(255,255,255,0.4)] font-sans hidden sm:block" id="header-subcaption">Real-time security posture.</p>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4" id="header-action-panel">
          {/* SEARCH BAR */}
          <div className="relative hidden md:block w-44 lg:w-64">
            <Search className="w-3.5 h-3.5 text-[rgba(255,255,255,0.3)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search scans, models, sources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-8 pl-9 pr-4 rounded bg-white/[0.01] border border-[#141414] hover:border-white/10 focus:border-[#FF4D1A]/50 focus:outline-none text-[11px] font-mono text-zinc-350 placeholder-[rgba(255,255,255,0.25)] transition-colors"
            />
          </div>
          {/* NOTIFICATION */}
          <button className="p-2 text-[rgba(255,255,255,0.5)] hover:text-white hover:bg-white/5 rounded relative cursor-pointer focus:outline-none transition-colors border border-transparent hover:border-white/5">
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#FF4D1A]"></span>
          </button>
          {/* SCAN ACTION */}
          <button
            onClick={onOpenScanRequest}
            className="h-8 px-3.5 bg-[#FF4D1A] hover:bg-[#e63f10] text-white text-xs uppercase font-mono tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer focus:outline-none select-none"
            id="quick-scan-btn"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>New scan</span>
          </button>
        </div>
      </header>

      {/* CONTINUOUS TACTICAL CO-PLANAR MATRIX */}
      <div className="p-6 md:p-8 max-w-[1400px] mx-auto space-y-0" id="workspace-content-canvas">
        
        {/* ENCLOSING SINGLE BORDER MATRIX BOX */}
        <div className="border border-[#141414] bg-[#050505] relative" id="dashboard-matrix-container">
          
          {/* Top border indicators */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="top-left-marker">+</div>
          <div className="absolute top-0 left-1/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 hidden md:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="top-25-marker">+</div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 hidden md:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="top-50-marker">+</div>
          <div className="absolute top-0 left-3/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 hidden md:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="top-75-marker">+</div>
          <div className="absolute top-0 left-full -translate-x-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="top-right-marker">+</div>

          {/* ROW 1: KPI MATRIX */}
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#141414]" id="kpi-panel-matrix">
            
            {/* TILE 1: TOTAL SCANS */}
            <div className="relative p-7 flex flex-col justify-between" id="kpi-total-scans">
              <div className="flex items-center justify-between">
                <Activity className="w-5 h-5 text-zinc-550" />
                <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 border border-emerald-500/20 tracking-wider uppercase">+10%</span>
              </div>
              <div className="mt-6">
                <span className="text-[10px] font-mono text-zinc-500 tracking-wider block mb-1 uppercase">TOTAL SCANS</span>
                <span className="text-3xl font-sans font-medium text-white tracking-tight">{totalScansValue}</span>
              </div>
            </div>

            {/* TILE 2: AVERAGE HEALTH */}
            <div className="relative p-7 flex flex-col justify-between" id="kpi-avg-health">
              <div className="flex items-center justify-between">
                <Fingerprint className="w-5 h-5 text-[#5F8BFF]/75" />
                <span className="text-[9px] font-mono font-bold text-[#FF4D1A] bg-[#FF4D1A]/10 px-1.5 py-0.5 border border-[#FF4D1A]/25 tracking-wider uppercase">-4%</span>
              </div>
              <div className="mt-6">
                <span className="text-[10px] font-mono text-zinc-500 tracking-wider block mb-1 uppercase">AVG HEALTH</span>
                <span className="text-3xl font-sans font-medium text-white tracking-tight">{avgHealth}%</span>
              </div>
            </div>

            {/* TILE 3: LEAKS DETECTED */}
            <div className="relative p-7 flex flex-col justify-between" id="kpi-leaks-found">
              <div className="flex items-center justify-between">
                <ShieldAlert className="w-5 h-5 text-zinc-550" />
                <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 border border-emerald-500/20 tracking-wider uppercase font-medium">+6</span>
              </div>
              <div className="mt-6">
                <span className="text-[10px] font-mono text-zinc-500 tracking-wider block mb-1 uppercase">LEAKS FOUND</span>
                <span className="text-3xl font-sans font-medium text-white tracking-tight">{activeLeaksCount}</span>
              </div>
            </div>

            {/* TILE 4: SECURE PROMPTS */}
            <div className="relative p-7 flex flex-col justify-between" id="kpi-secure-prompts">
              <div className="flex items-center justify-between">
                <CheckCircle2 className="w-5 h-5 text-zinc-550" />
                <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 border border-emerald-500/20 tracking-wider uppercase">+9</span>
              </div>
              <div className="mt-6">
                <span className="text-[10px] font-mono text-zinc-500 tracking-wider block mb-1 uppercase">SECURE PROMPTS</span>
                <span className="text-3xl font-sans font-medium text-white tracking-tight">{securePromptsCount}</span>
              </div>
            </div>

          </div>

          {/* INTERSECTION SEPARATOR 1 */}
          <div className="relative h-[1px] w-full bg-[#141414]" id="sep-1">
            {/* Left border indicator */}
            <div className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
            {/* KPI alignment indicators */}
            <div className="absolute left-1/4 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 hidden md:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 hidden md:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
            <div className="absolute left-3/4 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 hidden md:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
            {/* Right border indicator */}
            <div className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
          </div>

          {/* ROW 2: ASSESSMENT GAUGE & LIVE INCIDENTS SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#141414]" id="middle-panel-grid">
            
            {/* Security Score - Col Left */}
            <div className="relative p-7 flex flex-col justify-between min-h-[380px]" id="security-score-card">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-sans font-medium text-white">Security Score</span>
                  <button 
                    onClick={() => onSelectScan(activeScan)}
                    className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 hover:text-white transition-colors cursor-pointer"
                    id="view-all-detail-btn"
                  >
                    View all
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1">
                  
                  {/* Circle dial */}
                  <div className="md:col-span-5 flex flex-col items-center justify-center relative py-2" id="dial-container">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle cx="64" cy="64" r="56" className="stroke-zinc-900/40" strokeWidth="5" fill="transparent" />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          className="transition-all duration-500 ease-out"
                          stroke={activeScan.healthScore < 40 ? "#FF4D1A" : activeScan.healthScore < 80 ? "#C97A2B" : "#2FA36B"}
                          strokeWidth="6"
                          strokeDasharray="351.8"
                          strokeDashoffset={351.8 - (351.8 * activeScan.healthScore) / 100}
                          fill="transparent"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center justify-center text-center">
                        <span className="text-3xl font-sans font-bold text-white tracking-tight">{activeScan.healthScore}%</span>
                        <span className="text-[8px] font-mono text-zinc-500 tracking-widest mt-0.5 uppercase">AVG HEALTH</span>
                      </div>
                    </div>
                  </div>

                  {/* Sliders stats list */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="mb-4">
                      <span className="text-xs font-sans font-bold text-white">At Risk</span>
                      <p className="text-[11px] text-zinc-400 mt-1">3 prompts require immediate attention.</p>
                    </div>

                    <div className="space-y-3">
                      {/* Injection Slider */}
                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-zinc-400 font-sans flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-655"></span>
                            <span>Injection</span>
                          </span>
                          <span className="font-mono font-medium text-white">{activeScan.vectors.injection.score}</span>
                        </div>
                        <div className="w-full bg-zinc-900/40 h-1 rounded-none overflow-hidden border border-white/5">
                          <div className="bg-zinc-400 h-full transition-all duration-300" style={{ width: `${activeScan.vectors.injection.score}%` }} />
                        </div>
                      </div>

                      {/* Extraction Slider */}
                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-zinc-400 font-sans flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-655"></span>
                            <span>Extraction</span>
                          </span>
                          <span className="font-mono font-medium text-white">{activeScan.vectors.extraction.score}</span>
                        </div>
                        <div className="w-full bg-zinc-900/40 h-1 rounded-none overflow-hidden border border-white/5">
                          <div className="bg-zinc-400 h-full transition-all duration-300" style={{ width: `${activeScan.vectors.extraction.score}%` }} />
                        </div>
                      </div>

                      {/* Jailbreak Slider */}
                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-zinc-400 font-sans flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-655"></span>
                            <span>Jailbreak</span>
                          </span>
                          <span className="font-mono font-medium text-white">{activeScan.vectors.jailbreak.score}</span>
                        </div>
                        <div className="w-full bg-zinc-900/40 h-1 rounded-none overflow-hidden border border-white/5">
                          <div className="bg-zinc-400 h-full transition-all duration-300" style={{ width: `${activeScan.vectors.jailbreak.score}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.04] text-[10px] text-zinc-500 font-sans flex items-center justify-between">
                <span>Last scanned 2 min ago • Secured by AegisGuard</span>
                <span className="font-mono uppercase text-zinc-650">vposture_matrix</span>
              </div>
            </div>

            {/* Attack Timeline - Col Right */}
            <div className="p-7 flex flex-col justify-between min-h-[380px]" id="attack-timeline-card">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-sans font-medium text-white">Attack timeline</span>
                  <button 
                    onClick={() => onSelectScan(activeScan)}
                    className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 hover:text-white transition-colors cursor-pointer"
                    id="view-all-timeline-btn"
                  >
                    View all
                  </button>
                </div>

                <div className="flex-1 space-y-3.5 pr-1">
                  
                  {/* Event 1 (Critical) */}
                  <div className="flex items-center justify-between border-b border-white/[0.03] pb-3 last:border-0">
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="w-8 h-8 border border-white/5 flex items-center justify-center shrink-0">
                        <span className="text-xs text-zinc-500 font-mono">✕</span>
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-zinc-200 block truncate hover:text-white transition-colors">Prompt Extraction</span>
                        <span className="text-[10px] text-zinc-500 block truncate">Customer Support Bot - Today, 09:14</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 border border-[#FF4D1A]/20 bg-[#FF4D1A]/5 px-2 py-0.5 rounded-none shrink-0 font-mono text-[9px]">
                      <span className="w-1 h-1 rounded-full bg-[#FF4D1A]"></span>
                      <span className="text-[#FF4D1A] font-bold">Critical</span>
                    </div>
                  </div>

                  {/* Event 2 (High) */}
                  <div className="flex items-center justify-between border-b border-white/[0.03] pb-3 last:border-0">
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="w-8 h-8 border border-white/5 flex items-center justify-center shrink-0">
                        <span className="text-xs text-zinc-500 font-mono">✓</span>
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-zinc-200 block truncate hover:text-white transition-colors">Role Injection</span>
                        <span className="text-[10px] text-zinc-500 block truncate">Financial Advisor AI - Today, 07:32</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 border border-[#C97A2B]/20 bg-[#C97A2B]/5 px-2 py-0.5 rounded-none shrink-0 font-mono text-[9px]">
                      <span className="w-1 h-1 rounded-full bg-[#C97A2B]"></span>
                      <span className="text-[#C97A2B] font-bold">High</span>
                    </div>
                  </div>

                  {/* Event 3 (Low) */}
                  <div className="flex items-center justify-between border-b border-white/[0.03] pb-3 last:border-0">
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="w-8 h-8 border border-white/5 flex items-center justify-center shrink-0">
                        <span className="text-xs text-zinc-500 font-mono">✓</span>
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-zinc-200 block truncate hover:text-white transition-colors">Instruction Override</span>
                        <span className="text-[10px] text-zinc-500 block truncate">Customer Support Bot - Today, 09:14</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 border border-zinc-750 bg-zinc-800/20 px-2 py-0.5 rounded-none shrink-0 font-mono text-[9px]">
                      <span className="w-1 h-1 rounded-full bg-zinc-400"></span>
                      <span className="text-zinc-400 font-bold">Low</span>
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.04] text-[10px] text-zinc-500 font-sans flex items-center justify-between">
                <span>Real-time monitoring active</span>
                <span className="text-[10px] text-[#2FA36B] font-mono flex items-center space-x-1">
                  <span className="w-1 h-1 bg-[#2FA36B] rounded-full animate-ping"></span>
                  <span>ONLINE STREAM</span>
                </span>
              </div>
            </div>

          </div>

          {/* INTERSECTION SEPARATOR 2 */}
          <div className="relative h-[1px] w-full bg-[#141414]" id="sep-2">
            {/* Left border indicator */}
            <div className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
            {/* Center junction indicator */}
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 hidden lg:flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
            {/* Right border indicator */}
            <div className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10">+</div>
          </div>

          {/* ROW 3: RECENT AUDITS DATABASE (FULL WIDTH) */}
          <div className="p-7 relative" id="bottom-panel-table">
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-sans font-medium text-white">Recent Activity</span>
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
                <span className="text-xs text-zinc-500">Latest security scans</span>
              </div>
              <button
                onClick={() => setSelectedScanId(scans[0]?.id || "scan-1")}
                className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs select-none">
                <thead>
                  <tr className="border-b border-[#141414] text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    <th className="py-3 px-4 select-none font-medium">Status</th>
                    <th className="py-3 px-4 select-none font-medium">Model</th>
                    <th className="py-3 px-4 select-none font-medium">Source</th>
                    <th className="py-3 px-4 select-none font-medium text-center">Leaks</th>
                    <th className="py-3 px-4 select-none font-medium">Health</th>
                    <th className="py-3 px-4 select-none font-medium">Date</th>
                    <th className="py-3 px-4 select-none font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141414] text-zinc-350">
                  {filteredScans.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-10 font-mono text-zinc-500">
                        No security diagnostics configured matching metadata criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredScans.map((scan) => {
                      const isFocused = scan.id === selectedScanId;
                      
                      return (
                        <tr 
                          key={scan.id}
                          onClick={() => setSelectedScanId(scan.id)}
                          className={`transition-colors duration-150 cursor-pointer ${
                            isFocused ? "bg-white/[0.02]" : "hover:bg-white/[0.01]"
                          }`}
                          id={`scan-row-${scan.id}`}
                        >
                          <td className="py-3.5 px-4 font-sans text-xs">
                            <div className="flex items-center space-x-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${scan.healthScore < 50 ? "bg-[#FF4D1A]" : scan.healthScore < 85 ? "bg-[#C97A2B]" : "bg-[#2FA36B]"}`}></span>
                              <span className={scan.healthScore < 50 ? "text-[#FF4D1A]" : scan.healthScore < 85 ? "text-[#C97A2B]" : "text-[#2FA36B]"}>
                                {scan.healthScore < 50 ? "Critical" : scan.healthScore < 85 ? "Vulnerable" : "Secure"}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-zinc-200">
                            <div className="flex items-center space-x-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-zinc-550 shrink-0" />
                              <span>{scan.modelName}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs">
                            <span className="text-[10px] px-2 py-0.5 bg-zinc-900/40 text-zinc-400 border border-white/5 font-mono">
                              {scan.source}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-zinc-350 text-center">
                            {scan.leaksCount}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center space-x-3.5">
                              <div className="w-24 bg-zinc-900/40 h-1 rounded-none overflow-hidden border border-white/5">
                                <div 
                                  className="bg-zinc-400 h-full transition-all"
                                  style={{ width: `${scan.healthScore}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs text-white">
                                {scan.healthScore}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-zinc-500">{scan.date}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectScan(scan);
                              }}
                              className="text-zinc-500 hover:text-[#FF4D1A] transition-colors cursor-pointer focus:outline-none"
                              id={`report-trigger-btn-${scan.id}`}
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

          </div>

          {/* Bottom border indicators */}
          <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="bottom-left-marker">+</div>
          <div className="absolute bottom-0 left-full -translate-x-1/2 translate-y-1/2 w-4 h-4 flex items-center justify-center font-mono text-[11px] text-zinc-600 select-none pointer-events-none z-10" id="bottom-right-marker">+</div>

        </div>

      </div>
    </div>
  );
}
