import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Zap, Phone, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export const AndroidOnboarding = () => {
  const { setIsMobileOnboardingDone, showToast, coach, setCoach } = useApp();

  const [step, setStep] = useState(1); // 1: Phone input, 2: OTP SMS, 3: Success
  const [phone, setPhone] = useState('+237 6 99 12 34 56');
  const [otpCode, setOtpCode] = useState('1234');
  const [refCode, setRefCode] = useState('');

  const handleSendOTP = (e) => {
    e.preventDefault();
    showToast('Code OTP envoyé par SMS au ' + phone, 'info');
    setStep(2);
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (refCode) {
      setCoach(prev => ({ ...prev, referredBy: refCode }));
    }
    showToast('Compte activé avec succès ! Palier Freemium par défaut.', 'success');
    setIsMobileOnboardingDone(true);
  };

  return (
    <div className="p-6 flex flex-col justify-between h-full bg-slate-950 text-slate-100">
      <div className="text-center pt-8">
        <div className="h-16 w-16 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-900/50 mb-4">
          <Zap className="h-9 w-9 text-slate-950 font-bold" />
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Coach<span className="text-emerald-400">CM</span> Mobile</h2>
        <p className="text-xs text-slate-400 mt-1">Application mobile pour coachs sportifs au Cameroun 🇨🇲</p>
      </div>

      {step === 1 && (
        <form onSubmit={handleSendOTP} className="space-y-4 my-8 bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">Numéro de Téléphone *</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                placeholder="+237 6XX XX XX XX"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">Code de Parrainage (Optionnel)</label>
            <input
              type="text"
              value={refCode}
              onChange={(e) => setRefCode(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-amber-400 uppercase tracking-wider focus:outline-none focus:border-amber-500"
              placeholder="ex: YANNICK237"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg"
          >
            <span>Recevoir le code OTP</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOTP} className="space-y-4 my-8 bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div className="text-center">
            <h4 className="text-sm font-bold text-white mb-1">Code de confirmation OTP</h4>
            <p className="text-xs text-slate-400">Saisissez le code à 4 chiffres envoyé au {phone}</p>
          </div>

          <input
            type="text"
            required
            maxLength={4}
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 text-center tracking-[1em] font-mono text-xl py-3 rounded-xl text-emerald-400 font-bold"
          />

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Valider et Accéder à mon compte</span>
          </button>
        </form>
      )}

      <div className="text-center pb-4 text-[11px] text-slate-500">
        Palier Freemium actif dès l'inscription • Aucune carte bancaire requise
      </div>
    </div>
  );
};
