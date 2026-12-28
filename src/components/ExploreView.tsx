import React, { useState } from 'react';
import { 
  Search, 
  Star, 
  Bookmark, 
  MapPin, 
  ArrowRight, 
  Award, 
  Activity, 
  Info,
  CheckCircle,
  X,
  Footprints,
  Bird,
  Droplets,
  Sprout,
  Dna
} from 'lucide-react';

interface ExploreViewProps {
  onNavigateToMap: () => void;
}

export default function ExploreView({ onNavigateToMap }: ExploreViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [selectedSpecies, setSelectedSpecies] = useState<any | null>(null);

  // Status mapping
  const statuses = [
    { label: 'All', value: 'All' },
    { label: 'Endangered', value: 'ENDANGERED', color: 'bg-[#ffdad6] text-[#93000a]' },
    { label: 'Vulnerable', value: 'VULNERABLE', color: 'bg-[#ffdbcc] text-[#351000]' },
    { label: 'Least Concern', value: 'LEAST CONCERN', color: 'bg-[#b0f0d6] text-[#002117]' }
  ];

  // Full high-quality mock database matching screenshots
  const speciesList = [
    {
      id: 'spec-day',
      name: 'Snow Leopard',
      scientific: 'Panthera uncia',
      status: 'ENDANGERED',
      category: 'Mammals',
      distance: 'Subalpine / Alpine ranges',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBw67mfxeCiSA68IvL66t06uT-WzOPJB1sUI8zvK4kFIKMRwIzBpjEfg4YNq2yjc6uGwrWGyxnabEA9XHmzdVYI5iW5Pk_Gbqf4f5ipyYC8AlUHYkCFKYQvanTyPjRI_XBqc3-_ZxKwPlPRLYY3KhhWWj3OsZkZBf6XuqXfNaG77rCTkKDmOjFBE8pj16il-E3udphnNVxa-Tr0FDPB42RbW8KR_LrjxMt4V4asoE37WoQiL_sEkoy',
      desc: 'The Snow Leopard is a majestic big cat native to the rugged mountain ranges of Central and South Asia. It is perfectly adapted to cold, harsh climates with thick fur and wide paws acting as natural snowshoes.'
    },
    {
      id: 'spec-1',
      name: 'Blue Morpho',
      scientific: 'Morpho menelaus',
      status: 'LEAST CONCERN',
      category: 'Insects',
      distance: '2.4km away',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYMa2sX0N5i47FiWK1FCfxjuZAZ8D0NV9YtuQ4Y8gSmsp40mMpYTcV6_4Kl98F09yN7AVQs6jnXSVmWdJDgaQYSciyFcrQdg0uJeDbvIFJ_Rf7BpJQ6gYOjzJyOStA56_jm8GlFsgNaiAfrE1h8GK-OXfyNvaKm_apLO_5EECeAEA2xxUdnxeZx65RXhPvdIQD4rmWBWWrNY9uO0Xi4X4j0id3dh3lUfLrjN4u42bx74b2JzacBKp1',
      desc: 'A vibrant neotropical butterfly with iridescent blue wings. The microscopic scales on their wings reflect light to create a dazzling blue coloration that shifts as they fly.'
    },
    {
      id: 'spec-2',
      name: 'Red Panda',
      scientific: 'Ailurus fulgens',
      status: 'ENDANGERED',
      category: 'Mammals',
      distance: '5.1km away',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdzSp_JVV7f8FhLVON6NKq685-BLYv2sfsBYZhQt-ejhDKBnFXHOiAX_ygZteW-BkrXsg5fNhiE0OII3bEsWuX6R2ZmJl0EUQN4GUVjYUEfgTDUgHMn9Smdh1XufkxSwk4-7uTGSe9ugTG3SWJXHW2hQKgJAc82SJxk7C6B7U4NJIJmHfEMfnQf7yPicgzHtiNv5atnMZ9dEleV8-0R7eDJ4YSoW5nvnRynqBOytSWFIw73J2SzShc',
      desc: 'A small, arboreal mammal native to the eastern Himalayas. It features reddish-brown fur, a long shaggy tail, and has a diet consisting primarily of bamboo.'
    },
    {
      id: 'spec-3',
      name: 'African Elephant',
      scientific: 'Loxodonta africana',
      status: 'VULNERABLE',
      category: 'Mammals',
      distance: '12km away',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPde9x63ZD-3qaSsgYUHzKFIn3qyWTmMRPIZTFV3OwJig_yr7-vxGhvn69m8jKQZxLw9tua7ti6oJOUqML9QFCj4P-Tob2on31VcBgZLY6xTeFpiTYZ9CG_HRilFcdMuhUHoSsAfY8Y96VW1t7BmJKDg29ojLz3LkloxhV3HZdjs91iQF4tZy0SIb0Juybucax7I374OmW4q4Y8jN2rlJNt8iuC9QiweK27RwaICBBUqd1LOMn3XvT',
      desc: 'The largest land animal on Earth, African Elephants are highly intelligent and social creatures. They are key ecosystem engineers, maintaining pathways and creating vital watering holes for other species.'
    }
  ];

  // Bookmark Toggle
  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarked.includes(id)) {
      setBookmarked(bookmarked.filter(b => b !== id));
    } else {
      setBookmarked([...bookmarked, id]);
    }
  };

  // Filter logic
  const filteredSpecies = speciesList.filter(s => {
    // Search query filter
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.scientific.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Status filter
    const matchesStatus = selectedStatus === 'All' || s.status === selectedStatus;

    // Category filter
    const matchesCategory = !selectedCategory || s.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Handle newsletter subscription
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setTimeout(() => {
        setNewsletterSuccess(false);
        setNewsletterEmail('');
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-24 font-sans text-[#191c1e] select-none">
      
      {/* Top Header Placeholder */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-40 px-4 flex items-center justify-between border-b border-[#eceef0]/80 shadow-sm max-w-7xl mx-auto">
        <h1 className="text-xl font-bold tracking-tight text-[#003527]">Explore Species</h1>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#b0f0d6] shadow-sm">
          <img 
            className="w-full h-full object-cover" 
            alt="Conservationist" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1kmnE-3vo-g0eGg7Bh4vxYvINtywl_MSoJRUNNvkbD559NQtqWqJ3pwwGCqmDTVYaM2aG1mqDY-qukPhAhRdpSAoAzaCqKN6fmrzjMyFNeHkRHvtSaiabO-7nqwrVK_rLmxqo2Agu26g47ecEYD5-A2a-8-UG3NrhMZtypyV4TGpX85UfIx1EzzGvN4haOEfbeT1I46bx1fXL4aJY89g-tb_FhYBCbaED3QDF9aXREqoLFu9hdO6B"
          />
        </div>
      </header>

      <main className="pt-20 px-4 max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Search Input and status pills */}
        <section className="space-y-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5 transition-colors group-focus-within:text-[#003527]" />
            <input 
              type="text" 
              placeholder="Search species or taxonomy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white border-none rounded-xl focus:ring-2 focus:ring-[#003527] transition-all text-sm placeholder-[#bfc9c3] shadow-[0_4px_12px_rgba(0,53,39,0.02)]"
            />
          </div>

          {/* Interactive Status Filter Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {statuses.map((item) => (
              <button
                key={item.value}
                onClick={() => setSelectedStatus(item.value)}
                className={`px-4 py-2 rounded-full font-semibold text-xs whitespace-nowrap border transition-all select-none active:scale-95 ${
                  selectedStatus === item.value 
                    ? 'bg-[#003527] text-white border-transparent shadow-sm' 
                    : 'bg-white text-[#404944] border-[#bfc9c3]/30 hover:bg-[#eceef0]/30'
                }`}
              >
                {item.value !== 'All' && (
                  <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${
                    item.value === 'ENDANGERED' ? 'bg-[#ba1a1a]' : 
                    item.value === 'VULNERABLE' ? 'bg-[#72310b]' : 'bg-[#003527]'
                  }`} />
                )}
                {item.label}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Species of the Day (Always Snow Leopard unless filtered out) */}
        {filteredSpecies.some(s => s.id === 'spec-day') && (
          <section>
            <div 
              onClick={() => setSelectedSpecies(speciesList[0])}
              className="relative w-full h-[380px] rounded-3xl overflow-hidden shadow-xl group cursor-pointer border border-[#eceef0]/50"
            >
              {/* Image Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${speciesList[0].img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002117] via-transparent to-transparent opacity-90 z-10" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2 z-20">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffdbcc] text-[#76330d] rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                  <Star className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>Species of the Day</span>
                </div>
                
                <h2 className="text-white text-2xl font-black leading-tight drop-shadow">{speciesList[0].name}</h2>
                <p className="text-white/80 text-sm italic font-light leading-none">{speciesList[0].scientific}</p>
                
                <div className="pt-4 flex gap-3">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedSpecies(speciesList[0]); }}
                    className="bg-white text-[#003527] px-6 py-3 rounded-full font-bold text-xs hover:bg-[#b0f0d6] active:scale-95 transition-all shadow-md focus:outline-none"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={(e) => toggleBookmark(speciesList[0].id, e)}
                    className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 active:scale-95 transition-all shadow-md focus:outline-none"
                  >
                    <Bookmark className={`w-4.5 h-4.5 ${bookmarked.includes(speciesList[0].id) ? 'fill-current text-[#b0f0d6]' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Featured Categories list of square cards */}
        <section className="space-y-3">
          <h3 className="font-bold text-lg text-[#003527] px-1 tracking-tight">Featured Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
            {[
              { name: 'Mammals', icon: Footprints, color: 'bg-orange-50 text-[#72310b]' },
              { name: 'Birds', icon: Bird, color: 'bg-blue-50 text-[#006591]' },
              { name: 'Marine Life', icon: Droplets, color: 'bg-cyan-50 text-[#004c6e]' },
              { name: 'Plants', icon: Sprout, color: 'bg-[#b0f0d6]/20 text-[#003527]' },
              { name: 'Fungi', icon: Dna, color: 'bg-purple-50 text-[#531e00]' }
            ].map((cat) => (
              <div 
                key={cat.name}
                onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                className={`rounded-2xl p-5 flex flex-col items-center justify-center gap-3 transition-all cursor-pointer shadow-sm select-none border border-[#eceef0] active:scale-95 ${
                  selectedCategory === cat.name 
                    ? 'bg-[#003527] text-white border-transparent ring-2 ring-[#003527]/20 scale-102' 
                    : 'bg-white hover:bg-[#eceef0]/30'
                }`}
              >
                <cat.icon className={`w-10 h-10 stroke-[1.2] ${selectedCategory === cat.name ? 'text-[#b0f0d6]' : cat.color}`} />
                <span className="font-bold text-xs">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Nearby Species Cards List */}
        <section className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-lg text-[#003527] tracking-tight">Nearby Species</h3>
            <button 
              onClick={onNavigateToMap}
              className="text-[#006591] text-xs font-bold flex items-center gap-1 hover:underline"
            >
              <span>View Map</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredSpecies.filter(s => s.id !== 'spec-day').map((species) => (
              <div 
                key={species.id}
                onClick={() => setSelectedSpecies(species)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer border border-[#eceef0]"
              >
                <div className="h-48 relative overflow-hidden bg-[#eceef0]">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    alt={species.name} 
                    src={species.img}
                  />
                  <div className="absolute top-3 left-3 bg-[#003527]/85 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#b0f0d6]" />
                    <span>{species.distance}</span>
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-1">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-base text-[#191c1e] line-clamp-1">{species.name}</h4>
                    <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 ${
                      species.status === 'ENDANGERED' ? 'bg-[#ffdad6] text-[#93000a]' :
                      species.status === 'VULNERABLE' ? 'bg-[#ffdbcc] text-[#76330d]' : 'bg-[#b0f0d6] text-[#002117]'
                    }`}>
                      {species.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#707974] italic leading-none">{species.scientific}</p>
                </div>
              </div>
            ))}

            {filteredSpecies.filter(s => s.id !== 'spec-day').length === 0 && (
              <p className="text-xs text-[#707974] bg-white p-6 rounded-xl text-center shadow-sm w-full md:col-span-3">No matching nearby species found.</p>
            )}
          </div>
        </section>

        {/* Newsletter Signup (Screen B footer) */}
        <section className="bg-[#003527] py-10 px-6 rounded-3xl text-center space-y-4 relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          <div className="relative z-10 space-y-3">
            <h3 className="text-white font-extrabold text-xl md:text-2xl tracking-tight">Join the Conservation Efforts</h3>
            <p className="text-[#80bea6] text-xs max-w-lg mx-auto leading-relaxed">
              Get weekly updates on newly discovered species, hazard alerts, and conservation success stories from our global digital steward network.
            </p>

            {newsletterSuccess ? (
              <div className="p-4 bg-[#b0f0d6] text-[#002117] rounded-xl font-bold flex items-center justify-center gap-2 max-w-sm mx-auto shadow-md">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>Subscribed Successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 justify-center pt-2 max-w-md mx-auto">
                <input 
                  required
                  type="email" 
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 focus:ring-2 focus:ring-[#b0f0d6] focus:outline-none text-sm w-full"
                />
                <button 
                  type="submit"
                  className="bg-white hover:bg-[#b0f0d6] text-[#003527] px-6 py-3 rounded-full font-bold text-xs shrink-0 active:scale-95 transition-all shadow-md"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* Species Detail Modal (Polished craftsmanship touch) */}
      {selectedSpecies && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-2xl animate-fade-in border border-[#eceef0]">
            <div className="relative h-60 bg-[#eceef0]">
              <img className="w-full h-full object-cover" alt={selectedSpecies.name} src={selectedSpecies.img} />
              <button 
                onClick={() => setSelectedSpecies(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 transition-all focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-[#b0f0d6]" />
                <span>{selectedSpecies.distance}</span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-xl font-extrabold text-[#003527] tracking-tight">{selectedSpecies.name}</h3>
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    selectedSpecies.status === 'ENDANGERED' ? 'bg-[#ffdad6] text-[#93000a]' :
                    selectedSpecies.status === 'VULNERABLE' ? 'bg-[#ffdbcc] text-[#76330d]' : 'bg-[#b0f0d6] text-[#002117]'
                  }`}>
                    {selectedSpecies.status}
                  </span>
                </div>
                <p className="text-xs text-[#707974] italic mt-0.5">{selectedSpecies.scientific}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#707974] tracking-widest block">Species Description</span>
                <p className="text-xs text-[#404944] leading-relaxed">{selectedSpecies.desc}</p>
              </div>

              <div className="p-4 bg-[#b0f0d6]/20 border border-[#95d3ba]/30 rounded-2xl flex gap-3">
                <Award className="w-6 h-6 text-[#003527] shrink-0 stroke-[1.5]" />
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-black text-[#003527] tracking-wide">Digital Stewardship Tip</span>
                  <p className="text-[11px] text-[#404944] leading-relaxed">
                    Stewardship involves preserving critical nesting boundaries. Avoid leaving trace markers and verify observations to our Bot-AI.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button 
                  onClick={() => { setSelectedSpecies(null); onNavigateToMap(); }}
                  className="flex-1 h-11 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Locate on Map</span>
                </button>
                <button 
                  onClick={(e) => toggleBookmark(selectedSpecies.id, e)}
                  className="px-4 border border-[#bfc9c3]/60 text-[#404944] hover:bg-[#eceef0]/30 rounded-full flex items-center justify-center active:scale-95 transition-all focus:outline-none"
                >
                  <Bookmark className={`w-4.5 h-4.5 ${bookmarked.includes(selectedSpecies.id) ? 'fill-current text-[#003527]' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
