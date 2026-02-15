
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { 
  CarFront, 
  Search, 
  ShoppingBag, 
  User, 
  ChevronRight, 
  Star, 
  Zap, 
  Cpu, 
  Settings, 
  Filter,
  X,
  MessageCircle,
  Menu,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react';
import { CARS } from './constants';
import { Car, CarType, CartItem } from './types';
import { getCarRecommendation, RecommendationResponse } from './services/geminiService';

// --- Shared Components ---

const Navbar: React.FC<{ cartCount: number; onToggleCart: () => void }> = ({ cartCount, onToggleCart }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <CarFront className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase italic">AutoElite</span>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            <Link to="/inventory" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors relative group">
              Inventory
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
            </Link>
            <Link to="/" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Showroom</Link>
            <button className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Financing</button>
          </div>

          <div className="flex items-center space-x-5">
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={onToggleCart}
              className="p-2.5 text-slate-100 bg-slate-800/50 hover:bg-slate-800 rounded-full transition-all relative border border-slate-700"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-slate-950">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 p-6 space-y-4 animate-in slide-in-from-top duration-300">
          <Link to="/inventory" className="block text-lg font-semibold text-slate-300" onClick={() => setIsMenuOpen(false)}>Inventory</Link>
          <Link to="/" className="block text-lg font-semibold text-slate-300" onClick={() => setIsMenuOpen(false)}>Showroom</Link>
          <button className="block text-lg font-semibold text-slate-300">Test Drive</button>
        </div>
      )}
    </nav>
  );
};

