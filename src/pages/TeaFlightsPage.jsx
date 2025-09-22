import React, { useState } from 'react';
import { Search, Filter, MapPin, Clock, Star } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { teas, teaFlights } from '../data/mockData';

const TeaFlightsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTea, setSelectedTea] = useState(null);

  const categories = ['All', 'Green Tea', 'Black Tea', 'Herbal', 'Oolong', 'White Tea', 'Spiced Tea'];

  const filteredTeas = teas.filter(tea => {
    const matchesSearch = tea.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tea.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tea.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const TeaDetailModal = ({ tea, onClose }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-playfair font-bold text-text-primary">{tea.name}</h2>
            <button 
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors p-1"
            >
              ✕
            </button>
          </div>
          
          <img 
            src={tea.imageUrl} 
            alt={tea.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <MapPin className="w-4 h-4" />
              <span>{tea.origin}</span>
            </div>
            
            <p className="text-text-secondary leading-relaxed">{tea.description}</p>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-2">Flavor Profile</h4>
              <div className="flex flex-wrap gap-2">
                {tea.flavorProfile.map((flavor, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {flavor}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-2">Tasting Notes</h4>
              <p className="text-text-secondary leading-relaxed">{tea.tastingNotes}</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-2">Brewing Instructions</h4>
              <p className="text-text-secondary">{tea.brewingInstructions}</p>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-white/20">
              <span className="text-2xl font-bold text-primary">${tea.price}</span>
              <Button>Add to Cart</Button>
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
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-playfair font-bold text-text-primary mb-4">
            Artisanal Tea Flights
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover the world of premium teas with our curated flights and individual selections. 
            Each tea comes with detailed tasting notes and brewing guidance.
          </p>
        </div>

        {/* Tea Flights Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-playfair font-semibold text-text-primary mb-8">
            Curated Tea Flights
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {teaFlights.map(flight => (
              <Card key={flight.flightId} variant="glass" className="group hover:scale-105 transition-transform duration-300">
                <div className="space-y-4">
                  <img 
                    src={flight.imageUrl} 
                    alt={flight.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  
                  <div className="space-y-3">
                    <h3 className="text-xl font-playfair font-semibold text-text-primary">
                      {flight.name}
                    </h3>
                    <p className="text-text-secondary">{flight.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{flight.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        <span>{flight.teas.length} teas included</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/20">
                    <span className="text-xl font-bold text-primary">${flight.price}</span>
                    <Button>Book Flight</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Individual Teas Section */}
        <section>
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8">
            <h2 className="text-2xl font-playfair font-semibold text-text-primary">
              Individual Tea Selection
            </h2>
            
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search teas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-surface border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-10 pr-8 py-2 bg-surface border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary appearance-none cursor-pointer"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTeas.map(tea => (
              <Card 
                key={tea.teaId} 
                variant="glass" 
                className="group hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={() => setSelectedTea(tea)}
              >
                <div className="space-y-4">
                  <img 
                    src={tea.imageUrl} 
                    alt={tea.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-playfair font-semibold text-text-primary">
                        {tea.name}
                      </h3>
                      <span className="text-sm px-2 py-1 bg-accent/10 text-accent rounded-full">
                        {tea.category}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-sm text-text-secondary">
                      <MapPin className="w-3 h-3" />
                      <span>{tea.origin}</span>
                    </div>
                    
                    <p className="text-sm text-text-secondary line-clamp-2">
                      {tea.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1">
                      {tea.flavorProfile.slice(0, 3).map((flavor, index) => (
                        <span 
                          key={index}
                          className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                        >
                          {flavor}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-white/20">
                    <span className="font-bold text-primary">${tea.price}</span>
                    <Button 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle add to cart
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Tea Detail Modal */}
        {selectedTea && (
          <TeaDetailModal 
            tea={selectedTea} 
            onClose={() => setSelectedTea(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default TeaFlightsPage;