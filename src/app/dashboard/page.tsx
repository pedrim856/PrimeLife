"use client";

import { motion } from "framer-motion";
import { Zap, Flame, Trophy, TrendingUp, CheckCircle2, Brain } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Dados simulados para o gráfico
const evolutionData = [
  { day: "Seg", xp: 120 },
  { day: "Ter", xp: 210 },
  { day: "Qua", xp: 180 },
  { day: "Qui", xp: 240 },
  { day: "Sex", xp: 300 },
  { day: "Sáb", xp: 350 },
  { day: "Dom", xp: 420 },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bom dia, Usuário!</h1>
          <p className="text-muted-foreground mt-1">Hoje você está 1.2% mais próximo da sua versão Prime.</p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-xl">
          <span className="text-sm font-medium text-muted-foreground">Prime Version</span>
          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-white">42.5%</span>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="XP Total" value="2,450" icon={Zap} trend="+145 hoje" color="text-yellow-400" bg="bg-yellow-400/10" />
        <StatCard title="Nível Atual" value="12" subtitle="Consistente" icon={Trophy} color="text-emerald-400" bg="bg-emerald-400/10" />
        <StatCard title="Streak" value="14 dias" icon={Flame} color="text-orange-500" bg="bg-orange-500/10" />
        <StatCard title="Foco Semanal" value="87%" trend="+3% vs semana ant." icon={TrendingUp} color="text-blue-400" bg="bg-blue-400/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl p-6 flex flex-col">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Evolução de XP</h2>
            <p className="text-sm text-muted-foreground">Seu ganho de XP nos últimos 7 dias</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={evolutionData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111111', borderColor: '#333333', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="xp" stroke="#ffffff" strokeWidth={2} fillOpacity={1} fill="url(#colorXp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action / Coach Section */}
        <div className="bg-card border border-border rounded-3xl p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Brain className="w-5 h-5 text-neutral-400" /> Prime Coach
            </h2>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 relative">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
                <Brain className="w-4 h-4 text-background" />
              </div>
              <p className="text-sm leading-relaxed text-neutral-300 italic">
                "Você tem 1h30m livres hoje às 19:00. Sugiro substituir 30 minutos de redes sociais por leitura para bater a meta da semana."
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Hábitos de Hoje</h3>
            <div className="space-y-3">
              <HabitItem title="Academia (Costas)" xp={50} done={true} />
              <HabitItem title="Leitura (30 min)" xp={25} done={false} />
              <HabitItem title="Meditação (10 min)" xp={20} done={false} />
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
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col justify-between">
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

function HabitItem({ title, xp, done }: { title: string, xp: number, done: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-background border border-border group hover:border-neutral-600 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${done ? 'bg-foreground border-foreground' : 'border-neutral-600 group-hover:border-neutral-400'}`}>
          {done && <CheckCircle2 className="w-3 h-3 text-background" />}
        </div>
        <span className={`text-sm font-medium ${done ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
          {title}
        </span>
      </div>
      <span className="text-xs font-bold text-neutral-500">+{xp} XP</span>
    </div>
  );
}
