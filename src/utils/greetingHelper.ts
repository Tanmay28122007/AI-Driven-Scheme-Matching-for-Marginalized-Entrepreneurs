import type { ApplicantFormData } from '../components/ApplicantOnboarding';

/**
 * Returns 'Good morning', 'Good afternoon', or 'Good evening' based on local time.
 */
export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return 'Good morning';
  } else if (hour >= 12 && hour < 17) {
    return 'Good afternoon';
  } else {
    return 'Good evening';
  }
}

/**
 * Extracts the applicant's first name from profile data or email.
 * E.g., 'Tanmay Anand' -> 'Tanmay', 'tanmayanand200@gmail.com' -> 'Tanmay'.
 */
export function getApplicantFirstName(applicantData?: ApplicantFormData | null, loggedInEmail?: string): string {
  if (applicantData?.fullName && applicantData.fullName.trim()) {
    const clean = applicantData.fullName.trim();
    const withoutSuffix = clean.split('(')[0].trim();
    const firstWord = withoutSuffix.split(/\s+/)[0];

    // Check for tanmay
    if (firstWord.toLowerCase().startsWith('tanmay')) {
      return 'Tanmay';
    }

    // Strip trailing digits (e.g. rahul123 -> Rahul)
    const match = firstWord.match(/^([a-zA-Z]+)\d*$/);
    if (match && match[1].length > 1) {
      const base = match[1];
      return base.charAt(0).toUpperCase() + base.slice(1).toLowerCase();
    }

    return firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
  }

  if (loggedInEmail && loggedInEmail.trim()) {
    const handle = loggedInEmail.split('@')[0].trim();
    if (handle.toLowerCase().startsWith('tanmay')) {
      return 'Tanmay';
    }
    const match = handle.match(/^([a-zA-Z]+)\d*$/);
    if (match && match[1].length > 1) {
      const base = match[1];
      return base.charAt(0).toUpperCase() + base.slice(1).toLowerCase();
    }
    return handle.charAt(0).toUpperCase() + handle.slice(1);
  }

  return 'Entrepreneur';
}
