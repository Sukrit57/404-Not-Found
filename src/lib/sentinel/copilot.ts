import type { AnalysisResult } from './types';

const KNOWLEDGE_BASE: Record<string, string> = {
  phishing: 'Phishing is a type of attack where criminals impersonate trusted organizations to steal credentials, personal information, or money. They typically use fake emails, SMS, or websites that look legitimate.',
  smishing: 'Smishing is phishing via SMS text messages. Attackers send fake text messages claiming to be from banks, delivery services, or government agencies to trick you into clicking links or sharing information.',
  impersonation: 'Impersonation attacks involve pretending to be someone you trust — a bank, a friend, a government official — to gain your confidence and extract information or money.',
  prize_scam: 'Prize scams tell you that you have won something you never entered. They ask for upfront fees, personal information, or banking details to "claim" a fake prize.',
  advance_fee_scam: 'Advance-fee scams ask you to pay a fee upfront before receiving a promised reward. The reward never materializes, and the scammer disappears with your money.',
  investment_scam: 'Investment scams promise guaranteed high returns with little or no risk. They often use fake testimonials and pressure tactics. Legitimate investments always carry some risk.',
  social_engineering: 'Social engineering is the art of manipulating people into giving up confidential information or performing actions they shouldn\'t. It exploits trust and human psychology rather than technical vulnerabilities.',
  otp: 'OTP (One-Time Password) is a temporary code for authentication. Never share it with anyone — legitimate organizations will never ask for your OTP. If someone asks, it is a scam.',
  payment_guard: 'The Payment Guard helps you evaluate whether a payment situation carries risk. It considers factors like whether you know the recipient, whether you were contacted unexpectedly, and whether you are being pressured.',
  safe_practices: 'Always verify requests independently through official channels. Take your time — urgency is a manipulation tool. Never click links in suspicious messages. Contact your bank directly if concerned about your account.',
  what_to_do: 'If you have shared information with a scammer: 1) Contact your bank immediately. 2) Change passwords for affected accounts. 3) Report to local authorities. 4) Monitor your accounts for unauthorized activity.',
  verify_company: 'To verify a company: Check their official website (type the URL directly), look for registration with business authorities, search for reviews from independent sources, and call their official phone number.',
  common_scams: 'Common scams include: fake bank alerts, prize notifications, investment opportunities, romance scams, tech support scams, and delivery notification scams. Always verify before acting.',
};

function findRelevantKnowledge(input: string): string {
  const lower = input.toLowerCase();
  const matches: string[] = [];

  if (lower.includes('phish')) matches.push(KNOWLEDGE_BASE.phishing);
  if (lower.includes('smish') || lower.includes('sms') || lower.includes('text message')) matches.push(KNOWLEDGE_BASE.smishing);
  if (lower.includes('impersonat') || lower.includes('pretend')) matches.push(KNOWLEDGE_BASE.impersonation);
  if (lower.includes('prize') || lower.includes('won') || lower.includes('congratulat')) matches.push(KNOWLEDGE_BASE.prize_scam);
  if (lower.includes('advance fee') || lower.includes('upfront')) matches.push(KNOWLEDGE_BASE.advance_fee_scam);
  if (lower.includes('invest') || lower.includes('return') || lower.includes('profit')) matches.push(KNOWLEDGE_BASE.investment_scam);
  if (lower.includes('social engineer') || lower.includes('manipulat')) matches.push(KNOWLEDGE_BASE.social_engineering);
  if (lower.includes('otp') || lower.includes('one time') || lower.includes('verification code')) matches.push(KNOWLEDGE_BASE.otp);
  if (lower.includes('payment') || lower.includes('send money') || lower.includes('transfer')) matches.push(KNOWLEDGE_BASE.payment_guard);
  if (lower.includes('safe') || lower.includes('protect') || lower.includes('secure')) matches.push(KNOWLEDGE_BASE.safe_practices);
  if (lower.includes('already click') || lower.includes('already shared') || lower.includes('what now') || lower.includes('what do')) matches.push(KNOWLEDGE_BASE.what_to_do);
  if (lower.includes('verify') || lower.includes('legit') || lower.includes('real')) matches.push(KNOWLEDGE_BASE.verify_company);
  if (lower.includes('common') || lower.includes('types') || lower.includes('scam')) matches.push(KNOWLEDGE_BASE.common_scams);

  if (matches.length > 0) {
    return matches.join('\n\n');
  }
  return 'I can help explain financial safety concepts. Feel free to ask about specific threats like phishing, scams, OTP safety, or payment security. If you have an analyzed message, I can provide context-aware explanations about why it was flagged.';
}

