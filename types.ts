import React, { useState, useEffect } from 'react';
import { personalInfo } from './data';
import ExperienceTimeline from './components/ExperienceTimeline';
import AcademicTracker from './components/AcademicTracker';
import CertificationsGrid from './components/CertificationsGrid';
import ResumeBuilder from './components/ResumeBuilder';
import ProposalBuilder from './components/ProposalBuilder';
import { Sparkles, FileText, ArrowRight, User, TrendingUp, HelpCircle, Mail, Phone, ExternalLink, Coins, BarChart3, Cpu, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Dynamic top bar progress line percentage
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollPercent((window.scrollY / totalHeight) * 100);
      }

      // Smooth section entries
      const elements = document.querySelectorAll('.reveal-entry');
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = (rect.top < window.innerHeight - 80) && (rect.bottom > 0);
        if (isVisible) {
          el.classList.add('revealed');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    setTimeout(handleScroll, 150); // Initial kickoff trigger

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#F5A623] selection:text-black">
      
      {/* 1. FIXED TOPBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-zinc-900/80">
        {/* Scroll Progress line indicator of height 2px */}
        <div 
          className="h-[2px] bg-[#F5A623] transition-all duration-100 ease-out" 
          style={{ width: `${scrollPercent}%` }}
        ></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="border-r border-zinc-800/80 pr-3 flex items-center">
              <img 
                src="https://img.freepik.com/vetores-premium/ns-vetor-logotipo_724449-204.jpg?semt=ais_hybrid&w=740&q=80" 
                alt="NS Logo" 
                className="h-10 w-10 object-cover rounded-md filter invert-100 brightness-110 contrast-125 select-none"
                style={{ mixBlendMode: 'screen', filter: 'invert(1) contrast(1.2)' }}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-wide text-white leading-none">Nícolas Sinclair</span>
              <span className="font-mono text-[9px] text-zinc-500 mt-1 leading-none uppercase tracking-widest">Salvador - BA • Finanças & IA</span>
            </div>
          </div>

          {/* Menu com itens horizontais polidos */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-widest">
            <a href="#sobre" className="text-zinc-400 hover:text-[#F5A623] transition-colors relative group py-1">
              Sobre
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#F5A623] transition-all group-hover:w-full"></span>
            </a>
            <a href="#experiencia" className="text-zinc-400 hover:text-[#F5A623] transition-colors relative group py-1">
              Experiência
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#F5A623] transition-all group-hover:w-full"></span>
            </a>
            <a href="#habilidades" className="text-zinc-400 hover:text-[#F5A623] transition-colors relative group py-1">
              Habilidades
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#F5A623] transition-all group-hover:w-full"></span>
            </a>
            <a href="#recrutar" className="text-zinc-400 hover:text-[#F5A623] transition-colors relative group py-1">
              Contato
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#F5A623] transition-all group-hover:w-full"></span>
            </a>
          </nav>

          {/* Badge & Call to Action on Widescreen */}
          <div className="hidden lg:flex items-center gap-3.5">
            <a 
              href="https://dashboard-profissional-n-colas-sinclair-139757663148.us-east1.run.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono tracking-wider text-[#F5A623] hover:text-[#F5A623]/90 bg-zinc-900/40 hover:bg-zinc-900/80 border border-[#F5A623]/40 hover:border-[#F5A623]/80 font-bold px-3.5 py-2 rounded-lg transition-all flex items-center gap-1.5 focus:outline-none"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              DASHBOARD ANALÍTICO
            </a>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900/60 border border-zinc-800 rounded-full text-[10px] font-mono text-zinc-400 select-none">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Disponível para Propostas</span>
            </div>
            <a 
              href="#recrutar"
              className="text-[10px] font-mono tracking-wider text-black bg-[#F5A623] hover:bg-[#F5A623]/90 font-bold px-4 py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(245,166,35,0.15)] hover:shadow-[0_0_25px_rgba(245,166,35,0.25)] hover:scale-[1.02]"
            >
              SIMULAR CONTRATAÇÃO
            </a>
          </div>

          {/* Hamburger Icon on Mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="text-zinc-400 hover:text-[#F5A623] focus:outline-none p-2"
              aria-label="Abrir Menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0A]/95 border-b border-zinc-900 px-4 py-4 space-y-3 font-mono text-xs uppercase tracking-wider transition-all duration-300">
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-400 hover:text-[#F5A623]">Sobre</a>
            <a href="#experiencia" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-400 hover:text-[#F5A623]">Experiência</a>
            <a href="#habilidades" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-400 hover:text-[#F5A623]">Habilidades</a>
            <a href="#recrutar" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-400 hover:text-[#F5A623]">Contato</a>
            
            <div className="pt-3 border-t border-zinc-900/80 flex flex-col gap-2">
              <a 
                href="https://dashboard-profissional-n-colas-sinclair-139757663148.us-east1.run.app/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-[10px] border border-[#F5A623]/40 text-[#F5A623] hover:text-[#F5A623] font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 bg-zinc-900/20"
              >
                <TrendingUp className="h-3.5 w-3.5 text-[#F5A623]" />
                DASHBOARD ANALÍTICO
              </a>
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 py-1 pl-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Disponível para Propostas</span>
              </div>
              <a 
                href="#recrutar"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-[10px] bg-[#F5A623] text-black font-bold py-2 rounded-lg"
              >
                SIMULAR CONTRATAÇÃO
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        
        {/* ================= SEÇÃO 1: HERO ================= */}
        <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 flex flex-col items-center justify-center min-h-[90vh]">
          {/* Subtle Radial Ambient light centerpiece */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full bg-[#111111]/80 blur-[120px] pointer-events-none z-0"></div>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10 w-full">
            
            {/* Left Content column: Single headline, 2 CTAs */}
            <div className="md:col-span-12 lg:col-span-7 flex flex-col items-start text-left space-y-7">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900/60 border border-zinc-800 rounded-full text-xs text-zinc-400 select-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623] animate-pulse"></span>
                  <span>Interseção entre Finanças Corporativas & IA</span>
                </div>
                
                {/* Headline display scale */}
                <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-[52px] leading-[1.1] text-white tracking-tight">
                  Automatizando <br className="hidden md:block"/>
                  <span className="bg-gradient-to-r from-[#F5A623] via-amber-400 to-[#F5A623] bg-clip-text text-transparent">Finanças Corporativas</span> <br className="hidden md:block"/>
                  com Inteligência Artificial
                </h1>
              </div>

              {/* Subtitles limit to 2 lines visual length */}
              <p className="text-zinc-400 text-sm md:text-base max-w-lg leading-relaxed font-sans font-normal">
                Especialista em contas a pagar, conciliação bancária multi-empresa e engenharia de prompts — interconectando processos gerenciais tradicionais a soluções tecnológicas de escala.
              </p>

              {/* CTAs Row */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
                <a 
                  href={personalInfo.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="shimmer-hover inline-flex items-center gap-2 px-6 py-3 bg-[#F5A623] hover:bg-[#F5A623]/90 text-black font-extrabold rounded-lg text-xs font-mono uppercase tracking-wider transition-all shadow-lg shadow-[#F5A623]/10"
                >
                  Fale Comigo
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a 
                  href="https://dashboard-profissional-n-colas-sinclair-139757663148.us-east1.run.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-purple-500/30 hover:border-purple-400 text-purple-400 font-bold rounded-lg text-xs font-mono transition-all uppercase tracking-wider shadow-[0_0_15px_rgba(147,51,234,0.1)] hover:shadow-[0_0_25px_rgba(147,51,234,0.2)] hover:scale-[1.01]"
                >
                  <TrendingUp className="h-3.5 w-3.5 text-purple-400" />
                  Acessar Dashboard
                </a>
                <a
                  href="#cv"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900/80 hover:bg-zinc-800 text-white font-semibold rounded-lg text-xs font-mono border border-zinc-800 transition-all uppercase tracking-wider"
                >
                  <FileText className="h-3.5 w-3.5 text-[#F5A623]" />
                  Ver Currículo
                </a>
              </div>
            </div>

            {/* Right Photo column: Centered, Circular border with light outline, 3 Metrics underneath */}
            <div className="md:col-span-12 lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-tr from-[#F5A623]/40 via-zinc-800 to-purple-500/20 shadow-[0_0_50px_rgba(245,166,35,0.12)]">
                {/* Visual breathing ring */}
                <span className="absolute inset-0 rounded-full border border-[#F5A623]/20 animate-ping opacity-25 duration-1000 -z-10"></span>
                
                {/* Img crop */}
                <div className="w-full h-full rounded-full overflow-hidden bg-zinc-950 p-[3px]">
                  <img 
                    src="https://media.licdn.com/dms/image/v2/D4E03AQEJLouEbhbG_A/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1712768805161?e=1781740800&v=beta&t=F4_0m13av75QPciRuc5WO5IhyikdmrXdMNn9SmIZOlc" 
                    alt="Nícolas Sinclair" 
                    className="w-full h-full rounded-full object-cover object-top filter contrast-[1.05] brightness-[1.10] grayscale hover:grayscale-0 transition-all duration-700 hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* 3 Metrics Row directly centered Below Photo (Redesigned as Premium Bento Cards) */}
              <div className="grid grid-cols-3 gap-3 mt-8 w-full max-w-sm">
                <div className="bg-zinc-950/60 border border-zinc-900 rounded-xl p-3 text-center hover:border-zinc-800 transition-all group hover:scale-[1.03] duration-300">
                  <span className="block text-xl font-bold font-display text-white group-hover:text-[#F5A623] transition-colors">5+ Anos</span>
                  <span className="block text-[9px] font-mono uppercase text-zinc-500 tracking-widest mt-1">Experiência</span>
                </div>
                <div className="bg-zinc-950/60 border border-zinc-900 rounded-xl p-3 text-center hover:border-zinc-800 transition-all group hover:scale-[1.03] duration-300">
                  <span className="block text-xl font-bold font-display text-white group-hover:text-purple-400 transition-colors">26</span>
                  <span className="block text-[9px] font-mono uppercase text-zinc-500 tracking-widest mt-1">Formações</span>
                </div>
                <div className="bg-zinc-950/60 border border-zinc-900 rounded-xl p-3 text-center hover:border-zinc-800 transition-all group hover:scale-[1.03] duration-300">
                  <span className="block text-xl font-bold font-display text-[#F5A623]">8.35</span>
                  <span className="block text-[9px] font-mono uppercase text-zinc-500 tracking-widest mt-1">GPA Geral</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= SEÇÃO 2: SOBRE ================= */}
        <section id="sobre" className="py-20 border-t border-zinc-900/60 relative z-10 reveal-entry">
          <div className="max-w-5xl mx-auto space-y-12">
            
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-widest text-[#F5A623] uppercase font-bold bg-[#F5A623]/10 px-2.5 py-1 rounded border border-[#F5A623]/25 inline-block">PERFIL EXECUTIVO</span>
              <h2 className="font-display font-medium text-2xl md:text-[28px] leading-tight text-white flex items-center gap-2">
                Estratégia, Rigor e Otimização Operacional
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              {/* Left Column: Who is */}
              <div className="space-y-4 bg-zinc-950/20 p-5 rounded-2xl border border-zinc-900/50 hover:border-zinc-800/60 transition-all duration-300">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white font-mono border-b border-zinc-900 pb-2.5 flex items-center gap-2">
                  <User className="h-4 w-4 text-[#F5A623]" />
                  Quem sou
                </h3>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans text-left">
                  Nícolas Sinclair Oliveira Barbosa é graduando em Administração e Gestão Financeira pelo Centro Universitário UNIFATECIE. Aos 28 anos, destaca-se por unificar a rigidez analítica tradicional à agilidade de modelagens computacionais avançadas.
                </p>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans text-left">
                  Com sólida experiência prática, já trabalhou com rotinas financeiras multi-empresa, faturamento clínico hospitalar, controle de balanços condominiais integrados sob múltiplos CNPJs, e calibração estatística de risco aplicados no trading esportivo de alta escala.
                </p>
              </div>

              {/* Right Column: What I deliver */}
              <div className="space-y-4 bg-zinc-950/20 p-5 rounded-2xl border border-zinc-900/50 hover:border-zinc-800/60 transition-all duration-300">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white font-mono border-b border-zinc-900 pb-2.5 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#F5A623]" />
                  O que entrego
                </h3>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans text-left">
                  Eu elimino tarefas cotidianas burocráticas substituindo lançamentos redundantes por processos fluidos e auditáveis. Com a modelagem de planilhas complexas com dashboards, criação de interfaces analíticas estruturadas e engenharias de prompt personalizadas para IA generativa, acelero fluxos corporativos reais.
                </p>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans text-left">
                  Minha atuação foca em reduzir glosas administrativas e garantir a conciliação impecável, fornecendo suporte analítico confiável para tomadores de decisão corporativos de alto nível.
                </p>
              </div>
            </div>

            {/* Specialty tag pills list as requested */}
            <div className="pt-4">
              <p className="text-[11px] font-mono text-zinc-650 uppercase tracking-widest mb-4">Áreas de atuação em destaque:</p>
              <div className="flex flex-wrap gap-2 text-xs">
                {["Contas a Pagar", "Conciliação Bancária", "Power BI", "Engenharia de Prompts", "Faturamento Médico", "Gestão Condominial"].map((pill) => (
                  <span 
                    key={pill} 
                    className="font-mono px-3.5 py-1.5 rounded-full border border-zinc-900 bg-zinc-950 text-white font-medium hover:border-[#F5A623] transition-colors"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Testimonial Quote panel */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 md:p-8 mt-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 bg-[#F5A623]/2 rounded-full blur-[40px] pointer-events-none"></div>
              <div className="space-y-4 relative z-10">
                <blockquote className="text-sm text-zinc-300 leading-relaxed font-sans italic text-justify">
                  "Nícolas demonstrou dedicação de alto nível e acurácia analítica na prestação de contas dos condomínios. Sua proatividade em sugerir e implantar pequenos scripts baseados em IA e planilhas para otimizar os fluxos diários mitigou erros fiscais de forma significativa em nossa operação administrativa."
                </blockquote>
                <div className="flex items-center gap-2.5 pt-2">
                  <div className="h-8 w-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs text-[#F5A623] font-mono font-bold">
                    SP
                  </div>
                  <div>
                    <cite className="block text-xs font-semibold text-white font-sans not-italic">Síndico Profissional Associado</cite>
                    <span className="block text-[10px] text-[#A0A0A0] font-sans">Parceiro Operacional Direto (MS Condomínios)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= SEÇÃO 3: EXPERIÊNCIA ================= */}
        <section id="experiencia" className="py-20 border-t border-zinc-900/60 relative z-10 reveal-entry">
          <div className="max-w-5xl mx-auto space-y-12">
            
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-widest text-[#F5A623] uppercase font-bold">TIMELINE PROFISSIONAL</span>
              <h2 className="font-display font-medium text-2xl md:text-[28px] leading-tight text-white">Trajetória e Realizações de Impacto</h2>
            </div>

            {/* Timeline wrapper */}
            <div className="pt-4">
              <ExperienceTimeline />
            </div>

          </div>
        </section>

        {/* ================= SEÇÃO 4: HABILIDADES & IA + INTERMEDIATES ================= */}
        <section id="habilidades" className="py-20 border-t border-zinc-900/60 relative z-10 reveal-entry">
          <div className="max-w-5xl mx-auto space-y-16">
            
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-widest text-[#F5A623] uppercase font-bold">MATRIZ CONSULTIVA</span>
              <h2 className="font-display font-medium text-2xl md:text-[28px] leading-tight text-white">Competências Técnicas & Automação</h2>
            </div>

            {/* 3 cols grid of competencies */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              
              {/* Financial columns */}
              <div className="bg-gradient-to-b from-zinc-950 to-zinc-900/40 border border-zinc-900 rounded-2xl p-6 space-y-5 hover:border-emerald-500/20 transition-all duration-300 group hover:scale-[1.01]">
                <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white border-b border-zinc-800 pb-3 flex items-center gap-2">
                  <Coins className="h-4 w-4 text-emerald-400 group-hover:animate-pulse" />
                  Rotinas Financeiras
                </h3>
                <ul className="space-y-3.5 text-xs text-zinc-400 font-mono">
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Contas a Pagar & Receber multi-empresa</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Conciliação Bancária de dezenas de condomínios</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Matemática Financeira & HP 12C aplicada</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Análise de Balanços & Demonstrativos (DRE)</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Faturamento Clínico e Médico de faturamento</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Prevenção de Glosas e Auditoria Documental</span>
                  </li>
                </ul>
              </div>

              {/* Data & Excel Column */}
              <div className="bg-gradient-to-b from-zinc-950 to-zinc-900/40 border border-zinc-900 rounded-2xl p-6 space-y-5 hover:border-cyan-500/20 transition-all duration-300 group hover:scale-[1.01]">
                <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white border-b border-zinc-800 pb-3 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-cyan-400 group-hover:animate-pulse" />
                  Excel & Business Intelligence
                </h3>
                <ul className="space-y-3.5 text-xs text-zinc-400 font-mono">
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>Excel Avançado com criação de Dashboards</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>Tratamento analítico de grandes tabelas e dados</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>Análise estruturada de KPIs no Power BI</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>Controle integrado com Sistemas ERP (SAP)</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>Relatórios e mineração de metas comerciais</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>Preparação e auditoria visual de fluxos de caixa</span>
                  </li>
                </ul>
              </div>

              {/* AI & Automation Column */}
              <div className="bg-gradient-to-b from-zinc-950 to-zinc-900/40 border border-zinc-900 rounded-2xl p-6 space-y-5 hover:border-purple-500/20 transition-all duration-300 group hover:scale-[1.01]">
                <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white border-b border-zinc-800 pb-3 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-purple-400 group-hover:animate-pulse" />
                  Inteligência Artificial (IA)
                </h3>
                <ul className="space-y-3.5 text-xs text-zinc-400 font-mono">
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>Prompt Engineering e modelagem com LLMs</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>NotebookLM para estruturação de dados</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>Desenvolvimento de copilotos virtuais privados</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>Automação prática de tarefas burocráticas</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>Sistemas OCR integrados ao ChatGPT / Claude</span>
                  </li>
                  <li className="flex items-start gap-2.5 leading-relaxed text-left">
                    <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>Análises preditivas com Heineken AI Bootcamp</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* ================= SEÇÃO 5: FORMAÇÃO ACADÊMICA (Sub-section nested) ================= */}
            <div id="formacao" className="space-y-6 pt-12 border-t border-zinc-900/60">
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5A623] font-bold">Dupla Graduação Simultânea</span>
                  <h3 className="font-display text-white text-xl font-medium">Formação Acadêmica UNIFATECIE</h3>
                </div>
                <span className="text-xs text-zinc-500 font-mono">Simultaneous Degree Progress</span>
              </div>
              
              <div className="pt-2">
                <AcademicTracker />
              </div>
            </div>

            {/* ================= SEÇÃO CERTIFICADOS (Sub-section nested) ================= */}
            <div id="certificados" className="space-y-6 pt-12 border-t border-zinc-900/60">
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-bold">Educação Continuada</span>
                  <h3 className="font-display text-white text-xl font-medium">Cursos Extras & Bootcamp Heineken</h3>
                </div>
                <span className="text-xs text-[#A0A0A0] font-mono">Digital Innovation One & Fundação Bradesco</span>
              </div>
              
              <div className="pt-2">
                <CertificationsGrid />
              </div>
            </div>

          </div>
        </section>

        {/* ================= SEÇÃO 6: MISSÃO & VISÃO ================= */}
        <section id="missao" className="py-20 border-t border-zinc-900/60 relative z-10 reveal-entry">
          <div className="max-w-5xl mx-auto space-y-12">
            
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-widest text-[#F5A623] uppercase font-bold">PROPÓSITO & FILOSOFIA</span>
              <h2 className="font-display font-medium text-2xl md:text-[28px] leading-tight text-white">Missão, Visão e Diretrizes práticas</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-2">
              
              {/* Missão */}
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 h-48 w-48 bg-[#F5A623]/2 rounded-full blur-[80px] pointer-events-none"></div>
                
                <div className="space-y-4 relative z-10">
                  <div className="h-10 w-10 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                    <span className="text-xs font-mono font-bold">M</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white">Missão</h3>
                  <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-sans text-justify">
                    Gerar escala, conformidade fiscal e acurácia documental aos departamentos administrativo-financeiros de empresas modernas. Meu compromisso é desenhar, simplificar e auditar processos documentais diários por meio da aplicação real de inteligência artificial de última geração e planilhas integradas, erradicando desvios fiscais ou retrabalhos repetitivos.
                  </p>
                </div>
                
                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center text-[10px] font-mono text-zinc-600 relative z-10">
                  <span>© Administrador de IA Aplicada</span>
                  <span className="text-[#F5A623] uppercase font-bold text-[9px]">EXATIDÃO & RIGOR</span>
                </div>
              </div>

              {/* Visão de Skyscraper background */}
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group">
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
                    alt="Skyscrapers Backdrop" 
                    className="w-full h-full object-cover filter brightness-[0.08] contrast-[1.1] grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-transparent"></div>
                </div>
                
                <div className="space-y-4 relative z-10">
                  <div className="h-10 w-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <span className="text-xs font-mono font-bold">V</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white">Visão</h3>
                  <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-sans text-justify">
                    Alcançar cargos ejecutivos estratégicos de liderança e coordenação administrativa na modernização de sistemas legados de tesouraria de larga escala. Almejo atuar na otimização de faturamento médico de convênios, garantias de consórcios e fluxos de carteiras de serviços, ensinando equipes a obter o máximo potencial produtivo com IA.
                  </p>
                </div>
                
                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center text-[10px] font-mono text-zinc-600 relative z-10">
                  <span>📍 Salvador - BA • Horizonte 2028</span>
                  <span className="text-[#F5A623] uppercase font-bold text-[9px]">GESTÃO EXECUTIVA</span>
                </div>
              </div>

            </div>

            {/* 3 Pilares horizontais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-2">
                <span className="text-[10px] font-mono text-[#F5A623] uppercase tracking-widest font-bold">Pilar I</span>
                <h4 className="text-sm font-semibold text-white">Rigor Analítico Inflexível</h4>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">Conferência minuciosa de notas, DREs e checklists contratuais assegurando 100% de conformidade com as regras.</p>
              </div>
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-2">
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">Pilar II</span>
                <h4 className="text-sm font-semibold text-white">Inovação Computacional</h4>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">Engenharia de Prompt ativa com ChatGPT e NotebookLM para traduzir textos extensos em relatórios ágeis.</p>
              </div>
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-2">
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Pilar III</span>
                <h4 className="text-sm font-semibold text-white">Gestão Resolutiva Resiliente</h4>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">Atendimento focado em sanar glosas e atritos de moradores e condôminos em prazos reduzidos de SLA.</p>
              </div>
            </div>

          </div>
        </section>

        {/* ================= SEÇÃO 7: GERADOR DE CV ================= */}
        <section id="cv" className="py-20 border-t border-zinc-900/60 relative z-10 reveal-entry">
          <div className="max-w-5xl mx-auto space-y-12">
            
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-widest text-[#F5A623] uppercase font-bold">DOCUMENTO INTERATIVO</span>
              <h2 className="font-display font-medium text-2xl md:text-[28px] leading-tight text-white">Gerador de PDF de Currículo</h2>
            </div>

            <div className="pt-4">
              <ResumeBuilder />
            </div>

          </div>
        </section>

        {/* ================= SEÇÃO 8: PORTAL DO RECRUTADOR ================= */}
        <section id="recrutar" className="py-20 border-t border-zinc-900/60 relative z-10 reveal-entry">
          <div className="max-w-5xl mx-auto space-y-12">
            
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-widest text-[#F5A623] uppercase font-bold">CRUZAMENTO DE CARGOS</span>
              <h2 className="font-display font-medium text-2xl md:text-[28px] leading-tight text-white">Simulador de Contratação & Propostas</h2>
            </div>

            <div className="pt-4">
              <ProposalBuilder />
            </div>

          </div>
        </section>

      </main>

      {/* ================= SEÇÃO 9: FOOTER ================= */}
      <footer className="bg-[#0A0A0A] border-t border-zinc-900/80 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#A0A0A0] gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="font-semibold text-white text-sm">Nícolas Sinclair Oliveira Barbosa</p>
            <p className="text-[11px] font-mono text-zinc-500 flex items-center justify-center md:justify-start gap-1">
              <span>Gestão Financeira & Inteligência Artificial Aplicada • 2026</span>
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 font-mono text-[11px] justify-center items-center">
            <a 
              href={`mailto:${personalInfo.email}`} 
              className="hover:text-[#F5A623] transition-colors flex items-center gap-1.5 hover:underline decoration-zinc-800"
            >
              <Mail className="h-3.5 w-3.5 text-[#F5A623]" />
              <span>{personalInfo.email}</span>
            </a>
            <span className="text-zinc-800 hidden sm:inline">•</span>
            <a 
              href={`tel:${personalInfo.phone.replace(/\D/g, '')}`} 
              className="hover:text-[#F5A623] transition-colors flex items-center gap-1.5 hover:underline decoration-zinc-800"
            >
              <Phone className="h-3.5 w-3.5 text-[#F5A623]" />
              <span>{personalInfo.phone}</span>
            </a>
            <span className="text-zinc-800 hidden sm:inline">•</span>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-[#F5A623] transition-colors flex items-center gap-1 hover:underline decoration-zinc-800 font-bold"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 text-zinc-500" />
            </a>
          </div>

          {/* Indicator green pulsing */}
          <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900/40 border border-zinc-800/80 rounded-full select-none">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-300 font-semibold">Disponível para Propostas</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
