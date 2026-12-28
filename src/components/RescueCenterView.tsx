import { useState } from 'react';
import { 
  HeartHandshake, 
  MapPin, 
  Calendar, 
  Activity, 
  ShieldAlert, 
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

interface RescueCenterViewProps {
  onNavigateToReport: () => void;
}

export default function RescueCenterView({ onNavigateToReport }: RescueCenterViewProps) {
  const [joinedCaseId, setJoinedCaseId] = useState<string | null>(null);

  const cases = [
    {
      id: 'case-1',
      title: 'Injured Green Sea Turtle',
      team: 'Marine Coast Guard (Squad 7)',
      distance: '0.8 km away',
      status: 'LIVE',
      date: 'Today, 14:15',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_YR4Ba2xmxKml9h7KwU_1IN38Wc9cPJRM03Nh8bz1E-BtV2LK21TKAS0V3qYgnkEMe0xkS2__4QsqOz_iIud9v0SY4wEbQMZhj4ZCRc-gBnZ3BnMEOunKV6aLJNqrHfWe2pzU_kQBWAcUttZuaqw3GJCHmq3F75jSFbT6VnSY1AJDndjeSDj0dqAwg8fEQQes712O8dv0FSzhEaHM8JW4mqy6H01YkZ0pYNoIAamGV4xDHsp7nrmJ',
      desc: 'Found entangled in a heavy commercial ghost net at Sandy Beach. Local team dispatched with surgical shears.',
      timeline: { reported: true, rescued: true, released: false }
    },
    {
      id: 'case-2',
      title: 'Exotic Sanctuary Bird Care',
      team: 'Aviation Aviary Sanctuary',
      distance: '3.1 km away',
      status: 'IN REVIEW',
      date: 'Yesterday, 11:30',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4XvkaJqbQ16Flwkr5o8L5tf7KxWRmoubN_zf79Fh5lTOIHk-7nlGuKirrfKieYal0wlGnSx-TxGWW17HouiV5kvThwO7javUPphYPUoYTc41vgBqmMW3SUX-JsdxgeFfCdJxEkrmDbpjDhOsABeFlCF28c0dfHfFfO1gPdJev3I6ZXy76RMef-qPutHmmwObtahuejaVDr4kKVa5VRU-gyc_cYYlG6ZY7e803EuHffoM0z0_vG0rB',
      desc: 'Injured wing rehab. Bird is responding well to food intake and localized muscle treatment therapies.',
      timeline: { reported: true, rescued: true, released: true }
    }
  ];

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-24 font-sans text-[#191c1e] select-none">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-40 px-4 flex items-center justify-between border-b border-[#eceef0]/80 shadow-sm max-w-7xl mx-auto">
        <h1 className="text-xl font-bold tracking-tight text-[#003527]">Wildlife Rescues</h1>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#b0f0d6] shadow-sm">
          <img 
            className="w-full h-full object-cover" 
            alt="Rescue coordinator" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8VF4BCD5KXElc7VmoOMmA8spZaKBlLiTSgVl2qerOCSYhMMcZPBVDdufJ1_5l6oiaCzsAkL20PeGZOpROsq-rtLjetiqfZ-OTqPDbAfRw8xJBQ7CGq8Ca1s-46KCV1vWUazuthm5XB4QzwqYDwSSYuvq6kQLodHYtIJCQnt8O8wi4jn2NHUTDO2JrGLQdiuYlu1cgH-b1YF_ZZkowx9-uxKB4_N-PpiThpD_shDM7yV-s66n4W45j"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 px-4 max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Urgent Alert Banner */}
        <section>
          <div className="bg-[#ffdad6] border border-[#ffb4ab] rounded-3xl p-5 flex items-start gap-4 shadow-sm text-[#410002]">
            <AlertTriangle className="w-8 h-8 text-[#ba1a1a] shrink-0 stroke-[2]" />
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-[#ba1a1a] tracking-tight">Urgent Case Coordination</h3>
              <p className="text-xs text-[#93000a] leading-relaxed">
                Emergency turtle rescue dispatch near Shore Sector. Stewards with level 15+ or First Responder badges are requested immediately to support logistics.
              </p>
            </div>
          </div>
        </section>

        {/* Rescue Cases Lists */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-lg text-[#003527] tracking-tight">Ongoing Rescues</h3>
            <button 
              onClick={onNavigateToReport}
              className="text-[#006591] text-xs font-bold uppercase tracking-wider hover:underline"
            >
              Report Emergency
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cases.map((cs) => (
              <div 
                key={cs.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#eceef0] hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Case Image header */}
                <div className="h-52 relative overflow-hidden bg-[#eceef0]">
                  <img className="w-full h-full object-cover" alt={cs.title} src={cs.image} />
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-3.5 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border border-white/10 shadow">
                    <Clock className="w-3.5 h-3.5 text-[#b0f0d6]" />
                    <span>{cs.date}</span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md ${
                      cs.status === 'LIVE' ? 'bg-[#ba1a1a] text-white animate-pulse' : 'bg-green-600 text-white'
                    }`}>
                      {cs.status}
                    </span>
                  </div>
                </div>

                {/* Case Details */}
                <div className="p-6 flex-1 flex flex-col gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-[#707974] tracking-wider block">{cs.team}</span>
                    <h4 className="font-extrabold text-lg text-[#003527] tracking-tight">{cs.title}</h4>
                    <p className="text-xs text-[#404944] leading-relaxed pt-1">{cs.desc}</p>
                  </div>

                  {/* Progressive Stepper Timeline indicator */}
                  <div className="bg-[#f7f9fb] p-4 rounded-2xl border border-[#eceef0] flex items-center justify-between">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        cs.timeline.reported ? 'bg-[#003527] text-[#b0f0d6]' : 'bg-[#bfc9c3]/50 text-white'
                      }`}>✓</div>
                      <span className="text-[9px] font-bold text-[#707974] uppercase tracking-wider">Reported</span>
                    </div>

                    <div className={`h-[1.5px] flex-1 mx-1.5 -mt-3.5 ${cs.timeline.rescued ? 'bg-[#003527]' : 'bg-[#bfc9c3]/40'}`} />

                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        cs.timeline.rescued ? 'bg-[#003527] text-[#b0f0d6]' : 'bg-[#bfc9c3]/50 text-white'
                      }`}>✓</div>
                      <span className="text-[9px] font-bold text-[#707974] uppercase tracking-wider">Rescued</span>
                    </div>

                    <div className={`h-[1.5px] flex-1 mx-1.5 -mt-3.5 ${cs.timeline.released ? 'bg-[#003527]' : 'bg-[#bfc9c3]/40'}`} />

                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        cs.timeline.released ? 'bg-[#003527] text-[#b0f0d6]' : 'bg-[#bfc9c3]/50 text-white'
                      }`}>✓</div>
                      <span className="text-[9px] font-bold text-[#707974] uppercase tracking-wider">Released</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#006591] px-1">
                    <MapPin className="w-4 h-4 text-[#ba1a1a]" />
                    <span>Located {cs.distance} from you</span>
                  </div>

                  {/* Actions buttons */}
                  <div className="pt-2">
                    {joinedCaseId === cs.id ? (
                      <div className="w-full h-11 bg-[#b0f0d6] text-[#002117] rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-inner border border-[#95d3ba]/20">
                        <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                        <span>Registered as Local Volunteer!</span>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setJoinedCaseId(cs.id)}
                        className="w-full h-11 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md focus:outline-none"
                      >
                        <HeartHandshake className="w-4 h-4 text-[#b0f0d6] shrink-0" />
                        <span>Volunteer for Rescue</span>
                      </button>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
