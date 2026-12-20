import React from 'react';
import { Helmet } from 'react-helmet';
import { WbLayout, Hero, Btn, IMG } from '@/components/wb/Wb.jsx';
import { Tile } from '@/pages/HomePage.jsx';
export default function ProductsPage() {
  return <WbLayout>
      <Helmet>
        <title>Products — Weybig</title>
        <meta name="description" content="The Weybig product family: Vexel T for grading, weybig L for legal help, Vexel edi2 for video editing, Ekko, AI automation for small businesses, and Scouter for snooker and pool." />
      </Helmet>
      <Hero short eyebrow="Our products" title={<>Tools that do <span className="glow">one real job</span> well.</>} lede="Each product fits into your workflow and gives you time back. Pick the one for the work in front of you.">
        <Btn to="#all" arrow>See all products</Btn>
        <Btn to="mailto:contact@weybig.com" kind="ghost">Help me choose</Btn>
      </Hero>

      <section className="sec" id="all">
        <div className="wrap">
          <div className="show">
            <Tile to="/vexel-t" cls="third" img={IMG('vexelt-sm.webp')} tag="Education" status="Free now" name="Vexel T" text="Grade handwritten answer sheets in seconds." />
            <Tile to="/weybig-l" cls="third" img={IMG('weybigl-sm.webp')} tag="Legal" status="Early version" name="weybig L" text="Understand your legal issue, find case law, draft documents." />
            <Tile to="/ekko" cls="third" img={IMG('ekko-sm.webp')} tag="AI automation" status="Available" name="Ekko" text="Automates office and back-office work without hiring a freelancer, with CRM, calls and team chat." />
            <Tile to="/scouter" img="/images/scouter/scouter-hero.webp" tag="Sport" status="Pre-order" name="Scouter" text="For smart glasses: wear them and play, with the aiming line right in your view." />
            <Tile to="/join/handy" img={IMG('handy-sm.webp')} tag="Phone assistant" status="Waitlist" name="Handy" text="Your phone, your command: AI bots that open apps, automate routines and sort files for you." />
            <Tile to="/edi2" img={IMG('edi2-sm.webp')} tag="Creative" status="30 days free" name="Vexel edi2" text="Edit video by describing it in plain English." />
            <Tile img={IMG('cc-sm.webp')} tag="Content creation" status="Coming soon" soon name="Weybig CC" text="Channels that research, create and post on their own." go={false} />
          </div>
        </div>
      </section>

      <section className="sec" style={{
      paddingTop: 0
    }}>
        <div className="wrap">
          <div className="band rv">
            <h2>Not sure which one fits?</h2>
            <p>Tell us what slows you down. We will point you to the right tool — or tell you honestly if we don’t have it yet. Custom pricing for customised orders.</p>
            <div className="hero-cta">
              <Btn to="mailto:contact@weybig.com" arrow>Contact us</Btn>
            </div>
          </div>
        </div>
      </section>
    </WbLayout>;
}
