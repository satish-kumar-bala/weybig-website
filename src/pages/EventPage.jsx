import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import QRCode from 'qrcode';
import { WAITLIST_URL, WAITLIST_GOOGLE_CLIENT_ID } from '@/config/scouter.js';
const EVENTS = {
  hackathon: {
    accent: '#1f6feb',
    accent2: '#0ea5a4',
    tint: '#eef4ff',
    art: '/images/events/hackathon.webp',
    small: '/images/events/hackathon-small.webp',
    alt: 'Students building together at a hackathon: laptops with code, a small robot, sketches and a whiteboard.',
    kicker: 'Hackathon',
    title: 'Weybig Hackathon',
    lead: 'Build something real with AI on the Weybig platform, on your own or as a team.',
    get: [['Prize pool', 'A ₹10,000 prize pool, shared among the winners by their ranking.'], ['Certificate', 'Every participant gets a participation certificate.'], ['The Weybig platform', 'You build your project on the Weybig platform: free and open source, and being built right now. Download it before the hackathon.']],
    facts: [['Prize pool', '₹10,000', true], ['Date', 'Announced soon'], ['Entry', 'Free'], ['Who can enter', 'Solo or teams of up to 4']],
    note: 'We will email the date, the rules and the platform download link to everyone who registers. Register now to keep your place.',
    termsTitle: 'Prize pool terms',
    terms: ['Entry is free. There is no fee to register or take part.', 'Open to everyone: students, freshers, graduates and working people. Enter on your own or as a team of up to 4.', 'Projects must be built on the Weybig platform (free and open source, still being built). You download it before the hackathon; we email the link to everyone registered.', 'The prize pool is ₹10,000 in total for this event. It is not paid to each person or each team.', 'The pool is shared among the winners (individuals or teams) according to their final ranking. How it is split, and how many win, is announced with the rules.', "A winning team's share is paid to the team, not to each member. Team members decide among themselves how to share it.", "Weybig organises and judges the event, and decides the winners, the number of winning places and each place's share of the pool. Its decisions are final.", 'Weybig may change these terms, the date or the format before the event starts, and will email everyone registered if it does.'],
    platform: 'To take part, you download the Weybig platform and build your project on it. It is free and open source, and it is being built right now. We will email you the download link before the hackathon.',
    ideaLabel: 'What would you like to build? (optional)',
    ideaHint: 'A line or two is enough. You can change it later.'
  },
  'marketing-competition': {
    accent: '#7c3aed',
    accent2: '#db2777',
    tint: '#f5f0ff',
    art: '/images/events/marketing.webp',
    small: '/images/events/marketing-small.webp',
    alt: 'A team presenting a marketing plan: mood boards, a funnel, a growth chart and campaign photos.',
    kicker: 'Marketing competition',
    title: 'Weybig Marketing Competition',
    lead: 'Plan, pitch and run a campaign with Weybig tools, on your own or as a team.',
    get: [['Prize pool', 'A ₹10,000 prize pool, shared among the winners by their ranking.'], ['Certificate', 'Every participant gets a participation certificate.'], ['Platform access', 'You get Weybig tools to plan and run your campaign during the competition.']],
    facts: [['Prize pool', '₹10,000', true], ['Date', 'Announced soon'], ['Entry', 'Free'], ['Who can enter', 'Solo or teams of up to 4']],
    note: 'We will email the date, the rules and your platform access to everyone who registers. Register now to keep your place.',
    termsTitle: 'Prize pool terms',
    terms: ['Entry is free. There is no fee to register or take part.', 'Open to everyone: students, freshers, graduates and working people. Enter on your own or as a team of up to 4.', 'The prize pool is ₹10,000 in total for this event. It is not paid to each person or each team.', 'The pool is shared among the winners (individuals or teams) according to their final ranking. How it is split, and how many win, is announced with the rules.', "A winning team's share is paid to the team, not to each member. Team members decide among themselves how to share it.", "Weybig organises and judges the event, and decides the winners, the number of winning places and each place's share of the pool. Its decisions are final.", 'Weybig may change these terms, the date or the format before the event starts, and will email everyone registered if it does.'],
    ideaLabel: 'Your campaign idea (optional)',
    ideaHint: 'A line or two is enough. You can change it later.'
  },
  'six-or-seven-race': {
    accent: '#16a34a',
    accent2: '#7c3aed',
    tint: '#ecfdf3',
    art: '/images/events/race.webp',
    small: '/images/events/race-small.webp',
    alt: 'Friends racing across a campus with a phone map, a clue card and a paper map, pointing to the next spot.',
    kicker: 'Race',
    title: 'The 6 or 7 Race',
    sub: '6 or 7? It\'s just for fun.',
    lead: 'Log off, go outside and chase the clues with your friends. Crack them first and win cash.',
    facts: [['Cash prizes', '₹500 to ₹2,000', true], ['Date and place', 'Announced soon'], ['Entry', 'Free'], ['Who can enter', 'Solo or squads of up to 4']],
    how: [['Register', 'On your own or with your squad. Free.'], ['Follow @weybig12 on Instagram', 'Clues and hints drop there during the race. No follow, no clues.'], ['Chase the clues', 'Each clue leads to the next spot on the map. Full day or timed: we announce it before the race.'], ['Reach the finish first', 'The fastest to crack the clues win cash prizes.']],
    insta: 'weybig12',
    get: [['Cash prizes', 'Cash prizes from ₹500 to ₹2,000 for the winners.'], ['Certificate', 'Every participant gets a participation certificate.'], ['A day out', 'A day off the scroll, outside, with your friends.']],
    note: 'We will email the date, the place and the rules to everyone who registers. Register now to keep your place.',
    termsTitle: 'Race terms',
    terms: ['Entry is free. There is no fee to register or take part.', 'Open to everyone: students, freshers, graduates and working people. Enter on your own or as a squad of up to 4.', 'Clues and hints are posted on the Weybig Instagram account (@weybig12) during the race. You need to follow it to get them.', 'Cash prizes range from ₹500 to ₹2,000 per prize. How many prizes, and each prize amount, are announced with the rules.', "A winning squad's prize is paid to the squad, not to each member. Squad members decide among themselves how to share it.", 'Play safe and fair: respect public places, traffic rules and other people. Weybig may disqualify anyone who does not.', 'Weybig organises and judges the race, and decides the winners and prizes. Its decisions are final.', 'Weybig may change these terms, the date, the place or the format before the race starts, and will email everyone registered if it does.'],
    ideaLabel: ''
  }
};
const STAGES = [['student', 'Student'], ['fresher', 'Fresher (just graduated)'], ['graduate', 'Graduate'], ['working', 'Working']];
async function api(body) {
  const r = await fetch(WAITLIST_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.message || 'Something went wrong. Please try again.');
  return d;
}
const IN_APP = typeof navigator !== 'undefined' && /FBAN|FBAV|Instagram|LinkedInApp|Line\//i.test(navigator.userAgent || '');
const MAX_MEMBERS = 3;
const CSS = `
.ev{--ink:#151821;--soft:#4a5163;--line:#e3e6ee;--paper:#fff;--mist:#f6f7fb;min-height:100vh;background:var(--mist);color:var(--ink);
  font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.5}
.ev *{box-sizing:border-box}
.ev-bar{max-width:1120px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;padding:16px 20px}
.ev-bar a{color:var(--soft);text-decoration:none;font-size:14px}
.ev-logo{display:flex;align-items:center;gap:8px;font-weight:700;color:var(--ink)!important;font-size:16px!important}
.ev-logo i{font-style:normal;width:28px;height:28px;border-radius:8px;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:14px}
.ev-hero{max-width:1120px;margin:0 auto;padding:0 20px}
.ev-hero picture,.ev-hero img{display:block;width:100%;border-radius:20px}
.ev-hero img{aspect-ratio:1672/941;object-fit:cover;background:#dde3ee}
.ev-main{max-width:1120px;margin:0 auto;padding:28px 20px 56px;display:grid;grid-template-columns:minmax(0,1fr) 420px;gap:40px;align-items:start}
.ev-kicker{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.ev-kicker b{background:var(--accent);color:#fff;border-radius:99px;padding:3px 10px;letter-spacing:.04em}
.ev h1{font-size:clamp(32px,4.4vw,48px);line-height:1.08;margin:12px 0 10px;letter-spacing:-.02em;text-wrap:balance}
.ev-subtitle{font-size:20px;font-weight:700;color:var(--accent);margin:-4px 0 10px}
.ev-lead{font-size:19px;color:var(--soft);margin:0 0 22px;max-width:36em}
.ev-facts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 30px;padding:0;list-style:none}
.ev-facts li{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:14px}
.ev-facts li span{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--soft)}
.ev-facts li strong{font-size:16px}
.ev-facts li.ev-big{background:var(--accent);border-color:var(--accent);color:#fff}
.ev-facts li.ev-big span{color:rgba(255,255,255,.85)}
.ev h2{font-size:20px;margin:0 0 12px}
.ev-get{display:grid;gap:12px;margin:0 0 26px;padding:0;list-style:none}
.ev-get li{display:flex;gap:14px;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.ev-get li i{flex:none;width:34px;height:34px;border-radius:10px;background:var(--tint);color:var(--accent);display:grid;place-items:center;font-style:normal;font-weight:800}
.ev-get b{display:block}
.ev-get small{color:var(--soft);font-size:14px}
.ev-note-s{font-size:14px;color:var(--soft)}
.ev-how{list-style:none;counter-reset:st;margin:0 0 14px;padding:0;display:grid;gap:10px}
.ev-how li{counter-increment:st;display:flex;gap:14px;align-items:flex-start;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.ev-how li::before{content:counter(st);flex:none;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px}
.ev-how b{display:block}.ev-how small{color:var(--soft);font-size:14px}
.ev-insta{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700;color:#fff;padding:10px 16px;border-radius:12px;background:linear-gradient(90deg,#f58529,#dd2a7b,#8134af)}
.ev-follow{display:flex;align-items:center;gap:18px;background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin:0 0 26px}
.ev-follow img{width:116px;height:116px;flex:none;border-radius:10px;border:1px solid var(--line);background:#fff}
.ev-follow p{margin:0 0 10px;font-size:14px;color:var(--soft)}
.ev-follow b{color:var(--ink)}
@media (max-width:640px){.ev-follow img,.ev-follow .ev-scan{display:none}}
.ev-f select{width:100%;font:inherit;font-size:15px;padding:10px 12px;border:1px solid #cfd4df;border-radius:10px;background:#fff;color:var(--ink)}
.ev-plat{background:var(--tint);border-radius:14px;padding:14px 16px;font-size:14px;margin:0 0 14px}
.ev-plat b{color:var(--accent)}
.ev-terms{margin:0;padding-left:18px;font-size:13px;color:var(--soft);display:grid;gap:6px}
.ev-card{background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:24px;box-shadow:0 12px 40px rgba(21,24,33,.08);position:sticky;top:16px}
.ev-card h2{font-size:22px;margin:0 0 4px}
.ev-card .ev-sub{color:var(--soft);font-size:14px;margin:0 0 16px}
.ev-g{display:flex;justify-content:center;min-height:44px}
.ev-or{display:flex;align-items:center;gap:10px;color:var(--soft);font-size:13px;margin:14px 0}
.ev-or::before,.ev-or::after{content:"";flex:1;height:1px;background:var(--line)}
.ev-f{display:block;margin:0 0 12px}
.ev-f>span{display:block;font-size:13px;font-weight:600;margin:0 0 5px}
.ev-f em{font-style:normal;font-weight:400;color:var(--soft)}
.ev-f input,.ev-f textarea{width:100%;font:inherit;font-size:15px;padding:10px 12px;border:1px solid #cfd4df;border-radius:10px;background:#fff;color:var(--ink)}
.ev-f input:focus,.ev-f textarea:focus,.ev-btn:focus-visible,.ev-link:focus-visible{outline:3px solid color-mix(in srgb,var(--accent) 35%,transparent);outline-offset:1px;border-color:var(--accent)}
.ev-f input[readonly]{background:var(--mist);color:var(--soft)}
.ev-f small{display:block;color:var(--soft);font-size:12px;margin-top:4px}
.ev-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ev-mem{border:1px dashed var(--line);border-radius:12px;padding:12px 12px 2px;margin:0 0 12px}
.ev-mem-h{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:600;margin:0 0 8px}
.ev-btn{width:100%;font:inherit;font-weight:700;font-size:16px;padding:13px 16px;border:0;border-radius:12px;background:var(--accent);color:#fff;cursor:pointer;margin-top:4px}
.ev-btn:disabled{opacity:.6;cursor:default}
.ev-btn2{font:inherit;font-size:13px;font-weight:600;padding:7px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);cursor:pointer;margin:0 0 12px}
.ev-link{background:none;border:0;padding:0;font:inherit;color:var(--accent);text-decoration:underline;cursor:pointer}
.ev-err{color:#b42318;background:#fef3f2;border-radius:10px;padding:9px 12px;font-size:14px;margin:0 0 12px}
.ev-ok{background:var(--tint);border-radius:10px;padding:10px 12px;font-size:14px;margin:0 0 14px}
.ev-done{text-align:center;padding:8px 0}
.ev-done .ev-num{font-size:44px;font-weight:800;color:var(--accent);margin:6px 0}
.ev-hp{position:absolute;left:-9999px}
.ev-foot{max-width:1120px;margin:0 auto;padding:0 20px 32px;color:var(--soft);font-size:13px}
@media (max-width:900px){.ev-main{grid-template-columns:1fr;gap:24px}.ev-card{position:static}.ev-hero img{border-radius:14px}}
@media (max-width:420px){.ev-row{grid-template-columns:1fr}}
@media (prefers-reduced-motion:no-preference){.ev-card{transition:box-shadow .2s}}
`;
export default function EventPage({
  id
}) {
  const ev = EVENTS[id];
  const [info, setInfo] = useState(null);
  const [loadErr, setLoadErr] = useState('');
  const [done, setDone] = useState(null);
  const [verifyMsg, setVerifyMsg] = useState('');
  useEffect(() => {
    api({
      action: 'product_info',
      product: id
    }).then(setInfo).catch(e => setLoadErr(e.message));
  }, [id]);
  useEffect(() => {
    if (!info) return;
    const q = new URLSearchParams(window.location.search);
    const token = q.get('verify');
    const e = q.get('e');
    if (!token || !e) return;
    api({
      action: 'verify',
      product: id,
      email: e,
      token
    }).then(() => setVerifyMsg(`Your email is confirmed. You are registered for the ${info.name}.`)).catch(err => setVerifyMsg(err.message)).finally(() => window.history.replaceState(null, '', window.location.pathname));
  }, [info, id]);
  const name = info?.name || ev.title;
  return <div className="ev" style={{
    '--accent': ev.accent,
    '--accent2': ev.accent2,
    '--tint': ev.tint
  }}>
      <Helmet>
        <title>{`${name}: register now | Weybig`}</title>
        <meta name="description" content={`${ev.lead} ${ev.facts[0][0]}: ${ev.facts[0][1]}. Free entry. Registrations are open.`} />
        <meta property="og:title" content={`${name}: registrations open`} />
        <meta property="og:description" content={`${ev.lead} ${ev.facts[0][0]}: ${ev.facts[0][1]}. Participation certificate for everyone.`} />
        <meta property="og:image" content={`https://weybig.com${ev.art}`} />
      </Helmet>
      <style>{CSS}</style>
      <header className="ev-bar">
        <a className="ev-logo" href="/"><i>W</i>Weybig</a>
        <a href="/products">Our products →</a>
      </header>
      <div className="ev-hero">
        <picture>
          <source media="(max-width:900px)" srcSet={ev.small} />
          <img src={ev.art} alt={ev.alt} width="1672" height="941" />
        </picture>
      </div>
      <div className="ev-main">
        <section>
          <span className="ev-kicker"><b>{info && !info.open ? 'Registrations closed' : 'Registrations open'}</b>{ev.kicker}</span>
          <h1>{name}</h1>
          {ev.sub && <p className="ev-subtitle">{ev.sub}</p>}
          <p className="ev-lead">{ev.lead}</p>
          <ul className="ev-facts">
            {ev.facts.map(([l, v, big]) => <li key={l} className={big ? 'ev-big' : undefined}><span>{l}</span><strong>{v}</strong></li>)}
          </ul>
          {ev.how && <>
              <h2>How it works</h2>
              <ol className="ev-how">
                {ev.how.map(([head, text]) => <li key={head}><div><b>{head}</b><small>{text}</small></div></li>)}
              </ol>
              {ev.insta && <InstaFollow handle={ev.insta} />}
            </>}
          <h2>What everyone gets</h2>
          <ul className="ev-get">
            {ev.get.map(([head, text], i) => <li key={head}><i aria-hidden="true">{['₹', '✓', '◆'][i]}</i><div><b>{head}</b><small>{text}</small></div></li>)}
          </ul>
          {ev.platform && <p className="ev-plat"><b>Built on Weybig.</b> {ev.platform}</p>}
          <p className="ev-note-s">{ev.note}</p>
          <h2 style={{
          marginTop: 26
        }}>{ev.termsTitle}</h2>
          <ul className="ev-terms">
            {ev.terms.map(t => <li key={t}>{t}</li>)}
          </ul>
        </section>
        <aside className="ev-card" aria-label="Register">
          {loadErr ? <p className="ev-err">{loadErr}</p> : !info ? <p className="ev-sub">Loading…</p> : done ? <Done info={info} done={done} /> : !info.open ? <>
              <h2>Registrations are closed</h2>
              <p className="ev-sub">Thank you for your interest. Follow weybig.com for the next one.</p>
            </> : <>
              <h2>Register</h2>
              <p className="ev-sub">
                {info.count > 0 ? `${info.count.toLocaleString('en-IN')} registered so far. ` : ''}
                On your own or with a team of up to 4. It takes a minute.
              </p>
              {ev.platform && <p className="ev-ok">You will download the free, open-source Weybig platform and build your project on it. We email the link before the hackathon.</p>}
              {verifyMsg && <p className="ev-ok">{verifyMsg}</p>}
              <RegisterForm id={id} ev={ev} onDone={setDone} />
            </>}
        </aside>
      </div>
      <footer className="ev-foot">Weybig · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></footer>
    </div>;
}
function Done({
  info,
  done
}) {
  return <div className="ev-done">
      <h2>{done.status === 'already' ? 'Your registration is updated' : "You're registered!"}</h2>
      <div className="ev-num">#{done.position}</div>
      <p className="ev-sub">
        {done.team ? <>Team <b>{done.team}</b> is registered</> : 'You are registered'} for the {info.name}.
        {done.google ? ' We will email you the date, the rules and your platform access.' : ' We sent you an email: tap the link in it to confirm your registration.'}
      </p>
      <p className="ev-sub"><a href="/">weybig.com</a></p>
    </div>;
}
function RegisterForm({
  id,
  ev,
  onDone
}) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [team, setTeam] = useState('');
  const [org, setOrg] = useState('');
  const [city, setCity] = useState('');
  const [idea, setIdea] = useState('');
  const [stage, setStage] = useState('');
  const [insta, setInsta] = useState('');
  const [members, setMembers] = useState([]);
  const [hp, setHp] = useState('');
  const [google, setGoogle] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const gBtn = useRef(null);
  const useGoogle = !!WAITLIST_GOOGLE_CLIENT_ID && !IN_APP;
  useEffect(() => {
    if (!useGoogle || google) return;
    const onCredential = resp => {
      try {
        const payload = JSON.parse(atob(resp.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        setGoogle({
          credential: resp.credential,
          email: payload.email || ''
        });
        setEmail(payload.email || '');
        setFirstName(n => n || payload.given_name || (payload.name || '').split(' ')[0] || '');
        setError('');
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
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'signup_with',
        width: 320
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
  const setMember = (i, k, v) => setMembers(m => m.map((x, j) => j === i ? {
    ...x,
    [k]: v
  } : x));
  const submit = async e => {
    e.preventDefault();
    setError('');
    if (!firstName.trim()) return setError('Please enter your name.');
    if (!email.trim()) return setError('Please enter your email, or sign up with Google.');
    if (!phone.trim()) return setError('Please enter a phone number so we can reach you about the event.');
    setBusy(true);
    try {
      const d = await api({
        action: 'join',
        product: id,
        firstName: firstName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        source: new URLSearchParams(window.location.search).get('from') || '',
        website: hp,
        team: {
          name: team.trim(),
          org: org.trim(),
          city: city.trim(),
          idea: idea.trim(),
          members,
          stage,
          instagram: insta.trim()
        },
        ...(google ? {
          googleCredential: google.credential
        } : {})
      });
      onDone({
        ...d,
        team: team.trim(),
        google: !!google
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return <form onSubmit={submit} noValidate>
      {IN_APP && WAITLIST_GOOGLE_CLIENT_ID && <p className="ev-ok">To sign up with Google, open this page in Chrome or Safari (menu ⋯ → Open in browser). Or type your details below.</p>}
      {useGoogle && !google && <>
          <div ref={gBtn} className="ev-g" />
          <div className="ev-or">or use another email</div>
        </>}
      {google && <p className="ev-ok">
          Signed in with Google as <strong>{google.email}</strong>. Add your phone below.{' '}
          <button type="button" className="ev-link" onClick={() => {
        setGoogle(null);
        setEmail('');
      }}>Use another email</button>
        </p>}
      <div className="ev-row">
        <label className="ev-f"><span>Your name</span>
          <input value={firstName} onChange={e => setFirstName(e.target.value)} autoComplete="name" maxLength={60} />
        </label>
        <label className="ev-f"><span>Phone / WhatsApp</span>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} />
        </label>
      </div>
      <label className="ev-f"><span>Email</span>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} readOnly={!!google} autoComplete="email" maxLength={120} />
      </label>
      <label className="ev-f"><span>Team name <em>(optional, leave empty if on your own)</em></span>
        <input value={team} onChange={e => setTeam(e.target.value)} maxLength={60} />
      </label>
      <label className="ev-f"><span>I am a <em>(optional)</em></span>
        <select value={stage} onChange={e => setStage(e.target.value)}>
          <option value="">Choose…</option>
          {STAGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <div className="ev-row">
        <label className="ev-f"><span>College / company <em>(optional)</em></span>
          <input value={org} onChange={e => setOrg(e.target.value)} autoComplete="organization" maxLength={100} />
        </label>
        <label className="ev-f"><span>City <em>(optional)</em></span>
          <input value={city} onChange={e => setCity(e.target.value)} autoComplete="address-level2" maxLength={60} />
        </label>
      </div>
      {members.length > 0 && <div className="ev-mem">
          {members.map((m, i) => <div key={i}>
              <div className="ev-mem-h">
                Team member {i + 2}
                <button type="button" className="ev-link" onClick={() => setMembers(x => x.filter((_, j) => j !== i))}>Remove</button>
              </div>
              <div className="ev-row">
                <label className="ev-f"><span>Name</span><input value={m.name} onChange={e => setMember(i, 'name', e.target.value)} maxLength={60} /></label>
                <label className="ev-f"><span>Email <em>(optional)</em></span><input type="email" value={m.email} onChange={e => setMember(i, 'email', e.target.value)} maxLength={120} /></label>
              </div>
            </div>)}
        </div>}
      {members.length < MAX_MEMBERS && <button type="button" className="ev-btn2" onClick={() => setMembers(m => [...m, {
      name: '',
      email: ''
    }])}>
          + Add a team member (optional)
        </button>}
      {ev.insta && <label className="ev-f"><span>Your Instagram <em>(so we can check you follow @{ev.insta})</em></span>
          <input value={insta} onChange={e => setInsta(e.target.value)} placeholder="@yourname" maxLength={31} />
        </label>}
      {ev.ideaLabel && <label className="ev-f"><span>{ev.ideaLabel}</span>
          <textarea rows={3} value={idea} onChange={e => setIdea(e.target.value)} maxLength={600} />
          <small>{ev.ideaHint}</small>
        </label>}
      <input className="ev-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={e => setHp(e.target.value)} aria-hidden="true" />
      {error && <p className="ev-err" role="alert">{error}</p>}
      <button className="ev-btn" type="submit" disabled={busy}>{busy ? 'Registering…' : 'Register'}</button>
    </form>;
}
function InstaFollow({
  handle
}) {
  const url = `https://www.instagram.com/${handle}/`;
  const [qr, setQr] = useState('');
  useEffect(() => {
    QRCode.toDataURL(url, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 360
    }).then(setQr).catch(() => setQr(''));
  }, [url]);
  return <div className="ev-follow">
      {qr && <img src={qr} alt={`QR code: open @${handle} on Instagram`} width="116" height="116" />}
      <div>
        <p className="ev-scan"><b>On a laptop?</b> Scan with your phone camera to open @{handle} on Instagram and follow.</p>
        <a className="ev-insta" href={url} target="_blank" rel="noreferrer">Follow @{handle} on Instagram</a>
      </div>
    </div>;
}
