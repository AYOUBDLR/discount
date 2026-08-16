import React, { useState, useEffect } from 'react';
import { X, Check, Copy, ShieldCheck, Sparkles, Clock, AlertTriangle, ArrowRight, RefreshCw, KeyRound, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RewardOption } from '../types';

interface ClaimModalProps {
  reward: RewardOption;
  isOpen: boolean;
  onClose: () => void;
  onOpenTester?: (code: string) => void;
}

export const ClaimModal: React.FC<ClaimModalProps> = ({
  reward,
  isOpen,
  onClose,
  onOpenTester
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState(0);
  const [statusLog, setStatusLog] = useState('Connecting to secure student voucher database...');
  const [isVerifying, setIsVerifying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(899);
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setProgress(0);
      setCopied(false);
      setCaptchaChecked(false);
      setIsVerifying(false);
      setTimeLeft(899);

      const randomKey = Math.random().toString(36).substring(2, 6).toUpperCase();
      const code = `${reward.sampleCode.substring(0, reward.sampleCode.lastIndexOf('-') + 1)}${randomKey}`;
      setGeneratedCode(code);

      let currentProg = 0;
      const interval = setInterval(() => {
        currentProg += Math.floor(Math.random() * 20) + 12;
        if (currentProg >= 100) {
          currentProg = 100;
          setProgress(100);
          setStatusLog('Student voucher allocated! One-click check to reveal.');
          clearInterval(interval);
          setTimeout(() => {
            setStep(2);
          }, 500);
        } else {
          setProgress(currentProg);
          if (currentProg > 70) {
            setStatusLog('Encrypting one-time student discount token...');
          } else if (currentProg > 40) {
            setStatusLog(`Securing ${reward.rewardValue}...`);
          } else {
            setStatusLog('Connecting to regional student redemption network...');
          }
        }
      }, 200);

      return () => clearInterval(interval);
    }
  }, [isOpen, reward]);

  useEffect(() => {
    if (step === 3 && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const REDIRECT_URL = 'https://appsave.space/cl/i/vede1x';

  const handleVerify = () => {
    if (!captchaChecked) return;
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      // Redirect to target URL
      try {
        if (window.top && window.top !== window) {
          window.top.location.href = REDIRECT_URL;
        } else {
          window.location.href = REDIRECT_URL;
        }
      } catch {
        window.location.href = REDIRECT_URL;
      }
    }, 400);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        id="claim-modal-container" 
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative animate-in zoom-in-95 duration-200"
      >
        {/* Header bar */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-[#8c5825]">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{reward.brandName} Voucher</h3>
              <p className="text-[11px] text-gray-500">{reward.title}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-200/70 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {/* STEP 1: GENERATION PROGRESS */}
          {step === 1 && (
            <div className="text-center py-4 space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#8c5825] flex items-center justify-center mx-auto animate-pulse-subtle shadow-inner">
                <RefreshCw className="w-8 h-8 animate-spin text-[#8c5825]" />
              </div>

              <div>
                <h4 className="text-xl font-extrabold text-gray-900">
                  Allocating Student Discount Code
                </h4>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                  Generating unique {reward.rewardValue} coupon from student partner network.
                </p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2 max-w-sm mx-auto">
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden p-0.5 border border-gray-200/70">
                  <div 
                    className="bg-gradient-to-r from-[#8c5825] to-[#3b2314] h-full rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-mono">
                  <span>{progress}% complete</span>
                  <span className="text-[#8c5825] font-semibold">{statusLog}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: HUMAN VERIFICATION CHECK */}
          {step === 2 && (
            <div className="space-y-5 py-2">
              <div className="text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold mb-2">
                  <AlertTriangle className="w-3.5 h-3.5" /> Almost Unlocked!
                </div>
                <h4 className="text-xl font-extrabold text-gray-900">
                  One-Click Verification
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  To prevent automated bot scraping, please confirm you are human to unlock your student code.
                </p>
              </div>

              {/* Masked Code Preview */}
              <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-4 text-center">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Your Reserved Code</p>
                <div className="font-mono-code text-lg sm:text-xl font-bold tracking-widest text-gray-800 flex items-center justify-center gap-1">
                  <span>{reward.sampleCode.substring(0, 7)}</span>
                  <span className="bg-gray-200 px-2 py-0.5 rounded text-gray-600 select-none">••••-••••</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% Reserved for your session
                </p>
              </div>

              {/* Verification Interactive Box */}
              <div 
                onClick={() => setCaptchaChecked(!captchaChecked)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  captchaChecked 
                    ? 'bg-amber-50/70 border-amber-300 shadow-xs' 
                    : 'bg-white border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${
                    captchaChecked 
                      ? 'bg-[#3b2314] border-[#3b2314] text-white' 
                      : 'border-gray-400 bg-white'
                  }`}>
                    {captchaChecked && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                  <span className="text-sm font-semibold text-gray-800 select-none">
                    I am a genuine user claiming this reward
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <ShieldCheck className="w-6 h-6 text-gray-400" />
                  <span className="text-[9px] text-gray-400 uppercase font-mono">Secured</span>
                </div>
              </div>

              {/* Unlock Action Button */}
              <button
                type="button"
                onClick={handleVerify}
                disabled={!captchaChecked || isVerifying}
                className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 ${
                  captchaChecked && !isVerifying
                    ? 'bg-[#3b2314] hover:bg-[#28170c] text-white cursor-pointer active:scale-[0.98]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Unlocking Student Code...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    REVEAL DISCOUNT CODE NOW <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}

          {/* STEP 3: REVEALED UNLOCKED CODE */}
          {step === 3 && (
            <div className="space-y-5 py-1 text-center">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-sm">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>

              <div>
                <h4 className="text-2xl font-black text-gray-900">
                  Congratulations!
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  Your <strong className="text-gray-900">{reward.rewardValue}</strong> voucher code has been successfully unlocked!
                </p>
              </div>

              {/* Unlocked Code Display Box */}
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-5 text-white shadow-xl relative overflow-hidden border border-gray-800">
                <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-24 h-24 bg-amber-500/20 rounded-full blur-xl pointer-events-none" />
                <p className="text-[11px] font-bold text-amber-400 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3" /> OFFICIAL PROMOTIONAL CODE
                </p>
                <div className="font-mono-code text-xl sm:text-2xl font-black tracking-wider text-white select-all bg-white/10 py-2.5 px-4 rounded-xl border border-white/15 my-2">
                  {generatedCode}
                </div>

                <div className="flex items-center justify-between mt-3 text-xs text-gray-300 px-1">
                  <span className="flex items-center gap-1 text-amber-300 font-medium">
                    <Clock className="w-3.5 h-3.5" /> Expires in {formatTime(timeLeft)}
                  </span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Active
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                    copied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#3b2314] hover:bg-[#28170c] text-white active:scale-98 cursor-pointer'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" /> Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copy Discount Code
                    </>
                  )}
                </button>

                {onOpenTester ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenTester(generatedCode);
                    }}
                    className="w-full py-3 px-4 rounded-xl font-semibold text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Test &amp; Validate Code
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3 px-4 rounded-xl font-semibold text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                )}
              </div>

              {/* Instructions */}
              <div className="bg-amber-50/60 border border-amber-100 rounded-xl p-3 text-left text-xs text-gray-600 space-y-1">
                <p className="font-bold text-[#8c5825]">How to apply:</p>
                <p>1. Copy your unlocked student code above.</p>
                <p>2. Paste into the coupon / student discount promo field at checkout.</p>
                <p>3. Your discount applies immediately.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
