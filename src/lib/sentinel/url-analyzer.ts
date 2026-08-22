import type { AnalysisResult, ThreatIndicator, RiskBreakdown } from './types';

interface URLStructuralAnalysis {
  url: string;
  isHttps: boolean;
  domain: string;
  tld: string;
  subdomains: string[];
  hasIPAddress: boolean;
  hasEncodedChars: boolean;
  suspiciousTld: boolean;
  excessiveSubdomains: boolean;
  hasLookalike: boolean;
  suspiciousLength: boolean;
  hasBitlyOrShortener: boolean;
  riskScore: number;
  riskFactors: string[];
}

const SUSPICIOUS_TLDS = ['.xyz', '.top', '.buzz', '.club', '.online', '.site', '.work', '.click', '.link', '.info', '.tk', '.ml', '.ga', '.cf'];
const LOOKALIKE_DOMAINS = ['paypa1', 'goog1e', 'amaz0n', 'faceb00k', 'micros0ft', 'appl3', 'g0ogle'];
const URL_SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'short.to', 'rb.gy', 'ow.ly', 'is.gd', 'buff.ly'];

export function analyzeURL(url: string): URLStructuralAnalysis {
  const factors: string[] = [];
  let score = 0;

  const isHttps = url.startsWith('https://');
  if (!isHttps) {
    factors.push('Not using HTTPS — connection is not encrypted');
    score += 15;
  }

  let domain = '';
  let tld = '';
  let subdomains: string[] = [];
  let hasIPAddress = false;
  let hasEncodedChars = false;
  let hasLookalike = false;
  let hasBitlyOrShortener = false;

  try {
    const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
    const hostname = urlObj.hostname;
    const parts = hostname.split('.');
    domain = hostname;
    tld = '.' + (parts[parts.length - 1] || '');
    subdomains = parts.length > 2 ? parts.slice(0, -2) : [];
    hasIPAddress = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname);
    hasEncodedChars = url.includes('%') || url.includes('&') || url.includes('#');
    hasLookalike = LOOKALIKE_DOMAINS.some(ld => hostname.toLowerCase().includes(ld));
    hasBitlyOrShortener = URL_SHORTENERS.some(s => hostname.toLowerCase().includes(s));
  } catch {
    domain = url;
  }

  if (hasIPAddress) {
    factors.push('Domain is an IP address — unusual for legitimate services');
    score += 20;
  }

  if (hasEncodedChars) {
    factors.push('URL contains encoded characters — may be attempting to obscure destination');
    score += 10;
  }

  if (hasLookalike) {
    factors.push('Domain appears to mimic a well-known brand (lookalike domain)');
    score += 25;
  }

  if (hasBitlyOrShortener) {
    factors.push('URL uses a link shortener — actual destination is hidden');
    score += 15;
  }

  const suspiciousTld = SUSPICIOUS_TLDS.some(t => tld.toLowerCase() === t);
  if (suspiciousTld) {
    factors.push(`TLD "${tld}" is commonly associated with suspicious sites`);
    score += 10;
  }

  const excessiveSubdomains = subdomains.length > 2;
  if (excessiveSubdomains) {
    factors.push('Excessive subdomain levels — may be disguising the actual domain');
    score += 10;
  }

  const suspiciousLength = url.length > 100;
  if (suspiciousLength) {
    factors.push('Unusually long URL — may contain obfuscated parameters');
    score += 5;
  }

  return {
    url,
    isHttps,
    domain,
    tld,
    subdomains,
    hasIPAddress,
    hasEncodedChars,
    suspiciousTld,
    excessiveSubdomains,
    hasLookalike,
    suspiciousLength,
    hasBitlyOrShortener,
    riskScore: Math.min(100, score),
    riskFactors: factors,
  };
}

export function analyzeURLAsResult(url: string): AnalysisResult {
  const analysis = analyzeURL(url);
  const indicators: ThreatIndicator[] = [];
  const breakdown: RiskBreakdown[] = [];

  const checks = [
    { name: 'HTTPS Security', detected: !analysis.isHttps, score: 15 },
    { name: 'IP Address Domain', detected: analysis.hasIPAddress, score: 20 },
    { name: 'Lookalike Domain', detected: analysis.hasLookalike, score: 25 },
    { name: 'URL Shortener', detected: analysis.hasBitlyOrShortener, score: 15 },
    { name: 'Suspicious TLD', detected: analysis.suspiciousTld, score: 10 },
    { name: 'Excessive Subdomains', detected: analysis.excessiveSubdomains, score: 10 },
    { name: 'Encoded Characters', detected: analysis.hasEncodedChars, score: 10 },
    { name: 'Suspicious Length', detected: analysis.suspiciousLength, score: 5 },
  ];

  for (const check of checks) {
    breakdown.push({ indicator: check.name, score: check.detected ? check.score : 0, weight: 0.8, detected: check.detected });
    if (check.detected) {
      indicators.push({ id: check.name.toLowerCase().replace(/\s/g, '_'), name: check.name, score: check.score, weight: 0.8, evidence: `Structural analysis: ${check.name} detected`, type: 'FACT' });
    }
  }

  const severity = analysis.riskScore >= 60 ? 'HIGH' : analysis.riskScore >= 30 ? 'MODERATE' : 'LOW';
  const explanation = indicators.length === 0
    ? 'No structural anomalies detected. Note: Reputation verification is unavailable. This result is based only on structural analysis.'
    : `Structural analysis of this URL found ${indicators.length} concern${ indicators.length > 1 ? 's' : '' }. Reputation data is not available — this assessment is based solely on URL structure.`;

  return {
    id: `url-${Date.now()}`,
    timestamp: new Date().toISOString(),
    input: url,
    messageType: 'unknown',
    senderType: 'unknown',
    riskScore: analysis.riskScore,
    severity: severity as 'HIGH' | 'MODERATE' | 'LOW',
    confidence: indicators.length > 0 ? 0.65 : 0.35,
    confidenceLevel: indicators.length > 0 ? 'MODERATE' : 'LOW',
    primaryThreat: indicators.length > 0 ? 'phishing' : 'benign',
    secondaryThreats: [],
    indicators,
    riskBreakdown: breakdown,
    extractedEntities: [{ type: 'url', value: url, startIndex: 0, endIndex: url.length }],
    explanation,
    whyFlagged: indicators.map((ind, idx) => ({ index: idx + 1, title: ind.name, detail: ind.evidence, type: 'FACT' as const })),
    facts: indicators.map(i => `URL structural finding: ${i.name}`),
    inferences: [],
    predictions: analysis.riskScore > 50 ? ['If this URL is malicious, it may attempt to capture credentials or personal information'] : [],
    attackPath: [],
    threatForecasts: [],
    recommendations: [
      'Never enter credentials on a site you reached via a message link.',
      'Navigate to the site directly by typing the address in your browser.',
      'Reputation verification unavailable — exercise additional caution.',
    ],
    timeline: [{ step: 'NOW', label: 'URL Analyzed', status: 'detected', detail: 'Structural analysis completed' }],
    isDemo: false,
  };
}
