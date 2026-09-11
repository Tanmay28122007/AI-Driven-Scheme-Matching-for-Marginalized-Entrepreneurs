import React, { useState } from 'react';
import { ArrowRight, UserPlus, ShieldPlus, ArrowLeft } from 'lucide-react';
import { isUserTerminated } from '../utils/sessionManager';
import { registerUserInDatabase } from '../lib/supabaseClient';

interface RegisterViewProps {
  onRegisterSuccess: () => void;
  onBack: () => void;
  role: 'Applicant' | 'Admin';
}

export const RegisterView: React.FC<RegisterViewProps> = ({ onRegisterSuccess, onBack, role }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (trimmedName.length > 80) {
      setError('Full name must not exceed 80 characters.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password.length > 128) {
      setError('Password must not exceed 128 characters.');
      return;
    }

    if (email && name && password) {
      const cleanEmail = email.trim().toLowerCase();

      // Check if user has been terminated
      if (isUserTerminated(cleanEmail)) {
        setError('This email / ID has been terminated by the Administrator and cannot be registered.');
        return;
      }

      setIsSubmitting(true);
      try {
        const result = await registerUserInDatabase({
          name: trimmedName,
          email: cleanEmail,
          password,
          role
        });

        if (!result.success) {
          setError(`Registration error: ${result.error}`);
          return;
        }

        // Notify success and go back to login
        alert('Registration successful! Your account is active in the primary database.');
        onRegisterSuccess();
      } catch (err: any) {
        setError(`Registration failed: ${err.message}`);
      } finally {
        setIsSubmitting(false);
      }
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
          title="Go back to login"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center mb-10 mt-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] hover:scale-110 hover:bg-[#36453B] group/icon flex items-center justify-center mb-4 transition-all duration-300 shadow-sm cursor-default">
            {role === 'Applicant' ? (
              <UserPlus className="w-8 h-8 text-[#36453B] group-hover/icon:text-white transition-colors duration-300" />
            ) : (
              <ShieldPlus className="w-8 h-8 text-[#36453B] group-hover/icon:text-white transition-colors duration-300" />
            )}
          </div>
          <h2 className="text-3xl font-serif text-[#36453B] text-center">{role} Registration</h2>
          <p className="text-[#5A6B5F] mt-2 text-center text-sm">
            Create an account to access the {role.toLowerCase()} portal.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl border border-red-100 flex items-start gap-2 text-sm shadow-xs">
              <span className="font-bold shrink-0">⚠</span>
              <span>{error}</span>
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">
              Full Name
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent transition-all text-[#36453B]"
              placeholder="Your full name"
            />
          </div>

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
              minLength={6}
              maxLength={128}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent transition-all text-[#36453B]"
              placeholder="Min 6 characters"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#36453B] hover:bg-[#2A362E] text-white rounded-xl py-3.5 font-bold tracking-wide transition-all duration-300 mt-4 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98] shadow-md hover:shadow-xl group"
          >
            Create Account <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <p className="text-xs text-[#5A6B5F]">
            Already have an account? <span onClick={onBack} className="text-[#E87A3E] hover:text-[#d66b32] font-bold cursor-pointer hover:underline underline-offset-4 inline-block hover:scale-105 transition-all duration-200">Log in here</span>
          </p>
        </div>
      </div>
    </div>
  );
};
