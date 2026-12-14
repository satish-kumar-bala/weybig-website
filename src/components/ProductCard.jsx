import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { openRazorpayCheckout } from '@/lib/razorpayCheckout.js';
function demoEmbed(url) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  if (yt) return {
    type: 'iframe',
    src: `https://www.youtube.com/embed/${yt[1]}`
  };
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return {
    type: 'iframe',
    src: `https://player.vimeo.com/video/${vimeo[1]}`
  };
  return {
    type: 'video',
    src: url
  };
}
function ProductCard({
  product,
  index
}) {
  const [checkoutState, setCheckoutState] = useState({
    type: '',
    message: ''
  });
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoState, setPromoState] = useState({
    type: '',
    message: ''
  });
  const [showDemo, setShowDemo] = useState(false);
  const [demoIdx, setDemoIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const videos = (product.demoVideos && product.demoVideos.length ? product.demoVideos : product.demoVideo ? [{
    label: 'Demo',
    src: product.demoVideo
  }] : []).map(v => ({
    label: v.label,
    ...demoEmbed(v.src)
  }));
  const demo = videos[demoIdx] || null;
  const shots = product.screenshots || [];
  const applyPromo = () => {
    const entered = promoInput.trim().toUpperCase();
    if (!entered) {
      setPromoState({
        type: '',
        message: ''
      });
      return;
    }
    if (product.promo && entered === product.promo.code.toUpperCase()) {
      setPromoState({
        type: 'success',
        message: product.promo.successMessage
      });
    } else {
      setPromoState({
        type: 'info',
        message: product.promo?.invalidMessage || 'That code isn’t recognised — but no worries, it’s free to download right now.'
      });
    }
  };
  const receipt = useMemo(() => {
    const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `${slug || 'product'}-${Date.now()}`;
  }, [product.name]);
  const handlePurchase = async () => {
    if (product.purchaseUrl) {
      window.open(product.purchaseUrl, product.purchaseTarget || '_self', 'noopener,noreferrer');
      return;
    }
    if (!product.payment) {
      setCheckoutState({
        type: 'error',
        message: 'This product is not available for purchase yet.'
      });
      return;
    }
    setIsProcessingPayment(true);
    setCheckoutState({
      type: '',
      message: ''
    });
    try {
      await openRazorpayCheckout({
        amountPaise: product.payment.amountPaise,
        productName: product.name,
        description: product.payment.description || product.description,
        receipt,
        onStatusChange: setCheckoutState
      });
    } catch (error) {
      if (!error?.message) {
        setCheckoutState({
          type: 'error',
          message: 'Something went wrong while starting the payment.'
        });
      }
    } finally {
      setIsProcessingPayment(false);
    }
  };
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5,
    delay: index * 0.1
  }}>
      <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <Badge variant="secondary" className="text-xs font-medium">
              {product.category}
            </Badge>
            {product.maturity && <Badge variant="outline" className="text-xs font-medium text-primary border-primary/30">
                {product.maturity}
              </Badge>}
            {product.popular && <Badge className="bg-accent text-accent-foreground">Popular</Badge>}
          </div>
          <CardTitle className="text-2xl font-bold">{product.name}</CardTitle>
          <CardDescription className="text-base leading-relaxed mt-2">
            {product.description}
          </CardDescription>
          {product.statusNote && <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {product.statusNote}
            </p>}
          {product.note && <p className="mt-3 text-sm font-bold text-amber-600 bg-amber-50 border border-amber-200 rounded-md px-3 py-2 leading-relaxed">
              {product.note}
            </p>}
        </CardHeader>

        <CardContent className="flex-grow">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Key Features
            </p>
            <ul className="space-y-2">
              {product.features.map((feature, idx) => <li key={idx} className="flex items-start space-x-2">
                  <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{feature}</span>
                </li>)}
            </ul>
          </div>

          {shots.length > 0 && <div className="mt-4">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Screenshots
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {shots.map((src, i) => <button key={i} type="button" onClick={() => setLightboxIndex(i)} className="flex-shrink-0 overflow-hidden rounded-md border border-border transition hover:opacity-80">
                    <img src={src} alt={`${product.name} screenshot ${i + 1}`} className="h-28 w-auto object-cover" loading="lazy" />
                  </button>)}
              </div>
            </div>}
        </CardContent>

        <CardFooter className="flex flex-col space-y-4 mt-auto">
          {product.trial ? <div className="w-full rounded-lg border border-border bg-muted/50 p-3">
              <p className="text-sm font-semibold text-foreground">
                {product.trial.days}-day free trial
              </p>
              <p className="text-sm text-muted-foreground">
                Then a one-time payment to keep using it:
              </p>
              <p className="mt-1 flex items-baseline gap-2 flex-wrap">
                <span className="text-3xl font-bold text-foreground">{product.trial.offer}</span>
                {product.trial.regular && <span className="text-lg text-muted-foreground line-through">{product.trial.regular}</span>}
                <span className="text-xs text-muted-foreground">one-time · launch offer</span>
              </p>
            </div> : product.pricing ? <div className="w-full">
              <p className="text-sm text-muted-foreground mb-1">Starting at</p>
              <p className="text-3xl font-bold text-foreground">{product.pricing}</p>
            </div> : product.pricingNote ? <p className="w-full text-sm text-muted-foreground">{product.pricingNote}</p> : null}
          {checkoutState.message && <p className={`w-full rounded-md border px-3 py-2 text-sm ${checkoutState.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : checkoutState.type === 'pending' ? 'border-sky-200 bg-sky-50 text-sky-700' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>
              {checkoutState.message}
            </p>}
          {videos.length > 0 && <Button variant="outline" className="w-full active:scale-[0.98]" onClick={() => setShowDemo(true)}>
              ▶ {videos.length > 1 ? 'Watch Demos' : 'Watch Demo'}
            </Button>}
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <Button className="flex-1 transition-all duration-200 active:scale-[0.98]" onClick={handlePurchase} disabled={isProcessingPayment || !product.payment && !product.purchaseUrl}>
              {isProcessingPayment ? 'Processing...' : product.purchaseLabel || 'Purchase'}
            </Button>
            <Button variant="outline" className="flex-1 transition-all duration-200 active:scale-[0.98]" asChild>
              <a href={product.learnMoreHref || '/products'}>
                Learn More
              </a>
            </Button>
          </div>

          {product.payProduct && <a href={`/pay?product=${product.payProduct}`} className="w-full text-center text-sm font-medium text-primary underline underline-offset-2">
              Trial over? Pay {product.trial?.offer || ''} to unlock →
            </a>}

          {product.promo && <div className="w-full pt-1">
              <p className="text-xs text-muted-foreground mb-1">Have a promo code? (optional)</p>
              <div className="flex gap-2">
                <input type="text" value={promoInput} onChange={e => setPromoInput(e.target.value)} onKeyDown={e => {
              if (e.key === 'Enter') applyPromo();
            }} placeholder="Enter code" className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                <Button variant="secondary" className="active:scale-[0.98]" onClick={applyPromo}>
                  Apply
                </Button>
              </div>
              {promoState.message && <p className={`mt-2 w-full rounded-md border px-3 py-2 text-sm ${promoState.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-sky-200 bg-sky-50 text-sky-700'}`}>
                  {promoState.message}
                </p>}
              <p className="mt-1 text-xs text-muted-foreground">
                No code needed — just click Download to get started.
              </p>
            </div>}
        </CardFooter>
      </Card>

      {showDemo && demo && createPortal(<div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4" onClick={() => setShowDemo(false)}>
          <div className="relative w-full max-w-3xl aspect-video overflow-hidden rounded-lg bg-black shadow-2xl" onClick={e => e.stopPropagation()}>
            <button className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-xl leading-none text-white hover:bg-black/80" onClick={() => setShowDemo(false)} aria-label="Close demo video">
              ×
            </button>
            {videos.length > 1 && <div className="absolute left-2 top-2 z-10 flex flex-wrap gap-1.5">
                {videos.map((v, i) => <button key={i} type="button" onClick={() => setDemoIdx(i)} className={`rounded-full px-2.5 py-1 text-xs ${i === demoIdx ? 'bg-white text-black font-semibold' : 'bg-black/60 text-white hover:bg-black/80'}`}>
                    {v.label}
                  </button>)}
              </div>}
            {demo.type === 'iframe' ? <iframe key={demoIdx} className="h-full w-full" src={demo.src} title={`${product.name} demo`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /> : <video key={demoIdx} className="h-full w-full" src={demo.src} controls autoPlay />}
          </div>
        </div>, document.body)}

      {lightboxIndex !== null && shots.length > 0 && createPortal(<div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4" onClick={() => setLightboxIndex(null)}>
          <button className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-2xl leading-none text-white hover:bg-black/80" onClick={() => setLightboxIndex(null)} aria-label="Close">
            ×
          </button>
          {shots.length > 1 && <button className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-3xl leading-none text-white hover:bg-black/80" onClick={e => {
        e.stopPropagation();
        setLightboxIndex((lightboxIndex - 1 + shots.length) % shots.length);
      }} aria-label="Previous">
              ‹
            </button>}
          <img src={shots[lightboxIndex]} alt={`${product.name} screenshot ${lightboxIndex + 1}`} className="max-h-[90vh] max-w-full rounded-lg object-contain" onClick={e => e.stopPropagation()} />
          {shots.length > 1 && <button className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-3xl leading-none text-white hover:bg-black/80" onClick={e => {
        e.stopPropagation();
        setLightboxIndex((lightboxIndex + 1) % shots.length);
      }} aria-label="Next">
              ›
            </button>}
        </div>, document.body)}
    </motion.div>;
}
export default ProductCard;
