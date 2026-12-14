import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { MATURITY_BADGE, MATURITY_NOTE, APP_VS_CHAT_NOTE } from '@/config/appStatus.js';
const APK_URL = 'https://pub-faea0c6339104671b7c5326e7141a3a7.r2.dev/weybig-la/weybig-la-managed.apk';
const INSTALL_STEPS = ['Tap “Download weybig L” above — the app file (about 100 MB) saves to your phone.', 'Open the downloaded file. Android may say the file can\'t be installed because it\'s from an unknown source — tap “Settings” and turn on “Allow from this source”. This is normal for apps installed directly, outside the Play Store.', 'Tap “Install”, then “Open”.', 'On first open, verify your Gmail (no account to create with us) and enter your access code — then you\'re ready to ask. No API keys, nothing to set up.'];
const EVERYDAY = [{
  title: 'Work & business',
  items: ['HR won’t release your relieving or experience letter, or your dues aren’t paid', 'You’re pressured, forced to resign, or treated unfairly at work', 'Starting a small business — what licences and agreements you need']
}, {
  title: 'Money & loans',
  items: ['A loan or credit-card recovery agent is using unfair or harassing tactics', 'Hidden charges, a wrong EMI, or a bounced cheque', 'Money you lent isn’t returned, or an insurance claim is rejected']
}, {
  title: 'Shopping & services',
  items: ['A food order arrives with items missing, or never shows up', 'Something you bought is defective and the seller won’t help', 'A cab or auto overcharges you or refuses to go by the meter']
}, {
  title: 'Home, rent & property',
  items: ['Your rental deposit isn’t returned, or a dispute with your landlord', 'A neighbour, society or land / boundary disagreement', 'A builder delays possession or breaks what was promised']
}, {
  title: 'Family & marriage',
  items: ['Registering a marriage, or sorting out marriage documents', 'Maintenance, separation or divorce — your rights and options', 'Inheritance, a will, or dividing family property']
}, {
  title: 'School & education',
  items: ['A school won’t release your child’s transfer certificate or records', 'An admission that demands a donation or capitation fee', 'A sudden fee hike, or a college refusing to refund fees']
}, {
  title: 'Government & everyday',
  items: ['Aadhaar, voter ID, ration card or other records won’t update', 'A pension, benefit or refund is stuck or delayed', 'You’re in a road or bike accident — what to do and your rights']
}];
function DownloadWeybigLPage() {
  return <>
      <Helmet>
        <title>Download weybig L — AI legal help app for India (Android)</title>
        <meta name="description" content="Download weybig L for Android — an AI legal aid for India: civil, family and matrimonial, business, and property matters. Understand your issue, find relevant case law, and draft documents." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <section className="pt-16 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5
            }} className="max-w-2xl mx-auto text-center">
                <div className="mb-4 flex justify-center">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {MATURITY_BADGE}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{
                letterSpacing: '-0.02em'
              }}>
                  weybig L for Android
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  An AI legal aid for India — civil, family and matrimonial, business and property matters. Understand your issue,
                  find relevant case law, and draft documents.
                </p>

                {}
                <div className="mb-8 rounded-lg border border-border bg-muted/40 px-4 py-3 text-left">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {MATURITY_NOTE}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {APP_VS_CHAT_NOTE}{' '}
                    <a href="/chat/" className="font-medium text-primary underline underline-offset-2">
                      Open the web chat
                    </a>
                  </p>
                </div>

                <Button asChild className="w-full sm:w-auto text-base px-8 py-6 active:scale-[0.98]">
                  <a href={APK_URL} download>
                    ⬇ Download weybig L (APK · ~100 MB)
                  </a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  For Android phones. Installs directly (not via the Play Store).
                </p>
              </motion.div>
            </div>
          </section>

          {}
          <section className="pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold mb-5 text-center">See it in action</h2>
                <div className="max-w-sm mx-auto">
                  <video src="/videos/wl-demo.mp4" controls playsInline preload="metadata" className="w-full rounded-xl border border-border shadow-sm" />
                </div>
              </div>
            </div>
          </section>

          {}
          <section className="pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold mb-2 text-center">Not just for court cases</h2>
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Handling your legal matter is what weybig L is built for — but it also
                  helps with the everyday situations most people run into, explaining your
                  options and rights in plain language.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {EVERYDAY.map(cat => <div key={cat.title} className="rounded-xl border border-border bg-muted/40 p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-2">{cat.title}</h3>
                      <ul className="space-y-2">
                        {cat.items.map((s, i) => <li key={i} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm leading-relaxed">{s}</span>
                          </li>)}
                      </ul>
                    </div>)}
                </div>
                <p className="mt-4 text-xs text-muted-foreground text-center">
                  It gives legal information to help you understand and act — always have a
                  qualified lawyer confirm anything before you rely on it.
                </p>
              </div>
            </div>
          </section>

          {}
          <section className="pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mx-auto rounded-xl border border-border bg-muted/50 p-6">
                <p className="text-sm font-semibold text-foreground">How it works</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Free to download. Your questions come from the <strong>access code</strong> we
                  give you, and you can add more anytime with a quick recharge inside the app —
                  no account to create with us, and no API key to set up.
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  The app is free to use for your first <strong>30 days</strong>. After that,
                  keeping your access active needs a small <strong>monthly access plan</strong> —
                  currently around <strong>₹50/month</strong> — so you can keep using weybig L.
                  Your questions still come from your access code or recharge (above).
                  This amount is indicative and may change over time — we may increase, reduce,
                  or remove it — and the current price is always shown in the app before you pay.
                </p>
              </div>
            </div>
          </section>

          {}
          <section className="pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold mb-5">How to install</h2>
                <ol className="space-y-4">
                  {INSTALL_STEPS.map((step, i) => <li key={i} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span className="text-base leading-relaxed text-foreground/90">{step}</span>
                    </li>)}
                </ol>
              </div>
            </div>
          </section>

          {}
          <section className="pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold mb-5">What you get</h2>
                <ul className="space-y-2">
                  {['Understands your matter — civil, family, business or property — and explains your options in plain language', 'Finds relevant case law — real cases marked “Verified” and web results marked “Searched”', 'Helps draft legal documents', 'Type or speak in your own language, and get answers back in it', 'Runs on our secure AI service — no API key to get, nothing to configure'].map((f, i) => <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span className="text-base leading-relaxed">{f}</span>
                    </li>)}
                </ul>
              </div>
            </div>
          </section>

          {}
          <section className="pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mx-auto rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                <p className="text-sm text-amber-800 leading-relaxed">
                  <strong>weybig L is a legal aid, not legal advice.</strong> It gives
                  AI-generated legal information — always have a qualified lawyer verify
                  anything before you rely on it. Criminal matters are not supported yet.
                </p>
              </div>
              <p className="max-w-2xl mx-auto mt-4 text-center text-xs text-muted-foreground">
                By installing, you agree to our{' '}
                <a href="/terms" className="underline">Terms</a> and{' '}
                <a href="/privacy" className="underline">Privacy Policy</a>.
              </p>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>;
}
export default DownloadWeybigLPage;
