import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
export const SOCIALS = [{
  id: 'instagram',
  name: 'Instagram',
  handle: '@weybig12',
  url: 'https://www.instagram.com/weybig12/',
  text: 'Jobs and internships, prize-money competitions, funding calls for founders, event clues and launches.',
  bg: 'linear-gradient(90deg,#f58529,#dd2a7b,#8134af)'
}];
const CSS = `
.fu-band{padding:56px 0;background:linear-gradient(120deg,rgba(245,133,41,.10),rgba(221,42,123,.10) 50%,rgba(129,52,175,.10))}
.fu{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:40px;align-items:center}
.fu h2{font-size:clamp(30px,4vw,46px);margin:6px 0 10px}
.fu-lede{font-size:17px;max-width:420px}
.fu-list{list-style:none;padding:0;margin:0 0 14px;display:grid;gap:8px;font-size:17px;font-weight:600;color:var(--wb-ink,#0b1f26)}
.fu-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:20px}
.fu-card{display:flex;gap:24px;align-items:center;background:#fff;border:1px solid var(--wb-line);border-radius:24px;padding:22px;box-shadow:0 14px 40px rgba(7,20,25,.10)}
.fu-card img{width:190px;height:190px;flex:none;border-radius:12px;border:1px solid var(--wb-line)}
.fu-card h3{margin:0 0 2px;font-size:26px}
.fu-card .fu-h{font-weight:700;font-size:17px;margin:0 0 8px}
.fu-card p{margin:0 0 12px;font-size:15px;color:var(--wb-muted,#4a5560)}
.fu-btn{display:inline-flex;text-decoration:none;color:#fff;font-weight:800;font-size:16px;padding:12px 20px;border-radius:14px}
.fu-btn:focus-visible{outline:3px solid var(--wb-teal);outline-offset:2px}
.fu-scan{font-size:12px!important;margin:8px 0 0!important}
@media (max-width:1000px){.fu{grid-template-columns:1fr;gap:20px}.fu-cards{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}}
@media (max-width:640px){.fu-card img,.fu-scan{display:none}}
`;
function Card({
  s
}) {
  const [qr, setQr] = useState('');
  useEffect(() => {
    QRCode.toDataURL(s.url, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 400
    }).then(setQr).catch(() => setQr(''));
  }, [s.url]);
  return <div className="fu-card">
      {qr && <img src={qr} alt={`QR code: open ${s.handle} on ${s.name}`} width="190" height="190" />}
      <div>
        <h3>{s.name}</h3>
        <p className="fu-h">{s.handle}</p>
        <p>{s.text}</p>
        <a className="fu-btn" style={{
        background: s.bg
      }} href={s.url} target="_blank" rel="noreferrer">Follow on {s.name}</a>
        <p className="fu-scan">On a laptop? Scan the code with your phone camera.</p>
      </div>
    </div>;
}
export default function FollowUs() {
  return <section className="fu-band" aria-label="Follow Weybig">
      <style>{CSS}</style>
      <div className="wrap fu">
        <div>
          <p className="eyebrow">Follow us</p>
          <h2>Stay in the loop.</h2>
          <ul className="fu-list"><li>💼 Jobs and internships</li><li>🏆 Prize-money competitions and hackathons</li><li>💡 Funding for founders: we invest in apps, founders and companies</li><li>🚀 Launches, race clues and offers</li></ul>
          <p className="fu-lede">It all comes out on our channels first. Follow from your phone in one scan.</p>
        </div>
        <div className="fu-cards">
          {SOCIALS.map(s => <Card key={s.id} s={s} />)}
        </div>
      </div>
    </section>;
}
