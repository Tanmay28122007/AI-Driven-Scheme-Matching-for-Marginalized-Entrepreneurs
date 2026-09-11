import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, ShieldCheck, ArrowRight, Sunrise, AlertCircle, Landmark, Sparkles, Calculator, PiggyBank, Home, Compass, MapPin, Bell, Radio, CheckCircle2, X, ShieldAlert, PhoneCall } from 'lucide-react';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { ApplicantOnboarding, type ApplicantFormData } from './components/ApplicantOnboarding';
import { SchemeRecommendations } from './components/SchemeRecommendations';
import { SchemesDirectoryView } from './components/SchemesDirectoryView';
import { ChannelPartnersView } from './components/ChannelPartnersView';
import { Chatbot } from './components/Chatbot';
import { AdminDashboard } from './components/AdminDashboard';
import { FinanceLounge } from './components/FinanceLounge';
import { EmergencyLockdownView } from './components/EmergencyLockdownView';
import { ApplicantNotificationCenter } from './components/ApplicantNotificationCenter';
import { EmergencyContactsView } from './components/EmergencyContactsView';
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
import { getApplicantFirstName } from './utils/greetingHelper';
import { SupportedLanguage } from './data/translations';
import { 
  getApplicantUnreadCount, 
  AppNotification, 
  doesNotificationMatchApplicant 
} from './utils/notificationManager';

type ViewState = 'home' | 'login-applicant' | 'login-admin' | 'register-applicant' | 'register-admin' | 'onboarding-applicant' | 'admin-dashboard' | 'scheme-recommendations' | 'finance-lounge' | 'schemes-directory' | 'channel-partners' | 'emergency-contacts';

