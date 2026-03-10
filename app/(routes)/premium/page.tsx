'use client';

import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Zap } from 'lucide-react';

export default function PremiumPage() {
  const { t, language } = useLanguage();

  // Get the raw translation object for proper array access
  const translations = {
    en: {
      free: { name: 'Free Plan', price: 'Free', features: ['Live incident map', 'Community reports', 'Basic route advice', 'SOS button'], cta: 'Current Plan' },
      premium: { name: 'Premium', price: '₦1,500/month', trial: '1 month free', features: ['All Free features', 'Route diversion alerts', 'AI incident predictions', 'Priority SOS response', 'Vitals monitoring', 'Advanced analytics', 'Priority support'], cta: 'Start Free Trial' },
      business: { name: 'Business', price: 'Custom', features: ['All Premium features', 'Fleet tracking', 'Dedicated support', 'Custom integrations', 'Team management', 'Advanced reporting', 'API access'], cta: 'Contact Us' },
    },
    ig: {
      free: { name: 'Atụmaụkọ Nkwụ', price: 'Nkwụ', features: ['Mmepe ihe merụrụ ụzọ ndị dị ndụ', 'Mkpesa ndị obodo', 'Ụdị ụzọ nke ezi ụzọ', 'Buton SOS'], cta: 'Atụmaụkọ Ugbu a' },
      premium: { name: 'Premium', price: '₦1,500/mwezi', trial: 'Ọnwa 1 nkwụ', features: ['Njirimara niile Atụmaụkọ Nkwụ', 'Ịdụ mma ụzọ a gbanwere', 'Ịpụta ihe merụrụ ụzọ AI', 'Nzaghachi SOS kacha mma', 'Nlekota Obi', 'Nkọwa echiche kacha elu', 'Nkwado kacha mma'], cta: 'Malite Ọnwa Nkwụ' },
      business: { name: 'Ụlọ Ọrụ', price: 'Kwa ụkpụ', features: ['Njirimara niile Premium', 'Nlekota ụgbọ ngata', 'Nkwado ọkachamara', 'Njikọ ụzọ ụkpụrụ', 'Njikwa otu', 'Mkpesa echiche kacha elu', 'Mpụta API'], cta: 'Kpọọ Anyị' },
    },
    pid: {
      free: { name: 'Free Plan', price: 'Free', features: ['Live incident map', 'Community reports', 'Basic route advice', 'SOS button'], cta: 'Current Plan' },
      premium: { name: 'Premium', price: '₦1,500/month', trial: '1 month free', features: ['All Free features', 'Route diversion alerts', 'AI incident predictions', 'Priority SOS response', 'Vitals monitoring', 'Advanced analytics', 'Priority support'], cta: 'Start Free Trial' },
      business: { name: 'Business', price: 'Custom', features: ['All Premium features', 'Fleet tracking', 'Dedicated support', 'Custom integrations', 'Team management', 'Advanced reporting', 'API access'], cta: 'Contact Us' },
    },
  };

  const lang = (language as 'en' | 'ig' | 'pid') || 'en';
  const planData = translations[lang];

  const plans = [
    {
      key: 'free',
      ...planData.free,
      current: true,
      highlight: false,
    },
    {
      key: 'premium',
      ...planData.premium,
      current: false,
      highlight: true,
    },
    {
      key: 'business',
      ...planData.business,
      current: false,
      highlight: false,
    },
  ];

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            {lang === 'en' && 'Premium Plans'}
            {lang === 'ig' && 'Atụmaụkọ Ụlọ Ọrụ'}
            {lang === 'pid' && 'Premium Plans'}
          </h1>
          <p className="text-xl text-muted-foreground">
            {lang === 'en' && 'Upgrade for advanced safety features'}
            {lang === 'ig' && 'Mụnye ego ka i nwee nke ike nchekwa'}
            {lang === 'pid' && 'Upgrade for advanced safety features'}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {plans.map((plan, index) => (
            <Card
              key={plan.key}
              className={`relative p-8 transition-all ${
                plan.highlight
                  ? 'border-2 border-green-500 bg-gradient-to-b from-green-50 to-background shadow-xl'
                  : 'border border-border'
              }`}
            >
              {/* Highlight Badge */}
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-2">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-bold mb-1">{plan.price}</div>
                {plan.trial && (
                  <div className="text-sm text-muted-foreground">
                    {plan.trial}
                  </div>
                )}
                {plan.current && (
                  <div className="text-sm text-blue-600 font-medium mt-2">
                    Current Plan
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        plan.highlight
                          ? 'text-green-600'
                          : 'text-slate-400'
                      }`}
                    />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                size="lg"
                className={`w-full h-12 font-bold rounded-lg shadow-md ${
                  plan.highlight
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
                disabled={plan.current}
              >
                {plan.highlight && (
                  <Zap className="w-4 h-4 mr-2" />
                )}
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl font-bold mb-8">Detailed Comparison</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold">Free</th>
                  <th className="text-center py-4 px-4 font-semibold bg-green-50">
                    Premium
                  </th>
                  <th className="text-center py-4 px-4 font-semibold">
                    Business
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Live Incident Map', free: true, premium: true, business: true },
                  {
                    feature: 'Community Reports',
                    free: true,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'Route Advice',
                    free: true,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'SOS Button',
                    free: true,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'Route Diversion Alerts',
                    free: false,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'AI Predictions',
                    free: false,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'Priority SOS',
                    free: false,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'Vitals Monitoring',
                    free: false,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'Fleet Tracking',
                    free: false,
                    premium: false,
                    business: true,
                  },
                  {
                    feature: 'Custom Integration',
                    free: false,
                    premium: false,
                    business: true,
                  },
                  {
                    feature: 'Priority Support',
                    free: false,
                    premium: true,
                    business: true,
                  },
                  {
                    feature: 'Team Management',
                    free: false,
                    premium: false,
                    business: true,
                  },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border">
                    <td className="py-3 px-4 text-slate-700 font-medium">
                      {row.feature}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {row.free ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center bg-green-50">
                      {row.premium ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {row.business ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* FAQ Section */}
        <Card className="p-8 bg-blue-50 border-blue-200">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: 'Can I cancel my subscription anytime?',
                a: 'Yes, you can cancel your Premium subscription at any time with no penalty.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept credit/debit cards, mobile money, and bank transfers.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes, Premium subscribers get 1 month free to try all features.',
              },
              {
                q: 'Can I upgrade from Free to Premium?',
                a: 'Absolutely! You can upgrade anytime and only pay for the remaining months.',
              },
            ].map((faq, i) => (
              <div key={i}>
                <h4 className="font-semibold text-slate-900 mb-2">
                  {faq.q}
                </h4>
                <p className="text-slate-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  );
}
