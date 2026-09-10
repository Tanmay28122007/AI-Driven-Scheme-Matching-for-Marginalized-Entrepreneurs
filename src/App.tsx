import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, ShieldCheck, ArrowRight, Sunrise, AlertCircle } from 'lucide-react';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { ApplicantOnboarding, type ApplicantFormData } from './components/ApplicantOnboarding';
import { SchemeRecommendations } from './components/SchemeRecommendations';
import { Chatbot } from './components/Chatbot';
import { AdminDashboard } from './components/AdminDashboard';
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

type ViewState = 'home' | 'login-applicant' | 'login-admin' | 'register-applicant' | 'register-admin' | 'onboarding-applicant' | 'admin-dashboard' | 'scheme-recommendations';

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
      case 'home':
      default:
        return (
          <main className="flex-1 relative flex flex-col items-center pt-24 px-4 pb-32">
            
            {/* Headings */}
            <h1 className="text-5xl md:text-6xl font-serif text-[#36453B] font-medium tracking-tight text-center mb-6">
              SahayAI Financial OS
            </h1>
            <p className="text-[#5A6B5F] text-lg md:text-xl text-center max-w-2xl mx-auto mb-20 font-medium">
              Welcome to the Digital Assistant. Please select your role to continue.
            </p>

            {/* Role Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-2">
              {/* Applicant Card */}
              <button 
                onClick={() => setCurrentView('login-applicant')}
                className="relative bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#467A63]/60 p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group text-left flex flex-col h-full min-h-[320px] hover:ring-1 hover:ring-[#467A63]/20"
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

      {loggedInEmail && currentView !== 'home' && currentView !== 'login-applicant' && currentView !== 'login-admin' && currentView !== 'register-applicant' && currentView !== 'register-admin' && currentView !== 'admin-dashboard' && (
        <div className="absolute top-16 right-4 sm:top-20 sm:right-8 z-40">
           <button 
             onClick={handleLogout}
             className="px-4 py-2 bg-white hover:bg-red-50 text-red-600 border border-[#EBE8E0] hover:border-red-300 rounded-lg text-sm font-bold transition-all hover:scale-105 hover:-translate-y-0.5 cursor-pointer shadow-sm hover:shadow-md hover:ring-2 hover:ring-red-100"
           >
             Logout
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
