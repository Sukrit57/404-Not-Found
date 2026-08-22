// Main Threat Analyzer - orchestrates the detection pipeline
import {
  ThreatsAnalysisResult,
  ThreatCategory,
  ThreatIndicator,
} from "@/types/sentinel";
import {
  extractSignals,
  applyRules,
  calculateRiskFactors,
  calculateConfidence,
  classifyThreat,
} from "./rules";
import { calculateRiskScore, getSeverity } from "./scoring";

export interface AnalysisInput {
  content: string;
  messageType?: string;
  senderType?: string;
}

// Generate detailed explanation based on detected threats
function generateExplanation(
  category: ThreatCategory,
  content: string,
  detectedIndicators: ThreatIndicator[]
): string {
  const explanations: Record<ThreatCategory, string> = {
    "phishing":
      "This message shows characteristics of phishing - an attempt to collect your credentials through deception. Phishing attacks often impersonate legitimate organizations using urgent language and suspicious links.",
    "smishing":
      "This appears to be smishing (SMS phishing) - a phishing attack delivered via text message. It typically uses urgency and requests immediate action or sensitive information.",
    "impersonation":
      "This message appears to impersonate a legitimate organization or authority. Scammers use impersonation to build false trust before making requests.",
    "prize-scam":
      "This matches the pattern of a prize or reward scam. You're told you've won something and must pay a fee or provide personal information to claim it. Legitimate prizes never require upfront payments.",
    "advance-fee-scam":
      "This appears to be an advance-fee scam. You're asked to pay a fee upfront for something (processing, verification, delivery) that either doesn't exist or wouldn't cost money from a legitimate source.",
    "investment-scam":
      "This shows characteristics of an investment scam - promises of guaranteed or unusually high returns. Legitimate investments never guarantee returns and are regulated.",
    "fake-job-scam":
      "This appears to be a fake job offer. Scammers create job postings to collect personal information or request upfront payments for training or processing.",
    "fake-support-scam":
      "This appears to pose as customer support. Scammers impersonate support teams to collect credentials or payment information.",
    "payment-fraud":
      "This shows indicators of payment fraud. You're being pressured to send money, often with urgency or using emotional manipulation.",
    "credential-theft":
      "This message requests sensitive credentials (password, OTP, PIN, account details). Legitimate organizations never request these via unsolicited messages.",
    "account-takeover":
      "This shows patterns of an account takeover attempt. You're pressured to verify your account or update information urgently, which could lead to account compromise.",
    "social-engineering":
      "This message uses social engineering tactics - psychological manipulation to trick you into revealing information or taking an unsafe action.",
    "suspicious-transaction":
      "This transaction shows some suspicious characteristics that warrant verification before proceeding.",
    "unknown":
      "This message contains some unusual elements that couldn't be classified with high confidence. Exercise caution and verify any requests independently.",
    "benign":
      "This message appears to be legitimate. It doesn't contain typical scam indicators. However, always verify important requests through official channels.",
  };

  return (
    explanations[category] ||
    "This message requires careful consideration. Verify any requests through official channels before responding."
  );
}

