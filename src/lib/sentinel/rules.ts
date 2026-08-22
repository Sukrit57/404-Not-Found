import type { ThreatIndicator, RiskBreakdown } from './types';

interface Rule {
  id: string;
  name: string;
  patterns: RegExp[];
  score: number;
  weight: number;
  category: string;
}

const RULES: Rule[] = [
  {
    id: 'urgency',
    name: 'Urgency Manipulation',
    patterns: [
      /immediately|urgently|within \d+ hours?|act now|hurry|last chance|don't delay|time.?s? ?running out|expires? (today|soon|now)/i,
      /suspended|closed|blocked|locked|terminated|disabled/i,
      /before it('s| is) too late|final notice|last warning/i,
    ],
    score: 25,
    weight: 0.9,
    category: 'urgency',
  },
  {
    id: 'financial_request',
    name: 'Financial Request',
    patterns: [
      /send (money|rs\.?|funds?|payment)|transfer (money|rs\.?|funds?)|pay (rs\.?|amount)/i,
      /deposit (rs\.?|amount|money)|wire (transfer|money)/i,
      /upfront|processing fee|service charge|activation fee|handling fee/i,
      /claim (prize|reward|money|winning)/i,
    ],
    score: 20,
    weight: 0.85,
    category: 'financial_request',
  },
  {
    id: 'credential_request',
    name: 'Credential Request',
    patterns: [
      /share (otp|pin|password|code|cvv|security code)/i,
      /send (otp|pin|password|code|cvv|security code)/i,
      /enter (otp|pin|password|code|verification)/i,
      /verify (your|account|identity) (details|information|credentials)/i,
      /confirm (your|account) (password|pin|otp|code)/i,
      /what('s| is) your (otp|pin|password|cvv)/i,
    ],
    score: 25,
    weight: 0.95,
    category: 'credential_request',
  },
  {
    id: 'suspicious_link',
    name: 'Suspicious Link',
    patterns: [
      /click (here|this|below|the link)/i,
      /http[s]?:\/\/[^\s]+/i,
      /bit\.ly|tinyurl|t\.co|short\.to|rb\.gy/i,
      /verify.*link|link.*verify/i,
      /login.*page|sign.?in.*page/i,
    ],
    score: 15,
    weight: 0.7,
    category: 'suspicious_link',
  },
  {
    id: 'reward_manipulation',
    name: 'Reward Manipulation',
    patterns: [
      /congratulations|you('ve| have) won|winner|lucky/i,
      /prize|reward|bonus|gift|cashback|free/i,
      /guaranteed (return|profit|income|earning)/i,
      /(\d+)% (return|profit|interest|annual|monthly)/i,
      /double (your|the) money/i,
    ],
    score: 20,
    weight: 0.8,
    category: 'reward_manipulation',
  },
  {
    id: 'impersonation',
    name: 'Impersonation',
    patterns: [
      /this is (the|your) (bank|manager|director|official|support|team)/i,
      /(bank|police|government|rbi|rna|court) (notice|alert|warning|message)/i,
      /official (notice|communication|message|letter)/i,
      /your (account|card|wallet) (has been|is being) (compromised|hacked|stolen)/i,
    ],
    score: 20,
    weight: 0.85,
    category: 'impersonation',
  },
  {
    id: 'threat_language',
    name: 'Threat Language',
    patterns: [
      /account (will be|will be|is going to be) (closed|suspended|blocked|terminated)/i,
      /legal (action|proceedings|notice)/i,
      /arrest|warrant|police|court/i,
      /penalty|fine|penalties/i,
      /consequences?|failure to (comply|respond|act)/i,
    ],
    score: 20,
    weight: 0.8,
    category: 'threat_language',
  },
  {
    id: 'investment_scam',
    name: 'Investment Promise',
    patterns: [
      /guaranteed (return|profit|income)/i,
      /risk.?free|no.?risk|zero.?risk/i,
      /double|triple|x(\d+)|(\d+)x (return|profit)/i,
      /passive income|financial freedom|be your own boss/i,
      /mlm|multi.?level|network marketing/i,
    ],
    score: 15,
    weight: 0.75,
    category: 'investment_scam',
  },
  {
    id: 'social_engineering',
    name: 'Social Engineering',
    patterns: [
      /keep (this |it )?(confidential|secret|private|between us)/i,
      /don('t| not) tell (anyone|them|nobody)/i,
      /trust me|believe me|i('m| am) (helping|doing this for) you/i,
      /limited (time|offer|spots?|availability)/i,
      /exclusive (offer|deal|opportunity)/i,
    ],
    score: 10,
    weight: 0.6,
    category: 'social_engineering',
  },
  {
    id: 'payment_destination',
    name: 'Unusual Payment Destination',
    patterns: [
      /pay (to|to the following|into) (account|wallet|number)/i,
      /send (to|money to) (this|following)/i,
      /googlepay|phonepe|paytm|esewa|khalti|imepay/i,
      /wallet|upi|vpa|iban|swift/i,
    ],
    score: 10,
    weight: 0.5,
    category: 'payment_destination',
  },
];

function extractUrls(text: string): string[] {
  const urlPattern = /https?:\/\/[^\s<>"{}|\\^`\[\]]+/gi;
  return text.match(urlPattern) || [];
}

export function analyzeRules(text: string): { indicators: ThreatIndicator[]; breakdown: RiskBreakdown[]; totalScore: number } {
  const indicators: ThreatIndicator[] = [];
  const breakdown: RiskBreakdown[] = [];
  let totalScore = 0;

  for (const rule of RULES) {
    const matched = rule.patterns.some(p => p.test(text));
    breakdown.push({
      indicator: rule.name,
      score: matched ? rule.score : 0,
      weight: rule.weight,
      detected: matched,
    });
    if (matched) {
      indicators.push({
        id: rule.id,
        name: rule.name,
        score: rule.score,
        weight: rule.weight,
        evidence: `Detected pattern: ${rule.name.toLowerCase()}`,
        type: 'FACT',
      });
      totalScore += rule.score * rule.weight;
    }
  }

  // Bonus for URL presence
  const urls = extractUrls(text);
  if (urls.length > 0 && !indicators.find(i => i.id === 'suspicious_link')) {
    totalScore += 5;
  }

  return {
    indicators,
    breakdown,
    totalScore: Math.min(100, Math.round(totalScore)),
  };
}

export function getUrls(text: string): string[] {
  return extractUrls(text);
}

export { RULES };
