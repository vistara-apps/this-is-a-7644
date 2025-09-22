import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Heart, Mountain, Sparkles } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const HomePage = () => {
  const features = [
    {
      icon: Coffee,
      title: 'Artisanal Tea Flights',
      description: 'Discover curated selections of premium teas with expert guidance and detailed tasting notes.',
      link: '/tea-flights',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Mountain,
      title: 'Guided Meditation',
      description: 'Experience mindful tea rituals with audio-guided sessions for relaxation and clarity.',
      link: '/meditation',
      color: 'from-blue-500 to-teal-500'
    },
    {
      icon: Sparkles,
      title: 'Virtual Steepcations',
      description: 'Immersive digital retreat experiences to reset and reconnect from your home.',
      link: '/steepcations',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-surface/80 to-bg/60"></div>
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-text-primary leading-tight">
                  Unplug, Reset, and
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Reconnect</span>
                </h1>
                <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-lg">
                  Your personal tea oasis awaits. Discover artisanal teas, guided meditation, and transformative wellness retreats.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/subscription">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/tea-flights">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Explore Tea Flights
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative animate-fade-in">
              <div className="relative rounded-2xl overflow-hidden shadow-float">
                <img 
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=600&fit=crop&crop=center" 
                  alt="Peaceful tea setting with meditation elements"
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full opacity-10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-text-primary mb-4">
              Your Path to Serenity
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Explore our carefully crafted experiences designed to help you find peace and mindfulness through the art of tea.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  variant="glass" 
                  className="group hover:scale-105 transition-transform duration-300 cursor-pointer"
                >
                  <Link to={feature.link} className="block">
                    <div className="text-center space-y-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="text-xl font-playfair font-semibold text-text-primary">
                          {feature.title}
                        </h3>
                        <p className="text-text-secondary leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-center text-primary group-hover:text-accent transition-colors">
                        <span className="font-medium">Explore</span>
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Card variant="glass" padding="lg">
            <div className="space-y-6">
              <div className="flex items-center justify-center">
                <Heart className="w-12 h-12 text-primary" />
              </div>
              
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-text-primary">
                  Ready to Begin Your Tea Journey?
                </h2>
                <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                  Join thousands of tea lovers who have found peace, clarity, and mindfulness through our guided experiences.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/subscription">
                  <Button size="lg" className="w-full sm:w-auto">
                    Choose Your Plan
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/meditation">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Try Free Session
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;