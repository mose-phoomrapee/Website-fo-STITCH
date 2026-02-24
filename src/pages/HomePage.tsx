import React from 'react';
import { Search, ChevronRight, ArrowRight } from 'lucide-react';
import { TOURS, Tour } from '../types';
import { TourCard } from '../components/TourCard';
import { motion } from 'motion/react';

interface HomePageProps {
  onTourClick: (tour: Tour) => void;
  onViewAll: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onTourClick, onViewAll }) => {
  const domesticTours = TOURS.filter(t => t.category === 'domestic');
  const internationalTours = TOURS.filter(t => t.category === 'international');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight"
          >
            เปิดประสบการณ์การเดินทางที่น่าประทับใจ
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            ค้นพบการเดินทางที่น่าจดจำและสถานที่พักผ่อนในฝันที่คัดสรรมาเพื่อคุณโดยเฉพาะ
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-2xl mx-auto"
          >
            <div className="flex-1 flex items-center px-4 gap-3">
              <Search className="text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="ค้นหาจุดหมายปลายทาง หรือ ประเภททัวร์"
                className="w-full py-3 border-none focus:ring-0 text-slate-900 placeholder:text-slate-400"
              />
            </div>
            <button 
              onClick={onViewAll}
              className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-xl transition-colors"
            >
              ค้นหาทัวร์
            </button>
          </motion.div>
        </div>
      </section>

      {/* Domestic Tours */}
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">ทัวร์ในประเทศ (Domestic Tours)</h2>
          <button 
            onClick={onViewAll}
            className="text-primary font-bold flex items-center gap-1 hover:underline"
          >
            ดูทั้งหมด <ArrowRight size={18} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domesticTours.slice(0, 4).map(tour => (
            <TourCard key={tour.id} tour={tour} onClick={onTourClick} variant="horizontal" />
          ))}
        </div>
      </section>

      {/* International Tours */}
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto w-full bg-white">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">ทัวร์ต่างประเทศ (International Tours)</h2>
          <button 
            onClick={onViewAll}
            className="text-primary font-bold flex items-center gap-1 hover:underline"
          >
            ดูทั้งหมด <ArrowRight size={18} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {internationalTours.slice(0, 4).map(tour => (
            <TourCard key={tour.id} tour={tour} onClick={onTourClick} variant="horizontal" />
          ))}
        </div>
      </section>
    </div>
  );
};
