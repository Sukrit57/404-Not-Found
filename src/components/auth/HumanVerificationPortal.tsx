"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, CheckCircle, Lock, Fingerprint, Terminal } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { useAuth } from "@/lib/auth-context";

const VERIFICATION_STEPS = [
  { icon: Terminal, text: "Initializing NEXA Secure Handshake...", delay: 0 },
  { icon: Fingerprint, text: "Verifying Human Biometrics & Spatial Drag...", delay: 800 },
  { icon: Lock, text: "Encrypting Session Keys (AES-256 Mock)...", delay: 1600 },
  { icon: CheckCircle, text: "Access Granted: Session Authenticated.", delay: 2400 },
];

export function HumanVerificationPortal() {
  const { login } = useAuth();
  const [sliderX, setSliderX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [verificationState, setVerificationState] = useState<"idle" | "verifying" | "complete">("idle");
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const sliderHandleRef = useRef<HTMLDivElement>(null);

  const handleDragStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragMove = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !sliderTrackRef.current) return;
      const track = sliderTrackRef.current.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const rawX = ((clientX - track.left) / track.width) * 100;
      const clampedX = Math.max(0, Math.min(100, rawX));
      setSliderX(clampedX);

      if (clampedX >= 95 && verificationState === "idle") {
        setIsDragging(false);
        setVerificationState("verifying");
      }
    },
    [isDragging, verificationState]
  );

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    if (verificationState === "idle" && sliderX < 95) {
      setSliderX(0);
    }
  }, [sliderX, verificationState]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleDragMove);
      window.addEventListener("touchmove", handleDragMove);
      window.addEventListener("mouseup", handleDragEnd);
      window.addEventListener("touchend", handleDragEnd);
    }
    return () => {
      window.removeEventListener("mousemove", handleDragMove);
      window.removeEventListener("touchmove", handleDragMove);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  useEffect(() => {
    if (verificationState !== "verifying") return;

    VERIFICATION_STEPS.forEach((step, i) => {
      setTimeout(() => {
        setCurrentStep(i);
        setTimeout(() => {
          setCompletedSteps((prev) => [...prev, i]);
          if (i === VERIFICATION_STEPS.length - 1) {
            setTimeout(() => {
              setVerificationState("complete");
              setTimeout(() => login(), 600);
            }, 400);
          }
        }, 500);
      }, step.delay);
    });
  }, [verificationState, login]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-nexa-bg">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-nexa-indigo/12 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-nexa-emerald/8 blur-[120px] animate-pulse" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="glass-panel-static rounded-3xl p-8 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-nexa-indigo/15 flex items-center justify-center"
          >
            <Shield size={36} className="text-nexa-indigo" />
          </motion.div>

          <h1 className="text-2xl font-bold text-nexa-text-primary mb-2">NEXA Security Gate</h1>
          <p className="text-nexa-text-muted text-sm mb-8">
            Slide to verify you are a human operator
          </p>

          <AnimatePresence mode="wait">
            {verificationState === "idle" && (
              <motion.div key="slider" exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <div
                  ref={sliderTrackRef}
                  className="relative h-14 rounded-full bg-white/5 border border-white/10 overflow-hidden mb-6"
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-nexa-indigo/30 to-nexa-cyan/30 transition-all duration-75"
                    style={{ width: `${sliderX}%` }}
                  />
                  <div
                    ref={sliderHandleRef}
                    onMouseDown={handleDragStart}
                    onTouchStart={handleDragStart}
                    className="absolute top-1 bottom-1 w-12 rounded-full bg-nexa-indigo shadow-lg shadow-nexa-indigo/30 flex items-center justify-center cursor-grab active:cursor-grabbing select-none z-10"
                    style={{ left: `calc(${sliderX}% - 24px)` }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-nexa-text-muted text-sm font-medium">
                      Slide to verify →
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {verificationState === "verifying" && (
              <motion.div
                key="verifying"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-left space-y-3"
              >
                {VERIFICATION_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const isCompleted = completedSteps.includes(i);
                  const isCurrent = currentStep === i;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                        ${isCompleted ? "bg-nexa-emerald/10" : isCurrent ? "bg-nexa-indigo/10" : "bg-white/3"}
                      `}
                    >
                      <div
                        className={`
                          w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
                          ${isCompleted ? "bg-nexa-emerald/20" : isCurrent ? "bg-nexa-indigo/20" : "bg-white/5"}
                        `}
                      >
                        {isCompleted ? (
                          <CheckCircle size={16} className="text-nexa-emerald" />
                        ) : isCurrent ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Icon size={16} className="text-nexa-indigo" />
                          </motion.div>
                        ) : (
                          <Icon size={16} className="text-nexa-text-muted" />
                        )}
                      </div>
                      <span
                        className={`text-sm font-mono ${
                          isCompleted
                            ? "text-nexa-emerald"
                            : isCurrent
                              ? "text-nexa-text-primary"
                              : "text-nexa-text-muted"
                        }`}
                      >
                        [{String(i + 1).padStart(2, "0")}] {step.text}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {verificationState === "complete" && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full bg-nexa-emerald/20 flex items-center justify-center"
                >
                  <CheckCircle size={32} className="text-nexa-emerald" />
                </motion.div>
                <p className="text-nexa-emerald font-semibold text-lg">Access Granted</p>
                <p className="text-nexa-text-muted text-sm mt-1">Entering NEXA...</p>
              </motion.div>
            )}
          </AnimatePresence>

          {verificationState === "idle" && (
            <div className="mt-4">
              <div className="relative mb-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/5" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-[#070A11] px-3 text-nexa-text-muted">or</span>
                </div>
              </div>
              <GlowButton variant="secondary" size="md" className="w-full" onClick={() => login()}>
                Instant Access as Sukrit Thapaliya
              </GlowButton>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
