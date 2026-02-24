import React from 'react';
import { MapPin, Clock, Star, Users, Globe, ChevronRight } from 'lucide-react';
import { Tour } from '../types';
import { motion } from 'motion/react';

interface TourCardProps {
  tour: Tour;
  onClick: (tour: Tour) => void;
  variant?: 'grid' | 'horizontal';
}

export const TourCard: React.FC<TourCardProps> = ({ tour, onClick, variant = 'grid' }) => {
  if (variant === 'horizontal') {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        onClick={() => onClick(tour)}
        className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row cursor-pointer hover:shadow-lg transition-all"
      >
        <div className="relative w-full md:w-48 h-48 shrink-0 overflow-hidden">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {tour.isBestSeller && (
            <div className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              ขายดีที่สุด
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">
              {tour.title}
            </h3>
            <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
              <Clock size={12} /> {tour.duration}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400">เริ่มต้นที่</p>
              <p className="font-bold text-primary">฿{tour.price.toLocaleString()}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -8 }}
      onClick={() => onClick(tour)}
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col cursor-pointer hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] font-bold text-slate-900 flex items-center gap-1">
          <Clock size={12} /> {tour.duration}
        </div>
        {tour.isBestSeller && (
          <div className="absolute top-3 left-3 bg-primary/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] font-bold text-white uppercase tracking-wide">
            ขายดี
          </div>
        )}
        {tour.discount && (
          <div className="absolute top-3 left-3 bg-red-500/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] font-bold text-white uppercase tracking-wide">
            ลด {tour.discount}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1 gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-1 text-[10px] font-medium text-primary mb-2 uppercase tracking-wide">
            <MapPin size={12} />
            {tour.country}
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
            {tour.title}
          </h3>
          <p className="text-slate-500 text-sm line-clamp-2">
            {tour.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tour.tags.map((tag) => (
              <span key={tag} className="px-2 py-1 bg-slate-100 rounded text-[10px] font-medium text-slate-500">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="pt-4 border-t border-slate-100 flex items-end justify-between">
          <div>
            <p className="text-[10px] text-slate-400">ราคาเริ่มต้น</p>
            <p className="text-lg font-bold text-slate-900">
              ฿{tour.price.toLocaleString()} <span className="text-sm font-normal text-slate-400">/ ท่าน</span>
            </p>
          </div>
          <button className="px-4 py-2 rounded-lg border border-primary text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors">
            ดูรายละเอียด
          </button>
        </div>
      </div>
    </motion.article>
  );
};
