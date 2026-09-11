import React, { useState } from 'react';
import { ArrowRight, UserCircle, KeyRound, Sunrise, ArrowLeft, AlertCircle, ShieldAlert } from 'lucide-react';
import { isUserTerminated, startUserSession, restoreUser } from '../utils/sessionManager';
import { verifyUserInDatabase } from '../lib/supabaseClient';

interface LoginViewProps {
  onLoginSuccess: (email: string, sessionId?: string) => void;
  onBack: () => void;
  onNavigateRegister: () => void;
  role: 'Applicant' | 'Admin';
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onBack, onNavigateRegister, role }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Permanently seed Master Admin in localStorage if not present & ensure enabled
  React.useEffect(() => {
    restoreUser('Tanmay123@gmail.com');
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
    }
  }, [role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();

    // Check if account ID has been terminated by Admin (Master Admin exempt)
    if (trimmedEmail !== 'tanmay123@gmail.com' && isUserTerminated(trimmedEmail)) {
      setError('This account ID has been terminated by Central Administration. Access denied.');
      return;
    }

    // Permanent master admin — instant login, zero network round-trip
    const isPermanentAdmin =
      role === 'Admin' &&
      trimmedEmail === 'tanmay123@gmail.com' &&
      password === '123@123';

    if (isPermanentAdmin) {
      const session = startUserSession('Tanmay123@gmail.com', role);
      onLoginSuccess('Tanmay123@gmail.com', session.id);
      return;
    }

    setIsLoading(true);
    try {
      const verifyResult = await verifyUserInDatabase(trimmedEmail, password, role);

      if (verifyResult.isTerminated) {
        setError(`This account ID has been terminated: ${verifyResult.terminatedReason || 'Access denied'}`);
        return;
      }

      if (verifyResult.success) {
        const session = startUserSession(email, role);
        onLoginSuccess(email, session.id);
      } else {
        setError(verifyResult.error || 'Invalid email or password. Please try again or register.');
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
          title="Go back"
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
          <h2 className="text-3xl font-serif text-[#36453B] text-center">{role} Login</h2>
          <p className="text-[#5A6B5F] mt-2 text-center text-sm">
            Please enter your credentials to access the {role.toLowerCase()} portal.
          </p>
        </div>

        {/* Master Admin Quick-Fill Banner */}
        {role === 'Admin' && (
          <div className="mb-6 relative z-10 bg-[#FAF9F6] border border-[#EBE8E0] hover:border-[#36453B]/40 rounded-xl p-3 flex items-center justify-between gap-3 text-xs transition-colors shadow-xs">
            <div className="text-[#5A6B5F] leading-tight">
              <span className="font-bold text-[#36453B] block">Permanent Master Admin:</span>
              <span className="text-[#467A63] font-mono font-semibold">Tanmay123@gmail.com</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail('Tanmay123@gmail.com');
                setPassword('123@123');
              }}
              className="px-2.5 py-1.5 bg-[#36453B] hover:bg-[#2A362E] text-white rounded-lg font-bold text-[11px] transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 shadow-xs"
            >
              Auto-fill
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl border border-red-100 flex items-start gap-2 text-sm shadow-xs">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent transition-all text-[#36453B]"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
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
                Signing in...
              </>
            ) : (
              <>Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" /></>
            )}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <p className="text-xs text-[#5A6B5F]">
            Don't have an account? <span onClick={onNavigateRegister} className="text-[#E87A3E] hover:text-[#d66b32] font-bold cursor-pointer hover:underline underline-offset-4 inline-block hover:scale-105 transition-all duration-200">Register here</span>
          </p>
        </div>
      </div>
    </div>
  );
};
