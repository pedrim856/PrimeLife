import { getHabits, createHabit, completeHabit, deleteHabit } from "@/actions/habit";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";

export default async function HabitsPage() {
  const habits = await getHabits();
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Gerenciamento de Hábitos</h1>
      <p className="text-muted-foreground">Adicione hábitos que você quer consolidar na sua rotina.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mt-4">
        {/* Form to add Habit */}
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Novo Hábito</h2>
          <form action={createHabit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-neutral-400">Nome do Hábito</label>
              <input name="title" required type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors" placeholder="Ex: Ler 10 páginas" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-neutral-400">Recompensa (XP)</label>
              <input name="xpReward" type="number" defaultValue="25" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors" />
            </div>
            <button type="submit" className="mt-2 w-full flex justify-center items-center gap-2 bg-foreground text-background font-semibold rounded-xl py-3 hover:bg-neutral-200 transition-colors shadow-md">
              <Plus className="w-4 h-4" /> Criar Hábito
            </button>
          </form>
        </div>

        {/* List of Habits */}
        <div className="md:col-span-2 bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Seus Hábitos</h2>
          {habits.length === 0 ? (
            <p className="text-muted-foreground text-sm italic">Você ainda não tem nenhum hábito cadastrado. Crie o primeiro ao lado!</p>
          ) : (
            <div className="flex flex-col gap-3">
              {habits.map(habit => {
                const isDoneToday = habit.logs.some(log => new Date(log.completedAt) >= today);
                return (
                  <div key={habit.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border hover:border-neutral-700 transition-colors group">
                    <div className="flex items-center gap-4">
                      {/* Form for Complete */}
                      <form action={completeHabit.bind(null, habit.id)}>
                        <button disabled={isDoneToday} className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${isDoneToday ? 'bg-foreground border-foreground' : 'border-neutral-600 hover:border-neutral-400 cursor-pointer'}`}>
                          {isDoneToday && <CheckCircle2 className="w-4 h-4 text-background" />}
                        </button>
                      </form>
                      <div>
                        <h3 className={`font-medium ${isDoneToday ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{habit.title}</h3>
                        <span className="text-xs font-bold text-neutral-500">+{habit.xpReward} XP</span>
                      </div>
                    </div>
                    
                    {/* Form for Delete */}
                    <form action={deleteHabit.bind(null, habit.id)}>
                      <button className="p-2 text-muted-foreground hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
