import React from 'react';
import { degrees } from '../data';
import { Award, BookOpen, Clock, GraduationCap, CheckCircle2, Building, Landmark, Percent, Calendar, Sparkles } from 'lucide-react';

export default function AcademicTracker() {
  // We have 2 degrees in degrees array in data.ts
  const financeDegree = degrees[0]; // Tecnólogo em Gestão Financeira (2027)
  const adminDegree = degrees[1];   // Bacharelado em Administração (2028)

  return (
    <div className="space-y-6" id="academico">
      
      {/* 1. HERO CO-STUDY HEADER CARD */}
      <div className="relative bg-gradient-to-br from-zinc-950 via-zinc-950 to-zinc-900/60 border border-zinc-900 rounded-2xl p-6 md:p-8 overflow-hidden">
        <div className="absolute top-0 right-0 h-48 w-48 bg-[#F5A623]/2 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 h-36 w-36 bg-purple-500/2 rounded-full blur-[65px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
          <div className="space-y-3 max-w-2xl text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/25 rounded-md text-[10px] font-mono tracking-widest uppercase font-bold">
              <GraduationCap className="h-3.5 w-3.5 animate-pulse" />
              Dupla Graduação Simultânea (Dual Enrollment)
            </span>
            <h3 className="font-display font-bold text-white text-xl sm:text-2xl tracking-tight">
              Especialização Interdisciplinar Corporativa
            </h3>
            <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
              Desenvolvimento conjunto e simultâneo de conhecimentos estratégicos em <strong className="text-white">Administração</strong> e competências matemáticas e analíticas em <strong className="text-white">Gestão Financeira</strong> pela UNIFATECIE. Uma fusão pensada para criar governança empresarial de alta eficiência e auditoria blindada.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-850 p-4 rounded-xl select-none">
            <div className="text-left">
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Instituição de Ensino</span>
              <span className="block text-sm font-display font-medium text-white">UNIFATECIE</span>
              <span className="block text-[9px] font-mono text-[#F5A623] uppercase tracking-wider">Centro Universitário</span>
            </div>
          </div>
        </div>

        {/* Highlight Sinergia */}
        <div className="mt-6 pt-5 border-t border-zinc-900/80 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-950/20 space-y-2">
            <span className="text-[10px] font-mono text-[#F5A623] font-bold block uppercase tracking-wider">01. Visão Sistêmica</span>
            <p className="text-xs text-zinc-405 leading-relaxed font-sans">
              A união de Administração e Finanças capacita para ler demonstrativos de resultados (DRE) com olhar estratégico sobre a organização geral e tomada de decisão de alta escalabilidade.
            </p>
          </div>
          <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-950/20 space-y-2">
            <span className="text-[10px] font-mono text-purple-400 font-bold block uppercase tracking-wider">02. Rigor & Compliance</span>
            <p className="text-xs text-zinc-405 leading-relaxed font-sans">
              Concilia processos de governança corporativa, compliance legal de contratos tributários e matemática financeira avançada com HP 12C de modo integrado.
            </p>
          </div>
          <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-950/20 space-y-2">
            <span className="text-[10px] font-mono text-emerald-400 font-bold block uppercase tracking-wider">03. Otimizações Práticas</span>
            <p className="text-xs text-zinc-405 leading-relaxed font-sans">
              Pronto-atendimento de demandas burocráticas complexas por lançamentos integrados automatizados por IA generativa e planilhas analíticas, reduzindo glosas.
            </p>
          </div>
        </div>
      </div>

      {/* 2. DUAL CARDS COMPARISON PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CARD A: GESTÃO FINANCEIRA */}
        <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 md:p-6 space-y-6 flex flex-col justify-between hover:border-amber-500/10 transition-all duration-300">
          <div className="space-y-4">
            
            {/* Header Degree */}
            <div className="flex justify-between items-start border-b border-zinc-900 pb-4">
              <div className="flex gap-3">
                <div className="p-2 bg-amber-500/10 border border-amber-500/25 text-[#F5A623] rounded-lg">
                  <Landmark className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Curso Tecnólogo</span>
                  <h4 className="font-display font-bold text-white text-md mt-0.5">{financeDegree.name}</h4>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-amber-500/10 text-[#F5A623] px-2 py-0.5 rounded-full border border-amber-500/20">
                Ativo
              </span>
            </div>

            {/* General Specs */}
            <div className="grid grid-cols-2 gap-3.5 text-left font-mono">
              <div className="bg-zinc-905 p-3 rounded-xl border border-zinc-900/50">
                <span className="block text-[9px] text-zinc-500 uppercase tracking-widest">Formatura Estimada</span>
                <span className="block text-md font-semibold text-white mt-1 flex items-center gap-1.5 ">
                  <Calendar className="h-3.5 w-3.5 text-[#F5A623]" />
                  {financeDegree.expectedCompletion}
                </span>
              </div>
              <div className="bg-zinc-905 p-3 rounded-xl border border-zinc-900/50">
                <span className="block text-[9px] text-zinc-500 uppercase tracking-widest">Matriz Curricular</span>
                <span className="block text-md font-semibold text-zinc-350 mt-1">{financeDegree.curriculum}</span>
              </div>
            </div>

            {/* Core Study Pillars */}
            <div className="space-y-2.5 text-left">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Pilares de Excelência Teórico-Prática</span>
              <ul className="space-y-2 text-xs font-mono text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>Matemática Financeira e Cálculos de Investimentos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>Demonstrações Contábeis Avançadas e Balanços (DRE)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>Gestão Orçamentária, de Custos e Tributação Corporativa</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Progress indicators visually */}
          <div className="border-t border-zinc-900 pt-4 text-left">
            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mb-1.5 uppercase tracking-wide">
              <span>Integralização Acadêmica</span>
              <span className="text-amber-500">Cursando Ativamente</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 w-[55%] rounded-full"></div>
            </div>
          </div>

        </div>

        {/* CARD B: ADMINISTRAÇÃO */}
        <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 md:p-6 space-y-6 flex flex-col justify-between hover:border-purple-500/10 transition-all duration-300">
          <div className="space-y-4">
            
            {/* Header Degree */}
            <div className="flex justify-between items-start border-b border-zinc-900 pb-4">
              <div className="flex gap-3">
                <div className="p-2 bg-purple-500/10 border border-purple-500/25 text-purple-400 rounded-lg">
                  <Building className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Curso Bacharelado</span>
                  <h4 className="font-display font-bold text-white text-md mt-0.5">{adminDegree.name}</h4>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-[#F5A623]/10 text-[#F5A623] px-2 py-0.5 rounded-full border border-[#F5A623]/20">
                Ativo
              </span>
            </div>

            {/* General Specs */}
            <div className="grid grid-cols-2 gap-3.5 text-left font-mono">
              <div className="bg-zinc-905 p-3 rounded-xl border border-zinc-900/50">
                <span className="block text-[9px] text-zinc-500 uppercase tracking-widest">Formatura Estimada</span>
                <span className="block text-md font-semibold text-white mt-1 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-purple-400" />
                  {adminDegree.expectedCompletion}
                </span>
              </div>
              <div className="bg-zinc-905 p-3 rounded-xl border border-zinc-900/50">
                <span className="block text-[9px] text-zinc-500 uppercase tracking-widest">Matriz Curricular</span>
                <span className="block text-md font-semibold text-zinc-350 mt-1">{adminDegree.curriculum}</span>
              </div>
            </div>

            {/* Core Study Pillars */}
            <div className="space-y-2.5 text-left">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Pilares de Excelência Teórico-Prática</span>
              <ul className="space-y-2 text-xs font-mono text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Teoria Geral de Administração & Modelos de Negócios</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Planejamento Estratégico & Gestão de Pessoas (SLAs)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Modelos de Decisões, Negócios Digitais & Marketing</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Progress indicators visually */}
          <div className="border-t border-zinc-900 pt-4 text-left">
            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mb-1.5 uppercase tracking-wide">
              <span>Integralização Acadêmica</span>
              <span className="text-purple-400">Cursando Ativamente</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 w-[45%] rounded-full"></div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
