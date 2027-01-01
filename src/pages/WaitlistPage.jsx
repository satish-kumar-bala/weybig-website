import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams } from 'react-router-dom';
import { WAITLIST_URL, WAITLIST_GOOGLE_CLIENT_ID } from '@/config/scouter.js';
import { visitSource, IN_APP, track, useTrackForm } from '@/lib/track.js';
async function api(body) {
  const r = await fetch(WAITLIST_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.message || 'Something went wrong. Please try again.');
    e.status = d.status;
    throw e;
  }
  return d;
}
// A visitor from an ad (utm tag) gets the short form: no referral code box unless the link carries one.
const FROM_AD = typeof window !== 'undefined' && (() => { const q = new URLSearchParams(window.location.search); return !!q.get('utm_source') && !q.get('ref'); })();
const SHOWCASE = {
  scouter: {
    art: '/images/scouter/scouter-glasses-player-view.webp',
    banner: '/images/scouter/scouter-glasses-player-view.webp',
    cover: '/images/scouter/scouter-cover-four-games.webp',
    coverAlt: 'Concept image: Scouter smart glasses showing the line to aim in snooker, pool, bowling and golf.',
    alt: "Concept image: the player's view through Scouter smart glasses, showing where to aim at the red.",
    concept: true,
    heading: 'What Scouter does for you',
    points: [['🎯', 'Aim help, in your view', 'See where to aim, right in your glasses.'], ['🎱', 'The easiest pot first', 'Scouter picks the easiest ball to pot and shows it.'], ['🙌', 'Both hands on the cue', 'Made for smart glasses: nothing to hold while you play.'], ['🛠️', 'In development', 'The phone version is only our prototype. Join to hear first when it launches.']]
  },
  handy: {
    art: '/images/handy/handy-card.webp',
    banner: '/images/handy/handy-banner.webp',
    alt: 'Handy: friendly AI bots that open apps, automate routines, set reminders and sort files on your phone.',
    heading: 'What Handy does for you',
    points: [['📱', 'Opens your apps', 'Say what you want; a bot does the tapping.'], ['⚡', 'Automates routines', 'The things you do every day, done for you.'], ['🔔', 'Sets reminders', 'Never miss the thing that matters.'], ['🖼️', 'Sorts photos and files', 'Your phone, tidy without effort.'], ['🤖', 'Your own bots', 'Create and control AI bots for your own jobs.']]
  }
};
const CSS = `
.wl{min-height:100vh;background:radial-gradient(1200px 600px at 50% -10%,#0f3b38 0%,#07161a 55%,#050d10 100%);color:#e8f6f4;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;padding:0 16px 28px}
.wl-bar{width:100%;max-width:1040px;display:flex;justify-content:space-between;align-items:center;padding:14px 4px}
.wl-bar a{color:#b9d3cf;text-decoration:none;font-size:14px}
.wl-bar .wl-logo{display:flex;align-items:center;gap:8px;color:#e8f6f4;font-weight:800;font-size:17px}
.wl-logo i{font-style:normal;width:28px;height:28px;border-radius:8px;background:#3DF5E0;color:#022A26;display:grid;place-items:center;font-size:15px}
.wl-cover{width:100%;max-width:1040px;margin:4px 0 20px}
.wl-cover img{display:block;width:100%;height:auto;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.45)}
@media (max-width:860px){.wl-cover{max-width:440px;margin:0 0 14px}.wl-cover img{border-radius:14px}}
.wl-main{flex:1;width:100%;display:flex;align-items:center;justify-content:center}
.wl-main.wl-has{display:grid;grid-template-columns:minmax(0,1fr) 440px;grid-template-areas:"art card" "feats card";gap:22px 40px;max-width:1040px;align-items:start;padding-top:12px}
.wl-art{grid-area:art;margin:0;position:relative}
.wl-concept{position:absolute;left:12px;bottom:12px;background:rgba(5,13,16,.75);color:#e8f6f4;font-size:12px;padding:4px 9px;border-radius:999px}
.wl-art img{display:block;width:100%;max-width:440px;height:auto;margin:0 auto;border-radius:22px;box-shadow:0 20px 60px rgba(123,92,240,.28)}
.wl-feats{grid-area:feats;max-width:440px;margin:0 auto;width:100%}
.wl-feats h2{font-size:18px;margin:0 0 12px;color:#e8f6f4}
.wl-feats ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.wl-feats li{display:flex;gap:12px;align-items:flex-start;background:rgba(10,30,32,.6);border:1px solid rgba(61,245,224,.12);border-radius:14px;padding:10px 12px}
.wl-feats li span{font-size:22px;line-height:1}
.wl-feats li b{display:block;font-size:15px}
.wl-feats li small{color:#9fbdb9;font-size:13px}
.wl-main.wl-has .wl-card{grid-area:card;position:sticky;top:16px}
@media (max-width:860px){
  .wl-main.wl-has{grid-template-columns:1fr;grid-template-areas:"art" "card" "feats";max-width:440px;gap:18px;padding-top:0}
  .wl-main.wl-has .wl-card{position:static}
}
.wl-card{width:100%;max-width:440px;background:rgba(10,30,32,.78);border:1px solid rgba(61,245,224,.18);border-radius:22px;padding:28px 24px;box-shadow:0 20px 60px rgba(0,0,0,.45)}
.wl-kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#8fb9b4;margin:0 0 10px}
.wl h1{font-size:40px;line-height:1.05;margin:0 0 8px;color:#3DF5E0;font-weight:800}
.wl-tag{font-size:19px;font-weight:600;margin:0 0 10px}
.wl-blurb{color:#b9d3cf;font-size:15px;line-height:1.5;margin:0 0 18px}
.wl-count{font-size:14px;color:#8fb9b4;margin:0 0 18px}
.wl-count b{color:#e8f6f4}
.wl-g{display:flex;justify-content:center;min-height:44px;margin:4px 0 8px}
.wl-gone{text-align:center;color:#8fb3ae;font-size:13px;margin:8px 0 0}
.wl-or{display:flex;align-items:center;gap:10px;color:#6f8f8b;font-size:12px;margin:12px 0}
.wl-or:before,.wl-or:after{content:"";flex:1;height:1px;background:rgba(255,255,255,.12)}
.wl-f{display:block;margin:0 0 12px}
.wl-f span{display:block;font-size:13px;color:#b9d3cf;margin:0 0 5px}
.wl-f em{font-style:normal;color:#6f8f8b}
.wl-f input{width:100%;box-sizing:border-box;background:#06181b;border:1px solid rgba(255,255,255,.14);border-radius:12px;color:#e8f6f4;font-size:16px;padding:12px 14px;outline:none}
.wl-f input:focus{border-color:#3DF5E0}
.wl-f input[readonly]{opacity:.75}
.wl-btn{width:100%;border:0;border-radius:14px;background:#3DF5E0;color:#022A26;font-weight:800;font-size:17px;padding:14px;cursor:pointer;margin-top:4px}
.wl-btn:disabled{opacity:.6;cursor:default}
.wl-link{background:none;border:0;color:#3DF5E0;text-decoration:underline;cursor:pointer;padding:0;font-size:inherit}
.wl-err{color:#ff8a8a;font-size:14px;margin:6px 0 10px}
.wl-note{background:rgba(61,245,224,.08);border:1px solid rgba(61,245,224,.2);border-radius:12px;padding:10px 12px;font-size:14px;margin:0 0 14px}
.wl-fine{font-size:12px;color:#6f8f8b;line-height:1.5;margin:14px 0 0}
.wl-fine a{color:#8fb9b4}
.wl-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.wl-done{text-align:center}
.wl-done .wl-pos{font-size:56px;font-weight:800;color:#3DF5E0;margin:6px 0}
.wl-foot{text-align:center;margin-top:16px;font-size:12px;color:#6f8f8b}
.wl-foot a{color:#8fb9b4;text-decoration:none}
`;
export default function WaitlistPage() {
  const {
    product = ''
  } = useParams();
  const [info, setInfo] = useState(null);
  const [loadErr, setLoadErr] = useState('');
  const [done, setDone] = useState(null);
  const cardRef = useRef(null);
  useTrackForm(cardRef);
  const [verifyMsg, setVerifyMsg] = useState('');
  useEffect(() => {
    api({
      action: 'product_info',
      ...(product ? {
        product
      } : {})
    }).then(setInfo).catch(e => setLoadErr(e.message));
  }, [product]);
  useEffect(() => {
    if (!info) return;
    const q = new URLSearchParams(window.location.search);
    const token = q.get('verify');
    const e = q.get('e');
    if (!token || !e) return;
    api({
      action: 'verify',
      product: info.id,
      email: e,
      token
    }).then(d => setVerifyMsg(`Thanks${d.firstName ? ', ' + d.firstName : ''} — your email is confirmed. You are #${d.position} on the ${info.name} waitlist.`)).catch(err => setVerifyMsg(err.message)).finally(() => window.history.replaceState(null, '', window.location.pathname));
  }, [info]);
  const title = info ? `Join the ${info.name} waitlist — Weybig` : 'Join the waitlist — Weybig';
  const show = SHOWCASE[info?.id || product] || null;
  return <div className="wl">
      <Helmet>
        <title>{title}</title>
        {info && <meta name="description" content={`${info.tagline} ${info.blurb}`.trim()} />}
        {info && <meta property="og:title" content={`${info.name} — join the waitlist`} />}
        {info && <meta property="og:description" content={info.tagline} />}
      </Helmet>
      <style>{CSS}</style>
      <header className="wl-bar">
        <a className="wl-logo" href="/"><i>W</i>Weybig</a>
        <a href="/products">All products →</a>
      </header>
      {show?.cover && <div className="wl-cover">
          <img src={show.cover} alt={show.coverAlt} width="1640" height="624" fetchpriority="high" />
        </div>}
      <div className={`wl-main${show ? ' wl-has' : ''}`}>
      {show && <figure className="wl-art">
          <picture>
            <source media="(max-width:860px)" srcSet={show.banner} />
            <img src={show.art} alt={show.alt} width="414" height="414" />
          </picture>
          {show.concept && <figcaption className="wl-concept">Concept image</figcaption>}
        </figure>}
      <div className="wl-card" ref={cardRef}>
        {loadErr ? <>
            <p className="wl-kicker">Weybig</p>
            <p className="wl-tag">{loadErr}</p>
            <p className="wl-blurb">
              See everything we make at <a className="wl-link" href="/products">weybig.com/products</a>.
            </p>
          </> : !info ? <p className="wl-blurb">Loading…</p> : <>
            <p className="wl-kicker">Weybig · coming soon</p>
            <h1>{info.name}</h1>
            {info.tagline && <p className="wl-tag">{info.tagline}</p>}
            {verifyMsg && <p className="wl-note">{verifyMsg}</p>}
            {done ? <Done info={info} done={done} /> : !info.open ? <p className="wl-blurb">This waitlist is closed for now. Thank you for your interest.</p> : <>
                {info.blurb && <p className="wl-blurb">{info.blurb}</p>}
                {info.count > 0 && <p className="wl-count">
                    <b>{info.count.toLocaleString('en-IN')}</b> {info.count === 1 ? 'person has' : 'people have'} joined
                  </p>}
                <JoinForm info={info} onJoined={(d) => { track('joined'); setDone(d); }} />
              </>}
          </>}
      </div>
      {show && <section className="wl-feats" aria-label={show.heading}>
          <h2>{show.heading}</h2>
          <ul>
            {show.points.map(([icon, head, text]) => <li key={head}><span aria-hidden="true">{icon}</span><div><b>{head}</b><small>{text}</small></div></li>)}
          </ul>
        </section>}
      </div>
    </div>;
}
function Done({
  info,
  done
}) {
  return <div className="wl-done">
      <p className="wl-tag">
        {done.status === 'already' ? `You are already on the list${done.firstName ? ', ' + done.firstName : ''}.` : `You're in${done.firstName ? ', ' + done.firstName : ''}!`}
      </p>
      <div className="wl-pos">#{done.position}</div>
      <p className="wl-blurb">
        Your place on the {info.name} waitlist. That's it, you're done.
      </p>
      {done.googleCredential && !done.phoneGiven && <AddPhone info={info} done={done} />}
      <p className="wl-foot">
        <a href="/">weybig.com</a>
      </p>
    </div>;
}
function AddPhone({
  info,
  done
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
        product: info.id,
        firstName: '',
        email: done.email,
        phone: phone.trim(),
        googleCredential: done.googleCredential
      });
      setState('saved');
    } catch (err) {
      setError(err.message);
      setState('');
    }
  };
  if (state === 'saved') return <p className="wl-note">Phone saved. We will reach you on WhatsApp for offers, contests and events.</p>;
  return <form onSubmit={save} noValidate>
      <label className="wl-f">
        <span>
          Add your phone / WhatsApp <em>(optional)</em>
        </span>
        <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} />
      </label>
      {error && <p className="wl-err" role="alert">
          {error}
        </p>}
      <button className="wl-btn" type="submit" disabled={state === 'busy' || !phone.trim()}>
        {state === 'busy' ? 'Saving…' : 'Save phone'}
      </button>
    </form>;
}
function JoinForm({
  info,
  onJoined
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
  const useGoogle = !!WAITLIST_GOOGLE_CLIENT_ID && !IN_APP;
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
        product: info.id,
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
    if (!useGoogle || google) return;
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
        quickJoin(resp.credential, mail, name);
      } catch {
        setError('Google sign-in did not work. Please type your name and email.');
      }
    };
    const init = () => {
      const g = window.google?.accounts?.id;
      if (!g) return;
      g.initialize({
        client_id: WAITLIST_GOOGLE_CLIENT_ID,
        callback: onCredential,
        auto_select: false,
        context: 'signup'
      });
      if (gBtn.current) g.renderButton(gBtn.current, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: 300
      });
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
  }, [useGoogle, google]);
  const submit = async e => {
    e.preventDefault();
    setError('');
    if (!firstName.trim()) return setError('Please enter your first name.');
    if (!email.trim()) return setError('Please enter your email.');
    setBusy(true);
    try {
      const source = visitSource();
      const d = await api({
        action: 'join',
        product: info.id,
        firstName: firstName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        source,
        ref: ref.trim(),
        website: hp,
        ...(google ? {
          googleCredential: google.credential
        } : {})
      });
      onJoined({
        ...d,
        ...(google ? {
          email: google.email,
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
  return <form onSubmit={submit} noValidate>
      {IN_APP && WAITLIST_GOOGLE_CLIENT_ID && <p className="wl-note">
          To join with your Google account, open this page in Chrome or Safari (menu ⋯ → Open in browser). Or just type your details below.
        </p>}
      {useGoogle && !google && <>
          <div ref={gBtn} className="wl-g" />
          <p className="wl-gone">Pick your Google account and you're on the list: one tap.</p>
          <div className="wl-or">or type it in</div>
        </>}
      {google && <p className="wl-note">
          {busy ? <>
              Joining with <strong>{google.email}</strong>…
            </> : <>
              Signed in with Google as <strong>{google.email}</strong>. Fix what the message says, then tap Join.
            </>}{' '}
          <button type="button" className="wl-link" onClick={() => {
        setGoogle(null);
        setEmail('');
      }}>
            Use another email
          </button>
        </p>}
      <label className="wl-f">
        <span>First name</span>
        <input value={firstName} onChange={e => setFirstName(e.target.value)} autoComplete="given-name" placeholder="Ravi" maxLength={60} />
      </label>
      <label className="wl-f">
        <span>Email</span>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="you@gmail.com" readOnly={!!google} maxLength={120} />
      </label>
      <label className="wl-f">
        <span>
          Phone / WhatsApp <em>(optional)</em>
        </span>
        <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} />
      </label>
      {!FROM_AD && <label className="wl-f">
        <span>
          Referral code <em>(optional)</em>
        </span>
        <input value={ref} onChange={e => setRef(e.target.value.toUpperCase())} autoComplete="off" autoCapitalize="characters" placeholder="e.g. PRIYA" maxLength={8} style={{
        textTransform: 'uppercase',
        letterSpacing: '.08em'
      }} />
      </label>}
      <input className="wl-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={e => setHp(e.target.value)} aria-hidden="true" name="website" />
      {error && <p className="wl-err" role="alert">
          {error}
        </p>}
      <button className="wl-btn" type="submit" disabled={busy}>
        {busy ? 'Joining…' : `Join the ${info.name} waitlist`}
      </button>
      <p className="wl-fine">
        By joining you agree that Weybig may contact you about {info.name} by email, and by phone or WhatsApp if you add a
        number. Your first name and place in line may be shown; your email and phone never are. Unsubscribe anytime.{' '}
        <a href="/privacy">Privacy policy</a>.
      </p>
    </form>;
}
