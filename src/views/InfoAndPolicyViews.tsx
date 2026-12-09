import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FaqItemData, REV_CONFIG, REV_FAQS } from '../data/revoraData';
import { useStore } from '../context/StoreContext';

const POLICY_LINKS = [
  { path: '/policies/privacy-policy', label: 'Privacy policy' },
  { path: '/policies/refund-policy', label: 'Refund policy' },
  { path: '/policies/shipping-policy', label: 'Shipping policy' },
  { path: '/policies/terms-of-service', label: 'Terms of service' },
  { path: '/pages/data-sharing-opt-out', label: 'Your Privacy Choices' },
];

const PolicyNav: React.FC<{ activePath: string }> = ({ activePath }) => {
  const { navigate } = useStore();
  return (
    <nav aria-label="Store policies" className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-[#26262E]">
      {POLICY_LINKS.map((pol) => {
        const active = activePath === pol.path;
        return (
          <a
            key={pol.path}
            href={`#${pol.path}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(pol.path);
            }}
            className={`min-h-[42px] px-3.5 inline-flex items-center border text-xs font-semibold transition-colors ${
              active
                ? 'border-white bg-[#1C1C22] text-white'
                : 'border-[#26262E] bg-[#0B0B0D] text-[#A4A8B4] hover:text-white hover:border-[#A4A8B4]'
            }`}
          >
            {pol.label}
          </a>
        );
      })}
    </nav>
  );
};

export const FaqView: React.FC = () => {
  const [topic, setTopic] = useState<FaqItemData['topic'] | 'All'>('All');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const topics: Array<FaqItemData['topic'] | 'All'> = [
    'All',
    'Mist & Tech',
    'Bundles & Pricing',
    'Shipping & Warranty',
    'Power & Care',
  ];

  const items = topic === 'All' ? REV_FAQS : REV_FAQS.filter((f) => f.topic === topic);

  return (
    <section className="max-w-[780px] mx-auto px-4 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl">
        FAQ · Common questions
      </h1>
      <p className="text-sm text-[#A4A8B4] mt-2">
        Everything about ultrasonic cool-water mist, 2-car bundle discounts, shipping windows, and warranty coverage.
      </p>

      <div className="flex flex-wrap gap-2 mt-5 mb-6">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTopic(t);
              setOpenIdx(0);
            }}
            aria-pressed={topic === t}
            className={`min-h-[40px] px-3.5 border text-xs font-semibold cursor-pointer ${
              topic === t
                ? 'border-white bg-[#1C1C22] text-white'
                : 'border-[#26262E] bg-[#0B0B0D] text-[#A4A8B4] hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="border-t border-[#26262E]">
        {items.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.q} className="border-b border-[#26262E]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 min-h-[54px] py-3.5 text-left text-sm sm:text-base font-semibold text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <Plus
                  className={`w-4 h-4 text-[#A4A8B4] transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-45 text-white' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#A4A8B4] leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export const AboutView: React.FC = () => {
  const { navigate } = useStore();
  return (
    <section className="max-w-[780px] mx-auto px-4 py-8 md:py-12 space-y-5">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl">
        About {REV_CONFIG.brandName}
      </h1>
      <p className="text-[#A4A8B4] leading-relaxed">
        {REV_CONFIG.brandName} builds 1:24 die-cast scale collector models engineered to feel alive on your desk or display shelf—pairing heavy zinc-alloy castings with ultrasonic cool-water exhaust mist, LED headlights and taillights, and authentic engine startup acoustics.
      </p>
      <p className="text-[#A4A8B4] leading-relaxed">
        Every casting is inspected for door alignment, paint gloss, and ultrasonic atomizer flow before leaving our partner fulfillment center in double-walled foam collector boxes. Our product photos are studio captures of the production models.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="border border-[#26262E] bg-[#0B0B0D] p-4">
          <div className="font-accent text-2xl font-bold text-white">1:24</div>
          <div className="text-xs text-[#A4A8B4] mt-1">Collector alloy scale (19–22 cm)</div>
        </div>
        <div className="border border-[#26262E] bg-[#0B0B0D] p-4">
          <div className="font-accent text-2xl font-bold text-white">11 Castings</div>
          <div className="text-xs text-[#A4A8B4] mt-1">28 total finishes across 5 classes</div>
        </div>
        <div className="border border-[#26262E] bg-[#0B0B0D] p-4">
          <div className="font-accent text-2xl font-bold text-white">30 Days</div>
          <div className="text-xs text-[#A4A8B4] mt-1">Photo-verified damage guarantee</div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => navigate('/collections/all-models')}
          className="min-h-[46px] px-6 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] cursor-pointer"
        >
          Explore all models
        </button>
      </div>
    </section>
  );
};

export const ShippingView: React.FC = () => {
  return (
    <section className="max-w-[780px] mx-auto px-4 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-5">
        Shipping &amp; Delivery
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <div className="border border-[#26262E] bg-[#0B0B0D] p-4">
          <strong className="block text-sm text-white mb-1">Processing</strong>
          <span className="text-xs text-[#A4A8B4]">3–7 business days (QC &amp; mist check)</span>
        </div>
        <div className="border border-[#26262E] bg-[#0B0B0D] p-4">
          <strong className="block text-sm text-white mb-1">US &amp; Canada</strong>
          <span className="text-xs text-[#A4A8B4]">7–14 business days (Free tracked)</span>
        </div>
        <div className="border border-[#26262E] bg-[#0B0B0D] p-4">
          <strong className="block text-sm text-white mb-1">International</strong>
          <span className="text-xs text-[#A4A8B4]">10–20 business days (Free tracked)</span>
        </div>
      </div>
      <p className="text-sm text-[#A4A8B4] leading-relaxed">
        Every order ships with door-to-door tracking worldwide at no extra charge and is protected by our 30-day damage guarantee. Tracking updates are emailed automatically as soon as your collector box clears dispatch.
      </p>
      <PolicyNav activePath="/pages/shipping" />
    </section>
  );
};

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { name?: string; email?: string } = {};
    if (!name.trim()) nextErr.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = 'Please enter a valid email address.';
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmittedName(name.trim());
    setName('');
    setEmail('');
    setPhone('');
    setComment('');
  };

  return (
    <section className="max-w-[600px] mx-auto px-4 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-2">Say hello</h1>
      <p className="text-sm text-[#A4A8B4] mb-6">
        Email us directly at{' '}
        <a href={`mailto:${REV_CONFIG.supportEmail}`} className="underline text-white">
          {REV_CONFIG.supportEmail}
        </a>{' '}
        or send a note below.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
            Name *
          </label>
          <input
            id="contact-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? 'true' : undefined}
            className="w-full min-h-[46px] bg-[#0B0B0D] border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
          />
          {errors.name && <p className="text-xs text-[#FF8FA0] mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? 'true' : undefined}
            className="w-full min-h-[46px] bg-[#0B0B0D] border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
          />
          {errors.email && <p className="text-xs text-[#FF8FA0] mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
            Phone (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[46px] bg-[#0B0B0D] border border-[#26262E] focus:border-white px-3.5 text-sm text-white"
          />
        </div>

        <div>
          <label htmlFor="contact-comment" className="block text-xs font-semibold text-[#EDEEF1] mb-1.5">
            Comment
          </label>
          <textarea
            id="contact-comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-[#0B0B0D] border border-[#26262E] focus:border-white p-3.5 text-sm text-white"
          />
        </div>

        <button
          type="submit"
          className="min-h-[46px] px-6 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] cursor-pointer"
        >
          Send message
        </button>

        {submittedName && (
          <div
            role="status"
            aria-live="polite"
            className="border border-[#3A3A46] bg-[#141418] p-3.5 text-xs text-[#EDEEF1]"
          >
            <span className="font-accent uppercase text-[#FF8FA0] mr-2">Demo Preview</span>
            <strong>Message validated:</strong> Thank you, {submittedName}. Form submission is simulated in this demo.
          </div>
        )}
      </form>
    </section>
  );
};

export const PrivacyChoicesView: React.FC = () => {
  const { privacyOptOut, togglePrivacyOptOut } = useStore();
  return (
    <section className="max-w-[780px] mx-auto px-4 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-3">
        Your Privacy Choices
      </h1>
      <p className="text-sm text-[#A4A8B4] mb-5">
        Manage your CCPA/CPRA data-sharing preferences below. Changes persist locally in this browser.
      </p>

      <button
        type="button"
        onClick={togglePrivacyOptOut}
        aria-pressed={privacyOptOut}
        className={`min-h-[46px] px-5 text-sm font-semibold border transition-colors cursor-pointer ${
          privacyOptOut
            ? 'border-[#3A3A46] bg-[#141418] text-white'
            : 'border-white bg-white text-black hover:bg-[#E1E3E8]'
        }`}
      >
        {privacyOptOut
          ? 'Opted out of data sharing (Click to re-enable)'
          : 'Opt out of data sharing'}
      </button>

      {privacyOptOut && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 border border-[#3A3A46] bg-[#141418] p-3.5 text-xs text-[#EDEEF1]"
        >
          <span className="font-accent uppercase text-[#4ADE80] mr-2">Preference Saved</span>
          Data-sharing opt-out is currently enabled in this browser.
        </div>
      )}

      <PolicyNav activePath="/pages/data-sharing-opt-out" />
    </section>
  );
};

export const PolicyDocView: React.FC<{ policyPath: string }> = ({ policyPath }) => {
  const content: Record<string, { title: string; paragraphs: string[] }> = {
    '/policies/shipping-policy': {
      title: 'Shipping policy',
      paragraphs: [
        'Free tracked shipping is included worldwide on all Revora 1:24 collector orders.',
        'Orders are inspected and dispatched within 3–7 business days from our manufacturing partner warehouse. Transit averages 7–14 business days for US/Canada and 10–20 business days internationally.',
      ],
    },
    '/policies/refund-policy': {
      title: 'Refund policy',
      paragraphs: [
        `Every model is protected by our 30-day damage guarantee. If your casting arrives damaged or defective, send photo proof to ${REV_CONFIG.supportEmail} for a free replacement or full refund—no return shipping required.`,
        'Approved bank and card refunds process within 3–10 business days depending on your card issuer.',
      ],
    },
    '/policies/privacy-policy': {
      title: 'Privacy policy',
      paragraphs: [
        'Last updated: October 16, 2026.',
        `We collect contact, shipping, transaction, device, and usage information solely to fulfill orders, prevent fraud, and improve the ${REV_CONFIG.brandName} storefront experience.`,
      ],
    },
    '/policies/terms-of-service': {
      title: 'Terms of service',
      paragraphs: [
        `These terms govern access to, billing on, and use of the ${REV_CONFIG.brandName} storefront operated by ${REV_CONFIG.legalName}.`,
        'All product specifications, dimensions, and pricing are subject to change prior to order confirmation. Collector models are display pieces intended for ages 8 and up.',
      ],
    },
  };

  const doc = content[policyPath] || content['/policies/privacy-policy'];

  return (
    <section className="max-w-[780px] mx-auto px-4 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">{doc.title}</h1>
      <div className="space-y-4 text-sm sm:text-base text-[#A4A8B4] leading-relaxed">
        {doc.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
      <PolicyNav activePath={policyPath} />
    </section>
  );
};

export const NotFoundView: React.FC = () => {
  const { navigate } = useStore();
  return (
    <section className="max-w-[760px] mx-auto px-4 py-14">
      <div className="font-accent text-xs uppercase tracking-[0.12em] text-[#FF8FA0] mb-2">
        404 Not Found
      </div>
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-3">
        Page not found
      </h1>
      <p className="text-sm text-[#A4A8B4] mb-6">
        The storefront page you requested could not be located.
      </p>
      <button
        type="button"
        onClick={() => navigate('/collections/all-models')}
        className="min-h-[46px] px-6 bg-white text-black font-semibold text-sm cursor-pointer"
      >
        Back to All models
      </button>
    </section>
  );
};
