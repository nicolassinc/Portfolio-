import React, { useState, useEffect, useRef } from 'react';
import { experiences } from '../data';
import { Briefcase, Calendar, ChevronDown, ChevronUp, Search, Tag, Sparkles, TrendingUp, Cpu, Award } from 'lucide-react';

// Structured milestones for the graphical line-and-time chart
const timelineMilestones = [
  {
    id: 4, // index 4 in experiences: Jovem Aprendiz
    year: "2018",
    periodLabel: "2018 - 2019",
    company: "Santa Casa da Bahia",
    roleShort: "Faturamento Hospitalar",
    indexLabel: "01",
    metricValue: 25, // Complexity & Autonomy baseline
    techSkill: "Sistemas ERP & Prontuários",
    financialSkill: "Triagem & Auditoria básica",
    impact: "Redução de discrepâncias fiscais e glosas administrativas"
  },
  {
    id: 3, // index 3 in experiences: Arena Esportiva
    year: "2021",
    periodLabel: "2021 - 2022",
    company: "Arena Esportiva",
    roleShort: "Análise de Odds & Suporte L2",
    indexLabel: "02",
    metricValue: 50,
    techSkill: "Estatística & Suporte Remoto L2",
    financialSkill: "Calibração de Risco / Odds",
    impact: "Auditoria antifraude de bilhetes e otimização de feeds de dados em tempo real"
  },
  {
    id: 2, // index 2 in experiences: Grupo Ramiro Campelo
    year: "2022",
    periodLabel: "2022 - 2023",
    company: "Grupo Ramiro Campelo",
    roleShort: "Suporte Adm. & KPIs",
    indexLabel: "03",
    metricValue: 65,
    techSkill: "Tratamento de Dados & Power BI",
    financialSkill: "Faturamento & KPIs de Venda",
    impact: "Mapeamento de rotinas comerciais reduzindo erros de seguros em 15%"
  },
  {
    id: 1, // index 1 in experiences: BM Corporation
    year: "2023",
    periodLabel: "2023 - 2025",
    company: "BM Corporation",
    roleShort: "Gestão Fin. de Consórcios",
    indexLabel: "04",
    metricValue: 82,
    techSkill: "Power BI & Auditoria de Crédito",
    financialSkill: "Fluxos de Caixa & Análise de Garantias",
    impact: "Gestão de repasses, liquidação de cotas e governança cadastral complexa"
  },
  {
    id: 0, // index 0 in experiences: MS Condomínios
    year: "2025",
    periodLabel: "2025 - Atualmente",
    company: "MS Condomínios",
    roleShort: "Assistente Adm. Financeiro",
    indexLabel: "05",
    metricValue: 98,
    techSkill: "IA OCR (ChatGPT/Claude) & Excel Avançado",
    financialSkill: "Conciliação Multi-CNPJ & Contas a Pagar",
    impact: "Otimização de rotinas repetitivas através de Inteligência Artificial aplicada"
  }
];

