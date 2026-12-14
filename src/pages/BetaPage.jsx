import React from 'react';
import { Helmet } from 'react-helmet';
import { WbLayout, Hero, Btn, IMG, ICONS } from '@/components/wb/Wb.jsx';
export default function BetaPage() {
  return <WbLayout>
      <Helmet>
        <title>Beta - Weybig</title>
        <meta name="description" content="Beta testing for Vexel T is closed — it is on the Microsoft Store, free for teachers. Future beta programs for other Weybig products are announced here." />
      </Helmet>
      <Hero short right img={IMG('cc.webp')} pos="center 35%" eyebrow="Beta programs" title={<>Try it <span className="glow">before everyone else.</span></>} lede="Beta testing for Vexel T is closed — it is now on the Microsoft Store, free for teachers. Future beta programs are announced here.">
        <Btn to="mailto:contact@weybig.com?subject=Beta" arrow>Tell me about the next beta</Btn>
      </Hero>
      <section className="sec">
        <div className="wrap">
          <div className="vals">
            <div className="val rv">
              <div className="ico">{ICONS.check}</div>
              <h3>Vexel T — released</h3>
              <p>Out of beta and on the Microsoft Store. Free for teachers right now.</p>
            </div>
            <div className="val rv rv-d1">
              <div className="ico">{ICONS.beaker}</div>
              <h3>Ekko — available now</h3>
              <p>AI employee and team workspace for small businesses, on the Microsoft Store.</p>
            </div>
            <div className="val rv rv-d2">
              <div className="ico">{ICONS.spark}</div>
              <h3>Weybig CC — coming soon</h3>
              <p>Content channels that research, create and post on their own.</p>
            </div>
          </div>
        </div>
      </section>
    </WbLayout>;
}
