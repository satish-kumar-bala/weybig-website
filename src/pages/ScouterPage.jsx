import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { WAITLIST_URL, SCOUTER_GOOGLE_CLIENT_ID } from '@/config/scouter.js';
import { visitSource, IN_APP, track, useTrackForm } from '@/lib/track.js';
async function api(body) {
  const r = await fetch(WAITLIST_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
  return data;
}
const STEPS = [{
  n: '1',
  title: 'Open Scouter',
  text: 'Stand where you would normally play and look at the table. No markers on the cloth.'
}, {
  n: '2',
  title: 'Scouter reads the table',
  text: 'Its AI finds the cue ball, every ball and every pocket, and works out which pots are really on — including a ball that is in the way.'
}, {
  n: '3',
  title: 'See the shot, and how to aim it',
  text: 'The easiest pot first, with a clear aiming guide. Ask for the next shot if you want another. You choose; Scouter shows you how.'
}];
const LEVELS = [{
  name: 'Easy',
  text: 'Only the most comfortable pots. Build a solid foundation.'
}, {
  name: 'Medium',
  text: 'Trickier cuts and longer pots as your accuracy grows.'
}, {
  name: 'Hard',
  text: 'Every option on the table, including the tough ones.'
}];
const PREORDER_PRICE = '₹200 / $2';
// 2-Jan-2027 (founder): three amounts only, ₹200 / ₹500 / ₹1,000 (or $2 / $5 / $10), one per level.
// Scouter credit at launch = what you paid + the level's bonus.
// The server (weybig-website-backend payments.mjs) holds the real prices; these are only for showing them.
const PO_LEVELS = [{
  step: 2,
  name: 'Founding member',
  bonus: { INR: 50, USD: 0.5 },
  perks: ['Founding member badge in the Scouter games', 'Early access to Scouter', 'Access to online events', 'Access to Scouter goodies', 'Launch news first']
}, {
  step: 5,
  name: 'Supporter',
  bonus: { INR: 150, USD: 1.5 },
  perks: ['Everything in Founding member', 'Access to online and offline events', 'Access to Scouter goodies', 'Access to tournament awards', 'Access to launch discounts', 'Early access to new Scouter games before everyone else']
}, {
  step: 10,
  name: 'Champion',
  bonus: { INR: 300, USD: 3 },
  perks: ['Everything in Supporter', 'A small app which you want us to build for you, separate from Scouter. Tell us the small app you would like. We look at every request. If we can build it, we contact you. If we cannot, we tell you, and you can ask for a full refund, or a refund with part of the payment staying back for Scouter.']
}];
const poLevel = step => PO_LEVELS.slice().reverse().find(l => step >= l.step);
const money = (cur, n) => cur === 'USD' ? '$' + (Number.isInteger(n) ? n : n.toFixed(2)) : '₹' + n.toLocaleString('en-IN');
const poPrice = (cur, step) => money(cur, cur === 'USD' ? step : step * 100);
const poCredit = (cur, step) => money(cur, (cur === 'USD' ? step : step * 100) + poLevel(step).bonus[cur]);
const ACCESS_NOTE = 'Events, goodies, tournament awards and discounts are access to take part. Nothing is guaranteed.';
const CREDIT_RULES = 'All pre-orders are for Scouter. Scouter credit can be used only on Scouter and cannot be exchanged for cash. A refund returns what you paid, as set out in our Refund & Cancellation Policy.';
const CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
const FREE_PERKS = ['Launch news by email', 'Your place on the waitlist', 'The free plan when Scouter launches'];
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
const FAQ = [{
  q: 'When does Scouter launch?',
  a: 'Scouter is in development. Founding members (pre-order) get early access first; everyone on the waitlist gets the launch news by email.'
}, {
  q: 'What do I get for a pre-order?',
  a: 'Choose ₹200, ₹500 or ₹1,000 (or $2, $5 or $10). ₹200 / $2 makes you a Founding member: ₹250 / $2.50 of Scouter credit at launch, access to online events and Scouter goodies. ₹500 / $5 makes you a Supporter: ₹650 / $6.50 of credit, access to online and offline events, Scouter goodies, tournament awards and launch discounts. ₹1,000 / $10 makes you a Champion: ₹1,300 / $13 of credit, everything a Supporter gets, and a small app which you want us to build for you, separate from Scouter. Events, goodies, tournament awards and discounts are access to take part; nothing is guaranteed. Joining the waitlist alone is free and gets you the launch news.'
}, {
  q: 'Is the pre-order refundable?',
  a: 'Yes, until Scouter launches. You can ask for a full refund, or a refund with part of the payment staying back for Scouter. Use "Request a refund" at the bottom of this page, or email contact@weybig.com from the address you pre-ordered with. We refund what you paid minus the payment gateway, bank and any other charges we cannot get back, and tell you the amount before we refund. Our team reviews every request, so this can take some time. Full details are in our Refund & Cancellation Policy.'
}, {
  q: 'How do I pay?',
  a: 'Securely through Razorpay: scan the UPI QR code with GPay, PhonePe or Paytm, use your UPI app on your phone, or pay by card or netbanking. Paying in US dollars opens soon; for now pre-orders are paid in Indian rupees.'
}, {
  q: 'Snooker or pool?',
  a: 'Both. Scouter is for snooker, pool and other cue sports. It works at a club, at home or in a hall.'
}, {
  q: 'Why should I add my phone number?',
  a: 'It is optional. With it, we can reach you by call or WhatsApp about launch offers, discounts, contests and special events — the things that are easy to miss in an inbox.'
}, {
  q: 'What happens to my details?',
  a: 'We use them only to contact you about Scouter. Only your first name and your place in line may appear under "Recently joined" on this page; your email and phone number are never shown and never sold. You can ask us to remove you at any time: contact@weybig.com.'
}];
function useWaitlist() {
  const [state, setState] = useState({
    count: null,
    recent: []
  });
  useEffect(() => {
    let alive = true;
    const load = () => api({
      action: 'count'
    }).then(d => alive && setState({
      count: Number(d.count || 0),
      recent: d.recent || []
    })).catch(() => {});
    load();
    const t = setInterval(load, 60000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);
  return [state, setState];
}
function ago(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const d = Math.floor(s / 86400);
  return d === 1 ? 'yesterday' : `${d} days ago`;
}
function CountLine({
  count
}) {
  if (count === null) return null;
  return <div className="sc-count" aria-live="polite">
      <span className="sc-pulse" aria-hidden="true" />
      {count > 0 ? <span>
          <strong>{count.toLocaleString('en-IN')}</strong> {count === 1 ? 'player' : 'players'} on the waitlist
        </span> : <span>The list just opened — be the first player on it</span>}
    </div>;
}
function RecentlyJoined({
  count,
  recent,
  mine
}) {
  if (count === null) return null;
  return <section className="sc-section sc-board" aria-labelledby="sc-board-h">
      <div className="sc-board-total">
        <p className="sc-eyebrow">The waitlist</p>
        <div className="sc-big" aria-live="polite">
          {count.toLocaleString('en-IN')}
        </div>
        <p className="sc-big-label">{count === 1 ? 'player has joined' : 'players have joined'}</p>
      </div>
      <div className="sc-board-list">
        <h2 id="sc-board-h" className="sc-board-h">
          Recently joined
        </h2>
        {recent.length === 0 ? <p className="sc-empty">Nobody yet. Your name could be first.</p> : <ol className="sc-recent">
            {recent.map(r => <li key={r.position} className={mine && mine === r.position ? 'is-you' : ''}>
                <span className="sc-rpos">#{Number(r.position).toLocaleString('en-IN')}</span>
                <span className="sc-rname">
                  {r.name}
                  {mine && mine === r.position ? <em> (you)</em> : null}
                </span>
                <span className="sc-rago">{ago(r.at)}</span>
              </li>)}
          </ol>}
      </div>
    </section>;
}
function JoinForm({
  onJoined,
  compact = false,
  mode = 'free',
  step = 2,
  setStep = () => {},
  currency = 'INR',
  setCurrency = () => {}
}) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [hp, setHp] = useState('');
  const [ref, setRef] = useState(() => new URLSearchParams(window.location.search).get('ref') || '');
  const [google, setGoogle] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const gBtn = useRef(null);
  const latest = useRef({});
  latest.current = {
    phone,
    ref,
    hp
  };
  const quickJoin = async (credential, mail, name) => {
    setBusy(true);
    try {
      const {
        phone: ph = '',
        ref: rf = '',
        hp: h = ''
      } = latest.current;
      const source = visitSource();
      const d = await api({
        action: 'join',
        firstName: name,
        email: mail,
        phone: ph.trim(),
        source,
        ref: rf.trim(),
        website: h,
        googleCredential: credential
      });
      onJoined({
        ...d,
        email: mail,
        googleCredential: credential,
        phoneGiven: !!ph.trim()
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  useEffect(() => {
    if (!SCOUTER_GOOGLE_CLIENT_ID || compact || IN_APP) return;
    const onCredential = resp => {
      try {
        const payload = JSON.parse(atob(resp.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        const mail = payload.email || '';
        const name = payload.given_name || (payload.name || '').split(' ')[0] || '';
        setGoogle({
          credential: resp.credential,
          email: mail
        });
        setEmail(mail);
        setFirstName(name);
        setError('');
        if (mode === 'free') quickJoin(resp.credential, mail, name);
      } catch {
        setError('Google sign-in did not work. Please type your name and email.');
      }
    };
    const init = () => {
      const g = window.google?.accounts?.id;
      if (!g) return;
      g.initialize({
        client_id: SCOUTER_GOOGLE_CLIENT_ID,
        callback: onCredential,
        auto_select: false
      });
      if (gBtn.current) {
        g.renderButton(gBtn.current, {
          theme: 'filled_black',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width: 300
        });
      }
      g.prompt();
    };
    if (window.google?.accounts?.id) {
      init();
      return;
    }
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = init;
    document.head.appendChild(s);
  }, [compact]);
  const submit = async e => {
    e.preventDefault();
    setError('');
    if (!firstName.trim()) return setError('Please enter your first name.');
    if (!email.trim()) return setError('Please enter your email.');
    setBusy(true);
    try {
      const source = visitSource();
      const fields = {
        firstName: firstName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        source,
        ref: ref.trim(),
        website: hp,
        ...(google ? {
          googleCredential: google.credential
        } : {})
      };
      const me = (google ? google.email : email).trim().toLowerCase();
      if (mode === 'preorder') {
        const [order] = await Promise.all([api({
          action: 'preorder_order',
          ...fields,
          step,
          currency
        }), loadCheckout()]);
        if (order.status === 'paid') {
          onJoined({
            status: 'already',
            paid: true,
            firstName: order.firstName,
            position: order.position,
            email: me
          });
          return;
        }
        const outcome = await openCheckout(order, me);
        if (outcome === 'paid') {
          onJoined({
            status: 'ok',
            paid: true,
            firstName: order.firstName,
            position: order.position,
            email: me
          });
        } else {
          setError('The payment was not completed, so nothing was charged. Try again, or join the free waitlist instead.');
        }
        return;
      }
      const d = await api({
        action: 'join',
        ...fields
      });
      onJoined({
        ...d,
        email: me,
        ...(google ? {
          googleCredential: google.credential,
          phoneGiven: !!phone.trim()
        } : {})
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return <form className="sc-form" onSubmit={submit} noValidate>
      {SCOUTER_GOOGLE_CLIENT_ID && !compact && !google && !IN_APP && <>
          <div ref={gBtn} className="sc-gbtn" />
          {mode === 'free' && <p className="sc-gnote sc-gone">Pick your Google account and you're on the list: one tap.</p>}
          <div className="sc-or">
            <span>or type it in</span>
          </div>
        </>}
      {google && <p className="sc-gnote">
          {busy && mode === 'free' ? 'Joining with ' : 'Signed in with Google as '}
          <strong>{google.email}</strong>
          {busy && mode === 'free' ? '…' : '.'}{' '}
          <button type="button" className="sc-link" onClick={() => {
        setGoogle(null);
        setEmail('');
      }}>
            Use another email
          </button>
        </p>}
      <div className="sc-row">
        <label className="sc-field">
          <span>First name</span>
          <input value={firstName} onChange={e => setFirstName(e.target.value)} autoComplete="given-name" placeholder="Ravi" maxLength={60} />
        </label>
        <label className="sc-field">
          <span>Email</span>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="you@gmail.com" readOnly={!!google} maxLength={120} />
        </label>
      </div>
      <label className="sc-field">
        <span>
          Phone <em>(optional, recommended)</em>
        </span>
        <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} />
        <small>
          Add it and we will contact you by phone or WhatsApp about launch offers, discounts,
          contests and special events.
        </small>
      </label>
      <label className="sc-field">
        <span>
          Referral code <em>(optional)</em>
        </span>
        <input value={ref} onChange={e => setRef(e.target.value.toUpperCase())} autoComplete="off" autoCapitalize="characters" placeholder="e.g. PRIYA" maxLength={8} style={{
        textTransform: 'uppercase',
        letterSpacing: '.08em'
      }} />
      </label>
      {}
      <input className="sc-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={e => setHp(e.target.value)} aria-hidden="true" name="website" />
      {error && <p className="sc-error" role="alert">
          {error}
        </p>}
      {mode === 'preorder' && <AmountPicker step={step} setStep={setStep} currency={currency} setCurrency={setCurrency} />}
      <button className="sc-cta" type="submit" disabled={busy || mode === 'preorder' && currency === 'USD'}>
        {mode === 'preorder' ? currency === 'USD' ? 'Paying in US dollars opens soon' : busy ? 'Opening payment…' : `Pre-order — pay ${poPrice(currency, step)}` : busy ? 'Joining…' : 'Join the free waitlist'}
      </button>
      {mode === 'preorder' && <small className="sc-fine">{currency === 'USD' ? 'US dollar payments open soon. Pay in rupees (₹) now, or join the free waitlist.' : 'Secure payment by Razorpay: UPI QR, UPI apps or card.'} Refundable until launch (payment, bank and other charges deducted). {CREDIT_RULES}</small>}
      <p className="sc-fine">
        By joining you agree that Weybig may contact you about Scouter by email, and by phone or
        WhatsApp if you add a number. Your first name and place in line may appear under
        "Recently joined" on this page; your email and phone are never shown. Unsubscribe anytime.{' '}
        <a href="/privacy">Privacy policy</a>.
      </p>
    </form>;
}
function Joined({
  result
}) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = 'https://weybig.com/scouter';
    const text = 'I just joined the Scouter waitlist — an AI shot coach for snooker and pool.';
    try {
      if (navigator.share) await navigator.share({
        title: 'Scouter',
        text,
        url
      });else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {}
  };
  return <div className="sc-joined" role="status">
      <div className="sc-tick" aria-hidden="true">
        ✓
      </div>
      <h3>
        {result.paid ? "You're a founding member" : result.status === 'already' ? 'You are already on the list' : "You're in"}
        {result.firstName ? `, ${result.firstName}` : ''}.
      </h3>
      {result.position > 0 && <p className="sc-pos">
          You are <strong>#{Number(result.position).toLocaleString('en-IN')}</strong> on the Scouter
          waitlist.
        </p>}
      <p>
        {result.paid ? 'Your Scouter pre-order is confirmed. Your perks and Scouter credit are yours at launch. Refundable until launch (payment, bank and other charges deducted).' : 'We will email you the launch news.'}
      </p>
      {result.googleCredential && !result.phoneGiven && !result.paid && <AddPhone result={result} />}
      <button type="button" className="sc-ghost" onClick={share}>
        {copied ? 'Link copied' : 'Share with a friend who plays'}
      </button>
    </div>;
}
function AddPhone({
  result
}) {
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('');
  const [error, setError] = useState('');
  const save = async e => {
    e.preventDefault();
    if (!phone.trim()) return;
    setState('busy');
    setError('');
    try {
      await api({
        action: 'join',
        firstName: '',
        email: result.email,
        phone: phone.trim(),
        googleCredential: result.googleCredential
      });
      setState('saved');
    } catch (err) {
      setError(err.message);
      setState('');
    }
  };
  if (state === 'saved') return <p className="sc-gnote">Phone saved. We will reach you on WhatsApp for offers, contests and events.</p>;
  return <form className="sc-addphone" onSubmit={save} noValidate>
      <label className="sc-field">
        <span>Add your phone / WhatsApp (optional)</span>
        <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} />
      </label>
      {error && <p className="sc-error" role="alert">{error}</p>}
      <button type="submit" className="sc-ghost" disabled={state === 'busy' || !phone.trim()}>
        {state === 'busy' ? 'Saving…' : 'Save phone'}
      </button>
    </form>;
}
function AmountPicker({
  step,
  setStep,
  currency,
  setCurrency
}) {
  const lvl = poLevel(step);
  return <div className="sc-amount">
      <div className="sc-amount-head">
        <span>Choose your level</span>
        <label>
          <span className="sc-vh">Currency</span>
          <select value={currency} onChange={e => setCurrency(e.target.value)}>
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
          </select>
        </label>
      </div>
      <div className="sc-po-levels" role="radiogroup" aria-label="Level">
        {PO_LEVELS.map(l => <button key={l.step} type="button" role="radio" aria-checked={lvl.step === l.step} className={lvl.step === l.step ? 'is-on' : ''} onClick={() => setStep(l.step)}>
            <span className="sc-lv-name">{l.name}</span>
            <strong>{poPrice(currency, l.step)}</strong>
            <span className="sc-lv-credit">{poCredit(currency, l.step)} credit at launch</span>
          </button>)}
      </div>
      <div className="sc-po-perks" aria-live="polite">
        <p><strong>{lvl.name}</strong> ({poPrice(currency, lvl.step)}) gets you:</p>
        <ul>
          <li>{poCredit(currency, lvl.step)} of Scouter credit at launch</li>
          {lvl.perks.map(t => <li key={t}>{t}</li>)}
        </ul>
        <small>{ACCESS_NOTE}</small>
      </div>
    </div>;
}
function RefundRequest() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [kind, setKind] = useState('full');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);
  const send = async e => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const d = await api({
        action: 'refund_request',
        email: email.trim(),
        kind,
        note
      });
      setDone(d);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return <section className="sc-section sc-refund" id="refund">
      <p className="sc-eyebrow">Refunds</p>
      <h2>Need a refund?</h2>
      <p className="sc-fine">
        Ask for a full refund, or a refund with part of the payment staying back for Scouter. You get a case
        number by email. Our team reviews every request, so this can take some time. Questions:{' '}
        <a href="mailto:contact@weybig.com">contact@weybig.com</a>.
      </p>
      {done ? <p className="sc-banner" role="status">
          {done.already ? 'You already have a refund request open.' : 'We got your refund request.'} Your case number is <strong>{done.case}</strong>. We have emailed it to you.
        </p> : !open ? <button type="button" className="sc-ghost" onClick={() => setOpen(true)}>
          Request a refund
        </button> : <form className="sc-refund-form" onSubmit={send}>
          <label>
            <span>The email you pre-ordered with</span>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
          </label>
          <fieldset>
            <label><input type="radio" name="rk" checked={kind === 'full'} onChange={() => setKind('full')} /> Full refund</label>
            <label><input type="radio" name="rk" checked={kind === 'part'} onChange={() => setKind('part')} /> Refund with part of the payment staying back for Scouter</label>
          </fieldset>
          <label>
            <span>Anything we should know? (optional)</span>
            <textarea rows={3} maxLength={500} value={note} onChange={e => setNote(e.target.value)} />
          </label>
          {error && <p className="sc-error" role="alert">{error}</p>}
          <button className="sc-cta" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send refund request'}</button>
          <p className="sc-fine">Refunds follow our <a href="/refund-cancellation">Refund &amp; Cancellation Policy</a>.</p>
        </form>}
    </section>;
}
function openCheckout(order, email) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const done = v => {
      if (!settled) {
        settled = true;
        resolve(v);
      }
    };
    const rzp = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: 'Weybig',
      description: 'Scouter pre-order (' + (poLevel(order.step || 2)?.name || 'Founding member') + ')',
      order_id: order.orderId,
      prefill: {
        name: order.firstName,
        email: order.email,
        contact: order.phone || ''
      },
      theme: {
        color: '#0B1719'
      },
      handler: async r => {
        try {
          await api({
            action: 'preorder_confirm',
            email,
            ...r
          });
          done('paid');
        } catch (err) {
          settled = true;
          reject(err);
        }
      },
      modal: {
        ondismiss: async () => {
          try {
            const d = await api({
              action: 'preorder_status',
              email,
              closed: true
            });
            done(d.status === 'paid' ? 'paid' : 'not_paid');
          } catch {
            done('not_paid');
          }
        }
      }
    });
    // A failed attempt: Razorpay keeps the window open for a retry; we tell our server so the owner sees it.
    rzp.on('payment.failed', () => {
      api({
        action: 'preorder_status',
        email,
        failed: true
      }).catch(() => {});
    });
    rzp.open();
  });
}
function AimLine() {
  return <svg className="sc-aim" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="scAim" x1="0" x2="1">
          <stop offset="0" stopColor="#3DF5E0" stopOpacity="0" />
          <stop offset="0.35" stopColor="#3DF5E0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#3DF5E0" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path className="sc-aim-path" d="M -40 520 L 760 250" />
      <path className="sc-aim-dash" d="M 760 250 C 860 230, 960 300, 1010 420" />
      <circle className="sc-aim-ball" cx="760" cy="250" r="14" />
    </svg>;
}
export default function ScouterPage() {
  const [{
    count,
    recent
  }, setWaitlist] = useWaitlist();
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState('free');
  const [step, setStep] = useState(2);
  const [currency, setCurrency] = useState('INR');
  const [verifyMsg, setVerifyMsg] = useState(null);
  const formRef = useRef(null);
  useTrackForm(formRef);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const token = q.get('verify');
    const email = q.get('e');
    if (!token || !email) return;
    api({
      action: 'verify',
      email,
      token
    }).then(d => setVerifyMsg({
      ok: true,
      text: `Email confirmed${d.firstName ? `, ${d.firstName}` : ''} — you are a verified player, #${d.position} on the Scouter waitlist.`
    })).catch(err => setVerifyMsg({
      ok: false,
      text: err.message
    }));
    window.history.replaceState(null, '', window.location.pathname);
  }, []);
  const onJoined = d => {
    track('joined');
    setResult(d);
    setWaitlist(w => ({
      count: typeof d.count === 'number' ? Math.max(d.count, w.count || 0) : w.count,
      recent: Array.isArray(d.recent) && d.recent.length ? d.recent : w.recent
    }));
    formRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };
  const toForm = () => formRef.current?.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
  const choose = (m, st) => {
    setMode(m);
    if (st) setStep(st);
    toForm();
  };
  return <>
      <Helmet>
        <title>Scouter — AI shot coach for snooker, pool & cue sports | Join the waitlist</title>
        <meta name="description" content="Scouter: see the easiest shot and how to aim it. In development. Join the waitlist free, or pre-order from ₹200 / $2 and get more in Scouter credit at launch." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" rel="stylesheet" />
        <meta property="og:title" content="Scouter — Aim smarter. Pot more." />
        <meta property="og:image" content="https://weybig.com/images/share/scouter.jpg" />
        <meta name="theme-color" content="#050B0D" />
      </Helmet>
      <style>{CSS}</style>

      <div className="sc">
        <header className="sc-top">
          <a href="/" className="sc-brand">
            WEYBIG
          </a>
          <span className="sc-top-right">
            <a href="/scouter/game/?weekly=1" className="sc-top-link">
              Games
            </a>
            <button type="button" className="sc-top-cta" onClick={toForm}>
              Join the waitlist
            </button>
          </span>
        </header>

        {verifyMsg && <div className={verifyMsg.ok ? 'sc-banner' : 'sc-banner is-bad'} role="status">
            {verifyMsg.ok ? '✓ ' : ''}
            {verifyMsg.text}
          </div>}
        <div className="sc-cover">
          <img src="/images/scouter/scouter-cover-four-games.webp" alt="Concept image: Scouter showing the line to aim in snooker, pool, bowling and golf." width="1640" height="624" fetchpriority="high" />
        </div>
        <section className="sc-hero">
          <AimLine />
          <div className="sc-hero-inner">
            <div className="sc-hero-copy">
              <p className="sc-eyebrow">Scouter · snooker, pool &amp; cue sports</p>
              <h1>
                Aim smarter.
                <br />
                <span>Pot more.</span>
              </h1>
              <p className="sc-lede">
                Scouter shows you the easiest pot first, and shows you how to aim it.
              </p>
              <p className="sc-glasses">
                <strong>Scouter: in development.</strong>
              </p>
              <CountLine count={count} />
              {}
              <div className="sc-games">
                <a className="sc-game sc-game-prize" href="/scouter/game/?weekly=1">
                  <b>🏆 Weekly challenge</b>
                  <span>Same 10 tables for everyone. Top 3 each week win goodies.</span>
                </a>
                <a className="sc-game" href="/scouter/game">
                  <b>🎱 Pot Rush 3D</b>
                  <span>Race the ghosts or a friend. Just for fun.</span>
                </a>
              </div>
              <div className="sc-card" ref={formRef}>
                {result ? <Joined result={result} /> : <>
                    <div className="sc-modes" role="tablist" aria-label="How do you want to join?">
                      <button type="button" role="tab" aria-selected={mode === 'free'} className={mode === 'free' ? 'is-on' : ''} onClick={() => setMode('free')}>
                        <strong>Join free</strong>
                        <span>Launch news</span>
                      </button>
                      <button type="button" role="tab" aria-selected={mode === 'preorder'} className={mode === 'preorder' ? 'is-on is-hot' : 'is-hot'} onClick={() => setMode('preorder')}>
                        <strong>Pre-order from {PREORDER_PRICE}</strong>
                        <span>Founding member perks</span>
                      </button>
                    </div>
                    {mode === 'preorder' && <p className="sc-mode-note">
                        Choose ₹200, ₹500 or ₹1,000 (or $2, $5 or $10) and get more in Scouter credit at launch. Refundable until launch (payment, bank and other charges deducted).
                      </p>}
                    <JoinForm key={mode} mode={mode} onJoined={onJoined} step={step} setStep={setStep} currency={currency} setCurrency={setCurrency} />
                  </>}
              </div>
            </div>
            <figure className="sc-poster">
              <img src="/images/scouter/scouter-hero.webp" alt="Concept image: a player lines up a snooker shot; Scouter shows where to aim at the red." width="635" height="649" />
            </figure>
          </div>
        </section>

        <RecentlyJoined count={count} recent={recent} mine={result?.position || 0} />

        <section className="sc-section">
          <p className="sc-eyebrow">Concept</p>
          <h2>Scouter, in development.</h2>
          <figure className="sc-product">
            <img src="/images/scouter/scouter-glasses.webp" alt="Concept image: Scouter glasses seen from the player's side: through the lenses, Scouter shows where to aim." width="1600" height="960" loading="lazy" />
            <figcaption>Concept picture of the final product. The design may change before launch.</figcaption>
          </figure>
          <figure className="sc-product">
            <img src="/images/scouter/scouter-glasses-ghost-ball.webp" alt="Concept image: the player's view through Scouter glasses. A glowing ring next to a red ball shows where the white should meet it." width="1600" height="960" loading="lazy" />
            <figcaption>Concept picture: another way Scouter may show where to aim, a ghost ball where the white should meet the red. We are still testing which view helps players most.</figcaption>
          </figure>
        </section>

        <section className="sc-section">
          <p className="sc-eyebrow">How it works</p>
          <h2>Three seconds from “where do I aim?” to “got it”.</h2>
          <ol className="sc-steps">
            {STEPS.map(s => <li key={s.n}>
                <span className="sc-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>)}
          </ol>
        </section>

        <section className="sc-section sc-felt">
          <p className="sc-eyebrow">For every player</p>
          <h2>Learn faster. Play smarter. At your level.</h2>
          <div className="sc-levels">
            {LEVELS.map(l => <div key={l.name} className="sc-level">
                <h3>{l.name}</h3>
                <p>{l.text}</p>
              </div>)}
          </div>
        </section>

        <section className="sc-section" id="founding">
          <p className="sc-eyebrow">Founding members</p>
          <h2>Pre-order from {PREORDER_PRICE}. Get more at launch.</h2>
          <div className="sc-tiers">
            <div className="sc-tier">
              <h3>Free waitlist</h3>
              <ul>
                {FREE_PERKS.map(t => <li key={t}>{t}</li>)}
              </ul>
            </div>
            {PO_LEVELS.map(l => <div key={l.step} className={'sc-tier' + (l.step === 10 ? ' sc-tier-hot' : '')}>
                <h3>
                  {l.name} <span>{poPrice('INR', l.step)} / {poPrice('USD', l.step)}</span>
                </h3>
                <p className="sc-credit">
                  <strong>{poCredit('INR', l.step)} / {poCredit('USD', l.step)}</strong> of Scouter credit at launch
                </p>
                <ul>
                  {l.perks.map(t => <li key={t}>{t}</li>)}
                </ul>
                <button type="button" className={l.step === 10 ? 'sc-cta' : 'sc-ghost'} onClick={() => choose('preorder', l.step)}>
                  Pre-order {poPrice('INR', l.step)} / {poPrice('USD', l.step)}
                </button>
              </div>)}
          </div>
          <div className="sc-choose">
            <p className="sc-fine">{ACCESS_NOTE} {CREDIT_RULES} Refundable until launch (payment, bank and other charges deducted). Paying in US dollars opens soon.</p>
            <button type="button" className="sc-ghost" onClick={() => choose('free')}>
              Or join the free waitlist
            </button>
            <p className="sc-fine">Already joined free? Choose Pre-order and use the same email — you keep your place.</p>
          </div>
        </section>

        <section className="sc-section sc-faq">
          <p className="sc-eyebrow">Questions</p>
          <h2>Good to know</h2>
          {FAQ.map(f => <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>)}
        </section>

        <section className="sc-final">
          <h2>
            Aim smarter. <span>Pot more.</span>
          </h2>
          <CountLine count={count} />
          {!result && <button type="button" className="sc-cta sc-cta-wide" onClick={toForm}>
              Join the waitlist
            </button>}
          <p className="sc-fine">Images show the planned experience; features may change before launch.</p>
        </section>

        <RefundRequest />

        <footer className="sc-foot">
          <span>© {new Date().getFullYear()} Weybig</span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="mailto:contact@weybig.com">contact@weybig.com</a>
          <span className="sc-foot-note">Scouter app and Scouter glasses are in development.</span>
        </footer>
      </div>
    </>;
}
const CSS = `
.sc{--bg:#050B0D;--surface:#0B1719;--line:#173033;--text:#E6F4F2;--muted:#8FAAA6;--neon:#3DF5E0;--neon-ink:#022A26;--felt:#0C4A33;--err:#FF8A80;
  min-height:100vh;background:radial-gradient(1200px 600px at 75% -10%,rgba(61,245,224,.10),transparent 60%),var(--bg);color:var(--text);
  font-family:'DM Sans',system-ui,sans-serif;overflow-x:hidden}
.sc h1,.sc h2,.sc h3,.sc-brand,.sc-cta,.sc-top-cta{font-family:'Barlow Condensed','DM Sans',sans-serif;text-transform:uppercase;letter-spacing:.01em}
.sc-top{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:14px clamp(16px,4vw,48px);
  background:rgba(5,11,13,.72);backdrop-filter:blur(10px);border-bottom:1px solid rgba(61,245,224,.08)}
.sc-brand{font-weight:800;font-size:22px;letter-spacing:.08em;color:var(--text);text-decoration:none}
.sc-top-cta{background:transparent;color:var(--neon);border:1px solid rgba(61,245,224,.5);border-radius:999px;padding:8px 18px;font-weight:700;font-size:16px;cursor:pointer}
.sc-top-cta:hover{background:rgba(61,245,224,.1)}
.sc-cover{padding:clamp(12px,2vw,20px) clamp(16px,4vw,48px) 0;max-width:1400px;margin:0 auto}
.sc-cover img{display:block;width:100%;height:auto;border-radius:clamp(12px,1.6vw,20px);box-shadow:0 20px 60px rgba(0,0,0,.45)}
.sc-hero{position:relative;padding:clamp(28px,6vw,72px) clamp(16px,4vw,48px) clamp(40px,7vw,96px)}
.sc-aim{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.55}
.sc-aim-path{fill:none;stroke:url(#scAim);stroke-width:3;stroke-dasharray:1000;stroke-dashoffset:1000;animation:scDraw 1.6s .2s ease-out forwards;filter:drop-shadow(0 0 8px #3DF5E0)}
.sc-aim-dash{fill:none;stroke:#3DF5E0;stroke-opacity:.6;stroke-width:2;stroke-dasharray:6 10;opacity:0;animation:scFade .6s 1.7s forwards}
.sc-aim-ball{fill:none;stroke:#3DF5E0;stroke-width:2;opacity:0;animation:scFade .5s 1.6s forwards;filter:drop-shadow(0 0 10px #3DF5E0)}
@keyframes scDraw{to{stroke-dashoffset:0}}@keyframes scFade{to{opacity:1}}
.sc-hero-inner{position:relative;max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(24px,4vw,56px);align-items:center}
.sc-eyebrow{color:var(--neon);font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;margin:0 0 10px}
.sc h1{font-size:clamp(46px,7.4vw,92px);line-height:.92;font-weight:800;margin:0 0 18px;text-wrap:balance}
.sc h1 span{color:var(--neon);text-shadow:0 0 28px rgba(61,245,224,.35)}
.sc-product{margin:24px 0 0}
.sc-product img{display:block;width:100%;height:auto;border-radius:20px;border:1px solid rgba(61,245,224,.35)}
.sc-product figcaption{margin-top:12px;color:var(--muted);font-size:15px}
.sc-glasses{margin:18px 0 20px;padding:14px 18px;max-width:34em;border:1px solid #3df5e0;border-radius:14px;background:rgba(61,245,224,.1);color:#e9fffb;font-size:17px;line-height:1.5}
.sc-glasses strong{color:#3df5e0}
.sc-lede{color:var(--muted);font-size:clamp(16px,1.6vw,19px);line-height:1.55;max-width:34em;margin:0 0 18px}
.sc-count{display:inline-flex;align-items:center;gap:10px;font-size:15px;color:var(--text);background:rgba(61,245,224,.07);border:1px solid rgba(61,245,224,.22);
  padding:8px 14px;border-radius:999px;margin-bottom:18px}
.sc-count strong{color:var(--neon);font-variant-numeric:tabular-nums}
.sc-pulse{width:8px;height:8px;border-radius:50%;background:var(--neon);box-shadow:0 0 0 0 rgba(61,245,224,.6);animation:scPulse 1.8s infinite}
@keyframes scPulse{70%{box-shadow:0 0 0 10px rgba(61,245,224,0)}100%{box-shadow:0 0 0 0 rgba(61,245,224,0)}}
.sc-card{background:linear-gradient(180deg,rgba(17,35,38,.92),rgba(9,20,22,.92));border:1px solid rgba(61,245,224,.18);border-radius:20px;
  padding:clamp(18px,2.4vw,26px);box-shadow:0 20px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.04);max-width:560px}
.sc-form{display:grid;gap:14px;min-width:0}
.sc-form *,.sc-form *::before,.sc-form *::after{box-sizing:border-box}
.sc-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.sc-field{display:grid;gap:6px;font-size:14px;color:var(--muted);min-width:0}
.sc-field em{font-style:normal;color:var(--neon);opacity:.85}
.sc-field input{width:100%;min-width:0;background:#06100F;border:1px solid var(--line);color:var(--text);border-radius:12px;padding:13px 14px;font-size:16px;outline:none;transition:border-color .15s,box-shadow .15s}
.sc-field input::placeholder{color:#4F6966}
.sc-field input:focus{border-color:var(--neon);box-shadow:0 0 0 3px rgba(61,245,224,.18)}
.sc-field input[readonly]{opacity:.75}
.sc-field small{font-size:13px;line-height:1.45;color:var(--muted)}
.sc-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.sc-cta{width:100%;background:var(--neon);color:var(--neon-ink);border:0;border-radius:14px;padding:14px 22px;font-weight:800;font-size:22px;cursor:pointer;
  box-shadow:0 0 0 1px rgba(61,245,224,.4),0 10px 30px rgba(61,245,224,.25);transition:transform .12s,box-shadow .12s}
.sc-cta:hover{transform:translateY(-1px);box-shadow:0 0 0 1px rgba(61,245,224,.6),0 14px 38px rgba(61,245,224,.35)}
.sc-cta:disabled{opacity:.6;cursor:wait;transform:none}
.sc-cta:focus-visible,.sc-top-cta:focus-visible,.sc-ghost:focus-visible,.sc summary:focus-visible{outline:2px solid #fff;outline-offset:3px}
.sc-fine{font-size:12.5px;line-height:1.5;color:#6F8B87;margin:0}
.sc-fine a{color:var(--muted);text-decoration:underline}
.sc-error{color:var(--err);font-size:14px;margin:0}
.sc-gbtn{min-height:44px}
.sc-or{display:flex;align-items:center;gap:10px;color:#5E7A76;font-size:13px}
.sc-or::before,.sc-or::after{content:'';flex:1;height:1px;background:var(--line)}
.sc-gnote{font-size:14px;color:var(--muted);margin:0}
.sc-gone{text-align:center;font-size:13px;margin-top:-4px}
.sc-addphone{display:grid;gap:10px;text-align:left;margin-top:6px}
.sc-link{background:none;border:0;color:var(--neon);text-decoration:underline;cursor:pointer;padding:0;font:inherit}
.sc-joined{text-align:left;display:grid;gap:8px}
.sc-joined h3{font-size:34px;margin:0;font-weight:800}
.sc-joined p{margin:0;color:var(--muted)}
.sc-pos{font-size:18px;color:var(--text)!important}
.sc-pos strong{color:var(--neon);font-variant-numeric:tabular-nums}
.sc-tick{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--neon);color:var(--neon-ink);font-weight:800;font-size:22px;box-shadow:0 0 30px rgba(61,245,224,.45)}
.sc-ghost{justify-self:start;margin-top:6px;background:transparent;color:var(--neon);border:1px solid rgba(61,245,224,.4);border-radius:999px;padding:9px 16px;font-size:15px;cursor:pointer}
.sc-board{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(20px,4vw,48px);align-items:start;padding-top:clamp(24px,4vw,48px)!important}
.sc-board-total{background:var(--surface);border:1px solid rgba(61,245,224,.22);border-radius:22px;padding:28px;text-align:left;
  box-shadow:inset 0 0 60px rgba(61,245,224,.05)}
.sc-big{font-family:'Barlow Condensed','DM Sans',sans-serif;font-weight:800;font-size:clamp(72px,10vw,120px);line-height:.9;color:var(--neon);
  text-shadow:0 0 34px rgba(61,245,224,.35);font-variant-numeric:tabular-nums}
.sc-big-label{margin:6px 0 0;color:var(--muted);font-size:17px}
.sc-board-h{font-size:clamp(28px,3.4vw,40px)!important;margin:0 0 14px!important}
.sc-empty{color:var(--muted);margin:0}
.sc-recent{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.sc-recent li{display:grid;grid-template-columns:76px 1fr auto;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--line);
  border-radius:14px;padding:12px 16px;font-variant-numeric:tabular-nums}
.sc-recent li.is-you{border-color:var(--neon);box-shadow:0 0 0 1px rgba(61,245,224,.35),0 0 24px rgba(61,245,224,.12)}
.sc-rpos{color:var(--neon);font-weight:700;font-family:'Barlow Condensed','DM Sans',sans-serif;font-size:22px}
.sc-rname{font-size:17px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-rname em{font-style:normal;color:var(--neon);font-size:14px}
.sc-rago{color:#6F8B87;font-size:13px}
.sc-pre{margin-top:6px;display:grid;gap:10px;padding:16px;border-radius:16px;border:1px solid rgba(61,245,224,.35);
  background:linear-gradient(180deg,rgba(61,245,224,.08),rgba(61,245,224,.02))}
.sc-pre p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.5}
.sc-pre-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.sc-pre-head strong{font-family:'Barlow Condensed','DM Sans',sans-serif;text-transform:uppercase;font-size:24px;letter-spacing:.01em}
.sc-pre-badge{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--neon-ink);background:var(--neon);border-radius:999px;padding:4px 10px}
.sc-pre-paid{gap:4px}
.sc-pre-paid strong{color:var(--neon);font-size:18px}
.sc-pre-paid span{color:var(--muted);font-size:14px}
.sc-pre-standalone{max-width:560px}
.sc-pre-wrap{margin-top:28px;display:grid;gap:10px}
.sc-pre-lead{margin:0;color:var(--muted)}
.sc-tiers{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:16px;align-items:start}
.sc-tier{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:22px}
.sc-tier h3{font-size:28px;margin:0 0 12px;font-weight:800}
.sc-tier h3 span{color:var(--neon);margin-left:6px}
.sc-tier > ul:not(.sc-perks){margin:0;padding-left:20px;color:var(--muted);line-height:1.9;list-style:disc}
.sc-tier > ul:not(.sc-perks) li::marker{color:var(--neon)}
.sc-tier-hot{border-color:rgba(61,245,224,.4);box-shadow:0 0 40px rgba(61,245,224,.08)}
.sc-tier-hot .sc-perks{grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:12px}
.sc-perks h4{font-family:'Barlow Condensed','DM Sans',sans-serif;text-transform:uppercase;font-size:22px;margin:0 0 6px;font-weight:700}
.sc-modes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.sc-modes button{display:grid;gap:2px;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:#06100F;color:var(--text);cursor:pointer}
.sc-modes button strong{font-family:'Barlow Condensed','DM Sans',sans-serif;text-transform:uppercase;font-size:21px;letter-spacing:.01em}
.sc-modes button span{font-size:13px;color:var(--muted)}
.sc-modes button.is-hot strong{color:var(--neon)}
.sc-modes button.is-on{border-color:var(--neon);box-shadow:0 0 0 1px rgba(61,245,224,.35),0 0 24px rgba(61,245,224,.12);background:rgba(61,245,224,.06)}
.sc-modes button:focus-visible{outline:2px solid #fff;outline-offset:3px}
.sc-amount{margin:4px 0 14px}
.sc-amount-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;font-size:14px;color:var(--muted)}
.sc-amount-head select{border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--text);border-radius:10px;padding:7px 10px;font:inherit;font-size:14px}
.sc-amount-head select option{background:#0b1416;color:#e8f3f1}
.sc-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.sc-po-levels{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.sc-po-levels button{display:grid;gap:4px;align-content:start;text-align:left;border:1px solid var(--line);background:rgba(255,255,255,.02);color:var(--text);border-radius:12px;padding:12px;font:inherit;cursor:pointer;transition:border-color .15s,background .15s}
.sc-po-levels button strong{font-size:24px;line-height:1.1;font-variant-numeric:tabular-nums}
.sc-po-levels .sc-lv-name{font-size:13px;font-weight:600;line-height:1.25;min-height:2.5em}
.sc-po-levels .sc-lv-credit{font-size:12.5px;color:var(--muted)}
.sc-po-levels button.is-on{border-color:var(--neon);background:rgba(61,245,224,.10);box-shadow:0 0 0 1px var(--neon)}
.sc-po-levels button.is-on strong{color:var(--neon)}
.sc-po-levels button:focus-visible,.sc-amount-head select:focus-visible{outline:2px solid var(--neon);outline-offset:2px}
@media (max-width:420px){.sc-po-levels button{padding:10px 8px}.sc-po-levels button strong{font-size:20px}}
.sc-credit{margin:0 0 10px;color:var(--muted)}
.sc-credit strong{color:var(--neon)}
.sc-refund-form{display:grid;gap:12px;max-width:520px}
.sc-refund-form label{display:grid;gap:6px;font-size:14.5px}
.sc-refund-form fieldset{border:0;padding:0;margin:0;display:grid;gap:8px}
.sc-refund-form fieldset label{display:flex;gap:8px;align-items:flex-start}
.sc-refund-form input[type=email],.sc-refund-form textarea{border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--text);border-radius:10px;padding:10px 12px;font:inherit}
.sc-po-perks{border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 12px;background:rgba(255,255,255,.02)}
.sc-po-perks p{margin:0 0 6px;font-size:14.5px}
.sc-po-perks ul{list-style:disc;margin:0 0 8px;padding-left:18px;color:var(--muted);font-size:14px;line-height:1.6}
.sc-po-perks li::marker{color:var(--neon)}
.sc-po-perks small{display:block;color:var(--muted);font-size:12.5px}
.sc-mode-note{margin:0 0 12px;color:var(--muted);font-size:14.5px;line-height:1.5}
.sc-games{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 16px;max-width:560px}
.sc-game{display:grid;gap:3px;padding:12px 14px;border-radius:14px;border:1px solid rgba(61,245,224,.35);background:rgba(61,245,224,.06);color:var(--text);text-decoration:none;font-size:13px;line-height:1.35}
.sc-game b{color:var(--neon);font-size:15px}
.sc-game:hover{border-color:var(--neon);background:rgba(61,245,224,.12)}
.sc-game-prize{border-color:rgba(242,194,48,.55);background:rgba(242,194,48,.08)}
.sc-game-prize b{color:#F2C230}
.sc-top-right{display:flex;align-items:center;gap:14px}
.sc-top-link{color:var(--neon);text-decoration:none;font-weight:600}
@media (max-width:520px){.sc-games{grid-template-columns:1fr}}
.sc-choose{margin-top:28px;display:grid;gap:10px;max-width:420px}
.sc-choose .sc-ghost{justify-self:stretch;text-align:center}
.sc-check{margin:4px 0 0!important;font-size:14px;color:var(--text)!important;background:rgba(61,245,224,.07);border:1px solid rgba(61,245,224,.2);border-radius:12px;padding:10px 12px}
.sc-banner{margin:16px auto 0;max-width:1180px;width:calc(100% - 32px);padding:14px 18px;border-radius:14px;background:rgba(61,245,224,.12);border:1px solid rgba(61,245,224,.45);color:var(--text);font-weight:600}
.sc-banner.is-bad{background:rgba(255,138,128,.1);border-color:rgba(255,138,128,.5)}
.sc-poster{margin:0;position:relative;border-radius:24px;overflow:hidden;border:1px solid rgba(61,245,224,.25);box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 60px rgba(61,245,224,.12);transform:rotate(1.2deg)}
.sc-poster img{display:block;width:100%;height:auto}
.sc-section{max-width:1180px;margin:0 auto;padding:clamp(48px,7vw,96px) clamp(16px,4vw,48px)}
.sc h2{font-size:clamp(34px,4.6vw,56px);line-height:1;font-weight:800;margin:0 0 28px;max-width:18em;text-wrap:balance}
.sc-steps{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.sc-steps li,.sc-perks li,.sc-level{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:22px}
.sc-steps h3,.sc-perks h3,.sc-level h3{font-size:26px;margin:10px 0 8px;font-weight:700}
.sc-steps p,.sc-perks p,.sc-level p{margin:0;color:var(--muted);line-height:1.55}
.sc-step-n{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--neon);color:var(--neon);font-weight:700;font-variant-numeric:tabular-nums}
.sc-next{margin:22px 0 0;color:var(--muted);max-width:52em}
.sc-next strong{color:var(--text)}
.sc-felt{max-width:none;background:radial-gradient(900px 400px at 20% 0%,rgba(12,74,51,.55),transparent 70%),linear-gradient(180deg,#071613,#050B0D)}
.sc-felt > *{max-width:1180px;margin-left:auto;margin-right:auto}
.sc-levels{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.sc-level{background:rgba(6,30,22,.7);border-color:rgba(61,245,224,.12)}
.sc-perks{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}
.sc-perks li{position:relative;overflow:hidden}
.sc-perks li::after{content:'';position:absolute;right:-30px;top:-30px;width:90px;height:90px;border-radius:50%;border:1px solid rgba(61,245,224,.18)}
.sc-faq details{border-top:1px solid var(--line);padding:16px 0;max-width:820px}
.sc-faq details:last-of-type{border-bottom:1px solid var(--line)}
.sc summary{cursor:pointer;font-size:18px;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:16px}
.sc summary::after{content:'+';color:var(--neon);font-size:22px;line-height:1}
.sc details[open] summary::after{content:'–'}
.sc-faq p{color:var(--muted);line-height:1.6;margin:10px 0 0;max-width:46em}
.sc-final{text-align:center;padding:clamp(56px,8vw,110px) 16px;border-top:1px solid var(--line);background:radial-gradient(700px 300px at 50% 100%,rgba(61,245,224,.12),transparent 70%)}
.sc-final h2{margin:0 auto 18px}
.sc-final h2 span{color:var(--neon)}
.sc-final .sc-count{margin-bottom:22px}
.sc-cta-wide{display:block;width:auto;margin:0 auto 18px;min-width:min(320px,100%)}
.sc-foot{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;padding:26px 16px;color:#5E7A76;font-size:14px;border-top:1px solid var(--line)}
.sc-foot a{color:var(--muted);text-decoration:none}
.sc-foot a:hover{color:var(--neon)}
.sc-foot-note{flex-basis:100%;text-align:center;font-size:12px;opacity:.8}
@media (max-width:900px){
  .sc-hero-inner{grid-template-columns:1fr}
  .sc-poster{max-width:420px;margin:0 auto;transform:none}
  .sc-steps,.sc-levels,.sc-board,.sc-tiers{grid-template-columns:1fr}
}
@media (max-width:520px){.sc-row{grid-template-columns:1fr}.sc-cta{font-size:20px}}
@media (prefers-reduced-motion:reduce){.sc *{animation:none!important;transition:none!important}.sc-aim-path{stroke-dashoffset:0}.sc-aim-dash,.sc-aim-ball{opacity:1}}
`;
