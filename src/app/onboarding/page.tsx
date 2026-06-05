"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

const STEPS = [
  { id: "profile", title: "Perfil" },
  { id: "routine", title: "Rotina" },
  { id: "goals", title: "Metas" },
  { id: "evaluation", title: "Autoavaliação" },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep((prev) => prev + 1);
    else router.push("/dashboard");
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {STEPS.map((step, idx) => (
              <div
                key={step.id}
                className={`text-xs font-medium uppercase tracking-wider ${idx <= currentStep ? "text-foreground" : "text-muted-foreground"}`}
              >
                {step.title}
              </div>
            ))}
          </div>
          <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-foreground"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-card border border-border rounded-3xl p-8 md:p-12 min-h-[400px] relative overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 0 && <ProfileStep />}
              {currentStep === 1 && <RoutineStep />}
              {currentStep === 2 && <GoalsStep />}
              {currentStep === 3 && <EvaluationStep />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:pointer-events-none transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>

          <button
            onClick={nextStep}
            className="flex items-center gap-2 px-8 py-3 bg-foreground text-background rounded-full font-semibold hover:bg-neutral-200 transition-colors shadow-lg"
          >
            {currentStep === STEPS.length - 1 ? "Finalizar" : "Continuar"}
            {currentStep === STEPS.length - 1 ? <CheckCircle2 className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Steps Components ---

function ProfileStep() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold tracking-tight">Quem é você?</h2>
      <p className="text-muted-foreground">Para personalizarmos o PrimeLife, precisamos conhecer você melhor.</p>

      <div className="grid gap-4 mt-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-400">Idade</label>
          <input type="number" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors" placeholder="Ex: 16" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-400">Ocupação / Situação</label>
          <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors appearance-none">
            <option value="">Selecione...</option>
            <option value="estudante_em">Estudante do Ensino Médio</option>
            <option value="estudante_integral">Estudante (Tempo Integral)</option>
            <option value="universitario">Universitário</option>
            <option value="trabalhador">Trabalhador / Empregado</option>
            <option value="empreendedor">Empreendedor / Autônomo</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function RoutineStep() {
  const [blocks, setBlocks] = useState([{ id: 1, name: "", start: "", end: "" }]);

  const addBlock = () => {
    setBlocks([...blocks, { id: Date.now(), name: "", start: "", end: "" }]);
  };

  const removeBlock = (id: number) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold tracking-tight">Sua Rotina</h2>
      <p className="text-muted-foreground">O que é fixo na sua semana? A IA organizará o restante do seu tempo.</p>

      <div className="grid grid-cols-2 gap-4 mt-2">
        {/* Fixos */}
        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-400">Hora de Acordar</label>
          <input type="time" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors [color-scheme:dark]" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-400">Hora de Dormir</label>
          <input type="time" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors [color-scheme:dark]" />
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm font-medium text-neutral-400">Blocos Fixos de Atividade (Ex: Escola, Intervalos, Treino)</label>
          <button onClick={addBlock} className="text-xs text-background bg-foreground px-3 py-1 rounded-full font-medium hover:bg-neutral-300 transition-colors">
            + Adicionar
          </button>
        </div>

        <div className="flex flex-col gap-3 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
          {blocks.map((block) => (
            <div key={block.id} className="flex gap-2 items-center">
              <input type="text" placeholder="Nome (Ex: Escola Integral)" className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors" />
              <input type="time" className="w-24 bg-background border border-border rounded-lg px-2 py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors [color-scheme:dark]" />
              <span className="text-muted-foreground">até</span>
              <input type="time" className="w-24 bg-background border border-border rounded-lg px-2 py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors [color-scheme:dark]" />
              <button onClick={() => removeBlock(block.id)} className="p-2 text-muted-foreground hover:text-red-400 transition-colors">✕</button>
            </div>
          ))}
          {blocks.length === 0 && (
            <p className="text-sm text-muted-foreground italic text-center py-4">Nenhum bloco adicional. Seu dia é totalmente livre?</p>
          )}
        </div>
      </div>
    </div>
  );
}

function GoalsStep() {
  const goals = [
    "Ganhar mais dinheiro", "Aprender novas habilidades",
    "Melhorar a saúde", "Melhorar físico (shape)",
    "Melhorar relacionamentos", "Criar um negócio",
    "Ler mais livros", "Aprender um idioma"
  ];

  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (goal: string) => {
    setSelected(prev => prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]);
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold tracking-tight">O que você busca?</h2>
      <p className="text-muted-foreground">Selecione os seus objetivos principais para os próximos 6 a 12 meses.</p>

      <div className="flex flex-wrap gap-3 mt-4">
        {goals.map(goal => (
          <button
            key={goal}
            onClick={() => toggle(goal)}
            className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${selected.includes(goal)
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-muted-foreground border-border hover:border-neutral-500"
              }`}
          >
            {goal}
          </button>
        ))}
      </div>
    </div>
  );
}

function EvaluationStep() {
  const attributes = ["Disciplina", "Energia", "Organização", "Foco", "Saúde", "Consistência"];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold tracking-tight">Autoavaliação</h2>
      <p className="text-muted-foreground">Seja honesto. Avalie seu estado atual de 1 a 10.</p>

      <div className="grid gap-6 mt-4 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
        {attributes.map(attr => (
          <div key={attr} className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <span className="text-neutral-300">{attr}</span>
              <span className="text-foreground">5</span>
            </div>
            <input
              type="range"
              min="1" max="10" defaultValue="5"
              className="w-full accent-foreground h-1 bg-muted rounded-full appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Fraco (1)</span>
              <span>Excelente (10)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
