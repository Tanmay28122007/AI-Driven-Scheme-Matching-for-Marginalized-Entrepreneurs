import React, { useState } from 'react';
import { ArrowRight, UserCircle, KeyRound, Sunrise, ArrowLeft, AlertCircle } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (email: string) => void;
  onBack: () => void;
  onNavigateRegister: () => void;
  role: 'Applicant' | 'Admin';
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onBack, onNavigateRegister, role }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Fetch users for this specific role from our "database"
    const storageKey = `users_${role}`;
    const existingUsers = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Find a match
    const validUser = existingUsers.find((u: any) => u.email === email && u.password === password);

    if (validUser) {
      onLoginSuccess(email);
    } else {
      setError('Invalid email or password. Please try again or register.');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[80vh]">
      <div className="w-full max-w-md bg-white rounded-[2rem] border border-[#EBE8E0] p-8 sm:p-12 shadow-sm relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 pointer-events-none"></div>

        <button 
          onClick={onBack}
          className="absolute top-8 left-8 text-[#A3A8A4] hover:text-[#36453B] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center mb-10 mt-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] flex items-center justify-center mb-4">
            {role === 'Applicant' ? (
              <UserCircle className="w-8 h-8 text-[#36453B]" />
            ) : (
              <KeyRound className="w-8 h-8 text-[#36453B]" />
            )}
          </div>
          <h2 className="text-3xl font-serif text-[#36453B] text-center">{role} Login</h2>
          <p className="text-[#5A6B5F] mt-2 text-center text-sm">
            Please enter your credentials to access the {role.toLowerCase()} portal.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl border border-red-100 flex items-start gap-2 text-sm">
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
              className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent hover:border-[#36453B] transition-all text-[#36453B]"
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
              className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent hover:border-[#36453B] transition-all text-[#36453B]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#36453B] hover:bg-[#2A362E] text-white rounded-xl py-3.5 font-bold tracking-wide transition-all duration-300 mt-4 flex items-center justify-center gap-2 cursor-pointer hover:scale-105 shadow-md hover:shadow-lg"
          >
            Authenticate <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <p className="text-xs text-[#5A6B5F]">
            Don't have an account? <span onClick={onNavigateRegister} className="text-[#E87A3E] font-bold cursor-pointer hover:underline">Register here</span>
          </p>
        </div>
      </div>
    </div>
  );
};
