import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
const WEBTRIAL_API = import.meta.env.VITE_WEYBIG_WEBTRIAL_API || 'https://5aymw2okqbj2tgusiv3r6oeapy0yufkb.lambda-url.ap-south-1.on.aws/';
const CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
async function call(payload) {
  const res = await fetch(WEBTRIAL_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.status === 'error' || data.status === 'no_trial') {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}
function injectCheckout() {
  let s = document.querySelector(`script[src="${CHECKOUT_SCRIPT_URL}"]`);
  if (!s) {
    s = document.createElement('script');
    s.src = CHECKOUT_SCRIPT_URL;
    s.async = true;
    document.body.appendChild(s);
  }
  return s;
}
function loadCheckout({
  timeoutMs = 12000
} = {}) {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = injectCheckout();
    let done = false;
    const finish = (fn, arg) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      clearInterval(poll);
      s.removeEventListener('load', onLoad);
      s.removeEventListener('error', onError);
      fn(arg);
    };
    const onLoad = () => finish(resolve);
    const onError = () => finish(reject, new Error('Could not load the checkout. Please check your connection and try again.'));
    const poll = setInterval(() => {
      if (window.Razorpay) finish(resolve);
    }, 150);
    const timer = setTimeout(() => {
      if (window.Razorpay) return finish(resolve);
      finish(reject, new Error('The checkout is taking too long to load. Please check your connection and try again.'));
    }, timeoutMs);
    s.addEventListener('load', onLoad, {
      once: true
    });
    s.addEventListener('error', onError, {
      once: true
    });
  });
}
const fmtDate = unix => unix ? new Date(unix * 1000).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
}) : '';
const months = days => Math.round((days || 0) / 30);
function whatYouGet(p) {
  const bits = [];
  bits.push(p.points > 0 ? `${p.points} points` : 'No points');
  bits.push(p.days > 0 ? `${months(p.days)} month${months(p.days) === 1 ? '' : 's'} validity` : 'No validity');
  return bits.join(' \u00b7 ');
}
function afterState(p, pointsNow, accessUntil) {
  const pts = pointsNow + (p.points || 0);
  if (!p.days) return `You'll have ${pts} points`;
  const from = Math.max(Date.now() / 1000, accessUntil || 0);
  const until = from + p.days * 86400;
  return `You'll have ${pts} points \u00b7 access until ${fmtDate(until)}`;
}
function PlanRow({
  p,
  pointsNow,
  accessUntil,
  disabled,
  onPay
}) {
  return <div className="flex items-center justify-between gap-3 rounded-lg border border-border p-4">
      <div className="min-w-0">
        {p.badge && <span className="inline-block mb-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
            {p.badge}
          </span>}
        <p className="text-base font-semibold">{whatYouGet(p)}</p>
        <p className="text-xs text-muted-foreground">{afterState(p, pointsNow, accessUntil)}</p>
        {p.oneTime && <p className="text-[11px] text-muted-foreground mt-0.5">
            One-time promotional offer. Available once per account.
          </p>}
      </div>
      <Button onClick={() => onPay(p)} disabled={disabled} className="active:scale-[0.98] shrink-0">
        Pay Rs {p.rupees.toLocaleString('en-IN')}
      </Button>
    </div>;
}
function Shelf({
  title,
  hint,
  items,
  ...rest
}) {
  if (!items.length) return null;
  return <div className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {items.map(p => <PlanRow key={p.id || p.rupees} p={p} {...rest} />)}
    </div>;
}
function RechargePage() {
  const [params] = useSearchParams();
  const deviceId = useMemo(() => (params.get('device') || '').trim(), [params]);
  const [phase, setPhase] = useState('loading');
  const [msg, setMsg] = useState('');
  const [email, setEmail] = useState('');
  const [plans, setPlans] = useState([]);
  const [configured, setConfigured] = useState(true);
  const [added, setAdded] = useState('');
  const [accessUntil, setAccessUntil] = useState(0);
  const [pointsNow, setPointsNow] = useState(0);
  const [promoUsed, setPromoUsed] = useState(false);
  const [promoPlan, setPromoPlan] = useState(null);
  useEffect(() => {
    injectCheckout();
  }, []);
  useEffect(() => {
    if (!deviceId) {
      setMsg('This link is missing its device — please open Recharge from inside the app.');
      setPhase('error');
      return;
    }
    call({
      action: 'recharge_plans',
      deviceId
    }).then(d => {
      setEmail(d.email || '');
      setPlans(d.plans || []);
      setAccessUntil(d.accessUntil || 0);
      setPointsNow(d.pointsRemaining || 0);
      setPromoUsed(d.promoUsed === true);
      setPromoPlan(d.promoPlan || null);
      setConfigured(d.configured !== false);
      setPhase('ready');
    }).catch(e => {
      setMsg(e.message);
      setPhase('error');
    });
  }, [deviceId]);
  const pay = async plan => {
    setMsg('');
    setPhase('paying');
    try {
      await loadCheckout();
      const order = await call({
        action: 'recharge_order',
        deviceId,
        planId: plan.id,
        planRupees: plan.rupees
      });
      await new Promise((resolve, reject) => {
        let settled = false;
        const rzp = new window.Razorpay({
          key: order.keyId,
          amount: order.amountPaise,
          currency: 'INR',
          name: 'Weybig',
          description: `weybig L — ${plan.label || `${plan.points} points`}`,
          order_id: order.orderId,
          theme: {
            color: '#06b6d4'
          },
          handler: async r => {
            try {
              setPhase('verifying');
              const done = await call({
                action: 'recharge_confirm',
                deviceId,
                razorpay_order_id: r.razorpay_order_id,
                razorpay_payment_id: r.razorpay_payment_id,
                razorpay_signature: r.razorpay_signature
              });
              setAdded(done.message || 'Questions added.');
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
      setPhase('ready');
    }
  };
  return <>
      <Helmet>
        <title>Recharge — weybig L</title>
        <meta name="description" content="Add points or extend validity on your weybig L account." />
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
                  Points &amp; validity
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-center mb-10">
                  {email ? <>Recharging the weybig L account for <span className="font-semibold text-foreground">{email}</span>.</> : 'Add points to your weybig L account.'}
                </p>

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  {phase === 'loading' && <p className="text-center text-muted-foreground">Loading your options…</p>}

                  {phase === 'ready' && <div className="space-y-6">
                      {}
                      <div className="rounded-lg bg-muted/50 px-4 py-3">
                        <p className="text-sm">
                          You have <span className="font-semibold text-foreground">{pointsNow} points</span>
                          {accessUntil > 0 && <> · access until <span className="font-semibold text-foreground">{fmtDate(accessUntil)}</span></>}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Points are what questions use. Validity is what lets you ask new ones.
                        </p>
                      </div>

                      {!configured && <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
                          Online payment isn't available just yet — if you have a recharge code,
                          enter it in the app, or reach us at contact@weybig.com.
                        </p>}

                      <Shelf title="Promotional offer" hint="One time only." items={plans.filter(p => p.type === 'promo')} pointsNow={pointsNow} accessUntil={accessUntil} disabled={!configured} onPay={pay} />
                      {}
                      {promoUsed && promoPlan && <div className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-border p-4 opacity-60">
                          <div>
                            <p className="text-sm font-semibold">{promoPlan.label}</p>
                            <p className="text-xs text-muted-foreground">One-time promotional offer.</p>
                          </div>
                          <span className="text-xs font-semibold text-muted-foreground shrink-0">Already used</span>
                        </div>}

                      <Shelf title="Points + validity together" hint="Best value — cheaper than buying the two separately." items={plans.filter(p => p.type === 'combo')} pointsNow={pointsNow} accessUntil={accessUntil} disabled={!configured} onPay={pay} />
                      <Shelf title="Points only" hint="Points never expire. No validity included." items={plans.filter(p => p.type === 'points')} pointsNow={pointsNow} accessUntil={accessUntil} disabled={!configured} onPay={pay} />
                      <Shelf title="Validity only" hint="Extends how long you can ask questions. No points included." items={plans.filter(p => p.type === 'access')} pointsNow={pointsNow} accessUntil={accessUntil} disabled={!configured} onPay={pay} />

                      {msg && <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">{msg}</p>}

                      <p className="text-xs text-muted-foreground">
                        Your points never expire. Access is what lets you ask new questions —
                        if it ends, you can still read and export everything you have.
                        Buying more validity adds to whatever is left.
                      </p>
                    </div>}

                  {phase === 'paying' && <p className="text-center text-muted-foreground">Opening secure checkout…</p>}
                  {phase === 'verifying' && <p className="text-center text-muted-foreground">Verifying your payment…</p>}

                  {phase === 'done' && <div className="text-center">
                      <p className="text-2xl mb-2">✅</p>
                      <p className="text-base font-semibold mb-1">{added || 'Questions added'}</p>
                      <p className="text-sm text-muted-foreground">
                        You can close this tab and return to weybig L — your new balance
                        appears after your next question (or reopen the app).
                      </p>
                    </div>}

                  {phase === 'error' && <div className="text-center">
                      <p className="text-base font-semibold mb-1">Something went wrong</p>
                      <p className="text-sm text-muted-foreground mb-4">{msg}</p>
                      <Button variant="outline" onClick={() => window.location.reload()}>Try again</Button>
                    </div>}
                </div>

                {}
                <p className="mt-6 text-center text-xs text-muted-foreground">
                  Secure payment by Razorpay. By paying you agree to our{' '}
                  <a href="/terms" className="underline hover:text-foreground">Terms</a>,{' '}
                  <a href="/refund-cancellation" className="underline hover:text-foreground">Refund &amp; Cancellation Policy</a>, and{' '}
                  <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>.
                </p>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Points are used up based on actual usage, so a longer or deeper
                  question uses more than a short one.
                </p>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>;
}
export default RechargePage;