export function App() {
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatInitialQuery, setChatInitialQuery] = useState<string>('');
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedSchemeForPartner, setSelectedSchemeForPartner] = useState<any | null>(null);
  const [applicantData, setApplicantData] = useState<ApplicantFormData | null>(null);
  const [loggedInEmail, setLoggedInEmail] = useState<string>('');
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('en');
  const [userRole, setUserRole] = useState<'Applicant' | 'Admin' | null>(() => {
    try {
      const curId = localStorage.getItem('sahay_current_session_id');
      if (curId) {
        const all = JSON.parse(localStorage.getItem('sahay_sessions') || '[]');
        const found = all.find((s: any) => s.id === curId && s.status === 'active');
        if (found) return found.role;
      }
    } catch {}
    return null;
  });
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [isLockedDown, setIsLockedDown] = useState<boolean>(getWebsiteLockdown().isLocked);
  const [terminatedNotice, setTerminatedNotice] = useState<string>('');

  // Notification center state
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState<boolean>(false);
  const [unreadNotifCount, setUnreadNotifCount] = useState<number>(0);
  const [liveToastNotif, setLiveToastNotif] = useState<AppNotification | null>(null);

  // Real-time Notification listener for logged-in applicants
  useEffect(() => {
    const updateUnread = () => {
      if (loggedInEmail && userRole === 'Applicant') {
        const count = getApplicantUnreadCount(
          loggedInEmail, 
          applicantData?.applicantCategory, 
          applicantData?.locationState
        );
        setUnreadNotifCount(count);
      } else {
        setUnreadNotifCount(0);
      }
    };

    updateUnread();

    const handleNotifPushed = (e: any) => {
      const notif: AppNotification = e.detail;
      updateUnread();
      
      // If logged in as applicant and notification matches this applicant profile, display live popup toast!
      if (loggedInEmail && userRole === 'Applicant' && notif) {
        if (doesNotificationMatchApplicant(notif, loggedInEmail, applicantData?.applicantCategory, applicantData?.locationState)) {
          setLiveToastNotif(notif);
        }
      }
    };

    const handleNotifUpdated = () => {
      updateUnread();
    };

    window.addEventListener('sahay_notification_pushed', handleNotifPushed);
    window.addEventListener('sahay_notification_updated', handleNotifUpdated);
    window.addEventListener('storage', handleNotifUpdated);

    return () => {
      window.removeEventListener('sahay_notification_pushed', handleNotifPushed);
      window.removeEventListener('sahay_notification_updated', handleNotifUpdated);
      window.removeEventListener('storage', handleNotifUpdated);
    };
  }, [loggedInEmail, userRole, applicantData]);

  // Auto-dismiss live toast after 8 seconds
  useEffect(() => {
    if (liveToastNotif) {
      const timer = setTimeout(() => {
        setLiveToastNotif(null);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [liveToastNotif]);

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
        setUserRole(null);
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
        setUserRole(null);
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
        setUserRole(null);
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
    setUserRole(null);
    setApplicantData(null);
    setCurrentView('home');
  };

  const handleHomeOrLogoClick = async () => {
    if (loggedInEmail) {
      if (!applicantData) {
        const savedData = localStorage.getItem('onboarding_' + loggedInEmail);
        if (savedData) {
          try {
            const parsed = JSON.parse(savedData);
            setApplicantData(parsed);
            setCurrentView('scheme-recommendations');
            return;
          } catch {}
        }
        try {
          const profile = await getApplicantProfileFromDatabase(loggedInEmail);
          if (profile) {
            setApplicantData(profile);
            setCurrentView('scheme-recommendations');
            return;
          }
        } catch {}
        const defaultData: ApplicantFormData = {
          fullName: loggedInEmail.split('@')[0] || 'Applicant',
          businessType: 'Manufacturing',
          applicantCategory: 'SC',
          gender: 'Male',
          age: '28',
          educationStatus: 'Graduate',
          employmentStatus: 'Self-employed',
          annualFamilyIncome: '240000',
          currentBusinessStatus: 'Proposed',
          businessProjectType: 'Manufacturing',
          estimatedProjectCost: '500000',
          loanAmountRequired: '434534',
          purposeOfFunding: 'Working Capital & Equipment',
          locationState: 'Delhi',
          locationDistrict: 'Central',
          locationCity: 'New Delhi',
          locationPin: '110001',
          preferredLoanCategory: 'term_loan',
          existingLoan: 'No',
          currentBusinessExperience: '2 Years'
        };
        setApplicantData(defaultData);
      }
      setCurrentView('scheme-recommendations');
      return;
    }
    setCurrentView('home');
  };

  const handleApplicantLogin = async (
    email: string, 
    sessId?: string, 
    targetView: ViewState = 'scheme-recommendations'
  ) => {
    setLoggedInEmail(email);
    setUserRole('Applicant');
    if (sessId) setActiveSessionId(sessId);
    try {
      const profile = await getApplicantProfileFromDatabase(email);
      if (profile) {
        setApplicantData(profile);
        setCurrentView(targetView);
        return;
      }
    } catch (e) {
      console.warn('Could not load profile from Supabase:', e);
    }
    const savedData = localStorage.getItem('onboarding_' + email);
    if (savedData) {
      try {
        setApplicantData(JSON.parse(savedData));
      } catch (_) {}
      setCurrentView(targetView);
    } else {
      if (targetView === 'schemes-directory' || targetView === 'channel-partners') {
        setCurrentView(targetView);
      } else {
        setCurrentView('onboarding-applicant');
      }
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'schemes-directory':
        if (!loggedInEmail) {
          return (
            <LoginView 
              role="Applicant" 
              onBack={() => setCurrentView('home')} 
              onLoginSuccess={(email, sessId) => {
                handleApplicantLogin(email, sessId, 'schemes-directory');
              }}
              onNavigateRegister={() => setCurrentView('register-applicant')}
            />
          );
        }
        return (
          <SchemesDirectoryView 
            onBack={() => {
              if (userRole === 'Admin') setCurrentView('admin-dashboard');
              else if (applicantData) setCurrentView('scheme-recommendations');
              else setCurrentView('home');
            }}
            onSelectSchemeForCalculator={(_scheme) => {
              setCurrentView('finance-lounge');
            }}
            onSelectSchemeForPartners={(scheme) => {
              setSelectedSchemeForPartner(scheme);
              setCurrentView('channel-partners');
            }}
            onStartAssessment={() => {
              if (loggedInEmail && userRole === 'Applicant') {
                setCurrentView('onboarding-applicant');
              } else {
                setCurrentView('login-applicant');
              }
            }}
            currentLanguage={currentLanguage}
          />
        );
      case 'scheme-recommendations':
        return (
          applicantData ? (
            <SchemeRecommendations 
              applicantData={applicantData}
              onBack={() => setCurrentView('home')}
              onEditProfile={() => setCurrentView('onboarding-applicant')}
              onOpenFinanceLounge={() => setCurrentView('finance-lounge')}
              onExploreDirectory={() => setCurrentView('schemes-directory')}
              onOpenPartners={(scheme) => {
                setSelectedSchemeForPartner(scheme || null);
                setCurrentView('channel-partners');
              }}
              onOpenNotifications={() => setIsNotificationCenterOpen(true)}
              unreadNotificationsCount={unreadNotifCount}
              onOpenEmergencyContacts={() => setCurrentView('emergency-contacts')}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p>No applicant data found. Please complete the form.</p>
              <button onClick={() => setCurrentView('onboarding-applicant')}>Go Back</button>
            </div>
          )
        );
      case 'channel-partners':
        if (!loggedInEmail) {
          return (
            <LoginView 
              role="Applicant" 
              onBack={() => setCurrentView('home')} 
              onLoginSuccess={(email, sessId) => {
                handleApplicantLogin(email, sessId, 'channel-partners');
              }}
              onNavigateRegister={() => setCurrentView('register-applicant')}
            />
          );
        }
        return (
          <ChannelPartnersView 
            initialScheme={selectedSchemeForPartner}
            applicantData={applicantData}
            applicantState={applicantData?.locationState}
            applicantDistrict={applicantData?.locationDistrict}
            onBack={() => {
              if (userRole === 'Admin') setCurrentView('admin-dashboard');
              else if (applicantData) setCurrentView('scheme-recommendations');
              else setCurrentView('home');
            }}
            currentLanguage={currentLanguage}
          />
        );
      case 'emergency-contacts':
        if (!loggedInEmail) {
          return (
            <LoginView 
              role="Applicant" 
              onBack={() => setCurrentView('home')} 
              onLoginSuccess={(email, sessId) => {
                handleApplicantLogin(email, sessId, 'emergency-contacts');
              }}
              onNavigateRegister={() => setCurrentView('register-applicant')}
            />
          );
        }
        return (
          <EmergencyContactsView 
            initialState={applicantData?.locationState}
            onBack={() => {
              if (userRole === 'Admin') setCurrentView('admin-dashboard');
              else if (applicantData) setCurrentView('scheme-recommendations');
              else setCurrentView('home');
            }}
          />
        );
      case 'login-applicant':
        return (
          <LoginView 
            role="Applicant" 
            onBack={() => setCurrentView('home')} 
            onNavigateRegister={() => setCurrentView('register-applicant')}
            onLoginSuccess={(email, sessId) => {
              handleApplicantLogin(email, sessId, 'scheme-recommendations');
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
              setUserRole('Admin');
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
        if (userRole === 'Applicant') {
          return (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
              <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-serif text-[#36453B] font-bold mb-2">Access Restricted</h2>
              <p className="text-sm text-[#556358] max-w-md mb-6">The Admin Dashboard is only accessible to authorized administrators. You are currently logged in as an Applicant.</p>
              <button 
                onClick={() => setCurrentView('scheme-recommendations')}
                className="px-5 py-2.5 bg-[#467A63] hover:bg-[#36604D] text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
              >
                Return to Government Schemes
              </button>
            </div>
          );
        }
        return (
          <AdminDashboard 
            adminEmail={loggedInEmail || 'Tanmay123@gmail.com'}
            onBack={() => setCurrentView('home')}
            onLogout={handleLogout}
          />
        );
      case 'finance-lounge':
        if (userRole !== 'Applicant' || !loggedInEmail) {
          return (
            <LoginView 
              role="Applicant" 
              onBack={() => setCurrentView('home')} 
              onNavigateRegister={() => setCurrentView('register-applicant')}
              onLoginSuccess={async (email, sessId) => {
                setLoggedInEmail(email);
                setUserRole('Applicant');
                if (sessId) setActiveSessionId(sessId);
                try {
                  const profile = await getApplicantProfileFromDatabase(email);
                  if (profile) setApplicantData(profile);
                } catch (e) {
                  console.warn('Could not load profile from Supabase:', e);
                }
                setCurrentView('finance-lounge');
              }} 
            />
          );
        }
        return (
          <FinanceLounge 
            onBack={() => {
              if (applicantData) setCurrentView('scheme-recommendations');
              else setCurrentView('home');
            }}
            onExploreSchemes={() => {
              if (applicantData) {
                setCurrentView('scheme-recommendations');
              } else {
                setCurrentView('onboarding-applicant');
              }
            }}
            initialProjectCost={applicantData?.loanAmountRequired ? parseInt(applicantData.loanAmountRequired) : undefined}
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
                onClick={() => {
                  if (loggedInEmail) {
                    handleHomeOrLogoClick();
                  } else {
                    setCurrentView('login-applicant');
                  }
                }}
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
                onClick={() => {
                  if (loggedInEmail && userRole === 'Admin') {
                    setCurrentView('admin-dashboard');
                  } else {
                    setCurrentView('login-admin');
                  }
                }}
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

            {/* All-India Scheme Explorer Banner (Only visible when logged in as Applicant or Admin) */}
            {Boolean(loggedInEmail) && (
              <div className="w-full max-w-4xl mt-12 bg-gradient-to-r from-[#FAF9F5] via-[#F3EFE6] to-[#EAE3D2] border border-[#DDD4C4] hover:border-[#E87A3E] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#36453B] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 group-hover:bg-[#E87A3E] transition-all duration-300">
                    <Compass className="w-7 h-7 text-[#FAF9F6]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Open to All States & Municipalities
                      </span>
                      <span className="text-xs font-bold text-[#A85832]">36+ Verified Schemes</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#36453B]">
                      All-India Schemes Directory
                    </h3>
                    <p className="text-sm text-[#5A6B5F] mt-1 max-w-xl">
                      Browse Central Open Schemes (PMEGP, MUDRA, PM Vishwakarma, PM SVANidhi), state-level capital subsidies, and town vendor credit.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentView('schemes-directory')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#36453B] hover:bg-[#28352D] text-white rounded-xl text-sm font-bold shadow-md hover:shadow-xl hover:shadow-[#36453B]/20 transition-all duration-200 hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                >
                  <span>Explore Directory</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}

            {/* Bottom Logo Mark */}
            <div className="mt-20 flex flex-col items-center justify-center text-[#A3A8A4] hover:text-[#36453B] transition-all duration-300 group cursor-default">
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
      {/* Official Indian Tricolor Top Ribbon */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#138808] z-50 relative shrink-0 shadow-xs" />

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
          {/* Left Corner: National Emblem of India + SahayAI Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Official State Emblem of India */}
            <div 
              className="flex items-center gap-2 sm:gap-2.5 pr-2.5 sm:pr-3.5 border-r border-[#EBE8E0] shrink-0 group cursor-default" 
              title="भारत सरकार | Government of India - State Emblem of India"
            >
              <img 
                src="/emblem-of-india.svg" 
                alt="State Emblem of India" 
                className="h-10 sm:h-12 w-auto object-contain drop-shadow-xs transition-transform duration-200 group-hover:scale-105" 
              />
              <div className="flex flex-col text-left leading-tight hidden xs:flex sm:flex">
                <span className="font-serif font-bold text-xs sm:text-sm text-[#2A372E] tracking-tight">
                  भारत सरकार
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-[#5A6B5F] tracking-wider uppercase">
                  Govt. of India
                </span>
              </div>
            </div>

            {/* Logo & Platform Name */}
            <button 
              onClick={handleHomeOrLogoClick} 
              className="flex items-center gap-3 text-left group cursor-pointer"
              title={loggedInEmail ? "Go to Government Schemes" : "Go to Home"}
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#F5F2EC] group-hover:bg-[#467A63] flex items-center justify-center transition-colors shadow-xs">
                <Sunrise className="w-6 h-6 text-[#E87A3E] group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-serif font-bold text-xl sm:text-2xl md:text-[26px] text-[#36453B] leading-none flex items-center gap-2.5">
                  <span className="tracking-tight">SahayAI</span>
                  <span className="hidden sm:inline-block text-xs font-mono font-bold bg-[#F4F7F4] text-[#467A63] px-2.5 py-0.5 rounded-md border border-[#D5E2D9]">
                    MoSJE OS
                  </span>
                </div>
                <div className="text-xs sm:text-[13px] text-[#5A6B5F] font-medium hidden md:block mt-1">
                  Digital Scheme Matching & Loan Navigator
                </div>
              </div>
            </button>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* National Initiative Pill */}
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#FAF9F5] border border-[#EBE8E0] text-[11px] font-semibold text-[#5A6B5F] shadow-2xs" title="Republic of India National Initiative">
              <img src="/indian-flag.svg" alt="Flag of India" className="w-4 h-2.5 rounded-xs object-cover shadow-xs border border-black/10" />
              <span>India Schemes</span>
            </div>
            {/* FINANCE LOUNGE BUTTON - ONLY VISIBLE IF SIGNED IN AS APPLICANT */}
            {userRole === 'Applicant' && loggedInEmail && (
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
            )}

            {/* Quick View Switches: Home / Partner Map / Schemes Directory / Government Schemes */}
            <button
              onClick={handleHomeOrLogoClick}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                (loggedInEmail && currentView === 'scheme-recommendations') || (!loggedInEmail && currentView === 'home')
                  ? 'bg-[#36453B] text-white shadow-xs'
                  : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358] hover:text-[#36453B]'
              }`}
              title={loggedInEmail ? "Go to Government Schemes" : "Home"}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            {/* Partner Map & Schemes Directory: Only visible when logged in as Applicant or Admin */}
            {Boolean(loggedInEmail) && (
              <>
                <button
                  onClick={() => setCurrentView('channel-partners')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    currentView === 'channel-partners'
                      ? 'bg-[#36453B] text-white shadow-xs'
                      : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358] hover:text-[#36453B]'
                  }`}
                  title="Google Maps Verified Partner Locator & Routing"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#E87A3E]" />
                  <span className="hidden sm:inline">Partner Map</span>
                  <span className="sm:hidden">Partners</span>
                </button>

                <button
                  onClick={() => setCurrentView('schemes-directory')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    currentView === 'schemes-directory'
                      ? 'bg-[#36453B] text-white shadow-xs'
                      : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358] hover:text-[#36453B]'
                  }`}
                  title="Explore 36+ National, State, and District Schemes"
                >
                  <Compass className="w-3.5 h-3.5 text-[#E87A3E]" />
                  <span className="hidden sm:inline">Schemes Directory</span>
                  <span className="sm:hidden">Directory</span>
                  <span className="text-[10px] bg-[#E87A3E]/15 text-[#A85832] font-bold px-1.5 py-0.5 rounded-full border border-[#E87A3E]/30">36+</span>
                </button>

                <button
                  onClick={() => setCurrentView('emergency-contacts')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    currentView === 'emergency-contacts'
                      ? 'bg-[#36453B] text-white shadow-xs'
                      : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358] hover:text-[#36453B]'
                  }`}
                  title="Official Government Emergency Contacts & Grievance Directory"
                >
                  <PhoneCall className={`w-3.5 h-3.5 ${currentView === 'emergency-contacts' ? 'text-white' : 'text-[#467A63]'}`} />
                  <span className="hidden sm:inline">Emergency Contacts</span>
                  <span className="sm:hidden">Contacts</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${
                    currentView === 'emergency-contacts'
                      ? 'bg-white/20 text-white border-white/30'
                      : 'bg-[#F4F7F4] text-[#467A63] border-[#D5E2D9]'
                  }`}>
                    24x7
                  </span>
                </button>
              </>
            )}

            <button
              onClick={() => {
                if (loggedInEmail && userRole === 'Applicant') {
                  setCurrentView('scheme-recommendations');
                } else {
                  setCurrentView('login-applicant');
                }
              }}
              className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer group active:scale-95 ${
                currentView === 'login-applicant' || currentView === 'onboarding-applicant' || currentView === 'scheme-recommendations'
                  ? 'bg-[#467A63] text-white shadow-md ring-2 ring-[#467A63]/30 hover:bg-[#36614E] hover:shadow-xl hover:shadow-[#467A63]/30 hover:scale-105 hover:-translate-y-0.5'
                  : 'bg-white border border-[#EBE8E0] hover:border-[#467A63] hover:bg-[#F4F8F5] text-[#556358] hover:text-[#276749] hover:shadow-lg hover:shadow-[#467A63]/15 hover:scale-105 hover:-translate-y-0.5'
              }`}
            >
              <Users className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-115 group-hover:rotate-3" />
              <span>{loggedInEmail && userRole === 'Applicant' ? 'My Portal' : 'Applicant'}</span>
            </button>

            {/* Admin Button - Hidden once user clicks Applicant or is in the Applicant tab/portal */}
            {userRole !== 'Applicant' && 
             currentView !== 'login-applicant' && 
             currentView !== 'register-applicant' && 
             currentView !== 'onboarding-applicant' && 
             currentView !== 'scheme-recommendations' && 
             currentView !== 'finance-lounge' && (
              <button
                onClick={() => {
                  if (loggedInEmail && userRole === 'Admin') {
                    setCurrentView('admin-dashboard');
                  } else {
                    setCurrentView('login-admin');
                  }
                }}
                className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  currentView === 'login-admin' || currentView === 'admin-dashboard'
                    ? 'bg-[#A85832] text-white'
                    : 'bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </button>
            )}

            {/* APPLICANT NOTIFICATION BELL BUTTON */}
            {userRole === 'Applicant' && loggedInEmail && (
              <button
                type="button"
                onClick={() => setIsNotificationCenterOpen(true)}
                className={`relative p-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs border flex items-center justify-center ${
                  unreadNotifCount > 0
                    ? 'bg-orange-50 text-[#E87A3E] border-orange-300 hover:bg-orange-100 hover:scale-105'
                    : 'bg-white text-[#556358] border-[#EBE8E0] hover:border-[#CAD6CF] hover:text-[#36453B]'
                }`}
                title="Official Government & Scheme Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-[#E87A3E] text-white text-[10px] font-mono font-black rounded-full flex items-center justify-center shadow-md animate-bounce">
                    {unreadNotifCount}
                  </span>
                )}
              </button>
            )}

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

      {/* REAL-TIME NOTIFICATION POPUP TOAST (WHEN APPLICANT IS LOGGED IN) */}
      {liveToastNotif && userRole === 'Applicant' && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-full bg-white border-2 border-orange-400 rounded-2xl shadow-2xl p-4 animate-bounceIn">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0 shadow-2xs">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
                  New Admin Notice
                </span>
                <h4 className="font-bold text-xs text-[#0A2540] mt-0.5 line-clamp-1">
                  {liveToastNotif.title}
                </h4>
              </div>
            </div>
            <button
              onClick={() => setLiveToastNotif(null)}
              className="text-slate-400 hover:text-slate-700 cursor-pointer p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {liveToastNotif.message}
          </p>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <span className="text-[10px] text-slate-400 font-mono truncate">
              From: {liveToastNotif.sentBy}
            </span>
            <button
              onClick={() => {
                setLiveToastNotif(null);
                setIsNotificationCenterOpen(true);
              }}
              className="px-3 py-1 bg-[#36453B] hover:bg-[#28352D] text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Open Notice
            </button>
          </div>
        </div>
      )}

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

      {/* Applicant Notification Center slide-over drawer */}
      {loggedInEmail && userRole === 'Applicant' && (
        <ApplicantNotificationCenter
          isOpen={isNotificationCenterOpen}
          onClose={() => setIsNotificationCenterOpen(false)}
          applicantEmail={loggedInEmail}
          applicantCategory={applicantData?.applicantCategory}
          applicantState={applicantData?.locationState}
          onNavigateView={(view) => {
            setCurrentView(view);
          }}
        />
      )}

      <Chatbot 
        onNavigateLogin={() => setCurrentView('login-applicant')}
        isLoggedIn={!!loggedInEmail}
        userEmail={loggedInEmail}
        currentView={currentView}
        applicantName={getApplicantFirstName(applicantData, loggedInEmail)}
      />

      {/* Floating Corner National Emblem Badge (Bottom-Left Corner) */}
      <div 
        className="fixed bottom-4 left-4 z-30 hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#EBE8E0] shadow-md hover:shadow-xl transition-all duration-300 text-[#36453B] group cursor-default hover:border-[#467A63]/50"
        title="सत्यमेव जयते | Republic of India National Initiative"
      >
        <img 
          src="/emblem-of-india.svg" 
          alt="National Emblem of India" 
          className="h-6 w-auto object-contain transition-transform duration-200 group-hover:scale-110" 
        />
        <div className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-serif font-bold text-[#2A372E]">सत्यमेव जयते</span>
          <span className="text-[8px] font-semibold text-[#5A6B5F] uppercase tracking-wider">Government of India</span>
        </div>
        <div className="w-px h-3.5 bg-[#EBE8E0] mx-0.5" />
        <img 
          src="/indian-flag.svg" 
          alt="National Flag of India" 
          className="w-4 h-2.5 rounded-xs object-cover shadow-xs border border-black/10" 
        />
      </div>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-[#94A3B8] py-6 px-4 text-center text-sm font-medium w-full mt-auto border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-center gap-3">
        <div className="flex items-center gap-2.5">
          <img src="/emblem-of-india.svg" alt="Emblem of India" className="h-6 w-auto brightness-200 contrast-125 opacity-80" />
          <img src="/indian-flag.svg" alt="Flag of India" className="w-5 h-3.5 rounded-xs object-cover shadow-xs opacity-90 border border-white/20" />
        </div>
        <span className="text-xs sm:text-sm text-slate-300">
          2026 © SahayAI Initiative • AI-Driven Government Scheme Matching for Marginalized Entrepreneurs
        </span>
      </footer>
    </div>
  );
}

export default App;