// Generate safe recommendations
function generateRecommendations(category: ThreatCategory): string[] {
  const recommendations: Record<ThreatCategory, string[]> = {
    "phishing": [
      "Do not click any links in this message",
      "Do not enter your login credentials",
      "Do not respond with personal or financial information",
      "Contact the organization directly using a known, verified phone number or website",
      "Report the message to the organization and to your phone service provider",
    ],
    "smishing": [
      "Do not click any links",
      "Do not respond to the message",
      "Do not call any phone numbers provided in the message",
      "Contact your bank or organization directly using an official number",
      "Delete the message and report it",
    ],
    "impersonation": [
      "Verify the sender independently through an official channel",
      "Use contact information from the official website or back of your card, not from the message",
      "Be skeptical of any urgent requests that pressure you to act quickly",
      "Ask for credentials or employee ID numbers that you can verify",
    ],
    "prize-scam": [
      "Remember: You cannot win something you didn't enter",
      "Legitimate companies never ask for money or fees to claim prizes",
      "Do not send any money or personal information",
      "If you're interested, research the organization independently",
      "Report the message to authorities",
    ],
    "advance-fee-scam": [
      "Legitimate services do not require payment or fees upfront for processing",
      "Do not send any money regardless of the promised benefits",
      "Pause and verify through official channels",
      "If something seems too good to be true, it probably is",
    ],
    "investment-scam": [
      "No legitimate investment guarantees returns",
      "Be highly skeptical of promises of high or quick returns",
      "Verify any investment opportunity through official financial regulators",
      "Consult a licensed financial advisor before investing",
      "Do not invest based solely on unsolicited messages",
    ],
    "fake-job-scam": [
      "Be cautious of job offers that come unsolicited",
      "Legitimate employers don't ask for money or fees to apply or start working",
      "Verify the company and job posting on official websites",
      "Research the company and interviewer independently",
      "Never pay money for job applications or training",
    ],
    "fake-support-scam": [
      "Legitimate support teams don't contact you unsolicited with urgent problems",
      "Do not provide credentials, passwords, or remote access",
      "Hang up and call the organization's official support number",
      "Use the contact information on your account or official website",
    ],
    "payment-fraud": [
      "Pause and verify the transaction details independently",
      "Confirm the recipient and purpose through a trusted channel",
      "Do not allow pressure to make you rush",
      "Verify any urgent requests through official channels",
    ],
    "credential-theft": [
      "Never share passwords, OTPs, PINs, or credentials via message",
      "Legitimate organizations never request these details via message",
      "Change your password immediately if you've shared it",
      "Enable two-factor authentication on your accounts",
      "Contact the organization if you're unsure",
    ],
    "account-takeover": [
      "Verify the request through an official channel",
      "Use contact information you know is correct, not from the message",
      "Do not click links in unsolicited messages",
      "Change your password if you're concerned",
      "Contact your bank or service provider directly",
    ],
    "social-engineering": [
      "Take time to think before responding",
      "Verify requests through official channels",
      "Do not feel pressured by urgency or emotional appeals",
      "Consult with someone you trust",
      "Trust your instincts if something feels wrong",
    ],
    "suspicious-transaction": [
      "Verify all transaction details before confirming",
      "Use official channels to confirm the recipient",
      "Be especially careful with new or unfamiliar recipients",
      "Ask for alternative verification methods",
    ],
    "unknown": [
      "Exercise caution and verify any requests independently",
      "Do not share personal or financial information",
      "Contact the organization directly if you're unsure",
      "Trust your instincts if something feels wrong",
    ],
    "benign": [
      "This appears to be a legitimate message",
      "Still verify important requests through official channels",
      "If you have any concerns, contact the organization directly",
    ],
  };

  return (
    recommendations[category] || [
      "Exercise caution and verify any requests independently",
    ]
  );
}

