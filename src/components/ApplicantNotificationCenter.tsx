import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  X, 
  CheckCheck, 
  Check, 
  ExternalLink, 
  Sparkles, 
  AlertTriangle, 
  Info, 
  FileText, 
  ShieldAlert, 
  Compass, 
  MapPin, 
  Landmark,
  Clock,
  Radio
} from 'lucide-react';
import { 
  AppNotification, 
  getNotificationsForApplicant, 
  markNotificationAsRead, 
  markAllNotificationsAsRead 
} from '../utils/notificationManager';

interface ApplicantNotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  applicantEmail: string;
  applicantCategory?: string;
  applicantState?: string;
  onNavigateView: (view: 'schemes-directory' | 'channel-partners' | 'finance-lounge' | 'scheme-recommendations' | 'emergency-contacts') => void;
}

export const ApplicantNotificationCenter: React.FC<ApplicantNotificationCenterProps> = ({
  isOpen,
  onClose,
  applicantEmail,
  applicantCategory,
  applicantState,
  onNavigateView
}) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const refreshNotifications = () => {
    if (!applicantEmail) return;
    const list = getNotificationsForApplicant(applicantEmail, applicantCategory, applicantState);
    setNotifications(list);
  };

  useEffect(() => {
    if (isOpen) {
      refreshNotifications();
    }
  }, [isOpen, applicantEmail, applicantCategory, applicantState]);

  useEffect(() => {
    const handleUpdate = () => refreshNotifications();
    window.addEventListener('arthsetu_notification_pushed', handleUpdate);
    window.addEventListener('arthsetu_notification_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('arthsetu_notification_pushed', handleUpdate);
      window.removeEventListener('arthsetu_notification_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [applicantEmail, applicantCategory, applicantState]);

  if (!isOpen) return null;

  const normalizedEmail = applicantEmail.trim().toLowerCase();
  const unreadCount = notifications.filter(n => !n.readBy.includes(normalizedEmail)).length;

  const filteredList = filter === 'unread'
    ? notifications.filter(n => !n.readBy.includes(normalizedEmail))
    : notifications;

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead(applicantEmail, applicantCategory, applicantState);
    refreshNotifications();
  };

  const handleMarkSingleRead = (id: string) => {
    markNotificationAsRead(id, applicantEmail);
    refreshNotifications();
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 border border-red-200 uppercase tracking-wider">
            <ShieldAlert className="w-3 h-3" /> Urgent
          </span>
        );
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200 uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3" /> Priority
          </span>
        );
      case 'normal':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
            <Sparkles className="w-3 h-3" /> Update
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 border border-blue-200 uppercase tracking-wider">
            <Info className="w-3 h-3" /> Info
          </span>
        );
    }
  };

  const formatRelativeTime = (isoString: string) => {
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const mins = Math.floor(diffMs / 60000);
      if (mins < 1) return 'Just now';
      if (mins < 60) return `${mins}m ago`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return `${hours}h ago`;
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    } catch {
      return 'Recently';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'scheme_alert':
        return <Compass className="w-4 h-4 text-[#E87A3E]" />;
      case 'loan_update':
        return <Landmark className="w-4 h-4 text-emerald-600" />;
      case 'document_request':
        return <FileText className="w-4 h-4 text-amber-600" />;
      default:
        return <Radio className="w-4 h-4 text-[#36453B]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-fadeIn">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#EBE8E0] z-10 animate-slideLeft">
        {/* Header */}
        <div className="p-5 border-b border-[#EBE8E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#36453B] text-white flex items-center justify-center shadow-xs">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#36453B] flex items-center gap-2">
                <span>Official Notifications</span>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#E87A3E] text-white">
                    {unreadCount} new
                  </span>
                )}
              </h3>
              <p className="text-[11px] text-[#7A877E] font-medium">
                Admin alerts, subsidy notices & verification updates
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#556358] hover:text-[#36453B] flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Controls & Mark All Read */}
        <div className="px-5 py-3 border-b border-[#EBE8E0] bg-white flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 p-1 bg-[#F5F2EC] rounded-xl border border-[#EBE8E0]">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#36453B] shadow-2xs'
                  : 'text-[#7A877E] hover:text-[#36453B]'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                filter === 'unread'
                  ? 'bg-white text-[#36453B] shadow-2xs'
                  : 'text-[#7A877E] hover:text-[#36453B]'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#467A63] hover:text-[#36614E] transition-colors cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all read</span>
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredList.length === 0 ? (
            <div className="py-16 text-center text-[#7A877E]">
              <div className="w-14 h-14 rounded-full bg-[#F5F2EC] flex items-center justify-center mx-auto mb-3 text-[#A3A8A4]">
                <Bell className="w-6 h-6 opacity-60" />
              </div>
              <h4 className="font-serif font-bold text-[#36453B] text-base mb-1">
                {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
              </h4>
              <p className="text-xs max-w-xs mx-auto">
                {filter === 'unread'
                  ? 'You have reviewed all official alerts. Switch to "All" to view past notices.'
                  : 'Official government notifications from central administration will appear here.'}
              </p>
            </div>
          ) : (
            filteredList.map((notif) => {
              const isRead = notif.readBy.includes(normalizedEmail);
              return (
                <div
                  key={notif.id}
                  className={`p-4 rounded-2xl border transition-all duration-200 relative group ${
                    isRead
                      ? 'bg-white border-[#EBE8E0] hover:border-[#CAD6CF]'
                      : 'bg-gradient-to-r from-[#FFFDF9] via-[#FAF6ED] to-[#FFF9EE] border-orange-200 hover:border-orange-300 shadow-xs ring-1 ring-orange-200/50'
                  }`}
                >
                  {/* Top Badges row */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <div className="p-1 rounded-lg bg-white border border-[#EBE8E0]">
                        {getCategoryIcon(notif.category)}
                      </div>
                      {getPriorityBadge(notif.priority)}
                      {!isRead && (
                        <span className="w-2 h-2 rounded-full bg-[#E87A3E] animate-ping" />
                      )}
                    </div>
                    <span className="text-[10px] font-medium text-[#7A877E] flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(notif.createdAt)}
                    </span>
                  </div>

                  {/* Notification Content */}
                  <h4 className={`text-sm font-bold leading-snug mb-1 ${isRead ? 'text-[#36453B]' : 'text-[#0A2540]'}`}>
                    {notif.title}
                  </h4>
                  <p className="text-xs text-[#5A6B5F] leading-relaxed mb-3">
                    {notif.message}
                  </p>

                  {/* Actions Row */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EBE8E0]/70">
                    <div className="text-[10px] font-mono text-[#7A877E] truncate">
                      From: {notif.sentBy}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!isRead && (
                        <button
                          onClick={() => handleMarkSingleRead(notif.id)}
                          className="px-2 py-1 rounded-lg bg-white border border-[#EBE8E0] hover:border-[#467A63] text-[#467A63] hover:text-[#36614E] text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                          title="Mark as read"
                        >
                          <Check className="w-3 h-3" />
                          <span>Read</span>
                        </button>
                      )}

                      {notif.actionView && (
                        <button
                          onClick={() => {
                            if (!isRead) handleMarkSingleRead(notif.id);
                            onNavigateView(notif.actionView!);
                            onClose();
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#36453B] hover:bg-[#28352D] text-white text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs hover:scale-105"
                        >
                          <span>{notif.actionLabel || 'View'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[#EBE8E0] bg-[#FAF9F6] text-center text-[10px] text-[#7A877E]">
          MoSJE Verified Notification Dispatch Service
        </div>
      </div>
    </div>
  );
};
