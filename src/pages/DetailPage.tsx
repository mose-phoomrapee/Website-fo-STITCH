import React from 'react';
import { MapPin, Clock, Users, Globe, ChevronRight, CheckCircle2, XCircle, Phone, MessageCircle, Star, Verified, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Tour, TOURS } from '../types';
import { TourCard } from '../components/TourCard';
import { motion } from 'motion/react';

interface DetailPageProps {
  tour: Tour;
  onBack: () => void;
  onTourClick: (tour: Tour) => void;
}

export const DetailPage: React.FC<DetailPageProps> = ({ tour, onBack, onTourClick }) => {
  const recommendedTours = TOURS.filter(t => t.id !== tour.id).slice(0, 3);

  return (
    <div className="bg-background-light min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <button onClick={onBack} className="hover:text-primary flex items-center gap-1">
            <ArrowLeft size={14} /> หน้าแรก
          </button>
          <ChevronRight size={14} />
          <span className="hover:text-primary cursor-pointer">ทัวร์{tour.category === 'domestic' ? 'ในประเทศ' : 'ต่างประเทศ'}</span>
          <ChevronRight size={14} />
          <span className="font-bold text-slate-900">{tour.title}</span>
        </nav>

        {/* Header Info */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              {tour.title} {tour.duration}
            </h1>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="text-primary" size={20} />
              <span className="text-lg">{tour.location}</span>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">ราคาเริ่มต้น</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-primary">฿{tour.price.toLocaleString()}</span>
              <span className="text-slate-500">บาท / ท่าน</span>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[400px] md:h-[500px] mb-12 rounded-2xl overflow-hidden shadow-xl">
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden">
            <img 
              src={tour.image} 
              alt={tour.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="relative group overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800" 
              alt="Gallery 1" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="relative group overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=800" 
              alt="Gallery 2" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="relative group overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=800" 
              alt="Gallery 3" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="relative group overflow-hidden cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800" 
              alt="Gallery 4" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white font-bold flex items-center gap-2">
                <Globe size={20} /> ดูรูปทั้งหมด
              </span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Clock size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">ระยะเวลา</span>
                </div>
                <p className="text-xl font-bold text-slate-900">{tour.duration}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Users size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">ขนาดกลุ่ม</span>
                </div>
                <p className="text-xl font-bold text-slate-900">{tour.groupSize || 'สูงสุด 15 ท่าน'}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2 col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 text-primary">
                  <Globe size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">ไกด์นำเที่ยว</span>
                </div>
                <p className="text-xl font-bold text-slate-900">{tour.languages?.join(', ') || 'ไทย, อังกฤษ'}</p>
              </div>
            </div>

            {/* Highlights */}
            <section className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">ไฮไลท์ทัวร์</h3>
              <div className="space-y-4">
                <p className="text-slate-600 leading-relaxed text-lg">
                  {tour.description}
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(tour.highlights || ['สัมผัสวัฒนธรรมท้องถิ่น', 'เยี่ยมชมสถานที่สำคัญ', 'ลิ้มรสอาหารพื้นเมือง']).map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Itinerary */}
            {tour.itinerary && (
              <section className="space-y-8">
                <h3 className="text-2xl font-bold text-slate-900">ตารางการเดินทาง</h3>
                <div className="space-y-10">
                  {tour.itinerary.map((item, idx) => (
                    <div key={idx} className="relative pl-10">
                      {/* Timeline Line */}
                      {idx !== tour.itinerary!.length - 1 && (
                        <div className="absolute left-[11px] top-6 bottom-[-40px] w-0.5 bg-slate-200" />
                      )}
                      {/* Timeline Dot */}
                      <div className={`absolute left-0 top-1 size-6 rounded-full border-4 border-white shadow-sm z-10 ${idx === 0 ? 'bg-primary' : 'bg-slate-300'}`} />
                      
                      <div className="space-y-3">
                        <h4 className="text-xl font-bold text-slate-900">วันที่ {item.day}: {item.title}</h4>
                        <p className="text-slate-600 leading-relaxed">{item.description}</p>
                        {item.meals && (
                          <div className="flex flex-wrap gap-4 pt-2">
                            {item.meals.map((m, mi) => (
                              <div key={mi} className="flex items-center gap-2 text-sm text-slate-500">
                                <Star size={14} className="text-yellow-500" /> {m}
                              </div>
                            ))}
                          </div>
                        )}
                        {item.hotel && (
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <MapPin size={14} className="text-primary" /> ที่พัก: {item.hotel}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-100">
                <h3 className="text-lg font-bold text-emerald-800 mb-6 flex items-center gap-2">
                  <CheckCircle2 size={20} /> สิ่งที่รวมในทัวร์
                </h3>
                <ul className="space-y-4">
                  {[
                    'ที่พักโรงแรมระดับ 4-5 ดาว',
                    'อาหารตามที่ระบุในรายการ',
                    'ไกด์นำเที่ยวผู้เชี่ยวชาญ',
                    'ค่าเข้าชมสถานที่ต่างๆ',
                    'ประกันอุบัติเหตุการเดินทาง'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-emerald-700 text-sm">
                      <div className="size-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-rose-50 rounded-2xl p-8 border border-rose-100">
                <h3 className="text-lg font-bold text-rose-800 mb-6 flex items-center gap-2">
                  <XCircle size={20} /> สิ่งที่ไม่รวม
                </h3>
                <ul className="space-y-4">
                  {[
                    'ค่าตั๋วเครื่องบินไป-กลับ',
                    'ค่าใช้จ่ายส่วนตัวอื่นๆ',
                    'ทิปไกด์และคนขับรถ',
                    'ภาษีมูลค่าเพิ่ม 7%'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-rose-700 text-sm">
                      <div className="size-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-8">
            {/* Booking Card */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 sticky top-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">สนใจทัวร์นี้?</h3>
              <p className="text-slate-500 text-sm mb-8">ติดต่อผู้เชี่ยวชาญของเราเพื่อสอบถามที่ว่าง หรือปรับเปลี่ยนโปรแกรมตามความต้องการ</p>
              
              <div className="space-y-4">
                <button className="w-full bg-[#06C755] hover:bg-[#05b54d] text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-emerald-200">
                  <MessageCircle size={24} /> สอบถามทาง LINE
                </button>
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all">
                  <Phone size={24} /> โทรติดต่อเรา
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 text-center space-y-2">
                <p className="text-xs text-slate-400">วันจันทร์ - ศุกร์: 9:00 - 18:00 น.</p>
                <p className="text-xs text-slate-400">วันเสาร์: 10:00 - 16:00 น.</p>
              </div>

              {/* Trust Badges */}
              <div className="mt-10 space-y-6">
                <div className="flex gap-4">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Verified size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">ใบอนุญาตถูกต้อง</p>
                    <p className="text-xs text-slate-500">ททท. เลขที่ 12/34567</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Star size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">คะแนนรีวิว 4.9/5</p>
                    <p className="text-xs text-slate-500">จากลูกค้ากว่า 10,000+ ท่าน</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">ดูแลตลอด 24 ชม.</p>
                    <p className="text-xs text-slate-500">ทีมงานพร้อมช่วยเหลือทุกที่</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Tours */}
        <div className="mt-32 space-y-10">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-slate-900">ทัวร์แนะนำอื่นๆ</h2>
            <button onClick={onBack} className="text-primary font-bold flex items-center gap-1 hover:underline">
              ดูทั้งหมด <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendedTours.map(t => (
              <TourCard key={t.id} tour={t} onClick={onTourClick} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
