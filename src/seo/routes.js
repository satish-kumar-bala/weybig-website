export const SITE = {
  origin: 'https://weybig.com',
  name: 'Weybig',
  title: 'Weybig — smart, affordable software for real work',
  description: 'Weybig builds focused, affordable software across education, law, creative work and AI-run operations — each tool does one real job, and does it well.'
};
export const ROUTES = [{
  path: '/',
  share: 'home',
  title: 'Weybig — smart tools for the people who do the real work',
  description: 'Weybig builds focused, affordable software across many domains — education, law, creative work, and AI-run operations. Each tool does one real job, and does it well.',
  h1: 'Software that gets real work done',
  blurb: 'Weybig builds focused, affordable software — grading for teachers, AI legal help for civil, family, business and property matters, video editing, and AI-run operations.',
  priority: '1.0'
}, {
  path: '/products',
  share: 'home',
  title: 'Products — Weybig',
  description: 'The Weybig product family: Vexel T for grading, weybig L for legal help, Vexel edi2 for video editing, Ekko, AI automation for small businesses (leads, CRM, calls and jobs in your own cloud workspace), and Scouter for snooker and pool.',
  h1: 'Weybig products',
  blurb: 'Vexel T grades handwritten answer sheets for teachers. weybig L is an AI legal aid for Indian civil, family, business and property matters. Vexel edi2 edits video from plain instructions. Ekko is AI automation for small businesses: leads, CRM and calls, plus plain-English jobs across email, websites and business systems, run in each business’s own cloud workspace. Available now on the Microsoft Store.',
  priority: '0.9'
}, {
  path: '/demo',
  share: 'home',
  title: 'Demos — Weybig',
  description: 'Recorded demos of Weybig products — see the software actually running, end to end.',
  h1: 'Product demos',
  blurb: 'Recorded walkthroughs of Weybig products running end to end, with no editing tricks — what the software actually does, at the speed it actually does it.',
  priority: '0.7'
}, {
  path: '/vexel-t',
  share: 'vexel-t',
  app: {
    name: 'Vexel T',
    category: 'EducationalApplication',
    os: 'Windows',
    free: true
  },
  title: 'Vexel T — AI grading assistant for teachers | Weybig',
  description: 'Grade handwritten answer sheets in seconds: set a rubric, upload from your phone, works offline. Free for teachers right now.',
  h1: 'Vexel T — grade the whole stack in minutes',
  blurb: 'Vexel T is a grading assistant for teachers: upload handwritten answer sheets, set a rubric, and get marks in seconds, with voice commands, phone upload and offline support. Free for teachers right now, on the Microsoft Store.',
  priority: '0.8'
}, {
  path: '/edi2',
  share: 'edi2',
  app: {
    name: 'Vexel edi2',
    category: 'MultimediaApplication',
    os: 'Windows'
  },
  title: 'Vexel edi2 — AI video editor | Weybig',
  description: 'An AI-assisted, on-device video editor: describe the edit in plain English, see it live, export to MP4.',
  h1: 'Vexel edi2 — edit video by describing it',
  blurb: 'Vexel edi2 is an on-device video editor: describe the edit in plain English or use the manual tools, see it live, and export to MP4. Reels-ready reframing, auto captions and blurring included.',
  priority: '0.7'
}, {
  path: '/weybig-l',
  share: 'weybig-l',
  app: {
    name: 'weybig L',
    category: 'BusinessApplication',
    os: 'Android, Web'
  },
  title: 'weybig L — AI legal aid | Weybig',
  description: 'An AI legal aid for India: civil, family and matrimonial, business and property matters. Find real case law and draft documents.',
  h1: 'weybig L — understand your case in plain language',
  blurb: 'weybig L is an AI legal aid covering civil, family and matrimonial, business and property matters in India. It explains your issue, finds relevant case law marked Verified or Searched, and helps draft documents. A legal aid, not legal advice.',
  priority: '0.8'
}, {
  path: '/ekko',
  share: 'ekko',
  app: {
    name: 'Ekko by Weybig',
    category: 'BusinessApplication',
    os: 'Windows',
    features: ['Office and back-office automation: data entry, orders, reports, reminders, follow-ups, moving data between systems', 'No freelancer needed: Ekko builds the automation from a plain-words description', 'Helps repair a job when a website or system changes, with the Weybig support team behind it', 'One-off tasks from plain-English instructions, done in your systems', 'Repeating tasks (Assigned Work) on a button or a schedule', 'Schedulers for jobs and bots: daily, weekly or monthly', 'Desktop agent: works with files on your PC, websites in its own browser and systems without an API', 'Reads, edits and creates files on your PC, including Word, Excel and PowerPoint documents', 'Works in websites through its own browser using your signed-in sessions: research, forms, data extraction', 'Permission levels: ask before every action, approve a kind of action once, or run freely', 'AI agent for business automation and workflow automation, no flows to build', 'Connects to Salesforce, ERPNext and other business systems', 'Specialised bots: research bot with her own browser, Leo lead generation bot (rolling out), and your own bots', 'Buy a business phone number inside the app, from $3 a month (United States)', 'Calls to many countries, respecting local calling hours', 'Auto-dialer down a whole call list, with notes, outcomes and recordings', 'Sales reports per person and per day', 'Custom CRM built your way: ask Ekko for any CRM you want, with your own fields, stages, views and dashboards, or start from Excel, CSV or a template', 'CRM dashboards built by AI from a sentence', 'Team chat with files and one-to-one voice calls', 'Screen sharing: share, see a colleague’s screen, or ask for control', 'Team storage (Ekko Space) with sharing, Trash and activity history', 'Email drafts you approve, inbox, sent, calendar and meeting invitations', 'Kanban boards and organisation management', 'Commands from Slack', 'Approval before sending, paying or deleting', 'AI on prepaid points you recharge any time; AI use falls as jobs repeat', 'Customised automation built by our team on the client’s own servers, with full client control (no app install needed)', 'Available on the Microsoft Store; free trial for 1 week for new accounts, then Pay as you go or a monthly plan']
  },
  title: 'Ekko — office and back-office automation, CRM and calls for Windows | Weybig',
  description: 'Ekko by Weybig automates office and back-office work without hiring a freelancer: it builds the automation and helps repair it when something changes. With CRM, business phone, team chat and storage. On the Microsoft Store for Windows.',
  h1: 'Ekko — an AI employee and team workspace for your business',
  blurb: 'Ekko by Weybig is an AI employee, an AI agent for business automation and workflow automation with no flows to build, and a team workspace for small and mid-sized businesses, available now as a Windows app on the Microsoft Store (https://apps.microsoft.com/detail/9NP7KWFQDHFR). It automates office and back-office work such as data entry, orders, reports, reminders and follow-ups, without hiring a freelancer: you describe the job, Ekko builds the automation, and when something changes Ekko helps repair it, with the Weybig support team behind it. Ekko does one-off tasks the moment you ask and repeating tasks every day, week or month on its own. Because it is a desktop app, it works with files on your PC, works in websites through its own browser, connects to business systems such as Salesforce and ERPNext, and does the clicking and typing for you. Specialised bots include a research bot with her own web browser and Leo, a lead generation bot (rolling out); you can build your own bots. For the team: a custom CRM built your way - ask Ekko for any CRM you want, with your own fields, stages, views and AI-built dashboards, or start from Excel, CSV or a template; buy a business phone number in the app (from $3 a month in the United States) and call customers in many countries, one at a time or with the auto-dialer, every call logged and recorded, with sales reports; team chat with one-to-one voice calls and screen sharing; team storage (Ekko Space); email drafts you approve, inbox, calendar, Kanban and Org. New accounts can start with a free trial for 1 week (with limits, subject to approval; it can be extended by writing to contact@weybig.com). Prices: Ekko Automation per company — Pay as you go $5 for a 30-hour pack (5 jobs at once, valid 2 weeks), Starter $20 a month (5 jobs at once, 200 hours), Business $50 (10 jobs, 400 hours), Growth $150 (20 jobs, no hour limit). Ekko Team — $12 per person, or per company Starter $39 (up to 5 people), Business $84 (up to 20), Growth $124 (up to 50), each with one phone number. AI is separate on prepaid points you recharge any time; phone numbers, call rates and calling charges are separate on a prepaid phone balance. The more you automate, the less AI your repeating jobs use. For clients who do not want to install an app, the Weybig team builds customised automation on the client’s own servers, and the client keeps full control.',
  faq: [['What is Ekko?', 'Ekko by Weybig is an AI employee and team workspace for small and mid-sized businesses, in one Windows app. It does one-off tasks when you ask and repeating tasks on a schedule, and gives your team a CRM, a business phone with auto-dialer, team chat with voice calls, team storage, email and calendar.'], ['Can Ekko automate office and back-office work?', 'Yes. Ekko automates everyday office work such as data entry, orders, reports, reminders, follow-ups and moving data between your systems. Describe the job in plain words; Ekko works out the steps and shows you what it will change.'], ['Do I need to hire a freelancer to build my automation?', 'No. You describe the job and Ekko builds the automation itself, so there is nobody to find, brief and wait for.'], ['What happens when an automation breaks?', 'If a job stops working because a website or system changed, Ekko helps repair it and shows you what changed. If you still need help, the Weybig support team steps in: contact@weybig.com.'], ['Where can I download Ekko?', 'Ekko is available now on the Microsoft Store for Windows 10 and 11: https://apps.microsoft.com/detail/9NP7KWFQDHFR. New accounts can start with a free trial for 1 week, then Pay as you go or a monthly plan.'], ['Does Ekko have a free trial?', 'Yes. New accounts can use Ekko free for 1 week, with limits on running hours, searches and AI points. It is subject to our approval; to extend it, write to contact@weybig.com. Phone numbers and calls are not included. After that, choose Pay as you go or a monthly plan; nothing is charged by itself.'], ['Does Ekko do one-off tasks or repeating tasks?', 'Both. Ask once in plain words and Ekko does it now; or hand a job over (Assigned Work) and Ekko runs it on a button or on your schedule, every day, week or month.'], ['Why is Ekko a desktop app?', 'Because a desktop agent can work where your work is: it picks up files on your PC, works in websites through its own browser and in your business systems, and does the clicking and typing for you, so you do not move data between apps by hand. Your CRM, calls, team files and jobs are kept in the cloud, in your business’s own private workspace.'], ['What does Ekko do for sales?', 'You ask Ekko for your own custom CRM, built however you want it: your own fields, stages, views and AI-built dashboards, or start from your own Excel or CSV file or a ready template. You buy a business phone number inside Ekko, call customers in many countries one at a time or with the auto-dialer, and every call is logged with notes, outcome and recording. Sales reports show every call per person and per day. Leo, the lead generation bot, is rolling out to find companies and contacts for any industry and area.'], ['What bots does Ekko have?', 'A research bot with her own web browser that reads websites and brings back the details as a spreadsheet; Leo, the lead generation bot (rolling out); and any bots you build yourself, each with its own instructions, mentioned with @name in the group chat and runnable on a schedule.'], ['Do I need my own AI key to use Ekko?', 'No. AI comes with Ekko through Recharge points that you top up any time, at low rates.'], ['Is Ekko only for one person?', 'No. Ekko works for a team of 1, 2, 5, 10 or 20 people and more: a company admin, team members, a shared CRM, team chat with voice calls, shared storage and approvals.'], ['Does Ekko slow down my PC?', 'No. Ekko\'s work runs on its own cloud computer, so your PC stays free for you. Every job is checked before it is marked done, and sending, paying and deleting wait for a person\'s yes.'], ['How is Ekko different from other automation tools?', 'You give Ekko one command in plain words; there are no flows to draw, no steps to wire together and no setup screens. Ekko works out the steps across your systems, shows you what it will change, and once it works it runs again on a button or a schedule. Because it is a desktop agent it also works with files on your PC and in websites that have no API, which most automation tools cannot reach. And it comes with its own CRM, business phone with auto-dialer, team chat with voice calls, team storage and approvals in the same app, so you do not stitch several products together. The more you automate, the less AI your repeating jobs use.'], ['Which systems does Ekko work with?', 'Ekko’s own CRM, email, calendar, phone and Slack, and business systems such as Salesforce and ERPNext. Where a system has no API, Ekko can work through its website the way a person would.'], ['How much does Ekko cost?', 'Ekko Automation and Ekko Team are priced separately. Automation per company: Pay as you go $5 for 30 hours (5 jobs at once, valid 2 weeks), Starter $20 a month (5 jobs at once, 200 hours), Business $50 (10 jobs, 400 hours), Growth $150 (20 jobs, no hour limit). Team: $12 per person, or per company Starter $39 (up to 5 people), Business $84 (up to 20), Growth $124 (up to 50), each with one phone number. Prices in US dollars, before taxes.'], ['Are AI and phone calls included?', 'No, both are separate so you pay only for what you use. AI runs on prepaid AI points you recharge whenever you want, at low rates. Phone numbers, call rates and calling charges come from a separate prepaid phone balance; a United States number is $3 a month, and other countries are priced by country in the app.'], ['Will my AI costs go down?', 'Yes, with use. The more you automate, the less AI your repeating jobs use, so routine work gets cheaper to run as it repeats.'], ['What happens when my automation hours run out?', 'Running hours count only while automation work runs. On Pay as you go you buy another $5 pack; on Starter or Business you add hours or move up a plan. CRM, calls, chat, email, calendar and storage never use automation hours.'], ['Can you build automation on our own servers, without installing an app?', 'Yes. Our team builds customised automation for you on your own servers, and you keep full control of it. We also offer customised options for the Ekko app itself. Write to contact@weybig.com.'], ['Who approves what Ekko does?', 'You do. Sending, paying and deleting always wait for a person’s yes, and every run reports what was done, what was not and why.'], ['How do Ekko updates work?', 'Ekko updates come through the Microsoft Store. Microsoft reviews every update first, which usually takes 1 to 3 days and sometimes longer. If a problem needs a new version of the app, the affected feature may be unavailable until Microsoft approves the update. Problems on our own servers do not need that review.']],
  priority: '0.8'
}, {
  path: '/scouter',
  share: 'scouter',
  app: {
    name: 'Scouter',
    category: 'SportsApplication'
  },
  title: 'Scouter for smart glasses — AI shot coach for snooker, pool & cue sports | Join the waitlist',
  description: 'Scouter for smart glasses: wear them, play, and see the easiest shot and how to aim it, in your view. In development. Join the waitlist for early access, launch offers, contests and events.',
  h1: 'Scouter — know where to aim, right in your glasses',
  blurb: 'Scouter is an AI shot coach for snooker, pool and other cue sports, made for smart glasses. You wear the glasses and play: Scouter shows the easiest pot first, and how to aim it, in your view, while both hands stay on the cue. It is in development; the phone version is only a prototype. Join the waitlist for early access, founding-member offers, contests and events.',
  priority: '0.8'
}, {
  path: '/scouter/game',
  share: 'scouter',
  title: 'Scouter games — free snooker & pool games, weekly prizes | Weybig',
  description: 'Free snooker and pool games from Scouter: Pot Rush 3D (snooker and pool, race the ghosts or a friend) and the weekly Pot Challenge, where the top 3 win Scouter goodies. No purchase needed.',
  h1: 'Scouter Pot Challenge',
  blurb: 'Ten tables, one week, the same tables for everyone. Pot the ringed ball, build streaks and use the Scouter Lens to see the full line. Free to play; the top 3 each week win Scouter goodies.',
  priority: '0.6'
}, {
  path: '/download-weybig-l',
  share: 'weybig-l',
  title: 'Download weybig L — AI legal help app for India (Android)',
  description: 'Download weybig L for Android — an AI legal aid for India: civil, family and matrimonial, business, and property matters. Understand your issue, find relevant case law, and draft documents.',
  h1: 'Download weybig L for Android',
  blurb: 'weybig L is an AI legal aid for India. Understand a civil, family, business or property matter in plain language, look up a case by CNR number, find relevant judgments, and draft documents.',
  priority: '0.8'
}, {
  path: '/try',
  share: 'weybig-l',
  title: 'weybig L — AI legal help chat for India | Try free',
  description: 'Chat with weybig L, an AI legal assistant for India — civil, family, matrimonial, property and business matters. Understand your issue, find relevant case law, and draft documents. Try it free.',
  h1: 'weybig L — AI legal help chat for India',
  blurb: 'Chat with an AI legal assistant about civil, family, matrimonial, property and business matters in India. Understand your issue in plain language, find relevant case law, and draft documents — free to try.',
  priority: '0.9'
}, {
  path: '/about',
  share: 'home',
  title: 'About Us — Weybig',
  description: 'Weybig builds a family of smart, affordable software tools for the people who do essential work.',
  h1: 'About Weybig',
  blurb: 'Weybig builds a family of smart, affordable software tools, starting with Vexel T for teachers and weybig L for legal help.',
  priority: '0.5'
}, {
  path: '/beta',
  title: 'Beta — Weybig',
  description: 'Beta testing for Vexel T is now closed. We will announce future beta programs for other Weybig products here.',
  h1: 'Beta programs',
  blurb: 'Beta testing for Vexel T is closed. Future beta programs for other Weybig products are announced here.',
  priority: '0.4'
}, {
  path: '/terms',
  title: 'Terms of Service — Weybig',
  description: 'Terms of Service for Weybig products and services.',
  h1: 'Terms of Service',
  blurb: 'The terms that govern your use of the Weybig website and our products and services.',
  priority: '0.3'
}, {
  path: '/privacy',
  title: 'Privacy Policy — Weybig',
  description: 'Privacy Policy for Weybig products and services.',
  h1: 'Privacy Policy',
  blurb: 'How Weybig collects, uses and protects your information, under India’s Digital Personal Data Protection Act, 2023.',
  priority: '0.3'
}, {
  path: '/refund-cancellation',
  title: 'Refund & Cancellation Policy — Weybig',
  description: 'Refund and Cancellation Policy for Weybig products and services.',
  h1: 'Refund & Cancellation Policy',
  blurb: 'How refunds, cancellations and payment issues are handled for Weybig products and services.',
  priority: '0.3'
}, {
  path: '/shipping-delivery',
  title: 'Shipping & Delivery Policy — Weybig',
  description: 'How Weybig digital products and services are delivered. Nothing is shipped physically.',
  h1: 'Shipping & Delivery Policy',
  blurb: 'Weybig sells digital products and services. Access is delivered online by download, sign-in or email, usually within minutes of payment.',
  priority: '0.3'
}, {
  path: '/join/handy',
  title: 'Handy — your phone, your command | Join the waitlist',
  description: 'Handy is a phone assistant from Weybig: AI bots that do the tapping for you. Join the free waitlist for early access.',
  h1: 'Handy — your phone, your command',
  blurb: 'Handy is a phone assistant from Weybig: create and control AI bots that open apps, automate routines, set reminders and sort files for you. Join the free waitlist for early access.',
  share: 'handy',
  app: {
    name: 'Handy',
    category: 'UtilitiesApplication',
    os: 'Android'
  },
  priority: '0.6'
}, {
  path: '/events',
  share: 'events',
  title: 'Events — hackathon, marketing competition and The 6 or 7 Race | Weybig',
  description: 'Register for the Weybig Hackathon, the Weybig Marketing Competition or The 6 or 7 Race. Free entry, on your own or as a team of up to 4. Prizes and a certificate for everyone.',
  h1: 'Weybig events',
  blurb: 'Three events are open for registration: the Weybig Hackathon, the Weybig Marketing Competition and The 6 or 7 Race. Open to students, freshers, graduates and working people. Free entry, and a certificate for everyone who takes part. Dates will be announced soon.',
  priority: '0.7'
}, {
  path: '/hackathon',
  share: 'hackathon',
  title: 'Weybig Hackathon — ₹10,000 prize pool, free entry | Register',
  description: 'Build something real with AI, on your own or as a team of up to 4. ₹10,000 prize pool, free entry and a certificate for everyone. Registrations are open.',
  h1: 'Weybig Hackathon',
  blurb: 'Build something real with AI on the Weybig platform, on your own or as a team of up to 4. The prize pool is ₹10,000 in total, shared among the winners by their ranking. Open to students, freshers, graduates and working people. Free entry, and a certificate for everyone who takes part. The date will be announced soon.',
  priority: '0.7'
}, {
  path: '/marketing-competition',
  share: 'marketing',
  title: 'Weybig Marketing Competition — ₹10,000 prize pool, free entry | Register',
  description: 'Plan, pitch and run a campaign with Weybig tools, on your own or as a team of up to 4. ₹10,000 prize pool, free entry and a certificate for everyone. Registrations are open.',
  h1: 'Weybig Marketing Competition',
  blurb: 'Plan, pitch and run a campaign with Weybig tools, on your own or as a team of up to 4. The prize pool is ₹10,000 in total, shared among the winners by their ranking. Open to students, freshers, graduates and working people. Free entry, and a certificate for everyone who takes part. The date will be announced soon.',
  priority: '0.7'
}, {
  path: '/6-or-7-race',
  share: 'race',
  title: 'The 6 or 7 Race — chase the clues, win cash | Weybig',
  description: 'Log off, go outside and chase the clues with your friends. Cash prizes from ₹500 to ₹2,000, free entry, solo or squads of up to 4. Registrations are open.',
  h1: 'The 6 or 7 Race',
  blurb: 'Log off, go outside and chase the clues with your friends, solo or in a squad of up to 4. Cash prizes from ₹500 to ₹2,000 for the winners. Open to students, freshers, graduates and working people. Free entry, and a certificate for everyone who takes part. The date and place will be announced soon.',
  priority: '0.7'
}, {
  path: '/get-key',
  title: 'Get your key — Weybig',
  description: 'Get a free weybig key by email and activate your weybig app.',
  h1: 'Get your key',
  blurb: 'Request a free weybig key by email to activate your app.',
  indexable: false
}];
export const INDEXABLE = ROUTES.filter(r => r.indexable !== false);
