import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
const PAYMENTS_API_BASE = import.meta.env.VITE_PAYMENTS_API || 'https://sd4a1n7wsl.execute-api.ap-south-1.amazonaws.com';
const CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
const PRODUCTS = {
  vexel_t: {
    name: 'Vexel T',
    planId: 'launch_offer',
    amountPaise: 70000,
    mrp: '',
    free: true
  },
  edi2: {
    name: 'Vexel edi2',
    planId: 'launch_offer',
    amountPaise: 90000,
    mrp: ''
  }
};
const normalizeProduct = p => {
  const k = String(p || '').toLowerCase().replace(/[^a-z0-9]/g, '_');
  if (PRODUCTS[k]) return k;
  if (k === 'vexelt') return 'vexel_t';
  if (k === 'vexeledi2' || k === 'vexel_edi2') return 'edi2';
  return '';
};
const rupees = paise => `Rs ${(paise / 100).toLocaleString('en-IN')}`;
async function postJson(path, payload) {
  const res = await fetch(`${PAYMENTS_API_BASE}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.message || 'Payment request failed. Please try again.');
  }
  return data;
}
function loadCheckout() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const existing = document.querySelector(`script[src="${CHECKOUT_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(), {
        once: true
      });
      existing.addEventListener('error', () => reject(new Error('Could not load the checkout.')), {
        once: true
      });
      return;
    }
    const s = document.createElement('script');
    s.src = CHECKOUT_SCRIPT_URL;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Could not load the checkout.'));
    document.body.appendChild(s);
  });
}
function PayPage() {
  const [params] = useSearchParams();
  const product = useMemo(() => normalizeProduct(params.get('product')), [params]);
  const emailParam = (params.get('email') || '').trim().toLowerCase();
  const installId = (params.get('install') || '').trim();
  const machineId = (params.get('machine') || '').trim();
  const cfg = product ? PRODUCTS[product] : null;
  const [email, setEmail] = useState(emailParam);
  const [phase, setPhase] = useState('ready');
  const [msg, setMsg] = useState('');
  const isEmail = e => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
  const pay = async () => {
    if (!cfg) {
      setMsg('Unknown product.');
      setPhase('error');
      return;
    }
    if (cfg.free) return;
    if (!isEmail(email)) {
      setMsg('Please enter the email you use in the app.');
      return;
    }
    setMsg('');
    setPhase('paying');
    try {
      await loadCheckout();
      const order = await postJson('/payments/create-order', {
        productId: product,
        planId: cfg.planId,
        amount: cfg.amountPaise,
        currency: 'INR',
        email,
        source: 'web_pay',
        machineId,
        installId
      });
      const orderId = order.orderId || order.order_id;
      const keyId = order.keyId || order.key_id;
      const amount = Number(order.amount || cfg.amountPaise);
      const paymentId = order.paymentId || order.payment_id || '';
      if (!orderId || !keyId) throw new Error('Could not start the order. Please try again.');
      await new Promise((resolve, reject) => {
        let settled = false;
        const rzp = new window.Razorpay({
          key: keyId,
          amount,
          currency: order.currency || 'INR',
          name: 'Weybig',
          description: `${cfg.name} — unlock`,
          order_id: orderId,
          prefill: {
            email
          },
          theme: {
            color: '#06b6d4'
          },
          handler: async r => {
            try {
              setPhase('verifying');
              await postJson('/payments/verify', {
                paymentId,
                productId: product,
                planId: cfg.planId,
                email,
                source: 'web_pay',
                machineId,
                installId,
                razorpay_order_id: r.razorpay_order_id,
                razorpay_payment_id: r.razorpay_payment_id,
                razorpay_signature: r.razorpay_signature
              });
              settled = true;
              resolve();
            } catch (e) {
              settled = true;
              reject(e);
            }
          },
          modal: {
            ondismiss: () => {
              if (!settled) reject(new Error('Checkout closed before payment completed.'));
            }
          }
        });
        rzp.on('payment.failed', ev => {
          if (!settled) reject(new Error(ev?.error?.description || 'Payment failed.'));
        });
        rzp.open();
      });
      setPhase('done');
    } catch (e) {
      setMsg(e.message || 'Something went wrong.');
      setPhase(phase === 'verifying' ? 'error' : 'ready');
    }
  };
  useEffect(() => {
    if (!product) {
      setMsg('This payment link is missing its product.');
      setPhase('error');
    }
  }, [product]);
  return <>
      <Helmet>
        <title>Unlock {cfg ? cfg.name : 'your app'} — Weybig</title>
        <meta name="description" content="Complete your payment to unlock your weybig app." />
        <meta name="robots" content="noindex" />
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
            }} className="max-w-xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-center" style={{
                letterSpacing: '-0.02em'
              }}>
                  {cfg?.free ? `${cfg.name} is free` : `Unlock ${cfg ? cfg.name : 'your app'}`}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-center mb-10">
                  {cfg?.free ? <>Good news: {cfg.name} is <span className="font-semibold text-foreground">free</span> right now. No payment is needed — just keep using the app.</> : cfg ? <>Your free trial has ended. Complete a one-time payment of{' '}
                        <span className="font-semibold text-foreground">{rupees(cfg.amountPaise)}</span>
                        {cfg.mrp ? <> <span className="line-through">{cfg.mrp}</span></> : null} to keep using {cfg.name}.</> : 'This payment link is missing its product.'}
                </p>

                {!cfg?.free && <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  {phase === 'ready' && cfg && <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Your app email
                        </label>
                        <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value.trim())} autoComplete="email" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        <p className="mt-2 text-xs text-muted-foreground">
                          Use the same email you entered in the app, so it unlocks for you.
                        </p>
                      </div>
                      <Button onClick={pay} className="w-full active:scale-[0.98]">
                        Pay {rupees(cfg.amountPaise)} securely
                      </Button>
                      {msg && <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">{msg}</p>}
                    </div>}

                  {phase === 'paying' && <p className="text-center text-muted-foreground">Opening secure checkout…</p>}
                  {phase === 'verifying' && <p className="text-center text-muted-foreground">Verifying your payment…</p>}

                  {phase === 'done' && <div className="text-center">
                      <p className="text-2xl mb-2">✅</p>
                      <p className="text-base font-semibold mb-1">Payment complete</p>
                      <p className="text-sm text-muted-foreground">
                        You can close this tab and return to {cfg ? cfg.name : 'the app'}. It will unlock automatically —
                        if it doesn’t, tap <span className="font-medium">“I’ve paid — check now”</span> in the app.
                      </p>
                    </div>}

                  {phase === 'error' && <div className="text-center">
                      <p className="text-base font-semibold mb-1">Something went wrong</p>
                      <p className="text-sm text-muted-foreground mb-4">{msg}</p>
                      <Button variant="outline" onClick={() => {
                    setMsg('');
                    setPhase('ready');
                  }}>Try again</Button>
                    </div>}
                </div>}

                {}
                {!cfg?.free && <p className="mt-6 text-center text-xs text-muted-foreground">
                  Secure payment by Razorpay. We only use your email to unlock your app.
                  By paying you agree to our{' '}
                  <a href="/terms" className="underline hover:text-foreground">Terms</a>,{' '}
                  <a href="/refund-cancellation" className="underline hover:text-foreground">Refund &amp; Cancellation Policy</a>, and{' '}
                  <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>.
                </p>}
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>;
}
export default PayPage;
