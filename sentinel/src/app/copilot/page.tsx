// AI Copilot Page
"use client";

import React, { useState } from "react";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, Input } from "@/components/ui";
import { CopilotMessage } from "@/types/sentinel";

export default function CopilotPage() {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "👋 Hello! I'm the NEXA Sentinel AI Copilot. I can help you understand threats, scams, and security risks. Ask me anything about suspicious messages, links, or payments!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestedQuestions = [
    "What makes a message suspicious?",
    "How can I avoid phishing attacks?",
    "What is social engineering?",
    "How to verify links safely?",
    "Common investment scam patterns?",
    "How to protect my OTP and passwords?",
  ];

  const generateResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (
      lowerQuestion.includes("suspicious") ||
      lowerQuestion.includes("message")
    ) {
      return "A suspicious message typically has several characteristics:\n\n✓ Urgency - demands immediate action\n✓ Credential requests - asks for passwords or OTPs\n✓ Unusual links - contains unfamiliar URLs\n✓ Financial pressure - requests money transfer\n✓ Impersonation - mimics legitimate organizations\n✓ Unrealistic promises - guarantees unlikely benefits\n\nAlways verify through official channels before responding.";
    }

    if (lowerQuestion.includes("phishing")) {
      return "Phishing is an attack where scammers impersonate legitimate organizations to steal information.\n\n🛡️ Protection strategies:\n• Don't click unsolicited links\n• Verify URLs before entering credentials\n• Contact organizations using known numbers\n• Use two-factor authentication\n• Be skeptical of urgent requests\n• Check for SSL certificates (HTTPS)\n\nWhen in doubt, contact the organization directly!";
    }

    if (lowerQuestion.includes("social")) {
      return "Social engineering manipulates people into divulging confidential information or performing security-compromising actions.\n\nCommon tactics:\n• Building false trust\n• Creating urgency\n• Appealing to authority\n• Using guilt or fear\n• Reciprocity - offering something first\n\n🛡️ Defense: Stay skeptical, verify independently, and trust your instincts.";
    }

    if (lowerQuestion.includes("link")) {
      return "To safely verify links:\n\n✓ Hover over the link (don't click) to see actual URL\n✓ Check if domain matches the organization\n✓ Look for HTTPS in the URL\n✓ Be wary of shortened URLs (bit.ly, tinyurl)\n✓ Use URL analysis tools\n✓ When unsure, navigate directly to the official website\n✓ Avoid clicking links in unsolicited messages\n\nAlways use Sentinel's URL checker!";
    }

    if (lowerQuestion.includes("investment")) {
      return "Investment scams promise unrealistic returns to steal money.\n\nRed flags:\n• Guaranteed high returns (>20% annually)\n• Pressure to invest quickly\n• Promises from unknown sources\n• Complex or secretive strategies\n• Requests to keep investment private\n• Upfront fees\n\n✓ Legitimate investments:\n• Are regulated and verifiable\n• Come from licensed advisors\n• Provide clear documentation\n• Don't pressure you\n• Accept standard verification";
    }

    if (
      lowerQuestion.includes("otp") ||
      lowerQuestion.includes("password") ||
      lowerQuestion.includes("credential") ||
      lowerQuestion.includes("protect")
    ) {
      return "🔐 Protecting Your Credentials:\n\n✓ NEVER share OTP, passwords, or PINs with anyone\n✓ Legitimate organizations never ask for these via messages\n✓ Use strong, unique passwords\n✓ Enable two-factor authentication\n✓ Check URLs before entering credentials\n✓ Use password managers\n✓ Log out of shared devices\n✓ Report any suspicious access attempts immediately\n\nYour credentials are your security keys!";
    }

    return "I'm here to help you understand threats and stay safe! Feel free to ask about:\n• Suspicious messages and scams\n• Phishing attacks\n• URL safety\n• Payment verification\n• Social engineering tactics\n• Security best practices\n\nWhat would you like to know?";
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: CopilotMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const response = generateResponse(input);
    const assistantMessage: CopilotMessage = {
      id: `msg-${Date.now()}-response`,
      role: "assistant",
      content: response,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setLoading(false);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">🤖 Sentinel AI Copilot</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Ask questions about threats, scams, security risks, and best practices.
            </p>
          </div>

          {/* Chat Container */}
          <Card className="p-6 h-[600px] flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto mb-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.role === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-slate-700 px-4 py-3 rounded-lg rounded-bl-none">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100" />
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={setInput}
                placeholder="Ask me about security threats..."
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleSendMessage();
                  }
                }}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!input.trim() || loading}
              >
                Send
              </Button>
            </div>
          </Card>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <Card className="p-6 mt-6">
              <h3 className="text-lg font-bold mb-4">💡 Suggested Questions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {suggestedQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="text-left p-3 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors text-sm"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
