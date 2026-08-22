import type { AnalysisResult } from './types';

export const DEMO_SCENARIOS: Array<{ label: string; input: string; source: string; sender: string }> = [
  {
    label: 'Prize Scam (Critical)',
    input: 'Congratulations! You have won Rs. 100,000 in our international lottery! Send Rs. 5,000 immediately to claim your prize. Click here to verify: http://claim-prize-xyz.tk/verify. This offer expires in 2 hours!',
    source: 'SMS',
    sender: 'Unknown',
  },
  {
    label: 'Fake Bank Alert (High)',
    input: 'URGENT: Your bank account has been suspended due to suspicious activity. Verify your information immediately using the link below or your account will be permanently closed within 24 hours. http://secure-bank-verify.xyz/login',
    source: 'Email',
    sender: 'Bank',
  },
  {
    label: 'Investment Scam (High)',
    input: 'Guaranteed 30% return every week! Our exclusive investment platform has helped thousands achieve financial freedom. Invest today before this limited opportunity closes. No risk — your capital is 100% safe. Send minimum Rs. 10,000 to start.',
    source: 'WhatsApp',
    sender: 'Investment Platform',
  },
  {
    label: 'Normal Bank Notification (Low)',
    input: 'Your monthly bank statement for August 2026 is now available. You can view it through the mobile app or internet banking. For any queries, call our customer support at 01-4455667.',
    source: 'Email',
    sender: 'Bank',
  },
  {
    label: 'Ambiguous Message (Moderate)',
    input: 'Hey, I need you to send Rs. 15,000 to this account 01234567890 as soon as possible. I will explain later. Trust me on this one.',
    source: 'WhatsApp',
    sender: 'Friend/Family',
  },
];
