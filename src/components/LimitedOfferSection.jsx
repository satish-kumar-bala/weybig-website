import React from 'react';
import { motion } from 'framer-motion';
import LimitedOfferForm from '@/components/LimitedOfferForm.jsx';
import { Tag } from 'lucide-react';
function LimitedOfferSection() {
  return <section className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto bg-muted rounded-3xl p-8 md:p-12 shadow-sm border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }}>
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full mb-6">
                <Tag className="w-4 h-4" />
                <span className="text-sm font-semibold tracking-wide uppercase">Early Bird Offer</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight text-balance">
                Get Vexel T at ₹799 — limited offer
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Enter your details and we will send you the offer code and notify you on launch day. Secure your early adopter pricing before it's gone.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm font-medium text-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                  Save over 50% off retail price
                </li>
                <li className="flex items-center text-sm font-medium text-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                  Priority support during setup
                </li>
                <li className="flex items-center text-sm font-medium text-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                  Lifetime access to early adopter perks
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: 0.1
          }} className="bg-card p-6 md:p-8 rounded-2xl shadow-lg border border-border/50">
              <LimitedOfferForm />
            </motion.div>

          </div>
        </div>
      </div>
    </section>;
}
export default LimitedOfferSection;
