export function initWorshipGuidePanel(): void {
  const panel = document.getElementById('worship-guide-panel');
  if (!panel) return;

  const guideDates = new Set(panel.dataset.dates?.trim().split(' '));
  const dismissalKey = 'worship-guide-dismissed-on';
  let dismissedOn: string | null = null;
  try {
    dismissedOn = window.sessionStorage.getItem(dismissalKey);
  } catch {
    // storage can be unavailable in restricted browsers
  }

  const easternIsoDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' });
  const today = (): string => easternIsoDate.format(new Date());

  const guideLink = panel.querySelector('a');

  const updateVisibility = (): void => {
    const date = today();
    const showPanel = guideDates.has(date) && dismissedOn !== date;
    if (!showPanel && panel.contains(document.activeElement)) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    panel.hidden = !showPanel;
    if (showPanel) guideLink?.setAttribute('href', `${panel.dataset.root}${date}/`);
  };

  updateVisibility();
  panel.querySelector('[data-dismiss-worship-guide]')?.addEventListener('click', () => {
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
