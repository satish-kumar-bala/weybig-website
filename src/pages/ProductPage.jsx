import React from 'react';
import { ROUTES } from '@/seo/routes.js';
import { Helmet } from 'react-helmet';
import { WbLayout, Hero, Btn, IMG } from '@/components/wb/Wb.jsx';
const MS_VEXEL_T = 'https://apps.microsoft.com/detail/9ngkg72dx1wf?hl=en-US&gl=IN';
const MS_EDI2 = 'https://apps.microsoft.com/detail/9njrjrv97wgw?hl=en-US&gl=IN';
const EKKO_DEMO = 'mailto:contact@weybig.com?subject=Ekko%20-%20demo%20request';
const MS_EKKO = 'https://apps.microsoft.com/detail/9NP7KWFQDHFR?hl=en-US&gl=IN';
const Shot = ({
  img,
  label
}) => <div className="shot">
    <img src={img} alt={label} loading="lazy" />
  </div>;
export const PRODUCTS = {
  'vexel-t': {
    title: 'Vexel T — AI grading assistant for teachers | Weybig',
    description: 'Grade handwritten answer sheets in seconds: set a rubric, upload from your phone, works offline. Free for teachers right now.',
    img: IMG('vexelt.webp'),
    pos: '20% 40%',
    eyebrow: 'Vexel T · Education',
    h1: <>Grade the whole stack <span className="glow">before your chai gets cold.</span></>,
    lede: 'Upload handwritten answer sheets, set a rubric, and get marks in seconds — with voice commands, phone upload and full offline support.',
    ctas: [[MS_VEXEL_T, 'Download free', 'glow'], ['/demo', 'Watch it work', 'ghost']],
    chips: [['Free', 'for teachers right now'], ['', 'Windows · Mac coming soon']],
    introH: 'A grading assistant that knows your rubric.',
    introP: 'Snap the answer sheets on your phone, set how marks are given, and Vexel T marks each one — about 80–85% accurate today, and you check the final marks.',
    shot: <Shot img={IMG('vexelt-sm.webp')} label="Vexel T grading screen" />,
    features: [['Grades handwriting', 'Reads handwritten answer sheets and marks them with ~80–85% accuracy.'], ['Your rubric, your rules', 'Set how marks are given; Vexel T follows it on every sheet.'], ['Phone upload', 'Take photos on your phone — no USB cable needed.'], ['Works offline', 'On modern laptops it runs fully on your own machine.'], ['Voice commands', 'Rest your hands — talk to it in the classroom or at home (trial).'], ['Free for disability', 'Teachers or students with a disability get Vexel T free, based on grant approval.']],
    how: [['Upload', 'Photograph the answer sheets on your phone or add them from your laptop.'], ['Set the rubric', 'Tell it how marks are given — once.'], ['Get the marks', 'Vexel T marks every sheet; you check and finalise.']],
    priceBig: 'Free',
    priceFree: true,
    priceNote: 'Free for teachers right now — no payment needed.',
    bandH: 'Give your evenings back.',
    bandP: 'Download Vexel T from the Microsoft Store and grade your next stack today.',
    bandCta: [MS_VEXEL_T, 'Download free']
  },
  edi2: {
    title: 'Vexel edi2 — AI video editor | Weybig',
    description: 'An AI-assisted, on-device video editor: describe the edit in plain English, see it live, export to MP4.',
    img: IMG('edi2.webp'),
    pos: '30% 40%',
    eyebrow: 'Vexel edi2 · Creative',
    h1: <>Describe the edit. <span className="glow">Lean back.</span></>,
    lede: 'An AI-assisted, on-device video editor: say what you want in plain English, see it applied live, export to MP4.',
    ctas: [[MS_EDI2, 'Download', 'glow'], ['/demo', 'Watch a demo', 'ghost']],
    chips: [['30 days', 'free'], ['', 'On your device · your videos stay with you']],
    introH: 'Edit by talking, or by hand.',
    introP: 'Type or say the edit — crop for Reels, add captions, blur a face — and watch the live preview change. The manual tools are there whenever you want them.',
    shot: <Shot img={IMG('edi2-sm.webp')} label="edi2 editor with live preview" />,
    features: [['Plain-English editing', 'Describe the change; edi2 applies it.'], ['Reels-ready', 'One-click crop, rotate, flip and 9:16 vertical reframe for Reels and Shorts.'], ['Blur what matters', 'Faces, logos, number plates or on-screen text.'], ['Auto captions', 'Subtitles generated from speech.'], ['Every basic, done fast', 'Cut, trim, split, speed, slow-mo, reverse, loop, picture-in-picture, transitions.'], ['Sound', 'Background music, volume, fades and bleeps — plus voice dictation and a conversational Senior Editor.']],
    how: [['Open your video', 'Drop in a clip on your Windows PC.'], ['Say the edit', 'In plain English, or use the manual tools.'], ['Export', 'See it live, then export to MP4.']],
    priceBig: 'Free for 30 days',
    priceFree: false,
    priceNote: 'Then a one-time purchase — yours forever, no subscription. Optional advanced features later, as a separate opt-in plan.',
    bandH: 'Your next Reel, edited by the time you finish your coffee.',
    bandP: 'Free for 30 days on Windows.',
    bandCta: [MS_EDI2, 'Download']
  },
  'weybig-l': {
    title: 'weybig L — AI legal aid | Weybig',
    description: 'An AI legal aid for India: civil, family and matrimonial, business and property matters. Find real case law and draft documents.',
    img: IMG('weybigl.webp'),
    pos: '25% 40%',
    eyebrow: 'weybig L · Legal aid',
    h1: <>Understand your case. <span className="glow">In plain language.</span></>,
    lede: 'An AI legal aid for India — civil, family and matrimonial, business and property matters. Find real case law and draft documents.',
    ctas: [['/chat/', 'Try the web chat', 'glow'], ['/download-weybig-l', 'Get the Android app', 'ghost']],
    chips: [['30 days', 'free'], ['', 'A legal aid, not legal advice']],
    introH: 'For people fighting their own case — and for lawyers.',
    introP: 'Choose your area and ask. weybig L explains, finds relevant judgments and helps you draft — every source clearly marked Verified or Searched, so a lawyer can confirm it.',
    shot: <div className="shot"><img src="/images/wl/1.jpeg" alt="weybig L chat on a phone" style={{
        maxHeight: 520,
        margin: 'auto'
      }} /></div>,
    features: [['Pick your area', 'Civil, family and matrimonial (including police complaints), business and commercial, or property.'], ['Real case law', 'Cases from eCourts labelled “Verified”; internet results labelled “Searched”.'], ['Drafts documents', 'Help with the papers your case needs.'], ['Criminal side too', 'In family matters it covers the police side, because they usually run together.'], ['Built for party-in-person', 'Clear language for people without a lawyer — and fast research for lawyers.'], ['Android, iOS and web', 'Use the web chat or the app.']],
    how: [['Choose your area', 'Tell weybig L what kind of matter it is.'], ['Ask in your words', 'Explain the situation the way you would to a friend.'], ['Get clarity', 'Understand where you stand, see the cases, draft the papers — then have a lawyer confirm.']],
    priceBig: 'Free for 30 days',
    priceFree: false,
    priceNote: 'Then a small monthly access plan (indicative, subject to change). Questions via access code or recharge.',
    bandH: 'Walk into your next hearing prepared.',
    bandP: 'Start free on the web or on Android.',
    bandCta: ['/chat/', 'Try the web chat']
  },
  ekko: {
    title: 'Ekko — office and back-office automation, CRM and calls for Windows | Weybig',
    description: 'Ekko by Weybig automates office and back-office work without hiring a freelancer: it builds the automation and helps repair it when something changes. With CRM, business phone, team chat and storage. On the Microsoft Store for Windows.',
    img: IMG('ekko.webp'),
    pos: '20% 40%',
    eyebrow: 'Ekko · AI employee for your business',
    h1: <>One instruction. <span className="glow">The work, done.</span></>,
    lede: 'Ekko is an AI employee for office and back-office work, in one Windows app. No freelancer to hire: describe the job and Ekko builds the automation, runs it every day, week or month, and helps repair it when something changes. Around it your team gets a CRM, a business phone with auto-dialer, team chat with voice calls, team storage, email and calendar. Available now on the Microsoft Store.',
    ctas: [[MS_EKKO, 'Get Ekko on the Microsoft Store', 'glow'], ['/demo', 'Watch Ekko run', 'ghost']],
    chips: [['Available now', '· Microsoft Store'], ['', 'Windows 10 and 11 · Free trial for 1 week']],
    introH: 'An AI employee that works on your desktop and in the cloud.',
    introP: 'Because Ekko is a desktop app, it works where your work already is: it picks up files on your PC, works in websites through its own browser and in the business systems you connect, and does the clicking and typing for you, so you are not the one moving data between apps. You describe the job in plain words; Ekko works out the steps, shows you what it will change, and once it works it runs again on a button or on your schedule. The more you automate, the less AI your repeating jobs use, so your AI costs come down over time.',
    shot: <Shot img={IMG('ekko-sm.webp')} label="Ekko at work" />,
    features: [['Office and back-office work', 'Automate everyday office work: data entry, orders, reports, reminders, follow-ups and moving data between your systems.'], ['No freelancer needed', 'You do not have to find, brief and wait for someone to build your automation. Describe the job in plain words and Ekko builds it.'], ['When an automation breaks', 'Websites and systems change. Ekko helps repair the job and shows you what changed. If you still need help, our support team steps in.'], ['One command, no setup', 'Give Ekko one command in plain words. No flows to draw, no steps to wire together, no setup screens: Ekko works out the steps itself and shows you what it will change.'], ['One-off tasks', 'Type what you want in plain words ("find last month’s unpaid orders and draft a reminder to each customer"). Ekko does it now and shows each result.'], ['Repeating tasks', 'Hand a job over for good (Assigned Work). It gets its own card with a Play button, a schedule and what happened last time.'], ['Schedulers', 'Run any job or bot at the times you choose: every morning, every Monday, the first of the month.'], ['Works on your desktop', 'Ekko picks up files on your PC, works in websites through its own browser and does the clicking and typing for you, so systems without an API are covered too.'], ['Your files and Office documents', 'Ekko reads, edits and creates files on your PC, including Word, Excel and PowerPoint documents.'], ['Your signed-in websites', 'It works in websites through its own browser, using the sites you are already signed in to: research, fill in forms and bring data back.'], ['You choose how much it does alone', 'Ask before every action, approve a kind of action once, or let it run freely, and change it any time.'], ['Your business systems', 'Connect Salesforce, ERPNext and the systems you already use, once; Ekko reads from them and acts in them.'], ['Specialised bots', 'A research bot with her own web browser brings back any website’s details as a spreadsheet; Leo, the lead generation bot (rolling out), finds companies and the right people and adds them to your CRM. Build your own bots and mention them with @name.'], ['Buy a business number', 'Buy a phone number inside Ekko in the country you need, no separate phone company. Numbers from $3 a month (United States); other countries priced by country.'], ['Calls in many countries', 'Call customers in different countries; Ekko respects each country’s local calling hours.'], ['Auto-dialer', 'Work down a whole call list automatically, one call after another, with an in-call keypad, notes and outcomes.'], ['Every call recorded', 'Notes, outcome and recording saved on the customer in the CRM.'], ['Sales reports', 'Every call your team made: who, when, how long and the result, per person and per day.'], ['Your own custom CRM', 'Ask Ekko for the CRM you want, however you want it: your own fields, stages, views and dashboards, for any kind of business. Or start from your own Excel or CSV or a ready template; the AI reads messy files into clean records and tells you what it changed. Keep several CRMs and change them any time.'], ['Dashboards from a sentence', 'Describe the report you want and the AI builds it, or build it yourself. Big CRMs open quickly.'], ['Team chat and voice calls', 'Chat with your organisation, send files and make one-to-one voice calls with Mute and Hang up.'], ['Screen sharing', 'Share your screen, ask to see a colleague’s, or ask for control to help them. They always choose.'], ['Team storage (Ekko Space)', 'Shared organisation folders in the cloud, with sharing, Trash and a record of who changed what.'], ['Email you approve', 'Everything Ekko or a bot writes lands as a draft; nothing is sent until you press Approve. Inbox and Sent read your own mailbox, with attachments.'], ['Calendar', 'All your calendars by day, week or month, new meetings with real invitations, and meeting reminders.'], ['Kanban and Org', 'One board per team with goals and task cards, and everyone in your organisation in one place.'], ['From your phone', 'Give Ekko a job from Slack and get the reply back, wherever you are.'], ['You stay in control', 'Choose what Ekko may do without asking. Sending, paying and deleting always wait for a person’s yes.'], ['Custom automation on your own servers', 'Prefer not to install an app? Our team builds customised automation for you on your own servers, and you keep full control. Customised options for the app too.'], ['Lower AI costs', 'Recharge AI points whenever you want, at low rates, and pay only for what you use. The more you automate, the less AI your repeating jobs use.']],
    how: [['Download from the Microsoft Store', 'Install Ekko on Windows 10 or 11 and sign in. New accounts can start with a free trial for 1 week, then Pay as you go or a monthly plan.'], ['Tell it the job', 'In plain words, like briefing a new hire. Check what it will change, and approve.'], ['Let it run', 'Once it works, run it again on a button or on your own schedule.']],
    plans: [['Ekko Automation (per company)', [['Pay as you go — $5 a pack', '30 running hours, up to 5 jobs at the same time. Each pack lasts 2 weeks; buy another pack whenever you need more.'], ['Starter — $20 a month', 'Up to 5 jobs at the same time, 200 running hours a month (about 9 hours every working day).'], ['Business — $50 a month', 'Up to 10 jobs at the same time, 400 running hours a month (about 18 hours every working day).'], ['Growth — $150 a month', 'Up to 20 jobs at the same time, no hour limit.']]], ['Ekko Team: CRM, calls, chat and storage', [['Per person — $12 a month', 'One person with CRM, calling, team chat, team storage, email and calendar. Add a phone number from $3 a month (United States).'], ['Starter — $39 a month', 'Up to 5 people, 25 GB team storage, 10,000 CRM records, one phone number included.'], ['Business — $84 a month', 'Up to 20 people, 100 GB team storage, 100,000 CRM records, one phone number included.'], ['Growth — $124 a month', 'Up to 50 people, 250 GB team storage, 100,000 CRM records (more on request), one phone number included.']]]],
    priceBig: 'From $5',
    priceFree: false,
    priceNote: 'New accounts can start with a free trial for 1 week, with limits on running hours and searches. Your AI points are added after we look at your request, usually soon after you sign in. Need more time? Write to contact@weybig.com to extend it. After that, start with Pay as you go, or choose a monthly plan. Phone numbers and calls are not part of the free trial. Ekko Automation and Ekko Team are priced separately, so you pay only for the side you use. Running hours count only while automation work runs; CRM, calls, chat, email, calendar and storage never use them. AI is separate: recharge AI points whenever you want. Phone charges are separate: the phone number, call rates and calling charges come from a prepaid phone balance. Prices in US dollars, before taxes. App updates come through the Microsoft Store: Microsoft reviews each one first, usually in 1 to 3 days and sometimes longer. If a problem needs a new version of the app, that feature may be unavailable until the update is approved.',
    bandH: 'Get Ekko today.',
    bandP: 'Download it from the Microsoft Store and try it with a free trial for 1 week, which can be extended by writing to us. Need it customised, or on your own servers? Write to contact@weybig.com.',
    bandCta: [MS_EKKO, 'Get it on the Microsoft Store']
  }
};
export default function ProductPage({
  id
}) {
  const p = PRODUCTS[id];
  const faq = ROUTES.find(r => r.path === `/${id}`)?.faq;
  return <WbLayout>
      <Helmet>
        <title>{p.title}</title>
        <meta name="description" content={p.description} />
      </Helmet>
      <Hero img={p.img} pos={p.pos} right eyebrow={p.eyebrow} title={p.h1} lede={p.lede} chips={p.chips.map(([b, t]) => <span key={b + t} className="chip">
            {b && <b>{b}</b>} {t}
          </span>)}>
        {p.ctas.map(([to, label, kind]) => <Btn key={label} to={to} kind={kind} arrow={kind === 'glow'}>
            {label}
          </Btn>)}
      </Hero>

      <section className="sec">
        <div className="wrap split">
          <div className="rv">
            <p className="eyebrow">What it does</p>
            <h2 style={{
            fontSize: 'clamp(30px,4vw,46px)',
            margin: '12px 0 16px'
          }}>{p.introH}</h2>
            <p style={{
            color: 'var(--wb-muted)',
            fontSize: 18
          }}>{p.introP}</p>
          </div>
          <div className="rv rv-d1">{p.shot}</div>
        </div>
      </section>

      <section className="sec" style={{
      paddingTop: 0
    }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Features</p>
            <h2>Everything it does for you.</h2>
          </div>
          <ul className="feat">
            {p.features.map(([h, t], i) => <li key={h} className={`rv rv-d${i % 3}`}>
                <h4>{h}</h4>
                <p>{t}</p>
              </li>)}
          </ul>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">How it works</p>
            <h2>Three steps. That is it.</h2>
          </div>
          <div className="steps">
            {p.how.map(([h, t], i) => <div key={h} className={`step rv rv-d${i}`}>
                <h4>{h}</h4>
                <p>{t}</p>
              </div>)}
          </div>
        </div>
      </section>

      {faq && <section className="sec" style={{
      paddingTop: 0
    }}>
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">Questions</p>
              <h2>What people ask.</h2>
            </div>
            <ul className="feat">
              {faq.map(([q, a], i) => <li key={q} className={`rv rv-d${i % 3}`}>
                  <h4>{q}</h4>
                  <p>{a}</p>
                </li>)}
            </ul>
          </div>
        </section>}

      {p.plans && <section className="sec" style={{
      paddingTop: 0
    }}>
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">Plans and prices</p>
              <h2>Pay for the side you use.</h2>
            </div>
            {p.plans.map(([group, rows]) => <div key={group} style={{
          marginBottom: 32
        }}>
                <h3 className="rv" style={{
            margin: '0 0 14px'
          }}>{group}</h3>
                <ul className="feat">
                  {rows.map(([h, t], i) => <li key={h} className={`rv rv-d${i % 3}`}>
                      <h4>{h}</h4>
                      <p>{t}</p>
                    </li>)}
                </ul>
              </div>)}
          </div>
        </section>}

      <section className="sec">
        <div className="wrap split">
          <div className="price rv">
            <p className="eyebrow">Price</p>
            <div className={`big${p.priceFree ? ' free' : ''}`}>{p.priceBig}</div>
            <p>{p.priceNote}</p>
          </div>
          <div className="band rv rv-d1" style={{
          padding: 'clamp(28px,4vw,48px)'
        }}>
            <h2>{p.bandH}</h2>
            <p>{p.bandP}</p>
            <div className="hero-cta">
              <Btn to={p.bandCta[0]} arrow>
                {p.bandCta[1]}
              </Btn>
            </div>
          </div>
        </div>
      </section>
    </WbLayout>;
}
