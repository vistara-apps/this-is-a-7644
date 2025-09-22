import React, { useState } from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { subscriptionTiers } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SubscriptionPage = () => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const { createSession } = usePaymentContext();

  const tierIcons = {
    'tea-explorer': Zap,
    'serenity-seeker': Star,
    'zen-master': Crown,
  };

  const handleSubscribe = async (tier) => {
    try {
      const price = isAnnual ? tier.price * 10 : tier.price; // 2 months free for annual
      await createSession(`$${price}`);
      alert(`Successfully subscribed to ${tier.name}! Welcome to your tea meditation journey.`);
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Subscription failed. Please connect your wallet and try again.');
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-playfair font-bold text-text-primary mb-4">
            Choose Your Path to Serenity
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed mb-8">
            Start your tea meditation journey with a plan that fits your lifestyle. 
            All subscriptions include access to our growing library of content and community.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 p-1 bg-surface rounded-lg inline-flex">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-md transition-all font-medium ${
                !isAnnual 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-md transition-all font-medium relative ${
                isAnnual 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Annual
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs px-1.5 py-0.5 rounded-full">
                -17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {subscriptionTiers.map((tier) => {
            const Icon = tierIcons[tier.id];
            const monthlyPrice = tier.price;
            const annualPrice = Math.round(tier.price * 10); // 17% discount for annual
            const displayPrice = isAnnual ? annualPrice : monthlyPrice;
            
            return (
              <Card 
                key={tier.id}
                variant={tier.popular ? "glass" : "bordered"}
                className={`relative group hover:scale-105 transition-all duration-300 ${
                  tier.popular 
                    ? 'ring-2 ring-primary shadow-float' 
                    : 'hover:shadow-card'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="space-y-6">
                  <div className="text-center space-y-3">
                    <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${
                      tier.popular 
                        ? 'bg-gradient-to-br from-primary to-accent' 
                        : 'bg-gradient-to-br from-accent/20 to-primary/20'
                    }`}>
                      <Icon className={`w-8 h-8 ${tier.popular ? 'text-white' : 'text-primary'}`} />
                    </div>
                    
                    <h3 className="text-xl font-playfair font-bold text-text-primary">
                      {tier.name}
                    </h3>
                    
                    <p className="text-text-secondary text-sm">
                      {tier.description}
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="space-y-1">
                      <span className="text-4xl font-bold text-text-primary">
                        ${displayPrice}
                      </span>
                      <div className="text-text-secondary text-sm">
                        {isAnnual ? 'per year' : 'per month'}
                      </div>
                      {isAnnual && (
                        <div className="text-primary text-sm font-medium">
                          Save ${tier.price * 2} annually
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {tier.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-text-secondary text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant={tier.popular ? "primary" : "outline"}
                    className="w-full"
                    size="lg"
                    onClick={() => handleSubscribe(tier)}
                  >
                    {tier.popular ? 'Start Your Journey' : 'Choose Plan'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Features Comparison */}
        <section className="mb-16">
          <h2 className="text-2xl font-playfair font-semibold text-text-primary text-center mb-8">
            Compare All Features
          </h2>
          
          <Card variant="bordered" padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface/50">
                  <tr>
                    <th className="text-left p-4 font-semibold text-text-primary">Features</th>
                    {subscriptionTiers.map(tier => (
                      <th key={tier.id} className="text-center p-4 font-semibold text-text-primary min-w-32">
                        {tier.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="p-4 text-text-secondary">Meditation Library Access</td>
                    <td className="text-center p-4">
                      <span className="text-primary">Basic</span>
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-text-secondary">Tea Education & Guides</td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-text-secondary">Live Group Sessions</td>
                    <td className="text-center p-4">
                      <span className="text-text-secondary">✗</span>
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-text-secondary">1-on-1 Coaching</td>
                    <td className="text-center p-4">
                      <span className="text-text-secondary">✗</span>
                    </td>
                    <td className="text-center p-4">
                      <span className="text-text-secondary">✗</span>
                    </td>
                    <td className="text-center p-4">
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-text-secondary">Purchase Discounts</td>
                    <td className="text-center p-4">
                      <span className="text-text-secondary">None</span>
                    </td>
                    <td className="text-center p-4">
                      <span className="text-primary">20%</span>
                    </td>
                    <td className="text-center p-4">
                      <span className="text-primary">30%</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-playfair font-semibold text-text-primary text-center mb-8">
            Subscription FAQ
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">Can I change my plan anytime?</h4>
              <p className="text-sm text-text-secondary">
                Yes! You can upgrade or downgrade your subscription at any time. 
                Changes take effect at your next billing cycle.
              </p>
            </Card>
            
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">Is there a free trial?</h4>
              <p className="text-sm text-text-secondary">
                We offer a 7-day free trial for new subscribers. You can cancel anytime 
                during the trial period without being charged.
              </p>
            </Card>
            
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">What payment methods do you accept?</h4>
              <p className="text-sm text-text-secondary">
                We accept all major credit cards and cryptocurrency payments through our 
                secure wallet integration.
              </p>
            </Card>
            
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">Can I pause my subscription?</h4>
              <p className="text-sm text-text-secondary">
                Yes, you can pause your subscription for up to 3 months. This is perfect 
                for travel or busy periods in your life.
              </p>
            </Card>
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <h2 className="text-2xl font-playfair font-semibold text-text-primary text-center mb-8">
            What Our Members Say
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="glass" padding="lg">
              <div className="space-y-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-text-primary italic">
                  "The Serenity Seeker plan has been life-changing. The combination of tea education 
                  and meditation has helped me find a daily practice I actually stick to."
                </blockquote>
                <div className="text-sm">
                  <div className="font-semibold text-text-primary">Emily Rodriguez</div>
                  <div className="text-text-secondary">Serenity Seeker Member</div>
                </div>
              </div>
            </Card>
            
            <Card variant="glass" padding="lg">
              <div className="space-y-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-text-primary italic">
                  "The 1-on-1 coaching sessions in the Zen Master plan provided exactly the 
                  personalized guidance I needed to deepen my practice."
                </blockquote>
                <div className="text-sm">
                  <div className="font-semibold text-text-primary">David Chen</div>
                  <div className="text-text-secondary">Zen Master Member</div>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SubscriptionPage;