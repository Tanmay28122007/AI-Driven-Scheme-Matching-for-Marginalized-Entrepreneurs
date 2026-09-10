import React, { useState } from 'react';
import { MessageSquare, Users, ShieldCheck, ArrowRight, Sunrise } from 'lucide-react';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { ApplicantOnboarding, type ApplicantFormData } from './components/ApplicantOnboarding';
import { SchemeRecommendations } from './components/SchemeRecommendations';
import { Chatbot } from './components/Chatbot';

type ViewState = 'home' | 'login-applicant' | 'login-admin' | 'register-applicant' | 'register-admin' | 'onboarding-applicant' | 'admin-dashboard' | 'scheme-recommendations';

export function App() {
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatInitialQuery, setChatInitialQuery] = useState<string>('');
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [applicantData, setApplicantData] = useState<ApplicantFormData | null>(null);
  const [loggedInEmail, setLoggedInEmail] = useState<string>('');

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
            onLoginSuccess={(email) => {
              setLoggedInEmail(email);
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
            onLoginSuccess={(email) => {
              setLoggedInEmail(email);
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
            onComplete={(data) => {
              if (loggedInEmail) {
                localStorage.setItem('onboarding_' + loggedInEmail, JSON.stringify(data));
              }
              setApplicantData(data);
              setCurrentView('scheme-recommendations');
            }} 
          />
        );
      case 'admin-dashboard':
        return (
          <div className="flex-1 flex items-center justify-center flex-col gap-4">
            <h2 className="text-3xl font-serif text-[#36453B]">Admin Dashboard Placeholder</h2>
            <button onClick={() => setCurrentView('home')} className="text-[#E87A3E] underline cursor-pointer">Back to Home</button>
          </div>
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
                className="relative bg-white rounded-[2rem] border border-[#EBE8E0] p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group text-left flex flex-col h-full min-h-[320px]"
              >
                {/* Decorative top right corner */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
                
                <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] flex items-center justify-center mb-8 relative z-10 shrink-0">
                  <Users className="w-8 h-8 text-[#36453B]" />
                </div>

                <h2 className="text-3xl font-serif text-[#36453B] mb-4 relative z-10">Applicant</h2>
                <p className="text-[#5A6B5F] text-lg leading-relaxed relative z-10 flex-grow">
                  Access live eligibility assessment, discover concessional loan schemes, and check your matching profile.
                </p>

                <div className="mt-8 flex items-center gap-2 text-[#467A63] font-bold text-[11px] tracking-[0.2em] uppercase relative z-10">
                  ENTER PORTAL <ArrowRight className="w-4 h-4" />
                </div>
              </button>

              {/* Admin Card */}
              <button 
                onClick={() => setCurrentView('login-admin')}
                className="relative bg-white rounded-[2rem] border border-[#EBE8E0] p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group text-left flex flex-col h-full min-h-[320px]"
              >
                {/* Decorative top right corner */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
                
                <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] flex items-center justify-center mb-8 relative z-10 shrink-0">
                  <ShieldCheck className="w-8 h-8 text-[#36453B]" />
                </div>

                <h2 className="text-3xl font-serif text-[#36453B] mb-4 relative z-10">Admin</h2>
                <p className="text-[#5A6B5F] text-lg leading-relaxed relative z-10 flex-grow">
                  Admin login to manage scheme data, channel partners, and application records.
                </p>

                <div className="mt-8 flex items-center gap-2 text-[#A85832] font-bold text-[11px] tracking-[0.2em] uppercase relative z-10">
                  SECURE LOGIN <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>

            {/* Bottom Logo Mark */}
            <div className="mt-28 flex flex-col items-center justify-center text-[#A3A8A4] opacity-80">
              <Sunrise className="w-8 h-8 mb-3" strokeWidth={1.5} />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase">Digital Financial Assistant</span>
            </div>
          </main>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#36453B] flex flex-col font-sans selection:bg-[#E87A3E] selection:text-white antialiased relative">
      {/* Disclaimer Banner */}
      <div className="bg-[#FFF8E7] border-b border-[#F0E6D2] overflow-hidden whitespace-nowrap py-1.5 w-full relative z-50">
        <div className="flex animate-marquee text-[#A67C00] font-bold text-[10px] tracking-wider uppercase">
          <span className="mx-4 flex items-center gap-2">⚠️ DISCLAIMER: THIS APPLICATION IS AN EDUCATIONAL PROTOTYPE DEVELOPED FOR ACADEMIC PURPOSES. IT IS NOT AN OFFICIAL GOVERNMENT PORTAL.</span>
          <span className="mx-4 flex items-center gap-2">⚠️ DISCLAIMER: THIS APPLICATION IS AN EDUCATIONAL PROTOTYPE DEVELOPED FOR ACADEMIC PURPOSES. IT IS NOT AN OFFICIAL GOVERNMENT PORTAL.</span>
          <span className="mx-4 flex items-center gap-2">⚠️ DISCLAIMER: THIS APPLICATION IS AN EDUCATIONAL PROTOTYPE DEVELOPED FOR ACADEMIC PURPOSES. IT IS NOT AN OFFICIAL GOVERNMENT PORTAL.</span>
        </div>
      </div>

      {loggedInEmail && currentView !== 'home' && currentView !== 'login-applicant' && currentView !== 'login-admin' && currentView !== 'register-applicant' && currentView !== 'register-admin' && (
        <div className="absolute top-16 right-4 sm:top-20 sm:right-8 z-40">
           <button 
             onClick={() => {
               setLoggedInEmail('');
               setApplicantData(null);
               setCurrentView('home');
             }}
             className="px-4 py-2 bg-white hover:bg-red-50 text-red-600 border border-[#EBE8E0] hover:border-red-200 rounded-lg text-sm font-bold transition-all hover:scale-105 cursor-pointer shadow-sm hover:shadow-md"
           >
             Logout
           </button>
        </div>
      )}

      {/* Main View Router */}
      {renderCurrentView()}

      <Chatbot />

      {/* Footer */}
      <footer className="bg-[#1E293B] text-[#94A3B8] py-5 text-center text-sm font-medium w-full mt-auto">
        2026 © SahayAI Initiative
      </footer>
    </div>
  );
}

export default App;
