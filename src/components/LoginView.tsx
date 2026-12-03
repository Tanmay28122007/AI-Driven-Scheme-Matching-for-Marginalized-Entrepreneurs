import React, { useState } from 'react';
import { ArrowRight, UserCircle, KeyRound, ArrowLeft, AlertCircle, ShieldAlert } from 'lucide-react';
import { isUserTerminated, startUserSession } from '../utils/sessionManager';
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

  const [showForgotPanel, setShowForgotPanel] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // Extract values with DOM element fallback to reliably capture browser autofill
    const target = e.currentTarget;
    const emailVal = (target.elements.namedItem('email') as HTMLInputElement)?.value;
    const passwordVal = (target.elements.namedItem('password') as HTMLInputElement)?.value;

    const effectiveEmail = (emailVal !== undefined && emailVal !== '' ? emailVal : email).trim();
    const effectivePassword = (passwordVal !== undefined && passwordVal !== '' ? passwordVal : password);
    const trimmedEmail = effectiveEmail.toLowerCase();

    if (!trimmedEmail || !effectivePassword) {
      setError('Please enter both email and password.');
      return;
    }

    if (isUserTerminated(trimmedEmail)) {
      setError('This account has been terminated.');
      return;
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

        {/* ── FORGOT PASSWORD PANEL ── */}
        {showForgotPanel ? (
          <div className="relative z-10">
            <p className="text-sm text-[#5A6B5F]">Contact your administrator to reset your account. Passwords cannot be retrieved or displayed.</p>
            <button type="button" onClick={() => setShowForgotPanel(false)} className="mt-4 underline">Back to login</button>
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
