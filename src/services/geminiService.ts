import { GoogleGenAI, Type } from "@google/genai";
import { LinkAnalysisResult, ProfileAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const analyzeLink = async (url: string): Promise<LinkAnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this URL for potential phishing or security risks: ${url}. Provide a detailed security report.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          url: { type: Type.STRING },
          riskLevel: { type: Type.STRING, description: "safe, suspicious, or dangerous" },
          riskPercentage: { type: Type.NUMBER },
          sslStatus: { type: Type.BOOLEAN },
          indicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          domainAge: { type: Type.STRING },
          details: { type: Type.STRING }
        },
        required: ["url", "riskLevel", "riskPercentage", "sslStatus", "indicators", "keywords", "domainAge", "details"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const analyzeProfile = async (username: string, platform: string): Promise<ProfileAnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this social media profile for authenticity: Username/Link: ${username}, Platform: ${platform}. Is it likely a fake profile or bot?`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          username: { type: Type.STRING },
          platform: { type: Type.STRING },
          authenticityScore: { type: Type.NUMBER },
          resultLevel: { type: Type.STRING, description: "genuine, suspicious, or fake" },
          accountAge: { type: Type.STRING },
          activityFrequency: { type: Type.STRING },
          fakeFollowerDetection: { type: Type.STRING },
          details: { type: Type.STRING }
        },
        required: ["username", "platform", "authenticityScore", "resultLevel", "accountAge", "activityFrequency", "fakeFollowerDetection", "details"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
