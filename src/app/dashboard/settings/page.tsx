export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
      <p className="text-muted-foreground">Ajuste seu perfil, notificações e conta.</p>
      <div className="bg-card border border-border rounded-3xl p-8 flex items-center justify-center min-h-[300px]">
        <p className="text-neutral-500 font-medium">Configurações em breve</p>
      </div>
    </div>
  );
}
