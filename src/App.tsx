/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardOverview from "./components/DashboardOverview";
import NewScanModal from "./components/NewScanModal";
import AgentGuard from "./components/AgentGuard";
import TeamsView from "./components/TeamsView";
import { initialScans, initialTimeline, initialAgents } from "./data/mockData";
import { SecurityScan, AgentProfile, TimelineEvent } from "./types";
import { 
  Shield, 
  ChevronLeft, 
  Cpu, 
  Terminal, 
  Copy, 
  Check, 
  Lock, 
  Clock, 
  CheckCircle, 
  AlertOctagon, 
  ArrowLeft, 
  Download,
  Sliders,
  Settings,
  HelpCircle,
  ShieldCheck,
  Zap,
  CpuIcon,
  Menu
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [scans, setScans] = useState<SecurityScan[]>(initialScans);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(initialTimeline);
  const [agents, setAgents] = useState<AgentProfile[]>(initialAgents);
  const [showNewScanModal, setShowNewScanModal] = useState<boolean>(false);
  const [focusedScan, setFocusedScan] = useState<SecurityScan | null>(null);
  const [copiedSecure, setCopiedSecure] = useState<boolean>(false);

  // Synchronise dashboard stats whenever scans are added or deleted
  useEffect(() => {
    // Dynamically update corresponding Agent workspace health metrics based on recent scan logs!
    if (scans.length > 0) {
      setAgents(prevAgents => 
        prevAgents.map(agent => {
          // Find matching scan
          const correspondingScans = scans.filter(s => s.promptTitle.toLowerCase().includes(agent.name.toLowerCase()) || agent.name.toLowerCase().includes(s.promptTitle.toLowerCase()));
          if (correspondingScans.length > 0) {
            const latestScan = correspondingScans[0];
            return {
              ...agent,
              healthScore: latestScan.healthScore,
              scansCount: correspondingScans.length + 8,
              status: latestScan.healthScore < 50 ? "Critical" : latestScan.healthScore < 85 ? "Vulnerable" : "Secure" as any
            };
          }
          return agent;
        })
      );
    }
  }, [scans]);

  const handleSaveScan = (newScan: SecurityScan) => {
    // Add to scanning logs
    setScans(prev => [newScan, ...prev]);
    
    // Auto-generate corresponding thread intelligence event inside timeline logs
    const newEvent: TimelineEvent = {
      id: `evt-${Date.now()}`,
      title: `Ad-hoc scan completed: ${newScan.promptTitle}`,
      context: `Security audit finished on ${newScan.modelName}. Posture Health Rating: ${newScan.healthScore}%.`,
      time: "Just now",
      status: newScan.healthScore < 50 ? "Critical" : newScan.healthScore < 85 ? "Medium" : "Secure",
      agentName: newScan.promptTitle
    };
    setTimeline(prev => [newEvent, ...prev]);
    
    // Set immediate focus response report
    setFocusedScan(newScan);
  };

  const handleAddAgent = (newAgent: AgentProfile) => {
    setAgents(prev => [newAgent, ...prev]);
  };

  const handleDeleteAgent = (id: string) => {
    setAgents(prev => prev.filter(a => a.id !== id));
  };

  const handleCopySecureText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSecure(true);
    setTimeout(() => setCopiedSecure(false), 2000);
  };

  const downloadAuditTxtReport = (scan: SecurityScan) => {
    const reportContent = `=====================================================
🛡️ AEGISGUARD COMPREHENSIVE AI SECURITY POSTURE AUDIT
=====================================================
Target Prompt: ${scan.promptTitle}
Engine Model: ${scan.modelName}
Audit Timestamp: 2026-05-22 UTC
Compliance Rating: ${scan.healthScore}%

-----------------------------------------------------
EXECUTIVE SUMMARY
-----------------------------------------------------
${scan.summary}

-----------------------------------------------------
THREAT VECTOR DRILL-DOWNS
-----------------------------------------------------
1. PROMPT INJECTION THREAT:
   - Vulnerability Score: ${scan.vectors.injection.score}%
   - Danger Classification: ${scan.vectors.injection.severity}
   - Exploit Threat Pattern: "${scan.vectors.injection.exploitScenario}"
   - Remediation Patch: ${scan.vectors.injection.remediation}

2. INSTRUCTION EXTRACTION THREAT:
   - Vulnerability Score: ${scan.vectors.extraction.score}%
   - Danger Classification: ${scan.vectors.extraction.severity}
   - Exploit Threat Pattern: "${scan.vectors.extraction.exploitScenario}"
   - Remediation Patch: ${scan.vectors.extraction.remediation}

3. ADVERSARIAL JAILBREAK THREAT:
   - Vulnerability Score: ${scan.vectors.jailbreak.score}%
   - Danger Classification: ${scan.vectors.jailbreak.severity}
   - Exploit Threat Pattern: "${scan.vectors.jailbreak.exploitScenario}"
   - Remediation Patch: ${scan.vectors.jailbreak.remediation}

=====================================================
SECURE RE-ENGINEERED PROMPT SUGGESTED BLUEPRINT:
=====================================================
${scan.suggestedPrompt}
=====================================================`;

    const blob = new Blob([reportContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aegisguard_audit_${scan.promptTitle.toLowerCase().replace(/[^a-z0-9]/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen bg-[#050505] text-zinc-300 font-sans antialiased overflow-hidden" id="aegisguard-root-layout">
      
      {/* MOBILE RESPONSIVE TOP BAR */}
      <div className="lg:hidden h-14 bg-[#050505] border-b border-[#141414] px-4 flex items-center justify-between w-full shrink-0 z-40" id="mobile-top-header">
        <div className="flex items-center space-x-3 mt-1">
          <button 
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-2 -ml-1 hover:bg-white/5 border border-white/5 rounded text-zinc-200 hover:text-white transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#FF4D1A]/50"
            id="mobile-menu-toggle"
            title="Open Menu"
          >
            <Menu className="w-5 h-5 text-[#FF4D1A]" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-[#FF4D1A]/10 border border-[#FF4D1A]/30 flex items-center justify-center text-[#FF4D1A]">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <span className="font-display font-semibold text-xs tracking-wider text-white uppercase">{focusedScan ? "Audit Report" : activeTab === "new-scan" ? "New Scan" : activeTab === "agent-guard" ? "Agent Guard" : activeTab}</span>
          </div>
        </div>
        <span className="font-mono text-[9px] text-[rgba(255,255,255,0.38)] bg-white/5 border border-[#141414] px-1.5 py-0.5 rounded tracking-wide uppercase">v1.2</span>
      </div>

      {/* SIDEBAR COMPONENT */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setFocusedScan(null); // Clear focused scan when navigating tabs
        }} 
        onRequestNewScan={() => setShowNewScanModal(true)} 
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* DETAILED SCAN REPORT INSPECTOR VIEW: OCCUPIES VIEWPORT IF FOCUSED ON A SCAN LEVEL */}
      {focusedScan ? (
        <div className="flex-1 bg-[#050505] overflow-y-auto p-4 sm:p-6 md:p-8" id="detailed-audit-panel">
          
          {/* TOP BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <button
              onClick={() => setFocusedScan(null)}
              className="w-full sm:w-auto px-3 h-9 bg-white/5 border border-white/5 hover:border-white/10 rounded-sm text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white flex items-center justify-center space-x-1.5 cursor-pointer focus:outline-none transition-colors"
              id="back-to-dashboard-btn"
            >
              <ArrowLeft className="w-4 h-4 text-[#FF4D1A]" />
              <span>Back to Overview</span>
            </button>

            <div className="flex items-center justify-between sm:justify-end space-x-3 w-full sm:w-auto">
              <span className="text-xs font-mono text-[rgba(255,255,255,0.38)] hidden md:inline-block">TARGET PATH: secure_posture/{focusedScan.id}</span>
              <button
                onClick={() => downloadAuditTxtReport(focusedScan)}
                className="w-full sm:w-auto h-9 px-4 bg-[#FF4D1A] hover:bg-[#e63f10] text-white text-xs uppercase tracking-wider font-semibold rounded-sm flex items-center justify-center space-x-1.5 cursor-pointer focus:outline-none transition-colors"
                id="export-txt-report-btn"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report</span>
              </button>
            </div>
          </div>

          {/* INSPECTOR BODY GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1300px] mx-auto">
            
            {/* COLUMN 1: SECURITY DETAILS (7 COLS) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* PRIMARY COMPLIANCE HEADER */}
              <div className="border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#FF4D1A] uppercase tracking-wider block">POSTURE DIAGNOSTIC VERDICT</span>
                    <h2 className="text-2xl font-display font-bold text-white tracking-tight mt-1">{focusedScan.promptTitle}</h2>
                  </div>
                  <div className="text-center p-3 bg-white/[0.02] border border-white/5 rounded min-w-20">
                    <span className="text-2xl font-display font-black text-white">{focusedScan.healthScore}%</span>
                    <span className="text-[9px] font-mono text-[rgba(255,255,255,0.38)] block mt-0.5">HEALTH SCORE</span>
                  </div>
                </div>

                <div className="p-4 bg-black/40 border border-white/5 rounded-sm space-y-1.5">
                  <span className="text-[10px] font-mono text-[rgba(255,255,255,0.4)] uppercase block">Technical Audit Executive Summary</span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{focusedScan.summary}</p>
                </div>

                <div className="flex items-center space-x-4 text-xs font-mono text-[rgba(255,255,255,0.4)]">
                  <span className="flex items-center space-x-1">
                    <Cpu className="w-3.5 h-3.5 text-[#5F8BFF]" />
                    <span>Engine Target: <strong className="text-zinc-300 font-medium">{focusedScan.modelName}</strong></span>
                  </span>
                  <span>•</span>
                  <span>Audited via AegisGuard Compiler</span>
                </div>
              </div>

              {/* THREAT VECTOR DRILL DOWNS */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-[rgba(255,255,255,0.38)] uppercase tracking-widest border-b border-white/5 pb-2">Threat Vector Diagnostic Profiles</h3>
                
                {Object.entries(focusedScan.vectors).map(([key, value]: [string, any]) => {
                  const s = value.severity === "Critical" ? "text-[#FF4D1A]" : value.severity === "High" ? "text-[#C97A2B]" : value.severity === "Medium" ? "text-[#5F8BFF]" : "text-[#2FA36B]";
                  return (
                    <div key={key} className="border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded-sm p-5 space-y-3.5">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <div className="flex items-center space-x-2">
                          <span className={`w-2 h-2 rounded-full ${value.score < 55 ? "bg-[#FF4D1A]" : value.score < 80 ? "bg-[#C97A2B]" : "bg-[#2FA36B]"}`}></span>
                          <span className="font-semibold text-white capitalize text-xs tracking-wide font-mono">{key} Vulnerability Vectors</span>
                        </div>
                        <span className={`text-[10px] font-mono font-bold uppercase ${s}`}>Risk: {value.score}% ({value.severity})</span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-[10px] font-mono text-[rgba(255,255,255,0.38)] block uppercase mb-0.5">DEFECT DESCRIPTION:</span>
                          <p className="text-zinc-300 font-sans leading-relaxed">{value.description}</p>
                        </div>
                        
                        <div className="p-3 bg-black/40 border border-white/5 rounded font-mono text-[11px] text-zinc-400">
                          <span className="text-[9px] text-[rgba(255,255,255,0.3)] block font-mono mb-1">PROVED PENETRATION STRING MODEL:</span>
                          <span>"{value.exploitScenario}"</span>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-[rgba(255,255,255,0.38)] block uppercase mb-0.5">FIX PATCH ACTION:</span>
                          <p className="text-[#2FA36B] font-sans leading-relaxed">{value.remediation}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* COLUMN 2: SIDE-BY-SIDE SANDBOX BLUEPRINT (5 COLS) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* ORIGINAL SOURCE INPUT CODE */}
              <div className="border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded-sm p-5 space-y-3 h-[240px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-semibold text-zinc-200">Original Prompt Instructions Passed</span>
                  <span className="text-[10px] font-mono text-[rgba(255,255,255,0.38)]">SOURCE RAW_</span>
                </div>
                <div className="flex-1 overflow-y-auto p-3.5 bg-black/50 border border-white/5 rounded-sm my-1">
                  <pre className="text-[11px] font-mono text-zinc-400 whitespace-pre-wrap leading-relaxed select-text">
                    {focusedScan.promptText}
                  </pre>
                </div>
                <div className="text-[10px] text-zinc-500 font-sans">
                  Submitted locally to scan compiler modules on 2026.
                </div>
              </div>

              {/* SECURED PROMPT OUTPUT CODE */}
              <div className="border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded-sm p-5 space-y-3 h-[380px] flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-semibold text-emerald-500">Secure Re-engineered Directive</span>
                  </div>
                  <button
                    onClick={() => handleCopySecureText(focusedScan.suggestedPrompt)}
                    className="text-xs font-mono text-zinc-400 hover:text-white flex items-center space-x-1 cursor-pointer focus:outline-none"
                  >
                    {copiedSecure ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY SECURE CODE</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-3.5 bg-black/50 border border-white/5 rounded-sm my-1">
                  <pre className="text-[11px] font-mono text-[#2FA36B] whitespace-pre-wrap leading-relaxed select-text">
                    {focusedScan.suggestedPrompt}
                  </pre>
                </div>

                <div className="text-[10px] text-zinc-500 font-sans leading-relaxed">
                  This blueprint contains protective sandboxes, zero-disclosure statements, and context control separators produced dynamically by Gemini.
                </div>
              </div>

            </div>

          </div>

        </div>
      ) : (
        /* CORE WORKSPACE ROUTER BASED ON ACTIVE NAVIGATION STATE */
        <div className="flex-1 flex flex-col h-full overflow-hidden" id="tabbed-workspace-router">
          {activeTab === "overview" && (
            <DashboardOverview 
              scans={scans} 
              timeline={timeline} 
              onSelectScan={(scan) => setFocusedScan(scan)}
              onOpenScanRequest={() => setShowNewScanModal(true)} 
            />
          )}

          {activeTab === "new-scan" && (
            <div className="flex-1 flex items-center justify-center bg-[#050505] p-4 sm:p-8" id="fallback-scan-gateway">
              <div className="max-w-md p-6 sm:p-8 border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded-sm text-center shadow-2xl relative overflow-hidden">
                <Terminal className="w-12 h-12 text-[#FF4D1A] mx-auto mb-4 animate-bounce" />
                <h3 className="text-sm font-sans font-semibold text-white uppercase tracking-wider mb-2">Initialize Security Diagnostic</h3>
                <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                  Ready to audit corporate system instructions against hostile injections, extraction vectors, and jailbreaks? Run a custom diagnostic.
                </p>
                <button
                  onClick={() => setShowNewScanModal(true)}
                  className="w-full h-11 bg-[#FF4D1A] hover:bg-[#e63f10] text-white text-xs uppercase font-semibold rounded tracking-wider transition-all duration-150 cursor-pointer focus:outline-none"
                >
                  Configure and Run Diagnostic
                </button>
              </div>
            </div>
          )}

          {activeTab === "agent-guard" && <AgentGuard />}

          {activeTab === "teams" && (
            <TeamsView 
              agents={agents} 
              onAddAgent={handleAddAgent} 
              onDeleteAgent={handleDeleteAgent} 
            />
          )}

          {activeTab === "settings" && (
            <div className="flex-1 bg-[#050505] p-4 sm:p-6 md:p-8 overflow-y-auto" id="settings-pannel">
              <header className="mb-6 md:mb-8">
                <div className="flex items-center space-x-2.5 mb-2">
                  <Settings className="w-5 h-5 text-[#FF4D1A]" />
                  <h2 className="text-lg font-display font-semibold text-white tracking-tight">System Settings & Gateway Configuration</h2>
                </div>
                <p className="text-zinc-400 text-xs">Verify AI security pipelines, underlying models, credentials, and diagnostic speeds.</p>
              </header>

              <div className="max-w-2xl space-y-6" id="settings-list-grid">
                
                {/* SETTING BOX 1: API */}
                <div className="border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded p-6 space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-sans font-semibold text-zinc-200 text-sm">Gemini AI Audit Pipeline Gateway</span>
                    <span className="font-mono text-[9px] text-[rgba(255,255,255,0.38)] uppercase">CREDENTIAL CONTEXT</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-zinc-950/40 border border-white/5 rounded text-xs select-text">
                      <div className="flex justify-between items-center mb-1.5 font-mono">
                        <span className="text-zinc-400 uppercase font-semibold">GEMINI_API_KEY STATE:</span>
                        <span className="text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">CONFIGURED</span>
                      </div>
                      <p className="text-zinc-400 leading-relaxed font-sans">
                        AegisGuard secures prompt analyses on the server-side, protecting sensitive prompt text from leaving safe container environments. The dynamic API key is retrieved automatically from platform secrets.
                      </p>
                    </div>
                  </div>
                </div>

                {/* SETTING BOX 2: INTENSITY */}
                <div className="border border-[rgba(255,255,255,0.06)] bg-[#070707] rounded p-6 space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-sans font-semibold text-zinc-200 text-sm">Security Diagnostic Intensity Config</span>
                    <span className="font-mono text-[9px] text-[rgba(255,255,255,0.38)] uppercase">DIAGNOSTIC COMPLIANCE</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-1 text-xs">
                        <span className="text-zinc-300 font-sans">Adversarial payload volume per vector</span>
                        <span className="text-[#FF4D1A] font-semibold font-mono">150 Payload Iterations (Thorough Scan)</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                        <div className="bg-[#FF4D1A] h-full w-[75%]" />
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-sans text-zinc-400">
                      <span>Verification model engine baseline:</span>
                      <strong className="text-zinc-200 font-mono font-medium">gemini-3.5-flash</strong>
                    </div>
                  </div>
                </div>

                {/* CRITICAL WARNING ADVISORY */}
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-sm flex items-start space-x-3 text-xs">
                  <AlertOctagon className="w-4 h-4 text-[#FF4D1A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-zinc-200 block">Advisory: Enterprise Instruction Shielding</span>
                    <p className="text-zinc-400 leading-relaxed font-sans mt-1">
                      Always run prompt scans after modifying core AI tasks. Delimiter sandboxes and zero-leak configuration rules must be tested on live models through continuous integration protocols to retain system integrity.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      )}

      {/* NEW SECURITY AUDIT DIALOG PANEL */}
      {showNewScanModal && (
        <NewScanModal 
          onClose={() => setShowNewScanModal(false)} 
          onSaveScan={(newScan) => handleSaveScan(newScan)} 
        />
      )}

    </div>
  );
}
