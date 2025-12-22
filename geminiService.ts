
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { VerificationInputs, VerificationResult, VerificationStatus, EmlAnalysisResult } from "./types";

const API_KEY = process.env.API_KEY || "";

export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: API_KEY });
};

export async function verifyDataWithDeepThinking(inputs: VerificationInputs): Promise<VerificationResult[]> {
  const ai = getGeminiClient();
  
  const systemPrompt = `You are the SignUpVerify Master OSINT Engine. 
  Your task is to analyze Email, Phone, and Address for deep-level technical validity.
  
  MANDATORY STATUS VALUES: SUCCESS, WARNING, FAILED.
  
  YOU MUST PROVIDE DEEP INTELLIGENCE:
  1. DNS: SPF, MX, TXT (DMARC/BIMI), AAA, CNAME.
  2. IP/REPUTATION: Hypothetical IP associated with domain, Blacklist checks (Spamhaus, Barracuda), Proxy/VPN detection.
  3. BEHAVIORAL: Likely browser fingerprinting associated with such signups, domain age, country origin.
  4. SOURCES: Cite 15-20 tools (Shodan, Censys, BuiltWith, ViewDNS, etc).

  Return a JSON array of VerificationResult objects. Ensure the intelligenceGrid is fully populated with technical strings.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze these credentials for SOC/Forensic grade verification:
    Email: ${inputs.email}
    Phone: ${inputs.phone}
    Address: ${inputs.address}`,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
      thinkingConfig: { thinkingBudget: 12000 },
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            field: { type: Type.STRING },
            status: { type: Type.STRING },
            value: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            report: { type: Type.STRING },
            intelligenceGrid: {
              type: Type.OBJECT,
              properties: {
                ipAddress: { type: Type.STRING },
                blacklistStatus: { type: Type.STRING },
                dnsRecords: { type: Type.ARRAY, items: { type: Type.STRING } },
                proxyDetected: { type: Type.BOOLEAN },
                browserFingerprint: { type: Type.STRING },
                countryOrigin: { type: Type.STRING },
                domainAge: { type: Type.STRING }
              }
            },
            technicalDetails: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  findings: { type: Type.ARRAY, items: { type: Type.STRING } },
                  status: { type: Type.STRING }
                }
              }
            },
            sources: { type: Type.ARRAY, items: { type: Type.STRING } },
            metadata: {
              type: Type.OBJECT,
              properties: {
                checkersCount: { type: Type.NUMBER },
                timestamp: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Parse error in verifyData:", e);
    return [];
  }
}

export async function analyzeEmlFile(content: string): Promise<EmlAnalysisResult> {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze this EML/Raw Email header content for phishing, spoofing, and malicious intent. 
    Provide a report exactly like Sublime Security / SOC Forensic analysis. 
    Detail the received chain, attachment risks, and header anomalies. \n\n ${content}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isMalicious: { type: Type.BOOLEAN },
          threatLevel: { type: Type.STRING },
          senderReputation: { type: Type.STRING },
          securityHeaders: {
            type: Type.OBJECT,
            properties: {
              spf: { type: Type.STRING },
              dkim: { type: Type.STRING },
              dmarc: { type: Type.STRING },
              receivedChain: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          phishingIndicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          attachmentAnalysis: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text);
}

export async function* streamChatResponse(message: string, history: {role: string, content: string}[]) {
  const ai = getGeminiClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'You are the SignUpVerify AI, an ultra-intelligent SOC & Forensic expert. Your style is all-black font, high-contrast, and deeply technical. Reference CVEs, OSINT methods, and dorks. End with "© 2025 SignUpVerify - All Rights Reserved".',
    },
  });

  const streamResponse = await chat.sendMessageStream({ message });
  for await (const chunk of streamResponse) {
    yield chunk.text;
  }
}
