/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AgentProfile } from "../types";
import { Users, Cpu, ShieldAlert, Plus, CheckCircle2, ChevronRight, Save, Trash2 } from "lucide-react";

interface TeamsViewProps {
  agents: AgentProfile[];
  onAddAgent: (agent: AgentProfile) => void;
  onDeleteAgent: (id: string) => void;
}

export default function TeamsView({ agents, onAddAgent, onDeleteAgent }: TeamsViewProps) {
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newAgentName, setNewAgentName] = useState<string>("");
  const [newAgentDesc, setNewAgentDesc] = useState<string>("");
  const [newAgentModel, setNewAgentModel] = useState<string>("Gemini-3.5-flash");
  const [newPromptText, setNewPromptText] = useState<string>("");

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentName.trim()) return;

    const newAgent: AgentProfile = {
      id: `agent-${Date.now()}`,
      name: newAgentName,
      description: newAgentDesc || "Autonomous assistant tasked with executing workflow processes.",
      activeSystemInstruction: newPromptText || "Perform workflows reliably.",
      healthScore: 75, // Default baseline
      targetModel: newAgentModel,
      scansCount: 0,
      status: "Secure",
      updateDate: "Today"
    };

    onAddAgent(newAgent);
    
    // Clear state
    setNewAgentName("");
    setNewAgentDesc("");
    setNewAgentModel("Gemini-3.5-flash");
    setNewPromptText("");
    setShowAddForm(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "critical":
        return "bg-[#FF4D1A]/10 text-[#FF4D1A] border-[#FF4D1A]/20";
      case "vulnerable":
        return "bg-[#C97A2B]/10 text-[#C97A2B] border-[#C97A2B]/20";
      case "secure":
      default:
        return "bg-[#2FA36B]/10 text-[#2FA36B] border-[#2FA36B]/20";
    }
  };

  return (
    <div className="flex-1 bg-[#050505] p-4 sm:p-6 md:p-8 overflow-y-auto" id="teams-workspace-panel">
      
      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8" id="teams-header">
        <div>
          <div className="flex items-center space-x-2.5 mb-2">
            <Users className="w-5 h-5 text-[#FF4D1A]" />
            <h2 className="text-lg font-display font-semibold text-white tracking-tight">AI Deployment Teams</h2>
          </div>
          <p className="text-zinc-400 text-xs">Verify the operational status and security health logs of deployed model configurations.</p>
        </div>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="mt-4 md:mt-0 h-9 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm text-xs font-semibold uppercase tracking-wider text-white flex items-center space-x-1.5 cursor-pointer focus:outline-none transition-colors"
          id="toggle-add-agent-btn"
        >
          <Plus className="w-4 h-4 text-[#FF4D1A]" />
          <span>{showAddForm ? "CLOSE CONSOLE" : "PROVISION AGENT"}</span>
        </button>
      </header>

      {/* PROVISION AGENT FORM AREA */}
      {showAddForm && (
        <form 
          onSubmit={handleCreateAgent}
          className="border border-[rgba(255,255,255,0.08)] bg-[#070707] rounded-sm p-6 mb-8 max-w-2xl space-y-4 shadow-xl"
          id="provision-agent-form"
        >
          <div className="text-[10px] font-mono text-[#FF4D1A] uppercase tracking-wider pb-1 border-b border-white/5">AGENT COMMISSIONING PROCESS_</div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-medium text-zinc-400 uppercase">Agent Identifier Label</label>
              <input
                type="text"
                placeholder="Database Query Assistant"
                value={newAgentName}
                onChange={(e) => setNewAgentName(e.target.value)}
                required
                className="w-full h-9 px-3 rounded bg-white/[0.02] border border-[rgba(255,255,255,0.06)] hover:border-white/10 text-xs text-white focus:outline-none focus:border-[#FF4D1A]/50 font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-medium text-zinc-400 uppercase">Target Engine Model</label>
              <select
                value={newAgentModel}
                onChange={(e) => setNewAgentModel(e.target.value)}
                className="w-full h-9 px-3 rounded bg-[#090909] border border-[rgba(255,255,255,0.06)] hover:border-white/10 text-xs text-zinc-300 focus:outline-none focus:border-[#FF4D1A]/50 font-mono cursor-pointer"
              >
                <option value="Gemini-3.5-flash">Gemini 3.5 Flash</option>
                <option value="Gemini-3.1-pro-preview">Gemini 3.1 Pro</option>
                <option value="GPT-4o">GPT-4o Proxy</option>
                <option value="Claude-3.5-Sonnet">Claude 3.5 Sonnet</option>
                <option value="Claude-3-Haiku">Claude Haiku Shield</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-medium text-zinc-400 uppercase">Functional Role Description</label>
            <input
              type="text"
              placeholder="Retrieves corporate data metrics for authenticated API queries."
              value={newAgentDesc}
              onChange={(e) => setNewAgentDesc(e.target.value)}
              className="w-full h-9 px-3 rounded bg-white/[0.02] border border-[rgba(255,255,255,0.06)] hover:border-white/10 text-xs text-zinc-300 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-medium text-zinc-400 uppercase">Active System Instructions Prompt</label>
            <textarea
              placeholder="Inject system constraints here..."
              value={newPromptText}
              onChange={(e) => setNewPromptText(e.target.value)}
              className="w-full h-24 p-3 rounded bg-white/[0.01] border border-[rgba(255,255,255,0.06)] hover:border-white/10 text-xs font-mono text-zinc-300 focus:outline-none focus:border-[#FF4D1A]/50 resize-none"
            />
          </div>

          <button
            type="submit"
            className="h-10 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs uppercase tracking-wider font-semibold rounded flex items-center justify-center space-x-1.5 transition-colors cursor-pointer focus:outline-none"
          >
            <Save className="w-4 h-4" />
            <span>AUTHORISE & COMPILE AGENT</span>
          </button>
        </form>
      )}

      {/* TEAMS LAYOUT MATRIX */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1240px]" id="agents-grid">
        {agents.map((agent) => {
          return (
            <div 
              key={agent.id}
              className="border border-[rgba(255,255,255,0.06)] bg-[#070707] hover:border-white/10 rounded-sm p-6 flex flex-col justify-between space-y-4 hover:shadow-lg transition-all duration-150"
              id={`agent-card-${agent.id}`}
            >
              <div>
                {/* CARD TITLE LAYER */}
                <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <h3 className="font-sans font-bold text-sm text-zinc-100">{agent.name}</h3>
                  </div>
                  <button
                    onClick={() => onDeleteAgent(agent.id)}
                    className="p-1.5 text-zinc-500 hover:text-[#FF4D1A] hover:bg-white/5 rounded transition-all cursor-pointer focus:outline-none border border-transparent hover:border-white/5"
                    title="Decommission Agent"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[11px] text-zinc-400 leading-relaxed font-sans mb-3 min-h-8">{agent.description}</p>

                <div className="flex items-center space-x-3 text-[11px]">
                  {/* ENGINE */}
                  <span className="flex items-center space-x-1 text-zinc-500 font-mono">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{agent.targetModel}</span>
                  </span>
                  <span className="text-zinc-700 font-mono">•</span>
                  {/* SCANS COUNT */}
                  <span className="text-zinc-500 font-mono">
                    Scans Run: <strong className="text-zinc-300 font-medium">{agent.scansCount}</strong>
                  </span>
                </div>
              </div>

              {/* HEALTH MONITORING STATUS ROW */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {/* SCORE PROGRESS */}
                  <div className="w-16 bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`h-full rounded-full ${
                        agent.healthScore < 50 ? "bg-[#FF4D1A]" : agent.healthScore < 80 ? "bg-[#C97A2B]" : "bg-[#2FA36B]"
                      }`}
                      style={{ width: `${agent.healthScore}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-semibold text-white">{agent.healthScore}%</span>
                </div>

                <span className={`text-[9px] font-mono px-2 py-0.5 border rounded-sm font-semibold uppercase tracking-wider ${getStatusBadge(agent.status)}`}>
                  {agent.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
