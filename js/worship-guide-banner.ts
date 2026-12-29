export function initWorshipGuideBanner(): void {
  const banner = document.getElementById('worship-guide-banner');
  if (!banner) return;

  const guideDates = new Set(banner.dataset.dates?.trim().split(' '));
  const dismissalKey = 'worship-guide-dismissed-on';
  let dismissedOn: string | null = null;
  try {
    dismissedOn = window.sessionStorage.getItem(dismissalKey);
  } catch {
    // storage can be unavailable in restricted browsers
  }

  const easternIsoDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' });
  const today = (): string => easternIsoDate.format(new Date());

  const updateVisibility = (): void => {
    const date = today();
    const showPanel = guideDates.has(date) && dismissedOn !== date;
    if (!showPanel && banner.contains(document.activeElement)) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    banner.hidden = !showPanel;
  };

  updateVisibility();
  banner.querySelector('[data-dismiss-worship-guide]')?.addEventListener('click', () => {
    dismissedOn = today();
    updateVisibility();
    try {
      window.sessionStorage.setItem(dismissalKey, dismissedOn);
    } catch {
      // dismissal still applies on this page
    }
  });
  document.addEventListener('visibilitychange', updateVisibility);
  window.addEventListener('pageshow', updateVisibility);
}
