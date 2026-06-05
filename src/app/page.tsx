"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Activity, Brain, Target, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-20 blur-[120px] bg-gradient-to-b from-neutral-500 to-transparent pointer-events-none" />

      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full z-10">
        <div className="flex items-center gap-2 text-foreground font-semibold text-xl tracking-tight">
          <Activity className="w-6 h-6" />
          <span>PrimeLife</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-foreground transition-colors">Funcionalidades</Link>
          <Link href="#method" className="hover:text-foreground transition-colors">Método Prime</Link>
          <Link href="#pricing" className="hover:text-foreground transition-colors">Preços</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Entrar
          </Link>
          <Link 
            href="/onboarding" 
            className="px-4 py-2 bg-foreground text-background text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
          >
            Começar Agora
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 z-10 mt-16 md:mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-xs font-medium text-muted-foreground mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Seu Sistema Operacional Pessoal
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground mb-6 leading-tight">
            Projete a sua <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-600">
              Versão Prime.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            O PrimeLife analisa sua rotina, detecta padrões e usa Inteligência Artificial para planejar a sua evolução. Desbloqueie seu potencial máximo com gamificação e disciplina.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/onboarding" 
              className="group flex items-center gap-2 px-8 py-4 bg-foreground text-background text-base font-semibold rounded-full hover:bg-neutral-200 transition-all shadow-lg hover:shadow-neutral-800"
            >
              Iniciar Onboarding
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Cards Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 w-full max-w-6xl px-4 pb-20"
        >
          <div className="p-8 rounded-3xl bg-card border border-border flex flex-col gap-4 hover:border-neutral-700 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 flex items-center justify-center border border-neutral-800 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6 text-neutral-300" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Planejamento IA</h3>
            <p className="text-muted-foreground leading-relaxed">
              Deixe nossa inteligência analisar seus horários livres e sugerir micro-hábitos que transformarão sua semana sem sobrecarga.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-card border border-border flex flex-col gap-4 hover:border-neutral-700 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 flex items-center justify-center border border-neutral-800 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6 text-neutral-300" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Gamificação Real</h3>
            <p className="text-muted-foreground leading-relaxed">
              Transforme tarefas difíceis em XP. Suba de nível, mantenha suas sequências (streaks) e construa disciplina inabalável.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-card border border-border flex flex-col gap-4 hover:border-neutral-700 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 flex items-center justify-center border border-neutral-800 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6 text-neutral-300" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Ranking Pessoal</h3>
            <p className="text-muted-foreground leading-relaxed">
              A única competição que importa é contra você mesmo. Acompanhe a versão Prime atual e veja seu percentual subir diariamente.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
