import React from 'react';
import { Search, MapPin, Globe, Info, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'listing') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 lg:px-10">
      <div className="flex items-center gap-8">
        <div 
          className="flex items-center gap-3 text-primary cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Globe className="text-primary" size={20} />
          </div>
          <h2 className="text-slate-900 text-xl font-bold tracking-tight">Wanderlust Travels</h2>
        </div>
        <nav className="hidden lg:flex items-center gap-9">
          <button onClick={() => onNavigate('listing')} className="text-slate-900 hover:text-primary transition-colors text-sm font-medium">จุดหมายปลายทาง</button>
          <button onClick={() => onNavigate('listing')} className="text-slate-900 hover:text-primary transition-colors text-sm font-medium">ทัวร์</button>
          <button className="text-slate-900 hover:text-primary transition-colors text-sm font-medium">เกี่ยวกับเรา</button>
          <button className="text-slate-900 hover:text-primary transition-colors text-sm font-medium">ติดต่อเรา</button>
        </nav>
      </div>
      <div className="flex flex-1 justify-end gap-6 items-center">
        <div className="hidden md:flex w-full max-w-xs items-center rounded-lg bg-slate-100 h-10 px-3">
          <Search className="text-slate-400" size={18} />
          <input 
            className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400 text-slate-900" 
            placeholder="ค้นหาทัวร์..."
          />
        </div>
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary hover:bg-primary-dark transition-colors text-white text-sm font-bold shadow-sm">
          เข้าสู่ระบบ
        </button>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-primary">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Globe size={20} />
              </div>
              <h2 className="text-slate-900 text-xl font-bold tracking-tight">Wanderlust Travels</h2>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              สร้างความทรงจำที่มิอาจลืมเลือนผ่านประสบการณ์การเดินทางที่คัดสรรมาอย่างดี ตั้งแต่ปี 2010
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-slate-900 mb-6">บริษัท</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-primary text-sm transition-colors">เกี่ยวกับเรา</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary text-sm transition-colors">ร่วมงานกับเรา</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary text-sm transition-colors">บล็อก</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 mb-6">ช่วยเหลือ</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-primary text-sm transition-colors">ติดต่อเรา</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary text-sm transition-colors">ข้อกำหนดและเงื่อนไข</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary text-sm transition-colors">นโยบายความเป็นส่วนตัว</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 mb-6">ติดตามเรา</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-400 text-xs">
            © 2024 Wanderlust Travels. สงวนลิขสิทธิ์
          </p>
        </div>
      </div>
    </footer>
  );
};
