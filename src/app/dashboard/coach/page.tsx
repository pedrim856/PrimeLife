import { Brain, MessageSquare, Target, Sparkles, Send } from "lucide-react";

export default function CoachPage() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Prime Coach</h1>
        <p className="text-muted-foreground mt-1">Sua IA pessoal para planejamento e ajustes de rotina.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Chat Area */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl flex flex-col overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-neutral-900/50 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center">
              <Brain className="w-5 h-5 text-background" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Coach</h3>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Online
              </p>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6 custom-scrollbar">
            {/* Mensagem da IA */}
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-foreground" />
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl rounded-tl-none">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Olá! Analisei sua rotina de hoje. Percebi que você tem um bloco livre das 18:30 às 20:00, antes do seu jantar. 
                  Como o seu objetivo principal é "Melhorar a saúde", que tal alocarmos 45 minutos para um treino rápido nesse espaço?
                </p>
              </div>
            </div>

            {/* Mensagem do Usuário */}
            <div className="flex gap-4 max-w-[85%] self-end flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center flex-shrink-0">
                <span className="text-background text-xs font-bold">U</span>
              </div>
              <div className="bg-neutral-200 text-neutral-900 p-4 rounded-2xl rounded-tr-none">
                <p className="text-sm leading-relaxed">
                  Gostei da ideia. Mas hoje estou muito cansado, acha que consigo focar na leitura no lugar?
                </p>
              </div>
            </div>

            {/* Mensagem da IA */}
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-foreground" />
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl rounded-tl-none">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Com certeza. A leitura é excelente para o seu objetivo de aprender novas habilidades. Vou adicionar "Leitura (45 min)" nos seus Hábitos de Hoje. Descanse o corpo e exercite a mente!
                </p>
                <div className="mt-3 p-3 bg-black/40 rounded-xl border border-neutral-800 flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs font-medium text-neutral-300">Hábito atualizado pelo Coach</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border bg-neutral-900/50">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Converse com a sua IA (Módulo em construção)..." 
                disabled
                className="w-full bg-background border border-border rounded-full pl-4 pr-12 py-3 text-sm text-foreground focus:outline-none opacity-60 cursor-not-allowed"
              />
              <button disabled className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-foreground flex items-center justify-center opacity-50 cursor-not-allowed">
                <Send className="w-4 h-4 text-background -ml-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Coach Insights */}
        <div className="flex flex-col gap-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="font-semibold flex items-center gap-2 mb-4">
              <Target className="w-4 h-4" /> Plano Semanal
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-foreground">Foco na Leitura</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Completar 3h de leitura esta semana.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-foreground">Ajuste de Sono</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Dormir às 23:00 para melhorar a energia (Avaliação: 5/10).</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-3xl p-6 flex-1 shadow-sm">
             <h3 className="font-semibold flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4" /> Resumo Diário
            </h3>
            <div className="text-sm text-neutral-400 space-y-3">
              <p>O Coach gerará um relatório todo fim de dia analisando seu desempenho.</p>
              <div className="p-4 rounded-xl border border-dashed border-neutral-700 bg-neutral-900/30 flex items-center justify-center text-center h-32">
                <p className="text-xs italic">Relatório de hoje será gerado às 23:30</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
