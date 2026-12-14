import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { WbLayout } from '@/components/wb/Wb.jsx';

const GATE =
  import.meta.env.VITE_EKKO2_GATE_API ||
  'https://nqhdrtkzqdj3qsms6nlshz5fli0iphjc.lambda-url.ap-south-1.on.aws/';
const CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

async function api(body) {
  const r = await fetch(GATE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.status === 'error' || d.status === 'expired') throw new Error(d.message || 'Something went wrong. Please try again.');
  return d;
}

function loadCheckout() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    let s = document.querySelector(`script[src="${CHECKOUT_SCRIPT_URL}"]`);
    if (!s) {
      s = document.createElement('script');
      s.src = CHECKOUT_SCRIPT_URL;
      s.async = true;
      document.head.appendChild(s);
    }
    const t0 = Date.now();
    const poll = setInterval(() => {
      if (window.Razorpay) { clearInterval(poll); resolve(); }
      else if (Date.now() - t0 > 15000) { clearInterval(poll); reject(new Error('The payment window did not load. Check your connection and try again.')); }
    }, 150);
  });
}

const money = (minor, cur) =>
  cur === 'INR'
    ? `₹${(minor / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `$${(minor / 100).toFixed(2)}`;

function inIndia() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta';
  } catch { return false; }
}

const day = (unix) => (unix ? new Date(unix * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');

export default function EkkoBuyPage() {
  const token = useMemo(() => {
    const t = new URLSearchParams(window.location.search).get('t') || '';
    if (t) { try { window.history.replaceState(null, '', '/ekko-buy'); } catch { /* keep going */ } }
    try { if (t) sessionStorage.setItem('ekko_buy_t', t); return t || sessionStorage.getItem('ekko_buy_t') || ''; }
    catch { return t; }
  }, []);
  const [q, setQ] = useState(null);
  const [cur, setCur] = useState(inIndia() ? 'INR' : 'USD');
  const [pick, setPick] = useState('auto_payg');
  const [seats, setSeats] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);

  useEffect(() => {
    if (!token) { setErr('Open this page from Ekko: Settings → Plan and purchases.'); return; }
    api({ action: 'buy_quote', t: token }).then(setQ).catch((e) => setErr(e.message));
  }, [token]);

  const prod = q?.products?.find((p) => p.code === pick);
  const n = prod?.perSeat ? Math.max(1, Math.min(50, seats)) : 1;
  const one = prod && prod.online ? (cur === 'INR' ? prod.inr : prod.usdq) : null;
  const sel = one ? { base: one.base * n, fee: one.fee * n, total: one.total * n, currency: one.currency } : null;

  const pay = async () => {
    if (!sel) return;
    setBusy(true); setErr('');
    try {
      const [order] = await Promise.all([api({ action: 'buy_order', t: token, product: pick, qty: n, currency: cur }), loadCheckout()]);
      const result = await new Promise((resolve, reject) => {
        let settled = false;
        const finish = (v) => { if (!settled) { settled = true; resolve(v); } };
        const rzp = new window.Razorpay({
          key: order.keyId, amount: order.amount, currency: order.currency, order_id: order.orderId,
          name: 'Weybig', description: `Ekko ${order.name}`, theme: { color: '#0B1719' },
          handler: async (r) => {
            try {
              finish(await api({ action: 'buy_confirm', t: token, orderId: r.razorpay_order_id,
                paymentId: r.razorpay_payment_id, signature: r.razorpay_signature }));
            } catch (e) { settled = true; reject(e); }
          },
          modal: {
            ondismiss: async () => {
              try { finish(await api({ action: 'buy_status', t: token, orderId: order.orderId })); }
              catch { finish({ status: 'not_paid' }); }
            },
          },
        });
        rzp.open();
      });
      if (result.status === 'paid') setDone(result.now || {});
      else setErr('The payment was not completed. Nothing was charged.');
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const card = { background: 'var(--wb-card)', border: '1px solid var(--wb-line)', borderRadius: 'var(--wb-radius)', padding: 'clamp(18px,4vw,28px)', boxShadow: 'var(--wb-shadow)', marginBottom: 16 };
  const chip = (on) => ({ padding: '8px 14px', borderRadius: 999, cursor: 'pointer', fontWeight: 600, fontSize: 14,
    border: `1px solid ${on ? 'var(--wb-teal)' : 'var(--wb-line)'}`, background: on ? 'var(--wb-teal)' : 'transparent', color: on ? '#fff' : 'var(--wb-text)' });
  const now = q?.now;
  const group = (side, title, blurb) => (
    <div style={{ marginBottom: 18 }}>
      <h3 style={{ margin: '0 0 4px' }}>{title}</h3>
      <p style={{ margin: '0 0 10px', fontSize: 14, opacity: 0.75 }}>{blurb}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
        {(q?.products || []).filter((p) => p.side === side).map((p) => {
          const on = pick === p.code;
          const x = cur === 'INR' ? p.inr : p.usdq;
          return (
            <button key={p.code} type="button" onClick={() => p.online && setPick(p.code)} aria-pressed={on} disabled={!p.online}
              style={{ textAlign: 'left', padding: 14, borderRadius: 12, cursor: p.online ? 'pointer' : 'default', color: 'inherit',
                opacity: p.online ? 1 : 0.6, background: on ? 'rgba(15,168,152,0.08)' : 'transparent',
                border: `${on ? 2 : 1}px solid ${on ? 'var(--wb-teal)' : 'var(--wb-line)'}` }}>
              <div style={{ fontWeight: 700 }}>{p.name.replace(/^(Automation|Team) - /, '')}</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
                ${p.usd}{p.kind === 'pack' ? ' a pack' : p.perSeat ? ' a person / month' : ' / month'}
              </div>
              {p.online && cur === 'INR' && x && <div style={{ fontSize: 13, opacity: 0.7 }}>{money(x.base, 'INR')}{p.perSeat ? ' each' : ''}</div>}
              {!p.online && <div style={{ fontSize: 13, opacity: 0.8 }}>Contact us: contact@weybig.com</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
  return (
    <WbLayout overHero={false}>
      <Helmet>
        <title>Buy an Ekko plan — Weybig</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="sec" style={{ paddingTop: 120 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <p className="eyebrow">Ekko &middot; Plans</p>
          <h1 style={{ fontSize: 'clamp(28px,5vw,44px)', margin: '8px 0 12px' }}>Choose your Ekko plan</h1>
          <p style={{ color: 'var(--wb-muted)', marginBottom: 24 }}>
            Ekko Automation and Ekko Team are bought separately; Email, Inbox and Calendar come with either. You pay one
            month at a time; buying the same plan again adds another month. AI points (Recharge) and the phone balance are separate.
          </p>

          {done ? (
            <div style={card}>
              <h2 style={{ marginTop: 0 }}>Done — thank you</h2>
              <p style={{ marginBottom: 6 }}>Automation: <b>{done.automationPlan === 'payg' ? 'Pay as you go' : done.automationPlan || 'none'}</b>
                {done.automationUntil ? ` until ${day(done.automationUntil)}` : ''}
                {done.payg?.active ? ` · ${(done.payg.leftSeconds / 3600).toFixed(1)} hours left` : ''}</p>
              <p style={{ marginTop: 0 }}>Team: <b>{done.teamPlan || 'none'}</b>{done.teamUntil ? ` until ${day(done.teamUntil)}` : ''}</p>
              <p style={{ marginBottom: 0 }}>Go back to Ekko: the new plan shows within a few minutes.</p>
            </div>
          ) : (
            <>
              {now && (
                <div style={{ ...card, padding: 16 }}>
                  <b>Account {q.account}</b>
                  <div style={{ fontSize: 14, marginTop: 6 }}>
                    Automation: {now.automationPlan === 'payg' ? `Pay as you go${now.payg?.active ? ` (${(now.payg.leftSeconds / 3600).toFixed(1)} h left)` : ' (no hours left)'}` : now.automationPlan}
                    {now.automationUntil ? ` · until ${day(now.automationUntil)}` : ''}
                    &nbsp;&nbsp;|&nbsp;&nbsp;Team: {now.teamPlan}{now.teamUntil ? ` · until ${day(now.teamUntil)}` : ''}
                  </div>
                </div>
              )}
              <div style={card}>
                <div role="radiogroup" aria-label="Currency" style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                  {[['INR', 'Pay in rupees (India)'], ['USD', 'Pay in US dollars']].map(([c, label]) => (
                    <button key={c} type="button" role="radio" aria-checked={cur === c} onClick={() => setCur(c)} style={chip(cur === c)}>{label}</button>
                  ))}
                </div>
                {group('automation', 'Ekko Automation', 'Commands, bots, schedules and browser tasks on your own cloud computer. Hours count only while work runs.')}
                {group('team', 'Ekko Team', 'CRM, dashboards, calling, team chat with calls and screen sharing, team storage, Kanban and Org. Call rates are separate.')}
                {prod?.perSeat && (
                  <label style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
                    People
                    <input type="number" min={1} max={50} value={seats} onChange={(e) => setSeats(parseInt(e.target.value || '1', 10))}
                      style={{ width: 80, padding: '6px 8px', border: '1px solid var(--wb-line)', borderRadius: 8 }} />
                  </label>
                )}
                {sel && (
                  <table style={{ width: '100%', fontSize: 14, marginBottom: 18, fontVariantNumeric: 'tabular-nums' }}>
                    <tbody>
                      <tr><td>{prod.name}{n > 1 ? ` × ${n}` : ''}</td><td style={{ textAlign: 'right' }}>{money(sel.base, sel.currency)}</td></tr>
                      <tr><td style={{ opacity: 0.75 }}>Payment charges</td><td style={{ textAlign: 'right', opacity: 0.75 }}>{money(sel.fee, sel.currency)}</td></tr>
                      <tr><td><b>You pay</b></td><td style={{ textAlign: 'right' }}><b>{money(sel.total, sel.currency)}</b></td></tr>
                    </tbody>
                  </table>
                )}
                <button type="button" className="btn btn-glow" disabled={!sel || busy} onClick={pay} style={{ width: '100%', justifyContent: 'center', opacity: !sel || busy ? 0.6 : 1 }}>
                  {busy ? 'Opening payment…' : sel ? `Pay ${money(sel.total, sel.currency)}` : 'Loading…'}
                </button>
                <p style={{ fontSize: 12.5, opacity: 0.65, marginBottom: 0, marginTop: 12 }}>
                  Secure payment by Razorpay: UPI, cards, net banking. A month runs 30 days from payment; Pay as you go packs last 2 weeks.
                  Payment charges are the payment provider's fee and its GST.
                </p>
              </div>
            </>
          )}
          {err && <p role="alert" style={{ color: '#B42318', marginTop: 14 }}>{err}</p>}
        </div>
      </section>
    </WbLayout>
  );
}