// Generate threat predictions (possible attack path)
function generatePredictions(
  category: ThreatCategory,
  content: string
): Array<{ stage: string; description: string; probability: string }> {
  const basePredictions: Record<ThreatCategory, Array<{ stage: string; description: string; probability: string }>> = {
    "phishing": [
      {
        stage: "User receives message",
        description: "Phishing message with credentials or payment request",
        probability: "DETECTED",
      },
      {
        stage: "User pressure",
        description: "Urgency and emotional manipulation pressure user to act quickly",
        probability: "LIKELY",
      },
      {
        stage: "Link click",
        description: "User clicks link to fake verification website",
        probability: "POSSIBLE",
      },
      {
        stage: "Credential entry",
        description: "User enters login credentials on fake website",
        probability: "POTENTIAL",
      },
      {
        stage: "Account compromise",
        description: "Attacker uses credentials to access real account",
        probability: "PREDICTED",
      },
    ],
    "prize-scam": [
      {
        stage: "Prize notification",
        description: "User is told they've won a prize or reward",
        probability: "DETECTED",
      },
      {
        stage: "Payment request",
        description: "User is asked to pay a fee to claim the prize",
        probability: "LIKELY",
      },
      {
        stage: "Payment sent",
        description: "User sends money to claim prize",
        probability: "POSSIBLE",
      },
      {
        stage: "No prize",
        description: "Prize never materializes and contact is lost",
        probability: "PREDICTED",
      },
    ],
    "investment-scam": [
      {
        stage: "Investment offer",
        description: "User is offered investment opportunity with guaranteed returns",
        probability: "DETECTED",
      },
      {
        stage: "Money transfer",
        description: "User sends money to invest",
        probability: "LIKELY",
      },
      {
        stage: "False returns",
        description: "User receives false account statements showing gains",
        probability: "POSSIBLE",
      },
      {
        stage: "More investment",
        description: "User is pressured to invest more money",
        probability: "POSSIBLE",
      },
      {
        stage: "Financial loss",
        description: "Contact lost and money is gone",
        probability: "PREDICTED",
      },
    ],
    "credential-theft": [
      {
        stage: "Request received",
        description: "Message requests password, OTP, or PIN",
        probability: "DETECTED",
      },
      {
        stage: "Information sharing",
        description: "User shares sensitive information",
        probability: "POSSIBLE",
      },
      {
        stage: "Account access",
        description: "Attacker uses credentials to access account",
        probability: "PREDICTED",
      },
      {
        stage: "Unauthorized actions",
        description: "Attacker may transfer funds or steal information",
        probability: "PREDICTED",
      },
    ],
    "account-takeover": [
      {
        stage: "Verification request",
        description: "Message claims account verification is needed urgently",
        probability: "DETECTED",
      },
      {
        stage: "Information request",
        description: "User is asked to update account information",
        probability: "LIKELY",
      },
      {
        stage: "Credential compromise",
        description: "User shares credentials or verification information",
        probability: "POSSIBLE",
      },
      {
        stage: "Account takeover",
        description: "Attacker gains control of account",
        probability: "PREDICTED",
      },
    ],
    "advance-fee-scam": [
      {
        stage: "Opportunity presented",
        description: "User is presented with an attractive opportunity",
        probability: "DETECTED",
      },
      {
        stage: "Fee request",
        description: "User is asked to pay an upfront fee",
        probability: "LIKELY",
      },
      {
        stage: "Fee paid",
        description: "User sends money for processing or verification",
        probability: "POSSIBLE",
      },
      {
        stage: "No delivery",
        description: "Promised benefit never materializes",
        probability: "PREDICTED",
      },
    ],
    "smishing": [
      {
        stage: "SMS received",
        description: "Phishing message delivered via text",
        probability: "DETECTED",
      },
      {
        stage: "Link click",
        description: "User clicks link in message",
        probability: "POSSIBLE",
      },
      {
        stage: "Fake site",
        description: "User reaches fake website or app",
        probability: "POSSIBLE",
      },
      {
        stage: "Information theft",
        description: "Credentials or information collected",
        probability: "PREDICTED",
      },
    ],
    "impersonation": [
      {
        stage: "Impersonation",
        description: "Message impersonates trusted organization",
        probability: "DETECTED",
      },
      {
        stage: "Trust building",
        description: "User believes it's from legitimate source",
        probability: "POSSIBLE",
      },
      {
        stage: "Request fulfillment",
        description: "User complies with request for information or payment",
        probability: "POSSIBLE",
      },
      {
        stage: "Harm realized",
        description: "User realizes they've been deceived",
        probability: "PREDICTED",
      },
    ],
    "fake-job-scam": [
      {
        stage: "Job offer",
        description: "User receives attractive job offer",
        probability: "DETECTED",
      },
      {
        stage: "Information requested",
        description: "Personal and financial information requested",
        probability: "LIKELY",
      },
      {
        stage: "Payment request",
        description: "User asked for payment for training or processing",
        probability: "POSSIBLE",
      },
      {
        stage: "No job",
        description: "Job never materializes and contact is lost",
        probability: "PREDICTED",
      },
    ],
    "fake-support-scam": [
      {
        stage: "Support contact",
        description: "User receives message claiming to be support",
        probability: "DETECTED",
      },
      {
        stage: "Problem claim",
        description: "Fake urgent problem with account claimed",
        probability: "LIKELY",
      },
      {
        stage: "Access request",
        description: "User asked for credentials or remote access",
        probability: "POSSIBLE",
      },
      {
        stage: "Compromise",
        description: "Account or system compromised",
        probability: "PREDICTED",
      },
    ],
    "payment-fraud": [
      {
        stage: "Payment request",
        description: "User is asked to send payment",
        probability: "DETECTED",
      },
      {
        stage: "Verification",
        description: "User verifies recipient and amount",
        probability: "LIKELY",
      },
      {
        stage: "Payment sent",
        description: "User sends money",
        probability: "POSSIBLE",
      },
      {
        stage: "Non-delivery",
        description: "Goods or services are not provided",
        probability: "PREDICTED",
      },
    ],
    "social-engineering": [
      {
        stage: "Psychological manipulation",
        description: "User is manipulated emotionally or socially",
        probability: "DETECTED",
      },
      {
        stage: "Trust building",
        description: "Attacker builds false trust with user",
        probability: "LIKELY",
      },
      {
        stage: "Request fulfillment",
        description: "User complies with request",
        probability: "POSSIBLE",
      },
    ],
    "credential-theft": [],
    "suspicious-transaction": [
      {
        stage: "Transaction initiated",
        description: "User begins transaction process",
        probability: "DETECTED",
      },
      {
        stage: "Verification",
        description: "User should verify all details",
        probability: "RECOMMENDED",
      },
      {
        stage: "Completion",
        description: "Transaction is confirmed",
        probability: "USER_DECISION",
      },
    ],
    "unknown": [
      {
        stage: "Assessment",
        description: "Message characteristics are unclear",
        probability: "NOTED",
      },
      {
        stage: "Verification",
        description: "User should verify independently",
        probability: "RECOMMENDED",
      },
    ],
    "benign": [
      {
        stage: "Legitimate message",
        description: "Message appears to be from legitimate source",
        probability: "ASSESSED",
      },
      {
        stage: "Verification optional",
        description: "Normal precautions apply",
        probability: "STANDARD",
      },
    ],
  };

  return basePredictions[category] || [];
}

