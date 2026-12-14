import React, { useEffect, useRef, useState } from 'react';
import { WbLayout, Hero } from '@/components/wb/Wb.jsx';
export default function Legal({
  title,
  updated,
  lede,
  children
}) {
  const body = useRef(null);
  const [toc, setToc] = useState([]);
  const [on, setOn] = useState('');
  useEffect(() => {
    const hs = [...(body.current?.querySelectorAll('h2') || [])];
    hs.forEach((h, i) => {
      if (!h.id) h.id = `s${i + 1}`;
    });
    setToc(hs.map(h => ({
      id: h.id,
      text: h.textContent
    })));
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setOn(e.target.id)), {
      rootMargin: '-30% 0px -60% 0px'
    });
    hs.forEach(h => io.observe(h));
    return () => io.disconnect();
  }, []);
  return <WbLayout>
      <Hero short eyebrow="Legal" title={title} lede={lede}>
        {updated ? <span className="updated">{updated}</span> : null}
      </Hero>
      <section className="sec">
        <div className="wrap doc">
          <nav className="toc" aria-label="Contents">
            {toc.map(t => <a key={t.id} href={`#${t.id}`} className={on === t.id ? 'on' : ''}>
                {t.text}
              </a>)}
          </nav>
          <article className="doc-body" ref={body}>
            {children}
          </article>
        </div>
      </section>
    </WbLayout>;
}
