import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { WbLayout, Hero } from '@/components/wb/Wb.jsx';
import { Button } from '@/components/ui/button';
const KEYS_API = import.meta.env.VITE_WEYBIG_KEYS_API || 'https://qlzywaoba5cls7qiwclqhnt53e0qoaur.lambda-url.ap-south-1.on.aws/';
const PRODUCTS = [{
  id: 'weybigl',
  label: 'weybig L'
}, {
  id: 'vexelt',
  label: 'Vexel T'
}, {
  id: 'edi2',
  label: 'Vexel edi2'
}, {
  id: 'scouter',
  label: 'Scouter'
}, {
  id: 'aiemployee',
  label: 'Weybig AI'
}, {
  id: 'creator',
  label: 'Content Creator'
}];
const labelOf = id => PRODUCTS.find(p => p.id === id)?.label || id;
async function callApi(payload) {
  const res = await fetch(KEYS_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.status !== 'ok') {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}
function GetKeyPage() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const initialProduct = useMemo(() => {
    const p = (params.get('product') || '').toLowerCase();
    return PRODUCTS.some(x => x.id === p) ? p : 'weybigl';
  }, [params]);
  const [phase, setPhase] = useState(token ? 'claiming' : 'form');
  const [product, setProduct] = useState(initialProduct);
  const [email, setEmail] = useState('');
  const [key, setKey] = useState('');
  const [keyProduct, setKeyProduct] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({
    type: '',
    text: ''
  });
  const [copied, setCopied] = useState(false);
  const claimed = useRef(false);
  useEffect(() => {
    if (!token || claimed.current) return;
    claimed.current = true;
    (async () => {
      setBusy(true);
      try {
        const d = await callApi({
          action: 'claim',
          token
        });
        setKey(d.key);
        setKeyProduct(d.product);
        setPhase('done');
      } catch (e) {
        setMsg({
          type: 'error',
          text: e.message
        });
        setPhase('error');
      } finally {
        setBusy(false);
      }
    })();
  }, [token]);
  const requestLink = async e => {
    e.preventDefault();
    setBusy(true);
    setMsg({
      type: '',
      text: ''
    });
    try {
      await callApi({
        action: 'request',
        email: email.trim(),
        product
      });
      setPhase('sent');
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.message
      });
    } finally {
      setBusy(false);
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(key);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return <>
      <Helmet>
        <title>Get your key - Weybig</title>
        <meta name="description" content="Get a free weybig key by email and activate your weybig app." />
      </Helmet>

      {}
      <WbLayout>
        <Hero eyebrow="Get your key" title={<>Your free key, <span className="glow">one email away.</span></>} lede="Enter your email and we’ll send you a link to get your free key — paste it into your Weybig app to activate it." after={<div className="rv rv-d2" style={{
        maxWidth: 480,
        width: '100%',
        justifySelf: 'end',
        color: 'var(--wb-text)',
        fontSize: 16
      }}>
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  {}
                  {phase === 'form' && <form onSubmit={requestLink} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Product</label>
                        <select value={product} onChange={e => setProduct(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                          {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Email</label>
                        <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                      <Button type="submit" className="w-full active:scale-[0.98]" disabled={busy}>
                        {busy ? 'Sending…' : 'Email me my key'}
                      </Button>
                    </form>}

                  {}
                  {phase === 'sent' && <div className="text-center">
                      <p className="text-base font-semibold mb-1">Check your inbox 📩</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        We sent a link to <span className="font-medium">{email}</span> to get your{' '}
                        <span className="font-medium">{labelOf(product)}</span> key. It expires in 30 minutes.
                      </p>
                      <button type="button" onClick={() => {
              setPhase('form');
              setMsg({
                type: '',
                text: ''
              });
            }} className="text-xs text-muted-foreground underline">
                        Use a different email
                      </button>
                    </div>}

                  {}
                  {phase === 'claiming' && <p className="text-center text-muted-foreground">Getting your key…</p>}

                  {}
                  {phase === 'done' && <div>
                      <p className="text-base font-semibold mb-1">Your {labelOf(keyProduct)} key</p>
                      <p className="text-sm text-muted-foreground mb-3">Copy it and paste it into the app to activate it.</p>
                      <div className="flex gap-2">
                        <input readOnly value={key} onFocus={e => e.target.select()} className="flex-1 rounded-md border border-input bg-muted px-3 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-ring" />
                        <Button variant="secondary" className="active:scale-[0.98]" onClick={copy}>{copied ? 'Copied' : 'Copy'}</Button>
                      </div>
                      <p className="mt-3 text-xs text-muted-foreground">Keep it to yourself — it’s tied to your access.</p>
                    </div>}

                  {}
                  {phase === 'error' && <div className="text-center">
                      <p className="text-base font-semibold mb-1">Something went wrong</p>
                      <p className="text-sm text-muted-foreground mb-4">{msg.text}</p>
                      <Button variant="outline" onClick={() => {
              setPhase('form');
              setMsg({
                type: '',
                text: ''
              });
            }}>
                        Try again
                      </Button>
                    </div>}

                  {msg.text && phase === 'form' && <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">{msg.text}</p>}
                </div>

                {(phase === 'form' || phase === 'sent') && <p className="mt-6 text-center text-xs text-muted-foreground">
                    The key is free. We email it so we know it’s really you.
                  </p>}
            </div>} />
      </WbLayout>
    </>;
}
export default GetKeyPage;
