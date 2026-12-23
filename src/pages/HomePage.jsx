import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { WbLayout, Hero, Btn, IMG, ICONS } from '@/components/wb/Wb.jsx';
import FollowUs from '@/components/wb/FollowUs.jsx';
import { EventCards } from '@/pages/EventsPage.jsx';
export function Tile({
  to,
  img,
  pos,
  cls = '',
  tag,
  status,
  soon,
  name,
  text,
  go = true
}) {
  const body = <>
      <div className="tile-img" style={{
      backgroundImage: `url(${img})`,
      backgroundPosition: pos || 'center'
    }} />
      <div className="tile-body">
        <span className="tile-tag">
          {tag} {status && <span className={`status${soon ? ' soon' : ''}`}>{status}</span>}
        </span>
        <h3>{name}</h3>
        <p>{text}</p>
        {go && <span className="go">Explore →</span>}
      </div>
    </>;
  return to ? <Link className={`tile ${cls} rv`} to={to}>
      {body}
    </Link> : <div className={`tile ${cls} rv`}>{body}</div>;
}
const EKKO_FEATURES = [
  ['One-off and repeating jobs', 'Ask in plain words and Ekko does it now, or hand the job over and it runs every day, week or month.'],
  ['Office and back-office work', 'Data entry, orders, reports, reminders and follow-ups, in websites, in business systems and in Word, Excel and PowerPoint files.'],
  ['Custom CRM', 'Describe the CRM you want, or start from Excel, CSV or a template, with your own fields, stages and dashboards.'],
  ['Business phone and auto-dialer', 'Buy a number in the app, call down a list, and keep every recording, note and sales report.'],
  ['Team chat, calls and storage', 'Messages, voice calls, screen sharing, shared files, email, calendar and task boards in the same app.'],
  ['You stay in charge', 'Choose what needs your approval: every action, each kind of action once, or none. AI is included, on prepaid points.']
];
function EkkoSection() {
  return <section className="sec" id="ekko">
      <div className="wrap">
        <div className="split" style={{
        marginBottom: 40
      }}>
          <div className="sec-head rv" style={{
          margin: 0
        }}>
            <p className="eyebrow">Ekko · available now for Windows</p>
            <h2>The AI employee for your office work.</h2>
            <p style={{
            marginTop: 14
          }}>No freelancer to hire and no flows to draw. Describe the job: Ekko builds the automation, runs it, and helps repair it when something changes. Your team also gets a CRM, a business phone, chat and storage in the same app.</p>
            <div className="hero-cta">
              <Btn to="/ekko" arrow>See what Ekko does</Btn>
              <a style={{
              fontWeight: 700,
              alignSelf: 'center'
            }} href="https://apps.microsoft.com/detail/9NP7KWFQDHFR" target="_blank" rel="noreferrer">Get it on the Microsoft Store →</a>
            </div>
          </div>
          <div className="shot rv rv-d1"><img src={IMG('ekko-sm.webp')} alt="A business owner relaxing while Ekko handles stock, invoices and deliveries." loading="lazy" style={{
            width: '100%',
            display: 'block'
          }} /></div>
        </div>
        <ul className="feat">
          {EKKO_FEATURES.map(([h, t]) => <li key={h} className="rv"><h4>{h}</h4><p>{t}</p></li>)}
        </ul>
      </div>
    </section>;
}
/** Small Scouter waitlist card above Ekko (founder 23-Dec): clear, not big, with the glasses picture. */
function ScouterWaitlistStrip() {
  return <section className="sec sc-strip-sec" aria-labelledby="sc-strip-h">
      <div className="wrap">
        <Link className="sc-strip rv" to="/scouter?from=home">
          <div className="sc-strip-img">
            <img src="/images/scouter/scouter-glasses-player-view.webp" alt="The player's view through Scouter smart glasses: the cue lines up behind the white ball, and a glowing line shows the path to the red and on to the pocket." width="1600" height="960" loading="lazy" />
            <span className="sc-strip-tag">Concept image</span>
          </div>
          <div className="sc-strip-body">
            <p className="eyebrow">Scouter · in development</p>
            <h2 id="sc-strip-h">Join the Scouter waitlist</h2>
            <p>An AI shot coach for smart glasses: see the aiming line for snooker and pool, right in your view. Free to join, launch news by email.</p>
            <span className="btn btn-glow">Join the waitlist <span className="arr">→</span></span>
          </div>
        </Link>
      </div>
    </section>;
}
export default function HomePage() {
  return <WbLayout>
      <Helmet>
        <title>Weybig — Smart tools for the people who do the real work</title>
        <meta name="description" content="Weybig builds focused, affordable software for education, law, creative work and AI-run operations — each tool does one real job, and does it well." />
      </Helmet>

      <Hero img={IMG('home.webp')} eyebrow="Weybig · Software for real work" title={<>
            Smart tools for the people who
            <br />
            <span className="rot">
              <span>teach.</span>
              <span>edit video.</span>
              <span>run a business.</span>
              <span>need legal help.</span>
              <span>play snooker and pool.</span>
            </span>
          </>} lede="Focused, affordable software for education, law, creative work and AI-run operations — each one does one real job, and does it well." chips={<>
            <span className="chip"><b>Vexel T</b> free for teachers</span>
            <span className="chip"><b>Scouter</b> for smart glasses, waitlist open</span>
            <a className="chip" href="/scouter/game/?weekly=1" style={{
        color: 'inherit',
        textDecoration: 'none'
      }}><b>🏆 Weekly snooker challenge</b> win goodies</a>
            <span className="chip"><b>Ekko</b> automates office work, on the Microsoft Store</span>
          </>}>
        <Btn to="/products" arrow>Explore products</Btn>
        <Btn to="/demo" kind="ghost">Watch demos</Btn>
      </Hero>

      <div className="marq" aria-hidden="true">
        <div className="marq-in">
          {['Grading', 'Legal help', 'Video editing', 'AI employee', 'Snooker & pool coaching', 'Content creation', 'Grading', 'Legal help', 'Video editing', 'AI employee', 'Snooker & pool coaching', 'Content creation'].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <ScouterWaitlistStrip />

      <EkkoSection />

      <FollowUs />

      {}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Events · registrations open</p>
            <h2>Compete, build, win.</h2>
            <p>Free to enter, on your own or as a team of up to 4. Every participant gets a certificate.</p>
          </div>
          <EventCards />
          <p style={{
          marginTop: 28
        }}><Link to="/products" style={{
            fontWeight: 700
          }}>See all Weybig products →</Link></p>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Why people choose Weybig</p>
            <h2>Simple, fast, and flexibly priced.</h2>
            <p>Tools that solve real problems — not enterprise bloat.</p>
          </div>
          <div className="vals">
            <div className="val rv">
              <div className="ico">{ICONS.clock}</div>
              <h3>Saves you hours</h3>
              <p>The slow, repetitive work — grading, editing, research, drafting — comes off your plate so you can focus on what matters.</p>
            </div>
            <div className="val rv rv-d1">
              <div className="ico">{ICONS.lock}</div>
              <h3>Your machine, your data</h3>
              <p>Our tools work on your own device, with AI included. You stay in control of your data.</p>
            </div>
            <div className="val rv rv-d2">
              <div className="ico">{ICONS.tag}</div>
              <h3>Flexible pricing for everyone</h3>
              <p>Plans that fit how you work — free where we can, fair where we can't. Need something tailored? We offer custom pricing for customised orders.</p>
            </div>
          </div>
          <div className="nums" style={{
          marginTop: 56
        }}>
            <div className="num rv"><b data-to="6">0</b><span>products and growing</span></div>
            <div className="num rv rv-d1"><b data-to="4">0</b><span>domains: education, law, creative, operations</span></div>
            <div className="num rv rv-d2"><b>Free</b><span>for teachers using Vexel T today</span></div>
            <div className="num rv rv-d3"><b data-to="3">0</b><span>ways to use them: Windows, Android and the web</span></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="band rv">
            <p className="eyebrow">Ready when you are</p>
            <h2>Find the right tool for the work in front of you.</h2>
            <p>Try a product today, or write to us for a live demo.</p>
            <div className="hero-cta">
              <Btn to="/products" arrow>View all products</Btn>
              <Btn to="mailto:contact@weybig.com" kind="ghost">Talk to us</Btn>
            </div>
          </div>
        </div>
      </section>
    </WbLayout>;
}
