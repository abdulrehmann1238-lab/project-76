import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { BarChart3, TrendingUp, ShieldCheck, Award } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { wizardData } = useAppState();

  const radarData = [
    { trait: 'Openness', score: wizardData.personalityTraits.openness },
    { trait: 'Conscientiousness', score: wizardData.personalityTraits.conscientiousness },
    { trait: 'Extraversion', score: wizardData.personalityTraits.extraversion },
    { trait: 'Agreeableness', score: wizardData.personalityTraits.agreeableness },
    { trait: 'Neuroticism', score: wizardData.personalityTraits.neuroticism },
  ];

  const confidenceDecayData = [
    { month: 'Jan', confidence: 99 },
    { month: 'Feb', confidence: 98.8 },
    { month: 'Mar', confidence: 98.5 },
    { month: 'Apr', confidence: 98.2 },
    { month: 'May', confidence: 98.0 },
    { month: 'Jun', confidence: 97.8 },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">COGNITIVE METRICS</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Cognitive Analytics</h1>
          <p className="text-xs text-[#686052]">Behavioral traits spectrum, memory confidence decay, and query precision.</p>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Radar Chart Card */}
        <div className="lg:col-span-6 bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 space-y-4 shadow-floating">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase text-[#A39C8C]">BIG-FIVE PERSONALITY SPECTRUM</span>
            <BarChart3 className="w-4 h-4 text-[#1C1A17]" />
          </div>
          <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Behavioral Trait Radar</h3>
          
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#E1DCD0" />
                <PolarAngleAxis dataKey="trait" stroke="#686052" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#A39C8C" />
                <Radar name="Alexander Vance" dataKey="score" stroke="#1C1A17" fill="#1C1A17" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-[#ECE8DD] text-[10px] font-mono text-[#A39C8C] flex justify-between">
            <span>MODEL: OCEAN SPECTRUM v2</span>
            <span>HIGH CONSCIENTIOUSNESS</span>
          </div>
        </div>

        {/* Confidence Curve Card */}
        <div className="lg:col-span-6 bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 space-y-4 shadow-floating">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase text-[#A39C8C]">MEMORY FIDELITY OVER TIME</span>
            <TrendingUp className="w-4 h-4 text-sage-500" />
          </div>
          <h3 className="font-editorial text-2xl italic text-[#1C1A17]">RAG Precision & Confidence Curve</h3>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={confidenceDecayData}>
                <XAxis dataKey="month" stroke="#686052" tick={{ fontSize: 10 }} />
                <YAxis domain={[95, 100]} stroke="#686052" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#FAF9F5', border: '1px solid #E1DCD0', borderRadius: '12px', fontSize: '11px' }} />
                <Area type="monotone" dataKey="confidence" stroke="#1C1A17" fill="#E8E4D9" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-[#ECE8DD] text-[10px] font-mono text-[#A39C8C] flex justify-between">
            <span>DECAY RATE: &lt; 0.1% PER MONTH</span>
            <span>STABLE INDEX</span>
          </div>
        </div>

      </div>

    </div>
  );
};
