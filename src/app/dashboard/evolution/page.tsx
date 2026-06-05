import { Trophy, Zap, Clock, CalendarDays, Activity } from "lucide-react";

export default function EvolutionPage() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Evolução Detalhada</h1>
        <p className="text-muted-foreground mt-1">Análise profunda da sua consistência e progresso geral.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Heatmap / Consistência Mock */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Consistência Anual</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              Menos <div className="flex gap-1"><span className="w-3 h-3 bg-neutral-800 rounded-sm"></span><span className="w-3 h-3 bg-green-900 rounded-sm"></span><span className="w-3 h-3 bg-green-600 rounded-sm"></span><span className="w-3 h-3 bg-green-400 rounded-sm"></span></div> Mais
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {/* Fake Github-style contribution graph blocks */}
            {Array.from({ length: 150 }).map((_, i) => {
               const intensity = Math.random();
               let bg = "bg-neutral-800";
               if (intensity > 0.9) bg = "bg-green-400";
               else if (intensity > 0.7) bg = "bg-green-600";
               else if (intensity > 0.5) bg = "bg-green-900";
               
               return <div key={i} className={`w-4 h-4 rounded-sm ${bg} hover:ring-2 ring-foreground cursor-pointer transition-all`}></div>
            })}
          </div>
          <p className="text-sm text-muted-foreground mt-4 italic">O gráfico de consistência será alimentado pelos seus hábitos diários concluídos na Fase 4.</p>
        </div>

        {/* Distribuição de Tempo Mock */}
        <div className="bg-card border border-border rounded-3xl p-6 flex flex-col shadow-sm">
          <h2 className="text-xl font-semibold mb-6">Foco por Categoria</h2>
          
          <div className="flex-1 flex flex-col justify-center gap-4">
            <CategoryBar title="Saúde & Físico" percentage={45} color="bg-emerald-500" />
            <CategoryBar title="Estudos" percentage={30} color="bg-blue-500" />
            <CategoryBar title="Trabalho" percentage={15} color="bg-yellow-500" />
            <CategoryBar title="Lazer" percentage={10} color="bg-rose-500" />
          </div>
        </div>

        {/* Conquistas (Badges) Mock */}
        <div className="lg:col-span-3 bg-card border border-border rounded-3xl p-6 shadow-sm mt-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Conquistas Recentes</h2>
            <span className="text-sm text-foreground font-medium underline cursor-pointer">Ver Todas</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
            <BadgeCard icon={Activity} title="Primeiro Passo" desc="Iniciou a jornada" unlocked />
            <BadgeCard icon={Zap} title="Overload" desc="1.000 XP" unlocked />
            <BadgeCard icon={CalendarDays} title="Semana Perfeita" desc="7 dias seguidos" unlocked={false} />
            <BadgeCard icon={Clock} title="Madrugador" desc="Acordou 5h" unlocked={false} />
            <BadgeCard icon={Trophy} title="Elite" desc="Nível 50" unlocked={false} />
          </div>
        </div>

      </div>
    </div>
  );
}

function CategoryBar({ title, percentage, color }: any) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-foreground">{title}</span>
        <span className="text-muted-foreground">{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function BadgeCard({ icon: Icon, title, desc, unlocked }: any) {
  return (
    <div className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${unlocked ? 'bg-neutral-900 border-neutral-700 hover:border-neutral-500' : 'bg-neutral-900/40 border-neutral-800 opacity-60 grayscale'}`}>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${unlocked ? 'bg-foreground text-background' : 'bg-neutral-800 text-neutral-500'}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-bold text-center leading-tight">{title}</h4>
      <p className="text-xs text-muted-foreground text-center mt-1">{desc}</p>
    </div>
  )
}