export default function ExperienceTimeline() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [expandedIndices, setExpandedIndices] = useState<number[]>([0]); // Expand first by default
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(4); // Default to latest (index 4 corresponds to MS Condomínios, latest chronologically)
  
  const elementRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const toggleExpand = (idx: number) => {
    if (expandedIndices.includes(idx)) {
      setExpandedIndices(expandedIndices.filter(i => i !== idx));
    } else {
      setExpandedIndices([...expandedIndices, idx]);
    }
  };

  const handleMilestoneClick = (milestoneIdx: number, expIdx: number) => {
    setActiveMilestoneIdx(milestoneIdx);
    
    // Auto expand the clicked experience
    if (!expandedIndices.includes(expIdx)) {
      setExpandedIndices([...expandedIndices, expIdx]);
    }

    // Scroll smoothly to selected card
    const targetElement = elementRefs.current[expIdx];
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Sync activeMilestoneIdx with scrolled elements or manually clicked cards
  const selectExperience = (expIdx: number) => {
    const milestoneIdx = timelineMilestones.findIndex(m => m.id === expIdx);
    if (milestoneIdx !== -1) {
      setActiveMilestoneIdx(milestoneIdx);
    }
  };

  // Extract all tags from experiences
  const allTags = Array.from(
    new Set(experiences.flatMap(exp => exp.skillsAssociated))
  );

  const filteredExperiences = experiences.filter(exp => {
    const matchesSearch = 
      exp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.activities.some(act => act.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesTag = !selectedTag || exp.skillsAssociated.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const getTagColorClass = (skillName: string) => {
    const name = skillName.toLowerCase();
    if (
      name.includes('pagar') || 
      name.includes('bancária') || 
      name.includes('conciliação') || 
      name.includes('cnpj') || 
      name.includes('gerenciais') || 
      name.includes('caixa') || 
      name.includes('crédito') || 
      name.includes('finance')
    ) {
      return 'bg-amber-500/5 border-amber-500/20 text-[#F5A623]';
    }
    
    if (
      name.includes('ai') || 
      name.includes('ia') || 
      name.includes('prompt') || 
      name.includes('excel') || 
      name.includes('power bi') || 
      name.includes('bi') || 
      name.includes('computacional') || 
      name.includes('sistemas') || 
      name.includes('remoto') || 
      name.includes('odds') || 
      name.includes('automatizado')
    ) {
      return 'bg-purple-950/20 border-purple-800/20 text-purple-400';
    }
    
    return 'bg-zinc-900 border-zinc-800 text-zinc-450';
  };

  // Calculate SVG dimensions for the responsive custom line chart
  const activeMilestone = timelineMilestones[activeMilestoneIdx];

  return (
    <div className="space-y-8" id="experiencia">
      
      {/* 1. VISUAL INTERACTIVE LINE-AND-TIME CHART (Gráfico de Linha e Tempo) */}
      <div className="bg-zinc-950/60 border border-zinc-900 rounded-2xl p-5 md:p-6 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 bg-[#F5A623]/2 rounded-full blur-[60px] pointer-events-none"></div>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-zinc-900/60 pb-4">
          <div className="space-y-1">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#F5A623]" />
              Painel Interativo de Trajetória & Escala
            </h4>
            <p className="text-[11px] text-zinc-550 font-mono">
              O gráfico de tempo ilustra o grau de responsabilidade, tecnologia e faturamento consolidado. Selecione os nós para navegar.
            </p>
          </div>
          <span className="text-[10px] bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/25 font-mono px-2 py-0.5 rounded uppercase">
            Escopo Analítico & IA
          </span>
        </div>

        {/* The Graphic Visualizer */}
        <div className="relative pt-4 pb-2">
          
          {/* Main Visual Line Chart container */}
          <div className="w-full h-28 relative">
            
            {/* Horizontal timeline background guidance lines */}
            <div className="absolute w-full h-[1px] bg-zinc-900 top-[10%]"></div>
            <div className="absolute w-full h-[1px] bg-zinc-900 top-[50%]"></div>
            <div className="absolute w-full h-[1px] bg-zinc-920 top-[90%] border-dashed"></div>

            {/* Core Line Chart representing trajectory progression (SVG) */}
            <svg className="w-full h-full overflow-visible absolute top-0 left-0" preserveAspectRatio="none">
              <defs>
                {/* Gradient shader for the glow profile under our progression curve */}
                <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5A623" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#F5A623" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              
              {/* Interpolated curve path */}
              <path
                d={`M ${0 * 25}% ${100 - timelineMilestones[0].metricValue}% 
                   L ${1 * 25}% ${100 - timelineMilestones[1].metricValue}% 
                   L ${2 * 25}% ${100 - timelineMilestones[2].metricValue}% 
                   L ${3 * 25}% ${100 - timelineMilestones[3].metricValue}% 
                   L ${4 * 25}% ${100 - timelineMilestones[4].metricValue}%`}
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="10"
                className="opacity-20 stroke-linecap-round"
              />
              <path
                d={`M ${0 * 25}% ${100 - timelineMilestones[0].metricValue}% 
                   L ${1 * 25}% ${100 - timelineMilestones[1].metricValue}% 
                   L ${2 * 25}% ${100 - timelineMilestones[2].metricValue}% 
                   L ${3 * 25}% ${100 - timelineMilestones[3].metricValue}% 
                   L ${4 * 25}% ${100 - timelineMilestones[4].metricValue}%`}
                fill="none"
                stroke="#F5A623"
                strokeWidth="2.5"
                strokeDasharray="600"
                className="stroke-linecap-round filter drop-shadow-[0_0_8px_rgba(245,166,35,0.4)]"
              />
            </svg>

            {/* Node placement representing years and jobs */}
            <div className="absolute inset-0 flex justify-between items-center z-10">
              {timelineMilestones.map((milestone, idx) => {
                const isActive = activeMilestoneIdx === idx;
                
                // Position calculations are tied straight to the flex box justify-between
                return (
                  <button
                    key={milestone.year}
                    onClick={() => handleMilestoneClick(idx, milestone.id)}
                    className="relative group focus:outline-none flex flex-col items-center select-none"
                    style={{ transform: `translateY(${50 - milestone.metricValue * 0.8}px)` }}
                  >
                    {/* Glowing outer ring */}
                    <span className={`absolute h-8 w-8 rounded-full transition-all duration-300 -top-2 ${
                      isActive 
                        ? 'bg-[#F5A623]/20 border border-[#F5A623]/40 scale-125 animate-pulse' 
                        : 'bg-transparent border border-zinc-800 scale-90 group-hover:bg-zinc-900 group-hover:scale-100'
                    }`}></span>

                    {/* Core node dot */}
                    <span className={`h-4 w-4 rounded-full border transition-all duration-300 z-10 flex items-center justify-center ${
                      isActive 
                        ? 'bg-black border-[#F5A623] text-[#F5A623] scale-110' 
                        : 'bg-[#161618] border-zinc-700 text-zinc-500 group-hover:border-[#F5A623]'
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-[#F5A623] animate-ping' : 'bg-zinc-650'}`}></span>
                    </span>

                    {/* Simple metadata hovering on active */}
                    <span className={`absolute -top-7 text-[10px] font-mono tracking-wider font-extrabold transition-all duration-300 ${
                      isActive ? 'text-[#F5A623] scale-110 opacity-100' : 'text-zinc-500 opacity-60 group-hover:opacity-100'
                    }`}>
                      {milestone.year}
                    </span>

                    {/* Brief Label on active/hover */}
                    <span className="absolute -bottom-6 text-[9px] font-mono tracking-widest uppercase text-zinc-500 w-24 text-center mt-2 group-hover:text-zinc-300 hidden md:block select-none truncate">
                      {milestone.company}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>
          
          {/* Spacing for mobile layout bottom markers of SVM */}
          <div className="h-6"></div>
        </div>

        {/* Micro Dashboard Panel representing the SELECTED Trajectory Point */}
        <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-4 md:p-5 mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-center transition-all duration-300 hover:border-zinc-800">
          
          <div className="md:col-span-4 space-y-1 border-r border-zinc-900/60 pr-2">
            <span className="text-[10px] font-mono uppercase text-zinc-550 block tracking-widest">{activeMilestone.periodLabel}</span>
            <h5 className="font-display font-bold text-white text-md lead-none">{activeMilestone.company}</h5>
            <p className="text-xs text-[#F5A623] font-mono font-medium">{activeMilestone.roleShort}</p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-3">
            <div className="space-y-0.5">
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Nível Operacional</span>
              <div className="flex items-center gap-2">
                <div className="w-full bg-zinc-950 h-1.5 rounded overflow-hidden">
                  <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${activeMilestone.metricValue}%` }}></div>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-400">{activeMilestone.metricValue}%</span>
              </div>
            </div>

            <div className="space-y-0.5">
              <span className="block text-[9px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1">
                <Cpu className="h-3 w-3 text-purple-400" />
                Destaque Técnico
              </span>
              <span className="block text-[11px] text-zinc-300 font-mono font-medium truncate">{activeMilestone.techSkill}</span>
            </div>
          </div>

          <div className="md:col-span-3 border-l-0 md:border-l border-zinc-900/80 pl-0 md:pl-5 space-y-1">
            <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Ações de Impacto</span>
            <p className="text-[11px] text-zinc-400 font-sans leading-snug">{activeMilestone.impact}</p>
          </div>

        </div>

      </div>

      {/* 2. SEARCH & CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
        <div>
          <h3 className="font-display text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
            <span className="h-2 w-2 rounded-full bg-[#F5A623] animate-pulse"></span>
            Filtro de Cargos & Mapeamentos
          </h3>
          <p className="text-xs text-zinc-500 font-semibold">Clique no cargo abaixo para visualizar o detalhamento prático</p>
        </div>
        
        {/* Search */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-600" />
            <input
              type="text"
              placeholder="Buscar histórico..."
              className="pl-8 pr-3 py-1.5 bg-[#121214] border border-zinc-900 rounded-lg text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#F5A623] transition-colors w-48 font-mono"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-1.5 px-1 py-0.5">
        <button
          onClick={() => setSelectedTag(null)}
          className={`px-3 py-1 rounded-full text-xs font-mono tracking-wider transition-all uppercase border ${
            !selectedTag 
              ? 'bg-[#F5A623]/10 text-[#F5A623] border-[#F5A623]/25 font-bold' 
              : 'bg-zinc-950 text-zinc-500 hover:text-white border-zinc-900'
          }`}
        >
          Todos
        </button>
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
            className={`px-3 py-1 rounded-full text-xs font-mono tracking-wider transition-all uppercase border ${
              tag === selectedTag 
                ? 'bg-[#F5A623]/10 text-[#F5A623] border-[#F5A623]/35 font-bold' 
                : 'bg-zinc-950 text-zinc-500 hover:text-white border-zinc-900'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* 3. TIMELINE CARDS LIST */}
      <div className="relative border-l border-zinc-900 ml-4 md:ml-6 pl-6 space-y-6">
        {filteredExperiences.length > 0 ? (
          filteredExperiences.map((exp, index) => {
            const originalIndex = experiences.indexOf(exp);
            const isExpanded = expandedIndices.includes(originalIndex);
            
            // Highlight MS Condomínios and BM Corporation as highly recent/technological
            const isFeatured = originalIndex === 0 || originalIndex === 1; 
            const isSelectedInChart = timelineMilestones[activeMilestoneIdx].id === originalIndex;

            return (
              <div 
                ref={el => { elementRefs.current[originalIndex] = el; }}
                key={exp.role} 
                onClick={() => {
                  toggleExpand(originalIndex);
                  selectExperience(originalIndex);
                }}
                className={`relative group transition-all duration-300 transform ${
                  isSelectedInChart 
                    ? 'scale-[1.015] z-10' 
                    : 'hover:scale-[1.005]'
                }`}
              >
                {/* Timeline node icon */}
                <span className={`absolute -left-[35px] top-4 flex items-center justify-center h-[18px] w-[18px] rounded-full border transition-all duration-300 ${
                  isSelectedInChart
                    ? 'bg-[#F5A623] border-[#F5A623] text-black shadow-[0_0_12px_rgba(245,166,35,0.4)] scale-110'
                    : isFeatured 
                    ? 'bg-zinc-950 border-[#F5A623]/40 text-[#F5A623]' 
                    : 'bg-[#121214] border-zinc-850 text-zinc-650 group-hover:border-[#F5A623]/50 group-hover:text-zinc-400'
                }`}>
                  <Briefcase className="h-2 w-2" />
                </span>

                {/* Main Card */}
                <div 
                  className={`p-5 rounded-2xl border transition-all duration-300 border-l-[3px] bg-zinc-950/40 relative overflow-hidden ${
                    isSelectedInChart 
                      ? 'border-l-[#F5A623] border-zinc-800 shadow-[0_0_20px_rgba(245,166,35,0.05)] bg-gradient-to-r from-zinc-950 to-zinc-900/30' 
                      : isExpanded 
                      ? 'border-l-[#F5A623]/50 border-zinc-900 bg-zinc-950/60' 
                      : 'border-l-transparent border-zinc-900 hover:border-l-zinc-700 hover:bg-zinc-950/70'
                  }`}
                >
                  
                  {/* Visual flare for featured roles */}
                  {isFeatured && (
                    <div className="absolute right-0 top-0 h-16 w-16 bg-gradient-to-br from-[#F5A623]/5 to-transparent pointer-events-none rounded-bl-full"></div>
                  )}

                  {/* Top Row: Role, Period */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-2.5 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-850">
                          {`0${originalIndex + 1}`}
                        </span>
                        <h4 className={`font-display font-semibold transition-colors ${
                          isSelectedInChart ? 'text-[#F5A623] text-base md:text-md' : 'text-white text-base'
                        }`}>
                          {exp.role}
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-400 font-semibold mt-1">{exp.company}</p>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900/60 border border-zinc-800 rounded-md text-[10px] text-zinc-400 font-mono self-start select-none">
                      <Calendar className="h-3 w-3 text-[#F5A623]" />
                      {exp.period}
                    </div>
                  </div>

                  {/* Short description */}
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-3xl mb-4 font-sans text-left">
                    {exp.description}
                  </p>

                  {/* Skills/Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {exp.skillsAssociated.map(sk => (
                      <span 
                        key={sk} 
                        className={`flex items-center gap-1 px-2.5 py-0.5 rounded border text-[9px] font-mono select-none transition-colors ${getTagColorClass(sk)}`}
                      >
                        <Tag className="h-2 w-2 opacity-75" />
                        {sk}
                      </span>
                    ))}
                  </div>

                  {/* Accordion toggle indicator */}
                  <div className="border-t border-zinc-900/80 mt-4 pt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400 group-hover:text-white transition-all font-mono tracking-wider font-semibold">
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-3.5 w-3.5 text-[#F5A623]" />
                          Ocultar Atividades
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-3.5 w-3.5 text-[#F5A623]" />
                          Visualizar Atividades ({exp.activities.length})
                        </>
                      )}
                    </span>
                    
                    <span className="text-[10px] text-zinc-600 font-mono">Expandir Detalhes</span>
                  </div>

                  {/* Expandable Activities */}
                  {isExpanded && (
                    <div className="mt-4 space-y-3 pl-2 border-t border-zinc-900/60 pt-4 cursor-default text-left" onClick={(e) => e.stopPropagation()}>
                      {exp.activities.map((activity, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-450">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623] mt-1.5 flex-shrink-0"></span>
                          <span>{activity}</span>
                        </div>
                      ))}

                      {/* Special AI Highlight for younger positions to demonstrate continuous optimization */}
                      {exp.company === "MS Condomínios" && (
                        <div className="mt-4 p-4 bg-purple-950/10 border border-purple-900/15 rounded-xl flex items-start gap-2.5 max-w-2xl">
                          <Sparkles className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                          <p className="text-[11px] text-purple-300/90 leading-relaxed text-left">
                            <strong className="text-white font-medium">Automação Analítica & IA OCR:</strong> Desenhou planilhas inteligentes integradas a engenharias de prompts com LLMs (ChatGPT/Claude), operando rotinas robustas para auditoria automática de demonstrativos condominiais de múltiplos CNPJs.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center bg-[#121214] rounded-xl border border-zinc-900">
            <p className="text-sm text-zinc-500 font-mono">Nenhum resultado encontrado para os critérios de busca.</p>
          </div>
        )}
      </div>
    </div>
  );
}
