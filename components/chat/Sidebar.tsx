import Link from "next/link";
import { 
  Plus, 
  Monitor, 
  Grid, 
  Library, 
  Settings, 
  Link2, 
  Wrench, 
  Workflow, 
  Brain,
  History,
  LogOut
} from "lucide-react";
import Image from "next/image";

export function Sidebar() {
  return (
    <aside className="w-64 shrink-0 border-r border-border bg-background flex flex-col h-full sticky top-0 hidden md:flex text-sm text-foreground">
      <div className="p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6 px-2 text-primary">
          <Image src="/logo.webp" alt="Vyoma Labs" width={28} height={28} />
          <span className="font-semibold text-lg">vyomaLabs</span>
        </div>

        {/* New Chat Button */}
        <Link href="/c/new" className="flex items-center gap-2 w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-2 px-3 rounded-full transition-colors justify-center">
          <Plus size={18} />
          New
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
        
        {/* Main Nav */}
        <div className="space-y-1">
          <NavLink icon={<Monitor size={18} />} label="Computer" />
          <NavLink icon={<Grid size={18} />} label="Spaces" />
          <NavLink icon={<Library size={18} />} label="Artifacts" />
          <NavLink icon={<Settings size={18} />} label="Customize" />
        </div>
        
        {/* Secondary Nav */}
        <div className="space-y-1">
          <NavLink icon={<Link2 size={18} />} label="Connectors" />
          <NavLink icon={<Wrench size={18} />} label="Skills" />
          <NavLink icon={<Workflow size={18} />} label="Workflows" />
          <NavLink icon={<Brain size={18} />} label="Memory" />
        </div>

        {/* History (Dummy Chats) */}
        <div>
          <div className="flex items-center gap-2 text-muted-foreground px-2 py-2 mb-1 mt-2">
            <History size={16} />
            <span className="font-medium text-xs uppercase tracking-wider">History</span>
          </div>
          <div className="space-y-1 text-muted-foreground">
            <Link href="/c/india-imec" className="block px-2 py-1.5 hover:bg-accent hover:text-accent-foreground rounded-md truncate">
              India-Middle East Corridor...
            </Link>
            <Link href="/c/quad-surveillance" className="block px-2 py-1.5 hover:bg-accent hover:text-accent-foreground rounded-md truncate">
              Quad Maritime Surveillance
            </Link>
            <Link href="/c/semiconductor" className="block px-2 py-1.5 hover:bg-accent hover:text-accent-foreground rounded-md truncate">
              Semiconductor Supply Chain...
            </Link>
          </div>
        </div>

      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-border mt-auto space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0 overflow-hidden">
            <span className="text-muted-foreground font-medium">D</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">Deepa</p>
            <p className="text-xs text-muted-foreground truncate">Free Account</p>
          </div>
          <LogOut size={16} className="text-muted-foreground hover:text-foreground cursor-pointer shrink-0" />
        </div>
      </div>
    </aside>
  );
}

function NavLink({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Link 
      href="#" 
      className="flex items-center gap-3 px-2 py-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
