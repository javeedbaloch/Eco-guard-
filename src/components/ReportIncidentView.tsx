import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Camera, 
  Mic, 
  X, 
  Send, 
  CheckCircle, 
  FileText,
  AlertTriangle,
  Upload
} from 'lucide-react';

interface ReportIncidentViewProps {
  onBack: () => void;
  onSubmitSuccess: () => void;
}

export default function ReportIncidentView({ onBack, onSubmitSuccess }: ReportIncidentViewProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCategory, setSelectedCategory] = useState('Illegal Logging');
  const [priority, setPriority] = useState('High');
  const [details, setDetails] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [isSubmitting, setIsLoading] = useState(false);
  const [submitDone, setSubmitDone] = useState(false);
  
  // Base64 evidence image upload
  const [evidenceBase64, setEvidenceBase64] = useState<string | null>(
    // Start with the default stump image from the screen mockup to make it visually identical
    "AB6AXuCmTUi5SH08akx0eXZZnrkeV2dg_2aM6ZOgMbYeGiAFAGOyWG_vvhU7PTJuFzBRSCTOVPEkI4T76w3CUFJGoFbF9_tjbPZHauVtfqlneKut088H_NrZxrxtxBY8os1bK3Tny9wrER2b3Y-W0YLrze6dWzqQXYzk2ly1ECtPkir71HuVc78djavkvtoJmI5PxIxph0POks3QEMkyVQj2UrrlLWR1sWvvC01VZfMgkN2YvNrNsE0xOhWr"
  );
  const [evidenceMime, setEvidenceMime] = useState('image/jpeg');
  const [evidenceDisplayUrl, setEvidenceDisplayUrl] = useState(
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCmTUi5SH08akx0eXZZnrkeV2dg_2aM6ZOgMbYeGiAFAGOyWG_vvhU7PTJuFzBRSCTOVPEkI4T76w3CUFJGoFbF9_tjbPZHauVtfqlneKut088H_NrZxrxtxBY8os1bK3Tny9wrER2b3Y-W0YLrze6dWzqQXYzk2ly1ECtPkir71HuVc78djavkvtoJmI5PxIxph0POks3QEMkyVQj2UrrlLWR1sWvvC01VZfMgkN2YvNrNsE0xOhWr'
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { name: 'Illegal Logging', icon: '🌲' },
    { name: 'Forest Fire', icon: '🔥' },
    { name: 'Pollution', icon: '💧' },
    { name: 'Poaching', icon: '🐾' }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEvidenceMime(file.type);
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        setEvidenceDisplayUrl(base64String);
        setEvidenceBase64(base64String.split(',')[1]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeEvidence = () => {
    setEvidenceBase64(null);
    setEvidenceDisplayUrl('');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details) {
      alert('Please provide some details before submitting.');
      return;
    }

    setIsLoading(true);

    // Call server API to persist report in-memory
    fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: selectedCategory,
        location: "-3.4653, -62.2159 · Amazonas, Brazil",
        priority,
        details,
        anonymous: isAnonymous,
        evidenceImage: evidenceDisplayUrl
      })
    })
    .then(res => res.json())
    .then(() => {
      setSubmitDone(true);
      setTimeout(() => {
        setSubmitDone(false);
        setIsLoading(false);
        onSubmitSuccess(); // Go to dashboard
      }, 2000);
    })
    .catch(err => {
      console.error(err);
      setIsLoading(false);
      alert('Failed to submit report. Please try again.');
    });
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-24 font-sans text-[#191c1e] select-none">
      
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white z-40 px-4 flex items-center justify-between shadow-sm max-w-7xl mx-auto border-b border-[#eceef0]/80">
        <div className="flex items-center gap-2">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#eceef0] transition-colors focus:outline-none"
          >
            <ArrowLeft className="w-5 h-5 text-[#191c1e] stroke-[2.5]" />
          </button>
          <h1 className="text-lg md:text-xl font-bold tracking-tight text-[#003527]">Report Incident</h1>
        </div>

        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#b0f0d6] text-[#002117] shadow-sm">
          <span className="text-xl">🌲</span>
        </div>
      </header>

      <main className="pt-20 px-4 max-w-md mx-auto space-y-6">
        
        {/* Progress Stepper */}
        <div className="flex justify-between items-center px-4 py-2">
          <div className="flex flex-col items-center gap-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 1 ? 'bg-[#003527] text-white' : 'bg-[#707974] text-white'
            }`}>1</div>
            <span className="text-[9px] font-bold text-[#404944] uppercase tracking-wider">Category</span>
          </div>
          <div className={`h-[2px] flex-1 mx-2 -mt-4 transition-colors duration-300 ${
            step >= 2 ? 'bg-[#003527]' : 'bg-[#bfc9c3]/40'
          }`} />
          <div className="flex flex-col items-center gap-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              step >= 2 ? 'bg-[#003527] text-white' : 'bg-[#eceef0] text-[#707974] border border-[#bfc9c3]/30'
            }`}>2</div>
            <span className="text-[9px] font-bold text-[#404944] uppercase tracking-wider">Details</span>
          </div>
          <div className={`h-[2px] flex-1 mx-2 -mt-4 transition-colors duration-300 ${
            step >= 3 ? 'bg-[#003527]' : 'bg-[#bfc9c3]/40'
          }`} />
          <div className="flex flex-col items-center gap-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              step >= 3 ? 'bg-[#003527] text-white' : 'bg-[#eceef0] text-[#707974] border border-[#bfc9c3]/30'
            }`}>3</div>
            <span className="text-[9px] font-bold text-[#404944] uppercase tracking-wider">Review</span>
          </div>
        </div>

        <form onSubmit={handleReportSubmit} className="space-y-6">
          
          {/* Step 1: Category Selection */}
          {step === 1 && (
            <section className="space-y-3 animate-fade-in">
              <h2 className="text-base font-bold text-[#003527] tracking-tight">What's happening?</h2>
              
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setStep(2); // Auto advance to details step
                    }}
                    className={`flex flex-col items-center justify-center p-5 rounded-2xl transition-all active:scale-95 border-2 shadow-sm ${
                      selectedCategory === cat.name 
                        ? 'bg-white border-[#003527]' 
                        : 'bg-white border-[#bfc9c3]/30 hover:border-[#003527]/50'
                    }`}
                  >
                    <span className="text-3xl mb-2 filter drop-shadow">{cat.icon}</span>
                    <span className="text-xs font-bold text-[#191c1e]">{cat.name}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Step 2: Location, Evidence, and Description Details */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              {/* Location display */}
              <section className="space-y-3">
                <div className="flex justify-between items-end">
                  <h2 className="text-base font-bold text-[#003527] tracking-tight">Incident Location</h2>
                  <span className="text-[10px] font-bold text-[#006591] uppercase tracking-wider">Auto-detected</span>
                </div>

                <div className="relative w-full h-44 rounded-2xl overflow-hidden shadow-md border border-[#eceef0]">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDuOq7rwPY_mbB8lgPuUt1sv1IVQkhDNUyX5QIpnj463s4w4iJ6Tyr1KKGNp817TCkoFE6aFmV941U3l0FpRowkceQAsUtQ4i2lSmwf4RKnpB-UyAz6C7HW2_RhTKuiGPRK-jzL5k6mx2gnUDvpHCs5QqiZsLqtjMN1Ezq8m0lvlggshDaaNFCjM5PwywhrghZQYypLaXGlQ2EoWTIiPz7aFnKgau6VG1XAEoqPSAUuBHZpD7diiw_i')" }}
                  />
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                    <div className="w-10 h-10 bg-[#ba1a1a] text-white rounded-full flex items-center justify-center shadow-lg animate-pulse border-2 border-white/40">
                      <MapPin className="w-5 h-5 fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md p-3 rounded-xl flex items-center gap-2 border border-white/20 shadow-lg">
                    <MapPin className="w-4 h-4 text-[#ba1a1a]" />
                    <span className="text-[11px] font-bold text-[#191c1e] truncate">-3.4653, -62.2159 · Amazonas, Brazil</span>
                  </div>
                </div>
              </section>

              {/* Evidence photo and files */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-[#003527] tracking-tight">Attach Evidence</h2>
                
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  
                  {/* Photo picker trigger */}
                  <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                  />
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-shrink-0 w-24 h-24 rounded-2xl border-2 border-dashed border-[#bfc9c3] flex flex-col items-center justify-center gap-1.5 text-[#707974] hover:bg-[#eceef0]/30 hover:border-[#003527] transition-all duration-200"
                  >
                    <Camera className="w-5 h-5 text-[#003527]" />
                    <span className="text-[9px] font-black uppercase tracking-wider text-[#707974]">Add Photo</span>
                  </button>

                  {/* Uploaded Base64 evidence item */}
                  {evidenceDisplayUrl && (
                    <div 
                      className="relative flex-shrink-0 w-24 h-24 rounded-2xl bg-cover bg-center border border-[#eceef0] shadow-sm"
                      style={{ backgroundImage: `url('${evidenceDisplayUrl}')` }}
                    >
                      <button 
                        type="button"
                        onClick={removeEvidence}
                        className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-[#ba1a1a] hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-md border border-white/20"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Voice Note Button */}
                  <button 
                    type="button"
                    className="flex-shrink-0 w-24 h-24 rounded-2xl border border-[#bfc9c3]/50 flex flex-col items-center justify-center gap-1.5 text-[#707974] hover:bg-[#eceef0]/30 transition-all"
                  >
                    <Mic className="w-5 h-5 text-[#003527]" />
                    <span className="text-[9px] font-black uppercase tracking-wider text-[#707974]">Voice Note</span>
                  </button>

                </div>
              </section>

              {/* Priority Selectors */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-[#003527] tracking-tight">Priority Level</h2>
                
                <div className="flex bg-[#eceef0] rounded-full p-1 h-12 shadow-inner">
                  {['Low', 'Med', 'High', 'Critical'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setPriority(lvl)}
                      className={`flex-1 flex items-center justify-center rounded-full text-xs transition-all duration-300 font-semibold ${
                        priority === lvl 
                          ? 'bg-white text-[#003527] font-extrabold shadow-md' 
                          : lvl === 'Critical' ? 'text-[#ba1a1a]/70 hover:bg-white/40' : 'text-[#707974] hover:bg-white/40'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </section>

              {/* Description Details input */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-[#003527] tracking-tight">Hazard Details</h2>
                <div className="relative rounded-2xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                  <textarea 
                    rows={4}
                    placeholder="Describe what you see... (e.g. number of people, vehicle license plates, approximate size of logging range)"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full bg-transparent border-none p-4 focus:outline-none text-xs text-[#191c1e] placeholder-[#bfc9c3] resize-none"
                  />
                </div>
              </section>

              {/* Next navigation */}
              <div className="pt-2">
                <button 
                  type="button"
                  onClick={() => setStep(3)}
                  disabled={!details}
                  className="w-full h-12 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Continue to Review</span>
                  <ArrowLeft className="w-4.5 h-4.5 rotate-180" />
                </button>
              </div>

            </div>
          )}

          {/* Step 3: Submission Review and Toggle anonymous options */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <section className="space-y-3">
                <h2 className="text-base font-bold text-[#003527] tracking-tight">Review Report Summary</h2>
                
                <div className="bg-white rounded-2xl p-5 border border-[#eceef0] shadow-sm space-y-4 text-sm text-[#191c1e]">
                  <div className="flex justify-between items-center border-b border-[#eceef0]/50 pb-2">
                    <span className="font-semibold text-xs text-[#707974] uppercase tracking-wider">Category</span>
                    <span className="font-extrabold text-[#003527]">{selectedCategory}</span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#eceef0]/50 pb-2">
                    <span className="font-semibold text-xs text-[#707974] uppercase tracking-wider">Priority</span>
                    <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                      priority === 'Critical' ? 'bg-[#ffdad6] text-[#ba1a1a]' : 'bg-[#ffdbcc] text-[#72310b]'
                    }`}>{priority}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="font-semibold text-xs text-[#707974] uppercase tracking-wider block">Description details</span>
                    <p className="text-xs text-[#404944] leading-relaxed bg-[#f7f9fb] p-3 rounded-xl border border-[#eceef0] italic">
                      "{details}"
                    </p>
                  </div>
                </div>
              </section>

              {/* Anonymity toggle option card */}
              <section className="flex items-center justify-between p-4 bg-[#f2f4f6] rounded-2xl border border-[#bfc9c3]/30 shadow-sm">
                <div className="flex flex-col">
                  <span className="font-bold text-xs text-[#191c1e]">Submit Anonymously</span>
                  <span className="text-[10px] text-[#707974]">Hide your personal account identity from official maps</span>
                </div>

                <button 
                  type="button"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    isAnonymous ? 'bg-[#003527]' : 'bg-[#bfc9c3]'
                  }`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    isAnonymous ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </section>

              {/* Action Submit Button with Loading Success states */}
              <div className="pt-2">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full h-14 rounded-full font-bold text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 ${
                    submitDone ? 'bg-[#006591] text-white' : 'bg-[#003527] hover:bg-[#064e3b] text-white'
                  }`}
                >
                  {isSubmitting ? (
                    submitDone ? (
                      <>
                        <CheckCircle className="w-5 h-5 shrink-0" />
                        <span>Sent Successfully!</span>
                      </>
                    ) : (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                    )
                  ) : (
                    <>
                      <span>Submit Official Report</span>
                      <Send className="w-4.5 h-4.5 text-[#b0f0d6]" />
                    </>
                  )}
                </button>

                <p className="text-center text-[10px] text-[#707974] mt-4 px-6 leading-relaxed">
                  By submitting this hazard report, you certify the botanical accuracy of details under our Stewardship Terms of Service.
                </p>
              </div>

              {/* Back to details */}
              <div className="text-center">
                <button 
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-bold text-[#707974] hover:text-[#191c1e] hover:underline"
                >
                  Modify Details
                </button>
              </div>

            </div>
          )}

        </form>

      </main>
    </div>
  );
}
