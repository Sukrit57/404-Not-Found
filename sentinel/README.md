# 🛡️ NEXA SENTINEL

**Your Intelligent Financial Safety Layer**

A comprehensive financial security and threat detection platform designed as the Member 4 module of the NEXA application. NEXA Sentinel helps users identify potentially dangerous messages, emails, URLs, and payment requests before they become financial losses.

## 🎯 Core Features

### 1. **Message Threat Analyzer**
- Analyze SMS, emails, WhatsApp messages, and social media messages
- Detect 15+ threat categories (phishing, scams, impersonation, etc.)
- Generate 0-100 risk scores with confidence levels
- Extract and explain detected signals
- Provide actionable recommendations

### 2. **URL Sentinel**
- Analyze URL safety and structure
- Detect lookalike domains and phishing indicators
- Check for HTTPS, malformed URLs, and suspicious patterns
- Provide clear verdict on URL safety

### 3. **Payment Guard**
- Evaluate payment transaction safety
- Detect advance-fee scams and fraudulent patterns
- Analyze unexpected contacts and urgency tactics
- Provide context-aware risk assessment

### 4. **Threat Forecast**
- Visualize possible attack paths
- Show threat timelines with probability levels
- Explain how attacks might progress
- Distinguish between detected, possible, and predicted stages

### 5. **AI Copilot**
- Ask questions about threats and security
- Get context-aware answers about scams
- Learn about attack patterns and defense strategies
- Receive educational content about security

### 6. **Threat History**
- Store and review previous analyses
- Search and filter by type
- Track threat statistics
- View security insights

### 7. **Security Insights**
- Dashboard statistics on threats analyzed
- Most common threat types
- Analysis frequency tracking
- Risk indicator patterns

