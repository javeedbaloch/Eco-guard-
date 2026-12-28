import { useState } from 'react';
import { View } from './types';
import SplashView from './components/SplashView';
import LoginView from './components/LoginView';
import HomeDashboardView from './components/HomeDashboardView';
import ExploreView from './components/ExploreView';
import AIIdentifyView from './components/AIIdentifyView';
import ReportIncidentView from './components/ReportIncidentView';
import InteractiveMapView from './components/InteractiveMapView';
import ImpactDashboardView from './components/ImpactDashboardView';
import RescueCenterView from './components/RescueCenterView';
import AIAssistantChat from './components/AIAssistantChat';
import { 
  Home, 
  HeartHandshake, 
  Camera, 
  FileText, 
  Map as MapIcon, 
  User, 
  Compass,
  AlertTriangle
} from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.Splash);
  const [userName, setUserName] = useState('Alex Rivera');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Auth Handlers
  const handleAuthSuccess = (name: string) => {
    setUserName(name);
    setCurrentView(View.Home);
  };

  const handleGuestAccess = () => {
    setUserName('Alex Rivera');
    setCurrentView(View.Home);
  };

  // Nav items list
  const navItems = [
    { view: View.Home, label: 'Home', icon: Home },
    { view: View.Rescue, label: 'Rescue', icon: HeartHandshake },
    { view: View.Identify, label: 'Identify', icon: Camera },
    { view: View.Report, label: 'Report', icon: FileText },
    { view: View.Map, label: 'Map', icon: MapIcon }
  ];

  const renderActiveView = () => {
    switch (currentView) {
      case View.Splash:
        return <SplashView onComplete={() => setCurrentView(View.Login)} />;
      case View.Login:
      case View.Register:
        return (
          <LoginView 
            onSuccess={handleAuthSuccess} 
            onNavigateToGuest={handleGuestAccess} 
          />
        );
      case View.Home:
        return (
          <HomeDashboardView 
            userName={userName}
            onNavigate={(v) => setCurrentView(v)}
            onOpenAssistant={() => setIsAssistantOpen(true)}
          />
        );
      case View.Rescue:
        return <RescueCenterView onNavigateToReport={() => setCurrentView(View.Report)} />;
      case View.Identify:
        return <AIIdentifyView onBack={() => setCurrentView(View.Home)} />;
      case View.Report:
        return (
          <ReportIncidentView 
            onBack={() => setCurrentView(View.Home)} 
            onSubmitSuccess={() => setCurrentView(View.Home)}
          />
        );
      case View.Map:
        return <InteractiveMapView />;
      case View.Impact:
        return <ImpactDashboardView userName={userName} />;
      case View.Explore:
        return <ExploreView onNavigateToMap={() => setCurrentView(View.Map)} />;
      default:
        return (
          <HomeDashboardView 
            userName={userName}
            onNavigate={(v) => setCurrentView(v)}
            onOpenAssistant={() => setIsAssistantOpen(true)}
          />
        );
    }
  };

  // Show navigation bar on all operational pages except Splash/Auth
  const showNavBar = currentView !== View.Splash && currentView !== View.Login && currentView !== View.Register;

  return (
    <div className="min-h-screen bg-[#f7f9fb] flex flex-col font-sans">
      
      {/* Active Screen Canvas */}
      <div className="flex-1 w-full max-w-7xl mx-auto relative overflow-x-hidden">
        {renderActiveView()}
      </div>

      {/* Persistent Bottom Navigation Bar HUD */}
      {showNavBar && (
        <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-[#eceef0]/80 z-40 flex items-center justify-around px-4 shadow-[0_-8px_24px_rgba(0,53,39,0.03)] max-w-7xl mx-auto rounded-t-3xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.view || (item.view === View.Identify && currentView === View.Explore);
            return (
              <button
                key={item.view}
                onClick={() => setCurrentView(item.view)}
                className={`flex flex-col items-center justify-center gap-1.5 py-1 px-3.5 rounded-2xl transition-all duration-300 focus:outline-none select-none active:scale-90 ${
                  isActive 
                    ? 'text-[#003527] scale-102 font-bold' 
                    : 'text-[#707974] hover:text-[#003527]'
                }`}
              >
                <div className={`p-1.5 rounded-xl transition-colors duration-300 ${
                  isActive ? 'bg-[#b0f0d6]' : 'bg-transparent'
                }`}>
                  <Icon className={`w-5.5 h-5.5 stroke-[2] ${isActive ? 'text-[#002117]' : 'text-[#707974]'}`} />
                </div>
                <span className="text-[10px] tracking-wide font-semibold uppercase">{item.label}</span>
              </button>
            );
          })}

          {/* Profile link in Bottom Navigation bar for completeness */}
          <button
            onClick={() => setCurrentView(View.Impact)}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 px-3.5 rounded-2xl transition-all duration-300 focus:outline-none select-none active:scale-90 ${
              currentView === View.Impact 
                ? 'text-[#003527] scale-102 font-bold' 
                : 'text-[#707974] hover:text-[#003527]'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-colors duration-300 ${
              currentView === View.Impact ? 'bg-[#b0f0d6]' : 'bg-transparent'
            }`}>
              <User className={`w-5.5 h-5.5 stroke-[2] ${currentView === View.Impact ? 'text-[#002117]' : 'text-[#707974]'}`} />
            </div>
            <span className="text-[10px] tracking-wide font-semibold uppercase">Profile</span>
          </button>
        </nav>
      )}

      {/* Floating AI Assistant Chat Bot Overlay */}
      <AIAssistantChat 
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        userName={userName}
      />

    </div>
  );
}
