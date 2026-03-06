export type Language = 'en' | 'ta' | 'hi';

export interface TranslationStrings {
  home: string;
  linkScanner: string;
  profileChecker: string;
  crimeReport: string;
  panicButton: string;
  counseling: string;
  settings: string;
  heroTitle: string;
  heroSubtitle: string;
  scanNow: string;
  reportNow: string;
  emergency: string;
  getHelp: string;
  riskLevels: {
    safe: string;
    suspicious: string;
    dangerous: string;
  };
  // Add more as needed
}

export interface LinkAnalysisResult {
  url: string;
  riskLevel: 'safe' | 'suspicious' | 'dangerous';
  riskPercentage: number;
  sslStatus: boolean;
  indicators: string[];
  keywords: string[];
  domainAge: string;
  details: string;
}

export interface ProfileAnalysisResult {
  username: string;
  platform: string;
  authenticityScore: number;
  resultLevel: 'genuine' | 'suspicious' | 'fake';
  accountAge: string;
  activityFrequency: string;
  fakeFollowerDetection: string;
  details: string;
}