// Main analysis function
export function analyzeMessage(input: AnalysisInput): ThreatsAnalysisResult {
  const { content } = input;
  const id = `threat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Step 1: Extract signals
  const signals = extractSignals(content);

  // Step 2: Apply rules
  const detectedThreats = applyRules(content);

  // Step 3: Calculate risk factors
  const riskFactors = calculateRiskFactors(content, signals);

  // Step 4: Classify primary threat
  const primaryThreat = classifyThreat(content);

  // Step 5: Calculate risk score
  const riskScore = calculateRiskScore(primaryThreat, riskFactors, signals.length);

  // Step 6: Calculate confidence
  const confidence = calculateConfidence(signals, riskFactors);

  // Get severity from risk score
  const severity = getSeverity(riskScore);

  // Create threat indicators from detected signals
  const indicators: ThreatIndicator[] = signals.map((signal) => ({
    name: signal.type.replace(/_/g, " ").toUpperCase(),
    description: signal.description,
    detected: true,
    evidence: signal.description,
  }));

  // Generate explanations and recommendations
  const explanation = generateExplanation(primaryThreat, content, indicators);
  const recommendations = generateRecommendations(primaryThreat);
  const predictions = generatePredictions(primaryThreat, content);

  // Extract facts vs inferences
  const facts = [
    ...signals.map((s) => s.description),
    `Message length: ${content.length} characters`,
  ];

  return {
    id,
    riskScore,
    confidence: Math.round(confidence * 100),
    severity,
    primaryThreat,
    secondaryThreats: detectedThreats.filter((t) => t !== primaryThreat),
    facts,
    indicators,
    riskFactors,
    predictions: predictions.map((p) => ({
      stage: p.stage,
      description: p.description,
      probability: p.probability as "possible" | "potential" | "predicted",
      evidence: "",
    })),
    explanation,
    recommendations,
    detectedSignals: signals,
    timestamp: new Date(),
  };
}
