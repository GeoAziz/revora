import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, CreditCard, Loader2, Lock, Package, ShieldCheck, Truck, X } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { SimulatedOrder, useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '';
const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;
const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID || '';

type PaymentProvider = 'stripe' | 'paypal';

interface StripeCardFormProps {
  amount: number;
  currencyCode: string;
  formattedAmount: string;
  customerName: string;
  email: string;
  onBack: () => void;
  onSuccess: (methodLabel: string) => void;
}

const StripeCardForm: React.FC<StripeCardFormProps> = ({
  amount,
  currencyCode,
  formattedAmount,
  customerName,
  email,
  onBack,
  onSuccess,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleStripeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    setProcessing(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          currency: currencyCode.toLowerCase(),
          metadata: { customerName, email },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.clientSecret) {
        throw new Error(data.error || 'Unable to initialize Stripe payment.');
      }

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: { name: customerName, email },
        },
      });

      if (result.error) {
        throw new Error(result.error.message || 'Card payment failed.');
      }

      if (result.paymentIntent?.status === 'succeeded') {
        onSuccess(`Stripe (${result.paymentIntent.id.slice(-8)})`);
      } else {
        throw new Error('Payment did not complete. Please try again.');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Payment failed.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleStripeSubmit} className="space-y-4">
      <div className="border border-[#26262E] bg-[#0B0B0D] p-3.5">
        <CardElement
          options={{
            style: {
              base: {
                color: '#FFFFFF',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: '14px',
                '::placeholder': { color: '#6E7280' },
              },
              invalid: { color: '#FF8FA0' },
            },
          }}
        />
      </div>

      {errorMsg && (
        <div className="border border-[#FF8FA0]/40 bg-[#FF8FA0]/10 p-3 text-xs text-[#FF8FA0] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={processing}
          className="min-h-[46px] px-5 border border-[#26262E] bg-[#141418] text-sm font-semibold text-[#EDEEF1] hover:border-[#A4A8B4] cursor-pointer disabled:opacity-50"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!stripe || processing}
          className="flex-1 min-h-[46px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {processing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              Pay {formattedAmount} with Stripe
            </>
          )}
        </button>
      </div>
    </form>
  );
};

type CheckoutStep = 'shipping' | 'payment' | 'confirmed';

