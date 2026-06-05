"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, LayoutDashboard, ListChecks, Brain, PieChart, Settings, LogOut } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Hábitos", href: "/dashboard/habits", icon: ListChecks },
  { name: "Prime Coach", href: "/dashboard/coach", icon: Brain },
  { name: "Evolução", href: "/dashboard/evolution", icon: PieChart },
  { name: "Ajustes", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-2 font-semibold text-xl tracking-tight border-b border-border">
          <Activity className="w-6 h-6" />
          <span>PrimeLife</span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-foreground text-background" 
                    : "text-muted-foreground hover:bg-neutral-800 hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button className="flex items-center gap-3 px-3 py-2.5 w-full text-left rounded-xl text-sm font-medium text-muted-foreground hover:bg-neutral-800 hover:text-rose-400 transition-colors">
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto custom-scrollbar">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-2 font-semibold text-lg tracking-tight">
            <Activity className="w-5 h-5" />
            <span>PrimeLife</span>
          </div>
          {/* Implement mobile menu toggle later if needed */}
        </header>

        <div className="p-4 md:p-8 flex-1 max-w-6xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
