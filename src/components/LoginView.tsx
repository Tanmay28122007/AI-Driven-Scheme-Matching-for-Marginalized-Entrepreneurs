import React, { useState } from 'react';
import { ArrowRight, UserCircle, KeyRound, ArrowLeft, AlertCircle, ShieldAlert } from 'lucide-react';
import { isUserTerminated, startUserSession, restoreUser } from '../utils/sessionManager';
import { verifyUserInDatabase } from '../lib/supabaseClient';
import { useLanguage } from '../context/LanguageContext';

interface LoginViewProps {
  onLoginSuccess: (email: string, sessionId?: string) => void;
  onBack: () => void;
  onNavigateRegister?: () => void;
  role: 'Applicant' | 'Admin';
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onBack, onNavigateRegister, role }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Forgot password states
  const [showForgotPanel, setShowForgotPanel] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotResult, setForgotResult] = useState<{ type: 'success' | 'error' | 'admin'; message: string; password?: string } | null>(null);
  const [forgotLoading, setForgotLoading] = useState(false);

  // Permanently seed Master Admin and Demo Applicant in localStorage
  React.useEffect(() => {
    restoreUser('Tanmay123@gmail.com');
    restoreUser('applicant@demo.in');

    if (role === 'Admin') {
      const storageKey = 'users_Admin';
      const existingUsers = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const hasMasterAdmin = existingUsers.some(
        (u: any) => u.email?.trim().toLowerCase() === 'tanmay123@gmail.com'
      );
      if (!hasMasterAdmin) {
        existingUsers.push({
          name: 'Tanmay (Super Administrator)',
          email: 'Tanmay123@gmail.com',
          password: '123@123',
          role: 'Admin',
          isPermanent: true
        });
        localStorage.setItem(storageKey, JSON.stringify(existingUsers));
      }
    } else {
      const storageKey = 'users_Applicant';
      const existingUsers = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const hasDemoUser = existingUsers.some(
        (u: any) => u.email?.trim().toLowerCase() === 'applicant@demo.in'
      );
      if (!hasDemoUser) {
        existingUsers.push({
          name: 'Ramesh Kumar',
          email: 'applicant@demo.in',
          password: 'demo@123',
          role: 'Applicant',
          isPermanent: true
        });
        localStorage.setItem(storageKey, JSON.stringify(existingUsers));
      }
      if (!localStorage.getItem('onboarding_applicant@demo.in')) {
        const demoProfile = {
          fullName: 'Ramesh Kumar',
          gender: 'Male',
          age: 29,
          socialCategory: 'SC',
          locationState: 'Rajasthan',
          locationDistrict: 'Jaipur',
          annualFamilyIncome: 180000,
          projectCost: 300000,
          businessType: 'Manufacturing',
          preferredTenureYears: 5,
          applicantCategory: 'SC'
        };
        localStorage.setItem('onboarding_applicant@demo.in', JSON.stringify(demoProfile));
      }
    }
  }, [role]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // Extract values with DOM element fallback to reliably capture browser autofill
    const target = e.currentTarget;
    const emailVal = (target.elements.namedItem('email') as HTMLInputElement)?.value;
    const passwordVal = (target.elements.namedItem('password') as HTMLInputElement)?.value;

    const effectiveEmail = (emailVal !== undefined && emailVal !== '' ? emailVal : email).trim();
    const effectivePassword = (passwordVal !== undefined && passwordVal !== '' ? passwordVal : password).trim();
    const trimmedEmail = effectiveEmail.toLowerCase();

    if (!trimmedEmail || !effectivePassword) {
      setError('Please enter both email and password.');
      return;
    }

    // Check if account ID has been terminated by Admin (Master Admin exempt)
    if (trimmedEmail !== 'tanmay123@gmail.com' && isUserTerminated(trimmedEmail)) {
      setError('This account ID has been terminated by Central Administration. Access denied.');
      return;
    }

    // Permanent Master Admin — instant 0ms login, zero network round-trip
    if (role === 'Admin' && trimmedEmail === 'tanmay123@gmail.com') {
      if (effectivePassword === '123@123') {
        const session = startUserSession('Tanmay123@gmail.com', 'Admin');
        onLoginSuccess('Tanmay123@gmail.com', session.id);
        return;
      } else {
        setError('Invalid admin password. The default Master Admin password is 123@123.');
        return;
      }
    }

    // Demo Applicant — instant 0ms login, zero network round-trip
    if (role === 'Applicant' && trimmedEmail === 'applicant@demo.in') {
      if (effectivePassword === 'demo@123' || effectivePassword === 'demo123') {
        const session = startUserSession('applicant@demo.in', 'Applicant');
        onLoginSuccess('applicant@demo.in', session.id);
        return;
      } else {
        setError('Invalid demo password. The default demo password is demo@123.');
        return;
      }
    }

    // Fast-path: Check offline / local storage immediately (0ms)
    try {
      const localUsers = JSON.parse(localStorage.getItem(`users_${role}`) || '[]');
      const localMatch = localUsers.find(
        (u: any) => u.email?.trim().toLowerCase() === trimmedEmail && (u.password?.trim() === effectivePassword || u.password === effectivePassword)
      );
      if (localMatch) {
        if (localMatch.isTerminated) {
          setError(`This account ID has been terminated: ${localMatch.terminatedReason || 'Access denied'}`);
          return;
        }
        const session = startUserSession(localMatch.email || effectiveEmail, role);
        onLoginSuccess(localMatch.email || effectiveEmail, session.id);
        return;
      }
    } catch {
      // continue to network verify
    }

    setIsLoading(true);
    try {
      const verifyResult = await verifyUserInDatabase(trimmedEmail, effectivePassword, role);

      if (verifyResult.isTerminated) {
        setError(`This account ID has been terminated: ${verifyResult.terminatedReason || 'Access denied'}`);
        return;
      }

      if (verifyResult.success) {
        const session = startUserSession(effectiveEmail, role);
        onLoginSuccess(effectiveEmail, session.id);
      } else {
        setError(
          verifyResult.error || 
          (role === 'Admin' 
            ? 'Invalid admin email or password. Please check your credentials.' 
            : 'Invalid email or password. Please try again or register.')
        );
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotLoading(true);
    setForgotResult(null);

    const trimmed = forgotEmail.trim().toLowerCase();

    // Short artificial delay for UX
    setTimeout(() => {
      if (role === 'Admin') {
        // For admin: if no email entered or master admin email, show master credentials hint
        if (trimmed === 'tanmay123@gmail.com' || trimmed === '') {
          setForgotResult({
            type: 'admin',
            message: 'Master Admin credentials on file:',
            password: '123@123'
          });
        } else {
          // Check local Admin storage for other admins
          try {
            const users = JSON.parse(localStorage.getItem('users_Admin') || '[]');
            const match = users.find((u: any) => u.email?.trim().toLowerCase() === trimmed);
            if (match) {
              setForgotResult({ type: 'success', message: 'Password found for your account:', password: match.password });
            } else {
              setForgotResult({ type: 'error', message: 'No admin account found with that email address. Please check and try again, or contact the Super Administrator.' });
            }
          } catch {
            setForgotResult({ type: 'error', message: 'Could not look up account. Please try again.' });
          }
        }
      } else {
        // Applicant: look up in localStorage
        if (!trimmed) {
          setForgotResult({ type: 'error', message: 'Please enter your registered email address.' });
          setForgotLoading(false);
          return;
        }
        try {
          const users = JSON.parse(localStorage.getItem('users_Applicant') || '[]');
          const match = users.find((u: any) => u.email?.trim().toLowerCase() === trimmed);
          if (match) {
            setForgotResult({ type: 'success', message: 'Password found for your account:', password: match.password });
          } else {
            setForgotResult({ type: 'error', message: 'No applicant account found with that email address. Please register a new account or check your email.' });
          }
        } catch {
          setForgotResult({ type: 'error', message: 'Could not look up account. Please try again.' });
        }
      }
      setForgotLoading(false);
    }, 600);
  };

  const handleUseForgotPassword = () => {
    if (forgotResult?.password) {
      const resolvedEmail = forgotEmail.trim() || 'Tanmay123@gmail.com';
      setEmail(resolvedEmail);
      setPassword(forgotResult.password);
      setShowForgotPanel(false);
      setForgotResult(null);
      setForgotEmail('');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[80vh]">
      <div className="w-full max-w-md bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#36453B]/30 p-8 sm:p-12 shadow-sm hover:shadow-2xl transition-all duration-300 relative overflow-hidden group/card">
        {/* Decorative elements */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover/card:scale-125 group-hover/card:bg-[#E8F2EC] transition-transform duration-500 pointer-events-none"></div>

        <button 
          onClick={onBack}
          className="absolute top-8 left-8 text-[#A3A8A4] hover:text-[#36453B] hover:-translate-x-1.5 p-2 rounded-full hover:bg-[#F5F2EC] transition-all duration-200 cursor-pointer"
          title={t('login_btn_back', 'Go back')}
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center mb-8 mt-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] hover:scale-110 hover:bg-[#36453B] group/icon flex items-center justify-center mb-4 transition-all duration-300 shadow-sm cursor-default">
            {role === 'Applicant' ? (
              <UserCircle className="w-8 h-8 text-[#36453B] group-hover/icon:text-white transition-colors duration-300" />
            ) : (
              <KeyRound className="w-8 h-8 text-[#36453B] group-hover/icon:text-white transition-colors duration-300" />
            )}
          </div>
          <h2 className="text-3xl font-serif text-[#36453B] text-center">
            {role === 'Applicant' ? t('login_applicant_title', 'Applicant Login') : t('login_admin_title', 'Admin Login')}
          </h2>
          <p className="text-[#5A6B5F] mt-2 text-center text-sm">
            {role === 'Applicant' 
              ? t('login_applicant_subtitle', 'Please enter your credentials to access the applicant portal.') 
              : t('login_admin_subtitle', 'Please enter your credentials to access the admin portal.')}
          </p>
        </div>

        {/* ── 1-CLICK INSTANT LOGIN BANNERS ── */}
        {!showForgotPanel && (
          role === 'Admin' ? (
            <div 
              onClick={() => {
                const session = startUserSession('Tanmay123@gmail.com', 'Admin');
                onLoginSuccess('Tanmay123@gmail.com', session.id);
              }}
              className="mb-6 relative z-10 bg-emerald-50/60 border border-emerald-200/80 hover:border-emerald-600/60 rounded-xl p-3 flex items-center justify-between gap-3 text-xs transition-all shadow-xs cursor-pointer group hover:scale-[1.01]"
              title="Click for instant 1-click access"
            >
              <div className="text-[#36453B] leading-tight">
                <span className="font-bold block flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {t('login_master_admin', 'Permanent Master Admin')}
                </span>
                <span className="text-[#467A63] font-mono font-semibold">Tanmay123@gmail.com</span>
              </div>
              <button
                type="button"
                className="px-3 py-1.5 bg-[#36453B] group-hover:bg-[#2A362E] text-white rounded-lg font-bold text-[11px] transition-all group-hover:scale-105 active:scale-95 shrink-0 shadow-xs flex items-center gap-1"
              >
                ⚡ 1-Click Login
              </button>
            </div>
          ) : (
            <div 
              onClick={() => {
                const session = startUserSession('applicant@demo.in', 'Applicant');
                onLoginSuccess('applicant@demo.in', session.id);
              }}
              className="mb-6 relative z-10 bg-amber-50/60 border border-amber-200/80 hover:border-amber-600/60 rounded-xl p-3 flex items-center justify-between gap-3 text-xs transition-all shadow-xs cursor-pointer group hover:scale-[1.01]"
              title="Click for instant demo applicant access"
            >
              <div className="text-[#36453B] leading-tight">
                <span className="font-bold block flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                  Demo Applicant (Pre-loaded)
                </span>
                <span className="text-[#A26229] font-mono font-semibold">applicant@demo.in</span>
              </div>
              <button
                type="button"
                className="px-3 py-1.5 bg-[#36453B] group-hover:bg-[#2A362E] text-white rounded-lg font-bold text-[11px] transition-all group-hover:scale-105 active:scale-95 shrink-0 shadow-xs flex items-center gap-1"
              >
                ⚡ 1-Click Login
              </button>
            </div>
          )
        )}

        {/* ── FORGOT PASSWORD PANEL ── */}
        {showForgotPanel ? (
          <div className="relative z-10">
            {/* Panel header */}
            <div className="flex items-start justify-between mb-5 gap-3">
              <div>
                <h3 className="text-base font-bold text-[#36453B]">{t('login_forgot_title', 'Forgot Password?')}</h3>
                <p className="text-xs text-[#5A6B5F] mt-0.5 leading-relaxed">
                  {role === 'Admin'
                    ? t('login_forgot_admin_desc', 'Enter your admin email to retrieve credentials, or leave blank for the Master Admin hint.')
                    : t('login_forgot_applicant_desc', 'Enter your registered email address to look up your password.')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setShowForgotPanel(false); setForgotResult(null); setForgotEmail(''); }}
                className="text-[11px] text-[#5A6B5F] hover:text-[#36453B] font-bold underline underline-offset-2 cursor-pointer transition-colors shrink-0 mt-0.5"
              >
                ← {t('login_btn_back', 'Back')}
              </button>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">
                  {role === 'Admin' ? t('login_admin_email_label', 'Admin Email Address') : t('login_registered_email_label', 'Registered Email Address')}
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => { setForgotEmail(e.target.value); setForgotResult(null); }}
                  className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent transition-all text-[#36453B]"
                  placeholder={role === 'Admin' ? 'Tanmay123@gmail.com (or leave blank)' : 'you@example.com'}
                />
              </div>

              <button
                type="submit"
                disabled={forgotLoading}
                className="w-full bg-[#36453B] hover:bg-[#2A362E] disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-xl py-3 font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-xl"
              >
                {forgotLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    {t('login_btn_looking_up', 'Looking up…')}
                  </>
                ) : (
                  t('login_btn_recover', 'Recover Password')
                )}
              </button>
            </form>

            {/* Result card */}
            {forgotResult && (
              <div className={`mt-4 rounded-xl p-4 border text-sm ${
                forgotResult.type === 'error'
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : forgotResult.type === 'admin'
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}>
                <p className="font-bold text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {forgotResult.type === 'error' ? (
                    <><AlertCircle className="w-4 h-4 shrink-0" /> {t('login_account_not_found', 'Account Not Found')}</>
                  ) : forgotResult.type === 'admin' ? (
                    <><ShieldAlert className="w-4 h-4 shrink-0" /> {t('login_master_admin_creds', 'Master Admin Credentials')}</>
                  ) : (
                    <><KeyRound className="w-4 h-4 shrink-0" /> {t('login_password_retrieved', 'Password Retrieved')}</>
                  )}
                </p>

                {forgotResult.type === 'error' ? (
                  <p className="text-xs leading-relaxed">{forgotResult.message}</p>
                ) : (
                  <>
                    <p className="text-xs mb-3 font-medium">{forgotResult.message}</p>
                    {/* Password display box */}
                    <div className="bg-white/80 rounded-lg px-4 py-2.5 font-mono font-bold text-lg tracking-[0.2em] text-center border border-current/20 select-all cursor-text">
                      {forgotResult.password}
                    </div>
                    {forgotResult.type === 'admin' && (
                      <p className="text-[11px] mt-2 opacity-80 text-center">
                        Email: <span className="font-mono font-semibold">Tanmay123@gmail.com</span>
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={handleUseForgotPassword}
                      className="mt-3 w-full py-2.5 rounded-xl bg-[#36453B] text-white text-xs font-bold hover:bg-[#2A362E] transition-all cursor-pointer hover:scale-[1.02] active:scale-95 shadow-xs flex items-center justify-center gap-1.5"
                    >
                      {t('login_btn_use_password', 'Use this password to sign in')} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        ) : (
          /* ── NORMAL LOGIN FORM ── */
          <>
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl border border-red-100 flex items-start gap-2 text-sm shadow-xs">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">
                  {t('login_email_label', 'Email Address')}
                </label>
                <input
                  type="email"
                  name="email"
                  id="login-email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent transition-all text-[#36453B]"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider">
                    {t('login_password_label', 'Password')}
                  </label>
                  {/* ── FORGOT PASSWORD LINK ── */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPanel(true);
                      setForgotEmail(email); // pre-fill with whatever they've typed
                      setError('');
                    }}
                    className="text-[11px] text-[#E87A3E] hover:text-[#d66b32] font-bold cursor-pointer hover:underline underline-offset-2 transition-all duration-200"
                  >
                    {t('login_forgot_password', 'Forgot password?')}
                  </button>
                </div>
                <input
                  type="password"
                  name="password"
                  id="login-password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent transition-all text-[#36453B]"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#36453B] hover:bg-[#2A362E] disabled:opacity-80 disabled:cursor-not-allowed text-white rounded-xl py-3.5 font-bold tracking-wide transition-all duration-300 mt-4 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98] shadow-md hover:shadow-xl group"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    {t('login_btn_signing_in', 'Signing in...')}
                  </>
                ) : (
                  <>{t('login_btn_signin', 'Sign In')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" /></>
                )}
              </button>
            </form>

            {role !== 'Admin' && onNavigateRegister ? (
              <div className="mt-8 text-center relative z-10">
                <p className="text-xs text-[#5A6B5F]">
                  {t('login_no_account', "Don't have an account?")}{' '}
                  <span
                    onClick={onNavigateRegister}
                    className="text-[#E87A3E] hover:text-[#d66b32] font-bold cursor-pointer hover:underline underline-offset-4 inline-block hover:scale-105 transition-all duration-200"
                  >
                    {t('login_register_here', 'Register here')}
                  </span>
                </p>
              </div>
            ) : role === 'Admin' ? (
              <div className="mt-8 text-center relative z-10">
                <p className="text-xs text-[#7A8B7F] flex items-center justify-center gap-1.5 font-medium">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#467A63]" />
                  {t('login_admin_restricted', 'Restricted Portal • Authorized Personnel Only')}
                </p>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
};
