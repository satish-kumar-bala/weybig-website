import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
const MD_COMPONENTS = {
  h1: ({
    node,
    ...p
  }) => <h3 className="mt-2 mb-1 text-sm font-semibold" {...p} />,
  h2: ({
    node,
    ...p
  }) => <h3 className="mt-2 mb-1 text-sm font-semibold" {...p} />,
  h3: ({
    node,
    ...p
  }) => <h4 className="mt-2 mb-1 text-sm font-semibold" {...p} />,
  h4: ({
    node,
    ...p
  }) => <h4 className="mt-2 mb-1 text-sm font-semibold" {...p} />,
  p: ({
    node,
    ...p
  }) => <p className="mb-2 last:mb-0 leading-relaxed" {...p} />,
  ul: ({
    node,
    ...p
  }) => <ul className="mb-2 list-disc pl-5 space-y-1" {...p} />,
  ol: ({
    node,
    ...p
  }) => <ol className="mb-2 list-decimal pl-5 space-y-1" {...p} />,
  li: ({
    node,
    ...p
  }) => <li className="leading-relaxed" {...p} />,
  strong: ({
    node,
    ...p
  }) => <strong className="font-semibold" {...p} />,
  a: ({
    node,
    ...p
  }) => <a className="underline" target="_blank" rel="noopener noreferrer" {...p} />,
  hr: ({
    node,
    ...p
  }) => <hr className="my-3 border-border" {...p} />,
  code: ({
    node,
    ...p
  }) => <code className="rounded bg-black/10 px-1 py-0.5 text-xs" {...p} />,
  table: ({
    node,
    ...p
  }) => <div className="overflow-x-auto"><table className="my-2 text-xs border-collapse" {...p} /></div>,
  th: ({
    node,
    ...p
  }) => <th className="border border-border px-2 py-1 text-left font-semibold" {...p} />,
  td: ({
    node,
    ...p
  }) => <td className="border border-border px-2 py-1" {...p} />
};
const CHAT_API = import.meta.env.VITE_WEYBIG_CHAT_API || 'https://REPLACE-WITH-weybig-chat-FUNCTION-URL.lambda-url.ap-south-1.on.aws/';
const newId = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `c${Date.now()}${Math.random().toString(36).slice(2)}`;
const DEMO_VIDEOS = [{
  id: 'search',
  label: 'Case / judgment search',
  src: '/videos/wl-search-demo.mp4'
}, {
  id: 'cnr',
  label: 'CNR case lookup',
  src: '/videos/wl-cnr-demo.mp4'
}];
async function callApi(payload) {
  const res = await fetch(CHAT_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  return {
    ok: res.ok,
    data
  };
}
function TryPage() {
  const [phase, setPhase] = useState('email');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [tier, setTier] = useState('free');
  const [allowance, setAllowance] = useState(3);
  const [remaining, setRemaining] = useState(null);
  const [callsPerConvo, setCallsPerConvo] = useState(10);
  const [callsLeft, setCallsLeft] = useState(null);
  const [convId, setConvId] = useState('');
  const [convoFull, setConvoFull] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [err, setErr] = useState('');
  const [promo, setPromo] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoIdx, setVideoIdx] = useState(0);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, busy]);
  const applyView = d => {
    if (d.tier) setTier(d.tier);
    if (typeof d.allowance === 'number') setAllowance(d.allowance);
    if (typeof d.conversationsRemaining === 'number') setRemaining(d.conversationsRemaining);
    if (typeof d.callsPerConversation === 'number') setCallsPerConvo(d.callsPerConversation);
    if (typeof d.callsRemainingInConversation === 'number') setCallsLeft(d.callsRemainingInConversation);
  };
  const applyConvState = d => {
    if (d.currentConversationId && (d.callsRemainingInConversation ?? 0) > 0) {
      setConvId(d.currentConversationId);
      setCallsLeft(d.callsRemainingInConversation);
      setConvoFull(false);
      setLimitReached(false);
    } else if ((d.conversationsRemaining ?? 0) > 0) {
      setConvId(newId());
      setCallsLeft(d.callsPerConversation ?? callsPerConvo);
      setConvoFull(false);
      setLimitReached(false);
    } else {
      setLimitReached(true);
    }
  };
  const start = async e => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setErr('Enter a valid email to start.');
      return;
    }
    if (!agreed) {
      setErr('Please read and accept the terms to continue.');
      return;
    }
    setErr('');
    setBusy(true);
    try {
      const code = promo.trim();
      let data = null;
      if (code) {
        const r = await callApi({
          action: 'promo',
          email: email.trim(),
          code
        });
        if (r.ok && r.data?.status === 'ok') data = r.data;else setErr(r.data?.message || "That code isn't valid — starting the free preview.");
      }
      if (!data) {
        const r = await callApi({
          action: 'status',
          email: email.trim()
        });
        if (r.ok && r.data?.status === 'ok') data = r.data;
      }
      if (data) {
        applyView(data);
        applyConvState(data);
      } else {
        setConvId(newId());
        setCallsLeft(callsPerConvo);
      }
      setPhase('chat');
    } catch {
      setConvId(newId());
      setCallsLeft(callsPerConvo);
      setPhase('chat');
    } finally {
      setBusy(false);
    }
  };
  const newConversation = () => {
    if (busy || remaining !== null && remaining <= 0) return;
    setConvId(newId());
    setMessages([]);
    setConvoFull(false);
    setCallsLeft(callsPerConvo);
    setErr('');
  };
  const send = async e => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || busy || limitReached || convoFull) return;
    setErr('');
    const history = messages.map(m => ({
      role: m.role,
      text: m.text
    }));
    setMessages(prev => [...prev, {
      role: 'user',
      text
    }]);
    setInput('');
    setBusy(true);
    try {
      const {
        ok,
        data
      } = await callApi({
        action: 'chat',
        email: email.trim(),
        message: text,
        history,
        conversationId: convId
      });
      applyView(data);
      if (data.status === 'convo_full') {
        setConvoFull(true);
      } else if (data.status === 'limit' || data.status === 'disabled') {
        setLimitReached(true);
        if (data.status === 'disabled') setErr(data.message || '');
      } else if (!ok || data.status !== 'ok') {
        setErr(data.message || 'Something went wrong. Please try again.');
      } else {
        setMessages(prev => [...prev, {
          role: 'assistant',
          text: data.reply
        }]);
      }
    } catch {
      setErr('Network error — please try again.');
    } finally {
      setBusy(false);
    }
  };
  const applyPromo = async () => {
    const code = promo.trim();
    if (!code) return;
    setBusy(true);
    setErr('');
    try {
      const {
        ok,
        data
      } = await callApi({
        action: 'promo',
        email: email.trim(),
        code
      });
      if (!ok || data.status !== 'ok') {
        setErr(data.message || "That code isn't valid.");
      } else {
        applyView(data);
        setLimitReached(false);
        setShowPromo(false);
        setPromo('');
      }
    } catch {
      setErr('Network error — please try again.');
    } finally {
      setBusy(false);
    }
  };
  const counter = () => {
    const convos = remaining === null ? allowance : remaining;
    const parts = [`${convos} conversation${convos === 1 ? '' : 's'} left`];
    if (!convoFull && callsLeft !== null) parts.push(`${callsLeft} left in this one`);
    return parts.join(' · ');
  };
  return <>
      <Helmet>
        <title>weybig L — AI legal help chat for India | Try free</title>
        <meta name="description" content="Chat with weybig L, an AI legal assistant for India — civil, family, matrimonial, property and business matters. Understand your issue, find relevant case law, and draft documents. Try it free." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <section className="pt-16 pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5
            }} className="max-w-2xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-3 text-center" style={{
                letterSpacing: '-0.02em'
              }}>
                  Try weybig L
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-center mb-6">
                  A free preview of the AI legal-help assistant for Indian <b>civil</b> matters.
                  Describe your issue and get a clear, practical answer.
                </p>

                {phase === 'email' && <div className="rounded-xl border border-border bg-card p-6 shadow-sm max-w-md mx-auto">
                    {}
                    <div className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground mb-4 space-y-2">
                      <p className="font-semibold text-foreground">How your data is handled in this preview</p>
                      <p>
                        <b>Free preview (no code):</b> runs on our free AI service. On this tier, our AI provider
                        may use your messages to improve their products and human reviewers may see them — so
                        please <b>don’t share highly confidential details</b>. You get <b>3 conversations</b> (up
                        to 10 replies each).
                      </p>
                      <p>
                        <b>With a promo code:</b> runs on our <b>secure paid</b> AI service — your messages are
                        <b>not</b> used to train or improve the provider’s products. You get <b>5 conversations</b>
                        (up to 15 replies each).
                      </p>
                      <p>
                        Either way this is AI-generated legal <b>information</b>, not legal advice — verify with a
                        qualified lawyer.
                      </p>
                    </div>
                    <form onSubmit={start} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Email</label>
                        <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Promo code <span className="normal-case font-normal">(optional — unlocks the private paid tier)</span>
                        </label>
                        <input type="text" placeholder="Have a code? Enter it here" value={promo} onChange={e => setPromo(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                      <label className="flex items-start gap-2 text-xs text-muted-foreground">
                        <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5" />
                        <span>I understand how my data is handled (above) and agree to the terms. This is not legal advice.</span>
                      </label>
                      <Button type="submit" disabled={busy} className="w-full active:scale-[0.98]">
                        {busy ? 'Starting…' : 'Start the preview'}
                      </Button>
                      {err && <p className="text-sm text-amber-700">{err}</p>}
                      <p className="text-xs text-muted-foreground text-center">No password needed — your email just saves your spot.</p>
                    </form>
                  </div>}

                {phase === 'chat' && <div className="rounded-xl border border-border bg-card shadow-sm flex flex-col" style={{
                height: '32rem'
              }}>
                    <div className="flex items-center justify-between px-4 py-2 border-b border-border gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`px-2 py-0.5 rounded-full ${tier === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-muted text-muted-foreground'}`}>
                          {tier === 'paid' ? 'Private (paid tier)' : 'Free tier'}
                        </span>
                        <span className="text-muted-foreground">{counter()}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => setShowVideo(true)} className="text-xs text-primary underline">
                          ▶ Real court lookup
                        </button>
                        <button type="button" onClick={newConversation} disabled={busy || remaining !== null && remaining <= 0} className="text-xs text-primary underline disabled:opacity-40 disabled:no-underline">
                          New conversation
                        </button>
                        <button type="button" onClick={() => setShowPromo(v => !v)} className="text-xs text-primary underline">
                          Have a code?
                        </button>
                      </div>
                    </div>

                    {showPromo && <div className="flex gap-2 px-4 py-2 border-b border-border bg-muted/40">
                        <input value={promo} onChange={e => setPromo(e.target.value)} placeholder="Promo code (paid tier + 5 conversations)" className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        <Button variant="secondary" onClick={applyPromo} disabled={busy}>Apply</Button>
                      </div>}

                    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                      {messages.length === 0 && <div className="text-center mt-8 space-y-3">
                          <p className="text-sm text-muted-foreground">
                            e.g. “A tenant won’t vacate my property” or “Someone owes me money and won’t pay”.
                          </p>
                          <p className="text-xs text-muted-foreground">See a real lookup from the full app:</p>
                          <div className="flex flex-wrap justify-center gap-2">
                            {DEMO_VIDEOS.map((v, i) => <button key={v.id} type="button" onClick={() => {
                        setVideoIdx(i);
                        setShowVideo(true);
                      }} className="inline-flex items-center gap-1 rounded-full border border-input px-3 py-1 text-xs text-primary hover:bg-muted">
                                ▶ {v.label}
                              </button>)}
                          </div>
                        </div>}
                      {messages.map((m, i) => <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                          <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground whitespace-pre-wrap' : 'bg-muted text-foreground'}`}>
                            {m.role === 'user' ? m.text : <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD_COMPONENTS}>{m.text}</ReactMarkdown>}
                          </div>
                        </div>)}
                      {busy && <p className="text-xs text-muted-foreground">weybig L is typing…</p>}
                    </div>

                    {err && <p className="px-4 py-1 text-xs text-amber-700">{err}</p>}

                    {limitReached ? <div className="border-t border-border p-4 text-center">
                        <p className="text-sm font-semibold mb-1">That’s the end of your free preview.</p>
                        <p className="text-xs text-muted-foreground mb-3">
                          Get the full app — search real court records, look up a case by CNR, draft documents, and use
                          voice. No API key, nothing to set up — just verify your Gmail and enter your access code.
                        </p>
                        <div className="flex gap-2 justify-center">
                          <Link to="/download-weybig-l"><Button size="sm">Get the app</Button></Link>
                        </div>
                      </div> : convoFull ? <div className="border-t border-border p-4 text-center">
                        <p className="text-sm font-semibold mb-1">This conversation is complete.</p>
                        <p className="text-xs text-muted-foreground mb-3">
                          Start a new conversation to continue — you have {remaining} left.
                        </p>
                        <Button size="sm" onClick={newConversation}>New conversation</Button>
                      </div> : <form onSubmit={send} className="border-t border-border p-3 flex gap-2">
                        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Describe your civil legal issue…" disabled={busy} className="flex-1 rounded-full border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        <Button type="submit" disabled={busy || !input.trim()} className="rounded-full">Send</Button>
                      </form>}
                  </div>}

                {showVideo && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setShowVideo(false)}>
                    <div className="w-full max-w-3xl" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center justify-between mb-2 gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {DEMO_VIDEOS.map((v, i) => <button key={v.id} type="button" onClick={() => setVideoIdx(i)} className={`rounded-full px-3 py-1 text-xs ${i === videoIdx ? 'bg-white text-black font-semibold' : 'bg-white/20 text-white hover:bg-white/30'}`}>
                              {v.label}
                            </button>)}
                        </div>
                        <button type="button" onClick={() => setShowVideo(false)} className="shrink-0 text-white/80 hover:text-white text-sm underline">Close ✕</button>
                      </div>
                      <video key={videoIdx} src={DEMO_VIDEOS[videoIdx].src} controls autoPlay playsInline className="w-full rounded-lg bg-black" />
                      <p className="text-xs text-white/70 mt-2 text-center">
                        The live browser preview can’t reach the court servers — this is the real {DEMO_VIDEOS[videoIdx].label.toLowerCase()} running in the installed app.
                        {' '}<Link to="/products" className="underline">Get the app →</Link>
                      </p>
                    </div>
                  </div>}
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>;
}
export default TryPage;
