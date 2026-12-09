import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return res.status(500).json({ error: 'Stripe secret key is not configured' });
  }

  try {
    const { amount, currency = 'cad', metadata = {} } = req.body || {};

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ error: 'Invalid payment amount' });
    }

    // Zero-decimal currencies like JPY do not multiply by 100
    const zeroDecimalCurrencies = ['jpy', 'krw', 'vnd'];
    const normalizedCurrency = String(currency).toLowerCase();
    const unitAmount = zeroDecimalCurrencies.includes(normalizedCurrency)
      ? Math.round(amount)
      : Math.round(amount * 100);

    const params = new URLSearchParams();
    params.append('amount', String(unitAmount));
    params.append('currency', normalizedCurrency);
    params.append('automatic_payment_methods[enabled]', 'true');

    Object.entries(metadata).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(`metadata[${key}]`, String(value));
      }
    });

    const stripeRes = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const data = await stripeRes.json();

    if (!stripeRes.ok) {
      return res.status(stripeRes.status).json({
        error: data?.error?.message || 'Failed to create Stripe PaymentIntent',
      });
    }

    return res.status(200).json({
      clientSecret: data.client_secret,
      paymentIntentId: data.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
}
