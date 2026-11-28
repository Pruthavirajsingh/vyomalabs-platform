import { MDXRemote } from "next-mdx-remote/rsc";
import { Copy, ThumbsUp, ThumbsDown, Share2, CornerDownLeft, Plus, Globe, Monitor, Mic } from "lucide-react";

const mdxSource = `
### Strategic Assessment: India & IMEC Supply Chain Posture

India views the **India-Middle East-Europe Economic Corridor (IMEC)** not merely as an infrastructure initiative, but as a foundational pillar of its long-term **strategic autonomy** and **economic sovereignty**.

#### Key Strategic Pillars:

1. **Trade Route Diversification**: IMEC reduces transit time to European ports by up to **40%** and cuts logistics costs by approximately **30%** compared to traditional Suez Canal shipping routes.
2. **De-risking Chokepoints**: Provides a resilient multimodal alternative bypassing vulnerable maritime passages, specifically addressing vulnerability to Red Sea security disruptions.
3. **Clean Energy & Data Interconnects**: Integrates green hydrogen pipelines alongside high-speed fiber-optic data corridors connecting Mumbai to Arabian Gulf ports and onwards to Haifa.

> **Strategic Takeaway**: India's multi-alignment stance positions IMEC as a transparent, debt-sustainable counterweight in regional infrastructure connectivity.
`;

export function ChatArea({ chatId }: { chatId?: string }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-background min-w-0 relative">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
        {!chatId || chatId === 'new' ? (
          <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto space-y-8 text-center -mt-20">
             <h2 className="text-3xl font-medium text-foreground tracking-tight sm:text-4xl">
              What do you want to know?
            </h2>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-8">
            
            {/* User Message (Right) */}
            <div className="flex justify-end">
              <div className="bg-muted px-5 py-3 rounded-2xl rounded-tr-sm max-w-[80%] text-foreground">
                What is India's strategic posture regarding the IMEC supply chain?
              </div>
            </div>

            {/* AI Message (Left) */}
            <div className="flex justify-start">
              <div className="max-w-[90%]">
                <div className="prose prose-sm dark:prose-invert max-w-none prose-a:text-primary marker:text-foreground font-sans [&_h1]:font-sans [&_h2]:font-sans [&_h3]:font-sans [&_h4]:font-sans">
                  <MDXRemote source={mdxSource} />
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 text-muted-foreground">
                  <button className="p-1.5 hover:bg-accent rounded-md transition-colors"><Copy size={16} /></button>
                  <button className="p-1.5 hover:bg-accent rounded-md transition-colors"><ThumbsUp size={16} /></button>
                  <button className="p-1.5 hover:bg-accent rounded-md transition-colors"><ThumbsDown size={16} /></button>
                  <button className="p-1.5 hover:bg-accent rounded-md transition-colors"><Share2 size={16} /></button>
                  <button className="ml-auto flex items-center gap-2 px-3 py-1.5 border border-border rounded-full hover:bg-accent text-xs font-medium">
                    <Monitor size={14} />
                    Rewrite with Pro Mode
                  </button>
                </div>

                {/* Follow ups */}
                <div className="mt-8">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Related Follow-Up Enquiries</h4>
                  <div className="space-y-2">
                    <FollowUpPill text="How does IMEC compare directly to China's Belt and Road Initiative (BRI) in terms of debt sustainability?" />
                    <FollowUpPill text="What role do the UAE and Saudi Arabia play in funding the railway interconnects?" />
                    <FollowUpPill text="How will the Haifa port expansion impact Mediterranean transshipment timelines?" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 sm:p-6 mx-auto w-full max-w-4xl relative shrink-0">
        <div className="bg-background border border-border rounded-2xl shadow-sm focus-within:ring-1 focus-within:ring-primary/50 transition-shadow">
          <div className="p-3">
            <textarea 
              rows={1}
              className="w-full bg-transparent border-0 resize-none focus:ring-0 outline-none text-foreground placeholder:text-muted-foreground min-h-[24px] max-h-32"
              placeholder="Ask Vyoma Anything (India Lens • Vyoma Route)..."
            />
          </div>
          <div className="flex items-center justify-between p-3 border-t border-border/50">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-accent text-muted-foreground rounded-full transition-colors">
                <Plus size={18} />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-accent text-muted-foreground rounded-full text-sm font-medium transition-colors">
                <Globe size={16} />
                Search
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-accent text-muted-foreground rounded-full text-sm font-medium transition-colors">
                <Monitor size={16} />
                Computer
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium mr-2 hidden sm:block">Model: Vyoma</span>
              <button className="p-2 hover:bg-accent text-muted-foreground rounded-full transition-colors">
                <Mic size={18} />
              </button>
              <button className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
                <CornerDownLeft size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="text-center mt-3 text-xs text-muted-foreground">
          Press Enter to search
        </div>
      </div>
    </main>
  );
}

function FollowUpPill({ text }: { text: string }) {
  return (
    <button className="w-full text-left px-4 py-2.5 rounded-xl border border-border bg-background hover:bg-accent text-sm text-foreground transition-colors line-clamp-1">
      {text}
    </button>
  );
}
