/**
 * Navigation utilities for reliable full-page reload detection
 * and safe direct redirects to the homepage ("/").
 */

const RELOAD_ERROR_GUARD_KEY = 'vc_error_redirect_ts';
const ERROR_REDIRECT_WINDOW_MS = 10_000;

/**
 * Returns true strictly when the current document boot was triggered by a
 * full browser reload (Refresh button, F5, Ctrl+R, Ctrl+Shift+R, location.reload()).
 * Returns false for normal direct visits ("navigate") and SPA link transitions.
 */
export function isFullPageReload(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const entries = window.performance?.getEntriesByType?.('navigation');
    const navEntry = entries?.[0] as PerformanceNavigationTiming | undefined;
    if (navEntry?.type) {
      return navEntry.type === 'reload';
    }

    // Legacy fallback (Navigation Timing Level 1) for older browsers.
    const legacyNav = (
      window.performance as Performance & { navigation?: { type?: number } }
    )?.navigation;
    return legacyNav?.type === 1;
  } catch {
    return false;
  }
}

/**
 * Must run synchronously BEFORE React mounts in src/main.tsx.
 * On a full browser reload from any non-home route, replaces the URL with "/"
 * immediately so React boots directly on the homepage with no flash and no loop.
 *
 * Returns true if a redirect occurred, false otherwise.
 */
export function redirectReloadToHome(): boolean {
  if (typeof window === 'undefined') return false;
  if (!isFullPageReload()) return false;

  const { pathname } = window.location;
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  if (normalizedPath !== '/') {
    try {
      window.history.replaceState(null, '', '/');
    } catch {
      window.location.replace('/');
    }
    return true;
  }

  return false;
}

/**
 * Hard-navigates directly to "/" without using browser history.back().
 * Includes a short timestamp guard for error-boundary recovery to prevent loops.
 */
export function redirectToHomeSafely(): boolean {
  if (typeof window === 'undefined') return false;

  const now = Date.now();
  try {
    const lastTs = Number(window.sessionStorage.getItem(RELOAD_ERROR_GUARD_KEY) || '0');
    if (now - lastTs < ERROR_REDIRECT_WINDOW_MS) {
      return false;
    }
    window.sessionStorage.setItem(RELOAD_ERROR_GUARD_KEY, String(now));
  } catch {
    // Proceed even if sessionStorage is restricted.
  }

  window.location.replace('/');
  return true;
}
