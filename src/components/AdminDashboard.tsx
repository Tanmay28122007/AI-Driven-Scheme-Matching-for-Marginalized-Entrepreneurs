import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Building2, 
  Coins, 
  ArrowLeft, 
  Search, 
  CheckCircle2, 
  TrendingUp, 
  FileText, 
  ExternalLink,
  Layers,
  MapPin,
  RefreshCw,
  LogOut,
  SlidersHorizontal,
  ChevronRight,
  Activity,
  AlertOctagon,
  UserX,
  UserCheck,
  Clock,
  Laptop,
  Flame,
  AlertTriangle,
  AlertCircle,
  Unlock,
  Radio,
  Database,
  Server,
  UploadCloud,
  Check,
  ArrowUpRight,
  Bell,
  Send,
  Megaphone,
  Trash2,
  Sparkles,
  Inbox,
  Phone,
  PhoneCall,
  Mail, 
  Copy, 
  ShieldAlert,
  Calendar,
  Shield,
  Globe,
  Info
} from 'lucide-react';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { CHANNEL_PARTNERS, ALL_PARTNERS } from '../data/partnersData';
import { ALL_28_INDIAN_STATES } from '../data/statesData';
import { EMERGENCY_CONTACTS, GovernmentOfficialContact } from '../data/emergencyContactsData';
import { SchemeDefinition, ChannelPartner } from '../types';
import { 
  fetchDatabaseHealth, 
  transferDatasetToSupabaseApi, 
  fetchSchemesFromApi, 
  fetchPartnersFromApi,
  updatePartnerOnApi
} from '../services/api';
import { 
  getAllNotifications, 
  pushNotification, 
  deleteNotification, 
  AppNotification, 
  NotificationPriority, 
  NotificationCategory, 
  NotificationTargetType 
} from '../utils/notificationManager';
import { 
  getAllSessions, 
  UserSession, 
  formatDuration, 
  formatDateTime, 
  calculateSessionDuration,
  terminateUser, 
  restoreUser, 
  isUserTerminated, 
  getTerminatedIds,
  getWebsiteLockdown,
  setWebsiteLockdown,
  WebsiteLockdownState,
  terminateSessionById,
  getCurrentUserActiveSession
} from '../utils/sessionManager';

interface AdminDashboardProps {
  adminEmail: string;
  onBack: () => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  adminEmail,
  onBack,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'database' | 'activity' | 'schemes' | 'partners' | 'applicants' | 'notifications' | 'emergency'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [partnerStateFilter, setPartnerStateFilter] = useState('All');
  const [partnerDatasetFilter, setPartnerDatasetFilter] = useState<'all' | 'official' | 'demo'>('all');
  const [partnerStatusFilter, setPartnerStatusFilter] = useState<string>('All');
  const [editingPartner, setEditingPartner] = useState<ChannelPartner | null>(null);
  const [editStatus, setEditStatus] = useState<string>('AVAILABLE');
  const [editFundUtilization, setEditFundUtilization] = useState<number>(0);
  const [editOverdueBlocked, setEditOverdueBlocked] = useState<boolean>(false);
  const [isUpdatingPartner, setIsUpdatingPartner] = useState<boolean>(false);
  const [partnerUpdateFeedback, setPartnerUpdateFeedback] = useState<string>('');
  
  // Emergency Contacts & Government Officials State
  const [emergencySearchQuery, setEmergencySearchQuery] = useState('');
  const [emergencyTierFilter, setEmergencyTierFilter] = useState<'all' | 'sos_helpline' | 'national_apex' | 'state_nodal' | 'district_grievance'>('all');
  const [emergencyStateFilter, setEmergencyStateFilter] = useState('All');
  const [copiedContactId, setCopiedContactId] = useState<string | null>(null);
  const [broadcastOfficialToast, setBroadcastOfficialToast] = useState<string | null>(null);

  // Auto-dismiss broadcast notification feedback toast
  useEffect(() => {
    if (broadcastOfficialToast) {
      const t = setTimeout(() => setBroadcastOfficialToast(null), 5000);
      return () => clearTimeout(t);
    }
  }, [broadcastOfficialToast]);

  // Notification Dispatcher state
  const [notifications, setNotifications] = useState<AppNotification[]>(() => getAllNotifications());
  const [notifTargetType, setNotifTargetType] = useState<NotificationTargetType>('all');
  const [notifTargetRecipient, setNotifTargetRecipient] = useState<string>('');
  const [notifCategory, setNotifCategory] = useState<NotificationCategory>('scheme_alert');
  const [notifPriority, setNotifPriority] = useState<NotificationPriority>('high');
  const [notifTitle, setNotifTitle] = useState<string>('');
  const [notifMessage, setNotifMessage] = useState<string>('');
  const [notifActionView, setNotifActionView] = useState<'schemes-directory' | 'channel-partners' | 'finance-lounge' | 'scheme-recommendations' | ''>('schemes-directory');
  const [notifActionLabel, setNotifActionLabel] = useState<string>('Explore Schemes Directory');
  const [notifSuccessToast, setNotifSuccessToast] = useState<string>('');

  // Real-time session and security state
  const [currentSession, setCurrentSession] = useState<UserSession>(() => getCurrentUserActiveSession(adminEmail, 'Admin'));
  const [sessions, setSessions] = useState<UserSession[]>(getAllSessions());
  const [terminatedIds, setTerminatedIds] = useState<string[]>(getTerminatedIds());
  const [lockdownState, setLockdownState] = useState<WebsiteLockdownState>(getWebsiteLockdown());
  const [tick, setTick] = useState<number>(Date.now());
  const [showTerminateSessionModal, setShowTerminateSessionModal] = useState(false);
  const [applicantSessionFilter, setApplicantSessionFilter] = useState<'all' | 'active' | 'ended'>('all');
  const [applicantSessionSearch, setApplicantSessionSearch] = useState('');

  // Supabase Primary Database state
  const [dbHealth, setDbHealth] = useState<any>({
    configured: false,
    connected: false,
    primaryDatabase: 'Local Fallback',
    counts: { schemes: VERIFIED_SCHEMES.length, partners: ALL_PARTNERS.length }
  });
  const [isTransferring, setIsTransferring] = useState(false);
  const [transferFeedback, setTransferFeedback] = useState<{ success: boolean; message: string } | null>(null);
  const [dbSchemes, setDbSchemes] = useState<SchemeDefinition[]>(VERIFIED_SCHEMES);
  const [dbPartners, setDbPartners] = useState<ChannelPartner[]>(ALL_PARTNERS);
  
  // Modals state
  const [showKillSwitchModal, setShowKillSwitchModal] = useState(false);
  const [killSwitchConfirmText, setKillSwitchConfirmText] = useState('');
  const [killSwitchReason, setKillSwitchReason] = useState('Central emergency shutdown requested by Super Administrator');
  
  const [selectedUserToTerminate, setSelectedUserToTerminate] = useState<string | null>(null);
  const [terminateReasonInput, setTerminateReasonInput] = useState('');

