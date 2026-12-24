import React from 'react';
import { Helmet } from 'react-helmet';
import Legal from '@/components/wb/Legal.jsx';
function PrivacyPage() {
  return <>
      <Helmet>
        <title>Privacy Policy - Weybig</title>
        <meta name="description" content="Privacy Policy for Weybig products and services." />
      </Helmet>

      {}
      <Legal title="Privacy Policy" updated="Last updated: 23 December 2026" lede="How Weybig collects, uses and protects your information.">

            <div className="space-y-8 text-sm leading-7 text-muted-foreground">
              <section>
                <p>
                  This Privacy Policy explains how Weybig ("we", "us", "our") collects, uses, and protects your information
                  when you use our website and our products and services, including those we may offer in the future.
                  Because our products differ, the specific information collected depends on the product and the features you
                  use &mdash; some products run entirely on your device, while others use cloud services. By using our services,
                  you agree to the practices described here. We operate from India and comply with India's Digital Personal Data
                  Protection Act, 2023.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">1. Information We Collect</h2>
                <p>Information you provide:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Name and email address when you sign up for beta access or contact us.</li>
                  <li>Operating system and device details you submit.</li>
                  <li>Payment information when you purchase, processed by our payment partner.</li>
                </ul>
                <p className="mt-3">Information collected automatically:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>IP address and approximate location derived from it.</li>
                  <li>A device or machine identifier used to verify your licence and prevent unauthorised sharing.</li>
                  <li>Usage data such as features used and basic diagnostic logs.</li>
                </ul>
                <p className="mt-3">Content you upload:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Documents, images, videos, audio recordings, screen captures, questions you ask, and other material you provide so that a product can perform the task you requested.</li>
                  <li>If you report an issue, the files and diagnostic details you choose to include.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">2. How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-1">
                  <li>To provide, operate, and improve our products.</li>
                  <li>To verify access, manage licences, and prevent fraud or account sharing.</li>
                  <li>To process payments and provide support.</li>
                  <li>To investigate and resolve issues you report.</li>
                  <li>To communicate with you about your account, updates, and beta programs.</li>
                  <li>To understand where users are located and improve the service for them.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">3. Other People's Data, Including Children's</h2>
                <p>
                  Some of our products are used to work on material that belongs to or describes other people. When you
                  provide content that contains another person's personal information, including that of a child under 18,
                  you confirm that you are authorised to do so and that you have obtained any consent required under
                  applicable law. You remain responsible for the lawful handling of that data.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">4. AI Processing and Third Parties</h2>
                <p>
                  To deliver our features, content you provide may be processed by third-party AI and infrastructure providers,
                  which may store and process data outside India. These may include AI model providers, speech-to-text services,
                  cloud hosting and storage providers, our website platform, and our payment processor. We share only what is
                  necessary to provide the service. We do not sell your personal data.
                </p>
                <p className="mt-3">
                  We do not name a particular provider or model here because they change. We may add, replace, or stop
                  using any third-party provider, AI model, or service at any time &mdash; for reasons of cost, quality,
                  availability, security, or legal compliance &mdash; and this policy continues to describe how your
                  information is handled when we do. Any replacement is held to the same standard: it receives only what
                  is necessary to provide the service, and we do not sell your personal data.
                </p>
                <p className="mt-3">
                  For some products you provide your own AI provider key. In that case your content is
                  sent directly from your device to that provider under your own account and their privacy policy, and we do
                  not receive or store it. This does not apply to Ekko, where AI is included.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">5. Data Retention</h2>
                <p>
                  We keep account and signup information for as long as needed to provide our services and meet legal
                  obligations. Content you provide is processed in real time to generate results and is deleted from our
                  systems immediately after processing during normal use. Where a product keeps a history of your activity
                  so you can return to it, that history is described in the product itself. Ekko keeps records for longer, as
                  described in its own section below.
                </p>
                <p className="mt-3">
                  If you use cloud-based AI features, your content is sent to third-party AI providers under their own
                  policies. If you use on-device AI, your content stays on your computer. If you report an issue and include
                  files, that content is retained only as long as needed to investigate and resolve the issue.
                </p>
                <p className="mt-3">You may request deletion of your account data at any time.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">6. Data Security</h2>
                <p>
                  We use reasonable technical and organisational measures to protect your information. However, no method of
                  transmission or storage is completely secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">7. Your Rights</h2>
                <p>
                  Under the DPDP Act, 2023, you have the right to access, correct, and request deletion of your personal
                  data, and to withdraw consent. To exercise these rights, contact us at the address below.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">8. Cookies and Local Storage</h2>
                <p>
                  Our website and app use cookies and local storage to remember your preferences and keep you signed in. You
                  can control cookies through your browser settings.
                </p>
                <p className="mt-2">
                  Visitor counts: when you open a page on weybig.com, we count the visit together with the page, the link or
                  ad you came from, your country (worked out from your device's time zone), and whether you use a phone or a
                  computer. We store only these counts. We do not store your IP address, your name or email for this, and we
                  do not use a cookie or any id to recognise you.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">9. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. The updated version will be posted on this page with a
                  revised last updated date.
                </p>
              </section>

              <section className="border border-border rounded-lg p-6 bg-muted/30">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Ekko — Windows app and team workspace
                </h2>
                <p>
                  Ekko is a Windows app that does computer work on your instructions and gives your team a shared
                  workspace. Part of it runs on your computer and part of it runs on our cloud servers.
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-3">
                  <li>
                    <strong className="text-foreground">Files on your computer stay there</strong>{' '}
                    unless a task needs them. When you ask Ekko to work with a file, a web page or a business system, the
                    content needed for that task is sent to our servers and to the AI provider that processes it.
                  </li>
                  <li>
                    <strong className="text-foreground">AI is included.</strong> You do not need your own AI account or key. Your
                    instructions and the content a task needs go through our servers to third-party AI providers. Records of
                    the work Ekko did (each job, its result and any error) are kept so that you can review it and we can fix
                    problems. They are deleted automatically after 90 days, and backup copies within a further 30 days.
                  </li>
                  <li>
                    <strong className="text-foreground">Step-by-step records only with your agreement.</strong> Normally we
                    do not record each step of your jobs. If you report a problem, we may ask whether we can keep a
                    detailed record of each step of your jobs for a limited time to find it. We switch this on only for your
                    account and only after you agree, and switch it off again when the problem is found. These records have
                    passwords and keys removed, are kept on our cloud servers, and are deleted automatically after 90 days.
                  </li>
                  <li>
                    <strong className="text-foreground">What you keep in Ekko is stored in our cloud.</strong> This includes your
                    CRM, call lists and notes, team messages, team storage, calendar, boards and saved jobs. We store it so
                    your team can use it, and the people your organisation allows can see it.
                  </li>
                  <li>
                    <strong className="text-foreground">Phone calls.</strong> Calls are carried by telephone providers, who receive
                    the numbers and the call itself. If recording is on, recordings are stored in our cloud for up to 365
                    days. Where the law requires it, you must tell the other person that the call is recorded.
                  </li>
                  <li>
                    <strong className="text-foreground">Ekko acts through your own accounts.</strong> When it uses a website, sends
                    email or works in a business system, it does so as you. Your sign-ins to websites stay in
                    Ekko's browser on your computer. The sign-in details you give Ekko for email and business systems are
                    stored in encrypted form, on your computer or, where our cloud does the work, on our servers.
                  </li>
                  <li>
                    <strong className="text-foreground">Account and device information.</strong> We receive your account, plan and usage
                    information, and a device identifier used to check your access and prevent unauthorised sharing.
                  </li>
                </ul>
              </section>

              <section className="border border-border rounded-lg p-6 bg-muted/30">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Handy — Android app and the Handy plugin
                </h2>
                <p>
                  Handy is an Android app that does work on your phone for you, with bots you set up. Where the AI runs
                  depends on the choice you make for each bot.
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-3">
                  <li>
                    <strong className="text-foreground">Reading the screen.</strong>{' '}
                    Handy uses Android's Accessibility service to read what is on the screen and to tap and type, only to
                    do the tasks you or your bots start. Your recordings (Record &amp; play) and your bots and their chats
                    are kept on your phone.
                  </li>
                  <li>
                    <strong className="text-foreground">"On this phone" AI.</strong>{' '}
                    Bots set to use the phone's own AI work entirely on the phone. Nothing they read leaves the phone.
                  </li>
                  <li>
                    <strong className="text-foreground">"My AI subscription" and the Handy plugin.</strong>{' '}
                    If you connect Handy to your own AI tool on your computer (such as Claude Code or Codex, with the
                    Handy plugin), the task and the screen text it needs go from your phone to your computer. On the same
                    Wi-Fi they go directly. Otherwise they pass through our small link server, which only passes messages
                    between your phone and your computer and keeps none of their content. To keep the link working it
                    stores a random link ID, a scrambled form of the phone's secret and connection times (connections for
                    up to 3 hours, the link for up to 90 days after it was last used). Your AI tool's maker processes the
                    content under its own terms and your own plan.
                  </li>
                  <li>
                    <strong className="text-foreground">Cloud AI (paid with points).</strong>{' '}
                    For bots that use our cloud AI, your instruction and what is on the screen are sent to our servers and
                    to the third-party AI providers that process them. We keep a record of each step so we can fix
                    problems: the full step for 7 days and a short summary for 14 days, after which they are deleted
                    automatically.
                  </li>
                  <li>
                    <strong className="text-foreground">Account and points.</strong>{' '}
                    For the cloud AI we keep your email address, your signed-in devices and your points history, so your
                    balance and purchases are correct. Payments are handled by our payment provider; we do not see or
                    store your card details.
                  </li>
                  <li>
                    <strong className="text-foreground">Handy never sends, pays, buys or deletes on its own.</strong>{' '}
                    Messages are put in Drafts or shown to you first, unless you choose "Approve for me" for a bot.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">10. Contact Us</h2>
                <p>If you have questions about this Privacy Policy or your data, contact us at contact@weybig.com.</p>
              </section>
            </div>

      </Legal>
    </>;
}
export default PrivacyPage;
