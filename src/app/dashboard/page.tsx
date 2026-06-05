import { Zap, Flame, Trophy, TrendingUp, CheckCircle2, Brain } from "lucide-react";
import { EvolutionChart } from "@/components/EvolutionChart";
import { getUserStats } from "@/actions/user";
import { getHabits, completeHabit } from "@/actions/habit";

export default async function Dashboard() {
  const stats = await getUserStats();
  const habits = await getHabits();
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Dados simulados para o gráfico (até implementarmos histórico real por dia)
  const evolutionData = [
    { day: "Seg", xp: 120 },
    { day: "Ter", xp: 210 },
    { day: "Qua", xp: 180 },
    { day: "Qui", xp: 240 },
    { day: "Sex", xp: 300 },
    { day: "Sáb", xp: 350 },
    { day: "Dom", xp: stats.xp > 0 ? stats.xp : 420 }, // Usando XP real no último dia se houver
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bom dia, Usuário!</h1>
          <p className="text-muted-foreground mt-1">Sua jornada Prime continua.</p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-xl">
          <span className="text-sm font-medium text-muted-foreground">Prime Version</span>
          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-white">{stats.primeVersion.toFixed(1)}%</span>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="XP Total" value={stats.xp.toString()} icon={Zap} trend="Sempre crescendo" color="text-yellow-400" bg="bg-yellow-400/10" />
        <StatCard title="Nível Atual" value={stats.level.toString()} subtitle="Em evolução" icon={Trophy} color="text-emerald-400" bg="bg-emerald-400/10" />
        <StatCard title="Streak" value={`${stats.streak} dias`} icon={Flame} color="text-orange-500" bg="bg-orange-500/10" />
        <StatCard title="Foco" value="100%" icon={TrendingUp} color="text-blue-400" bg="bg-blue-400/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl p-6 flex flex-col shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Evolução de XP</h2>
            <p className="text-sm text-muted-foreground">Seu ganho de XP nos últimos 7 dias</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <EvolutionChart data={evolutionData} />
          </div>
        </div>

        {/* Action / Coach Section */}
        <div className="bg-card border border-border rounded-3xl p-6 flex flex-col gap-6 shadow-sm">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Brain className="w-5 h-5 text-neutral-400" /> Prime Coach
            </h2>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 relative shadow-inner">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
                <Brain className="w-4 h-4 text-background" />
              </div>
              <p className="text-sm leading-relaxed text-neutral-300 italic">
                "Bom te ver por aqui! Complete seus hábitos diários para ganhar XP e aumentar sua Prime Version."
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Hábitos de Hoje</h3>
            <div className="space-y-3">
              {habits.length === 0 ? (
                 <p className="text-xs text-muted-foreground">Nenhum hábito cadastrado.</p>
              ) : (
                habits.map(habit => {
                  const isDoneToday = habit.logs.some(log => new Date(log.completedAt) >= today);
                  return (
                    <HabitItem key={habit.id} id={habit.id} title={habit.title} xp={habit.xpReward} done={isDoneToday} />
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Helper Components ---

function StatCard({ title, value, subtitle, trend, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className={`p-2 rounded-xl ${bg}`}>
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-bold">{value}</h3>
        {subtitle && <p className="text-sm text-muted-foreground font-medium mt-1">{subtitle}</p>}
        {trend && <p className="text-xs text-neutral-400 mt-1">{trend}</p>}
      </div>
    </div>
  );
}

function HabitItem({ id, title, xp, done }: { id: string, title: string, xp: number, done: boolean }) {
  return (
    <form action={completeHabit.bind(null, id)} className="flex items-center justify-between p-3 rounded-xl bg-background border border-border group hover:border-neutral-600 transition-colors">
      <div className="flex items-center gap-3">
        <button disabled={done} className={`w-5 h-5 rounded-full flex items-center justify-center border ${done ? 'bg-foreground border-foreground' : 'border-neutral-600 hover:border-neutral-400 cursor-pointer'}`}>
          {done && <CheckCircle2 className="w-3 h-3 text-background" />}
        </button>
        <span className={`text-sm font-medium ${done ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
          {title}
        </span>
      </div>
      <span className="text-xs font-bold text-neutral-500">+{xp} XP</span>
    </form>
  );
}
