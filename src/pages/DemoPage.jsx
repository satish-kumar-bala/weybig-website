import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { WbLayout, Hero } from '@/components/wb/Wb.jsx';
const DEMOS = [{
  id: 'weybig-l',
  name: 'weybig L',
  kicker: 'Legal — AI assistance for Indian legal matters',
  summary: 'Describe your matter in plain words — civil, family and matrimonial, business or property — and get a grounded answer, a step-by-step roadmap, and court-ready draft documents. Verified citations are pulled live from the official court records — never invented.',
  lookFor: ['The assistant asks for the facts it needs instead of guessing', 'Verified court records are retrieved live, with case number and date shown', 'Unverified web references stay clearly fenced off and labelled', 'Drafts come out as editable Word documents with a filing note'],
  videos: [{
    id: 'overview',
    label: 'Product overview',
    type: 'file',
    src: '/videos/wl-demo.mp4',
    portrait: true
  }],
  live: {
    label: 'Try the live web chat',
    href: '/chat/'
  }
}, {
  id: 'ai-employee',
  name: 'Ekko - AI Employee',
  kicker: 'Operations - an AI employee that does the work end to end',
  summary: 'Give Ekko one plain-English instruction and it completes the work your small business runs on - its own CRM, sales calls, follow-up email, sales reports, or the ERP, payments and email you already use - then reports exactly what was done and what was not. Available on the Microsoft Store; currently in ongoing testing with a private audience. Write to contact@weybig.com for a live demo.',
  lookFor: ['One instruction crosses several systems in a single run', 'Every step is checked before Ekko reports it as done', 'It says plainly when something could not be completed', 'Nothing leaves your machine except calls to the model key you own'],
  videos: [{
    id: 'full',
    label: 'Full run',
    type: 'file',
    src: '',
    note: 'Directive to delivered result: CRM to ERP to document to email.'
  }, {
    id: 'bots',
    label: 'Bots at work',
    type: 'file',
    src: '',
    note: 'Scheduled bots doing the recurring work without anyone watching.'
  }]
}];
const toSeconds = t => String(t).split(':').reduce((acc, part) => acc * 60 + parseInt(part, 10), 0);
const playable = v => v.type === 'youtube' ? !!v.youtubeId : !!v.src;
function DemoSection({
  demo,
  index,
  initialVideoId
}) {
  const videos = demo.videos.filter(playable);
  const startAt = Math.max(0, videos.findIndex(v => v.id === initialVideoId));
  const [activeId, setActiveId] = React.useState(videos[startAt]?.id);
  const [shape, setShape] = React.useState({});
  const playerRef = React.useRef(null);
  const active = videos.find(v => v.id === activeId) ?? videos[0];
  const isFile = active.type !== 'youtube';
  const isPortrait = isFile && (shape[active.id] ?? !!active.portrait);
  const seek = t => {
    const el = playerRef.current;
    if (!el) return;
    el.currentTime = toSeconds(t);
    el.play?.();
  };
  return <motion.section id={demo.id} initial={{
    opacity: 0,
    y: 24
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true,
    margin: '-80px'
  }} transition={{
    duration: 0.45,
    delay: index * 0.05
  }} className="scroll-mt-24 border-t first:border-t-0 pt-12 first:pt-0 mt-12 first:mt-0">
      <p className="text-sm font-medium text-primary">{demo.kicker}</p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-1">
        {demo.name}
      </h2>
      <p className="text-muted-foreground mt-3 max-w-3xl leading-relaxed">
        {demo.summary}
      </p>

      {videos.length > 1 && <div className="flex flex-wrap gap-2 mt-6">
          {videos.map(v => <button key={v.id} type="button" onClick={() => setActiveId(v.id)} aria-pressed={v.id === active.id} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${v.id === active.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}>
              {v.label}
            </button>)}
        </div>}

      {active.note && <p className="text-sm text-muted-foreground mt-3">{active.note}</p>}

      <div className="mt-6 grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <div className={`rounded-xl overflow-hidden border bg-black shadow-sm ${isPortrait ? 'w-fit max-w-full mx-auto' : ''}`}>
            {isFile ? <video key={active.id} ref={playerRef} src={active.src} controls playsInline preload="metadata" onLoadedMetadata={e => {
            const {
              videoWidth: w,
              videoHeight: h
            } = e.currentTarget;
            if (w && h) setShape(m => ({
              ...m,
              [active.id]: h > w
            }));
          }} className={isPortrait ? 'block h-[78vh] max-h-[760px] w-auto max-w-full bg-black' : 'w-full aspect-video bg-black'} /> : <iframe key={active.id} src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}`} title={`${demo.name} — ${active.label}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full aspect-video border-0" />}
          </div>

          {demo.live && <a href={demo.live.href} className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              {demo.live.label} <span aria-hidden>→</span>
            </a>}
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              What to look for
            </h3>
            <ul className="mt-3 space-y-2">
              {demo.lookFor.map(point => <li key={point} className="flex gap-2 text-sm leading-relaxed">
                  <span className="text-primary mt-0.5" aria-hidden>
                    •
                  </span>
                  <span>{point}</span>
                </li>)}
            </ul>
          </div>

          {active.chapters?.length > 0 && <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Jump to
              </h3>
              <ul className="mt-3 space-y-1">
                {active.chapters.map(c => <li key={c.t}>
                    {isFile ? <button type="button" onClick={() => seek(c.t)} className="text-sm text-left hover:text-primary transition-colors">
                        <span className="font-mono text-primary mr-2">{c.t}</span>
                        {c.label}
                      </button> : <span className="text-sm">
                        <span className="font-mono text-primary mr-2">{c.t}</span>
                        {c.label}
                      </span>}
                  </li>)}
              </ul>
            </div>}
        </div>
      </div>
    </motion.section>;
}
function DemoPage() {
  const demos = DEMOS.filter(d => (d.videos ?? []).some(playable));
  const hash = typeof window !== 'undefined' ? decodeURIComponent(window.location.hash.replace('#', '')) : '';
  const target = demos.find(d => hash === d.id || hash.startsWith(`${d.id}-`));
  const initialVideoId = target ? hash.slice(target.id.length + 1) : '';
  React.useEffect(() => {
    if (!target) return;
    const el = document.getElementById(target.id);
    if (el) el.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, []);
  return (<WbLayout>
      <Helmet>
        <title>Demos — Weybig</title>
        <meta name="description" content="Recorded demos of Weybig products — see the software actually running, end to end." />
      </Helmet>
      <Hero short eyebrow="Product demos" title={<>See it <span className="glow">actually running.</span></>} lede="Recordings of Weybig products doing real work — not mockups, not slides. Where a run is long, there is a short cut of it too." />
      <div className="keep">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {demos.map((demo, i) => <DemoSection key={demo.id} demo={demo} index={i} initialVideoId={target?.id === demo.id ? initialVideoId : ''} />)}
        </div>
      </div>
    </WbLayout>
  );
}
export default DemoPage;
