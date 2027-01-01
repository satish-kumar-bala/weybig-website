import React from 'react';
import { Helmet } from 'react-helmet';
import Legal from '@/components/wb/Legal.jsx';
function ShippingDeliveryPage() {
  return <>
      <Helmet>
        <title>Shipping &amp; Delivery Policy - Weybig</title>
        <meta name="description" content="How Weybig digital products and services are delivered. Nothing is shipped physically." />
      </Helmet>
      <Legal title="Shipping &amp; Delivery Policy" updated="Last updated: 1 January 2027" lede="How you receive Weybig products after you pay.">
            <div className="space-y-8 text-sm leading-7 text-muted-foreground">
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">1. Digital Products Only</h2>
                <p>
                  Weybig sells digital products and services. Nothing is shipped physically, and no shipping charges
                  apply.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">2. How You Receive Access</h2>
                <p>
                  Access is delivered online: by download from our website or the Microsoft Store, by signing in to
                  your account, or by email to the address you gave us. This usually happens within minutes of a
                  successful payment, and at most within 24 hours.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">3. Pre-orders</h2>
                <p>
                  A pre-order is delivered as the perks described when you bought it, once the product launches. We
                  email you when it does. Refunds for pre-orders are covered in our Refund &amp; Cancellation Policy.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">4. Customers Outside India</h2>
                <p>
                  Delivery is the same wherever you are: online, by download, sign-in or email.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">5. If You Have Not Received Access</h2>
                <p>
                  If you have paid but have not received access within 24 hours, contact us at contact@weybig.com with
                  your registered email address and payment reference, and we will sort it out.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-2">6. Physical Products</h2>
                <p>
                  If Weybig ever sells a physical product, its shipping and delivery terms will be shown clearly at the
                  time of purchase.
                </p>
              </section>
            </div>
      </Legal>
    </>;
}
export default ShippingDeliveryPage;
