"use client";

import React, { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  MOCK_CHAT_STARTERS,
  MOCK_INITIAL_MESSAGES,
  ChatMessage,
  MOCK_COUNTRIES,
} from "@/lib/mock-data";
import {
  PaperPlaneRight,
  Sparkle,
  Globe,
  Cpu,
  ArrowRight,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  ShareNetwork,
  ArrowCounterClockwise,
  PencilSimple,
  ArrowSquareOut,
  CaretDown,
  CaretUp,
  Funnel,
  Plus,
  Microphone,
  MagnifyingGlass,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

function CitationLink({ citeId, cite, href }: { citeId: string; cite: any; href: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        onMouseEnter={() => setOpen(true)} 
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => {
           // Base UI PopoverTrigger renders a button, so we use onClick to navigate
           window.open(href, "_blank", "noopener,noreferrer");
        }}
        className="relative inline-flex items-center justify-center size-4 mx-0.5 rounded-full bg-secondary hover:bg-foreground hover:text-background border border-border/80 text-[10px] font-bold text-foreground transition-all cursor-pointer no-underline align-baseline font-sans not-italic"
      >
        {citeId}
      </PopoverTrigger>
      {cite && (
        <PopoverContent 
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          side="top"
          className="w-64 p-3 rounded-xl shadow-xl text-xs font-sans space-y-1 pointer-events-auto"
        >
          <span className="flex items-center justify-between text-[10px] text-muted-foreground font-medium">
            <span className="truncate max-w-[130px]">{cite.source}</span>
            <span>{cite.date}</span>
          </span>
          <span className="font-medium text-foreground block">{cite.title}</span>
          {cite.snippet && (
            <span className="text-[10px] text-muted-foreground line-clamp-2 leading-tight block">{cite.snippet}</span>
          )}
        </PopoverContent>
      )}
    </Popover>
  );
}

const MODEL_OPTIONS = [
  { id: "v-route-1", name: "Vyoma Indic 70B", pool: "Sovereign" },
  { id: "v-route-2", name: "Vyoma Global Pro", pool: "Global Pro" },
  { id: "v-route-3", name: "Vyoma Omniscient", pool: "Global Pro" },
  { id: "v-route-4", name: "Vyoma R1 Reasoning", pool: "Reasoning" },
];

const FOCUS_MODES = ["All Domains", "Defense & Military", "Economy & Trade", "Diplomacy", "Geopolitics"];

function CodeBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const lang = match ? match[1] : "code";
  const codeString = String(children).replace(/\n$/, "");

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl border border-border/80 bg-secondary/30 text-foreground overflow-hidden shadow-2xs font-sans">
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-secondary/80 border-b border-border/60 text-xs font-mono text-muted-foreground">
        <span className="uppercase tracking-wider font-semibold text-[10px] text-foreground/80">{lang}</span>
        <button
          onClick={handleCopyCode}
          className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-secondary text-[11px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          {copied ? <Check className="size-3 text-foreground" /> : <Copy className="size-3" />}
          <span>{copied ? "Copied" : "Copy code"}</span>
        </button>
      </div>
      <pre className="!bg-transparent !text-foreground p-4 overflow-x-auto font-mono text-xs leading-relaxed selection:bg-secondary">
        <code>{codeString}</code>
      </pre>
    </div>
  );
}

