export type NotificationPriority = 'urgent' | 'high' | 'normal' | 'info';
export type NotificationCategory = 'scheme_alert' | 'document_request' | 'loan_update' | 'policy_notice' | 'custom';
export type NotificationTargetType = 'all' | 'specific' | 'category' | 'state';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  targetType: NotificationTargetType;
  targetRecipient?: string; // specific email, or category (e.g. 'SC'), or state (e.g. 'Delhi')
  targetRecipientName?: string;
  actionView?: 'schemes-directory' | 'channel-partners' | 'finance-lounge' | 'scheme-recommendations' | 'emergency-contacts';
  actionLabel?: string;
  sentBy: string; // admin email
  createdAt: string; // ISO timestamp
  readBy: string[]; // array of emails of applicants who marked this read
}

const STORAGE_KEY = 'arthsetu_notifications';

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-pmegp-2026',
    title: 'PMEGP 35% Capital Subsidy Tranche Open',
    message: 'Ministry of MSME has released the special Q3 subsidy allocations for SC/ST and women entrepreneurs. Concessional margin money up to 35% available.',
    category: 'scheme_alert',
    priority: 'high',
    targetType: 'all',
    actionView: 'schemes-directory',
    actionLabel: 'Explore PMEGP Details',
    sentBy: 'admin@mosje.gov.in',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    readBy: []
  },
  {
    id: 'notif-mosje-concession',
    title: 'MoSJE Concessional Credit Verification Portal Live',
    message: 'State Channelizing Agencies (NSFDC, NBCFDC, NSKFDC) have activated fast-track desk verification for applicants with verified digital caste credentials.',
    category: 'policy_notice',
    priority: 'normal',
    targetType: 'all',
    actionView: 'channel-partners',
    actionLabel: 'Locate Channel Partner Desk',
    sentBy: 'central.admin@arthsetu.gov.in',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    readBy: []
  }
];

export function getAllNotifications(): AppNotification[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_NOTIFICATIONS;
    return parsed;
  } catch (err) {
    console.warn('Error reading arthsetu_notifications from localStorage:', err);
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveNotifications(notifications: AppNotification[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    window.dispatchEvent(new CustomEvent('arthsetu_notification_updated', { detail: { count: notifications.length } }));
  } catch (err) {
    console.error('Failed to save notifications to localStorage:', err);
  }
}

export function pushNotification(data: {
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  targetType: NotificationTargetType;
  targetRecipient?: string;
  targetRecipientName?: string;
  actionView?: 'schemes-directory' | 'channel-partners' | 'finance-lounge' | 'scheme-recommendations' | 'emergency-contacts';
  actionLabel?: string;
  sentBy: string;
}): AppNotification {
  const currentList = getAllNotifications();
  
  const newNotif: AppNotification = {
    id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: data.title.trim(),
    message: data.message.trim(),
    category: data.category,
    priority: data.priority,
    targetType: data.targetType,
    targetRecipient: data.targetRecipient?.trim().toLowerCase(),
    targetRecipientName: data.targetRecipientName?.trim(),
    actionView: data.actionView,
    actionLabel: data.actionLabel?.trim(),
    sentBy: data.sentBy || 'Admin',
    createdAt: new Date().toISOString(),
    readBy: []
  };

  const updated = [newNotif, ...currentList];
  saveNotifications(updated);

  // Dispatch live real-time push event for active sessions
  window.dispatchEvent(new CustomEvent('arthsetu_notification_pushed', { detail: newNotif }));

  return newNotif;
}

export function deleteNotification(id: string): void {
  const currentList = getAllNotifications();
  const updated = currentList.filter(n => n.id !== id);
  saveNotifications(updated);
}

export function doesNotificationMatchApplicant(
  notif: AppNotification,
  email: string,
  category?: string,
  state?: string
): boolean {
  if (notif.targetType === 'all') return true;

  const normalizedEmail = email.trim().toLowerCase();

  if (notif.targetType === 'specific') {
    return notif.targetRecipient?.toLowerCase() === normalizedEmail;
  }

  if (notif.targetType === 'category' && category) {
    return notif.targetRecipient?.toLowerCase() === category.trim().toLowerCase();
  }

  if (notif.targetType === 'state' && state) {
    return notif.targetRecipient?.toLowerCase() === state.trim().toLowerCase();
  }

  return false;
}

export function getNotificationsForApplicant(
  email: string,
  category?: string,
  state?: string
): AppNotification[] {
  if (!email) return [];
  const all = getAllNotifications();
  return all.filter(n => doesNotificationMatchApplicant(n, email, category, state));
}

export function markNotificationAsRead(id: string, email: string): void {
  if (!email) return;
  const normalizedEmail = email.trim().toLowerCase();
  const all = getAllNotifications();
  let modified = false;

  const updated = all.map(n => {
    if (n.id === id) {
      if (!n.readBy.includes(normalizedEmail)) {
        modified = true;
        return { ...n, readBy: [...n.readBy, normalizedEmail] };
      }
    }
    return n;
  });

  if (modified) {
    saveNotifications(updated);
  }
}

export function markAllNotificationsAsRead(
  email: string,
  category?: string,
  state?: string
): void {
  if (!email) return;
  const normalizedEmail = email.trim().toLowerCase();
  const all = getAllNotifications();
  let modified = false;

  const updated = all.map(n => {
    if (doesNotificationMatchApplicant(n, email, category, state)) {
      if (!n.readBy.includes(normalizedEmail)) {
        modified = true;
        return { ...n, readBy: [...n.readBy, normalizedEmail] };
      }
    }
    return n;
  });

  if (modified) {
    saveNotifications(updated);
  }
}

export function getApplicantUnreadCount(
  email: string,
  category?: string,
  state?: string
): number {
  if (!email) return 0;
  const matching = getNotificationsForApplicant(email, category, state);
  const normalizedEmail = email.trim().toLowerCase();
  return matching.filter(n => !n.readBy.includes(normalizedEmail)).length;
}

export const getUnreadNotificationsCount = getApplicantUnreadCount;

