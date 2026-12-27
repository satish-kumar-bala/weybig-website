import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { WAITLIST_URL } from '@/config/scouter.js';
import { visitSource, track, useTrackForm } from '@/lib/track.js';

// 27-Dec-2026 (founder): the page Ekko ads open. ONE screen: one line, optional "what job", contact details
// (phone optional), "I'm interested", and the Microsoft Store button on the same screen. No "Sign up" wording.
const STORE = 'https://apps.microsoft.com/detail/9NP7KWFQDHFR';

async function api(body) {
  const r = await fetch(WAITLIST_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  // A problem on our side (list missing, server down) gets a kind message; the visitor can still use the Store button.
  if (!r.ok) throw new Error(r.status === 400 && d.message ? d.message : "Sorry, that didn't go through. Please try again later, or get Ekko from the Microsoft Store below.");
  return d;
}

const CSS = `
.ei{min-height:100vh;background:#f4f7fb;color:#13233a;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;padding:0 16px 24px}
.ei-bar{width:100%;max-width:480px;display:flex;justify-content:space-between;align-items:center;padding:14px 2px}
.ei-logo{display:flex;align-items:center;gap:8px;color:#13233a;font-weight:800;font-size:16px;text-decoration:none}
.ei-logo i{font-style:normal;width:26px;height:26px;border-radius:8px;background:#2563eb;color:#fff;display:grid;place-items:center;font-size:14px}
.ei-bar a.ei-more{color:#4b5d78;font-size:13px;text-decoration:none}
.ei-card{width:100%;max-width:480px;background:#fff;border:1px solid #dfe6f0;border-radius:20px;padding:22px 20px;box-shadow:0 12px 40px rgba(19,35,58,.08);box-sizing:border-box}
.ei-kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#2563eb;font-weight:700;margin:0 0 8px}
.ei h1{font-size:27px;line-height:1.15;margin:0 0 8px;font-weight:800;text-wrap:balance}
.ei-line{font-size:15px;line-height:1.5;color:#4b5d78;margin:0 0 16px}
.ei-f{display:block;margin:0 0 9px}
.ei-f span{display:block;font-size:13px;font-weight:600;color:#26374f;margin:0 0 4px}
.ei-f em{font-style:normal;font-weight:400;color:#7a8aa1}
.ei-f input,.ei-f textarea{width:100%;box-sizing:border-box;background:#f8fafd;border:1px solid #cfd9e6;border-radius:11px;color:#13233a;font-size:16px;padding:10px 12px;outline:none;font-family:inherit}
.ei-f textarea{resize:vertical;min-height:58px}
.ei-f input:focus,.ei-f textarea:focus{border-color:#2563eb;background:#fff}
.ei-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media (max-width:420px){.ei-row{grid-template-columns:1fr}}
.ei-btn{width:100%;border:0;border-radius:13px;background:#2563eb;color:#fff;font-weight:800;font-size:17px;padding:14px;cursor:pointer;margin-top:4px}
.ei-btn:disabled{opacity:.6;cursor:default}
.ei-btn:focus-visible,.ei-store:focus-visible{outline:3px solid #93b4f5;outline-offset:2px}
.ei-err{color:#c62828;font-size:14px;margin:4px 0 8px}
.ei-or{display:flex;align-items:center;gap:10px;color:#7a8aa1;font-size:12px;margin:12px 0 8px}
.ei-or:before,.ei-or:after{content:"";flex:1;height:1px;background:#e3e9f1}
.ei-store{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;border:1px solid #13233a;border-radius:13px;background:#13233a;color:#fff;font-weight:700;font-size:15px;padding:12px;text-decoration:none}
.ei-store svg{flex:none}
.ei-pc{text-align:center;font-size:12px;color:#7a8aa1;margin:6px 0 0}
.ei-fine{font-size:12px;color:#7a8aa1;line-height:1.5;margin:10px 0 0}
.ei-fine a{color:#4b5d78}
.ei-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.ei-done{text-align:center;padding:6px 0 10px}
.ei-done p{font-size:15px;line-height:1.5;color:#4b5d78;margin:0 0 14px}
.ei-done b{display:block;font-size:22px;color:#13233a;margin:0 0 6px}
`;

function StoreButton() {
  return <a className="ei-store" href={STORE} target="_blank" rel="noreferrer" onClick={() => track('store_click')}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#f25022" d="M2 2h9.5v9.5H2z" /><path fill="#7fba00" d="M12.5 2H22v9.5h-9.5z" /><path fill="#00a4ef" d="M2 12.5h9.5V22H2z" /><path fill="#ffb900" d="M12.5 12.5H22V22h-9.5z" /></svg>
      Get Ekko on Microsoft Store
    </a>;
}

export default function EkkoInterestedPage() {
  const [job, setJob] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [hp, setHp] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);
  const cardRef = useRef(null);
  useTrackForm(cardRef);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) return setError('Please enter your name.');
    if (!email.trim()) return setError('Please enter your email.');
    setBusy(true);
    try {
      const d = await api({
        action: 'join', product: 'ekko', firstName: name.trim(), email: email.trim(), phone: phone.trim(),
        job: job.trim(), source: visitSource(), website: hp,
      });
      track('joined');
      setDone(d);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return <div className="ei">
      <Helmet>
        <title>Let Ekko do your boring office work — Weybig</title>
        <meta name="description" content="Tell us one job you do again and again, like sorting bills or chasing documents. We'll set Ekko up to do it for you." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <style>{CSS}</style>
      <header className="ei-bar">
        <a className="ei-logo" href="/"><i>W</i>Weybig</a>
        <a className="ei-more" href="/ekko">About Ekko →</a>
      </header>
      <main className="ei-card" ref={cardRef}>
        <p className="ei-kicker">Ekko by Weybig</p>
        <h1>Let Ekko do your boring office work</h1>
        {done ? <div className="ei-done">
            <b>Thanks{done.firstName ? ', ' + done.firstName : ''}!</b>
            <p>We'll be in touch to set up your job. On a Windows PC? You can get Ekko now.</p>
            <StoreButton />
          </div> : <>
            <p className="ei-line">Tell us one job you do again and again. We'll set Ekko up to do it for you, and you check and approve.</p>
            <form onSubmit={submit} noValidate>
              <label className="ei-f">
                <span>What job should Ekko do for you? <em>(optional)</em></span>
                <textarea value={job} onChange={(e) => setJob(e.target.value)} maxLength={300} rows={2}
                  placeholder="e.g. sort bills, match bank statements, chase clients for documents" />
              </label>
              <div className="ei-row">
                <label className="ei-f">
                  <span>Name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} />
                </label>
                <label className="ei-f">
                  <span>Email</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={120} />
                </label>
              </div>
              <label className="ei-f">
                <span>Phone / WhatsApp <em>(optional)</em></span>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" maxLength={20} />
              </label>
              <input className="ei-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} aria-hidden="true" name="website" />
              {error && <p className="ei-err" role="alert">{error}</p>}
              <button className="ei-btn" type="submit" disabled={busy}>{busy ? 'Sending…' : "I'm interested"}</button>
            </form>
            <div className="ei-or">or try it yourself</div>
            <StoreButton />
            <p className="ei-pc">Ekko is a Windows app.</p>
            <p className="ei-fine">
              We use your details only to contact you about setting up Ekko, by email, or by phone or WhatsApp if you add a
              number. <a href="/privacy">Privacy policy</a>.
            </p>
          </>}
      </main>
    </div>;
}
