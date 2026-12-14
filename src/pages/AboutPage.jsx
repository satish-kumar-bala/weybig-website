import React from 'react';
import { Helmet } from 'react-helmet';
import { WbLayout, Hero, Btn, IMG, ICONS } from '@/components/wb/Wb.jsx';
const VALUES = [['spark', 'Innovation first', 'We push boundaries to create solutions that set new standards.'], ['heart', 'Customer focused', 'Every decision starts with understanding a real customer problem.'], ['gem', 'Quality driven', 'We ship products we are proud of, with care in every detail.'], ['eye', 'Transparent always', 'Honest communication and clear expectations, always.']];
export default function AboutPage() {
  return <WbLayout>
      <Helmet>
        <title>About Us — Weybig</title>
        <meta name="description" content="Weybig builds focused, affordable software for the people who do essential work — one product at a time." />
      </Helmet>
      <Hero short img={IMG('home.webp')} pos="center 30%" eyebrow="About Weybig" title={<>Software for the people who do <span className="glow">essential work.</span></>} lede="Focused, affordable software for everyone — one product at a time.">
        <Btn to="/products" arrow>Our products</Btn>
      </Hero>

      <section className="sec">
        <div className="wrap split">
          <div className="rv">
            <p className="eyebrow">Our vision</p>
            <h2 style={{
            fontSize: 'clamp(30px,4vw,46px)',
            margin: '12px 0 16px'
          }}>Give people back their time.</h2>
            <p style={{
            color: 'var(--wb-muted)',
            fontSize: 18
          }}>
              We envision a world where every teacher has smart tools that give them back their time — so they can focus on teaching,
              not paperwork. Weybig started with Vexel T, an AI grading assistant for classrooms. It is the first of many focused tools
              for people who do essential work.
            </p>
          </div>
          <div className="price rv rv-d1">
            <p className="eyebrow">Our mission</p>
            <p style={{
            fontFamily: 'Sora',
            fontSize: 'clamp(22px,2.4vw,28px)',
            color: 'var(--wb-text)',
            lineHeight: 1.3,
            marginTop: 10
          }}>
              To build software that solves real problems for real people — affordable, simple, and powerful enough to make a
              difference in everyday work, wherever you are.
            </p>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Our values</p>
            <h2>What guides every decision.</h2>
          </div>
          <div className="vals" style={{
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))'
        }}>
            {VALUES.map(([ic, h, t], i) => <div key={h} className={`val rv rv-d${i}`}>
                <div className="ico">{ICONS[ic]}</div>
                <h3>{h}</h3>
                <p>{t}</p>
              </div>)}
          </div>
        </div>
      </section>
    </WbLayout>;
}
