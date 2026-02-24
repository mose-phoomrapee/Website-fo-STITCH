import React, { useState, useEffect } from 'react';
import { Navbar, Footer } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ListingPage } from './pages/ListingPage';
import { DetailPage } from './pages/DetailPage';
import { Tour } from './types';
import { motion, AnimatePresence } from 'motion/react';

type View = 'home' | 'listing' | 'detail';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, selectedTour]);

  const handleTourClick = (tour: Tour) => {
    setSelectedTour(tour);
    setView('detail');
  };

  const handleNavigate = (newView: View) => {
    setView(newView);
    if (newView !== 'detail') {
      setSelectedTour(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <Navbar onNavigate={handleNavigate} />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HomePage 
                onTourClick={handleTourClick} 
                onViewAll={() => handleNavigate('listing')} 
              />
            </motion.div>
          )}

          {view === 'listing' && (
            <motion.div
              key="listing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ListingPage onTourClick={handleTourClick} />
            </motion.div>
          )}

          {view === 'detail' && selectedTour && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <DetailPage 
                tour={selectedTour} 
                onBack={() => handleNavigate('home')} 
                onTourClick={handleTourClick}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
