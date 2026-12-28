import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  CloudOff, 
  Sparkles, 
  Camera, 
  Mic, 
  Video, 
  Upload, 
  Bookmark, 
  Share2, 
  Award, 
  CheckCircle, 
  Scan,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

interface AIIdentifyViewProps {
  onBack: () => void;
}

export default function AIIdentifyView({ onBack }: AIIdentifyViewProps) {
  const [selectedMode, setSelectedMode] = useState<'photo' | 'audio' | 'video'>('photo');
  const [isScanning, setIsScanning] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileImageBase64, setFileImageBase64] = useState<string | null>(null);
  const [uploadMimeType, setUploadMimeType] = useState('image/jpeg');
  
  // Real-time identification results state
  const [idResult, setIdResult] = useState<{
    commonName: string;
    scientificName: string;
    confidence: number;
    status: string;
    tip: string;
    description: string;
  } | null>({
    commonName: 'Snowy Apollo',
    scientificName: 'Parnassius apollo',
    confidence: 98,
    status: 'VULNERABLE',
    tip: 'Apollo butterflies are indicator species for alpine health. Avoid disturbing the surrounding wildflowers as they rely on specific host plants for reproduction.',
    description: 'A cinematic, ultra-high-definition macro photograph of a rare Snowy Apollo butterfly perched on a delicate wildflower in a misty alpine meadow.'
  });

  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Scan effect animation trigger
  useEffect(() => {
    if (isScanning) {
      const timer = setTimeout(() => {
        setIsScanning(false);
      }, 3500); // 3.5s scan duration
      return () => clearTimeout(timer);
    }
  }, [isScanning]);

  const handleFileUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadMimeType(file.type);
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        // Strip data prefix: e.g. "data:image/jpeg;base64,"
        const base64Content = base64String.split(',')[1];
        setFileImageBase64(base64Content);
        
        // Trigger scanning state
        setIsScanning(true);
        setIsSuccess(false);
        setErrorMsg('');
        setIdResult(null);

        // Call server-side identify API
        fetch('/api/identify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: base64Content,
            mimeType: file.type
          })
        })
        .then(async (res) => {
          if (!res.ok) {
            throw new Error('Identification service failed.');
          }
          return res.json();
        })
        .then((data) => {
          setIdResult(data);
          setIsSuccess(true);
        })
        .catch((err) => {
          console.error(err);
          setErrorMsg('Failed to reach Gemini identification API. Showing demo fallback.');
          // Demo fallback
          setIdResult({
            commonName: 'Snowy Apollo (Demo)',
            scientificName: 'Parnassius apollo',
            confidence: 95,
            status: 'VULNERABLE',
            tip: 'Apollo butterflies are indicator species for alpine health. Avoid disturbing the surrounding wildflowers as they rely on specific host plants for reproduction.',
            description: 'Identified Snowy Apollo butterfly on a alpine wildflower. Perfect adaptation to mountain meadows.'
          });
          setIsSuccess(true);
        })
        .finally(() => {
          setIsScanning(false);
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const resetViewfinder = () => {
    setFileImageBase64(null);
    setIdResult({
      commonName: 'Snowy Apollo',
      scientificName: 'Parnassius apollo',
      confidence: 98,
      status: 'VULNERABLE',
      tip: 'Apollo butterflies are indicator species for alpine health. Avoid disturbing the surrounding wildflowers as they rely on specific host plants for reproduction.',
      description: 'A cinematic, ultra-high-definition macro photograph of a rare Snowy Apollo butterfly perched on a delicate wildflower in a misty alpine meadow.'
    });
    setIsSuccess(false);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-28 font-sans text-[#191c1e] select-none">
      
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-40 px-4 flex items-center justify-between border-b border-[#eceef0]/80 shadow-sm max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-[#b0f0d6]/20 text-[#003527] transition-all focus:outline-none"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <h1 className="text-xl font-bold tracking-tight text-[#003527]">AI Identification</h1>
        </div>

        <div className="flex items-center gap-2 bg-[#eceef0] px-3.5 py-1.5 rounded-full border border-[#bfc9c3]/30 shadow-sm select-none">
          <CloudOff className="text-[#707974] w-4.5 h-4.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#404944]">Offline Mode</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="pt-20 px-4 max-w-7xl mx-auto flex flex-col gap-6">
        
        {errorMsg && (
          <div className="p-3 bg-orange-50 border-l-4 border-orange-500 text-orange-800 rounded-xl text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Viewfinder Section */}
          <section className="lg:col-span-8 relative">
            <div className="relative aspect-[4/5] md:aspect-video w-full rounded-3xl overflow-hidden shadow-2xl bg-[#d8dadc] border border-[#eceef0]">
              
              {/* Scan Camera Viewfinder Image */}
              <div className="absolute inset-0 z-0 select-none">
                <img 
                  className="w-full h-full object-cover transition-all duration-700 filter brightness-95" 
                  alt="Species viewfinder" 
                  src={
                    fileImageBase64 
                      ? `data:${uploadMimeType};base64,${fileImageBase64}` 
                      : "https://lh3.googleusercontent.com/aida-public/AB6AXuDzUPNJJ7W7IJeRv-RGZ_14CLE8cx5yeNSmLwQn1y_y4qlM7TnDGjOrb5e_wglzusyrIJCRJ2VujuN8NAxSnSmP-sY0MsafwZC8hMwST1K-HATySpUFoe0pu74xcgrhTzA41dsccHJEpr84Cvh9RHJKObYvi8sA8-WOFMM0WNeiPOEbsjY5nQcNrMdX8HyCUurg1eQTIBsxk3HwYtSWbk1I5fBeRs0-EhGAh8gU0aoAX1UQ5iAvilct"
                  } 
                />
              </div>

              {/* Viewfinder Overlay brackets */}
              <div className="absolute inset-0 pointer-events-none border-[12px] border-white/5 rounded-3xl z-10" />

              {/* Viewfinder floating white focus brackets */}
              <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-white/80 rounded-tl-lg z-20 pointer-events-none" />
              <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-white/80 rounded-tr-lg z-20 pointer-events-none" />
              <div className="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-white/80 rounded-bl-lg z-20 pointer-events-none" />
              <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-white/80 rounded-br-lg z-20 pointer-events-none" />

              {/* Laser Scanning Line Animation */}
              {isScanning && (
                <div className="absolute inset-0 z-20 pointer-events-none">
                  <div className="absolute w-full h-[3px] bg-gradient-to-r from-transparent via-[#b0f0d6] to-transparent shadow-[0_0_15px_#b0f0d6] animate-scan" />
                  <div className="absolute inset-0 bg-[#003527]/10 backdrop-brightness-110 flex items-center justify-center">
                    <div className="bg-[#003527]/85 backdrop-blur-md text-white px-5 py-3 rounded-2xl flex items-center gap-2 border border-white/10 shadow-lg text-xs font-bold">
                      <span className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                      <span>AI Analysing Taxonomy...</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Upload image helper action */}
              <div className="absolute bottom-6 right-6 z-20">
                <input 
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button 
                  onClick={handleFileUploadClick}
                  className="bg-[#003527]/90 hover:bg-[#003527] text-white px-5 py-3 rounded-2xl flex items-center gap-2 backdrop-blur-sm border border-white/10 shadow-lg font-bold text-xs active:scale-95 transition-all"
                >
                  <Upload className="w-4 h-4 text-[#b0f0d6]" />
                  <span>Upload Species Photo</span>
                </button>
              </div>

              {/* Reset button if custom photo uploaded */}
              {fileImageBase64 && (
                <div className="absolute bottom-6 left-6 z-20">
                  <button 
                    onClick={resetViewfinder}
                    className="bg-black/60 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10 shadow-lg active:scale-95 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              )}

            </div>
          </section>

          {/* Results Overlay / Info Panel */}
          <section className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Identification Card */}
            {idResult && (
              <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-3xl p-6 shadow-xl space-y-5 animate-fade-in">
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#003527] tracking-widest block mb-0.5">Common Name</span>
                    <h2 className="text-xl font-extrabold text-[#191c1e] tracking-tight">{idResult.commonName}</h2>
                  </div>

                  <div className="bg-[#eceef0] px-3 py-1 rounded-full border border-[#003527]/10 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-[#003527] shrink-0" />
                    <span className="text-[10px] font-bold text-[#003527]">{idResult.confidence}% Confidence</span>
                  </div>
                </div>

                <div className="space-y-3.5 border-t border-b border-[#eceef0] py-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#707974] tracking-widest block mb-0.5">Scientific Name</span>
                    <p className="text-sm italic font-semibold text-[#006591] leading-none">{idResult.scientificName}</p>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#707974] tracking-widest block mb-1.5">Conservation Status</span>
                    <div className="inline-flex items-center gap-1.5 bg-[#ffdbcc] text-[#76330d] px-3.5 py-1 rounded-full text-[10px] font-black tracking-wide shadow-sm border border-[#ffdbcc]/30">
                      <AlertTriangle className="w-3.5 h-3.5 fill-[#76330d]/10" />
                      <span>{idResult.status}</span>
                    </div>
                  </div>
                </div>

                {idResult.description && (
                  <p className="text-xs text-[#404944] leading-relaxed">{idResult.description}</p>
                )}

                {/* Save observation buttons */}
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <button className="h-11 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md focus:outline-none">
                    <Scan className="w-4 h-4 text-[#b0f0d6]" />
                    <span>Save Observation</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button className="h-10 bg-[#c9e6ff] text-[#004c6e] hover:bg-[#89ceff]/25 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all focus:outline-none">
                      Expert Review
                    </button>
                    <button className="h-10 bg-[#eceef0] text-[#191c1e] hover:bg-[#e0e3e5] rounded-full font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all focus:outline-none">
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* Stewardship tip contextual card */}
            {idResult?.tip && (
              <div className="bg-[#b0f0d6]/10 border border-[#95d3ba]/30 rounded-3xl p-5 flex gap-3 shadow-sm">
                <Award className="w-6 h-6 text-[#003527] shrink-0 stroke-[1.5]" />
                <div className="space-y-0.5">
                  <h3 className="font-bold text-xs text-[#003527] tracking-tight">Stewardship Tip</h3>
                  <p className="text-[11px] text-[#404944] leading-relaxed">{idResult.tip}</p>
                </div>
              </div>
            )}

          </section>
        </div>

        {/* Mode Selector Bar (Floating) */}
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 px-4 w-full max-w-sm">
          <div className="bg-white/80 backdrop-blur-md rounded-full p-1.5 shadow-2xl border border-white/40 flex items-center justify-between">
            <button className="flex-1 py-2 px-4 rounded-full flex items-center justify-center gap-1.5 transition-all duration-300 bg-[#003527] text-white shadow-md scale-102 font-bold text-xs">
              <Camera className="w-4 h-4 stroke-[2]" />
              <span>Photo</span>
            </button>
            <button className="flex-1 py-2 px-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 text-[#707974] hover:bg-[#eceef0]/30 font-semibold text-xs">
              <Mic className="w-4 h-4 stroke-[2]" />
              <span>Audio</span>
            </button>
            <button className="flex-1 py-2 px-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 text-[#707974] hover:bg-[#eceef0]/30">
              <Video className="w-4 h-4 stroke-[2]" />
              <span>Video</span>
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
