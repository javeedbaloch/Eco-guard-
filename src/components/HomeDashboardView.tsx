import { useState } from 'react';
import { 
  Leaf, 
  Search, 
  TrendingUp, 
  Compass, 
  ShieldAlert, 
  Megaphone, 
  Bot, 
  Clock, 
  MapPin, 
  AlertTriangle,
  ChevronRight,
  Filter,
  Sparkles
} from 'lucide-react';
import { View } from '../types';

interface HomeDashboardViewProps {
  userName: string;
  onNavigate: (view: View) => void;
  onOpenAssistant: () => void;
}

export default function HomeDashboardView({ userName, onNavigate, onOpenAssistant }: HomeDashboardViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Sample dynamic data
  const stats = {
    activeRescues: 12,
    newObs: 156,
    hectares: '2.4k'
  };

  const alerts = [
    {
      id: 'alt-1',
      level: 'Critical',
      title: 'Injured Sea Turtle at Marine Beach',
      desc: 'Entangled in ghost net. Marine Rescue team requested immediately.',
      distance: '0.8 km away',
      time: '2m ago',
      colorClass: 'border-l-[#ba1a1a]',
      badgeClass: 'bg-[#ffdad6] text-[#93000a]'
    },
    {
      id: 'alt-2',
      level: 'Endangered',
      title: 'Spotted Owl Sighting in High Pines',
      desc: 'Potential nesting site identified. Monitoring requested.',
      distance: '2.4 km away',
      time: '15m ago',
      colorClass: 'border-l-[#72310b]',
      badgeClass: 'bg-[#ffdbcc] text-[#351000]'
    }
  ];

  const nearbySpecies = [
    {
      id: 'sp-1',
      name: 'Azure Kingfisher',
      scientific: 'Alcedo azurea',
      tag: 'Least Concern',
      tagColor: 'bg-[#003527]/80',
      note: 'Common near wetlands',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmXYQlJw3g2tPVbVeUjEVVxi1uUhMIXkzz2Uo8S3V5aewavSHnO5yd1b1ecjPeyNc7U97RFqj8xtWpo3KGubIeLPTvr24qiYzMlQ6lI4GP41DzmpoeK225Df5w0X2U0KtI0T_-yd31qLvlxmuB72a0yQk0MBqgxubOb01nbpJKOGa1u6iOVwgh3bAK2r-pOTQCm-29DTpOJEkiRbQ86e5msI5Dvwe9CqFGmRLV6U2HOEUiqv2YQRyV'
    },
    {
      id: 'sp-2',
      name: 'Red-Necked Wallaby',
      scientific: 'Macropus rufogriseus',
      tag: 'Vulnerable',
      tagColor: 'bg-[#ba1a1a]/80',
      note: 'Spotted at East Ridge',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmW70wcBXTBIFzHX9npU_ad5Z1f-dM41PdQ9gVfsvtNq3XoPZAGpA39q7ya9G4RuJ-48en56IIQmVTSPyM_xOpKOjoe-PVJA2ycGLipHRywEFXLAoCQLvCw658_LkWOwpUTmad-YUe54CeZi1e7bwPVG2FG7ciMQodSbO5dFXHugpGFPH9tDNACBudjQgzl41rOfIipgkFuzVCuKG_nvNyqYhXPb9PCSlEFfdEFyMH45X7xavhmTMa'
    },
    {
      id: 'sp-3',
      name: 'Green Sea Turtle',
      scientific: 'Chelonia mydas',
      tag: 'Threatened',
      tagColor: 'bg-[#531e00]/80',
      note: 'Breeding season active',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9jh9AAJZHXiURqk63bp_VTsSeN2adVwRpmmUd2-_sHk9VXP-o3hLI60Cw5R0EPKSyOpsPiyiGprgxW5-YaakoGCN1xzy_4WrwTr0Ng1d1wpJJrRtJeql9_GumRbP2VRNlC1aeyaqCsB1UEE_Rkwg3SrRZrOU5fVPWXCoDOjtea7GmCpulnVWsIvBWrIhxeuHLfC1SOKo4_iF0yUcwE8TQ52achGty_Eq8KOwdhNCLQ-BfPG3nDL3w'
    },
    {
      id: 'sp-4',
      name: 'Regent Honeyeater',
      scientific: 'Anthochaera phrygia',
      tag: 'Critical',
      tagColor: 'bg-[#ba1a1a]',
      note: 'Rare sighting nearby',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhNAs5RNXycGK_wL3KJYXvX0Sjvvh_VfZ7mby0mlbTN43EGUyX_k3kH8Uo93IDdmAXnB_wasLDjHumExQss9y6oDU5FIaQFQ2_juKx8OJm3Uj7ZH2u8w3jGtmWqXP1oGiEA1p8VF3o5I9j3OMviP82X5Lh_7kYj2gaNQ3LFRri2Qdb7Sku0YJosOZhN56eT34yjptc3FXOYix1P609i-5yNPSoFMHpWFMqOBA8J_wQuqC-ZppFZApE'
    }
  ];

  // Filtering
  const filteredSpecies = nearbySpecies.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.note.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAlerts = alerts.filter(a =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-24 font-sans text-[#191c1e] select-none">
      
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-40 px-4 flex items-center justify-between border-b border-[#eceef0]/80 shadow-sm max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Leaf className="text-[#003527] w-6 h-6 stroke-[2]" />
          <h1 className="text-xl font-bold tracking-tight text-[#003527]">Eco Guard</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-[#b0f0d6] text-[#002117] px-3 py-1 rounded-full border border-[#95d3ba]/30 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#003527] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Synced</span>
          </div>

          <button 
            onClick={() => onNavigate(View.Impact)}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#b0f0d6] active:scale-95 transition-all focus:outline-none shadow-md"
          >
            <img 
              className="w-full h-full object-cover" 
              alt="User avatar" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYwcW0iMw2jBUD1rzNnokHW8bS5n3yW0GKx0oQk1VCigmU7YO7a5-DwIRBVm9TTwuynzIABGAeRPjw-ZAF7TLRP0mCWja_Hsl2q469jbOfhJvFSghImFGt70nSpnRssE1SbqCBRoWCbx1ghw4syKyiKz6weojOYbQg1BHwM5wZnGpaWNqVCp-T1qPqMpy5cP7JGI6U2gPx0rLCvpxVylSC1iAj2TGP4y63fWR5l0Yax26wifzZ4aR9"
            />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 px-4 max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Welcome Section */}
        <section className="pt-2">
          <h2 className="text-sm font-semibold tracking-wider text-[#707974] uppercase">Hello, Steward</h2>
          <p className="text-2xl font-extrabold text-[#003527] tracking-tight">{userName}</p>
        </section>

        {/* Search Bar */}
        <section>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5 transition-colors group-focus-within:text-[#003527]" />
            <input 
              type="text" 
              placeholder="Search species, locations, or alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white border-none rounded-xl focus:ring-2 focus:ring-[#003527] transition-all text-sm placeholder-[#bfc9c3] shadow-[0_4px_12px_rgba(0,53,39,0.02)]"
            />
          </div>
        </section>

        {/* Daily Biodiversity Stats Hero */}
        <section>
          <div className="relative overflow-hidden rounded-2xl bg-[#003527] p-6 text-white shadow-xl">
            {/* Ambient Background Glow lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
            <div className="absolute -right-12 -top-12 w-32 h-32 bg-[#b0f0d6] rounded-full filter blur-3xl opacity-20" />

            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#80bea6] font-semibold">Biodiversity Stewardship</h3>
                  <h2 className="text-xl font-bold tracking-tight mt-1 text-white">Daily Conservation Stats</h2>
                </div>
                <TrendingUp className="text-[#80bea6] w-5 h-5 shrink-0" />
              </div>

              {/* Stats values grid */}
              <div className="grid grid-cols-3 gap-2 py-2">
                <div className="flex flex-col border-r border-white/10">
                  <span className="text-2xl font-bold leading-none">{stats.activeRescues}</span>
                  <span className="text-[10px] text-[#80bea6]/80 font-medium uppercase tracking-wider mt-1.5">Active Rescues</span>
                </div>
                <div className="flex flex-col border-r border-white/10 px-2">
                  <span className="text-2xl font-bold leading-none">{stats.newObs}</span>
                  <span className="text-[10px] text-[#80bea6]/80 font-medium uppercase tracking-wider mt-1.5">New Obs.</span>
                </div>
                <div className="flex flex-col px-2">
                  <span className="text-2xl font-bold leading-none">{stats.hectares}</span>
                  <span className="text-[10px] text-[#80bea6]/80 font-medium uppercase tracking-wider mt-1.5">Protected Hect.</span>
                </div>
              </div>

              {/* View Full Report Trigger */}
              <button 
                onClick={() => onNavigate(View.Impact)}
                className="mt-1 bg-[#b0f0d6] hover:bg-white text-[#002117] w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-sm shadow-md"
              >
                <span>View Full Impact Report</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Quick Actions Grid */}
        <section>
          <div className="grid grid-cols-3 gap-4">
            
            {/* Emergency Action */}
            <button 
              onClick={() => onNavigate(View.Rescue)}
              className="flex flex-col items-center gap-2 focus:outline-none group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#ffdad6] text-[#ba1a1a] flex items-center justify-center shadow-md border border-[#ffdad6]/20 transition-all duration-300 group-hover:scale-105 active:scale-95">
                <AlertTriangle className="w-7 h-7 stroke-[2] fill-[#ba1a1a]/10" />
              </div>
              <span className="text-xs font-semibold text-center text-[#191c1e]">Emergency</span>
            </button>

            {/* Report Action */}
            <button 
              onClick={() => onNavigate(View.Report)}
              className="flex flex-col items-center gap-2 focus:outline-none group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#39b8fd]/10 text-[#006591] flex items-center justify-center shadow-md border border-[#39b8fd]/20 transition-all duration-300 group-hover:scale-105 active:scale-95">
                <Megaphone className="w-7 h-7 stroke-[2]" />
              </div>
              <span className="text-xs font-semibold text-center text-[#191c1e]">Report Incident</span>
            </button>

            {/* AI Assistant Action */}
            <button 
              onClick={onOpenAssistant}
              className="flex flex-col items-center gap-2 focus:outline-none group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#ffdbcc] text-[#531e00] flex items-center justify-center shadow-md border border-[#ffdbcc]/20 transition-all duration-300 group-hover:scale-105 active:scale-95">
                <Sparkles className="w-7 h-7 stroke-[2]" />
              </div>
              <span className="text-xs font-semibold text-center text-[#191c1e]">AI Assistant</span>
            </button>

          </div>
        </section>

        {/* Nearby Alerts section */}
        <section className="flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-lg text-[#003527] tracking-tight">Nearby Alerts</h3>
            <button 
              onClick={() => onNavigate(View.Rescue)}
              className="text-[#006591] text-xs font-bold uppercase tracking-wider hover:underline"
            >
              See All
            </button>
          </div>

          {filteredAlerts.length === 0 ? (
            <p className="text-xs text-[#707974] bg-white p-4 rounded-xl text-center shadow-sm">No matching alerts found.</p>
          ) : (
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3 -mx-4 px-4 scroll-smooth snap-x snap-mandatory">
              {filteredAlerts.map((alert) => (
                <div 
                  key={alert.id}
                  onClick={() => onNavigate(View.Map)}
                  className={`min-w-[280px] w-[280px] bg-white rounded-2xl p-4 flex flex-col gap-2.5 shadow-lg border-l-4 ${alert.colorClass} snap-start cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all border border-[#eceef0]`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${alert.badgeClass}`}>
                      <ShieldAlert className="w-3 h-3" />
                      <span>{alert.level}</span>
                    </span>
                    <span className="text-xs font-medium text-[#707974] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{alert.time}</span>
                    </span>
                  </div>
                  
                  <h4 className="font-bold text-sm text-[#191c1e] leading-snug line-clamp-1">{alert.title}</h4>
                  <p className="text-xs text-[#404944] line-clamp-2">{alert.desc}</p>
                  
                  <div className="flex items-center gap-1.5 mt-1 border-t border-[#eceef0]/50 pt-2 text-[#006591]">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-semibold">{alert.distance}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Species Near You section */}
        <section className="flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-lg text-[#003527] tracking-tight">Species Near You</h3>
            <button 
              onClick={() => onNavigate(View.Identify)}
              className="text-[#006591] text-xs font-bold uppercase tracking-wider hover:underline"
            >
              Analyze
            </button>
          </div>

          {filteredSpecies.length === 0 ? (
            <p className="text-xs text-[#707974] bg-white p-4 rounded-xl text-center shadow-sm">No species matching search.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredSpecies.map((species) => (
                <div 
                  key={species.id}
                  onClick={() => onNavigate(View.Explore)}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_12px_rgba(0,53,39,0.02)] border border-[#eceef0] hover:shadow-md transition-all cursor-pointer group active:scale-98"
                >
                  <div className="relative h-32 w-full bg-[#eceef0] overflow-hidden">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      alt={species.name} 
                      src={species.img}
                    />
                    <div className="absolute top-2 left-2">
                      <span className={`text-[9px] font-extrabold uppercase tracking-wider text-white px-2 py-0.5 rounded-full ${species.tagColor}`}>
                        {species.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 space-y-0.5">
                    <h5 className="text-xs font-bold text-[#191c1e] truncate">{species.name}</h5>
                    <p className="text-[10px] text-[#707974] italic leading-none">{species.scientific}</p>
                    <p className="text-[10px] text-[#404944] font-medium pt-1 line-clamp-1">{species.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}
