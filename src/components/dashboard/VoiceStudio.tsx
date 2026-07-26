import React, { useState, useEffect, useRef } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Mic, Play, Pause, Square, Sparkles, ShieldCheck, Volume2, CheckCircle2, RefreshCw } from 'lucide-react';

export const VoiceStudio: React.FC = () => {
  const { voiceSamples, addVoiceSample, showToast } = useAppState();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [emotionTone, setEmotionTone] = useState<'Executive' | 'Empathetic' | 'Analytical'>('Executive');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Audio Waveform Animation Loop
  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#1C1A17';

      for (let x = 0; x < width; x++) {
        const amplitude = isRecording ? 25 : isPlaying ? 18 : 6;
        const frequency = 0.03;
        const y = centerY + Math.sin(x * frequency + phase) * amplitude * Math.sin((x / width) * Math.PI);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
      phase += 0.1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isRecording, isPlaying]);

  // Recording Timer
  useEffect(() => {
    let timer: any;
    if (isRecording) {
      timer = setInterval(() => setRecordingSeconds((prev) => prev + 1), 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      addVoiceSample({
        title: `Voice Take ${voiceSamples.length + 1} (${emotionTone})`,
        duration: `00:${recordingSeconds < 10 ? '0' : ''}${recordingSeconds}`,
      });
    } else {
      setIsRecording(true);
    }
  };

  const handlePlay = (id: string) => {
    if (isPlaying === id) {
      setIsPlaying(null);
    } else {
      setIsPlaying(id);
      showToast('Playing Voice Sample', '48kHz neural acoustic audio playback started.', 'info');
      setTimeout(() => setIsPlaying(null), 4000);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">NEURAL ACOUSTICS</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Voice Studio</h1>
          <p className="text-xs text-[#686052]">High-fidelity 48kHz neural acoustic clone and voice expressiveness engine.</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-sage-50 text-sage-700 border border-sage-500/20">
            <ShieldCheck className="w-3.5 h-3.5 mr-1 text-sage-500" />
            CONSENT & IDENTITY VERIFIED
          </span>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Live Recording & Waveform Visualizer */}
        <div className="lg:col-span-7 bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 space-y-6 shadow-floating flex flex-col justify-between">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono uppercase text-[#A39C8C]">REAL-TIME ACOUSTIC WAVEFORM</span>
              <span className="text-xs font-mono text-[#1C1A17]">{isRecording ? `00:${recordingSeconds < 10 ? '0' : ''}${recordingSeconds}` : 'READY'}</span>
            </div>

            {/* HTML5 Canvas Waveform */}
            <div className="w-full h-40 bg-[#F4F2EB] rounded-2xl border border-[#E1DCD0] flex items-center justify-center p-4 overflow-hidden relative">
              <canvas ref={canvasRef} width={500} height={120} className="w-full h-full" />
            </div>

            {/* Tone Selector */}
            <div className="flex justify-between items-center pt-2">
              <span className="text-xs font-mono uppercase text-[#686052]">Expressiveness Tone:</span>
              <div className="flex space-x-1 bg-[#F4F2EB] p-1 rounded-full border border-[#E1DCD0]">
                {(['Executive', 'Empathetic', 'Analytical'] as const).map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setEmotionTone(tone)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      emotionTone === tone
                        ? 'bg-[#1C1A17] text-[#FAF9F5]'
                        : 'text-[#686052] hover:text-[#1C1A17]'
                    }`}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Record Control Bar */}
          <div className="pt-6 border-t border-[#ECE8DD] flex justify-between items-center">
            <button
              onClick={toggleRecording}
              className={`px-8 py-3 rounded-full text-xs font-medium transition-all shadow-subtle flex items-center space-x-2 ${
                isRecording
                  ? 'bg-coral-500 text-white animate-pulse'
                  : 'bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B]'
              }`}
            >
              {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isRecording ? 'Stop Recording' : 'Record Voice Sample'}</span>
            </button>

            <button
              onClick={() => showToast('Speech Generated', 'Generated speech vector using Executive tone.', 'success')}
              className="px-6 py-3 rounded-full text-xs font-medium bg-[#E8E4D9] text-[#1C1A17] hover:bg-[#E1DCD0] flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#C8A468]" />
              <span>Generate Speech</span>
            </button>
          </div>

        </div>

        {/* Right Column: Trained Voice Samples List */}
        <div className="lg:col-span-5 bg-[#F4F2EB] border border-[#E1DCD0] rounded-3xl p-6 space-y-6 shadow-subtle flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Trained Voice Models</h3>
            <p className="text-xs text-[#686052]">Calibrated 48kHz neural voice weights.</p>

            <div className="space-y-3">
              {voiceSamples.map((sample) => (
                <div
                  key={sample.id}
                  className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] flex items-center justify-between shadow-subtle"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-[#1C1A17]">{sample.title}</h4>
                    <div className="flex items-center space-x-3 text-[10px] font-mono text-[#A39C8C]">
                      <span>{sample.date}</span>
                      <span>•</span>
                      <span>{sample.duration}</span>
                      <span>•</span>
                      <span className="text-sage-700 font-bold">{sample.fidelityScore}% FIDELITY</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePlay(sample.id)}
                    className="p-2.5 rounded-full bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-transform active:scale-95"
                  >
                    {isPlaying === sample.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E1DCD0] text-[10px] font-mono text-[#A39C8C] flex justify-between">
            <span>NEURAL ENCODER: VOX-NEURAL-48K</span>
            <span>AIR-GAPPED SAFE</span>
          </div>
        </div>

      </div>

    </div>
  );
};
