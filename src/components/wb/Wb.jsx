import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '@/styles/weybig.css';
import '@/styles/weybig-extra.css';
export const IMG = name => `/images/site/${name}`;
const NAV = [{
  to: '/',
  label: 'Home'
}, {
  to: '/products',
  label: 'Products',
  also: ['/vexel-t', '/edi2', '/weybig-l', '/ekko']
}, {
  to: '/scouter',
  label: 'Scouter',
  cls: 'hot'
}, {
  to: '/join/handy',
  label: 'Handy',
  cls: 'hot'
}, {
  to: '/events',
  label: 'Events',
  also: ['/hackathon', '/marketing-competition', '/6-or-7-race'],
  cls: 'hot',
  badge: 'New'
}, {
  to: '/scouter/game/?weekly=1',
  label: 'Games',
  external: true
}, {
  to: '/chat/',
  label: 'Chat',
  external: true
}, {
  to: '/demo',
  label: 'Demo'
}, {
  to: '/get-key',
  label: 'Get Key'
}, {
  to: '/beta',
  label: 'Beta'
}, {
  to: '/about',
  label: 'About'
}];
export function WbHeader({
  overHero = false
}) {
  const {
    pathname
  } = useLocation();
  const [solid, setSolid] = useState(!overHero);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!overHero) return undefined;
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, {
      passive: true
    });
    return () => window.removeEventListener('scroll', on);
  }, [overHero]);
  useEffect(() => setOpen(false), [pathname]);
  const active = n => n.to === pathname || (n.also || []).includes(pathname);
  return <div className="wb wb-host">
      <header className={`hd${solid ? ' solid' : ''}${overHero ? '' : ' sticky'}`}>
        <div className="wrap hd-in">
          <Link className="logo" to="/">
            <span className="logo-mark">W</span>Weybig
          </Link>
          <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            ☰
          </button>
          <nav className={`nav${open ? ' open' : ''}`}>
            {NAV.map(n => n.external ? <a key={n.to} href={n.to} className={n.cls || ''}>
                  {n.label}
                </a> : <Link key={n.to} to={n.to} className={`${active(n) ? 'on' : ''} ${n.cls || ''}`}>
                  {n.label}
                  {n.badge && <span className="nav-badge">{n.badge}</span>}
                </Link>)}
          </nav>
        </div>
      </header>
    </div>;
}
export function WbFooter() {
  return <div className="wb wb-host">
      <footer className="ft">
        <div className="wrap">
          <div className="ft-grid">
            <div>
              <Link className="logo" to="/" style={{
              color: '#fff'
            }}>
                <span className="logo-mark">W</span>Weybig
              </Link>
              <p style={{
              marginTop: 14,
              maxWidth: '26em'
            }}>Focused, affordable software for the people who do the real work.</p>
            </div>
            <div>
              <h4>Products</h4>
              <Link to="/vexel-t">Vexel T</Link>
              <Link to="/weybig-l">weybig L</Link>
              <Link to="/edi2">Vexel edi2</Link>
              <Link to="/ekko">Ekko</Link>
              <Link to="/scouter">Scouter</Link>
              <Link to="/join/handy">Handy</Link>
            </div>
            <div>
              <h4>Games</h4>
              <a href="/scouter/game/?weekly=1">Weekly challenge (win goodies)</a>
              <a href="/scouter/game">Pot Rush 3D</a>
            </div>
            <div>
              <h4>Events</h4>
              <Link to="/hackathon">Hackathon</Link>
              <Link to="/marketing-competition">Marketing competition</Link>
              <Link to="/6-or-7-race">The 6 or 7 Race</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/demo">Demos</Link>
              <Link to="/beta">Beta</Link>
              <Link to="/get-key">Get your key</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/refund-cancellation">Refund &amp; Cancellation</Link>
              <Link to="/shipping-delivery">Shipping &amp; Delivery</Link>
              <a href="mailto:contact@weybig.com">contact@weybig.com</a>
            </div>
          </div>
          <div className="ft-bottom">
            <span>© {new Date().getFullYear()} Weybig. All rights reserved.</span>
            <span>contact@weybig.com</span>
          </div>
        </div>
      </footer>
    </div>;
}
function useWbMotion() {
  const {
    pathname
  } = useLocation();
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }), {
      threshold: 0.12
    });
    document.querySelectorAll('.wb .rv').forEach(el => io.observe(el));
    cleanups.push(() => io.disconnect());
    const cio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const to = +el.dataset.to;
      const suf = el.dataset.suf || '';
      const t0 = performance.now();
      const tick = t => {
        const k = reduce ? 1 : Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    }), {
      threshold: 0.5
    });
    document.querySelectorAll('.wb [data-to]').forEach(el => cio.observe(el));
    cleanups.push(() => cio.disconnect());
    document.querySelectorAll('.wb .rot').forEach(r => {
      const s = [...r.children];
      if (!s.length) return;
      let i = 0;
      s.forEach(x => x.classList.remove('on'));
      s[0].classList.add('on');
      if (reduce) return;
      const t = setInterval(() => {
        s[i].classList.remove('on');
        i = (i + 1) % s.length;
        s[i].classList.add('on');
      }, 2400);
      cleanups.push(() => clearInterval(t));
    });
    const hi = document.querySelector('.wb .hero-img');
    if (hi && !reduce) {
      const on = () => {
        hi.style.translate = `0 ${window.scrollY * 0.25}px`;
      };
      window.addEventListener('scroll', on, {
        passive: true
      });
      cleanups.push(() => window.removeEventListener('scroll', on));
    }
    return () => cleanups.forEach(f => f());
  }, [pathname]);
}
export function WbLayout({
  children,
  overHero = true
}) {
  useWbMotion();
  return <>
      <WbHeader overHero={overHero} />
      <div className="wb">{children}</div>
      <WbFooter />
    </>;
}
const FLOW = <svg className="flow" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-20 760 C 300 700, 520 820, 820 640 S 1250 420, 1460 300" />
    <path d="M-20 820 C 380 760, 640 900, 980 700 S 1300 560, 1460 520" />
    <path d="M-20 680 C 260 640, 460 720, 720 560 S 1180 300, 1460 160" />
  </svg>;
