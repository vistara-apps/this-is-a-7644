import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle, Star, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { steepcationPackages } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SteepcationsPage = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [purchasedPackages, setPurchasedPackages] = useState(new Set());
  const { createSession } = usePaymentContext();

  const handlePurchase = async (packageData) => {
    try {
      await createSession(`$${packageData.price}`);
      setPurchasedPackages(prev => new Set([...prev, packageData.packageId]));
      alert(`Successfully purchased ${packageData.name}! You will receive access details via email.`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please connect your wallet and try again.');
    }
  };

  const PackageDetailModal = ({ packageData, onClose }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-playfair font-bold text-text-primary">{packageData.name}</h2>
            <button 
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors p-1"
            >
              ✕
            </button>
          </div>
          
          <img 
            src={packageData.imageUrl} 
            alt={packageData.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          
          <div className="space-y-4">
            <p className="text-text-secondary leading-relaxed">{packageData.description}</p>
            
            <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{packageData.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{packageData.level}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                <span>Premium Experience</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-3">What's Included:</h4>
              <div className="space-y-2">
                {packageData.includedContent.map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-6 border-t border-white/20">
              <div>
                <span className="text-3xl font-bold text-primary">${packageData.price}</span>
                <span className="text-text-secondary ml-2">one-time purchase</span>
              </div>
              <Button 
                size="lg"
                onClick={() => handlePurchase(packageData)}
                disabled={purchasedPackages.has(packageData.packageId)}
              >
                {purchasedPackages.has(packageData.packageId) ? 'Purchased' : 'Book Now'}
                {!purchasedPackages.has(packageData.packageId) && <ArrowRight className="w-5 h-5 ml-2" />}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-playfair font-bold text-text-primary mb-4">
            Virtual Steepcations
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in transformative digital retreat experiences designed to help you disconnect from stress 
            and reconnect with your inner peace. All from the comfort of your home.
          </p>
        </div>

        {/* Benefits Section */}
        <section className="mb-16">
          <Card variant="glass" padding="lg" className="text-center">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-text-primary">Flexible Scheduling</h3>
                <p className="text-sm text-text-secondary">Start your retreat when it works best for you. No travel required.</p>
              </div>
              
              <div className="space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-text-primary">Expert Guidance</h3>
                <p className="text-sm text-text-secondary">Learn from experienced wellness coaches and tea meditation masters.</p>
              </div>
              
              <div className="space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-text-primary">Premium Materials</h3>
                <p className="text-sm text-text-secondary">Curated tea selections and exclusive content included with your package.</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {steepcationPackages.map(packageData => (
            <Card 
              key={packageData.packageId} 
              variant="glass" 
              className="group hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden"
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-10">
                <img 
                  src={packageData.imageUrl} 
                  alt={packageData.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="relative space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-playfair font-bold text-text-primary">
                      {packageData.name}
                    </h3>
                    {purchasedPackages.has(packageData.packageId) && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        Purchased
                      </span>
                    )}
                  </div>
                  
                  <p className="text-text-secondary leading-relaxed">
                    {packageData.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 text-sm text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{packageData.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{packageData.level}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-text-primary mb-3">Package Includes:</h4>
                  <div className="space-y-2">
                    {packageData.includedContent.slice(0, 4).map((item, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-text-secondary">{item}</span>
                      </div>
                    ))}
                    {packageData.includedContent.length > 4 && (
                      <div className="text-sm text-primary font-medium">
                        +{packageData.includedContent.length - 4} more benefits
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/20">
                  <div>
                    <span className="text-3xl font-bold text-primary">${packageData.price}</span>
                    <span className="text-text-secondary text-sm ml-2">one-time</span>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedPackage(packageData)}
                    >
                      Learn More
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => handlePurchase(packageData)}
                      disabled={purchasedPackages.has(packageData.packageId)}
                    >
                      {purchasedPackages.has(packageData.packageId) ? 'Purchased' : 'Book Now'}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Testimonial Section */}
        <section className="mb-16">
          <Card variant="glass" padding="lg">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              
              <blockquote className="text-lg text-text-primary font-medium italic max-w-2xl mx-auto">
                "The Weekend Reset package completely transformed my relationship with stress and mindfulness. 
                The guided sessions were beautifully crafted, and the tea recommendations were perfect. 
                I felt genuinely renewed after just two days."
              </blockquote>
              
              <div className="space-y-1">
                <div className="font-semibold text-text-primary">Sarah Chen</div>
                <div className="text-sm text-text-secondary">Marketing Director, San Francisco</div>
              </div>
            </div>
          </Card>
        </section>

        {/* FAQ Section */}
        <section>
          <h2 className="text-2xl font-playfair font-semibold text-text-primary text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">How do virtual retreats work?</h4>
              <p className="text-sm text-text-secondary">
                After purchase, you'll receive access to a private portal with all retreat materials, 
                guided sessions, and a suggested schedule. You can complete the retreat at your own pace.
              </p>
            </Card>
            
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">What if I need to reschedule?</h4>
              <p className="text-sm text-text-secondary">
                Our virtual format means ultimate flexibility. Start when you're ready and take breaks as needed. 
                Your access never expires.
              </p>
            </Card>
            
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">Do you ship tea internationally?</h4>
              <p className="text-sm text-text-secondary">
                Yes! We ship our curated tea kits worldwide. Shipping costs are calculated at checkout 
                based on your location.
              </p>
            </Card>
            
            <Card variant="bordered" padding="md">
              <h4 className="font-semibold text-text-primary mb-2">Can I get a refund?</h4>
              <p className="text-sm text-text-secondary">
                We offer a 7-day satisfaction guarantee. If you're not completely satisfied with your 
                Steepcation experience, we'll provide a full refund.
              </p>
            </Card>
          </div>
        </section>

        {/* Package Detail Modal */}
        {selectedPackage && (
          <PackageDetailModal 
            packageData={selectedPackage} 
            onClose={() => setSelectedPackage(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default SteepcationsPage;