export const CheckoutModal: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    cart,
    cartTotals,
    currency,
    formatPrice,
    demoUserEmail,
    placeSimulatedOrder,
    navigate,
  } = useStore();

  const isOpen = activeOverlay === 'checkout';

  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [customerName, setCustomerName] = useState('Alex Mercer');
  const [email, setEmail] = useState(demoUserEmail || 'collector@revora.com');
  const [shippingAddress, setShippingAddress] = useState('742 Horizon Blvd, Suite 4B');
  const [cityCountry, setCityCountry] = useState(`${currency.country} · M5V 2T6`);
  const [paymentMethod, setPaymentMethod] = useState<PaymentProvider>('stripe');
  const [paypalError, setPaypalError] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<SimulatedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('shipping');
      setFormError('');
      setConfirmedOrder(null);
      if (demoUserEmail) setEmail(demoUserEmail);
    }
  }, [isOpen, demoUserEmail]);

  const handleShippingNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !shippingAddress.trim()) {
      setFormError('Please enter a valid name, email address, and shipping street address.');
      return;
    }
    setFormError('');
    setStep('payment');
  };

  const handleConfirmOrder = (resolvedMethod: string) => {
    const order = placeSimulatedOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      shippingAddress: shippingAddress.trim(),
      cityCountry: cityCountry.trim() || currency.country,
      paymentMethod: resolvedMethod,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  const paypalOptions = useMemo(
    () => ({
      clientId: paypalClientId,
      currency: currency.code,
      intent: 'capture',
    }),
    [currency.code]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOverlay();
          }}
          className="fixed inset-0 z-70 bg-black/80 backdrop-blur-xs flex items-end md:items-center justify-center md:p-5"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-modal-title"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[780px] max-h-[92dvh] bg-[#0B0B0D] border-t md:border border-[#3A3A46] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#26262E] bg-[#141418] shrink-0">
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#4ADE80]" />
                <strong id="checkout-modal-title" className="font-display text-base font-bold text-white">
                  {step === 'confirmed' ? 'Order Confirmed' : 'Revora Express Checkout'}
                </strong>
                <span className="font-accent text-[10px] uppercase tracking-[0.08em] text-[#FF8FA0] hidden sm:inline">
                  Demo Simulation
                </span>
              </div>
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close checkout"
                className="w-9 h-9 inline-flex items-center justify-center text-[#A4A8B4] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Indicator */}
            {step !== 'confirmed' && (
              <div className="px-5 py-2.5 border-b border-[#26262E] bg-[#0B0B0D] flex items-center gap-4 text-xs">
                <span className={step === 'shipping' ? 'text-white font-semibold' : 'text-[#4ADE80]'}>
                  1. Shipping details
                </span>
                <span className="text-[#3A3A46]" aria-hidden="true">
                  /
                </span>
                <span className={step === 'payment' ? 'text-white font-semibold' : 'text-[#A4A8B4]'}>
                  2. Payment &amp; review
                </span>
                <span className="text-[#3A3A46]" aria-hidden="true">
                  /
                </span>
                <span className="text-[#A4A8B4]">3. Confirmation</span>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 revora-scroll">
              {step === 'shipping' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <form onSubmit={handleShippingNext} className="md:col-span-7 space-y-3.5" noValidate>
                    <div>
                      <label htmlFor="co-name" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
                        Full name
                      </label>
                      <input
                        id="co-name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full min-h-[44px] bg-black border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="co-email" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
                        Email for tracking updates
                      </label>
                      <input
                        id="co-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-h-[44px] bg-black border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="co-addr" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
                        Street address
                      </label>
                      <input
                        id="co-addr"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="w-full min-h-[44px] bg-black border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="co-city" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
                        City, postal code &amp; country
                      </label>
                      <input
                        id="co-city"
                        value={cityCountry}
                        onChange={(e) => setCityCountry(e.target.value)}
                        className="w-full min-h-[44px] bg-black border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
                        required
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs text-[#FF8FA0]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[46px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] transition-colors cursor-pointer"
                    >
                      Continue to payment
                    </button>
                  </form>

                  {/* Compact Summary */}
                  <div className="md:col-span-5 border border-[#26262E] bg-[#141418] p-4 self-start">
                    <div className="text-xs font-semibold text-white mb-3">
                      Order summary ({cartTotals.totalQty} {cartTotals.totalQty === 1 ? 'model' : 'models'})
                    </div>
                    <div className="space-y-2.5 max-h-44 overflow-y-auto pr-1 revora-scroll mb-3">
                      {cart.map((item) => (
                        <div key={`${item.handle}-${item.finish}`} className="flex items-center gap-2.5">
                          <div className="w-11 h-11 border border-[#26262E] shrink-0 overflow-hidden">
                            <ProductVisual
                              title={item.title}
                              finish={item.finish}
                              colorHex={item.colorHex}
                              image={item.image}
                              missingMedia={item.missingMedia}
                              thumb
                              sizes="44px"
                            />
                          </div>
                          <div className="min-w-0 flex-1 text-xs">
                            <div className="text-white font-semibold truncate">{item.title}</div>
                            <div className="text-[#A4A8B4] truncate">
                              {item.finish} × {item.qty}
                            </div>
                          </div>
                          <div className="font-accent text-xs font-bold text-white tabular-nums">
                            {formatPrice(cartTotals.unitEffective * item.qty)}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-[#26262E] pt-3 space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#FF8FA0]">
                        <span>Savings ({cartTotals.savePct}%)</span>
                        <span className="font-accent tabular-nums">−{formatPrice(cartTotals.savings)}</span>
                      </div>
                      <div className="flex justify-between text-[#A4A8B4]">
                        <span>Tracked shipping</span>
                        <span className="text-[#4ADE80]">Free</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-white pt-1.5 border-t border-[#26262E]">
                        <span>Total</span>
                        <span className="font-accent tabular-nums">
                          {formatPrice(cartTotals.saleTotal)} {currency.code}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 'payment' && (
                <div className="space-y-5 max-w-xl mx-auto">
                  <div>
                    <div className="text-xs font-semibold text-white mb-2.5">Select payment method</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('stripe');
                          setPaypalError('');
                        }}
                        aria-pressed={paymentMethod === 'stripe'}
                        className={`p-3.5 border text-left text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                          paymentMethod === 'stripe'
                            ? 'border-white bg-[#1C1C22] text-white'
                            : 'border-[#26262E] bg-[#0B0B0D] text-[#A4A8B4] hover:border-[#3A3A46]'
                        }`}
                      >
                        <CreditCard className="w-4 h-4 shrink-0" />
                        <span>Credit / Debit Card (Stripe)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('paypal');
                          setPaypalError('');
                        }}
                        aria-pressed={paymentMethod === 'paypal'}
                        className={`p-3.5 border text-left text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                          paymentMethod === 'paypal'
                            ? 'border-white bg-[#1C1C22] text-white'
                            : 'border-[#26262E] bg-[#0B0B0D] text-[#A4A8B4] hover:border-[#3A3A46]'
                        }`}
                      >
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>PayPal</span>
                      </button>
                    </div>
                  </div>

                  <div className="border border-[#26262E] bg-[#141418] p-4 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#A4A8B4]">Ship to</span>
                      <span className="text-white text-right">
                        {customerName} · {shippingAddress}, {cityCountry}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A4A8B4]">Delivery window</span>
                      <span className="text-white">Dec 21 – Jan 5 (Free tracked)</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-[#26262E]">
                      <span>Amount due</span>
                      <span className="font-accent tabular-nums">
                        {formatPrice(cartTotals.saleTotal)} {currency.code}
                      </span>
                    </div>
                  </div>

                  {paymentMethod === 'stripe' && (
                    stripePromise ? (
                      <Elements stripe={stripePromise}>
                        <StripeCardForm
                          amount={cartTotals.saleTotal}
                          currencyCode={currency.code}
                          formattedAmount={formatPrice(cartTotals.saleTotal)}
                          customerName={customerName}
                          email={email}
                          onBack={() => setStep('shipping')}
                          onSuccess={handleConfirmOrder}
                        />
                      </Elements>
                    ) : (
                      <div className="border border-[#FF8FA0]/40 bg-[#FF8FA0]/10 p-3 text-xs text-[#FF8FA0]">
                        Stripe publishable key is not configured.
                      </div>
                    )
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="space-y-3">
                      {paypalError && (
                        <div className="border border-[#FF8FA0]/40 bg-[#FF8FA0]/10 p-3 text-xs text-[#FF8FA0] flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{paypalError}</span>
                        </div>
                      )}

                      {paypalClientId ? (
                        <PayPalScriptProvider options={paypalOptions}>
                          <PayPalButtons
                            style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal' }}
                            createOrder={async () => {
                              setPaypalError('');
                              const res = await fetch('/api/paypal/create-order', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  amount: cartTotals.saleTotal,
                                  currency: currency.code,
                                }),
                              });
                              const data = await res.json();
                              if (!res.ok || !data.id) {
                                throw new Error(data.error || 'Failed to create PayPal order');
                              }
                              return data.id;
                            }}
                            onApprove={async (data) => {
                              const res = await fetch('/api/paypal/capture-order', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ orderID: data.orderID }),
                              });
                              const captureData = await res.json();
                              if (!res.ok) {
                                throw new Error(captureData.error || 'Failed to capture PayPal payment');
                              }
                              handleConfirmOrder(`PayPal (${captureData.id})`);
                            }}
                            onError={(err) => {
                              setPaypalError(
                                err instanceof Error ? err.message : 'PayPal checkout encountered an error.'
                              );
                            }}
                          />
                        </PayPalScriptProvider>
                      ) : (
                        <div className="border border-[#FF8FA0]/40 bg-[#FF8FA0]/10 p-3 text-xs text-[#FF8FA0]">
                          PayPal client ID is not configured.
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setStep('shipping')}
                        className="w-full min-h-[42px] px-5 border border-[#26262E] bg-[#141418] text-sm font-semibold text-[#EDEEF1] hover:border-[#A4A8B4] cursor-pointer"
                      >
                        Back to shipping
                      </button>
                    </div>
                  )}
                </div>
              )}

              {step === 'confirmed' && confirmedOrder && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5 max-w-xl mx-auto py-2"
                >
                  <div className="flex items-start gap-3.5 border border-[#4ADE80]/40 bg-[#4ADE80]/10 p-4">
                    <CheckCircle2 className="w-6 h-6 text-[#4ADE80] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-display text-lg font-bold text-white">
                        Order {confirmedOrder.id} Confirmed
                      </div>
                      <p className="text-xs sm:text-sm text-[#EDEEF1]/90 mt-1">
                        Confirmation logged for <strong>{confirmedOrder.email}</strong>. Tracking number{' '}
                        <span className="font-accent text-white">{confirmedOrder.trackingNumber}</span> has been reserved.
                      </p>
                    </div>
                  </div>

                  {/* Tracking Timeline */}
                  <div className="border border-[#26262E] bg-[#141418] p-4">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="font-semibold text-white inline-flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#C8102E]" />
                        Live Shipment Timeline
                      </span>
                      <span className="text-[#A4A8B4]">ETA: {confirmedOrder.eta}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      {confirmedOrder.steps.map((s) => (
                        <div
                          key={s.label}
                          className={`p-2.5 border text-xs ${
                            s.current
                              ? 'border-white bg-[#1C1C22]'
                              : s.completed
                                ? 'border-[#4ADE80]/40 bg-[#0B0B0D]'
                                : 'border-[#26262E] bg-[#0B0B0D] opacity-65'
                          }`}
                        >
                          <div className="font-semibold text-white">{s.label}</div>
                          <div className="text-[11px] text-[#A4A8B4] mt-0.5">{s.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Receipt Summary */}
                  <div className="border border-[#26262E] bg-[#0B0B0D] p-4 text-xs space-y-2">
                    <div className="flex items-center justify-between text-[#A4A8B4]">
                      <span className="inline-flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5" />
                        Items reserved
                      </span>
                      <span className="text-white font-semibold">{confirmedOrder.itemCount} die-cast models</span>
                    </div>
                    <div className="flex justify-between text-[#A4A8B4]">
                      <span>Payment method</span>
                      <span className="text-white">{confirmedOrder.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#26262E]">
                      <span>Total</span>
                      <span className="font-accent tabular-nums">{confirmedOrder.totalFormatted}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/account')}
                      className="flex-1 min-h-[46px] bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] cursor-pointer"
                    >
                      View order in Account
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/collections/all-models')}
                      className="min-h-[46px] px-5 border border-[#26262E] bg-[#141418] text-sm font-semibold text-white hover:border-[#A4A8B4] cursor-pointer"
                    >
                      Continue shopping
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
