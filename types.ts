
export enum VerificationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  WARNING = 'WARNING'
}

export interface IntelligenceNode {
  key: string;
  value: string;
  reputation: 'NEUTRAL' | 'MALICIOUS' | 'TRUSTED';
}

export interface TechnicalReport {
  category: string;
  findings: string[];
  status: VerificationStatus;
  nodes?: IntelligenceNode[];
}

export interface VerificationResult {
  id: string;
  field: 'email' | 'phone' | 'address';
  status: VerificationStatus;
  value: string;
  confidence: number;
  report: string;
  technicalDetails: TechnicalReport[];
  sources: string[];
  intelligenceGrid: {
    ipAddress?: string;
    blacklistStatus?: string;
    dnsRecords?: string[];
    proxyDetected?: boolean;
    browserFingerprint?: string;
    countryOrigin?: string;
    domainAge?: string;
  };
  metadata: {
    checkersCount: number;
    timestamp: string;
  };
}

export interface EmlAnalysisResult {
  isMalicious: boolean;
  threatLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  senderReputation: string;
  securityHeaders: {
    spf: string;
    dkim: string;
    dmarc: string;
    receivedChain: string[];
  };
  phishingIndicators: string[];
  attachmentAnalysis?: string[];
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface VerificationInputs {
  email: string;
  phone: string;
  address: string;
}

export type ViewState = 'HOME' | 'OSINT_ENGINE' | 'ENTERPRISE' | 'API_DOCS' | 'EML_ANALYZER' | 'UPGRADE_WAITLIST';
