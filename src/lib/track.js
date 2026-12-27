// Visitor counter (24-Dec-2026). Sends one small count to the waitlist backend:
// page, where the visit came from, the step, and the time zone (for the country).
// No cookie, no id, nothing about the person. Never sent from localhost (tests stay out of the numbers).
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { WAITLIST_URL } from '@/config/scouter.js';

// Where the visitor came from: ?from=... (our own links) or an ad tag
// (?utm_source=instagram&utm_campaign=scouter_test1 -> "instagram.scouter_test1").
export function visitSource() {
  const q = new URLSearchParams(window.location.search);
  const from = q.get('from');
  if (from) return from;
  const s = q.get('utm_source') || '';
  const c = q.get('utm_campaign') || '';
  return [s, c].filter(Boolean).join('.');
}

// Instagram / Facebook / LinkedIn open links in their own browser, where Google sign-in is blocked.
export const IN_APP = typeof navigator !== 'undefined' && /FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Line\//i.test(navigator.userAgent || '');

const LOCAL = typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
const sent = new Set();

export function track(step = 'view') {
  if (typeof window === 'undefined') return;
  const page = window.location.pathname;
  const key = page + '|' + step;
  if (sent.has(key)) return; // each step once per page load
  sent.add(key);
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* old browser */ }
  const body = { action: 'visit', page, src: visitSource(), step, tz };
  if (LOCAL) { console.info('[visit, not sent from localhost]', body); return; }
  fetch(WAITLIST_URL, {
    method: 'POST', keepalive: true,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => {});
}

// Counts "opened the page" for EVERY page of the site, once per page per visit (put once in App).
export function PageViews() {
  const { pathname } = useLocation();
  useEffect(() => { track('view'); }, [pathname]);
  return null;
}

// Counts "scrolled to the join form" and "started typing in it" for the form in ref.
export function useTrackForm(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { track('form_seen'); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(el);
    }
    const onFocus = (e) => { if (!e.target?.closest?.('a')) track('form_started'); }; // a link (e.g. Store button) is not the form
    el.addEventListener('focusin', onFocus);
    return () => { io?.disconnect(); el.removeEventListener('focusin', onFocus); };
  }, [ref]);
}
