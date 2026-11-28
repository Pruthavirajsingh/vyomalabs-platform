import { Globe, Link as LinkIcon } from "lucide-react";

export function SourcesSidebar() {
  return (
    <aside className="w-72 flex-shrink-0 border-l border-border bg-background p-4 hidden lg:flex flex-col h-full sticky top-0 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-foreground">Sources</h3>
      </div>
      
      <div className="space-y-3">
        {/* Dummy Source 1 */}
        <a href="#" className="block p-3 rounded-xl border border-border hover:bg-accent transition-colors">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Globe size={14} />
            <span className="truncate font-medium">vyomalabs.ai</span>
            <span className="bg-green-100 text-green-700 rounded-full w-4 h-4 flex items-center justify-center text-[10px] ml-auto">✓</span>
          </div>
          <h4 className="text-sm font-medium text-foreground line-clamp-1">India & IMEC Strategy</h4>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
            Comprehensive assessment of India's strategic positioning within the India-Middle East-Europe Economic Corridor.
          </p>
        </a>

        {/* Dummy Source 2 */}
        <a href="#" className="block p-3 rounded-xl border border-border hover:bg-accent transition-colors">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Globe size={14} />
            <span className="truncate font-medium">mea.gov.in</span>
          </div>
          <h4 className="text-sm font-medium text-foreground line-clamp-1">Ministry of External Affairs</h4>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
            Official statements and press releases regarding the signing of the IMEC MoU at the G20 Summit.
          </p>
        </a>

        {/* Dummy Source 3 */}
        <a href="#" className="block p-3 rounded-xl border border-border hover:bg-accent transition-colors">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <LinkIcon size={14} />
            <span className="truncate font-medium">en.wikipedia.org</span>
          </div>
          <h4 className="text-sm font-medium text-foreground line-clamp-1">India-Middle East-Europe Corridor</h4>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
            Wikipedia article detailing the proposed rail and shipping route connecting India to Europe.
          </p>
        </a>
      </div>
    </aside>
  );
}