export function Hero({
  img,
  pos = 'center',
  right = false,
  short = false,
  eyebrow,
  title,
  lede,
  children,
  chips,
  after
}) {
  return <section className={`hero on-dark${right ? ' right' : ''}${short ? ' short' : ''}`}>
      {img ? <div className="hero-img" style={{
      backgroundImage: `url(${img})`,
      backgroundPosition: pos
    }} /> : <div className="hero-img hero-plain" />}
      <div className="hero-shade" />
      {FLOW}
      <div className="hero-in">
        <div className={`wrap${after ? ' split' : ''}`}>
          <div className="hero-copy">
            {eyebrow && <p className="eyebrow rv">{eyebrow}</p>}
            <h1 className="rv rv-d1">{title}</h1>
            {lede && <p className="lede rv rv-d2">{lede}</p>}
            {children && <div className="hero-cta rv rv-d3">{children}</div>}
            {chips && <div className="chips rv rv-d4">{chips}</div>}
          </div>
          {after}
        </div>
      </div>
      {!short && <div className="scroll-hint" aria-hidden="true" />}
    </section>;
}
export function Btn({
  to,
  kind = 'glow',
  children,
  arrow = false
}) {
  const cls = `btn btn-${kind}`;
  const inner = <>
      {children}
      {arrow && <span className="arr"> →</span>}
    </>;
  if (/^(https?:|mailto:|\/chat\/)/.test(to) || to.startsWith('#')) {
    return <a className={cls} href={to}>
        {inner}
      </a>;
  }
  return <Link className={cls} to={to}>
      {inner}
    </Link>;
}
const I = d => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>;
export const ICONS = {
  clock: I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  lock: I(<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>),
  tag: I(<><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.5" /></>),
  spark: I(<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z" />),
  heart: I(<path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5 8.8 10.4 8.8 10.4s8.8-5.4 8.8-10.4z" />),
  gem: I(<><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18" /></>),
  eye: I(<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  check: I(<path d="M20 6 9 17l-5-5" />),
  beaker: I(<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />)
};
