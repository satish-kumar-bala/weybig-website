import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { WbLayout } from '@/components/wb/Wb.jsx';
const GATE = import.meta.env.VITE_HANDY_API || 'https://32hmmy3ykkdc5a7tyvgu6ap4nu0iedjh.lambda-url.ap-south-1.on.aws/';
const CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
async function api(body) {
  const r = await fetch(GATE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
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
      if (window.Razorpay) {
        clearInterval(poll);
        resolve();
      } else if (Date.now() - t0 > 15000) {
        clearInterval(poll);
        reject(new Error('The payment window did not load. Check your connection and try again.'));
      }
    }, 150);
  });
}
const money = (minor, cur) => cur === 'INR' ? `₹${(minor / 100).toLocaleString('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})}` : `$${(minor / 100).toFixed(2)}`;
function inIndia() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta';
  } catch {
    return false;
  }
}
export default function HandyRechargePage() {
  const token = useMemo(() => {
    const t = new URLSearchParams(window.location.search).get('t') || '';
    if (t) {
      try {
        window.history.replaceState(null, '', '/handy-recharge');
      } catch {}
    }
    try {
      if (t) sessionStorage.setItem('handy_recharge_t', t);
      return t || sessionStorage.getItem('handy_recharge_t') || '';
    } catch {
      return t;
    }
  }, []);
  const [q, setQ] = useState(null);
  const [cur, setCur] = useState(inIndia() ? 'INR' : 'USD');
  const [pick, setPick] = useState(10);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);
  useEffect(() => {
    if (!token) {
      setErr('Open Recharge from Handy: Points → Recharge.');
      return;
    }
    api({
      action: 'recharge_quote',
      t: token
    }).then(setQ).catch(e => setErr(e.message));
  }, [token]);
  const pack = q?.packs?.find(p => p.usd.usd === pick);
  const sel = pack ? cur === 'INR' ? pack.inr : pack.usd : null;
  const pay = async () => {
    if (!sel) return;
    setBusy(true);
    setErr('');
    try {
      const [order] = await Promise.all([api({
        action: 'recharge_order',
        t: token,
        pack: pick,
        currency: cur
      }), loadCheckout()]);
      const result = await new Promise((resolve, reject) => {
        let settled = false;
        const finish = v => {
          if (!settled) {
            settled = true;
            resolve(v);
          }
        };
        const rzp = new window.Razorpay({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          order_id: order.orderId,
          name: 'Weybig',
          description: `Handy recharge — ${order.points.toLocaleString()} points`,
          theme: {
            color: '#0B1719'
          },
          handler: async r => {
            try {
              const d = await api({
                action: 'recharge_confirm',
                t: token,
                orderId: r.razorpay_order_id,
                paymentId: r.razorpay_payment_id,
                signature: r.razorpay_signature
              });
              finish(d);
            } catch (e) {
              settled = true;
              reject(e);
            }
          },
          modal: {
            ondismiss: async () => {
              try {
                finish(await api({
                  action: 'recharge_status',
                  t: token,
                  orderId: order.orderId
                }));
              } catch {
                finish({
                  status: 'not_paid'
                });
              }
            }
          }
        });
        rzp.open();
      });
      if (result.status === 'paid') setDone(result);else setErr('The payment was not completed. Nothing was charged.');
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };
  const card = {
    background: 'var(--wb-card)',
    border: '1px solid var(--wb-line)',
    borderRadius: 'var(--wb-radius)',
    padding: 'clamp(18px,4vw,28px)',
    boxShadow: 'var(--wb-shadow)'
  };
  const chip = on => ({
    padding: '8px 14px',
    borderRadius: 999,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14,
    border: `1px solid ${on ? 'var(--wb-teal)' : 'var(--wb-line)'}`,
    background: on ? 'var(--wb-teal)' : 'transparent',
    color: on ? '#fff' : 'var(--wb-text)'
  });
  return <WbLayout overHero={false}>
      <Helmet>
        <title>Recharge Handy — Weybig</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="sec" style={{
      paddingTop: 120
    }}>
        <div className="wrap" style={{
        maxWidth: 720
      }}>
          <p className="eyebrow">Handy &middot; Recharge</p>
          <h1 style={{
          fontSize: 'clamp(28px,5vw,44px)',
          margin: '8px 0 12px'
        }}>Add points to your Handy account</h1>
          <p style={{
          color: 'var(--wb-muted)',
          marginBottom: 24
        }}>
            $1 = 100 points. Points are used only by Handy cloud, for the AI work each step does. Handy's free options use none.
          </p>

          {done ? <div style={card}>
              <h2 style={{
            marginTop: 0
          }}>Done — {Number(done.added || 0).toLocaleString()} points added</h2>
              <p>Your balance is now <b>{Number(done.points || 0).toLocaleString()} points</b>. Go back to Handy; the new balance shows within a minute.</p>
            </div> : <div style={card}>
              {q && <p style={{
            marginTop: 0,
            opacity: 0.8
          }}>Account {q.account} &middot; balance <b>{Number(q.points).toLocaleString()} points</b></p>}
              <div role="radiogroup" aria-label="Currency" style={{
            display: 'flex',
            gap: 8,
            marginBottom: 16,
            flexWrap: 'wrap'
          }}>
                {[['INR', 'Pay in rupees (India)'], ['USD', 'Pay in US dollars']].map(([c, label]) => <button key={c} type="button" role="radio" aria-checked={cur === c} onClick={() => setCur(c)} style={chip(cur === c)}>{label}</button>)}
              </div>
              <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 10,
            marginBottom: 18
          }}>
                {(q?.packs || []).map(p => {
              const x = cur === 'INR' ? p.inr : p.usd;
              const on = pick === p.usd.usd;
              return <button key={p.usd.usd} type="button" onClick={() => setPick(p.usd.usd)} aria-pressed={on} style={{
                textAlign: 'left',
                padding: 14,
                borderRadius: 12,
                cursor: 'pointer',
                color: 'inherit',
                background: on ? 'rgba(15,168,152,0.08)' : 'transparent',
                border: `${on ? 2 : 1}px solid ${on ? 'var(--wb-teal)' : 'var(--wb-line)'}`
              }}>
                      <div style={{
                  fontSize: 22,
                  fontWeight: 700
                }}>${p.usd.usd}</div>
                      <div style={{
                  opacity: 0.85
                }}>{p.usd.points.toLocaleString()} points</div>
                      {cur === 'INR' && <div style={{
                  fontSize: 13,
                  opacity: 0.7
                }}>{money(x.base, 'INR')}</div>}
                    </button>;
            })}
              </div>
              {sel && <table style={{
            width: '100%',
            fontSize: 14,
            marginBottom: 18,
            fontVariantNumeric: 'tabular-nums'
          }}>
                  <tbody>
                    <tr><td>Recharge ({sel.points.toLocaleString()} points)</td><td style={{
                  textAlign: 'right'
                }}>{money(sel.base, sel.currency)}</td></tr>
                    <tr><td style={{
                  opacity: 0.75
                }}>Payment charges</td><td style={{
                  textAlign: 'right',
                  opacity: 0.75
                }}>{money(sel.fee, sel.currency)}</td></tr>
                    <tr><td><b>You pay</b></td><td style={{
                  textAlign: 'right'
                }}><b>{money(sel.total, sel.currency)}</b></td></tr>
                  </tbody>
                </table>}
              <button type="button" className="btn btn-glow" disabled={!sel || busy} onClick={pay} style={{
            width: '100%',
            justifyContent: 'center',
            opacity: !sel || busy ? 0.6 : 1
          }}>
                {busy ? 'Opening payment…' : sel ? `Pay ${money(sel.total, sel.currency)}` : 'Loading…'}
              </button>
              <p style={{
            fontSize: 12.5,
            opacity: 0.65,
            marginBottom: 0,
            marginTop: 12
          }}>
                Secure payment by Razorpay: UPI, cards, net banking. Payment charges are the payment provider's fee and its GST.
              </p>
            </div>}
          {err && <p role="alert" style={{
          color: '#B42318',
          marginTop: 14
        }}>{err}</p>}
        </div>
      </section>
    </WbLayout>;
}
