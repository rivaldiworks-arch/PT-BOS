import React, { useState } from 'react';
import { GitCommit, ArrowRight, CheckCircle2, FileText, Ship, Anchor, Clock, Info } from 'lucide-react';
import { workflowSteps } from '../data/companyData';
import { ProjectTimeline } from './ProjectTimeline';

interface WorkflowSectionProps {
  lang: 'ID' | 'EN';
}

export const WorkflowSection: React.FC<WorkflowSectionProps> = ({ lang }) => {
  const [selectedStep, setSelectedStep] = useState<number>(1);

  const activeStepObj = workflowSteps.find(s => s.step === selectedStep) || workflowSteps[0];

  return (
    <section id="alur" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <GitCommit className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'SOP Operasional Pengiriman' : 'Operational Flowchart'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            FLOW CHART OPERASIONAL
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Alur proses pengiriman barang & sewa kapal yang terstruktur, transparan, dan terukur dari awal hingga akhir.
          </p>
        </div>

        {/* Visual Flowchart Track */}
        <div className="mb-12 overflow-x-auto pb-4">
          <div className="min-w-[800px] flex items-center justify-between relative px-4">
            
            {/* Connecting line */}
            <div className="absolute top-1/2 left-8 right-8 h-1 bg-white/10 -translate-y-1/2 -z-0" />

            {workflowSteps.map((stepItem) => {
              const isSelected = stepItem.step === selectedStep;
              const isPassed = stepItem.step < selectedStep;

              return (
                <div
                  key={stepItem.step}
                  onClick={() => setSelectedStep(stepItem.step)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 backdrop-blur-md ${
                    isSelected
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/40 scale-110 ring-4 ring-cyan-500/30 border border-cyan-300'
                      : isPassed
                      ? 'bg-slate-800/80 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-900/60 text-slate-400 border border-white/10 group-hover:border-white/20'
                  }`}>
                    {stepItem.step}
                  </div>

                  <span className={`mt-3 text-[11px] font-semibold text-center max-w-[100px] line-clamp-2 ${
                    isSelected ? 'text-cyan-300' : 'text-slate-400'
                  }`}>
                    {stepItem.code}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Detailed View Card */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center font-black text-xl text-cyan-300 backdrop-blur-md">
                0{activeStepObj.step}
              </div>
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
                  TAHAP {activeStepObj.step} DARI 7
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {activeStepObj.code} - {activeStepObj.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                disabled={selectedStep === 1}
                onClick={() => setSelectedStep(prev => Math.max(1, prev - 1))}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/15 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold rounded-lg text-slate-200 backdrop-blur-md transition-all"
              >
                &larr; Tahap Sebelumnya
              </button>
              <button
                disabled={selectedStep === 7}
                onClick={() => setSelectedStep(prev => Math.min(7, prev + 1))}
                className="px-4 py-2 bg-cyan-600/90 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold rounded-lg text-white border border-cyan-400/30 flex items-center gap-1 shadow-lg shadow-cyan-900/30 backdrop-blur-md transition-all"
              >
                <span>Tahap Selanjutnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-400">Ringkasan Operasional</h4>
              <p className="text-sm font-medium text-slate-200 leading-relaxed">
                {activeStepObj.description}
              </p>
            </div>

            <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-400">Detail Ketentuan & Regulasi</h4>
              <p className="text-sm font-normal text-slate-300 leading-relaxed">
                {activeStepObj.detail}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
            <Info className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Alur proses ini dirancang untuk menjamin kepastian hukum, jadwal tepat waktu, serta keselamatan pelayaran secara menyeluruh.</span>
          </div>
        </div>

        {/* Interactive Project Timeline & Operational Milestones */}
        <ProjectTimeline lang={lang} />

      </div>
    </section>
  );
};
