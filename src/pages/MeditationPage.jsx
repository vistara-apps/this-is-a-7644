import React, { useState } from 'react';
import { Search, Filter, Clock, User, Play } from 'lucide-react';
import Card from '../components/Card';
import AudioPlayer from '../components/AudioPlayer';
import { meditationSessions } from '../data/mockData';

const MeditationPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSession, setSelectedSession] = useState(null);

  const categories = ['All', 'Ritual', 'Healing', 'Evening', 'Focus', 'Spiritual', 'Mindfulness'];
  const difficulties = {
    'Beginner': 'text-green-600 bg-green-100',
    'Intermediate': 'text-yellow-600 bg-yellow-100', 
    'Advanced': 'text-red-600 bg-red-100'
  };

  const filteredSessions = meditationSessions.filter(session => {
    const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.theme.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || session.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const SessionDetailModal = ({ session, onClose }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-playfair font-bold text-text-primary">{session.title}</h2>
            <button 
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors p-1"
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-4">
            <p className="text-text-secondary leading-relaxed">{session.description}</p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1 text-text-secondary">
                <Clock className="w-4 h-4" />
                <span>{session.duration} minutes</span>
              </div>
              <div className="flex items-center gap-1 text-text-secondary">
                <User className="w-4 h-4" />
                <span>{session.difficulty}</span>
              </div>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {session.theme}
              </span>
            </div>
          </div>
          
          <AudioPlayer session={session} variant="withControls" />
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-playfair font-bold text-text-primary mb-4">
            Guided Tea Meditation
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Experience the transformative power of mindful tea drinking with our guided meditation sessions. 
            Find your center, release stress, and cultivate inner peace.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center mb-8">
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search sessions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-surface border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary w-full sm:w-64"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 bg-surface border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary appearance-none cursor-pointer w-full sm:w-auto"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="text-sm text-text-secondary">
            {filteredSessions.length} sessions available
          </div>
        </div>

        {/* Sessions Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredSessions.map(session => (
            <Card 
              key={session.sessionId} 
              variant="glass" 
              className="group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-2 flex-1">
                    <h3 className="text-xl font-playfair font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {session.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {session.description}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setSelectedSession(session)}
                    className="p-3 bg-primary hover:bg-primary/90 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 flex-shrink-0"
                  >
                    <Play className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2 items-center">
                  <div className="flex items-center gap-1 text-sm text-text-secondary">
                    <Clock className="w-4 h-4" />
                    <span>{session.duration} min</span>
                  </div>
                  
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficulties[session.difficulty]}`}>
                    {session.difficulty}
                  </span>
                  
                  <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                    {session.category}
                  </span>
                </div>
                
                <div className="pt-2 border-t border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">{session.theme}</span>
                    <AudioPlayer session={session} variant="minimal" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Session Detail Modal */}
        {selectedSession && (
          <SessionDetailModal 
            session={selectedSession} 
            onClose={() => setSelectedSession(null)} 
          />
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Card variant="glass" padding="lg" className="max-w-2xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-2xl font-playfair font-semibold text-text-primary">
                Need Something Custom?
              </h3>
              <p className="text-text-secondary">
                Looking for personalized meditation sessions or specific themes? 
                Our premium plans include access to exclusive content and one-on-one guidance.
              </p>
              <div className="pt-4">
                <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Explore Premium Plans
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MeditationPage;