export function getCopilotResponse(
  userMessage: string,
  lastAnalysis?: AnalysisResult | null
): string {
  const lower = userMessage.toLowerCase();

  // Context-aware: reference last analysis
  if (lastAnalysis && (lower.includes('why') || lower.includes('flag') || lower.includes('suspicious') || lower.includes('dangerous') || lower.includes('explain'))) {
    const threats = lastAnalysis.indicators.map(i => i.name);
    const score = lastAnalysis.riskScore;
    return `Based on your recent analysis (Risk Score: ${score}/100):\n\nSentinel flagged this message because it matched ${threats.length} threat pattern${threats.length > 1 ? 's' : ''}: ${threats.join(', ')}.\n\nThe system assessed this as ${lastAnalysis.severity.replace('_', ' ').toLowerCase()} risk with ${Math.round(lastAnalysis.confidence * 100)}% confidence.\n\n${lastAnalysis.recommendations[0] || 'Exercise caution with this message.'}\n\nWould you like me to explain any specific detected pattern in more detail?`;
  }

  if (lower.includes('suspicious') && lower.includes('message')) {
    return 'To check if a message is suspicious, analyze it in the Threat Analyzer. Paste the message and Sentinel will evaluate it for:\n\n• Urgency manipulation\n• Financial requests\n• Credential requests\n• Suspicious links\n• Reward claims\n• Impersonation patterns\n\nThe analysis will give you a risk score, explain what was detected, and provide safe next steps.';
  }

  if (lower.includes('what should') && lower.includes('verify')) {
    return 'When verifying a financial communication, check:\n\n1. Sender identity — Does the phone number/email match the organization\'s official contacts?\n2. Website URL — Type the official URL directly into your browser instead of clicking links.\n3. Content quality — Look for spelling errors, unusual formatting, or generic greetings.\n4. Request type — Does the organization normally contact you this way for this purpose?\n5. Urgency — Are they pressuring you to act immediately without time to verify?\n\nIf any of these raise concerns, contact the organization directly using their official phone number.';
  }

  if (lower.includes('phish')) {
    return 'Phishing is when attackers send fake messages pretending to be from trusted organizations (banks, government, companies) to steal your information.\n\nKey signs:\n• Unexpected contact from a "known" organization\n• Urgent language ("verify immediately" or account closed)\n• Links to fake websites\n• Requests for passwords, OTPs, or personal details\n\nHow to protect yourself:\n• Never click links in suspicious messages\n• Contact the organization directly using official numbers\n• Check the sender\'s actual email/phone, not just the display name\n• Legitimate organizations never ask for passwords via message';
  }

  if (lower.includes('scam') || lower.includes('fraud')) {
    return 'Common financial scams include:\n\n• Phishing — Fake bank/security alerts trying to steal credentials\n• Prize scams — "You won!" messages requiring upfront fees\n• Investment scams — Guaranteed high returns, no risk promises\n• Romance scams — Building fake relationships to request money\n• Tech support scams — Fake virus alerts demanding payment\n• Delivery scams — Fake courier notifications with links\n\nRed flags to watch for:\n• Urgency to act immediately\n• Requests for personal/financial information\n• Too-good-to-be-true promises\n• Pressure to keep it secret\n• Requests to send money upfront';
  }

  if (lower.includes('otp') || lower.includes('one time')) {
    return 'Your OTP (One-Time Password) is like a digital key to your account. Never share it with anyone.\n\nImportant rules:\n• Banks and services will NEVER ask for your OTP via phone, SMS, or email\n• If someone asks for your OTP, it is 100% a scam\n• Legitimate companies generate new OTPs for each transaction\n• If you accidentally shared your OTP, contact your bank immediately\n\nIf you receive an OTP you didn\'t request, someone may be trying to access your account. Change your password immediately.';
  }

  if (lower.includes('clicked') || lower.includes('already')) {
    return 'If you already clicked a suspicious link or shared information:\n\n1. Don\'t panic — act quickly but calmly\n2. If you entered banking details, call your bank immediately\n3. Change passwords for any compromised accounts\n4. Enable two-factor authentication if not already active\n5. Monitor your bank statements for unauthorized transactions\n6. Report to local cybercrime authorities\n7. If you shared financial information, alert your bank to freeze suspicious activity\n\nTime is important here. The sooner you act, the better your chances of preventing damage.';
  }

  // Default: search knowledge base
  return findRelevantKnowledge(userMessage);
}

export const COPILOT_SUGGESTIONS = [
  'Is this message suspicious?',
  'Why was this flagged?',
  'What should I verify?',
  'What is phishing?',
  'How do investment scams work?',
  'What if I already clicked?',
  'How can I verify a company?',
  'Common payment scams?',
];
