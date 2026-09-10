import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, ShieldCheck, ArrowRight, Sunrise, AlertCircle, Landmark, Sparkles, Calculator, PiggyBank } from 'lucide-react';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { ApplicantOnboarding, type ApplicantFormData } from './components/ApplicantOnboarding';
import { SchemeRecommendations } from './components/SchemeRecommendations';
import { Chatbot } from './components/Chatbot';
import { AdminDashboard } from './components/AdminDashboard';
import { FinanceLounge } from './components/FinanceLounge';
import { EmergencyLockdownView } from './components/EmergencyLockdownView';
import { 
  getWebsiteLockdown, 
  updateSessionHeartbeat, 
  endUserSession, 
  isUserTerminated 
} from './utils/sessionManager';
import { 
  saveApplicantProfileToDatabase, 
  getApplicantProfileFromDatabase 
} from './lib/supabaseClient';

type ViewState = 'home' | 'login-applicant' | 'login-admin' | 'register-applicant' | 'register-admin' | 'onboarding-applicant' | 'admin-dashboard' | 'scheme-recommendations' | 'finance-lounge';

export function App() {
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatInitialQuery, setChatInitialQuery] = useState<string>('');
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [applicantData, setApplicantData] = useState<ApplicantFormData | null>(null);
  const [loggedInEmail, setLoggedInEmail] = useState<string>('');
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [isLockedDown, setIsLockedDown] = useState<boolean>(getWebsiteLockdown().isLocked);
  const [terminatedNotice, setTerminatedNotice] = useState<string>('');

  // Real-time security and session effects
  useEffect(() => {
    // Initial check
    setIsLockedDown(getWebsiteLockdown().isLocked);

    const interval = setInterval(() => {
      // 1. Session heartbeat
      if (activeSessionId) {
        updateSessionHeartbeat(activeSessionId);
      }

      // 2. Active account termination check
      if (loggedInEmail && isUserTerminated(loggedInEmail)) {
        setTerminatedNotice(`Account (${loggedInEmail}) has been terminated by Central Administration.`);
        if (activeSessionId) {
          endUserSession(activeSessionId);
        }
        setActiveSessionId('');
        setLoggedInEmail('');
        setApplicantData(null);
        setCurrentView('home');
      }

      // 3. Central lockdown state check
      const currentLock = getWebsiteLockdown().isLocked;
      setIsLockedDown(currentLock);
    }, 2000);

    const handleLockdownEvent = () => {
      setIsLockedDown(getWebsiteLockdown().isLocked);
    };

    const handleUserTerminatedEvent = (e: any) => {
      if (loggedInEmail && loggedInEmail.toLowerCase() === e.detail?.email?.toLowerCase()) {
        setTerminatedNotice(`Account (${loggedInEmail}) has been terminated by Central Administration.`);
        if (activeSessionId) {
          endUserSession(activeSessionId);
        }
        setActiveSessionId('');
        setLoggedInEmail('');
        setApplicantData(null);
        setCurrentView('home');
      }
    };

    const handleBeforeUnload = () => {
      if (activeSessionId) {
        endUserSession(activeSessionId);
      }
    };

    const handleSessionTerminatedEvent = (e: any) => {
      const sessId = e.detail?.sessionId;
      if (activeSessionId && activeSessionId === sessId) {
        setTerminatedNotice(`Session (${sessId}) was terminated.`);
        setActiveSessionId('');
        setLoggedInEmail('');
        setApplicantData(null);
        setCurrentView('home');
      }
    };

    window.addEventListener('storage', handleLockdownEvent);
    window.addEventListener('sahay_lockdown_changed', handleLockdownEvent);
    window.addEventListener('sahay_user_terminated', handleUserTerminatedEvent as EventListener);
    window.addEventListener('sahay_session_terminated', handleSessionTerminatedEvent as EventListener);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleLockdownEvent);
      window.removeEventListener('sahay_lockdown_changed', handleLockdownEvent);
      window.removeEventListener('sahay_user_terminated', handleUserTerminatedEvent as EventListener);
      window.removeEventListener('sahay_session_terminated', handleSessionTerminatedEvent as EventListener);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [activeSessionId, loggedInEmail]);

  const handleLogout = () => {
    if (activeSessionId) {
      endUserSession(activeSessionId);
    }
    setActiveSessionId('');
    setLoggedInEmail('');
    setApplicantData(null);
    setCurrentView('home');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'scheme-recommendations':
        return (
          applicantData ? (
            <SchemeRecommendations 
              applicantData={applicantData}
              onBack={() => setCurrentView('home')}
              onEditProfile={() => setCurrentView('onboarding-applicant')}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p>No applicant data found. Please complete the form.</p>
              <button onClick={() => setCurrentView('onboarding-applicant')}>Go Back</button>
            </div>
          )
        );
      case 'login-applicant':
        return (
          <LoginView 
            role="Applicant" 
            onBack={() => setCurrentView('home')} 
            onNavigateRegister={() => setCurrentView('register-applicant')}
            onLoginSuccess={async (email, sessId) => {
              setLoggedInEmail(email);
              if (sessId) setActiveSessionId(sessId);
              try {
                const profile = await getApplicantProfileFromDatabase(email);
                if (profile) {
                  setApplicantData(profile);
                  setCurrentView('scheme-recommendations');
                  return;
                }
              } catch (e) {
                console.warn('Could not load profile from Supabase:', e);
              }
              const savedData = localStorage.getItem('onboarding_' + email);
              if (savedData) {
                setApplicantData(JSON.parse(savedData));
                setCurrentView('scheme-recommendations');
              } else {
                setCurrentView('onboarding-applicant');
              }
            }} 
          />
        );
      case 'register-applicant':
        return (
          <RegisterView 
            role="Applicant" 
            onBack={() => setCurrentView('login-applicant')} 
            onRegisterSuccess={() => setCurrentView('login-applicant')} 
          />
        );
      case 'login-admin':
        return (
          <LoginView 
            role="Admin" 
            onBack={() => setCurrentView('home')} 
            onNavigateRegister={() => setCurrentView('register-admin')}
            onLoginSuccess={(email, sessId) => {
              setLoggedInEmail(email);
              if (sessId) setActiveSessionId(sessId);
              setCurrentView('admin-dashboard');
            }} 
          />
        );
      case 'register-admin':
        return (
          <RegisterView 
            role="Admin" 
            onBack={() => setCurrentView('login-admin')} 
            onRegisterSuccess={() => setCurrentView('login-admin')} 
          />
        );
      case 'onboarding-applicant':
        return (
          <ApplicantOnboarding 
            initialData={applicantData}
            onComplete={async (data) => {
              if (loggedInEmail) {
                localStorage.setItem('onboarding_' + loggedInEmail, JSON.stringify(data));
                try {
                  await saveApplicantProfileToDatabase(loggedInEmail, data);
                } catch (e) {
                  console.warn('Error syncing profile to primary database:', e);
                }
              }
              setApplicantData(data);
              setCurrentView('scheme-recommendations');
            }} 
          />
        );
      case 'admin-dashboard':
        return (
          <AdminDashboard 
            adminEmail={loggedInEmail || 'Tanmay123@gmail.com'}
            onBack={() => setCurrentView('home')}
            onLogout={handleLogout}
          />
        );
      case 'finance-lounge':
        return (
          <FinanceLounge 
            onBack={() => setCurrentView('home')}
            onExploreSchemes={() => {
              if (applicantData) {
                setCurrentView('scheme-recommendations');
              } else if (loggedInEmail) {
                setCurrentView('onboarding-applicant');
              } else {
                setCurrentView('login-applicant');
              }
            }}
          />
        );
      case 'home':
      default:
        return (
          <main className="flex-1 relative flex flex-col items-center pt-16 px-4 pb-32">
            
            {/* Headings */}
            <h1 className="text-5xl md:text-6xl font-serif text-[#36453B] font-medium tracking-tight text-center mb-4">
              SahayAI Financial OS
            </h1>
            <p className="text-[#5A6B5F] text-lg md:text-xl text-center max-w-2xl mx-auto mb-10 font-medium">
              Digital Scheme Matching, Bank Startup Loans & Concessional Credit Navigator.
            </p>

            {/* Featured: Finance Lounge Hero Card */}
            <div className="w-full max-w-4xl px-2 mb-8">
              <button
                onClick={() => setCurrentView('finance-lounge')}
                className="w-full bg-gradient-to-r from-[#203126] via-[#2A4032] to-[#1E2922] text-white rounded-[2rem] p-8 sm:p-10 border border-[#467A63]/50 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-left relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute -top-16 -right-16 w-96 h-96 bg-[#467A63]/25 rounded-full blur-3xl group-hover:scale-110 transition-all pointer-events-none"></div>
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#467A63]/40 border border-[#7CB096]/40 rounded-full text-xs font-bold text-[#BDE2CE] mb-3">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                      FEATURED: FINANCE LOUNGE
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                      Startup Capital & Loan Gap Calculator
                    </h2>
                    <p className="text-[#C5D2C9] text-sm sm:text-base leading-relaxed">
                      Enter your project cost and available funds to automatically compute your funding gap. Compare commercial bank startup loans against 4%–6% MoSJE concessional schemes and view full interest breakdowns.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#467A63] to-[#36614E] hover:from-[#528C72] hover:to-[#41745E] text-white font-bold text-sm rounded-xl shadow-md group-hover:scale-105 transition-all">
                      Open Finance Lounge <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </button>
            </div>

            {/* Role Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-2">
              {/* Applicant Card */}
              <button 
                onClick={() => setCurrentView('login-applicant')}
                className="relative bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#467A63]/60 p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group text-left flex flex-col h-full min-h-[300px] hover:ring-1 hover:ring-[#467A63]/20"
              >
                {/* Decorative top right corner */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-125 group-hover:bg-[#E8F2EC] group-hover:opacity-90 transition-all duration-500 pointer-events-none"></div>
                
                <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] group-hover:bg-[#467A63] flex items-center justify-center mb-8 relative z-10 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                  <Users className="w-8 h-8 text-[#36453B] group-hover:text-white transition-colors duration-300" />
                </div>

                <h2 className="text-3xl font-serif text-[#36453B] group-hover:text-[#28352D] mb-4 relative z-10 transition-colors">Applicant</h2>
                <p className="text-[#5A6B5F] group-hover:text-[#36453B] text-lg leading-relaxed relative z-10 flex-grow transition-colors">
                  Access live eligibility assessment, discover concessional loan schemes, and check your matching profile.
                </p>

                <div className="mt-8 flex items-center gap-2 text-[#467A63] font-bold text-[11px] tracking-[0.2em] group-hover:tracking-[0.25em] uppercase relative z-10 transition-all">
                  ENTER PORTAL <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </button>

              {/* Admin Card */}
              <button 
                onClick={() => setCurrentView('login-admin')}
                className="relative bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#A85832]/60 p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group text-left flex flex-col h-full min-h-[320px] hover:ring-1 hover:ring-[#A85832]/20"
              >
                {/* Decorative top right corner */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-125 group-hover:bg-[#FBF0EA] group-hover:opacity-90 transition-all duration-500 pointer-events-none"></div>
                
                <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] group-hover:bg-[#A85832] flex items-center justify-center mb-8 relative z-10 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                  <ShieldCheck className="w-8 h-8 text-[#36453B] group-hover:text-white transition-colors duration-300" />
                </div>

                <h2 className="text-3xl font-serif text-[#36453B] group-hover:text-[#28352D] mb-4 relative z-10 transition-colors">Admin</h2>
                <p className="text-[#5A6B5F] group-hover:text-[#36453B] text-lg leading-relaxed relative z-10 flex-grow transition-colors">
                  Admin login to manage scheme data, channel partners, and application records.
                </p>

                <div className="mt-8 flex items-center gap-2 text-[#A85832] font-bold text-[11px] tracking-[0.2em] group-hover:tracking-[0.25em] uppercase relative z-10 transition-all">
                  SECURE LOGIN <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </button>
            </div>

            {/* Bottom Logo Mark */}
            <div className="mt-28 flex flex-col items-center justify-center text-[#A3A8A4] hover:text-[#36453B] transition-all duration-300 group cursor-default">
              <Sunrise className="w-8 h-8 mb-3 group-hover:rotate-12 group-hover:scale-110 group-hover:text-[#E87A3E] transition-all duration-300" strokeWidth={1.5} />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase group-hover:tracking-[0.3em] transition-all">Digital Financial Assistant</span>
            </div>
          </main>
        );
    }
  };

  if (isLockedDown) {
    return <EmergencyLockdownView onRestored={() => setIsLockedDown(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#36453B] flex flex-col font-sans selection:bg-[#E87A3E] selection:text-white antialiased relative">
      {/* Disclaimer Banner */}
      <div className="bg-[#FFF8E7] hover:bg-[#FFF3D1] border-b border-[#F0E6D2] overflow-hidden whitespace-nowrap py-2 sm:py-2.5 w-full relative z-50 transition-colors group cursor-default" title="Hover to pause notice">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] text-[#A67C00] font-bold text-sm sm:text-base tracking-wider uppercase">
          <span className="mx-6 flex items-center gap-2">⚠️ DISCLAIMER: THIS APPLICATION IS AN EDUCATIONAL PROTOTYPE DEVELOPED FOR ACADEMIC PURPOSES. IT IS NOT AN OFFICIAL GOVERNMENT PORTAL.</span>
          <span className="mx-6 flex items-center gap-2">⚠️ DISCLAIMER: THIS APPLICATION IS AN EDUCATIONAL PROTOTYPE DEVELOPED FOR ACADEMIC PURPOSES. IT IS NOT AN OFFICIAL GOVERNMENT PORTAL.</span>
          <span className="mx-6 flex items-center gap-2">⚠️ DISCLAIMER: THIS APPLICATION IS AN EDUCATIONAL PROTOTYPE DEVELOPED FOR ACADEMIC PURPOSES. IT IS NOT AN OFFICIAL GOVERNMENT PORTAL.</span>
        </div>
      </div>

      {/* Top Main Navigation Header Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#EBE8E0] sticky top-0 z-40 px-4 sm:px-6 lg:px-8 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Logo & Platform Name */}
          <button 
            onClick={() => setCurrentView('home')} 
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F5F2EC] group-hover:bg-[#467A63] flex items-center justify-center transition-colors shadow-xs">
              <Sunrise className="w-5 h-5 text-[#E87A3E] group-hover:text-white transition-colors" />
            </div>
            <div>
              <div className="font-serif font-bold text-base sm:text-lg text-[#36453B] leading-tight flex items-center gap-2">
                <span>SahayAI</span>
                <span className="hidden sm:inline-block text-[10px] font-mono font-bold bg-[#F4F7F4] text-[#467A63] px-2 py-0.5 rounded border border-[#D5E2D9]">
                  MoSJE OS
                </span>
              </div>
              <div className="text-[10px] text-[#7A877E] font-medium hidden md:block">
                Digital Scheme Matching & Loan Navigator
              </div>
            </div>
          </button>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* PROMINENT FINANCE LOUNGE BUTTON */}
            <button
              onClick={() => setCurrentView('finance-lounge')}
              className={`relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
                currentView === 'finance-lounge'
                  ? 'bg-[#276749] text-white ring-2 ring-[#276749]/30 shadow-md'
                  : 'bg-gradient-to-r from-[#F0FDF4] via-[#DCFCE7] to-[#E8F7EE] text-[#166534] border border-[#86EFAC] hover:border-[#4ADE80] hover:shadow-md hover:scale-105'
              }`}
            >
              <Landmark className="w-4 h-4 text-[#15803D]" />
              <span>Finance Lounge</span>
              <span className="hidden lg:inline-block text-[10px] uppercase tracking-wider bg-[#BBF7D0] text-[#14532D] px-1.5 py-0.5 rounded-full font-black border border-[#86EFAC]">
                Loans & Rates
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping absolute -top-0.5 -right-0.5"></span>
            </button>

            {/* Quick View Switches */}
            {currentView !== 'home' && (
              <button
                onClick={() => setCurrentView('home')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] rounded-xl text-xs font-semibold text-[#556358] hover:text-[#36453B] transition-all cursor-pointer"
              >
                Home
              </button>
            )}

            <button
              onClick={() => setCurrentView('login-applicant')}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentView === 'login-applicant' || currentView === 'onboarding-applicant' || currentView === 'scheme-recommendations'
                  ? 'bg-[#467A63] text-white'
                  : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Applicant
            </button>

            <button
              onClick={() => setCurrentView('login-admin')}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentView === 'login-admin' || currentView === 'admin-dashboard'
                  ? 'bg-[#A85832] text-white'
                  : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </button>

            {/* User Session & Logout if logged in */}
            {loggedInEmail && (
              <div className="flex items-center gap-2 pl-2 border-l border-[#EBE8E0]">
                <span className="hidden xl:inline-block text-xs font-semibold text-[#36453B] max-w-[130px] truncate" title={loggedInEmail}>
                  {loggedInEmail}
                </span>
                <button 
                  onClick={handleLogout}
                  className="px-3 py-1.5 bg-white hover:bg-red-50 text-red-600 border border-[#EBE8E0] hover:border-red-300 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {terminatedNotice && (
        <div className="bg-red-600 text-white px-4 py-3 text-center text-sm font-bold flex items-center justify-center gap-2 shadow-md relative z-50 animate-fadeIn">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{terminatedNotice}</span>
          <button 
            onClick={() => setTerminatedNotice('')} 
            className="ml-4 underline text-xs cursor-pointer opacity-90 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main View Router */}
      {renderCurrentView()}

      <Chatbot 
        onNavigateLogin={() => setCurrentView('login-applicant')}
        isLoggedIn={!!loggedInEmail}
        userEmail={loggedInEmail}
        currentView={currentView}
      />

      {/* Footer */}
      <footer className="bg-[#1E293B] text-[#94A3B8] py-5 text-center text-sm font-medium w-full mt-auto">
        2026 © SahayAI Initiative
      </footer>
    </div>
  );
}

export default App;