function ChatContent() {
  const searchParams = useSearchParams();
  const chatId = searchParams.get("id");

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [selectedModel, setSelectedModel] = useState(MODEL_OPTIONS[0].name);
  const [selectedFocus, setSelectedFocus] = useState("All Domains");
  const [showReasoningId, setShowReasoningId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, "up" | "down" | null>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  // Sync messages based on URL query parameter (deep linking)
  useEffect(() => {
    if (chatId) {
      // Find matching mock history or show default initial mock
      setMessages(MOCK_INITIAL_MESSAGES);
    } else {
      // New Chat -> Empty State
      setMessages([]);
    }
  }, [chatId]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isGenerating) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      content: query,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsGenerating(true);

    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        content: `### Strategic Assessment: ${query}\n\nBased on contemporary intelligence feeds analyzed through **${selectedCountry}'s Strategic Lens** using the **${selectedModel}** engine:\n\n1. **Core Position**: The current development presents direct implications for Indo-Pacific stability and supply chain security.\n2. **Mitigation Vector**: Recommended diplomatic and defensive postures emphasize multipolar engagement and sovereign redundancy.\n3. **Forward Horizon**: High probability of continued diplomatic exchanges over the next quarter.`,
        timestamp: "Just now",
        countryLens: selectedCountry,
        citations: [
          {
            id: 1,
            title: "Ministry of External Affairs Strategic Briefing 2026",
            source: "MEA India",
            date: "2026-07-20",
            url: "https://mea.gov.in",
            snippet: "Official stance on regional security partnerships and economic corridors.",
          },
          {
            id: 2,
            title: "Indo-Pacific Maritime Security Assessment",
            source: "IDSA Research",
            date: "2026-07-22",
            url: "https://idsa.in",
            snippet: "Comprehensive evaluation of naval deployments and critical choke points.",
          },
        ],
        reasoningSteps: [
          `Retrieved contemporary intelligence telemetry filtered by ${selectedCountry} Strategic Lens`,
          `Applied analytical domain filter: ${selectedFocus}`,
          `Evaluated counter-hypotheses across 15 regional country doctrines`,
          `Synthesized strategic recommendation payload`,
        ],
        relatedQuestions: [
          `What are the economic ramifications for South Asian trade routes?`,
          `How are key Quad partner nations likely to react over the next 30 days?`,
          `What contingency measures should be prioritized in bilateral talks?`,
        ],
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsGenerating(false);
    }, 1200);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleVote = (id: string, type: "up" | "down") => {
    setVotes((prev) => ({
      ...prev,
      [id]: prev[id] === type ? null : type,
    }));
  };

  const handleSaveEdit = (id: string) => {
    if (!editContent.trim()) return;
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, content: editContent } : msg))
    );
    setEditingId(null);
    setEditContent("");
  };

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Messages Scroll Area */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 space-y-6 flex flex-col">
          {messages.length === 0 ? (
            /* Empty State | Perplexity-style spacious centered layout */
            <div className="flex-1 flex flex-col items-center justify-center w-full">
              <div className="w-full max-w-3xl mx-auto flex flex-col">
              {/* Heading */}
              <div className="text-center space-y-2 mb-8">
                <p className="text-xs font-sans font-medium text-muted-foreground tracking-wider uppercase">Vyoma Strategic Search</p>
                <h2 className="font-sans text-3xl font-medium text-foreground tracking-tight sm:text-4xl">
                  What do you want to know?
                </h2>
              </div>
              {/* Centered Floating Input (Perplexity Style) */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="w-full max-w-3xl rounded-2xl bg-card border border-border/90 shadow-sm focus-within:border-primary/50 transition-all p-3.5 space-y-3 mb-8"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask anything or type / for search modes..."
                  className="w-full px-2 py-1 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                />
                <div className="flex items-center justify-between pt-1 border-t border-border/40">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      className="p-1.5 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-foreground transition-colors cursor-pointer flex items-center justify-center"
                      title="Attach"
                    >
                      <Plus className="size-4" weight="bold" />
                    </button>
                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors cursor-pointer">
                          <MagnifyingGlass className="size-3.5 text-muted-foreground" weight="duotone" />
                          <span>Search</span>
                          <CaretDown className="size-3 text-muted-foreground" weight="duotone" />
                        </button>
                      } />
                      <DropdownMenuContent align="start" className="w-52">
                        {FOCUS_MODES.map((mode) => (
                          <DropdownMenuItem
                            key={mode}
                            onClick={() => setSelectedFocus(mode)}
                            className="flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span>{mode}</span>
                            {selectedFocus === mode && <Check className="size-3 text-primary" />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors cursor-pointer">
                          <Globe className="size-3.5 text-muted-foreground" weight="duotone" />
                          <span>{selectedCountry}</span>
                          <CaretDown className="size-3 text-muted-foreground" weight="duotone" />
                        </button>
                      } />
                      <DropdownMenuContent align="start" className="w-52">
                        {MOCK_COUNTRIES.map((c) => (
                          <DropdownMenuItem
                            key={c.id}
                            onClick={() => setSelectedCountry(c.name)}
                            className="flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span>{c.flag} {c.name}</span>
                            {selectedCountry === c.name && <Check className="size-3 text-primary" />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors cursor-pointer">
                          <span>{selectedModel.split(" ")[0]}</span>
                          <CaretDown className="size-3 text-muted-foreground" weight="duotone" />
                        </button>
                      } />
                      <DropdownMenuContent align="end" className="w-56">
                        {MODEL_OPTIONS.map((model) => (
                          <DropdownMenuItem
                            key={model.id}
                            onClick={() => setSelectedModel(model.name)}
                            className="flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span>{model.name}</span>
                            {selectedModel === model.name && <Check className="size-3 text-primary" />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <button
                      type="button"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                      title="Voice Input"
                    >
                      <Microphone className="size-4" weight="duotone" />
                    </button>

                    <Button
                      type="submit"
                      size="icon"
                      disabled={!inputValue.trim() || isGenerating}
                      className="size-8 rounded-full bg-primary text-primary-foreground hover:opacity-90 flex items-center justify-center shrink-0"
                    >
                      <PaperPlaneRight className="size-3.5" weight="duotone" />
                    </Button>
                  </div>
                </div>
              </form>

              {/* Starter Cards | Spacious Grid perfectly aligned with input bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
                {MOCK_CHAT_STARTERS.map((starter, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSendMessage(starter.prompt)}
                    className="p-5 rounded-2xl bg-card hover:bg-secondary/80 border border-border/90 hover:border-foreground/40 cursor-pointer transition-all space-y-2 text-left shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans font-medium text-foreground">{starter.category}</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" weight="duotone" />
                    </div>
                    <div className="text-sm font-medium text-foreground">{starter.title}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{starter.prompt}</div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          ) : (
            /* Messages Stream | 2-Column Split Layout per Turn */
            <div className="max-w-5xl mx-auto space-y-12 w-full pb-6">
              {/* Pair messages into Q&A turns */}
              {Array.from({ length: Math.ceil(messages.length / 2) }).map((_, turnIdx) => {
                const userMsg = messages[turnIdx * 2];
                const assistantMsg = messages[turnIdx * 2 + 1];

                return (
                  <div key={userMsg?.id || turnIdx} className="flex flex-col lg:flex-row gap-16 items-start w-full">
                    {/* LEFT COLUMN: Question + Reasoning + Answer + Action Bar + Follow-up Enquiries */}
                    <div className="flex-1 min-w-0 space-y-6">
                      {/* User Question Header */}
                      {userMsg && (
                        <div className="w-full pt-1 pb-3 border-b border-border/60">
                          {editingId === userMsg.id ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveEdit(userMsg.id);
                              }}
                              className="w-full flex items-center gap-3"
                            >
                              <input
                                type="text"
                                autoFocus
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Escape") setEditingId(null);
                                }}
                                className="w-full text-xl sm:text-2xl font-sans font-medium text-foreground bg-transparent border-b-2 border-foreground focus:outline-none tracking-tight leading-snug py-0.5"
                              />
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="submit"
                                  className="px-2.5 py-1 rounded-full bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                                >
                                  Save
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingId(null)}
                                  className="px-2 py-1 rounded-full text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            </form>
                          ) : (
                            <div className="flex items-start justify-between gap-3">
                              <h2 className="text-xl sm:text-2xl font-sans font-medium text-foreground tracking-tight leading-snug">
                                {userMsg.content}
                              </h2>
                              <button
                                onClick={() => {
                                  setEditingId(userMsg.id);
                                  setEditContent(userMsg.content);
                                }}
                                className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors shrink-0 mt-0.5"
                                title="Edit Prompt"
                              >
                                <PencilSimple className="size-4" weight="duotone" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Assistant AI Answer Body */}
                      {assistantMsg && (
                        <div className="space-y-4">
                          {/* Reasoning Trace Accordion */}
                          {assistantMsg.reasoningSteps && (
                            <div className="rounded-xl bg-secondary/40 border border-border/60 overflow-hidden">
                              <button
                                onClick={() =>
                                  setShowReasoningId(showReasoningId === assistantMsg.id ? null : assistantMsg.id)
                                }
                                className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-sans font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  <Sparkle className="size-3.5 text-foreground" weight="duotone" />
                                  <span>Analytical Reasoning Trace ({assistantMsg.reasoningSteps.length} steps)</span>
                                </span>
                                {showReasoningId === assistantMsg.id ? <CaretUp className="size-3.5" weight="duotone" /> : <CaretDown className="size-3.5" weight="duotone" />}
                              </button>
                              {showReasoningId === assistantMsg.id && (
                                <div className="px-3.5 pb-3 space-y-1.5 border-t border-border/40 pt-2">
                                  {assistantMsg.reasoningSteps.map((step, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-[11px] font-sans text-muted-foreground">
                                      <span className="size-1 rounded-full bg-foreground/60" />
                                      <span>{step}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Markdown Response Text */}
                          <div className="prose prose-xs sm:prose-sm dark:prose-invert max-w-none text-foreground leading-relaxed font-sans [&_h1]:font-sans [&_h2]:font-sans [&_h3]:font-sans [&_h4]:font-sans [&_h1]:font-medium [&_h2]:font-medium [&_h3]:font-medium [&_h4]:font-medium [&_strong]:font-medium [&_pre]:!bg-transparent [&_pre]:!text-foreground space-y-3 pt-1">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              components={{
                                a: ({ href, children }: any) => {
                                  if (href?.startsWith("#cite-")) {
                                    const citeId = parseInt(href.replace("#cite-", ""), 10);
                                    const cite = assistantMsg.citations?.find((c) => c.id === citeId);

                                    return <CitationLink citeId={citeId.toString()} cite={cite} href={href || "#"} />;
                                  }

                                  return (
                                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:opacity-80">
                                      {children}
                                    </a>
                                  );
                                },
                                table: ({ children }) => (
                                  <div className="my-4 w-full overflow-x-auto">
                                    <table className="w-full text-left text-xs border-collapse font-sans">{children}</table>
                                  </div>
                                ),
                                thead: ({ children }) => (
                                  <thead className="border-b border-border/80 text-foreground font-medium">{children}</thead>
                                ),
                                tr: ({ children }) => (
                                  <tr className="border-b border-border/40 hover:bg-secondary/20 transition-colors">{children}</tr>
                                ),
                                th: ({ children }) => (
                                  <th className="py-2 px-3 font-medium text-foreground tracking-tight">{children}</th>
                                ),
                                td: ({ children }) => (
                                  <td className="py-2.5 px-3 text-muted-foreground leading-snug">{children}</td>
                                ),
                                code: ({ className, children }: any) => {
                                  const isInline = !className;
                                  if (isInline) {
                                    return (
                                      <code className="bg-secondary px-1.5 py-0.5 rounded text-[11px] font-mono font-medium text-foreground border border-border/60">
                                        {children}
                                      </code>
                                    );
                                  }
                                  return <CodeBlock className={className}>{children}</CodeBlock>;
                                },
                                pre: ({ children }) => <>{children}</>,
                              }}
                            >
                              {assistantMsg.content.replace(/\[(\d+)\]/g, "[$1](#cite-$1)")}
                            </ReactMarkdown>
                          </div>

                          {/* Action Bar */}
                          <div className="pt-4 border-t border-border/40 flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleCopy(assistantMsg.id, assistantMsg.content)}
                                className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-secondary text-xs font-sans text-muted-foreground hover:text-foreground transition-colors"
                              >
                                {copiedId === assistantMsg.id ? <Check className="size-3.5 text-foreground" weight="duotone" /> : <Copy className="size-3.5" weight="duotone" />}
                                <span>{copiedId === assistantMsg.id ? "Copied" : "Copy"}</span>
                              </button>
                              <button
                                onClick={() => handleVote(assistantMsg.id, "up")}
                                className={cn(
                                  "p-1 rounded-lg hover:bg-secondary transition-colors",
                                  votes[assistantMsg.id] === "up" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                                )}
                                title="Good Response"
                              >
                                <ThumbsUp className="size-3.5" weight="duotone" />
                              </button>
                              <button
                                onClick={() => handleVote(assistantMsg.id, "down")}
                                className={cn(
                                  "p-1 rounded-lg hover:bg-secondary transition-colors",
                                  votes[assistantMsg.id] === "down" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                                )}
                                title="Needs Improvement"
                              >
                                <ThumbsDown className="size-3.5" weight="duotone" />
                              </button>
                              <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-secondary text-xs font-sans text-muted-foreground hover:text-foreground transition-colors">
                                <ShareNetwork className="size-3.5" weight="duotone" />
                                <span>Share</span>
                              </button>
                            </div>
                            <button
                              onClick={() => handleSendMessage(assistantMsg.content.slice(0, 40))}
                              className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/50 hover:bg-secondary text-xs font-sans font-medium text-foreground transition-colors"
                            >
                              <ArrowCounterClockwise className="size-3.5" weight="duotone" />
                              <span>Rewrite with Pro</span>
                            </button>
                          </div>

                          {/* Related Follow-Up Enquiries | Perplexity Horizontal Divider List */}
                          {assistantMsg.relatedQuestions && assistantMsg.relatedQuestions.length > 0 && (
                            <div className="pt-6 border-t border-border/60 space-y-2">
                              <div className="flex items-center gap-2 text-xs font-sans font-medium text-muted-foreground">
                                <Sparkle className="size-3.5 text-foreground" weight="duotone" />
                                <span>Related</span>
                              </div>
                              <div className="divide-y divide-border/40 border-t border-b border-border/40">
                                {assistantMsg.relatedQuestions.map((q, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => handleSendMessage(q)}
                                    className="w-full flex items-center justify-between py-2.5 px-1 text-xs text-left text-foreground/90 hover:text-foreground hover:bg-secondary/40 rounded-sm font-normal transition-colors group cursor-pointer"
                                  >
                                    <span className="leading-snug">{q}</span>
                                    <Plus className="size-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 ml-2" weight="bold" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* RIGHT COLUMN: Dedicated Sources Panel or Reserved Width Spacer */}
                    {assistantMsg?.citations && assistantMsg.citations.length > 0 ? (
                      <div className="w-full lg:w-72 shrink-0 space-y-2.5 pt-1 lg:sticky lg:top-4 self-start">
                        <div className="flex items-center justify-between text-xs font-medium text-muted-foreground px-1 pb-1">
                          <span className="flex items-center gap-1.5">
                            <Globe className="size-3.5 text-foreground" weight="duotone" />
                            <span>Sources ({assistantMsg.citations.length})</span>
                          </span>
                        </div>
                        <div className="space-y-2">
                          {assistantMsg.citations.map((cite) => (
                            <a
                              key={cite.id}
                              href={cite.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-3 rounded-xl bg-secondary/30 hover:bg-secondary/70 border border-border/50 text-left space-y-1.5 transition-all block group"
                            >
                              <div className="flex items-center justify-between text-[10px] font-sans text-foreground font-medium">
                                <span className="flex items-center gap-1.5">
                                  <span className="size-4 rounded-full bg-secondary border border-border flex items-center justify-center text-[9px] font-bold">
                                    {cite.id}
                                  </span>
                                  <span className="truncate max-w-[120px]">{cite.source}</span>
                                </span>
                                <ArrowSquareOut className="size-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" weight="duotone" />
                              </div>
                              <div className="text-xs font-medium text-foreground line-clamp-1 group-hover:underline leading-snug">
                                {cite.title}
                              </div>
                              {cite.snippet && (
                                <p className="text-[10px] text-muted-foreground line-clamp-2 leading-tight">
                                  {cite.snippet}
                                </p>
                              )}
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="w-full lg:w-72 shrink-0 hidden lg:block pointer-events-none" />
                    )}
                  </div>
                );
              })}

              {isGenerating && (
                <div className="flex flex-col lg:flex-row gap-16 items-start w-full">
                  <div className="flex-1 min-w-0">
                    <Card className="p-4 space-y-2 max-w-sm animate-pulse">
                      <div className="flex items-center gap-2 text-xs text-primary font-sans font-medium">
                        <Sparkle className="size-4 animate-spin" weight="duotone" />
                        <span>Searching live sources & synthesizing...</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary animate-pulse w-2/3" />
                      </div>
                    </Card>
                  </div>
                  <div className="w-full lg:w-72 shrink-0 hidden lg:block pointer-events-none" />
                </div>
              )}
              {/* Generous Bottom Clearance Spacer (Guarantees text scrolls 100% clear above floating card & blur gradient) */}
              <div className="h-72 w-full shrink-0 pointer-events-none" />
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Floating Input Bar | Exact alignment with chat area + True Backdrop Blur */}
        {messages.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 z-30 pb-4 pointer-events-none flex justify-center">
            {/* 
              This container perfectly matches the `max-w-5xl` layout width above.
              It allows us to place the input box inside the `flex-1` matching the chat column,
              and a placeholder `lg:w-72` on the right matching the sources column!
            */}
            <div className="w-full max-w-5xl mx-auto px-4 flex flex-col lg:flex-row gap-16 relative">
              <div className="flex-1 min-w-0 relative">
                
                {/* Genuine Backdrop Blur Aura perfectly wrapping the border */}
                <div className="absolute -inset-x-6 md:-inset-x-10 -top-8 md:-top-12 -bottom-2 z-0 bg-background/50 backdrop-blur-3xl rounded-[3rem] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
                
                <div className="relative z-10 pointer-events-auto">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="w-full rounded-2xl bg-card border border-border shadow-xl focus-within:border-primary/50 transition-all p-3.5 space-y-3"
                  >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a follow-up..."
                  className="w-full px-2 py-1 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                />
                <div className="flex items-center justify-between pt-1 border-t border-border/40">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      className="p-1.5 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-foreground transition-colors cursor-pointer flex items-center justify-center"
                      title="Attach"
                    >
                      <Plus className="size-4" weight="bold" />
                    </button>
                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors cursor-pointer">
                          <MagnifyingGlass className="size-3.5 text-muted-foreground" weight="duotone" />
                          <span>Search</span>
                          <CaretDown className="size-3 text-muted-foreground" weight="duotone" />
                        </button>
                      } />
                      <DropdownMenuContent align="start" className="w-52">
                        {FOCUS_MODES.map((mode) => (
                          <DropdownMenuItem
                            key={mode}
                            onClick={() => setSelectedFocus(mode)}
                            className="flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span>{mode}</span>
                            {selectedFocus === mode && <Check className="size-3 text-primary" />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors cursor-pointer">
                          <Globe className="size-3.5 text-muted-foreground" weight="duotone" />
                          <span>{selectedCountry}</span>
                          <CaretDown className="size-3 text-muted-foreground" weight="duotone" />
                        </button>
                      } />
                      <DropdownMenuContent align="start" className="w-52">
                        {MOCK_COUNTRIES.map((c) => (
                          <DropdownMenuItem
                            key={c.id}
                            onClick={() => setSelectedCountry(c.name)}
                            className="flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span>{c.flag} {c.name}</span>
                            {selectedCountry === c.name && <Check className="size-3 text-primary" />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary/80 hover:bg-secondary border border-border/70 text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors cursor-pointer">
                          <span>{selectedModel.split(" ")[0]}</span>
                          <CaretDown className="size-3 text-muted-foreground" weight="duotone" />
                        </button>
                      } />
                      <DropdownMenuContent align="end" className="w-56">
                        {MODEL_OPTIONS.map((model) => (
                          <DropdownMenuItem
                            key={model.id}
                            onClick={() => setSelectedModel(model.name)}
                            className="flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span>{model.name}</span>
                            {selectedModel === model.name && <Check className="size-3 text-primary" />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <button
                      type="button"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                      title="Voice Input"
                    >
                      <Microphone className="size-4" weight="duotone" />
                    </button>

                    <Button
                      type="submit"
                      size="icon"
                      disabled={!inputValue.trim() || isGenerating}
                      className="size-8 rounded-full bg-primary text-primary-foreground hover:opacity-90 flex items-center justify-center shrink-0"
                    >
                      <PaperPlaneRight className="size-3.5" weight="duotone" />
                    </Button>
                  </div>
                </div>
              </form>
            </div>
            </div>
            
            {/* Invisible spacer matching the Sources column width, keeps the input box aligned perfectly under chat */}
            <div className="hidden lg:block w-72 shrink-0 pointer-events-none" />
            
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-muted-foreground">Loading chat...</div>}>
      <ChatContent />
    </Suspense>
  );
}

