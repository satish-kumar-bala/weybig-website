const POCKETBASE_API_URL = '/hcgi/platform';
const RAZORPAY_CHECKOUT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
function getPublicKey() {
  const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
  if (!keyId) {
    throw new Error('Missing VITE_RAZORPAY_KEY_ID in the frontend environment.');
  }
  return keyId;
}
function getApiUrl(path) {
  return `${POCKETBASE_API_URL}${path}`;
}
async function ensureCheckoutLoaded() {
  if (window.Razorpay) {
    return;
  }
  const existingScript = document.querySelector(`script[src="${RAZORPAY_CHECKOUT_URL}"]`);
  if (existingScript) {
    await new Promise((resolve, reject) => {
      existingScript.addEventListener('load', resolve, {
        once: true
      });
      existingScript.addEventListener('error', () => reject(new Error('Failed to load Razorpay checkout.')), {
        once: true
      });
    });
    return;
  }
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = RAZORPAY_CHECKOUT_URL;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load Razorpay checkout.'));
    document.body.appendChild(script);
  });
}
async function parseJsonResponse(response) {
  let payload = {};
  try {
    payload = await response.json();
  } catch {
    payload = {};
  }
  if (!response.ok) {
    throw new Error(payload?.message || payload?.data?.message || 'Request failed.');
  }
  return payload;
}
async function createOrder({
  amountPaise,
  currency = 'INR',
  receipt
}) {
  const response = await fetch(getApiUrl('/api/razorpay/create-order'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency,
      receipt
    })
  });
  return parseJsonResponse(response);
}
async function verifyPayment(paymentPayload) {
  const response = await fetch(getApiUrl('/api/razorpay/verify-payment'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(paymentPayload)
  });
  return parseJsonResponse(response);
}
async function openRazorpayCheckout({
  amountPaise,
  productName,
  description,
  receipt,
  onStatusChange
}) {
  if (!Number.isInteger(amountPaise) || amountPaise < 100) {
    throw new Error('Amount must be at least 100 paise.');
  }
  onStatusChange?.({
    type: 'pending',
    message: 'Preparing secure checkout...'
  });
  await ensureCheckoutLoaded();
  const order = await createOrder({
    amountPaise,
    currency: 'INR',
    receipt
  });
  return new Promise((resolve, reject) => {
    let settled = false;
    const finalizeResolve = value => {
      if (!settled) {
        settled = true;
        resolve(value);
      }
    };
    const finalizeReject = error => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    };
    const razorpay = new window.Razorpay({
      key: getPublicKey(),
      amount: order.amount,
      currency: order.currency,
      name: 'Weybig',
      description: description || productName,
      order_id: order.order_id,
      handler: async paymentResponse => {
        try {
          onStatusChange?.({
            type: 'pending',
            message: 'Verifying payment...'
          });
          const verified = await verifyPayment(paymentResponse);
          onStatusChange?.({
            type: 'success',
            message: 'Payment verified successfully.'
          });
          finalizeResolve(verified);
        } catch (error) {
          onStatusChange?.({
            type: 'error',
            message: error.message || 'Payment verification failed.'
          });
          finalizeReject(error);
        }
      },
      modal: {
        ondismiss: () => {
          onStatusChange?.({
            type: 'error',
            message: 'Checkout closed before payment was completed.'
          });
          finalizeReject(new Error('Checkout closed before payment was completed.'));
        }
      },
      theme: {
        color: '#06b6d4'
      }
    });
    razorpay.on('payment.failed', event => {
      const reason = event?.error?.description || event?.error?.reason || 'Payment failed.';
      onStatusChange?.({
        type: 'error',
        message: reason
      });
      finalizeReject(new Error(reason));
    });
    razorpay.open();
  });
}
export { openRazorpayCheckout };
