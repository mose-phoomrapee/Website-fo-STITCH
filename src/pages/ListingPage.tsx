import React, { useState } from 'react';
import { Search, SlidersHorizontal, MapPin, Globe, Star, Mountain, ChevronLeft, ChevronRight } from 'lucide-react';
import { TOURS, Tour } from '../types';
import { TourCard } from '../components/TourCard';
import { motion } from 'motion/react';

interface ListingPageProps {
  onTourClick: (tour: Tour) => void;
}

export const ListingPage: React.FC<ListingPageProps> = ({ onTourClick }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'domestic' | 'international'>('all');
  
  const filteredTours = activeCategory === 'all' 
    ? TOURS 
    : TOURS.filter(t => t.category === activeCategory);

  return (
    <div className="flex flex-1 w-full max-w-7xl mx-auto">
      {/* Sidebar Filters */}
      <aside className="hidden lg:flex flex-col w-80 shrink-0 border-r border-slate-200 bg-white p-6 gap-8 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-slate-900">ตัวกรอง</h1>
          <p className="text-slate-500 text-sm">ปรับแต่งผลการค้นหาของคุณ</p>
        </div>
        
        <div className="h-px bg-slate-100 w-full" />
        
        <div className="space-y-4">
          <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">จุดหมายปลายทาง</h3>
          <div className="space-y-3">
            {['ยุโรป (Europe)', 'เอเชีย (Asia)', 'อเมริกาเหนือ (North America)', 'แอฟริกา (Africa)'].map(loc => (
              <label key={loc} className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
                <span className="text-slate-600 text-sm group-hover:text-primary transition-colors">{loc}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="h-px bg-slate-100 w-full" />

        <div className="space-y-4">
          <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">ช่วงราคา</h3>
          <div className="space-y-4">
            <div className="flex justify-between text-xs text-slate-400">
              <span>฿0</span>
              <span>฿200,000+</span>
            </div>
            <input type="range" className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" />
            <div className="flex gap-2">
              <div className="flex-1 bg-slate-50 rounded px-3 py-2 text-xs border border-slate-100">
                <span className="text-slate-400 mr-1">ต่ำสุด</span> ฿0
              </div>
              <div className="flex-1 bg-slate-50 rounded px-3 py-2 text-xs border border-slate-100">
                <span className="text-slate-400 mr-1">สูงสุด</span> ฿85,000
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-slate-100 w-full" />

        <div className="space-y-4">
          <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">ระยะเวลาเดินทาง</h3>
          <div className="flex flex-wrap gap-2">
            {['1-3 วัน', '4-7 วัน', '8-14 วัน', '15+ วัน'].map(d => (
              <button 
                key={d}
                className={`px-3 py-1.5 rounded-full border text-xs transition-colors ${
                  d === '4-7 วัน' 
                    ? 'bg-primary/10 border-primary text-primary' 
                    : 'border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <button className="w-full py-3 rounded-xl bg-slate-100 text-slate-900 font-bold text-sm hover:bg-slate-200 transition-colors mt-auto">
          ล้างตัวกรอง
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">สำรวจทัวร์ของเรา</h1>
            <p className="text-slate-500 text-base max-w-2xl">ค้นพบการผจญภัยทั้งในและต่างประเทศที่ปรับให้เหมาะกับคุณ ประสบการณ์ที่คัดสรรมาสำหรับนักเดินทางทุกประเภท</p>
          </div>
          <button className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium shadow-sm">
            <SlidersHorizontal size={18} /> ตัวกรอง
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-2 gap-3 no-scrollbar">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all shrink-0 ${
              activeCategory === 'all' 
                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                : 'bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
            }`}
          >
            <Globe size={18} /> ทัวร์ทั้งหมด
          </button>
          <button 
            onClick={() => setActiveCategory('domestic')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all shrink-0 ${
              activeCategory === 'domestic' 
                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                : 'bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
            }`}
          >
            <MapPin size={18} /> ในประเทศ
          </button>
          <button 
            onClick={() => setActiveCategory('international')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all shrink-0 ${
              activeCategory === 'international' 
                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                : 'bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
            }`}
          >
            <Globe size={18} /> ต่างประเทศ
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-bold hover:border-primary hover:text-primary transition-all shrink-0">
            <Star size={18} className="text-yellow-500 fill-yellow-500" /> แนะนำ
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-bold hover:border-primary hover:text-primary transition-all shrink-0">
            <Mountain size={18} /> ผจญภัย
          </button>
        </div>

        {/* Tour Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredTours.map(tour => (
            <TourCard key={tour.id} tour={tour} onClick={onTourClick} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center pt-12 pb-8">
          <nav className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 hover:border-primary hover:text-primary transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 font-medium hover:border-primary hover:text-primary transition-colors">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 font-medium hover:border-primary hover:text-primary transition-colors">3</button>
            <span className="text-slate-400 px-2">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 font-medium hover:border-primary hover:text-primary transition-colors">12</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 hover:border-primary hover:text-primary transition-colors">
              <ChevronRight size={20} />
            </button>
          </nav>
        </div>
      </main>
    </div>
  );
};