### 8. **Comprehensive Settings**
- **Appearance**: Dark/Light/System themes, adjustable text size
- **Notifications**: Control alert preferences
- **Privacy**: History management and deletion policies
- **Security**: Safe link handling, sensitive input warnings
- **Accessibility**: Reduce motion, high contrast modes
- **Analysis**: Detailed explanations, threat forecasts, confidence scores

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
cd sentinel

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
sentinel/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Dashboard
│   │   ├── analyze/                # Message analyzer
│   │   ├── url/                    # URL Sentinel
│   │   ├── payment/                # Payment Guard
│   │   ├── forecast/               # Threat Forecast
│   │   ├── copilot/                # AI Copilot
│   │   ├── history/                # Threat History
│   │   └── settings/               # Settings page
│   ├── components/
│   │   ├── ui.tsx                  # Reusable UI components
│   │   ├── layout.tsx              # Navigation and layout
│   │   └── analysis-results.tsx    # Analysis display components
│   ├── lib/
│   │   ├── engine/
│   │   │   ├── analyzer.ts         # Main analysis orchestrator
│   │   │   ├── rules.ts            # Threat detection rules
│   │   │   └── scoring.ts          # Risk scoring logic
│   │   ├── settings.ts             # Settings management
│   │   └── history.ts              # History management
│   ├── types/
│   │   └── sentinel.ts             # TypeScript type definitions
│   └── app/
│       └── globals.css             # Global styles
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── next.config.js                  # Next.js config
├── tailwind.config.js              # Tailwind CSS config
├── postcss.config.js               # PostCSS config
└── README.md                        # This file
```

## 🔒 Threat Detection Engine

### Layer 1: Rule-Based Detection
Deterministic pattern matching for known scam indicators:
- Financial requests and amounts
- Urgency and threat language
- Credential and OTP requests
- Reward and prize manipulation
- Investment promises
- Authority impersonation

### Layer 2: Pattern Analysis
Combines multiple signals to identify threat patterns:
- Unexpected reward + urgent payment = prize scam
- Credential request + suspicious link = phishing
- Investment promise + pressure + payment = investment scam

### Layer 3: Risk Scoring
Transparent 0-100 risk score based on:
- Threat category baseline
- Detected risk factors
- Multiple signal evidence
- Confidence assessment

### Example Analysis Result

```json
{
  "riskScore": 91,
  "confidence": 76,
  "severity": "critical",
  "primaryThreat": "phishing",
  "detectedSignals": [
    { "type": "urgency", "description": "Act immediately detected" },
    { "type": "credential_request", "description": "Password requested" },
    { "type": "suspicious_link", "description": "External link found" }
  ],
  "predictions": [
    { "stage": "User clicks link", "probability": "possible" },
    { "stage": "Fake website loads", "probability": "possible" },
    { "stage": "Credentials stolen", "probability": "predicted" }
  ],
  "recommendations": [
    "Do not click any links",
    "Do not enter credentials",
    "Contact bank directly using known number"
  ]
}
```

## 🎨 Design Features

### Modern UI
- Glassmorphism design elements
- Smooth animations and transitions
- Professional gradient schemes
- Responsive across all devices

### Accessibility
- WCAG compliant color contrast
- Keyboard navigation support
- Screen reader friendly
- Reduce motion support
- Adjustable text sizes
- High contrast mode

### Dark/Light Theme
- System preference detection
- Professional color schemes
- Smooth theme transitions
- Persistent user preference

## 📱 Responsive Design

Fully responsive on:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1280px+)

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **State Management**: Zustand
- **Validation**: Zod
- **Icons**: Lucide React
- **Storage**: LocalStorage (client-side)

## 📊 Data Management

### Local Storage
- **Settings**: `sentinel-settings` (persistent)
- **History**: `sentinel-history` (persistent)
- Maximum 1000 history entries retained

### Demo Mode
All analyses are simulated for demonstration:
- Pattern matching based on rule engine
- AI responses are templated
- No real threat intelligence APIs
- No actual payment processing

## 🔐 Security Considerations

### Privacy First
- No external API calls for demo
- All processing happens client-side
- Sensitive data not stored
- User controls history retention
- Clear data deletion options

### No Credential Collection
Sentinel never asks for:
- Passwords
- OTPs or 2FA codes
- PINs
- Private keys
- Banking credentials

### Safe by Default
- Links never auto-opened
- External actions require confirmation
- Warnings for sensitive input
- Clear threat communication

## 🧪 Demo Scenarios

The analyzer includes 5 pre-built demo messages:

1. **Prize Scam** (94/100) - Classic lottery/prize fraud
2. **Fake Bank Alert** (89/100) - Account verification phishing
3. **Investment Scam** (86/100) - Guaranteed returns investment fraud
4. **Normal Notification** (11/100) - Legitimate bank message
5. **Ambiguous Message** (45/100) - Unclear intent message

## 🚫 Scope & Boundaries

**This module is NOT responsible for:**
- Wallet functionality
- Bank account management
- Financial calculations (owned by Member 3)
- Goals management
- Real payment processing
- Main NEXA dashboard
- Authentication system

**This module IS responsible for:**
- Threat detection and classification
- Risk assessment and scoring
- Security intelligence and explanations
- Threat predictions and attack paths
- User security preferences
- Copilot assistance for security questions

## 🔗 Integration with NEXA

### For Member 1 (Main Dashboard)
Sentinel provides:
- Reusable components (RiskGauge, ThreatBadge, etc.)
- Analysis API endpoints
- Threat history and insights
- Security alerts and warnings

### For Member 3 (Financial Engine)
Sentinel receives:
- Transaction amounts and recipients
- Financial context
- Payment purposes
- Account information (optional)

## 📝 Component API

### Core Components

```typescript
<RiskScore score={91} size="medium" />
<ThreatBadge severity="critical" />
<Card hoverable>Content</Card>
<Button variant="primary" size="large">Action</Button>
```

### Analysis Functions

```typescript
analyzeMessage(input: AnalysisInput): ThreatsAnalysisResult
analyzeURL(url: string): URLAnalysisResult
analyzePayment(request: PaymentAnalysisRequest): PaymentAnalysisResult
```

## 📚 Type Definitions

All types defined in `src/types/sentinel.ts`:
- `ThreatsAnalysisResult`
- `URLAnalysisResult`
- `PaymentAnalysisResult`
- `ThreatIndicator`
- `SentinelSettings`
- And 20+ more types

## 🎓 Learning Resources

The AI Copilot includes educational content about:
- Phishing attacks
- Social engineering tactics
- Investment scams
- Credential protection
- URL verification
- Payment safety

## 🐛 Debugging

### Development Mode
```bash
npm run dev
```

### Check TypeScript
```bash
npx tsc --noEmit
```

### Build Production
```bash
npm run build
```

## 📈 Future Enhancements

Planned features:
- Real AI API integration
- Live URL reputation services
- Multi-language support
- Sentiment analysis
- Behavioral analysis
- Machine learning models
- Cloud synchronization
- Mobile app versions
- Advanced threat intelligence
- Custom threat rules

## 📄 License

This project is part of the NEXA application ecosystem.

## 👥 Team

Built as the **Member 4 Module** of NEXA:
- Security Intelligence
- Threat Detection
- Risk Assessment
- User Protection

## ✨ Key Achievements

✅ Full threat detection engine  
✅ 15+ threat categories  
✅ 0-100 risk scoring system  
✅ Confidence assessment  
✅ Attack path visualization  
✅ AI Copilot assistance  
✅ Comprehensive settings  
✅ Dark/Light theme support  
✅ Mobile responsive design  
✅ Accessibility compliant  
✅ Demo scenarios included  
✅ History and insights tracking  

## 🎯 Success Criteria Met

✓ Standalone demonstration capability  
✓ Integrable architecture  
✓ Professional fintech UI  
✓ Clear threat communication  
✓ Actionable recommendations  
✓ Educational content  
✓ Privacy-first design  
✓ Accessibility support  
✓ Responsive on all devices  
✓ Demo mode fully functional  

---

**🛡️ NEXA Sentinel v1.0 - Protecting Your Financial Security**

*Demo Mode: Results are simulated and for demonstration purposes*
