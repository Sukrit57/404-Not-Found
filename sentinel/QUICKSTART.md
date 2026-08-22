# 🚀 NEXA SENTINEL - Quick Start Guide

## Installation & Setup

### 1. Prerequisites
- Node.js 18+ 
- npm or yarn

### 2. Install Dependencies
```bash
cd sentinel
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Using NEXA Sentinel

### Dashboard
- View threat statistics
- See high-risk detections
- Access main features

### Analyze Message
1. Paste any suspicious message
2. Select message type (SMS, Email, WhatsApp, etc.)
3. Optionally select sender type
4. Click "Analyze with Sentinel"
5. View risk score (0-100), detected threats, and recommendations

**Try Demo Scenarios:** Click on example messages to test the analyzer

### URL Sentinel
1. Enter a URL
2. Click "Analyze URL"
3. See structural analysis and safety verdict

### Payment Guard
1. Enter payment details (amount, recipient, reason)
2. Answer 5 context questions
3. Get risk assessment
4. Review recommendations before sending money

### Threat Forecast
- Learn common attack patterns
- Understand threat timelines
- See early warning signs

### AI Copilot
- Ask security questions
- Learn about threat types
- Get educational responses

### Threat History
- View all previous analyses
- Filter by type (message/URL/payment)
- Delete individual entries or all history

### Settings
- Customize appearance (theme, text size)
- Control notifications
- Manage privacy & history
- Enable accessibility features
- Configure analysis preferences

## 🎯 Key Features

### Risk Score (0-100)
- **0-20**: Very Low Risk
- **21-40**: Low Risk
- **41-60**: Moderate Risk
- **61-80**: High Risk
- **81-100**: Critical Risk

### Threat Types Detected
- Phishing
- Smishing (SMS phishing)
- Impersonation
- Prize scams
- Advance-fee scams
- Investment scams
- Fake job offers
- Payment fraud
- Credential theft
- And more...

### Demo Messages
Test with 5 pre-built scenarios:
1. Prize Scam (94/100) - Win a prize, pay a fee
2. Fake Bank Alert (89/100) - Account verification phishing
3. Investment Scam (86/100) - Guaranteed 30% returns
4. Normal Notification (11/100) - Legitimate message
5. Ambiguous Message (45/100) - Unclear intent

## 🎨 Customization

### Theme
- **Dark Mode**: Professional dark interface
- **Light Mode**: Clean light interface
- **System**: Follow your device setting

### Text Size
- Small, Medium, Large options

### Accessibility
- Reduce Motion: Minimize animations
- High Contrast: Enhanced visibility
- Keyboard navigation: Tab through all controls

## 💾 Data Storage

All data stored locally in your browser:
- Settings (auto-saved)
- Analysis history (up to 1000 entries)
- No cloud sync in demo mode

## 🔒 Privacy

✓ No data sent to external servers  
✓ No account required  
✓ No tracking or analytics  
✓ Delete history anytime  
✓ Control all preferences  

## ⚠️ Important Notes

- **Demo Mode**: All analyses are simulated for demonstration
- **Never Share**: Don't paste actual passwords, OTPs, or sensitive data
- **Verify Independently**: Always confirm through official channels
- **Not Professional Advice**: Use as an educational tool
- **Privacy First**: No sensitive data is stored

## 🆘 Troubleshooting

### Page not loading?
- Refresh the browser
- Check browser console for errors
- Ensure JavaScript is enabled

### Settings not saving?
- Check if LocalStorage is enabled
- Clear browser cache and try again
- Settings are stored locally in your browser

### Analysis seems incorrect?
- Demo mode uses simulated AI
- All results are for demonstration only
- Not connected to real threat intelligence

## 📱 Mobile Usage

Fully responsive design:
- Works on phones, tablets, desktops
- Touch-friendly buttons
- Optimized layouts for small screens
- Mobile-first navigation

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 📚 Documentation

- **README.md** - Full documentation
- **src/types/sentinel.ts** - Type definitions
- **Code comments** - Inline explanations

## 🎓 Learning Paths

### For Security Learning
1. Start with Dashboard
2. Try demo scenarios in Message Analyzer
3. Read explanations and recommendations
4. Ask AI Copilot questions
5. Check Threat Forecast for patterns

### For Developers
1. Review type definitions (src/types/)
2. Check threat detection engine (src/lib/engine/)
3. Explore components (src/components/)
4. Understand state management (settings & history)
5. Review Next.js app structure

## 🐛 Debug Mode

Check browser DevTools:
- Console: See any errors
- Application > LocalStorage: See saved data
- Network: Verify no external calls

## 💡 Tips & Tricks

- Use Tab key to navigate
- Press Enter in inputs to search
- Click risk scores to expand details
- Copy analysis results with button
- Set your preferred theme in settings
- Enable high contrast if needed

## 🚀 Next Steps

After exploring NEXA Sentinel:
- Try analyzing real (non-sensitive) messages
- Learn the threat patterns
- Share educational insights with friends
- Explore all settings options
- Check threat history for patterns

## 📞 Support

For issues or questions:
- Check README.md for documentation
- Review code comments in source files
- Test with demo scenarios first
- Check browser console for errors

---

**🛡️ NEXA Sentinel - Your Intelligent Financial Safety Layer**

*Protecting your finances, one message at a time*