  const applyNotificationTemplate = (templateKey: string) => {
    switch (templateKey) {
      case 'subsidy':
        setNotifTitle('Special 35% Capital Subsidy Tranche Open');
        setNotifMessage('Central Ministry has released Q3 allocations for PMEGP and MUDRA. Apply early through your state channel partner or online portal.');
        setNotifCategory('scheme_alert');
        setNotifPriority('high');
        setNotifActionView('schemes-directory');
        setNotifActionLabel('View Subsidy Schemes');
        break;
      case 'doc_verify':
        setNotifTitle('Digital Caste / Aadhaar Document Verification Notice');
        setNotifMessage('Please ensure your digital certificate and Udyam registration are verified at your nearest State Channelizing Agency facilitation desk.');
        setNotifCategory('document_request');
        setNotifPriority('urgent');
        setNotifActionView('channel-partners');
        setNotifActionLabel('Locate Verification Desk');
        break;
      case 'bank_ready':
        setNotifTitle('Partner Bank Concessional Financing Available');
        setNotifMessage('Nationalized and Regional Rural Banks have activated subsidized interest rate lending under MoSJE guidelines.');
        setNotifCategory('loan_update');
        setNotifPriority('normal');
        setNotifActionView('finance-lounge');
        setNotifActionLabel('Compare Loan Rates');
        break;
      case 'policy':
        setNotifTitle('MoSJE Concessional Credit Interest Rate Revision');
        setNotifMessage('Interest subvention of 3%–5% has been authorized for women and marginalized artisans under revised 2026 fiscal policy.');
        setNotifCategory('policy_notice');
        setNotifPriority('normal');
        setNotifActionView('schemes-directory');
        setNotifActionLabel('Read Full Guidelines');
        break;
    }
  };

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifMessage.trim()) {
      alert('Please provide both title and message.');
      return;
    }

    if (notifTargetType === 'specific' && !notifTargetRecipient.trim()) {
      alert('Please select or enter the recipient applicant email.');
      return;
    }

    const regApplicants = JSON.parse(localStorage.getItem('users_Applicant') || '[]');
    const targetApplicantName = regApplicants.find((a: any) => a.email?.toLowerCase() === notifTargetRecipient?.toLowerCase())?.name;

    const created = pushNotification({
      title: notifTitle,
      message: notifMessage,
      category: notifCategory,
      priority: notifPriority,
      targetType: notifTargetType,
      targetRecipient: notifTargetRecipient,
      targetRecipientName: targetApplicantName,
      actionView: notifActionView ? notifActionView : undefined,
      actionLabel: notifActionLabel ? notifActionLabel : undefined,
      sentBy: adminEmail
    });

    setNotifications(getAllNotifications());
    setNotifSuccessToast(`Successfully dispatched "${created.title}" to ${notifTargetType === 'all' ? 'all applicants' : notifTargetRecipient}!`);
    setTimeout(() => setNotifSuccessToast(''), 6000);

    setNotifTitle('');
    setNotifMessage('');
  };

  const handleDeleteNotification = (id: string) => {
    if (confirm('Are you sure you want to retract/delete this notification?')) {
      deleteNotification(id);
      setNotifications(getAllNotifications());
    }
  };

  // Initial load of Supabase primary database health and records
  useEffect(() => {
    fetchDatabaseHealth().then(status => {
      if (status) setDbHealth(status);
    });

    fetchSchemesFromApi().then(res => {
      if (res.schemes && res.schemes.length > 0) {
        setDbSchemes(res.schemes);
      }
    });

    fetchPartnersFromApi({ dataset: 'all' }).then(res => {
      if (res.partners && res.partners.length > 0) {
        setDbPartners(res.partners);
      }
    });
  }, []);

  const handleSyncToSupabase = async () => {
    setIsTransferring(true);
    setTransferFeedback(null);
    try {
      const res = await transferDatasetToSupabaseApi();
      if (res.success) {
        setTransferFeedback({
          success: true,
          message: `Successfully transferred dataset to Supabase! (${res.schemesCount || 12} schemes and ${res.partnersCount || 54} channel partners synced)`
        });
        const status = await fetchDatabaseHealth();
        if (status) setDbHealth(status);
        const sRes = await fetchSchemesFromApi();
        if (sRes.schemes) setDbSchemes(sRes.schemes);
        const pRes = await fetchPartnersFromApi();
        if (pRes.partners) setDbPartners(pRes.partners);
      } else {
        setTransferFeedback({
          success: false,
          message: res.error || 'Transfer failed. Please check your Supabase credentials in .env.'
        });
      }
    } catch (err: any) {
      setTransferFeedback({
        success: false,
        message: err.message || 'Transfer failed'
      });
    } finally {
      setIsTransferring(false);
    }
  };

  // Live timer for real-time duration updates
  useEffect(() => {
    const updateAll = () => {
      setTick(Date.now());
      setCurrentSession(getCurrentUserActiveSession(adminEmail, 'Admin'));
      setSessions(getAllSessions());
      setTerminatedIds(getTerminatedIds());
      setLockdownState(getWebsiteLockdown());
    };

    const timer = setInterval(updateAll, 1000);

    const handleStorageChange = () => {
      updateAll();
      setNotifications(getAllNotifications());
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('sahay_sessions_updated', handleStorageChange);
    window.addEventListener('sahay_user_terminated', handleStorageChange);
    window.addEventListener('sahay_user_restored', handleStorageChange);
    window.addEventListener('sahay_lockdown_changed', handleStorageChange);
    window.addEventListener('sahay_session_terminated', handleStorageChange);
    window.addEventListener('arthsetu_notification_updated', handleStorageChange);
    window.addEventListener('arthsetu_notification_pushed', handleStorageChange);

    return () => {
      clearInterval(timer);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('sahay_sessions_updated', handleStorageChange);
      window.removeEventListener('sahay_user_terminated', handleStorageChange);
      window.removeEventListener('sahay_user_restored', handleStorageChange);
      window.removeEventListener('sahay_lockdown_changed', handleStorageChange);
      window.removeEventListener('sahay_session_terminated', handleStorageChange);
      window.removeEventListener('arthsetu_notification_updated', handleStorageChange);
      window.removeEventListener('arthsetu_notification_pushed', handleStorageChange);
    };
  }, [adminEmail]);

  // Registered applicants and admin accounts from storage
  const registeredApplicants = JSON.parse(localStorage.getItem('users_Applicant') || '[]');

  const uniqueStates = ['All', ...Array.from(new Set(dbPartners.map(p => p.state)))];

  const filteredSchemes = dbSchemes.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.hindiName.includes(searchQuery) ||
    s.issuingAgency.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPartners = dbPartners.filter(p => {
    if (partnerDatasetFilter === 'official' && p.isDemo) return false;
    if (partnerDatasetFilter === 'demo' && !p.isDemo) return false;
    if (partnerStatusFilter !== 'All' && (p.status || 'AVAILABLE') !== partnerStatusFilter) return false;
    const matchState = partnerStateFilter === 'All' || p.state.toLowerCase() === partnerStateFilter.toLowerCase();
    const matchQuery = !searchQuery.trim() || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.district.toLowerCase().includes(searchQuery.toLowerCase());
    return matchState && matchQuery;
  });

  // Categorize applicant sessions and admin sessions
  const applicantSessions = sessions.filter(s => s.role === 'Applicant');
  const adminSessions = sessions.filter(s => s.role === 'Admin' || s.email.toLowerCase() === adminEmail.toLowerCase());

  // Check if session has recent heartbeat within 90 seconds and is active
  const isSessionActive = (s: UserSession) => {
    if (s.status !== 'active') return false;
    return (tick - s.lastHeartbeat) < 90000;
  };

  const activeApplicantSessions = applicantSessions.filter(isSessionActive);
  const activeAdminSessions = adminSessions.filter(isSessionActive);
  const totalActiveSessions = Math.max(1, activeAdminSessions.length + activeApplicantSessions.length);

  const liveAdminDurationSec = currentSession 
    ? Math.max(0, Math.floor((tick - currentSession.loginTime) / 1000))
    : 0;

  // Helper to get applicant display name from registered users or defaults
  const getApplicantDisplayName = (email: string) => {
    const found = registeredApplicants.find((u: any) => u.email?.toLowerCase() === email.toLowerCase());
    if (found && found.name) return found.name;
    if (email.toLowerCase() === 'applicant@demo.in') return 'Ramesh Kumar (SC Entrepreneur)';
    return 'Registered Applicant';
  };

  const handleTerminateSubmit = (email: string) => {
    if (email.trim().toLowerCase() === 'tanmay123@gmail.com') {
      alert('The Master Administrator account (Tanmay123@gmail.com) is permanently protected and cannot be terminated.');
      setSelectedUserToTerminate(null);
      setTerminateReasonInput('');
      return;
    }
    terminateUser(email, terminateReasonInput || 'Terminated via Admin Portal Command');
    setSelectedUserToTerminate(null);
    setTerminateReasonInput('');
    setSessions(getAllSessions());
    setTerminatedIds(getTerminatedIds());
  };

  const handleRestoreUser = (email: string) => {
    restoreUser(email);
    setSessions(getAllSessions());
    setTerminatedIds(getTerminatedIds());
  };

  const handleTriggerKillSwitch = () => {
    if (killSwitchConfirmText.trim().toUpperCase() === 'TERMINATE') {
      setWebsiteLockdown(true, killSwitchReason, adminEmail);
      setShowKillSwitchModal(false);
      setKillSwitchConfirmText('');
      setLockdownState(getWebsiteLockdown());
    } else {
      alert("Please type 'TERMINATE' to confirm.");
    }
  };

  const handleLiftKillSwitch = () => {
    setWebsiteLockdown(false);
    setLockdownState(getWebsiteLockdown());
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Admin Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EBE8E0]">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl border border-[#EBE8E0] hover:border-[#36453B] hover:bg-white text-[#5A6B5F] hover:text-[#36453B] transition-all hover:scale-105 cursor-pointer shadow-xs"
            title="Back to portal home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#467A63]/10 text-[#467A63] text-[10px] font-extrabold uppercase tracking-widest border border-[#467A63]/20 flex items-center gap-1.5">
                <Radio className="w-3 h-3 animate-pulse text-emerald-600" />
                Live Control Console
              </span>
              {lockdownState.isLocked ? (
                <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-wider border border-red-200 animate-pulse">
                  ⚠️ SYSTEM TERMINATED
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider border border-emerald-200">
                  Online 🟢
                </span>
              )}
            </div>
            <h1 className="text-3xl font-serif text-[#36453B] font-bold mt-1">
              MoSJE ArthSetu Command Center
            </h1>
            <p className="text-sm text-[#5A6B5F] mt-0.5">
              Logged in as <strong className="text-[#36453B]">{adminEmail}</strong> (Master Security Administrator)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lockdownState.isLocked ? (
            <button
              onClick={handleLiftKillSwitch}
              className="flex items-center gap-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-sm"
            >
              <Unlock className="w-4 h-4" /> Restore Portal
            </button>
          ) : (
            <button
              onClick={() => setShowKillSwitchModal(true)}
              className="flex items-center gap-2 px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-sm"
            >
              <AlertOctagon className="w-4 h-4" /> Terminate Website
            </button>
          )}

          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-red-50 text-red-600 border border-[#EBE8E0] hover:border-red-300 rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Emergency Lockdown Active Alert Banner */}
      {lockdownState.isLocked && (
        <div className="bg-red-50 border-2 border-red-500/50 rounded-2xl p-5 text-red-900 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-pulse">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-base">EMERGENCY KILL SWITCH ACTIVATED</h3>
              <p className="text-xs text-red-700 mt-0.5">
                The public portal has been terminated. Public visitors currently see the security lockdown screen.
              </p>
            </div>
          </div>
          <button
            onClick={handleLiftKillSwitch}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 shadow-sm"
          >
            Lift Lockdown Now
          </button>
        </div>
      )}

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Active Online Sessions - Admin and Applicants */}
        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#467A63]/50 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Active Portal Users</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 group-hover:bg-[#467A63] flex items-center justify-center transition-colors">
              <Users className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-[#36453B] flex items-baseline gap-2">
            {totalActiveSessions}
            <span className="text-xs font-sans text-emerald-600 font-semibold">Online</span>
          </div>
          <p className="text-[11px] text-[#5A6B5F] mt-1 truncate" title={adminEmail}>
            1 Admin • {activeApplicantSessions.length} Applicant{activeApplicantSessions.length === 1 ? '' : 's'} Active
          </p>
        </div>

        {/* Live Duration of Login / Website Duration */}
        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-emerald-500/50 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Time on Site</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 flex items-center justify-center transition-colors">
              <Clock className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-700 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            {formatDuration(liveAdminDurationSec)}
          </div>
          <p className="text-[11px] text-[#5A6B5F] mt-1 truncate">
            {applicantSessions.length} applicant access{applicantSessions.length === 1 ? '' : 'es'} monitored
          </p>
        </div>

        {/* Verified Schemes */}
        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#36453B]/40 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">MoSJE Schemes</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5F2EC] group-hover:bg-[#36453B] flex items-center justify-center transition-colors">
              <Building2 className="w-4 h-4 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-[#36453B]">{dbSchemes.length}</div>
          <p className="text-[11px] text-[#467A63] font-medium mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> 100% Rules Verified
          </p>
        </div>

        {/* Channel Partners */}
        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#E87A3E]/40 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Channel Partners</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5F2EC] group-hover:bg-[#E87A3E] flex items-center justify-center transition-colors">
              <Layers className="w-4 h-4 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-[#36453B]">{dbPartners.length}</div>
          <p className="text-[11px] text-[#E87A3E] font-medium mt-1">
            Active in 8 States / UTs
          </p>
        </div>

        {/* Primary DB Status */}
        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#36453B]/50 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Supabase Cloud Engine</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5F2EC] group-hover:bg-[#36453B] flex items-center justify-center transition-colors">
              <Database className="w-4 h-4 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-xl font-serif font-bold text-[#36453B] flex items-center gap-2">
            {dbHealth.connected ? 'Connected' : 'Configured'}
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <p className="text-[11px] text-[#467A63] font-medium mt-1">
            Primary Database (PostgreSQL)
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-[#EBE8E0] gap-2 sm:gap-6 overflow-x-auto">
        {[
          { id: 'overview', label: 'Command Overview' },
          { id: 'activity', label: `Session & Access Control (${totalActiveSessions} Active • ${applicantSessions.length} Applicants)` },
          { id: 'notifications', label: `📢 Push Notifications (${notifications.length})` },
          { id: 'emergency', label: `🚨 Official Contacts (${EMERGENCY_CONTACTS.length})` },
          { id: 'database', label: `Supabase Primary DB (${dbHealth.connected ? '🟢 Connected' : 'Local Mode'})` },
          { id: 'schemes', label: `Scheme Data (${dbSchemes.length})` },
          { id: 'partners', label: `Channel Partners (${dbPartners.length})` },
          { id: 'applicants', label: `Beneficiary Accounts (${registeredApplicants.length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 font-bold text-sm tracking-wide transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-[#36453B] border-b-2 border-[#36453B]'
                : 'text-[#A3A8A4] hover:text-[#36453B]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ACTIVE LOGGED-IN OPERATOR & SESSION CONSOLE */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border-2 border-[#36453B]/10 shadow-xs p-6 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    Active Logged-In Operator
                  </span>
                  <span className="text-xs text-[#8A908D] font-mono">
                    Session ID: <strong className="text-[#36453B]">{currentSession.id}</strong>
                  </span>
                </div>

                <h2 className="text-2xl font-serif font-bold text-[#36453B]">
                  {adminEmail}
                </h2>
                <p className="text-xs text-[#5A6B5F]">
                  Authorized administrator credentials logged into the MoSJE ArthSetu Command Center.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#EBE8E0]">
                    <div className="text-[#8A908D] font-medium mb-0.5">Login Timestamp</div>
                    <div className="font-bold text-[#36453B] font-mono">
                      {formatDateTime(currentSession.loginTime)}
                    </div>
                  </div>

                  <div className="bg-emerald-50/80 p-3 rounded-xl border border-emerald-200">
                    <div className="text-emerald-800 font-medium mb-0.5 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Duration of Login</span>
                    </div>
                    <div className="font-extrabold text-emerald-700 text-base font-mono flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      {formatDuration(liveAdminDurationSec)}
                    </div>
                  </div>

                  <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#EBE8E0]">
                    <div className="text-[#8A908D] font-medium mb-0.5">Device & Environment</div>
                    <div className="font-semibold text-[#36453B] flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5 text-[#8A908D]" />
                      <span className="truncate">{currentSession.deviceInfo || 'Desktop Browser'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <button
                  onClick={() => setShowTerminateSessionModal(true)}
                  className="px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 border-2 border-red-200 hover:border-red-300 rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs flex items-center justify-center gap-2"
                >
                  <UserX className="w-4 h-4 text-red-600" />
                  <span>Terminate Session ID</span>
                </button>

                <button
                  onClick={() => setShowKillSwitchModal(true)}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-sm flex items-center justify-center gap-2"
                >
                  <AlertOctagon className="w-4 h-4" />
                  <span>Terminate Website</span>
                </button>
              </div>
            </div>
          </div>

          {/* APPLICANT ACCESS & LIVE WEBSITE DURATION MONITOR */}
          <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EBE8E0]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    Applicant Portal Access Monitor
                  </span>
                  <span className="text-xs text-[#556358] font-semibold">
                    {activeApplicantSessions.length} Active Online • {applicantSessions.length} Total Visits
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#36453B] mt-1">
                  Applicant Access & Duration Spent on Website
                </h3>
                <p className="text-xs text-[#556358]">
                  Real-time visibility of users accessing the platform via the Applicant Portal, showing live duration spent on the website, connection status, and device environment.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setActiveTab('activity')}
                  className="px-3.5 py-2 bg-[#FAF9F6] hover:bg-white border border-[#EBE8E0] hover:border-[#36453B] text-[#36453B] rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-2xs flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-[#467A63]" />
                  <span>View All Sessions ({sessions.length})</span>
                </button>
              </div>
            </div>

            {/* Applicant Sessions List */}
            {applicantSessions.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#556358] bg-[#FAF9F6] rounded-xl border border-[#EBE8E0]">
                <Users className="w-8 h-8 text-[#CAD6CF] mx-auto mb-2" />
                <p className="font-semibold text-[#36453B]">No applicant sessions recorded yet</p>
                <p className="text-[#7A877E] mt-0.5">When applicants log into the applicant portal, their live sessions and duration spent will display here in real-time.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {applicantSessions.map((session) => {
                  const isOnline = isSessionActive(session);
                  const duration = calculateSessionDuration(session, tick);
                  const isTerminated = session.status === 'terminated' || isUserTerminated(session.email);
                  const applicantName = getApplicantDisplayName(session.email);

                  return (
                    <div
                      key={session.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        isOnline
                          ? 'bg-[#FAFDFB] border-[#D5E2D9] hover:border-[#467A63]'
                          : 'bg-[#FAF9F6] border-[#EBE8E0] hover:border-[#CAD6CF]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-[#36453B]">
                            {applicantName}
                          </span>
                          <span className="text-xs text-[#556358] font-mono">
                            ({session.email})
                          </span>
                          {isOnline ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                              Active Online
                            </span>
                          ) : isTerminated ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-300">
                              Terminated
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                              Logged Out
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white text-[#467A63] border border-[#EBE8E0]">
                            Applicant Portal
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#556358]">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#7A877E]" />
                            <span>Login: {formatDateTime(session.loginTime)}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Laptop className="w-3.5 h-3.5 text-[#7A877E]" />
                            <span>{session.deviceInfo || 'Desktop Browser'}</span>
                          </span>
                          <span className="font-mono text-[11px] text-[#7A877E]">
                            Session ID: {session.id}
                          </span>
                        </div>
                      </div>

                      {/* Live Duration & Administrative Controls */}
                      <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#EBE8E0]">
                        {/* Duration Display */}
                        <div className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 ${
                          isOnline
                            ? 'bg-emerald-50/90 border-emerald-200 text-emerald-800 shadow-2xs'
                            : 'bg-white border-[#EBE8E0] text-[#556358]'
                        }`}>
                          <Clock className={`w-4 h-4 ${isOnline ? 'text-emerald-600 animate-pulse' : 'text-[#7A877E]'}`} />
                          <div>
                            <span className="text-[10px] font-bold block uppercase tracking-wider opacity-75">
                              {isOnline ? 'Time on Site' : 'Total Duration'}
                            </span>
                            <span className="font-mono font-bold text-sm block">
                              {formatDuration(duration)}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setNotifTargetType('specific');
                              setNotifTargetRecipient(session.email);
                              setActiveTab('notifications');
                            }}
                            className="p-2 rounded-lg bg-white border border-[#EBE8E0] hover:border-[#E87A3E] text-[#556358] hover:text-[#E87A3E] transition-colors cursor-pointer"
                            title="Push direct notification to this applicant"
                          >
                            <Megaphone className="w-3.5 h-3.5" />
                          </button>

                          {isOnline && (
                            <button
                              onClick={() => {
                                terminateSessionById(session.id, 'Session terminated by Admin');
                                setSessions(getAllSessions());
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold transition-colors cursor-pointer"
                              title="Terminate active session immediately"
                            >
                              Terminate
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: SESSION & ACCESS CONTROL (ADMIN & APPLICANT SESSIONS) */}
      {activeTab === 'activity' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Section 1: Active Logged-In Operator & Session Console */}
          <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs overflow-hidden">
            <div className="p-6 border-b border-[#EBE8E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-serif font-bold text-[#36453B]">
                    Active Logged-In Operator & Master Security Console
                  </h2>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
                <p className="text-xs text-[#5A6B5F] mt-0.5">
                  Authenticated administrative credentials currently controlling the MoSJE ArthSetu portal.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200">
                <Clock className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span>Admin Live Duration: {formatDuration(liveAdminDurationSec)}</span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#EBE8E0]">
                  <span className="text-[10px] font-bold text-[#8A908D] uppercase tracking-wider">Logged In Account</span>
                  <div className="font-bold text-[#36453B] text-sm mt-1 truncate" title={adminEmail}>{adminEmail}</div>
                  <div className="text-[11px] text-[#467A63] font-semibold mt-0.5">Master Security Administrator</div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#EBE8E0]">
                  <span className="text-[10px] font-bold text-[#8A908D] uppercase tracking-wider">Active Session ID</span>
                  <div className="font-mono font-bold text-red-600 text-xs mt-1 truncate" title={currentSession.id}>
                    {currentSession.id}
                  </div>
                  <div className="text-[10px] text-[#8A908D] mt-0.5">Primary DB (Supabase)</div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#EBE8E0]">
                  <span className="text-[10px] font-bold text-[#8A908D] uppercase tracking-wider">Login Timestamp</span>
                  <div className="font-medium text-[#36453B] text-xs mt-1">
                    {formatDateTime(currentSession.loginTime)}
                  </div>
                  <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">Connection Established</div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Live Time on Site</span>
                  <div className="font-mono font-extrabold text-emerald-700 text-xl mt-1 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                    {formatDuration(liveAdminDurationSec)}
                  </div>
                  <div className="text-[10px] text-emerald-600 mt-0.5">Ticking live continuously</div>
                </div>
              </div>

              {/* Operator Details & Action Ribbon */}
              <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#EBE8E0] flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif font-bold text-base text-[#36453B]">
                      Administrative Action & Termination Controls
                    </h4>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-[#5A6B5F] max-w-xl">
                    Terminate your current session ID immediately to invalidate database credentials, or activate the emergency website kill switch to lockdown public access.
                  </p>
                  <div className="text-[11px] text-[#8A908D] flex items-center gap-2 pt-1 font-mono">
                    <Laptop className="w-3.5 h-3.5 text-[#5A6B5F]" />
                    <span>Device: {currentSession.deviceInfo || 'Desktop Browser'}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch gap-3 shrink-0">
                  <button
                    onClick={() => setShowTerminateSessionModal(true)}
                    className="px-5 py-3 bg-red-50 hover:bg-red-100 text-red-700 border-2 border-red-200 hover:border-red-300 rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs flex items-center justify-center gap-2"
                  >
                    <UserX className="w-4 h-4 text-red-600" />
                    <span>Terminate Session ID</span>
                  </button>

                  <button
                    onClick={() => setShowKillSwitchModal(true)}
                    className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-sm flex items-center justify-center gap-2"
                  >
                    <AlertOctagon className="w-4 h-4" />
                    <span>Terminate Entire Website</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: APPLICANT PORTAL ACCESS & LIVE DURATION LEDGER */}
          <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#EBE8E0]">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-serif font-bold text-[#36453B]">
                    Applicant Portal Access & Live Website Duration Ledger
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FAF9F6] text-[#467A63] border border-[#EBE8E0]">
                    {applicantSessions.length} Total Records
                  </span>
                </div>
                <p className="text-xs text-[#5A6B5F] mt-0.5">
                  Complete audit trail of all applicants who accessed the portal, with real-time website duration, last heartbeat timestamps, and session termination controls.
                </p>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={applicantSessionSearch}
                    onChange={(e) => setApplicantSessionSearch(e.target.value)}
                    placeholder="Search applicant email, session ID..."
                    className="pl-8 pr-3 py-1.5 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] text-xs text-[#36453B] placeholder:text-gray-400 focus:bg-white focus:outline-none focus:border-[#36453B]"
                  />
                </div>

                <div className="flex items-center gap-1.5 p-1 bg-[#FAF9F6] rounded-xl border border-[#EBE8E0]">
                  <button
                    onClick={() => setApplicantSessionFilter('all')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      applicantSessionFilter === 'all'
                        ? 'bg-[#36453B] text-white shadow-2xs'
                        : 'text-[#5A6B5F] hover:text-[#36453B]'
                    }`}
                  >
                    All ({applicantSessions.length})
                  </button>
                  <button
                    onClick={() => setApplicantSessionFilter('active')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      applicantSessionFilter === 'active'
                        ? 'bg-emerald-700 text-white shadow-2xs'
                        : 'text-[#5A6B5F] hover:text-emerald-700'
                    }`}
                  >
                    Online ({activeApplicantSessions.length})
                  </button>
                  <button
                    onClick={() => setApplicantSessionFilter('ended')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      applicantSessionFilter === 'ended'
                        ? 'bg-gray-700 text-white shadow-2xs'
                        : 'text-[#5A6B5F] hover:text-gray-700'
                    }`}
                  >
                    Ended ({applicantSessions.filter(s => !isSessionActive(s)).length})
                  </button>
                </div>
              </div>
            </div>

            {/* Detailed Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#EBE8E0] text-[#8A908D] uppercase tracking-wider font-semibold">
                    <th className="pb-3 pl-2">Applicant / User</th>
                    <th className="pb-3">Portal Role</th>
                    <th className="pb-3">Duration on Website</th>
                    <th className="pb-3">Session Status</th>
                    <th className="pb-3">Login Time</th>
                    <th className="pb-3">Device / OS</th>
                    <th className="pb-3 pr-2 text-right">Administrative Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6]">
                  {applicantSessions
                    .filter((s) => {
                      if (applicantSessionFilter === 'active' && !isSessionActive(s)) return false;
                      if (applicantSessionFilter === 'ended' && isSessionActive(s)) return false;
                      if (applicantSessionSearch.trim()) {
                        const q = applicantSessionSearch.toLowerCase();
                        const matchEmail = s.email.toLowerCase().includes(q);
                        const matchId = s.id.toLowerCase().includes(q);
                        const matchDevice = (s.deviceInfo || '').toLowerCase().includes(q);
                        if (!matchEmail && !matchId && !matchDevice) return false;
                      }
                      return true;
                    })
                    .map((session) => {
                      const isOnline = isSessionActive(session);
                      const duration = calculateSessionDuration(session, tick);
                      const isTerminated = session.status === 'terminated' || isUserTerminated(session.email);
                      const name = getApplicantDisplayName(session.email);

                      return (
                        <tr key={session.id} className="hover:bg-[#FAF9F6] transition-colors">
                          <td className="py-3.5 pl-2">
                            <div className="font-bold text-sm text-[#36453B]">{name}</div>
                            <div className="text-xs text-[#556358] font-mono">{session.email}</div>
                            <div className="text-[10px] text-gray-400 font-mono mt-0.5">ID: {session.id}</div>
                          </td>

                          <td className="py-3.5">
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#FAF9F6] text-[#467A63] border border-[#EBE8E0]">
                              Applicant Portal
                            </span>
                          </td>

                          <td className="py-3.5">
                            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono font-bold text-xs ${
                              isOnline
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 shadow-2xs'
                                : 'bg-gray-50 text-gray-700 border-gray-200'
                            }`}>
                              <Clock className={`w-3.5 h-3.5 ${isOnline ? 'text-emerald-600 animate-pulse' : 'text-gray-400'}`} />
                              <span>{formatDuration(duration)}</span>
                            </div>
                            {isOnline && (
                              <div className="text-[10px] text-emerald-600 font-semibold mt-0.5 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                                <span>Ticking live now</span>
                              </div>
                            )}
                          </td>

                          <td className="py-3.5">
                            {isOnline ? (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 inline-flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                                Online Now
                              </span>
                            ) : isTerminated ? (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                                Terminated
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                                Logged Out
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 text-[#556358]">
                            <div>{formatDateTime(session.loginTime)}</div>
                            <div className="text-[10px] text-gray-400">
                              Last Beat: {formatDateTime(session.lastHeartbeat)}
                            </div>
                          </td>

                          <td className="py-3.5 text-[#556358]">
                            <div className="flex items-center gap-1.5">
                              <Laptop className="w-3.5 h-3.5 text-gray-400" />
                              <span className="truncate max-w-[150px]" title={session.deviceInfo}>
                                {session.deviceInfo || 'Desktop Browser'}
                              </span>
                            </div>
                          </td>

                          <td className="py-3.5 pr-2 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => {
                                  setNotifTargetType('specific');
                                  setNotifTargetRecipient(session.email);
                                  setActiveTab('notifications');
                                }}
                                className="px-2.5 py-1 bg-[#FAF9F6] hover:bg-[#E87A3E] text-[#36453B] hover:text-white border border-[#EBE8E0] hover:border-[#E87A3E] rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-2xs flex items-center gap-1"
                                title="Send push notice to this applicant"
                              >
                                <Megaphone className="w-3 h-3 text-[#E87A3E] hover:text-white" />
                                <span>Push</span>
                              </button>

                              {isOnline && (
                                <button
                                  onClick={() => {
                                    terminateSessionById(session.id, 'Session terminated by Admin');
                                    setSessions(getAllSessions());
                                  }}
                                  className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-2xs flex items-center gap-1"
                                  title="Terminate active session immediately"
                                >
                                  <UserX className="w-3 h-3" />
                                  <span>Terminate</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: PUSH NOTIFICATIONS TO APPLICANT PROFILES */}
      {activeTab === 'notifications' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-[#EBE8E0] p-5 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Total Dispatches</span>
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                  <Megaphone className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-serif font-bold text-[#36453B]">{notifications.length}</div>
              <p className="text-[11px] text-[#467A63] font-medium mt-1">Dispatched to applicant network</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#EBE8E0] p-5 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Broadcast Notices</span>
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Radio className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-serif font-bold text-[#36453B]">
                {notifications.filter(n => n.targetType === 'all').length}
              </div>
              <p className="text-[11px] text-blue-700 font-medium mt-1">Sent to all registered applicants</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#EBE8E0] p-5 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Targeted Direct Notices</span>
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-serif font-bold text-[#36453B]">
                {notifications.filter(n => n.targetType !== 'all').length}
              </div>
              <p className="text-[11px] text-purple-700 font-medium mt-1">Beneficiary, category or state targeted</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#EBE8E0] p-5 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-[#5A6B5F] uppercase tracking-wider">Real-Time Delivery</span>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <div className="text-xl font-serif font-bold text-emerald-700 flex items-center gap-2">
                <span>Active & Synced</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <p className="text-[11px] text-emerald-700 font-medium mt-1">Live toast & drawer alert on login</p>
            </div>
          </div>

          {notifSuccessToast && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between shadow-sm animate-fadeIn">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{notifSuccessToast}</span>
              </div>
              <button 
                type="button" 
                onClick={() => setNotifSuccessToast('')} 
                className="text-emerald-700 hover:text-emerald-900 cursor-pointer text-sm font-black p-1"
              >
                ✕
              </button>
            </div>
          )}

          {/* TWO COLUMN LAYOUT: COMPOSER (LEFT) + RECENT NOTIFICATIONS (RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* NOTIFICATION COMPOSER (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EBE8E0] p-6 sm:p-7 shadow-xs">
              <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-[#EBE8E0]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#E87A3E] text-white flex items-center justify-center shadow-xs shrink-0">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif font-bold text-xl text-[#36453B]">
                        Push Notification to Applicant Portal
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                        Live Push Active
                      </span>
                    </div>
                    <p className="text-xs text-[#5A6B5F] mt-0.5">
                      Publish official government updates, capital subsidy windows, and verification notices directly to applicant accounts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Template Chips */}
              <div className="mb-5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#EBE8E0]">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5A6B5F]">
                    ⚡ One-Click Government Templates
                  </label>
                  <span className="text-[10px] text-[#8A908D]">Auto-fills content & priority</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'subsidy', label: '💰 35% Capital Subsidy Tranche' },
                    { key: 'doc_verify', label: '📑 Caste / Aadhaar Verification' },
                    { key: 'bank_ready', label: '🏦 Bank Partner Loan Active' },
                    { key: 'policy', label: '📜 MoSJE Interest Revision' }
                  ].map(tpl => (
                    <button
                      key={tpl.key}
                      type="button"
                      onClick={() => applyNotificationTemplate(tpl.key)}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-orange-50 text-[#36453B] hover:text-orange-900 border border-[#EBE8E0] hover:border-orange-300 text-xs font-semibold transition-all cursor-pointer shadow-2xs hover:scale-105"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSendNotification} className="space-y-5 text-xs">
                {/* Targeting Mode */}
                <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#EBE8E0] space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                      Target Audience in Applicant Portal
                    </label>
                    <p className="text-[11px] text-[#5A6B5F] mb-2.5">
                      Choose who receives this notification inside their applicant portal:
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'all', label: '🌐 All Applicants' },
                        { id: 'specific', label: '👤 Specific User' },
                        { id: 'category', label: '🏷️ By Category' },
                        { id: 'state', label: '🏛️ By State' }
                      ].map(target => (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => {
                            setNotifTargetType(target.id as any);
                            if (target.id === 'all') setNotifTargetRecipient('');
                            else if (target.id === 'category') setNotifTargetRecipient('SC');
                            else if (target.id === 'state') setNotifTargetRecipient('Delhi');
                            else if (target.id === 'specific' && registeredApplicants.length > 0) {
                              setNotifTargetRecipient(registeredApplicants[0].email);
                            }
                          }}
                          className={`py-2 px-2.5 rounded-xl font-bold border transition-all cursor-pointer text-center ${
                            notifTargetType === target.id
                              ? 'bg-[#36453B] text-white border-[#36453B] shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {target.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recipient Input depending on Target */}
                  {notifTargetType === 'specific' && (
                    <div className="pt-2 border-t border-[#EBE8E0]">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                        Select Beneficiary Email Address
                      </label>
                      {registeredApplicants.length > 0 ? (
                        <select
                          value={notifTargetRecipient}
                          onChange={(e) => setNotifTargetRecipient(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0A2540] bg-white cursor-pointer"
                        >
                          <option value="">-- Choose Registered Applicant --</option>
                          {registeredApplicants.map((app: any, idx: number) => (
                            <option key={idx} value={app.email}>
                              {app.name ? `${app.name} (${app.email})` : app.email}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="email"
                          value={notifTargetRecipient}
                          onChange={(e) => setNotifTargetRecipient(e.target.value)}
                          placeholder="applicant@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-[#0A2540] bg-white"
                          required
                        />
                      )}
                    </div>
                  )}

                  {notifTargetType === 'category' && (
                    <div className="pt-2 border-t border-[#EBE8E0]">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                        Target Social Category
                      </label>
                      <select
                        value={notifTargetRecipient}
                        onChange={(e) => setNotifTargetRecipient(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0A2540] bg-white cursor-pointer"
                      >
                        <option value="SC">Scheduled Caste (SC)</option>
                        <option value="ST">Scheduled Tribe (ST)</option>
                        <option value="OBC">Other Backward Classes (OBC)</option>
                        <option value="Minority">Minority Communities</option>
                        <option value="Divyangjan">Persons with Disabilities (Divyangjan)</option>
                        <option value="SafaiKaramchari">Safai Karamchari & Dependents</option>
                        <option value="General">General / All Open</option>
                      </select>
                    </div>
                  )}

                  {notifTargetType === 'state' && (
                    <div className="pt-2 border-t border-[#EBE8E0]">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                        Target State / Union Territory
                      </label>
                      <select
                        value={notifTargetRecipient}
                        onChange={(e) => setNotifTargetRecipient(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0A2540] bg-white cursor-pointer"
                      >
                        {ALL_28_INDIAN_STATES.map(st => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {/* 1. CONTENT (Notification Title / Heading) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#36453B] flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-orange-100 text-[#E87A3E] font-black uppercase text-[10px] tracking-wider">
                        CONTENT
                      </span>
                      <span>Notification Title / Subject Headline</span>
                      <span className="text-red-500 font-black text-sm">*</span>
                    </label>
                    <span className="text-[10px] font-mono text-[#8A908D]">
                      {notifTitle.length}/120 characters
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5A6B5F]">
                    The primary headline displayed in bold on the applicant notification card and popup toast.
                  </p>
                  <input
                    type="text"
                    maxLength={120}
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    placeholder="e.g. Special 35% Capital Subsidy Tranche Open for SC/ST Beneficiaries"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#E87A3E] focus:ring-2 focus:ring-orange-200 text-xs text-[#0A2540] font-bold placeholder:font-normal bg-white shadow-2xs transition-all"
                    required
                  />
                </div>

                {/* 2. MESSAGE BODY */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#36453B] flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-orange-100 text-[#E87A3E] font-black uppercase text-[10px] tracking-wider">
                        MESSAGE BODY
                      </span>
                      <span>Detailed Notice Content & Guidelines</span>
                      <span className="text-red-500 font-black text-sm">*</span>
                    </label>
                    <span className="text-[10px] font-mono text-[#8A908D]">
                      {notifMessage.length}/2000 characters
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5A6B5F]">
                    Comprehensive description, subsidy disbursement details, official deadlines, or verification requirements.
                  </p>
                  <textarea
                    rows={4}
                    maxLength={2000}
                    value={notifMessage}
                    onChange={(e) => setNotifMessage(e.target.value)}
                    placeholder="Enter detailed notice instructions, subsidy amounts, eligible applicant categories, or required verification documents..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#E87A3E] focus:ring-2 focus:ring-orange-200 text-xs text-[#0A2540] leading-relaxed resize-none bg-white shadow-2xs transition-all"
                    required
                  />
                </div>

                {/* 3. PRIORITY OF THE MESSAGE */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#36453B] flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-orange-100 text-[#E87A3E] font-black uppercase text-[10px] tracking-wider">
                        PRIORITY
                      </span>
                      <span>Priority of the Message</span>
                      <span className="text-red-500 font-black text-sm">*</span>
                    </label>
                    <span className="text-[10px] font-semibold text-[#5A6B5F]">
                      Urgency Level: <span className="uppercase font-mono font-bold text-[#36453B]">{notifPriority}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5A6B5F]">
                    Select the urgency level to set the visual color coding, warning badge, and applicant toast priority.
                  </p>

                  {/* 4 Interactive Priority Selection Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {/* Urgent */}
                    <button
                      type="button"
                      onClick={() => setNotifPriority('urgent')}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                        notifPriority === 'urgent'
                          ? 'bg-red-50/90 border-red-500 text-red-950 ring-2 ring-red-400/30 shadow-xs'
                          : 'bg-white border-[#EBE8E0] hover:border-red-300 text-[#5A6B5F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-100 text-red-800 border border-red-200">
                          <ShieldAlert className="w-3 h-3 text-red-600" />
                          Urgent
                        </span>
                        {notifPriority === 'urgent' && <Check className="w-3.5 h-3.5 text-red-600" />}
                      </div>
                      <div className="text-[10px] text-red-900 font-medium leading-tight">
                        Immediate action, strict deadline or critical alert
                      </div>
                    </button>

                    {/* High */}
                    <button
                      type="button"
                      onClick={() => setNotifPriority('high')}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                        notifPriority === 'high'
                          ? 'bg-amber-50/90 border-amber-500 text-amber-950 ring-2 ring-amber-400/30 shadow-xs'
                          : 'bg-white border-[#EBE8E0] hover:border-amber-300 text-[#5A6B5F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
                          <AlertTriangle className="w-3 h-3 text-amber-600" />
                          High Priority
                        </span>
                        {notifPriority === 'high' && <Check className="w-3.5 h-3.5 text-amber-600" />}
                      </div>
                      <div className="text-[10px] text-amber-900 font-medium leading-tight">
                        Subsidy release, funding allotment & loan sanction
                      </div>
                    </button>

                    {/* Normal */}
                    <button
                      type="button"
                      onClick={() => setNotifPriority('normal')}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                        notifPriority === 'normal'
                          ? 'bg-emerald-50/90 border-emerald-500 text-emerald-950 ring-2 ring-emerald-400/30 shadow-xs'
                          : 'bg-white border-[#EBE8E0] hover:border-emerald-300 text-[#5A6B5F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-200">
                          <Sparkles className="w-3 h-3 text-emerald-600" />
                          Normal
                        </span>
                        {notifPriority === 'normal' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                      </div>
                      <div className="text-[10px] text-emerald-900 font-medium leading-tight">
                        Standard status update & scheme announcements
                      </div>
                    </button>

                    {/* Info */}
                    <button
                      type="button"
                      onClick={() => setNotifPriority('info')}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                        notifPriority === 'info'
                          ? 'bg-blue-50/90 border-blue-500 text-blue-950 ring-2 ring-blue-400/30 shadow-xs'
                          : 'bg-white border-[#EBE8E0] hover:border-blue-300 text-[#5A6B5F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-900 border border-blue-200">
                          <Info className="w-3 h-3 text-blue-600" />
                          Informational
                        </span>
                        {notifPriority === 'info' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                      </div>
                      <div className="text-[10px] text-blue-900 font-medium leading-tight">
                        General advisory, circular & portal guidance
                      </div>
                    </button>
                  </div>
                </div>

                {/* Additional Routing: Category & Action Link */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                      Notice Category
                    </label>
                    <select
                      value={notifCategory}
                      onChange={(e) => setNotifCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0A2540] bg-white cursor-pointer"
                    >
                      <option value="scheme_alert">💰 Scheme Subsidy Alert</option>
                      <option value="document_request">📑 Document Verification Request</option>
                      <option value="loan_update">🏦 Loan & Bank Sanction Update</option>
                      <option value="policy_notice">📜 Official MoSJE Policy Notice</option>
                      <option value="custom">🔔 Custom Administrative Broadcast</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                      Applicant Portal Quick Link
                    </label>
                    <select
                      value={notifActionView}
                      onChange={(e) => {
                        const val = e.target.value as any;
                        setNotifActionView(val);
                        if (val === 'schemes-directory') setNotifActionLabel('Explore Schemes Directory');
                        else if (val === 'channel-partners') setNotifActionLabel('Locate Partner Desk');
                        else if (val === 'finance-lounge') setNotifActionLabel('Open Finance Lounge');
                        else if (val === 'scheme-recommendations') setNotifActionLabel('Check Matched Schemes');
                        else if (val === 'emergency-contacts') setNotifActionLabel('View Emergency Contacts');
                        else setNotifActionLabel('');
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0A2540] bg-white cursor-pointer"
                    >
                      <option value="schemes-directory">Schemes Directory (36+ All-India Schemes)</option>
                      <option value="channel-partners">Partner Map & Verification Desks</option>
                      <option value="finance-lounge">Finance Lounge & Bank Rates</option>
                      <option value="scheme-recommendations">Personalized Recommendations</option>
                      <option value="emergency-contacts">Emergency Contacts (24x7 Helplines)</option>
                      <option value="">None (Notice Only)</option>
                    </select>
                  </div>
                </div>

                {notifActionView && (
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#36453B] mb-1.5">
                      Action Button Label
                    </label>
                    <input
                      type="text"
                      value={notifActionLabel}
                      onChange={(e) => setNotifActionLabel(e.target.value)}
                      placeholder="e.g. View Subsidy Schemes"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-[#0A2540] bg-white"
                    />
                  </div>
                )}

                {/* LIVE APPLICANT PORTAL PREVIEW */}
                <div className="rounded-2xl border border-orange-200 bg-[#FFFDF9] p-4 space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#A85832] uppercase tracking-wider flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                      Live Applicant Portal Preview
                    </span>
                    <span className="text-[10px] font-mono text-[#8A908D]">
                      Applicant Drawer Card Render
                    </span>
                  </div>
                  <div className="rounded-xl border border-orange-200/80 bg-white p-4 shadow-2xs">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {notifPriority === 'urgent' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-100 text-red-800 border border-red-200">
                            <ShieldAlert className="w-3 h-3 text-red-600" /> Urgent
                          </span>
                        )}
                        {notifPriority === 'high' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
                            <AlertTriangle className="w-3 h-3 text-amber-600" /> High Priority
                          </span>
                        )}
                        {notifPriority === 'normal' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-200">
                            <Sparkles className="w-3 h-3 text-emerald-600" /> Update
                          </span>
                        )}
                        {notifPriority === 'info' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-900 border border-blue-200">
                            <Info className="w-3 h-3 text-blue-600" /> Info
                          </span>
                        )}
                        <span className="w-2 h-2 rounded-full bg-[#E87A3E] animate-ping" />
                      </div>
                      <span className="text-[10px] text-[#7A877E] font-medium flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" />
                        Just now
                      </span>
                    </div>

                    <h5 className="font-bold text-sm text-[#0A2540] mb-1 leading-snug">
                      {notifTitle.trim() || 'Notification Title / Content will appear here...'}
                    </h5>

                    <p className="text-xs text-[#5A6B5F] leading-relaxed mb-3">
                      {notifMessage.trim() || 'Detailed message body entered above will render here for the applicant in real-time...'}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-[#EBE8E0]/70 text-[10px]">
                      <span className="text-gray-400 font-mono truncate max-w-[200px]">
                        From: {adminEmail}
                      </span>
                      {notifActionLabel && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#36453B] text-white text-[10px] font-bold inline-flex items-center gap-1 shadow-xs">
                          <span>{notifActionLabel}</span>
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl bg-[#E87A3E] hover:bg-[#D46930] text-white font-bold text-xs shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider"
                  >
                    <Send className="w-4 h-4" />
                    <span>Push Notification to Applicant Portal</span>
                  </button>
                  <p className="text-[11px] text-center text-slate-500 mt-2 font-medium">
                    ⚡ Beneficiaries will immediately receive an animated toast alert and an unread badge on their profile bell.
                  </p>
                </div>
              </form>
            </div>

            {/* DISPATCHED NOTIFICATIONS LOG (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#EBE8E0] p-6 shadow-xs flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#EBE8E0]">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#36453B]">
                    Dispatched Notices Log
                  </h4>
                  <p className="text-[11px] text-[#5A6B5F]">
                    {notifications.length} notices active in delivery network
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#FAF9F6] border border-[#DDD7CD] text-[#36453B] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  Live Sync
                </span>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 max-h-[720px] pr-1">
                {notifications.length === 0 ? (
                  <div className="py-16 text-center text-slate-400">
                    <Inbox className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-xs font-semibold">No notifications sent yet</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      className="p-4 rounded-2xl border border-[#EBE8E0] hover:border-orange-300 bg-[#FAF9F6] hover:bg-white transition-all shadow-2xs group space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {/* Priority Badge */}
                          {notif.priority === 'urgent' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-100 text-red-800 border border-red-200">
                              <ShieldAlert className="w-3 h-3 text-red-600" /> Urgent
                            </span>
                          )}
                          {notif.priority === 'high' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
                              <AlertTriangle className="w-3 h-3 text-amber-600" /> High Priority
                            </span>
                          )}
                          {notif.priority === 'normal' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-200">
                              <Sparkles className="w-3 h-3 text-emerald-600" /> Normal
                            </span>
                          )}
                          {notif.priority === 'info' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-900 border border-blue-200">
                              <Info className="w-3 h-3 text-blue-600" /> Info
                            </span>
                          )}

                          {/* Target Pill */}
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-[#EBE8E0] text-[#36453B]">
                            {notif.targetType === 'all'
                              ? '🌐 All Applicants'
                              : notif.targetType === 'specific'
                              ? `👤 ${notif.targetRecipient}`
                              : notif.targetType === 'category'
                              ? `🏷️ ${notif.targetRecipient}`
                              : `🏛️ ${notif.targetRecipient}`}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteNotification(notif.id)}
                          className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Retract / Delete Notification"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Content (Title) */}
                      <div>
                        <div className="text-[10px] uppercase font-bold text-[#8A908D] tracking-wider">
                          CONTENT
                        </div>
                        <h5 className="font-bold text-xs text-[#0A2540] leading-snug">
                          {notif.title}
                        </h5>
                      </div>

                      {/* Message Body */}
                      <div>
                        <div className="text-[10px] uppercase font-bold text-[#8A908D] tracking-wider">
                          MESSAGE BODY
                        </div>
                        <p className="text-[11px] text-slate-600 line-clamp-3 leading-relaxed">
                          {notif.message}
                        </p>
                      </div>

                      {notif.actionLabel && (
                        <div className="text-[10px] font-semibold text-[#467A63] flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" />
                          <span>Action: {notif.actionLabel}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-[#EBE8E0]/60 text-[10px] text-slate-500">
                        <span>Read: <strong>{notif.readBy.length}</strong> applicants</span>
                        <span>{new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: BENEFICIARY ACCOUNTS WITH TERMINATION OPTION */}
      {activeTab === 'applicants' && (
        <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#36453B]">Beneficiary Account Registry</h2>
              <p className="text-xs text-[#5A6B5F] mt-0.5">Manage registered applicants, view profiles, or terminate account access.</p>
            </div>
            <div className="text-xs text-[#5A6B5F]">
              Total Applicants: <strong>{registeredApplicants.length}</strong>
            </div>
          </div>
          
          {registeredApplicants.length > 0 ? (
            <div className="divide-y divide-[#EBE8E0]">
              {registeredApplicants.map((applicant: any, idx: number) => {
                const isBanned = isUserTerminated(applicant.email);
                const userSessionsList = sessions.filter(s => s.email?.toLowerCase() === applicant.email?.toLowerCase());
                const isUserOnlineNow = userSessionsList.some(isSessionActive);
                const totalUserDurationSec = userSessionsList.reduce((acc, s) => acc + calculateSessionDuration(s, tick), 0);

                return (
                  <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF9F6] px-3 rounded-xl transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-[#36453B]">{applicant.name || 'Applicant'}</h4>
                        {isBanned ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 border border-red-200 uppercase">
                            Terminated
                          </span>
                        ) : isUserOnlineNow ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 uppercase flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                            Online Now
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700 border border-gray-200 uppercase">
                            Offline
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-xs text-[#5A6B5F] font-mono">{applicant.email}</span>
                        <span className="text-xs font-semibold text-[#36453B] flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-[#EBE8E0]">
                          <Clock className={`w-3 h-3 ${isUserOnlineNow ? 'text-emerald-600 animate-pulse' : 'text-[#7A877E]'}`} />
                          <span>Duration on Site: {formatDuration(totalUserDurationSec)}</span>
                        </span>
                        {userSessionsList.length > 0 && !isUserOnlineNow && (
                          <span className="text-[10px] text-[#7A877E]">
                            Last seen: {formatDateTime(userSessionsList[0].lastHeartbeat)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {applicant.email?.trim().toLowerCase() !== 'tanmay123@gmail.com' && !isBanned && (
                        <button
                          onClick={() => {
                            setNotifTargetType('specific');
                            setNotifTargetRecipient(applicant.email);
                            setActiveTab('notifications');
                          }}
                          className="px-2.5 py-1.5 bg-[#FAF9F6] hover:bg-[#E87A3E] text-[#36453B] hover:text-white border border-[#DDD7CD] hover:border-[#E87A3E] rounded-lg text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-2xs flex items-center gap-1.5 group"
                          title={`Push direct notification to ${applicant.name || applicant.email}`}
                        >
                          <Megaphone className="w-3.5 h-3.5 text-[#E87A3E] group-hover:text-white transition-colors" />
                          <span>Push Notice</span>
                        </button>
                      )}
                      {applicant.email?.trim().toLowerCase() === 'tanmay123@gmail.com' ? (
                        <span className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" /> Super Admin
                        </span>
                      ) : isBanned ? (
                        <button
                          onClick={() => handleRestoreUser(applicant.email)}
                          className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300 rounded-lg text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs flex items-center gap-1.5"
                        >
                          <UserCheck className="w-3.5 h-3.5" /> Restore ID
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setSelectedUserToTerminate(applicant.email);
                            setTerminateReasonInput('');
                          }}
                          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 rounded-lg text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs flex items-center gap-1.5"
                        >
                          <UserX className="w-3.5 h-3.5" /> Terminate ID
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-sm text-[#5A6B5F]">
              <Users className="w-10 h-10 text-[#A3A8A4] mx-auto mb-2 opacity-50" />
              <p>No external applicant registrations in this session yet.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: Schemes Table */}
      {activeTab === 'schemes' && (
        <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs overflow-hidden">
          <div className="p-5 border-b border-[#EBE8E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#36453B]">Verified Government Schemes Database</h2>
              <p className="text-xs text-[#5A6B5F] mt-0.5">Ministry of Social Justice and Empowerment (MoSJE)</p>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-[#A3A8A4] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter schemes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-xs rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] text-[#36453B]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF9F6] text-[#5A6B5F] text-[11px] font-bold uppercase tracking-wider border-b border-[#EBE8E0]">
                <tr>
                  <th className="py-3.5 px-5">Scheme Name</th>
                  <th className="py-3.5 px-4">Issuing Agency</th>
                  <th className="py-3.5 px-4">Max Loan</th>
                  <th className="py-3.5 px-4">Interest Rate</th>
                  <th className="py-3.5 px-4">Allowed Categories</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBE8E0]">
                {filteredSchemes.map((scheme) => (
                  <tr key={scheme.id} className="hover:bg-[#FAF9F6]/70 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-bold text-[#36453B]">{scheme.name}</div>
                      <div className="text-xs text-[#8A908D]">{scheme.hindiName}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-[#F5F2EC] text-[#36453B] font-bold text-xs">
                        {scheme.issuingAgency}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#36453B]">
                      ₹{(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} L
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-[#467A63]">{scheme.financialTerms.interestRateStandard}% p.a.</span>
                      {scheme.financialTerms.interestRateConcessionalWomen && (
                        <div className="text-[10px] text-[#A85832]">({scheme.financialTerms.interestRateConcessionalWomen}% for Women)</div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1">
                        {scheme.eligibility.allowedCategories.map((c, i) => (
                          <span key={i} className="text-[10px] bg-[#F5F2EC] px-1.5 py-0.5 rounded text-[#5A6B5F]">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Channel Partners */}
      {activeTab === 'partners' && (
        <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs overflow-hidden space-y-6">
          <div className="p-5 border-b border-[#EBE8E0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Real-Time Partner Controller
                </span>
                <span className="text-xs text-[#8A908D]">
                  Showing {filteredPartners.length} of {dbPartners.length} centers
                </span>
              </div>
              <h2 className="text-xl font-serif font-bold text-[#36453B]">
                Channel Partner & Allocation Management
              </h2>
              <p className="text-xs text-[#5A6B5F] mt-0.5">
                Manage partner availability, tranche fund utilization, overdue restrictions, and synchronized applicant routing
              </p>
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Dataset Filter */}
              <div className="inline-flex rounded-xl p-1 bg-[#FAF9F6] border border-[#EBE8E0] text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setPartnerDatasetFilter('all')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    partnerDatasetFilter === 'all'
                      ? 'bg-[#36453B] text-white shadow-xs'
                      : 'text-[#5A6B5F] hover:text-[#36453B]'
                  }`}
                >
                  All ({dbPartners.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPartnerDatasetFilter('official')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    partnerDatasetFilter === 'official'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-[#5A6B5F] hover:text-emerald-700'
                  }`}
                >
                  Verified MoSJE (47)
                </button>
                <button
                  type="button"
                  onClick={() => setPartnerDatasetFilter('demo')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    partnerDatasetFilter === 'demo'
                      ? 'bg-purple-700 text-white shadow-xs'
                      : 'text-[#5A6B5F] hover:text-purple-700'
                  }`}
                >
                  Demo Fictional (20)
                </button>
              </div>

              {/* Status Filter */}
              <select
                value={partnerStatusFilter}
                onChange={(e) => setPartnerStatusFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] text-[#36453B] font-semibold cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="AVAILABLE">Available</option>
                <option value="PAUSED">Paused</option>
                <option value="EXHAUSTED">Exhausted (100%)</option>
                <option value="OVERDUE_BLOCKED">Overdue Blocked</option>
              </select>

              {/* State Filter */}
              <select
                value={partnerStateFilter}
                onChange={(e) => setPartnerStateFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] text-[#36453B] font-semibold cursor-pointer"
              >
                {uniqueStates.map(st => (
                  <option key={st} value={st}>{st === 'All' ? 'All States' : st}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Feedback banner if updated */}
          {partnerUpdateFeedback && (
            <div className="mx-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                {partnerUpdateFeedback}
              </span>
              <button 
                onClick={() => setPartnerUpdateFeedback('')} 
                className="text-emerald-700 hover:text-emerald-900 underline text-[11px] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Partners Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5 pt-0">
            {filteredPartners.map((partner) => {
              const statusVal = partner.status || 'AVAILABLE';
              const isBlocked = statusVal === 'PAUSED' || statusVal === 'EXHAUSTED' || partner.overdueBlocked || partner.fundUtilization === 100;
              return (
                <div 
                  key={partner.id} 
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                    partner.isDemo
                      ? 'bg-purple-50/30 border-purple-200 hover:border-purple-400'
                      : 'bg-[#FAF9F6] border-[#EBE8E0] hover:border-[#36453B] hover:bg-white'
                  } hover:shadow-md`}
                >
                  <div>
                    {/* Header tags */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#EBE8E0] text-[#E87A3E] uppercase">
                          {partner.type.toUpperCase()}
                        </span>
                        {partner.isDemo ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-700 border border-purple-200">
                            Fictional Demo
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                            Verified MoSJE
                          </span>
                        )}
                      </div>

                      {/* Status pill */}
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        statusVal === 'AVAILABLE' && !isBlocked
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : statusVal === 'PAUSED'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}>
                        {statusVal}
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-base text-[#36453B] mb-1 leading-tight">
                      {partner.name}
                    </h4>
                    {partner.nameHi && (
                      <p className="text-xs text-[#8A908D] mb-2">{partner.nameHi}</p>
                    )}

                    <p className="text-xs text-[#5A6B5F] flex items-center gap-1 mb-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#A85832]" />
                      <span>{partner.district || partner.city}, {partner.state}</span>
                    </p>

                    {/* Utilization & Overdue metrics */}
                    <div className="bg-white/80 p-3 rounded-xl border border-[#EBE8E0] space-y-2 text-xs mb-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8A908D]">Fund Utilization:</span>
                        <span className="font-bold text-[#36453B]">
                          {partner.fundUtilization !== undefined ? `${partner.fundUtilization}%` : 'Standard'}
                        </span>
                      </div>
                      {partner.fundUtilization !== undefined && (
                        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              partner.fundUtilization >= 100 
                                ? 'bg-red-500' 
                                : partner.fundUtilization >= 80 
                                ? 'bg-amber-500' 
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${Math.min(100, partner.fundUtilization)}%` }}
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#EBE8E0]">
                        <span className="text-[#8A908D]">Overdue Restriction:</span>
                        <span className={`font-bold ${partner.overdueBlocked ? 'text-red-600' : 'text-emerald-700'}`}>
                          {partner.overdueBlocked ? 'Blocked' : 'None'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="pt-3 border-t border-[#EBE8E0] flex items-center justify-between gap-2">
                    <div className="text-[11px] text-[#8A908D] truncate">
                      Officer: <strong className="text-[#36453B]">{partner.nodalOfficer || 'Nodal Desk'}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPartner(partner);
                        setEditStatus(partner.status || 'AVAILABLE');
                        setEditFundUtilization(partner.fundUtilization ?? 0);
                        setEditOverdueBlocked(Boolean(partner.overdueBlocked));
                      }}
                      className="px-3 py-1.5 bg-white hover:bg-[#36453B] text-[#36453B] hover:text-white border border-[#EBE8E0] hover:border-[#36453B] rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs shrink-0"
                    >
                      Configure
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* EMERGENCY CONTACTS & GOVERNMENT OFFICIALS ROSTER */}
      {activeTab === 'emergency' && (
        <div className="space-y-6">
          {/* Header Card */}
          <div className="bg-gradient-to-r from-red-50 via-white to-amber-50 rounded-2xl border border-red-200 p-6 shadow-xs relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-200">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Central Ministry & State Nodal Roster</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#36453B]">
                  Official Emergency Contacts & Escalation Desks
                </h3>
                <p className="text-xs sm:text-sm text-[#5A6B5F] max-w-3xl leading-relaxed">
                  Direct official escalation lines, central grievance desks, and state nodal directors under MoSJE, MSME Champions, RBI Ombudsman, and Apex Corporations across India.
                </p>
              </div>

              {/* Summary Badges */}
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/90 border border-red-200 rounded-xl px-4 py-2.5 shadow-xs text-center min-w-[110px]">
                  <div className="text-xl font-mono font-bold text-red-600">
                    {EMERGENCY_CONTACTS.filter(c => c.tier === 'sos_helpline').length}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-[#5A6B5F]">24x7 Helplines</div>
                </div>
                <div className="bg-white/90 border border-emerald-200 rounded-xl px-4 py-2.5 shadow-xs text-center min-w-[110px]">
                  <div className="text-xl font-mono font-bold text-emerald-700">
                    {EMERGENCY_CONTACTS.filter(c => c.tier === 'national_apex').length}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-[#5A6B5F]">Apex Desks</div>
                </div>
                <div className="bg-white/90 border border-blue-200 rounded-xl px-4 py-2.5 shadow-xs text-center min-w-[110px]">
                  <div className="text-xl font-mono font-bold text-blue-700">
                    {EMERGENCY_CONTACTS.filter(c => c.tier === 'state_nodal' || c.tier === 'district_grievance').length}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-[#5A6B5F]">State/Dist SCAs</div>
                </div>
              </div>
            </div>
          </div>

          {/* Broadcast notification feedback banner */}
          {broadcastOfficialToast && (
            <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-4 flex items-center justify-between text-xs text-emerald-900 shadow-xs animate-fadeIn">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">{broadcastOfficialToast}</span>
              </div>
              <button 
                type="button" 
                onClick={() => setBroadcastOfficialToast(null)} 
                className="text-emerald-700 hover:text-emerald-900 font-bold ml-4 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {/* Search and Filters Bar */}
          <div className="bg-white rounded-2xl border border-[#EBE8E0] p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#A3A8A4] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={emergencySearchQuery}
                  onChange={(e) => setEmergencySearchQuery(e.target.value)}
                  placeholder="Search by official designation, officer name, ministry, state, phone..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B]/20"
                />
                {emergencySearchQuery && (
                  <button
                    onClick={() => setEmergencySearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* State Filter */}
              <div className="w-full md:w-64">
                <select
                  value={emergencyStateFilter}
                  onChange={(e) => setEmergencyStateFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] text-xs sm:text-sm font-medium text-[#36453B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B]/20 cursor-pointer"
                >
                  <option value="All">All Jurisdictions (National + States)</option>
                  <option value="National">Central / National Helplines Only</option>
                  <optgroup label="28 Indian States & UTs">
                    {ALL_28_INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            </div>

            {/* Tier Filters */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F0EFE9]">
              {[
                { id: 'all', label: `All Officials (${EMERGENCY_CONTACTS.length})` },
                { id: 'sos_helpline', label: '🚨 24x7 SOS Helplines' },
                { id: 'national_apex', label: '🏛️ Central Apex Corporations' },
                { id: 'state_nodal', label: '📍 State Nodal SCAs' },
                { id: 'district_grievance', label: '🏢 District Desks' },
              ].map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setEmergencyTierFilter(tier.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    emergencyTierFilter === tier.id
                      ? 'bg-[#36453B] text-white shadow-xs'
                      : 'bg-[#FAF9F6] text-[#5A6B5F] hover:bg-[#EBE8E0] border border-[#EBE8E0]'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* Official Contacts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EMERGENCY_CONTACTS
              .filter((contact) => {
                if (emergencyTierFilter !== 'all' && contact.tier !== emergencyTierFilter) {
                  return false;
                }
                if (emergencyStateFilter !== 'All') {
                  if (contact.state && contact.state !== emergencyStateFilter && contact.state !== 'National') {
                    return false;
                  }
                }
                if (emergencySearchQuery.trim()) {
                  const q = emergencySearchQuery.toLowerCase();
                  const matchesName = contact.name.toLowerCase().includes(q);
                  const matchesDesig = contact.designation.toLowerCase().includes(q);
                  const matchesDept = contact.department.toLowerCase().includes(q);
                  const matchesPhone = contact.phone.toLowerCase().includes(q);
                  const matchesEmail = contact.email.toLowerCase().includes(q);
                  const matchesState = (contact.state || '').toLowerCase().includes(q);
                  const matchesDistrict = (contact.district || '').toLowerCase().includes(q);
                  const matchesScope = contact.escalationScope.toLowerCase().includes(q);
                  if (!matchesName && !matchesDesig && !matchesDept && !matchesPhone && !matchesEmail && !matchesState && !matchesDistrict && !matchesScope) {
                    return false;
                  }
                }
                return true;
              })
              .map((contact) => (
                <div
                  key={contact.id}
                  className={`rounded-2xl p-5 border transition-all flex flex-col justify-between shadow-xs hover:shadow-md ${
                    contact.tier === 'sos_helpline'
                      ? 'bg-red-50/30 border-red-200 hover:border-red-300'
                      : contact.tier === 'national_apex'
                      ? 'bg-emerald-50/20 border-emerald-200 hover:border-emerald-300'
                      : 'bg-white border-[#EBE8E0] hover:border-[#CAD6CF]'
                  }`}
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3">
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          contact.tier === 'sos_helpline'
                            ? 'bg-red-100 text-red-700 border border-red-200'
                            : contact.tier === 'national_apex'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : contact.tier === 'state_nodal'
                            ? 'bg-blue-100 text-blue-800 border border-blue-200'
                            : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {contact.tier === 'sos_helpline'
                          ? '24x7 Helpline'
                          : contact.tier === 'national_apex'
                          ? 'Central Apex'
                          : contact.tier === 'state_nodal'
                          ? 'State Nodal'
                          : 'District Grievance'}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {contact.state || 'National'}
                      </span>
                    </div>

                    {/* Designation & Officer */}
                    <h4 className="font-bold text-sm text-[#0A2540] leading-snug mb-1">
                      {contact.designation}
                    </h4>
                    <p className="text-xs font-semibold text-[#467A63] mb-1">
                      {contact.department}
                    </p>
                    {contact.name && (
                      <p className="text-xs text-[#556358] mb-3">
                        Officer: <span className="font-medium text-[#36453B]">{contact.name}</span>
                      </p>
                    )}

                    {/* Operational Details */}
                    <div className="space-y-1.5 text-xs text-[#556358] mb-4 bg-[#FAF9F6] p-3 rounded-xl border border-[#EBE8E0]/70">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-500">Escalation Badge:</span>
                        <span className="font-bold text-[11px] text-[#36453B]">{contact.priorityBadge || 'Official SCA Nodal'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-500">Availability:</span>
                        <span className="font-bold text-[11px] text-[#36453B]">{contact.operatingHours}</span>
                      </div>
                      <div className="text-[11px] text-[#556358] pt-1 border-t border-[#EBE8E0]">
                        <span className="font-semibold text-gray-600">Scope:</span> {contact.escalationScope}
                      </div>
                    </div>

                    {/* Direct Contact Links */}
                    <div className="space-y-2 mb-4 text-xs">
                      <div className="flex items-center gap-2">
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <a
                          href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                          className="font-mono font-bold text-emerald-700 hover:underline"
                        >
                          {contact.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <a
                          href={`mailto:${contact.email}`}
                          className="font-mono text-blue-700 hover:underline truncate max-w-[200px]"
                          title={contact.email}
                        >
                          {contact.email}
                        </a>
                      </div>
                      {contact.officeAddress && (
                        <div className="flex items-start gap-2 text-[11px] text-gray-500">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{contact.officeAddress}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-3 border-t border-[#EBE8E0] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const copyText = `${contact.designation}\n${contact.name ? contact.name + '\n' : ''}${contact.department}\nPhone: ${contact.phone}\nEmail: ${contact.email}${contact.officeAddress ? '\nAddress: ' + contact.officeAddress : ''}`;
                        navigator.clipboard.writeText(copyText);
                        setCopiedContactId(contact.id);
                        setTimeout(() => setCopiedContactId(null), 2500);
                      }}
                      className="flex-1 py-1.5 px-2 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-2xs"
                      title="Copy phone, email, and address to clipboard"
                    >
                      {copiedContactId === contact.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-gray-500" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const newNotif = pushNotification({
                          title: `Official Desk: ${contact.designation}`,
                          message: `Official Government Contact for ${contact.state || 'National'}: ${contact.name ? contact.name + ' - ' : ''}${contact.department}. Helpline: ${contact.phone}, Email: ${contact.email}. Scope: ${contact.escalationScope.substring(0, 100)}...`,
                          priority: contact.tier === 'sos_helpline' ? 'urgent' : 'high',
                          category: 'policy_notice',
                          targetType: contact.state && contact.state !== 'National' ? 'state' : 'all',
                          targetRecipient: contact.state && contact.state !== 'National' ? contact.state : undefined,
                          actionView: 'emergency-contacts',
                          actionLabel: 'View Emergency Contacts Directory',
                          sentBy: adminEmail
                        });
                        setNotifications(getAllNotifications());
                        setBroadcastOfficialToast(`Broadcasted ${contact.designation} notice to applicants!`);
                        window.dispatchEvent(new CustomEvent('arthsetu_notification_pushed', { detail: newNotif }));
                      }}
                      className="py-1.5 px-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-2xs"
                      title="Broadcast official contact notice to registered applicants"
                    >
                      <Megaphone className="w-3.5 h-3.5" />
                      <span>Broadcast</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ADMIN PARTNER EDIT MODAL */}
      {editingPartner && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white border border-[#EBE8E0] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between gap-3 border-b border-[#EBE8E0] pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Authorized Admin Override
                </span>
                <h3 className="text-xl font-serif font-bold text-[#36453B] mt-1">
                  Configure Partner Status & Allocation
                </h3>
                <p className="text-xs text-[#5A6B5F]">
                  Target: <strong>{editingPartner.name}</strong> ({editingPartner.state})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPartner(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Status Select */}
              <div>
                <label className="block font-bold text-[#36453B] mb-1.5 uppercase tracking-wider text-[11px]">
                  Availability Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-semibold text-[#0A2540] bg-white cursor-pointer"
                >
                  <option value="AVAILABLE">AVAILABLE — Live and accepting loan applications</option>
                  <option value="PAUSED">PAUSED — Temporarily suspended for administrative audit</option>
                  <option value="EXHAUSTED">EXHAUSTED — Allocated tranche 100% utilized</option>
                  <option value="OVERDUE_BLOCKED">OVERDUE_BLOCKED — Suspended due to overdue portfolio</option>
                  <option value="UNKNOWN">UNKNOWN — Awaiting verification</option>
                </select>
                <p className="text-[11px] text-slate-500 mt-1">
                  Paused or blocked partners are automatically deprioritized to tier 0 in applicant routing.
                </p>
              </div>

              {/* Fund Utilization Slider / Number */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-[#36453B] uppercase tracking-wider text-[11px]">
                    Tranche Fund Utilization (%)
                  </label>
                  <span className="font-mono font-extrabold text-sm text-[#0A2540]">
                    {editFundUtilization}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={editFundUtilization}
                  onChange={(e) => setEditFundUtilization(Number(e.target.value))}
                  className="w-full accent-[#E87A3E] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                  <span>0% (Full Capacity)</span>
                  <span>50%</span>
                  <span>100% (Exhausted / Blocked)</span>
                </div>
              </div>

              {/* Overdue Blocked Toggle */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#36453B] text-xs">Overdue Portfolio Restriction</div>
                  <div className="text-[11px] text-slate-500">Block sanctions if agency has overdue defaults</div>
                </div>
                <input
                  type="checkbox"
                  checked={editOverdueBlocked}
                  onChange={(e) => setEditOverdueBlocked(e.target.checked)}
                  className="w-4 h-4 accent-red-600 rounded cursor-pointer"
                />
              </div>

              {/* Notice */}
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                Changes will immediately persist to the server database and synchronize live applicant geographic routing without requiring a server reboot.
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EBE8E0]">
              <button
                type="button"
                onClick={() => setEditingPartner(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isUpdatingPartner}
                onClick={async () => {
                  if (!editingPartner) return;
                  setIsUpdatingPartner(true);
                  try {
                    const res = await updatePartnerOnApi(
                      editingPartner.id,
                      {
                        status: editStatus as any,
                        fundUtilization: editFundUtilization,
                        overdueBlocked: editOverdueBlocked
                      },
                      adminEmail
                    );

                    if (res.success && res.partner) {
                      // Update local state
                      setDbPartners(prev => prev.map(p => p.id === editingPartner.id ? res.partner! : p));
                      setPartnerUpdateFeedback(`Successfully updated ${editingPartner.name} to status "${editStatus}"!`);
                      setEditingPartner(null);
                    } else {
                      alert(res.error || 'Failed to update partner');
                    }
                  } catch (e: any) {
                    alert(e.message || 'Update failed');
                  } finally {
                    setIsUpdatingPartner(false);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#36453B] hover:bg-[#28352D] text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                {isUpdatingPartner ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Syncing...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply & Sync to Live Routing</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DANGER ZONE / CENTRAL KILL SWITCH CARD */}
      <div className="bg-red-50/70 border-2 border-red-200 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase tracking-widest mb-2">
              <AlertTriangle className="w-4 h-4" /> Danger Zone • Central Emergency Controls
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#36453B]">
              Emergency Website Termination (Kill Switch)
            </h3>
            <p className="text-sm text-[#5A6B5F] mt-1 max-w-2xl leading-relaxed">
              Instantly terminate public access across the entire website. All active onboarding, matching, and chatbot services will be suspended under MoSJE Central Emergency Lockdown. Can be restored anytime with your Master Admin password.
            </p>
          </div>

          <div className="shrink-0">
            {lockdownState.isLocked ? (
              <button
                onClick={handleLiftKillSwitch}
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all hover:scale-105 cursor-pointer shadow-md flex items-center gap-2"
              >
                <Unlock className="w-4 h-4" /> Restore Website Operations
              </button>
            ) : (
              <button
                onClick={() => setShowKillSwitchModal(true)}
                className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all hover:scale-105 cursor-pointer shadow-md flex items-center gap-2"
              >
                <AlertOctagon className="w-4 h-4" /> Terminate Entire Website
              </button>
            )}
          </div>
        </div>
      </div>

      {/* TERMINATE USER CONFIRMATION MODAL */}
      {selectedUserToTerminate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white border border-[#EBE8E0] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-red-50 text-red-600 border border-red-100">
                <UserX className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#36453B]">Terminate User Account / ID</h3>
                <p className="text-xs text-[#5A6B5F]">Instantly kill session and revoke portal access</p>
              </div>
            </div>

            <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-xl p-3.5 mb-4 text-xs">
              <div className="text-[#5A6B5F]">Target User ID / Email:</div>
              <div className="font-mono font-bold text-red-600 text-sm mt-0.5">
                {selectedUserToTerminate}
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-bold text-[#36453B] mb-1.5">
                Termination Reason (Optional):
              </label>
              <input
                type="text"
                value={terminateReasonInput}
                onChange={(e) => setTerminateReasonInput(e.target.value)}
                placeholder="e.g. Policy violation or suspicious activity"
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#EBE8E0] focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedUserToTerminate(null)}
                className="px-4 py-2 rounded-xl border border-[#EBE8E0] text-xs font-bold text-[#5A6B5F] hover:bg-[#F5F2EC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleTerminateSubmit(selectedUserToTerminate)}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
              >
                Confirm Termination
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TERMINATE ACTIVE SESSION ID MODAL */}
      {showTerminateSessionModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white border border-[#EBE8E0] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-red-50 text-red-600 border border-red-100">
                <UserX className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#36453B]">Terminate Active Session ID</h3>
                <p className="text-xs text-[#5A6B5F]">Revoke session credentials immediately</p>
              </div>
            </div>

            <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-xl p-3.5 mb-4 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#5A6B5F]">Logged In User:</span>
                <span className="font-bold text-[#36453B]">{adminEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6B5F]">Session ID:</span>
                <span className="font-mono font-bold text-red-600">{currentSession.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6B5F]">Duration of Login:</span>
                <span className="font-mono font-bold text-emerald-700">{formatDuration(liveAdminDurationSec)}</span>
              </div>
            </div>

            <p className="text-xs text-[#5A6B5F] mb-5 leading-relaxed">
              Terminating this session will mark it as terminated in the Supabase primary database, clear the active connection, and immediately sign you out.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowTerminateSessionModal(false)}
                className="px-4 py-2 rounded-xl border border-[#EBE8E0] text-xs font-bold text-[#5A6B5F] hover:bg-[#F5F2EC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  terminateSessionById(currentSession.id, 'Session terminated from Admin Console');
                  setShowTerminateSessionModal(false);
                  onLogout();
                }}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
              >
                <UserX className="w-4 h-4" /> Terminate Session ID Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TERMINATE ENTIRE WEBSITE CONFIRMATION MODAL */}
      {showKillSwitchModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white border border-red-300 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3.5 rounded-2xl bg-red-100 text-red-600">
                <AlertOctagon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-600">Confirm Website Kill Switch</h3>
                <p className="text-xs text-[#5A6B5F]">This action shuts down public access immediately</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-xs text-red-900 mb-5 leading-relaxed">
              <strong className="block mb-1 font-bold">⚠️ Warning: Complete Site Lockdown</strong>
              Enabling this will immediately lock out all applicants, entrepreneurs, and visitors across all active browser windows. Only you will be able to restore it using the master key.
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-[#36453B] mb-1">
                  Reason for Emergency Shutdown:
                </label>
                <input
                  type="text"
                  value={killSwitchReason}
                  onChange={(e) => setKillSwitchReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#EBE8E0] focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#36453B] mb-1">
                  Type <span className="font-mono text-red-600 font-extrabold">TERMINATE</span> to authorize shutdown:
                </label>
                <input
                  type="text"
                  value={killSwitchConfirmText}
                  onChange={(e) => setKillSwitchConfirmText(e.target.value)}
                  placeholder="TERMINATE"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-red-300 bg-red-50/40 text-red-700 font-mono font-bold focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowKillSwitchModal(false);
                  setKillSwitchConfirmText('');
                }}
                className="px-4 py-2.5 rounded-xl border border-[#EBE8E0] text-xs font-bold text-[#5A6B5F] hover:bg-[#F5F2EC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTriggerKillSwitch}
                disabled={killSwitchConfirmText.trim().toUpperCase() !== 'TERMINATE'}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold transition-all cursor-pointer shadow-md flex items-center gap-1.5"
              >
                <AlertOctagon className="w-4 h-4" /> Authorize Lockdown
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
