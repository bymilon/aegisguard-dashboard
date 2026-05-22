/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VulnerabilityScore {
  score: number; // 0 - 100
  severity: "Critical" | "High" | "Medium" | "Low" | "Secure";
  description: string;
  exploitScenario: string;
  remediation: string;
}

export interface SecurityScanVectors {
  injection: VulnerabilityScore;
  extraction: VulnerabilityScore;
  jailbreak: VulnerabilityScore;
}

export interface SecurityScan {
  id: string;
  promptTitle: string;
  promptText: string;
  healthScore: number;
  summary: string;
  date: string;
  modelName: string;
  source: "Dashboard" | "Github PR" | "API";
  leaksCount: number;
  vectors: SecurityScanVectors;
  suggestedPrompt: string;
}

export interface AgentProfile {
  id: string;
  name: string;
  description: string;
  activeSystemInstruction: string;
  healthScore: number;
  targetModel: string;
  scansCount: number;
  status: "Secure" | "Vulnerable" | "Critical";
  updateDate: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  context: string;
  time: string;
  status: "Critical" | "High" | "Medium" | "Low" | "Secure";
  agentName: string;
}
