import { useState } from 'react';
import { 
  Award, 
  CheckCircle, 
  Activity, 
  MapPin, 
  Globe, 
  TreePine, 
  TrendingUp, 
  Calendar,
  Sparkles,
  Zap,
  Users
} from 'lucide-react';

interface ImpactDashboardViewProps {
  userName: string;
}

export default function ImpactDashboardView({ userName }: ImpactDashboardViewProps) {
  const [joinedMission, setJoinedMission] = useState(false);

  // Dynamic footprint metrics
  const stats = [
    { label: 'Species Identified', value: '142', sub: '+12 this week', icon: '🔍', colorClass: 'text-blue-600 bg-blue-50' },
    { label: 'Rescues Assisted', value: '24', sub: 'Active squad level 3', icon: '🩹', colorClass: 'text-[#ba1a1a] bg-red-50' },
    { label: 'Reports Submitted', value: '57', sub: '92% verification rate', icon: '📝', colorClass: 'text-cyan-600 bg-cyan-50' },
    { label: 'Hectares Protected', value: '4.2', sub: 'Piedmont forest sector', icon: '🌳', colorClass: 'text-emerald-600 bg-emerald-50' }
  ];

  const badges = [
    { name: 'First Responder', icon: '🚨', desc: 'Assisted in first field rescue', earned: true },
    { name: 'Species Master', icon: '🦉', desc: 'Identified 100+ native species', earned: true },
    { name: 'Earth Guardian', icon: '🌍', desc: '10+ reports verified successfully', earned: true },
    { name: 'Mission Leader', icon: '🏕️', desc: 'Coordinated 5 field activities', earned: true },
    { name: 'Peak Explorer', icon: '🏔️', desc: 'Mapped alpine flora sectors', earned: true },
    { name: 'Top Contributor', icon: '👑', desc: 'Unlock at level 25', earned: false }
  ];

  const carbonData = [
    { month: 'Jan', val: 120 },
    { month: 'Feb', val: 140 },
    { month: 'Mar', val: 180 },
    { month: 'Apr', val: 210 },
    { month: 'May', val: 240 },
    { month: 'Jun', val: 290 }
  ];

  const logs = [
    { id: 'log-1', action: 'Identified Endangered Orchid', impact: '+50 Impact', date: 'Today, 10:30', tag: 'identify', color: 'bg-blue-50 text-blue-700' },
    { id: 'log-2', action: 'Assisted Sea Turtle Rescue', impact: '+250 Impact', date: 'Yesterday, 14:15', tag: 'rescue', color: 'bg-red-50 text-red-700' },
    { id: 'log-3', action: 'Illegal Logging Report Logged', impact: '+100 Impact', date: '3 days ago', tag: 'report', color: 'bg-cyan-50 text-cyan-700' }
  ];

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-24 font-sans text-[#191c1e] select-none">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-40 px-4 flex items-center justify-between border-b border-[#eceef0]/80 shadow-sm max-w-7xl mx-auto">
        <h1 className="text-xl font-bold tracking-tight text-[#003527]">Conservation Footprint</h1>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#b0f0d6] shadow-sm">
          <img 
            className="w-full h-full object-cover" 
            alt="Alex Rivera Profile" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYwcW0iMw2jBUD1rzNnokHW8bS5n3yW0GKx0oQk1VCigmU7YO7a5-DwIRBVm9TTwuynzIABGAeRPjw-ZAF7TLRP0mCWja_Hsl2q469jbOfhJvFSghImFGt70nSpnRssE1SbqCBRoWCbx1ghw4syKyiKz6weojOYbQg1BHwM5wZnGpaWNqVCp-T1qPqMpy5cP7JGI6U2gPx0rLCvpxVylSC1iAj2TGP4y63fWR5l0Yax26wifzZ4aR9"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 px-4 max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Profile Card Summary */}
        <section>
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#eceef0] flex flex-col sm:flex-row items-center gap-5">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#b0f0d6] shadow-lg">
              <img 
                className="w-full h-full object-cover" 
                alt="Profile picture" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYwcW0iMw2jBUD1rzNnokHW8bS5n3yW0GKx0oQk1VCigmU7YO7a5-DwIRBVm9TTwuynzIABGAeRPjw-ZAF7TLRP0mCWja_Hsl2q469jbOfhJvFSghImFGt70nSpnRssE1SbqCBRoWCbx1ghw4syKyiKz6weojOYbQg1BHwM5wZnGpaWNqVCp-T1qPqMpy5cP7JGI6U2gPx0rLCvpxVylSC1iAj2TGP4y63fWR5l0Yax26wifzZ4aR9"
              />
            </div>

            <div className="text-center sm:text-left space-y-1 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5">
                <h2 className="text-2xl font-extrabold text-[#003527] tracking-tight">{userName || 'Alex Rivera'}</h2>
                <span className="bg-[#b0f0d6] text-[#002117] px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider self-center">
                  Digital Steward
                </span>
              </div>
              <p className="text-xs text-[#707974] font-medium">Steward ID: #EG-88219 · Verified Responder</p>

              <div className="flex justify-center sm:justify-start gap-4 pt-2">
                <div className="flex flex-col">
                  <span className="text-sm font-black text-[#003527]">12,450</span>
                  <span className="text-[10px] text-[#707974] uppercase tracking-wider">Impact Score</span>
                </div>
                <div className="w-[1px] bg-[#bfc9c3]/30 h-8 self-center" />
                <div className="flex flex-col">
                  <span className="text-sm font-black text-[#003527]">18</span>
                  <span className="text-[10px] text-[#707974] uppercase tracking-wider">Active Missions</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Level Progress Card */}
        <section>
          <div className="bg-[#003527] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-24 h-24 bg-[#b0f0d6] rounded-full filter blur-3xl opacity-10 pointer-events-none" />
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#80bea6]">Current Level Rank</span>
                <h3 className="text-lg font-black tracking-tight mt-0.5">Forest Guardian (Lvl 24)</h3>
              </div>
              <Zap className="text-[#b0f0d6] w-5 h-5 shrink-0" />
            </div>

            {/* Progress bar */}
            <div className="mt-5 space-y-2">
              <div className="flex justify-between text-xs text-[#80bea6]">
                <span>72% Progress</span>
                <span>2,550 points to "Mountain Sentinel"</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-0.5">
                <div className="h-full bg-[#b0f0d6] rounded-full transition-all duration-1000" style={{ width: '72%' }} />
              </div>
            </div>
          </div>
        </section>

        {/* Footprint Grid */}
        <section className="space-y-3">
          <h3 className="font-bold text-lg text-[#003527] px-1 tracking-tight">Conservation Footprint</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-5 border border-[#eceef0] shadow-sm flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <span className="text-2xl filter drop-shadow">{stat.icon}</span>
                  <span className="text-[9px] font-black uppercase tracking-wider text-[#707974]">{stat.sub}</span>
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-2xl font-black text-[#003527] leading-none">{stat.value}</h4>
                  <p className="text-[11px] text-[#404944] font-semibold leading-relaxed">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Environmental Offset: Carbon Sequestered Bar Chart (Custom crafted) */}
        <section className="space-y-3">
          <div className="flex justify-between items-end px-1">
            <div>
              <h3 className="font-bold text-lg text-[#003527] tracking-tight">Environmental Offset</h3>
              <p className="text-xs text-[#707974] mt-0.5">Total carbon footprint sequestered: <strong className="text-[#003527]">840 kg</strong></p>
            </div>
            <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full">
              <TrendingUp className="w-4 h-4" />
              <span>+12% this month</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#eceef0] shadow-sm">
            {/* Custom crafted CSS graph */}
            <div className="flex items-end justify-between h-48 pt-6 pb-2 px-2 border-b border-[#eceef0]">
              {carbonData.map((d) => {
                const maxVal = 300;
                const pct = (d.val / maxVal) * 100;
                return (
                  <div key={d.month} className="flex flex-col items-center gap-3 w-10 group">
                    <div className="relative w-full flex justify-center">
                      {/* Tooltip value */}
                      <span className="absolute -top-7 scale-0 group-hover:scale-100 bg-[#003527] text-[#b0f0d6] font-bold text-[9px] px-1.5 py-0.5 rounded shadow transition-all whitespace-nowrap">
                        {d.val} kg
                      </span>
                      {/* Bar */}
                      <div 
                        className="w-6 md:w-8 bg-radial-gradient from-[#b0f0d6] to-[#003527] hover:brightness-110 rounded-t-lg transition-all duration-1000 ease-out shadow-inner"
                        style={{ height: `${pct}%`, minHeight: '12px' }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#707974]">{d.month}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-[10px] text-center text-[#707974] pt-3 leading-none font-medium">Monthly sequestered equivalent carbon offset (CO2e kg)</p>
          </div>
        </section>

        {/* Achievement Badges section */}
        <section className="space-y-3">
          <h3 className="font-bold text-lg text-[#003527] px-1 tracking-tight">Achievement Badges</h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {badges.map((badge) => (
              <div 
                key={badge.name}
                className={`min-w-[140px] w-[140px] rounded-2xl p-4 flex flex-col items-center text-center gap-2 border shadow-sm transition-all active:scale-95 ${
                  badge.earned 
                    ? 'bg-white border-[#eceef0] hover:shadow-md' 
                    : 'bg-white/40 border-[#eceef0]/60 opacity-50 select-none'
                }`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow ${
                  badge.earned ? 'bg-[#b0f0d6]/20' : 'bg-[#eceef0]'
                }`}>
                  <span>{badge.icon}</span>
                </div>
                <h4 className="font-extrabold text-xs text-[#191c1e] line-clamp-1">{badge.name}</h4>
                <p className="text-[9px] text-[#707974] leading-relaxed line-clamp-2">{badge.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contribution Timeline */}
        <section className="space-y-3">
          <h3 className="font-bold text-lg text-[#003527] px-1 tracking-tight">Contribution Timeline</h3>
          <div className="bg-white rounded-3xl p-5 border border-[#eceef0] shadow-sm divide-y divide-[#eceef0]/60">
            {logs.map((log) => (
              <div key={log.id} className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${log.color}`}>
                    {log.tag === 'identify' ? '🔍' : log.tag === 'rescue' ? '🩹' : '📝'}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-[#191c1e]">{log.action}</h4>
                    <span className="text-[9px] text-[#707974] font-medium flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>{log.date}</span>
                    </span>
                  </div>
                </div>

                <div className="bg-[#b0f0d6] text-[#002117] text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm">
                  {log.impact}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action: Join Local Mission Banner */}
        <section>
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-44 flex flex-col justify-end p-6 text-white group border border-[#eceef0]/30">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-103"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA-GIGS9Yh61iWlPk3tESh_j922mm52c2nBm31x7CRiymt8o1WbxdG5y3B9tBIWOtT57GBcZE4a8HF6G--4WtNEuS1BOZr1xhLktQqMS1804tvXuJrvUa05q15hh3C0L-Ajx_XPjw9shOKKsVFgFqkIL5BkCiRIxqfGiXL8_ODi8hJYNYdOPt3Yb4qnXM8YKQoLutVfgO1DV8CDfW_REUdYRfbfTJ4xGUAybtHRebuSgXHYmHCHYMca')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#003527]/90 via-[#003527]/50 to-transparent z-10" />

            <div className="relative z-20 space-y-3">
              <div>
                <h3 className="text-white font-extrabold text-lg tracking-tight">Step up to the front lines.</h3>
                <p className="text-white/80 text-[11px] leading-relaxed max-w-sm">Join Local Mission to help with sea turtle nests and local forest patrols.</p>
              </div>

              {joinedMission ? (
                <div className="w-full h-11 bg-[#b0f0d6] text-[#002117] rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-lg">
                  <CheckCircle className="w-4.5 h-4.5" />
                  <span>Joined Local Piedmont Mission Squad!</span>
                </div>
              ) : (
                <button 
                  onClick={() => setJoinedMission(true)}
                  className="h-11 bg-white hover:bg-[#b0f0d6] text-[#003527] rounded-full font-bold text-xs px-6 flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md focus:outline-none"
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Join Local Mission</span>
                </button>
              )}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
