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
              <span>play snooker.</span>
            </span>
          </>} lede="Focused, affordable software for education, law, creative work and AI-run operations — each one does one real job, and does it well." chips={<>
            <span className="chip"><b>Vexel T</b> free for teachers</span>
            <span className="chip"><b>Scouter</b> pre-order open</span>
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
          {['Grading', 'Legal help', 'Video editing', 'AI employee', 'Snooker coaching', 'Content creation', 'Grading', 'Legal help', 'Video editing', 'AI employee', 'Snooker coaching', 'Content creation'].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      {}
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
