import React from 'react';
import { Helmet } from 'react-helmet';
import { WbLayout, Hero, Btn } from '@/components/wb/Wb.jsx';
export const EVENTS = [{
  to: '/hackathon',
  img: '/images/events/hackathon-small.webp',
  title: 'Weybig Hackathon',
  alt: 'Students building together at a hackathon.',
  text: 'Build something real with AI on the Weybig platform, on your own or as a team.',
  apps: []
}, {
  to: '/marketing-competition',
  img: '/images/events/marketing-small.webp',
  title: 'Weybig Marketing Competition',
  alt: 'A team presenting a marketing plan.',
  text: 'Plan, pitch and run a campaign with Weybig tools, on your own or as a team.',
  apps: []
}, {
  to: '/6-or-7-race',
  img: '/images/events/race-small.webp',
  title: 'The 6 or 7 Race',
  alt: 'Friends racing across a campus with a phone map and a clue card.',
  text: '6 or 7? It\'s just for fun. Log off, chase the clues with your friends. Hints drop on our Instagram.',
  chips: ['Free entry', 'Cash prizes ₹500 to ₹2,000', 'Solo or squads of up to 4', 'Date announced soon']
}];
const CSS = `
.evs{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media (max-width:1100px){.evs{grid-template-columns:1fr 1fr}}
.evs .evc{position:relative;display:flex;flex-direction:column;text-decoration:none;color:inherit;background:#fff;border:1px solid var(--wb-line);border-radius:20px;overflow:hidden;transition:transform .15s,box-shadow .2s}
.evs .evc:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(7,20,25,.12)}
.evs .evc:focus-within{outline:3px solid var(--wb-teal);outline-offset:3px}
.evs .evc h3 a{color:inherit;text-decoration:none}
.evs .evc h3 a::after{content:'';position:absolute;inset:0;z-index:1}
.evs .apps{display:flex;flex-wrap:wrap;gap:8px;position:relative;z-index:2}
.evs .apps a{font-size:13px;font-weight:700;padding:8px 12px;border-radius:10px;background:#0b1f26;color:#fff;text-decoration:none}
.evs img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}
.evs .evb{padding:20px 22px 24px;display:flex;flex-direction:column;gap:10px;flex:1}
.evs h3{margin:0;font-size:22px}
.evs p{margin:0;color:var(--wb-muted, #4a5560)}
.evs .chips{display:flex;flex-wrap:wrap;gap:8px}
.evs .chip{font-size:13px;font-weight:600;padding:5px 10px;border-radius:99px;background:#eef6f5}
.evs .go{margin-top:auto;padding-top:6px;font-weight:700;color:var(--wb-teal)}
@media (max-width:820px){.evs{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.evs .evc{position:relative;transition:none}.evs .evc:hover{transform:none}}
`;
export function EventCards() {
  return <>
      <style>{CSS}</style>
      <div className="evs">
        {EVENTS.map(e => <div key={e.to} className="evc">
            <img src={e.img} alt={e.alt} width="900" height="506" loading="lazy" />
            <div className="evb">
              <h3><a href={e.to}>{e.title}</a></h3>
              <p>{e.text}</p>
              <div className="chips">
                {(e.chips || ['Free entry', '₹10,000 prize pool', 'Solo or teams of up to 4', 'Date announced soon']).map(c => <span key={c} className="chip">{c}</span>)}
              </div>
              {e.apps?.length > 0 && <div className="apps">
                  {e.apps.map(x => <a key={x.href} href={x.href} target="_blank" rel="noreferrer">{x.label}</a>)}
                </div>}
              <span className="go">Register →</span>
            </div>
          </div>)}
      </div>
    </>;
}
export default function EventsPage() {
  return <WbLayout>
      <Helmet>
        <title>Events: hackathon, marketing competition and The 6 or 7 Race - Weybig</title>
        <meta name="description" content="Register, on your own or as a team, for the Weybig Hackathon, the Weybig Marketing Competition or The 6 or 7 Race. Free entry, prizes, a certificate for everyone." />
      </Helmet>
      <Hero short right img="/images/events/hackathon.webp" pos="center 40%" eyebrow="Events · registrations open" title={<>Compete, build, <span className="glow">win.</span></>} lede="Free to enter, on your own or as a team of up to 4. Build, pitch or race, win prizes, and every participant gets a certificate. Dates are announced soon.">
        <Btn to="/hackathon" arrow>Register for the hackathon</Btn>
        <Btn to="/marketing-competition" kind="ghost" arrow>Marketing competition</Btn>
      </Hero>
      <section className="sec">
        <div className="wrap">
          <EventCards />
        </div>
      </section>
    </WbLayout>;
}