const CarDetailModal: React.FC<{ car: Car | null; onClose: () => void; onAddToCart: (car: Car) => void }> = ({ car, onClose, onAddToCart }) => {
  if (!car) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-slate-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-slate-800 animate-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-slate-950/50 rounded-full text-white hover:bg-slate-800 transition">
          <X className="w-6 h-6" />
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="h-64 lg:h-auto relative">
            <img src={car.image} alt={car.model} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:hidden" />
          </div>
          <div className="p-8 lg:p-12 overflow-y-auto max-h-[70vh] lg:max-h-none">
            <div className="mb-6">
              <span className="text-blue-500 font-bold text-xs uppercase tracking-[0.2em]">{car.type}</span>
              <h2 className="text-3xl font-black text-white mt-2">{car.make} {car.model}</h2>
              <p className="text-slate-400 mt-4 leading-relaxed">{car.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {Object.entries(car.specs).map(([key, value]) => (
                <div key={key} className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                  <div className="text-[10px] text-slate-500 uppercase font-black mb-1">{key.replace(/([A-Z])/g, ' $1')}</div>
                  <div className="text-lg font-bold text-white">{value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Market Price</span>
                <span className="text-3xl font-black text-white">${car.price.toLocaleString()}</span>
              </div>
              <button 
                onClick={() => { onAddToCart(car); onClose(); }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl transition flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Selection</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartDrawer: React.FC<{ isOpen: boolean; onClose: () => void; items: CartItem[]; onRemove: (id: string) => void }> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className={`fixed inset-0 z-[110] transition-visibility ${isOpen ? 'visible' : 'invisible'}`}>
      <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-slate-950 shadow-2xl flex flex-col transform transition-transform duration-500 ease-out border-l border-slate-800 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div>
            <h2 className="text-2xl font-black text-white">Your Garage</h2>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">{items.length} Units Reserved</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition"><X className="w-6 h-6" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-slate-700" />
              </div>
              <p className="text-slate-400 font-medium">Your wishlist is currently empty.</p>
              <Link to="/inventory" onClick={onClose} className="mt-6 text-blue-500 font-bold flex items-center">
                Explore Fleet <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="group relative flex space-x-5 animate-in slide-in-from-right duration-300">
                <div className="w-24 h-24 shrink-0 overflow-hidden rounded-2xl border border-slate-800">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.model} />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-lg">{item.make}</h4>
                      <p className="text-slate-500 text-sm">{item.model}</p>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-slate-600 hover:text-red-500 transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-blue-400 font-bold">${item.price.toLocaleString()}</p>
                    <span className="text-xs text-slate-600">Qty: {item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="p-8 border-t border-slate-800 bg-slate-900/50 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-slate-400 text-sm">
                <span>Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-bold">Total Estimate</span>
                <span className="text-2xl font-black text-white">${total.toLocaleString()}</span>
              </div>
            </div>
            <button className="w-full bg-white hover:bg-slate-200 text-slate-950 font-black py-5 rounded-2xl transition shadow-xl shadow-white/5 flex items-center justify-center space-x-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Finalize Reservation</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, sources?: {title: string, uri: string}[] }[]>([
    { role: 'assistant', content: "Welcome to the AutoElite Concierge. I have access to our exclusive inventory and global market data. How can I assist your search today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await getCarRecommendation(userMsg);
    setMessages(prev => [...prev, { role: 'assistant', content: response.text, sources: response.sources }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[120]">
      {isOpen ? (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl w-[350px] sm:w-[450px] shadow-3xl flex flex-col overflow-hidden max-h-[600px] animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-5 flex justify-between items-center border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center animate-pulse">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-black text-white text-sm uppercase tracking-wider">Elite Concierge</span>
                <div className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  <span className="text-[10px] text-slate-500 font-bold">ONLINE</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-800 rounded-lg transition"><X className="w-5 h-5 text-slate-400" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6 min-h-[400px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'bg-slate-900 text-slate-200 border border-slate-800'}`}>
                  {m.content}
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-800/50 space-y-2">
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Verified Sources</p>
                      {m.sources.map((s, idx) => (
                        <a key={idx} href={s.uri} target="_blank" rel="noopener noreferrer" className="flex items-center text-xs text-blue-400 hover:text-blue-300 transition-colors">
                          <ExternalLink className="w-3 h-3 mr-2" />
                          <span className="truncate">{s.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Consulting Data</span>
                </div>
              </div>
            )}
          </div>
          <div className="p-5 bg-slate-900/50 border-t border-slate-800 flex space-x-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Inquire about performance, range, or stock..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
            <button 
              onClick={handleSend}
              className="bg-blue-600 p-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-3xl shadow-2xl shadow-blue-600/40 transition-all transform hover:scale-105 active:scale-95 group flex items-center space-x-3"
        >
          <div className="bg-white/20 p-1 rounded-lg">
            <MessageCircle className="w-6 h-6" />
          </div>
          <span className="font-bold text-sm tracking-tight pr-1">Chat Concierge</span>
        </button>
      )}
    </div>
  );
};

// --- Pages ---

const Home: React.FC<{ onAddToCart: (car: Car) => void; onViewDetails: (car: Car) => void }> = ({ onAddToCart, onViewDetails }) => {
  const featuredCars = CARS.filter(c => c.featured);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542362567-b0526162cd65?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-3 mb-8 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">The 2025 Collection is Here</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.05] tracking-tighter mb-8">
              UNCOMPROMISED <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">PRECISION.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-xl leading-relaxed font-medium">
              We don't just sell cars. We curate masterpieces of engineering. Experience the pinnacle of luxury and performance.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5">
              <Link to="/inventory" className="inline-flex items-center justify-center bg-white text-slate-950 font-black py-5 px-10 rounded-2xl transition hover:bg-slate-200 shadow-xl shadow-white/5 group">
                Enter Showroom
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
              </Link>
              <button className="inline-flex items-center justify-center bg-slate-900/50 backdrop-blur-md text-white font-bold py-5 px-10 rounded-2xl border border-slate-700 hover:bg-slate-800 transition">
                Book a Private Viewing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="bg-slate-900 py-10 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between gap-8 items-center opacity-60">
          <span className="text-xl font-black tracking-tighter grayscale brightness-200">ASTON MARTIN</span>
          <span className="text-xl font-black tracking-tighter grayscale brightness-200">FERRARI</span>
          <span className="text-xl font-black tracking-tighter grayscale brightness-200">MERCEDES-AMG</span>
          <span className="text-xl font-black tracking-tighter grayscale brightness-200">LAMBORGHINI</span>
          <span className="text-xl font-black tracking-tighter grayscale brightness-200">PORSCHE</span>
        </div>
      </div>

      {/* Featured Grid */}
      <section className="py-32 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">THE SELECTION.</h2>
              <p className="text-slate-500 max-w-md font-medium">Meticulously inspected vehicles from the world's most prestigious manufacturers.</p>
            </div>
            <Link to="/inventory" className="mt-6 md:mt-0 px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl text-blue-400 hover:text-white hover:bg-blue-600 transition-all font-bold text-sm">
              Explore Full Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredCars.map((car) => (
              <div key={car.id} className="group relative bg-slate-900/40 border border-slate-800/60 rounded-[2.5rem] overflow-hidden hover:border-blue-500/40 transition-all duration-500 hover:-translate-y-2 shadow-2xl shadow-black/20">
                <div className="relative h-72 overflow-hidden">
                  <img src={car.image} className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" alt={car.model} />
                  <div className="absolute top-6 left-6 flex space-x-2">
                    <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-lg text-[10px] font-black text-blue-400 border border-slate-700 uppercase tracking-widest">
                      {car.type}
                    </span>
                    {car.specs.fuelType === 'Electric' && (
                      <span className="px-3 py-1 bg-emerald-500/20 backdrop-blur-md rounded-lg text-[10px] font-black text-emerald-400 border border-emerald-500/20 uppercase tracking-widest flex items-center">
                        <Zap className="w-3 h-3 mr-1" /> EV
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors">{car.make}</h3>
                      <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">{car.model}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white">${car.price.toLocaleString()}</div>
                      <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Starting MSRP</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="flex items-center text-slate-400 text-xs font-bold bg-slate-950/50 p-3 rounded-xl border border-slate-800/50">
                      <Zap className="w-4 h-4 mr-2 text-blue-500" /> {car.specs.acceleration} to 60
                    </div>
                    <div className="flex items-center text-slate-400 text-xs font-bold bg-slate-950/50 p-3 rounded-xl border border-slate-800/50">
                      <Settings className="w-4 h-4 mr-2 text-blue-500" /> {car.specs.hp} HP
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button 
                      onClick={() => onViewDetails(car)}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl transition"
                    >
                      Specifications
                    </button>
                    <button 
                      onClick={() => onAddToCart(car)}
                      className="bg-blue-600 hover:bg-blue-700 p-4 rounded-2xl transition shadow-lg shadow-blue-900/20 active:scale-95"
                    >
                      <ShoppingBag className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-500 font-black text-xs uppercase tracking-[0.3em] mb-6 block">Our Ethos</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-12 tracking-tighter">Beyond the Machine.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                <ShieldCheck className="w-7 h-7 text-blue-500" />
              </div>
              <h4 className="text-xl font-bold text-white">Elite Warranty</h4>
              <p className="text-slate-400 leading-relaxed">Every vehicle comes with our exclusive 3-year comprehensive white-glove warranty.</p>
            </div>
            <div className="space-y-4">
              <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center border border-indigo-500/20">
                <Settings className="w-7 h-7 text-indigo-500" />
              </div>
              <h4 className="text-xl font-bold text-white">Performance Lab</h4>
              <p className="text-slate-400 leading-relaxed">Our master technicians calibrate every engine to peak manufacturer specifications before delivery.</p>
            </div>
            <div className="space-y-4">
              <div className="w-14 h-14 bg-emerald-600/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                <CreditCard className="w-7 h-7 text-emerald-500" />
              </div>
              <h4 className="text-xl font-bold text-white">Seamless Acquisition</h4>
              <p className="text-slate-400 leading-relaxed">Concierge financing and global shipping logistics handled by our dedicated acquisition team.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Inventory: React.FC<{ onAddToCart: (car: Car) => void; onViewDetails: (car: Car) => void }> = ({ onAddToCart, onViewDetails }) => {
  const [filter, setFilter] = useState<CarType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCars = useMemo(() => {
    return CARS.filter(car => {
      const matchesType = filter === 'All' || car.type === filter;
      const matchesSearch = `${car.make} ${car.model}`.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [filter, searchQuery]);

  const categories: (CarType | 'All')[] = ['All', 'Electric', 'Coupe', 'SUV', 'Luxury', 'Sports'];

  return (
    <div className="pt-32 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 space-y-8 md:space-y-0">
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter mb-4">INVENTORY.</h1>
          <p className="text-slate-500 font-medium">Discover {filteredCars.length} available masterpieces.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 w-full md:w-auto">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Filter by Make/Model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 w-full sm:w-72 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-semibold text-white placeholder-slate-600 shadow-xl shadow-black/20"
            />
          </div>
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-2xl p-1.5 overflow-x-auto shadow-xl shadow-black/20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredCars.map((car) => (
          <div key={car.id} className="group bg-slate-900/40 border border-slate-800/60 rounded-[2.5rem] overflow-hidden hover:border-blue-500/40 transition-all duration-500 shadow-2xl">
            <div className="relative h-64 overflow-hidden" onClick={() => onViewDetails(car)}>
              <img src={car.image} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" alt={car.model} />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <div className="bg-white text-slate-950 font-black px-6 py-3 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  Full Details
                </div>
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-white">{car.make} {car.model}</h3>
                  <span className="text-xs text-slate-500 font-black tracking-widest uppercase">{car.year} • {car.type}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/50">
                  <div className="text-[10px] text-slate-600 uppercase font-black mb-1">Performance</div>
                  <div className="text-sm font-bold text-slate-200">{car.specs.hp} HP</div>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/50">
                  <div className="text-[10px] text-slate-600 uppercase font-black mb-1">Max Velocity</div>
                  <div className="text-sm font-bold text-slate-200">{car.specs.topSpeed}</div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 pt-6">
                <div>
                  <div className="text-[10px] text-slate-600 uppercase font-black tracking-widest mb-1">Inquiry Price</div>
                  <span className="text-2xl font-black text-white">${car.price.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => onAddToCart(car)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-8 rounded-2xl transition shadow-lg shadow-blue-600/10 active:scale-95"
                >
                  Reserve
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCars.length === 0 && (
        <div className="text-center py-40 border-2 border-dashed border-slate-800 rounded-[3rem]">
          <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <Filter className="w-8 h-8 text-slate-600" />
          </div>
          <h3 className="text-2xl font-black text-slate-400">Inventory mismatch.</h3>
          <p className="text-slate-600 mt-2 font-medium">Refine your search parameters or speak with our AI Concierge.</p>
          <button onClick={() => {setFilter('All'); setSearchQuery('');}} className="mt-8 text-blue-500 font-bold underline">Reset Filters</button>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const addToCart = (car: Car) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === car.id);
      if (existing) {
        return prev.map(item => item.id === car.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...car, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500 selection:text-white">
        <Navbar 
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
          onToggleCart={() => setIsCartOpen(!isCartOpen)} 
        />
        
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} onViewDetails={setSelectedCar} />} />
          <Route path="/inventory" element={<Inventory onAddToCart={addToCart} onViewDetails={setSelectedCar} />} />
        </Routes>

        <CarDetailModal 
          car={selectedCar} 
          onClose={() => setSelectedCar(null)} 
          onAddToCart={addToCart} 
        />

        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cartItems} 
          onRemove={removeFromCart} 
        />

        <AIChat />

        <footer className="bg-slate-950 border-t border-slate-900 pt-24 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
              <div className="col-span-1 lg:col-span-1">
                <Link to="/" className="flex items-center space-x-2 mb-8">
                  <div className="bg-blue-600 p-2 rounded-xl">
                    <CarFront className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-black tracking-tighter text-white uppercase italic">AutoElite</span>
                </Link>
                <p className="text-slate-500 leading-relaxed font-medium">
                  The standard in luxury automotive acquisition. We define performance through precision and exclusivity.
                </p>
                <div className="mt-8 flex space-x-4">
                  {['Twitter', 'Instagram', 'YouTube'].map(social => (
                    <button key={social} className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-500 hover:text-white hover:border-blue-500 transition-all">
                      <span className="sr-only">{social}</span>
                      <div className="w-5 h-5 bg-current mask-center rounded-sm" />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-8">Navigation</h4>
                <ul className="space-y-4 text-sm font-bold">
                  <li><Link to="/inventory" className="text-slate-500 hover:text-blue-500 transition">Showroom Inventory</Link></li>
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Private Sales</button></li>
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Test Drive Booking</button></li>
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Car Valuation</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-8">Experience</h4>
                <ul className="space-y-4 text-sm font-bold">
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Elite Membership</button></li>
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Service & Repair</button></li>
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Track Days</button></li>
                  <li><button className="text-slate-500 hover:text-blue-500 transition">Acquisition Support</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-8">Join the Elite</h4>
                <p className="text-slate-500 text-sm mb-6 font-medium">Receive updates on our monthly arrivals and private auctions.</p>
                <div className="flex flex-col space-y-3">
                  <input type="email" placeholder="Concierge email" className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-blue-500 outline-none" />
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-xl transition shadow-lg shadow-blue-600/10">Subscribe</button>
                </div>
              </div>
            </div>
            <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-slate-600 text-xs font-black uppercase tracking-widest">
                © 2024 AUTOELITE GLOBAL HOLDINGS. ALL RIGHTS RESERVED.
              </div>
              <div className="flex space-x-8 text-[10px] text-slate-600 font-black uppercase tracking-[0.2em]">
                <button className="hover:text-white transition">Terms</button>
                <button className="hover:text-white transition">Privacy</button>
                <button className="hover:text-white transition">Cookies</button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
