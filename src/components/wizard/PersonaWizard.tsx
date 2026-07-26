import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2, UploadCloud, User, Heart, Shield, Award, Sliders, MessageSquare, FileText, Check } from 'lucide-react';

const STEPS = [
  { id: 1, title: 'Personal Details', icon: User },
  { id: 2, title: 'Life Story', icon: FileText },
  { id: 3, title: 'Relationships', icon: Heart },
  { id: 4, title: 'Core Values', icon: Shield },
  { id: 5, title: 'Heuristics', icon: Award },
  { id: 6, title: 'Career & Mastery', icon: Award },
  { id: 7, title: 'Big-Five Traits', icon: Sliders },
  { id: 8, title: 'Communication Tone', icon: MessageSquare },
  { id: 9, title: 'Ingest Documents', icon: UploadCloud },
  { id: 10, title: 'Synthesis Review', icon: CheckCircle2 },
];

export const PersonaWizard: React.FC = () => {
  const { wizardData, updateWizardData, setCurrentView, showToast } = useAppState();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const nextStep = () => {
    if (currentStep < 10) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleFinish = () => {
    setIsSynthesizing(true);
    setTimeout(() => {
      setIsSynthesizing(false);
      showToast('Digital Twin Synthesized!', 'Your sovereign persona model weights have been constructed.', 'success');
      setCurrentView('dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] pt-8 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Top Wizard Bar */}
        <div className="flex justify-between items-center pb-4 border-b border-[#ECE8DD]">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">SOVEREIGN PERSONA BUILDER</span>
            <h1 className="font-editorial text-3xl italic text-[#1C1A17]">Digital Twin Onboarding</h1>
          </div>
          <button
            onClick={() => setCurrentView('landing')}
            className="text-xs font-mono text-[#686052] hover:text-[#1C1A17]"
          >
            Exit Wizard
          </button>
        </div>

        {/* 10-Step Progress Bar Indicator */}
        <div className="bg-[#F4F2EB] p-4 rounded-2xl border border-[#E1DCD0]">
          <div className="flex justify-between items-center mb-3">
            <span className="font-mono text-xs text-[#1C1A17]">
              STEP {currentStep} OF 10: <span className="font-semibold">{STEPS[currentStep - 1].title}</span>
            </span>
            <span className="font-mono text-xs text-[#A39C8C]">{currentStep * 10}% COMPLETED</span>
          </div>

          <div className="w-full h-2 bg-[#E8E4D9] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#1C1A17] rounded-full"
              initial={{ width: '10%' }}
              animate={{ width: `${currentStep * 10}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Quick Step Selector Icons */}
          <div className="hidden sm:flex justify-between items-center mt-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isPast = step.id < currentStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`flex flex-col items-center space-y-1 transition-all ${
                    isActive
                      ? 'text-[#1C1A17]'
                      : isPast
                      ? 'text-sage-700'
                      : 'text-[#A39C8C]'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono border ${
                      isActive
                        ? 'bg-[#1C1A17] text-[#FAF9F5] border-[#1C1A17]'
                        : isPast
                        ? 'bg-sage-50 text-sage-700 border-sage-500/30'
                        : 'bg-[#FAF9F5] text-[#A39C8C] border-[#E1DCD0]'
                    }`}
                  >
                    {isPast ? <Check className="w-3.5 h-3.5" /> : step.id}
                  </div>
                  <span className="text-[9px] font-mono truncate max-w-[60px]">{step.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Form Body Card */}
        <div className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-10 shadow-floating relative min-h-[420px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >

              {/* STEP 1: Personal Details */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Personal Details & Anchor</h2>
                  <p className="text-xs text-[#686052]">Define your identity anchor for the sovereign digital twin.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Full Legal Name</label>
                      <input
                        type="text"
                        value={wizardData.fullName}
                        onChange={(e) => updateWizardData({ fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Title & Role</label>
                      <input
                        type="text"
                        value={wizardData.title}
                        onChange={(e) => updateWizardData({ title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Primary Domain / Focus</label>
                    <input
                      type="text"
                      value={wizardData.primaryDomain}
                      onChange={(e) => updateWizardData({ primaryDomain: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Life Story */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Life Narrative & Foundations</h2>
                  <p className="text-xs text-[#686052]">Summarize your defining life experiences, pivotal choices, and origins.</p>
                  
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Life Story Summary</label>
                    <textarea
                      rows={6}
                      value={wizardData.lifeStory}
                      onChange={(e) => updateWizardData({ lifeStory: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Relationships */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Relationships & Inner Circle</h2>
                  <p className="text-xs text-[#686052]">Detail key mentors, partners, family advisors, and trust dynamics.</p>
                  
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Key Connections & Mentors</label>
                    <textarea
                      rows={6}
                      value={wizardData.keyRelationships}
                      onChange={(e) => updateWizardData({ keyRelationships: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Core Values */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Non-Negotiable Moral Values</h2>
                  <p className="text-xs text-[#686052]">What principles will your digital twin defend under pressure?</p>
                  
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Core Principles</label>
                    <textarea
                      rows={6}
                      value={wizardData.coreValues}
                      onChange={(e) => updateWizardData({ coreValues: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Decision Heuristics */}
              {currentStep === 5 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Decision Heuristics & Mental Models</h2>
                  <p className="text-xs text-[#686052]">Specify how you calculate risk, trade-offs, and strategic investments.</p>
                  
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Primary Heuristics Playbook</label>
                    <textarea
                      rows={6}
                      value={wizardData.decisionHeuristics}
                      onChange={(e) => updateWizardData({ decisionHeuristics: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 6: Career & Mastery */}
              {currentStep === 6 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Career Milestones & Mastery</h2>
                  <p className="text-xs text-[#686052]">Highlight top professional triumphs, industry secrets, and track record.</p>
                  
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Career Achievements</label>
                    <textarea
                      rows={6}
                      value={wizardData.careerMilestones}
                      onChange={(e) => updateWizardData({ careerMilestones: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 7: Big-Five Personality Traits */}
              {currentStep === 7 && (
                <div className="space-y-6">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Big-Five Personality Spectrum</h2>
                  <p className="text-xs text-[#686052]">Fine-tune the behavioral weights of your digital twin.</p>
                  
                  <div className="space-y-4">
                    {[
                      { key: 'openness', label: 'Openness to Experience' },
                      { key: 'conscientiousness', label: 'Conscientiousness & Discipline' },
                      { key: 'extraversion', label: 'Extraversion & Presence' },
                      { key: 'agreeableness', label: 'Agreeableness & Empathy' },
                      { key: 'neuroticism', label: 'Neuroticism & Sensitivity' },
                    ].map((item) => (
                      <div key={item.key} className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-[#1C1A17]">
                          <span>{item.label}</span>
                          <span>{(wizardData.personalityTraits as any)[item.key]}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={(wizardData.personalityTraits as any)[item.key]}
                          onChange={(e) =>
                            updateWizardData({
                              personalityTraits: {
                                ...wizardData.personalityTraits,
                                [item.key]: parseInt(e.target.value),
                              },
                            })
                          }
                          className="w-full accent-[#1C1A17] bg-[#E8E4D9]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 8: Communication Style */}
              {currentStep === 8 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Communication Style & Tone</h2>
                  <p className="text-xs text-[#686052]">Describe your preferred vocabulary, conciseness, and rhetoric style.</p>
                  
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Tone & Vocabulary Directives</label>
                    <textarea
                      rows={6}
                      value={wizardData.communicationStyle}
                      onChange={(e) => updateWizardData({ communicationStyle: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-sm focus:outline-none focus:border-[#1C1A17]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 9: Document Ingestion */}
              {currentStep === 9 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Ingest Supporting Documents</h2>
                  <p className="text-xs text-[#686052]">Upload strategic memos, journals, or speeches to seed memory index.</p>
                  
                  <div className="border-2 border-dashed border-[#D5CFC0] rounded-2xl p-8 text-center bg-[#F4F2EB]/50 hover:border-[#1C1A17] transition-colors cursor-pointer space-y-3">
                    <UploadCloud className="w-12 h-12 mx-auto text-[#A39C8C]" />
                    <p className="text-sm font-medium text-[#1C1A17]">Drag & Drop PDF Memos, Audio Clips, or Text Archives</p>
                    <p className="text-xs font-mono text-[#A39C8C]">Client-side zero-knowledge encryption applied automatically.</p>
                  </div>
                </div>
              )}

              {/* STEP 10: Review & Synthesis */}
              {currentStep === 10 && (
                <div className="space-y-6">
                  <h2 className="font-editorial text-3xl italic text-[#1C1A17]">Digital Twin Synthesis Summary</h2>
                  <p className="text-xs text-[#686052]">Verify your sovereign persona weights before compiling vector index.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4F2EB] p-5 rounded-2xl border border-[#E1DCD0] text-xs space-y-2 sm:space-y-0">
                    <div>
                      <span className="font-mono text-[10px] text-[#A39C8C] uppercase">IDENTITY ANCHOR</span>
                      <p className="font-semibold text-[#1C1A17]">{wizardData.fullName}</p>
                      <p className="text-[#686052]">{wizardData.title}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#A39C8C] uppercase">HEURISTICS PROFILE</span>
                      <p className="text-[#1C1A17] truncate">{wizardData.decisionHeuristics}</p>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* Wizard Footer Navigation Controls */}
          <div className="pt-8 border-t border-[#ECE8DD] flex justify-between items-center mt-6">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-5 py-2.5 rounded-full text-xs font-medium border flex items-center space-x-2 ${
                currentStep === 1
                  ? 'opacity-40 cursor-not-allowed border-[#E1DCD0] text-[#A39C8C]'
                  : 'bg-[#F4F2EB] text-[#1C1A17] border-[#E1DCD0] hover:bg-[#E8E4D9]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {currentStep < 10 ? (
              <button
                onClick={nextStep}
                className="px-6 py-2.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle flex items-center space-x-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={isSynthesizing}
                className="px-8 py-2.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-floating flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-[#C8A468]" />
                <span>{isSynthesizing ? 'Synthesizing Model...' : 'Compile Sovereign Twin'}</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
