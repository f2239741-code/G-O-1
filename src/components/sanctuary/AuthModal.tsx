import React, { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { UserRole } from '../../types/user';
import {
  UserCheck,
  Shield,
  Key,
  Sparkles,
  X,
  Flame,
  Smartphone,
  Mail,
  CheckCircle2,
  Lock,
  WifiOff,
  Crown,
  Send,
  Zap,
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthTab = 'google' | 'phone' | 'email' | 'register';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const {
    user,
    login,
    loginWithGoogle,
    sendPhoneOtp,
    verifyPhoneOtp,
    loginWithMagicLink,
    register,
    updateUser,
    isOffline,
  } = useUserStore();
  const { addLog } = useTerminalStore();

  const [activeTab, setActiveTab] = useState<AuthTab>('google');
  
  // Google form
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');

  // Email form
  const [email, setEmail] = useState(user.email || '');
  const [password, setPassword] = useState('');
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  // Phone OTP form
  const [phoneNumber, setPhoneNumber] = useState('+1 (555) 930-1928');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [suggestedOtp, setSuggestedOtp] = useState<string | null>(null);

  // Register form
  const [regUsername, setRegUsername] = useState('Adept_Seeker');
  const [regEmail, setRegEmail] = useState('seeker@guardian-oracle.com');
  const [regPassword, setRegPassword] = useState('quantum_matrix_2026');
  const [regRole, setRegRole] = useState<UserRole>('initiate');

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  if (!isOpen) return null;

  // 1. One-Click KenX Admin Login
  const handleQuickKenxAdminLogin = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const success = await loginWithGoogle('kenx@guardianoracle.com', 'KenX_Grand_Magus');
      if (success) {
        addLog('ritual', '👑 Sovereign Arch-Magus KenX authenticated. Full Admin Temple access granted.');
        setFeedback({ type: 'success', message: '✦ Welcome back, Arch-Magus KenX. Sovereign Admin active.' });
        setTimeout(() => onClose(), 600);
      }
    } catch {
      setFeedback({ type: 'error', message: 'Authentication encountered local state error' });
    } finally {
      setLoading(false);
    }
  };

  // 2. Google Login Handler
  const handleGoogleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      const success = await loginWithGoogle(googleEmail, googleName);
      if (success) {
        addLog('cyber', `✦ Google identity verified: ${googleEmail}`);
        setFeedback({ type: 'success', message: `Authenticated via Google: ${googleEmail}` });
        setTimeout(() => onClose(), 500);
      } else {
        setFeedback({ type: 'error', message: 'Failed to verify Google identity.' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Offline connection error.' });
    } finally {
      setLoading(false);
    }
  };

  // 3. Phone OTP Handlers
  const handleSendOtp = async () => {
    if (!phoneNumber) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await sendPhoneOtp(phoneNumber);
      if (res.success) {
        setOtpSent(true);
        if (res.demoOtp) {
          setSuggestedOtp(res.demoOtp);
          setOtpCode(res.demoOtp);
        }
        setFeedback({ type: 'success', message: res.message || 'SMS OTP transmitted' });
        addLog('cyber', `✦ OTP dispatched to ${phoneNumber}`);
      } else {
        setFeedback({ type: 'error', message: res.message || 'Failed to dispatch SMS' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Transmission error.' });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || !otpCode) return;
    setLoading(true);
    setFeedback(null);
    try {
      const success = await verifyPhoneOtp(phoneNumber, otpCode);
      if (success) {
        addLog('cyber', `✦ Phone verified: ${phoneNumber}`);
        setFeedback({ type: 'success', message: `Phone number verified. Welcome.` });
        setTimeout(() => onClose(), 500);
      } else {
        setFeedback({ type: 'error', message: 'Invalid or expired OTP verification code.' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Verification error.' });
    } finally {
      setLoading(false);
    }
  };

  // 4. Email & Password Login
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      const success = await login(email, password);
      if (success) {
        addLog('cyber', `✦ Sanctum identity authenticated: ${email}`);
        setFeedback({ type: 'success', message: 'Identity confirmed.' });
        setTimeout(() => onClose(), 500);
      } else {
        setFeedback({ type: 'error', message: 'Invalid credentials provided.' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Authentication error.' });
    } finally {
      setLoading(false);
    }
  };

  // 5. Magic Link Handler
  const handleMagicLink = async () => {
    if (!email) return;
    setLoading(true);
    setFeedback(null);
    try {
      const success = await loginWithMagicLink(email);
      if (success) {
        setMagicLinkSent(true);
        addLog('ritual', `✦ Magic Link authenticated for ${email}`);
        setFeedback({ type: 'success', message: `✦ Magic Link token consecrated and authorized for ${email}` });
        setTimeout(() => onClose(), 700);
      }
    } catch {
      setFeedback({ type: 'error', message: 'Magic link failed.' });
    } finally {
      setLoading(false);
    }
  };

  // 6. Register Seeker
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      const success = await register(regUsername, regEmail, regPassword, regRole);
      if (success) {
        addLog('ritual', `✦ New seeker profile consecrated: ${regUsername}`);
        setFeedback({ type: 'success', message: 'Soul imprint minted successfully.' });
        setTimeout(() => onClose(), 500);
      } else {
        setFeedback({ type: 'error', message: 'Registration could not be completed.' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  const handleRoleToggle = (newRole: UserRole) => {
    updateUser({
      role: newRole,
      tier: newRole === 'admin' ? 'Grand Magus' : newRole === 'hierophant' ? 'Hierophant' : 'Initiate',
    });
    addLog('cyber', `✦ Role matrix shifted to ${newRole.toUpperCase()}`);
  };

  return (
    <div
      id="auth-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-amber-500/40 bg-zinc-950 p-5 sm:p-6 text-zinc-100 shadow-2xl relative my-8"
        onClick={e => e.stopPropagation()}
        style={{
          boxShadow: '0 0 45px rgba(245, 158, 11, 0.18)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3.5">
          <div className="flex items-center gap-2 font-serif text-lg sm:text-xl font-bold text-amber-200">
            <Flame className="h-5 w-5 text-amber-400" />
            <span>Sanctum Authentication & Sovereign Login</span>
          </div>
          <button onClick={onClose} className="rounded p-1 text-zinc-500 hover:text-zinc-200 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Offline / Trip notice */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/20 px-3 py-2 text-[11px] font-mono text-emerald-300">
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>Sovereign Offline Travel Protection: Sessions & Admin cache locally for low/no Wi-Fi.</span>
          </div>
          {isOffline && (
            <span className="flex items-center gap-1 font-bold text-amber-300 shrink-0">
              <WifiOff className="h-3 w-3" /> OFFLINE
            </span>
          )}
        </div>

        {/* KenX Admin Sovereign Quick-Login Banner */}
        <div className="mt-3 rounded-xl border-2 border-amber-500/60 bg-gradient-to-r from-amber-950/60 via-zinc-900 to-zinc-950 p-3 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40">
                <Crown className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-200">SOVEREIGN ADMIN ACCOUNT</span>
                  <span className="rounded bg-amber-500/20 px-1.5 py-0.2 text-[9px] font-bold text-amber-300 border border-amber-500/30">
                    MASTER OVERSEER
                  </span>
                </div>
                <p className="text-[11px] font-mono text-zinc-400">kenx@guardianoracle.com</p>
              </div>
            </div>
            <button
              onClick={handleQuickKenxAdminLogin}
              disabled={loading}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-3.5 py-1.5 text-xs font-mono font-bold text-black hover:opacity-90 transition-opacity shadow-md cursor-pointer disabled:opacity-50"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>1-CLICK ADMIN LOGIN</span>
            </button>
          </div>
        </div>

        {/* Current Active User Status */}
        <div className="my-3.5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-xs font-mono">
          <div className="flex items-center justify-between text-zinc-400">
            <span>ACTIVE IDENTITY SESSION:</span>
            <span className={`font-bold ${user.role === 'admin' ? 'text-rose-400' : 'text-amber-300'}`}>
              {user.tier} {user.role === 'admin' ? '👑' : '✦'}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-bold text-zinc-100 truncate">{user.username} ({user.email})</span>
            <span className="text-[10px] text-zinc-400">{user.ignisBalance} $IGNIS</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800 text-[11px]">
            <span className="text-zinc-400">Override Role:</span>
            <button
              onClick={() => handleRoleToggle('initiate')}
              className={`rounded px-2 py-0.5 cursor-pointer ${user.role === 'initiate' ? 'bg-amber-500 text-black font-bold' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
            >
              Initiate
            </button>
            <button
              onClick={() => handleRoleToggle('hierophant')}
              className={`rounded px-2 py-0.5 cursor-pointer ${user.role === 'hierophant' ? 'bg-purple-600 text-white font-bold' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
            >
              Hierophant
            </button>
            <button
              onClick={() => handleRoleToggle('admin')}
              className={`rounded px-2 py-0.5 cursor-pointer ${user.role === 'admin' ? 'bg-rose-600 text-white font-bold' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}
            >
              Admin / Overseer
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-zinc-900 p-1 font-mono text-xs mb-4">
          <button
            onClick={() => setActiveTab('google')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition-all cursor-pointer ${
              activeTab === 'google' ? 'bg-zinc-800 text-white font-bold shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="hidden sm:inline">Google</span>
          </button>

          <button
            onClick={() => setActiveTab('phone')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition-all cursor-pointer ${
              activeTab === 'phone' ? 'bg-zinc-800 text-white font-bold shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5 text-blue-400" />
            <span>Phone SMS</span>
          </button>

          <button
            onClick={() => setActiveTab('email')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition-all cursor-pointer ${
              activeTab === 'email' ? 'bg-zinc-800 text-white font-bold shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Mail className="h-3.5 w-3.5 text-amber-400" />
            <span>Email</span>
          </button>

          <button
            onClick={() => setActiveTab('register')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition-all cursor-pointer ${
              activeTab === 'register' ? 'bg-zinc-800 text-white font-bold shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Register</span>
          </button>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            className={`mb-3.5 flex items-center gap-2 rounded-xl p-2.5 text-xs font-mono ${
              feedback.type === 'success'
                ? 'border border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                : 'border border-rose-500/40 bg-rose-950/40 text-rose-200'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback.message}</span>
          </div>
        )}

        {/* TAB 1: GOOGLE LOGIN */}
        {activeTab === 'google' && (
          <form onSubmit={handleGoogleSubmit} className="space-y-3.5 font-mono">
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">GOOGLE EMAIL ACCOUNT</label>
              <input
                type="email"
                value={googleEmail}
                onChange={e => setGoogleEmail(e.target.value)}
                placeholder="user@gmail.com"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 font-mono focus:border-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">NAME / ALIAS</label>
              <input
                type="text"
                value={googleName}
                onChange={e => setGoogleName(e.target.value)}
                placeholder="Your Display Name"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-white text-zinc-900 py-2.5 font-mono text-xs font-bold shadow-lg hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{loading ? 'AUTHENTICATING...' : 'SIGN IN WITH GOOGLE'}</span>
            </button>
          </form>
        )}

        {/* TAB 2: PHONE / SMS OTP */}
        {activeTab === 'phone' && (
          <form onSubmit={handleVerifyOtp} className="space-y-3.5 font-mono">
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">MOBILE NUMBER (WITH COUNTRY CODE)</label>
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={e => setPhoneNumber(e.target.value)}
                  placeholder="+1 (555) 930-1928"
                  className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 font-mono focus:border-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={loading || !phoneNumber}
                  className="rounded-xl border border-blue-500/40 bg-blue-950/40 px-3.5 py-2.5 text-xs font-bold text-blue-300 hover:bg-blue-900/50 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                >
                  {otpSent ? 'RESEND' : 'SEND OTP'}
                </button>
              </div>
            </div>

            {otpSent && (
              <div className="space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] text-zinc-400">6-DIGIT VERIFICATION CODE</label>
                  {suggestedOtp && (
                    <span className="text-[10px] text-amber-400 font-bold">
                      Code: {suggestedOtp}
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value)}
                  placeholder="939393"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-center text-base tracking-widest text-zinc-100 font-mono focus:border-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={loading || otpCode.length < 4}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white py-2.5 font-mono text-xs font-bold shadow-lg transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Key className="h-4 w-4" />
                  <span>{loading ? 'VERIFYING CODE...' : 'VERIFY & ENTER SANCTUM'}</span>
                </button>
              </div>
            )}

            {!otpSent && (
              <p className="text-[11px] text-zinc-500">
                Click "SEND OTP" to transmit a 6-digit cryptographic verification pass.
              </p>
            )}
          </form>
        )}

        {/* TAB 3: EMAIL / PASSWORD & MAGIC LINK */}
        {activeTab === 'email' && (
          <form onSubmit={handleEmailSubmit} className="space-y-3.5 font-mono">
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">SANCTUM EMAIL ADDRESS</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 font-mono focus:border-amber-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">CIPHER PASSPHRASE</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 font-mono focus:border-amber-500 focus:outline-none"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-2.5 font-mono text-xs font-bold text-white shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                <Key className="h-4 w-4" />
                <span>{loading ? 'AUTHENTICATING...' : 'PASSWORD LOGIN'}</span>
              </button>

              <button
                type="button"
                onClick={handleMagicLink}
                disabled={loading || !email}
                className="rounded-xl border border-amber-500/30 bg-amber-950/30 px-3 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-900/40 transition-colors cursor-pointer"
                title="Send 1-click passwordless Magic Link"
              >
                <Zap className="h-3.5 w-3.5 inline mr-1" />
                <span>MAGIC LINK</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 4: REGISTER NEW SEEKER */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3 font-mono">
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">COSMIC ALIAS / USERNAME</label>
              <input
                type="text"
                value={regUsername}
                onChange={e => setRegUsername(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 font-mono focus:border-purple-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">ASTRAL EMAIL ADDRESS</label>
              <input
                type="email"
                value={regEmail}
                onChange={e => setRegEmail(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 font-mono focus:border-purple-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">PASSPHRASE CIPHER</label>
              <input
                type="password"
                value={regPassword}
                onChange={e => setRegPassword(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 font-mono focus:border-purple-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-zinc-400 mb-1">INITIAL ORACULAR INITIATION TIER</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setRegRole('initiate')}
                  className={`rounded-lg border p-2 text-left cursor-pointer ${
                    regRole === 'initiate'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                  }`}
                >
                  <div className="font-bold">Initiate Seeker</div>
                  <div className="text-[10px] text-zinc-500">+100 $IGNIS bonus</div>
                </button>
                <button
                  type="button"
                  onClick={() => setRegRole('hierophant')}
                  className={`rounded-lg border p-2 text-left cursor-pointer ${
                    regRole === 'hierophant'
                      ? 'border-purple-500 bg-purple-500/10 text-purple-300'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                  }`}
                >
                  <div className="font-bold">Hierophant Adept</div>
                  <div className="text-[10px] text-zinc-500">Unlocks sacred sigils</div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white py-2.5 font-mono text-xs font-bold shadow-lg transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{loading ? 'CONSECRATING...' : 'MINT SOUL IMPRINT & REGISTER'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
