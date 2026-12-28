import { useState } from 'react';
import { 
  Search, 
  Layers, 
  Compass, 
  Plus, 
  Minus, 
  Navigation, 
  Share2, 
  MapPin, 
  ShieldAlert, 
  TrendingUp,
  X,
  Eye,
  Activity
} from 'lucide-react';

export default function InteractiveMapView() {
  const [selectedChip, setSelectedChip] = useState('Hotspots');
  const [selectedMarker, setSelectedMarker] = useState<any>({
    id: 'mark-1',
    title: 'Green Sea Turtle Sighting',
    lat: 'Sector 7-G',
    lng: 'Nesting Site',
    type: 'Nesting Site',
    status: 'ENDANGERED',
    priority: 'Endangered',
    desc: 'Important sea turtle nesting area with ongoing local volunteer observation.',
    distance: '0.8 km away',
    icon: '🐢',
    x: 'left-[42%] top-[56%]'
  });

  const chips = ['Hotspots', 'Rescue Sites', 'Reserves'];

  const markers = [
    {
      id: 'mark-1',
      title: 'Green Sea Turtle Sighting',
      lat: 'Sector 7-G',
      lng: 'Nesting Site',
      type: 'Nesting Site',
      status: 'ENDANGERED',
      priority: 'Endangered',
      desc: 'Important sea turtle nesting area with ongoing local volunteer observation.',
      distance: '0.8 km away',
      icon: '🐢',
      x: 'left-[42%] top-[56%]'
    },
    {
      id: 'mark-2',
      title: 'Illegal Logging Hazard',
      lat: 'Sector Piedmont',
      lng: 'Active Cut',
      type: 'Hazard Report',
      status: 'CRITICAL',
      priority: 'Critical',
      desc: 'Fresh clear-cut stump logs identified. Forest ranger team alerted.',
      distance: '3.4 km away',
      icon: '🌲',
      x: 'left-[24%] top-[38%]'
    },
    {
      id: 'mark-3',
      title: 'Injured Seal Rescue',
      lat: 'Bay Sector',
      lng: 'Sandy Cove',
      type: 'Wildlife Rescue',
      status: 'VULNERABLE',
      priority: 'Vulnerable',
      desc: 'Adult seal entangled in ghost fishing line. Field squad dispatch complete.',
      distance: '1.2 km away',
      icon: '🦭',
      x: 'left-[68%] top-[45%]'
    }
  ];

  const handleMarkerClick = (marker: any) => {
    setSelectedMarker(marker);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans select-none">
      
      {/* 1. Full Screen Satellite Map Background Canvas */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ 
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbf0GxG6JAVoIrW8WtYwB6_hQhtznB2pk-ySqM4o_p_naALbU2otytn8TNM1KydaK3vh7fx4vTbwZqYx3mGk7FgeZWMCVAw4TXU4xnTQEQYOTU4p1H4I-SGefqQNfyy4UYMKDr2gKwrQBN8nLAugzXLcGhA1x8UbNMoqyZ4HdzUwa5bsVxcAeXNPKctca0CTkd3nnDRsWEfiBoMGv5Hi0we6e-h3aOqJMQxPr-wVbutAJUL7HL0GtN')" 
        }}
      />
      <div className="absolute inset-0 bg-black/10 z-0 pointer-events-none" />

      {/* 2. Top Search overlay HUD */}
      <div className="absolute top-4 left-4 right-4 z-20 space-y-3 max-w-md mx-auto">
        <div className="relative group shadow-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5 transition-colors group-focus-within:text-[#003527]" />
          <input 
            type="text" 
            placeholder="Search hotspots, reserves, or rescues..."
            className="w-full h-12 pl-12 pr-4 bg-white/90 backdrop-blur-md border-none rounded-xl focus:ring-2 focus:ring-[#003527] transition-all text-sm placeholder-[#707974]/80 shadow-lg text-[#191c1e]"
          />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar justify-center">
          {chips.map((chip) => (
            <button
              key={chip}
              onClick={() => setSelectedChip(chip)}
              className={`px-4 py-2 rounded-full font-bold text-xs shadow-md whitespace-nowrap transition-all border active:scale-95 ${
                selectedChip === chip 
                  ? 'bg-[#003527] text-white border-transparent' 
                  : 'bg-white/90 backdrop-blur-md text-[#404944] border-white/20'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Clickable Map Markers Overlay HUD */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {markers.map((marker) => (
          <button
            key={marker.id}
            onClick={() => handleMarkerClick(marker)}
            className={`absolute ${marker.x} p-2 bg-white hover:bg-[#b0f0d6] text-xl rounded-full shadow-2xl border-2 border-[#003527] cursor-pointer active:scale-110 hover:scale-105 transition-all pointer-events-auto flex items-center justify-center animate-bounce duration-1500`}
            style={{ animationDelay: marker.id === 'mark-1' ? '0ms' : marker.id === 'mark-2' ? '300ms' : '600ms' }}
          >
            <span>{marker.icon}</span>
            {selectedMarker?.id === marker.id && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ba1a1a] rounded-full border border-white animate-ping" />
            )}
          </button>
        ))}
      </div>

      {/* 4. Right Side Floating Map controls HUD */}
      <div className="absolute right-4 top-1/3 -translate-y-1/2 z-20 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center border border-white/20 hover:bg-[#eceef0] active:scale-95 transition-all text-[#003527]">
          <Layers className="w-5 h-5 stroke-[2]" />
        </button>
        <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center border border-white/20 hover:bg-[#eceef0] active:scale-95 transition-all text-[#003527]">
          <Compass className="w-5 h-5 stroke-[2]" />
        </button>
        <div className="h-[1px] bg-[#bfc9c3]/20" />
        <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center border border-white/20 hover:bg-[#eceef0] active:scale-95 transition-all text-[#003527] font-bold text-lg">
          <Plus className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center border border-white/20 hover:bg-[#eceef0] active:scale-95 transition-all text-[#003527] font-bold text-lg">
          <Minus className="w-5 h-5" />
        </button>
      </div>

      {/* 5. Bottom Detail Sheet HUD */}
      {selectedMarker && (
        <div className="absolute bottom-24 left-4 right-4 z-25 max-w-md mx-auto">
          <div className="bg-white/95 backdrop-blur-md border border-white/40 rounded-3xl p-5 shadow-2xl flex flex-col gap-4 animate-slide-up">
            
            <div className="flex justify-between items-start gap-2">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-wider text-[#707974]">{selectedMarker.type}</span>
                <h3 className="text-lg font-extrabold text-[#003527] tracking-tight">{selectedMarker.title}</h3>
                <p className="text-xs text-[#707974] italic mt-0.5">{selectedMarker.lat} · {selectedMarker.lng}</p>
              </div>

              <button 
                onClick={() => setSelectedMarker(null)}
                className="w-8 h-8 rounded-full hover:bg-[#eceef0]/60 text-[#707974] flex items-center justify-center focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#404944] leading-relaxed">
              {selectedMarker.desc}
            </p>

            <div className="flex items-center gap-1.5 bg-[#b0f0d6]/30 px-3 py-1.5 rounded-xl border border-[#95d3ba]/20 text-[#003527] text-xs font-semibold w-fit">
              <MapPin className="w-4 h-4 text-[#ba1a1a]" />
              <span>{selectedMarker.distance} from your location</span>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button className="flex-1 h-11 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all">
                <Navigation className="w-4 h-4 text-[#b0f0d6] fill-current" />
                <span>Navigate</span>
              </button>
              <button className="px-4 border border-[#bfc9c3]/60 text-[#404944] hover:bg-[#eceef0]/30 rounded-full flex items-center justify-center active:scale-95 transition-all">
                <Share2 className="w-4.5 h-4.5" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
