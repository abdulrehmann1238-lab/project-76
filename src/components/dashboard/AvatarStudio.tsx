import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { UserCheck, Sparkles, Video, Volume2, Camera, Settings, RefreshCw, Sliders } from 'lucide-react';

export const AvatarStudio: React.FC = () => {
  const { showToast } = useAppState();
  const [mood, setMood] = useState<'Executive' | 'Empathetic' | 'Analytical' | 'Storyteller'>('Executive');
  const [background, setBackground] = useState<'Scandinavian Studio' | 'Minimalist Library' | 'Zen Garden'>('Scandinavian Studio');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggleSpeaking = () => {
    setIsSpeaking(!isSpeaking);
    if (!isSpeaking) {
      showToast('Avatar Lip-Sync Triggered', 'Simulating live facial dynamics and neural avatar speech.', 'info');
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">VISUAL TWIN SYNTHESIS</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Digital Twin Avatar</h1>
          <p className="text-xs text-[#686052]">Interactive 3D avatar rendering with real-time lip-sync and mood expression.</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-[#1C1A17] bg-[#F4F2EB] px-3 py-1 rounded-full border border-[#E1DCD0]">
            FPS: 60 • RENDER ENGINE: WEBGPU
          </span>
        </div>
      </div>

      {/* Main Studio View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Simulated Avatar Viewport */}
        <div className="lg:col-span-8 bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 space-y-6 shadow-floating flex flex-col justify-between relative overflow-hidden">
          
          {/* Viewport Top Bar */}
          <div className="flex justify-between items-center z-10">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#1C1A17]">
              <Video className="w-4 h-4 text-sage-500" />
              <span>LIVE AVATAR VIEWPORT</span>
            </div>
            <div className="flex space-x-2">
              <span className="text-[10px] font-mono bg-[#1C1A17] text-[#FAF9F5] px-2.5 py-0.5 rounded-full">
                {mood.toUpperCase()} MOOD
              </span>
            </div>
          </div>

          {/* Avatar Render Canvas Container */}
          <div className="w-full h-96 bg-gradient-to-tr from-[#E8E4D9] via-[#F4F2EB] to-[#E1DCD0] rounded-2xl border border-[#E1DCD0] flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
            
            {/* Background Texture Simulation */}
            <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

            {/* Avatar Stylized Silhouette Graphic */}
            <div className="relative flex flex-col items-center justify-center space-y-4">
              
              {/* Outer Pulsing Halo when Speaking */}
              <div
                className={`w-40 h-40 rounded-full border-2 border-[#1C1A17] flex items-center justify-center transition-all duration-300 ${
                  isSpeaking ? 'scale-105 border-sage-500 shadow-floating' : 'opacity-80'
                }`}
              >
                <div className="w-32 h-32 rounded-full bg-[#FAF9F5] border border-[#ECE8DD] flex items-center justify-center font-editorial text-5xl italic font-bold text-[#1C1A17] shadow-subtle">
                  AV
                </div>
              </div>

              {/* Speaking Lip-Sync Wave Indicator */}
              {isSpeaking && (
                <div className="flex items-center space-x-1">
                  {[30, 80, 50, 100, 40, 90, 60, 20].map((h, i) => (
                    <div
                      key={i}
                      className="w-1 bg-[#1C1A17] rounded-full animate-pulse"
                      style={{ height: `${h * 0.25}px`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              )}

              <p className="text-xs font-mono text-[#686052] uppercase tracking-wider">
                {isSpeaking ? 'NEURAL SPEECH ACTIVE' : 'STANDBY MODE'}
              </p>
            </div>

            {/* Bottom Floating Control Badge inside Viewport */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-[#FAF9F5]/80 backdrop-blur-md p-3 rounded-xl border border-[#ECE8DD]">
              <span className="text-[10px] font-mono text-[#686052]">SCENE: {background}</span>
              <button
                onClick={toggleSpeaking}
                className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C8A468]" />
                <span>{isSpeaking ? 'Stop Avatar Speech' : 'Simulate Avatar Speech'}</span>
              </button>
            </div>

          </div>

          {/* Viewport Footer */}
          <div className="flex justify-between items-center text-[10px] font-mono text-[#A39C8C] pt-2 border-t border-[#ECE8DD]">
            <span>LATENCY: 12ms</span>
            <span>FACIAL MESH: 468 LANDMARKS</span>
          </div>

        </div>

        {/* Right Column: Mood & Scene Controls */}
        <div className="lg:col-span-4 bg-[#F4F2EB] border border-[#E1DCD0] rounded-3xl p-6 space-y-6 shadow-subtle flex flex-col justify-between">
          
          <div className="space-y-6">
            <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Avatar Expressiveness</h3>

            {/* Mood Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase text-[#686052]">Persona Mood</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Executive', 'Empathetic', 'Analytical', 'Storyteller'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`p-3 rounded-xl text-xs font-medium text-left transition-all ${
                      mood === m
                        ? 'bg-[#1C1A17] text-[#FAF9F5] shadow-subtle'
                        : 'bg-[#FAF9F5] text-[#686052] hover:text-[#1C1A17] border border-[#E1DCD0]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Scene Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase text-[#686052]">Background Environment</label>
              <div className="space-y-2">
                {(['Scandinavian Studio', 'Minimalist Library', 'Zen Garden'] as const).map((bg) => (
                  <button
                    key={bg}
                    onClick={() => setBackground(bg)}
                    className={`w-full p-3 rounded-xl text-xs font-medium text-left transition-all ${
                      background === bg
                        ? 'bg-[#1C1A17] text-[#FAF9F5] shadow-subtle'
                        : 'bg-[#FAF9F5] text-[#686052] hover:text-[#1C1A17] border border-[#E1DCD0]'
                    }`}
                  >
                    {bg}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-[#E1DCD0]">
            <button
              onClick={() => showToast('Avatar Calibrated', 'Visual lighting and camera angle updated.', 'success')}
              className="w-full py-2.5 rounded-full text-xs font-medium bg-[#E8E4D9] text-[#1C1A17] hover:bg-[#E1DCD0] transition-colors"
            >
              Calibrate Lighting & Mesh
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
