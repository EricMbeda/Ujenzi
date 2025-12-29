
import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { 
  Room, 
  HouseState, 
  RoomType, 
  MaterialQuality, 
  FullEstimate,
  Country
} from './types';
import { 
  ROOM_TEMPLATES, 
  MATERIAL_QUALITIES, 
  FOUNDATION_TYPES,
  COUNTRY_CONFIG
} from './constants';
import { RoomCard } from './components/RoomCard';
import { Summary } from './components/Summary';
import { InfoModal } from './components/InfoModal';
import { getAIEstimate } from './services/geminiService';

const App: React.FC = () => {
  const [house, setHouse] = useState<HouseState>({
    location: 'Nairobi',
    country: Country.KENYA,
    rooms: [
      { id: uuidv4(), type: RoomType.LIVING_ROOM, width: 16, length: 20, flooring: 'Hardwood', wallFinish: 'Paint', windows: 3 },
      { id: uuidv4(), type: RoomType.KITCHEN, width: 10, length: 12, flooring: 'Ceramic Tile', wallFinish: 'Paint', windows: 1 },
      { id: uuidv4(), type: RoomType.BEDROOM, width: 12, length: 14, flooring: 'Carpet', wallFinish: 'Paint', windows: 2 },
    ],
    materialQuality: MaterialQuality.STANDARD,
    roofType: 'Asphalt Shingle',
    exteriorFinish: 'Vinyl Siding',
    foundationType: 'Slab',
  });

  const [estimate, setEstimate] = useState<FullEstimate | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [activeModal, setActiveModal] = useState<'labor' | 'code' | 'architects' | null>(null);

  const calculateEstimate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getAIEstimate(house);
      setEstimate(result);
    } catch (err) {
      setError("Failed to generate localized estimate. Check your connection or API key.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [house]);

  const addRoom = (type: RoomType) => {
    const template = ROOM_TEMPLATES.find(t => t.type === type);
    const newRoom: Room = {
      id: uuidv4(),
      type,
      width: template?.defaultW || 12,
      length: template?.defaultL || 12,
      flooring: 'Hardwood',
      wallFinish: 'Paint',
      windows: 1
    };
    setHouse(prev => ({ ...prev, rooms: [...prev.rooms, newRoom] }));
  };

  const updateRoom = (id: string, updates: Partial<Room>) => {
    setHouse(prev => ({
      ...prev,
      rooms: prev.rooms.map(r => r.id === id ? { ...r, ...updates } : r)
    }));
  };

  const removeRoom = (id: string) => {
    setHouse(prev => ({
      ...prev,
      rooms: prev.rooms.filter(r => r.id !== id)
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2 rounded-lg shadow-sm">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11v4m0 0l-2-2m2 2l2-2" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 leading-tight">Jenga Bill'd</h1>
              <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Localized Value Engineering</p>
            </div>
          </div>
          
          <button 
            onClick={calculateEstimate}
            disabled={loading}
            className={`px-6 py-2 rounded-full font-bold transition-all flex items-center space-x-2 ${
              loading 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-100 active:scale-95'
            }`}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-400"></div>
                <span>Estimating...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Generate Value Plan</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Configuration */}
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center mb-6">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm mr-3 font-bold">1</span>
              <h2 className="text-lg font-bold text-slate-800">Market Selection</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Country of Build</label>
                <select 
                  value={house.country}
                  onChange={(e) => setHouse(prev => ({ ...prev, country: e.target.value as Country }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {COUNTRY_CONFIG.map(c => (
                    <option key={c.value} value={c.value}>{c.label} ({c.currency})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">City / Area</label>
                <input 
                  type="text"
                  value={house.location}
                  onChange={(e) => setHouse(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  placeholder="e.g. Nairobi, TX, London"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Quality Tier</label>
                <select 
                  value={house.materialQuality}
                  onChange={(e) => setHouse(prev => ({ ...prev, materialQuality: e.target.value as MaterialQuality }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {MATERIAL_QUALITIES.map(q => (
                    <option key={q.value} value={q.value}>{q.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Foundation</label>
                <select 
                  value={house.foundationType}
                  onChange={(e) => setHouse(prev => ({ ...prev, foundationType: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {FOUNDATION_TYPES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-800 flex items-center">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm mr-3 font-bold">2</span>
                Design the Blocks
              </h2>
              <div className="flex flex-wrap gap-2">
                {ROOM_TEMPLATES.map(t => (
                  <button 
                    key={t.type}
                    onClick={() => addRoom(t.type)}
                    className="p-2 h-10 w-10 flex items-center justify-center rounded-lg bg-white border border-slate-200 hover:border-emerald-400 hover:text-emerald-600 transition-all text-xl"
                  >
                    {t.icon}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {house.rooms.map(room => (
                <RoomCard 
                  key={room.id}
                  room={room}
                  onUpdate={updateRoom}
                  onRemove={removeRoom}
                />
              ))}
              <button 
                onClick={() => addRoom(RoomType.BEDROOM)}
                className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-emerald-300 hover:text-emerald-400 transition-all group min-h-[220px]"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-200 group-hover:border-emerald-300 flex items-center justify-center mb-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="text-sm font-semibold">Stack New Room</span>
              </button>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4">
          <div className="flex flex-col space-y-6 lg:sticky lg:top-24">
             <h2 className="text-lg font-bold text-slate-800 flex items-center">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm mr-3 font-bold">3</span>
                Estimated Investment
              </h2>
              <Summary estimate={estimate} loading={loading} />
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-sm font-medium">
                  {error}
                </div>
              )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
          <p>© 2024 Jenga Bill'd. Optimizing construction one block at a time.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={() => setActiveModal('labor')} className="hover:text-emerald-600 transition-colors">Local Labor Rates</button>
            <button onClick={() => setActiveModal('code')} className="hover:text-emerald-600 transition-colors">Building Codes</button>
            <button onClick={() => setActiveModal('architects')} className="hover:text-emerald-600 transition-colors">Architect Network</button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <InfoModal 
        isOpen={activeModal === 'labor'} 
        onClose={() => setActiveModal(null)} 
        title="Local Labor Rates (Daily Avg - Kenya)"
      >
        <div className="space-y-4">
          <p className="text-slate-600 mb-4 italic text-sm">Current market estimates for skilled and manual labor in construction projects within Kenya (KES per day).</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase">Skilled Mason</span>
              <span className="text-lg font-bold text-slate-800">Ksh 1,500 - 2,500</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase">General Laborer</span>
              <span className="text-lg font-bold text-slate-800">Ksh 600 - 1,000</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase">Electrician</span>
              <span className="text-lg font-bold text-slate-800">Ksh 2,000 - 3,500</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase">Plumber</span>
              <span className="text-lg font-bold text-slate-800">Ksh 2,000 - 3,500</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase">Painter</span>
              <span className="text-lg font-bold text-slate-800">Ksh 1,500 - 2,000</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase">Carpenter</span>
              <span className="text-lg font-bold text-slate-800">Ksh 1,500 - 2,200</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-4">*Rates vary based on specific location (e.g., Nairobi vs. Rural) and complexity of the task.</p>
        </div>
      </InfoModal>

      <InfoModal 
        isOpen={activeModal === 'code'} 
        onClose={() => setActiveModal(null)} 
        title="Kenya National Building Code 2024 Summary"
      >
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <section>
            <h3 className="font-bold text-emerald-700 text-sm uppercase tracking-wider mb-2">Space Requirements (Part VII)</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li><strong>Habitable Rooms:</strong> Minimum floor area of 7.0m² for single occupancy; minimum internal dimension of 2.1m.</li>
              <li><strong>Room Height:</strong> Minimum height of 2.4m from finished floor to ceiling. Sloping ceilings must have a mean height of 2.4m and no part less than 2.1m.</li>
              <li><strong>Kitchens:</strong> Internal walls must be tiled/rendered to at least 1.2m height with non-absorbent material.</li>
            </ul>
          </section>
          
          <section>
            <h3 className="font-bold text-emerald-700 text-sm uppercase tracking-wider mb-2">Structural & Safety (Part IX / XXI)</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li><strong>Wall Thickness:</strong> Standard external masonry walls should be a minimum of 200mm thick for stability.</li>
              <li><strong>Foundations:</strong> Must be designed to safely transmit loads to ground; strip foundations for single storeys must be at least 600mm wide for load-bearing walls.</li>
              <li><strong>Fire Safety:</strong> Domestic residences must have at least 30-60 minutes of fire resistance for floors and separating walls.</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-emerald-700 text-sm uppercase tracking-wider mb-2">Siting & Environment (Part II / X)</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li><strong>Frontage:</strong> Open space in front must be at least 6m wide measured at right angles.</li>
              <li><strong>Lighting:</strong> Total window area must be at least 1/10th of the floor area for proper natural lighting.</li>
              <li><strong>Water:</strong> Compulsory drainage installation required; buildings cannot be erected over existing sewers.</li>
            </ul>
          </section>
        </div>
      </InfoModal>

      <InfoModal 
        isOpen={activeModal === 'architects'} 
        onClose={() => setActiveModal(null)} 
        title="Verified Architect Network"
      >
        <div className="space-y-4">
          <p className="text-slate-600 mb-4 text-sm">Connect with local professionals registered with the Board of Registration of Architects and Quantity Surveyors (BORAQS).</p>
          <div className="space-y-3">
            {[
              { name: "Arch. David Mutua", firm: "Urban Bloom Studios", contact: "+254 711 000 111", email: "david@urbanbloom.ke" },
              { name: "Arch. Sarah Kimani", firm: "Rift Valley Design", contact: "+254 722 555 999", email: "sarah@rvdesign.com" },
              { name: "Arch. James Otieno", firm: "Otieno & Associates", contact: "+254 733 444 888", email: "james@associatearch.ke" },
              { name: "Arch. Maria Wanjiru", firm: "EcoBuild Kenya", contact: "+254 700 888 222", email: "maria@ecobuild.co.ke" }
            ].map((arch, i) => (
              <div key={i} className="p-4 border border-slate-100 rounded-xl hover:bg-emerald-50 transition-colors group">
                <h4 className="font-bold text-slate-800 group-hover:text-emerald-700">{arch.name}</h4>
                <p className="text-xs text-slate-500 mb-2">{arch.firm}</p>
                <div className="flex space-x-4 text-xs font-semibold">
                  <span className="flex items-center text-slate-600">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.405 5.405l.773-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                    {arch.contact}
                  </span>
                  <span className="flex items-center text-slate-600">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
                    {arch.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </InfoModal>
    </div>
  );
};

export default App;
