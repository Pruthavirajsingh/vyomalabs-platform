"use client";

import Link from "next/link";
import Image from "next/image";
import { WorkspaceAnnouncement } from "./workspace-promotions";
import {
  VyomaProductIcon,
  type VyomaProductIconName,
} from "@/components/icons/vyoma-product-icon";
import {
  AudioLines,
  Search,
  House,
  History,
  Settings2,
  MessageSquareText,
  ArrowLeft,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronUp,
  X,
  Sparkles,
  NotebookPen,
  Network,
  ScanText,
  PanelsTopLeft,
  ListFilter,
  FolderGit2,
  SquareCode,
  Bug,
  Languages,
  Mic,
  FileText,
  LayoutGrid,
  CloudUpload,
  Sun,
  Moon,
  LogOut,
  Save,
  type LucideIcon,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  WORKSPACE_TOOLS,
  type SavedWork,
  type ToolId,
  type WorkspacePage,
  type WorkspaceUser,
} from "@/lib/workspace";

import {
  PromptBox,
  PromptBoxAction,
  type PromptBoxAttachment,
} from "@/components/ui/prompt-box";

const WORKSPACE_ICONS: Record<string, LucideIcon> = {
  search: Search,
  home: House,
  history: History,
  settings: Settings2,
  feedback: MessageSquareText,
  file: FileText,
  upload: CloudUpload,
  "Explore a question": Sparkles,
  "Connect the material": Network,
  "Shape a draft": NotebookPen,
  "Extract text": ScanText,
  "Understand layout": PanelsTopLeft,
  "Structure information": ListFilter,
  "Understand a repository": FolderGit2,
  "Implement a change": SquareCode,
  "Investigate a failure": Bug,
  "Transcribe speech": Mic,
  "Identify language": AudioLines,
  "Translate speech": Languages,
};
function WorkspaceIcon({
  name = "file",
  large = false,
}: {
  name?: string;
  large?: boolean;
}) {
  const Icon = WORKSPACE_ICONS[name] || FileText;
  const isProduct = ["chat", "documents", "code", "voice"].includes(name);
  return (
    <span
      className={`workspace-icon${large ? " is-large" : ""}`}
      data-icon={name}
      aria-hidden="true"
    >
      {isProduct ? (
        <VyomaProductIcon
          name={name as VyomaProductIconName}
          size={large ? 32 : 23}
        />
      ) : (
        <Icon size={large ? 21 : 18} strokeWidth={1.65} />
      )}
    </span>
  );
}
const PROMPTS = {
  chat: [
    [
      "Explore a question",
      "Build a research brief",
      "Help me examine this research question. Identify the main themes, competing explanations, and questions to investigate next.",
    ],
    [
      "Connect the material",
      "Compare sources and ideas",
      "Compare these sources. Identify where they agree, where they differ, and what needs further evidence.",
    ],
    [
      "Shape a draft",
      "Turn an outline into writing",
      "Help me turn this outline into a clear working draft. Preserve the argument and flag anything that needs evidence.",
    ],
  ],
  documents: [
    [
      "Extract text",
      "Read a PDF or scanned record",
      "Extract the visible text from this document, preserving reading order.",
    ],
    [
      "Understand layout",
      "Keep tables and sections in context",
      "Read this document and preserve its headings, tables, and relationships between sections.",
    ],
    [
      "Structure information",
      "Specify the fields you need",
      "Extract the following fields from this document and organise them as structured information:\n",
    ],
  ],
  code: [
    [
      "Understand a repository",
      "Find the context behind the code",
      "Examine this repository and explain its structure, main entry points, and the code relevant to my task.",
    ],
    [
      "Implement a change",
      "Describe the task and constraints",
      "Implement the following change in this repository. Explain the approach and provide changes for review:\n",
    ],
    [
      "Investigate a failure",
      "Work through tests and errors",
      "Investigate this test failure. Identify the likely cause and propose a change with a way to verify it:\n",
    ],
  ],
  voice: [
    [
      "Transcribe speech",
      "Turn a recording into text",
      "Transcribe this recording, preserving the original language.",
    ],
    [
      "Identify language",
      "Understand the spoken input",
      "Identify the language or languages spoken in this recording.",
    ],
    [
      "Translate speech",
      "Work across language contexts",
      "Transcribe this recording and translate its content into English.",
    ],
  ],
} as const;
const HEADINGS: Record<ToolId, string> = {
  chat: "What would you like to work on?",
  documents: "What’s in your document?",
  code: "What would you like to build?",
  voice: "Start with a conversation.",
};
const HINTS: Record<ToolId, string> = {
  chat: "Ask a question, explore an idea, or bring your reference material.",
  documents:
    "Extract text and structure from scanned records and multilingual documents.",
  code: "Bring a repository, a development task, or a failure to investigate.",
  voice: "Work with transcription, language identification, and translation.",
};

export function Workspace({
  page,
  user,
  initialWork,
}: {
  page: WorkspacePage;
  user: WorkspaceUser;
  initialWork: SavedWork[];
}) {
  const params = useSearchParams();
  const initial = initialWork.find(
    (item) => item.id === params.get("work") && item.tool === page,
  );
  const [items, setItems] = useState(initialWork);
  const [draft, setDraft] = useState(initial?.content || "");
  const [activeId, setActiveId] = useState<string | undefined>(initial?.id);
  const [mode, setMode] = useState("General");
  const [attachments, setAttachments] = useState<PromptBoxAttachment[]>([]);
  const files = useMemo(
    () => attachments.flatMap((item) => (item.file ? [item.file] : [])),
    [attachments],
  );
  const attachmentUrls = useRef(new Set<string>());
  const [audioUrl, setAudioUrl] = useState("");
  const [repository, setRepository] = useState("");
  const [message, setMessage] = useState("");
  const [connection, setConnection] = useState(false);
  const [busy, setBusy] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [historyFilter, setHistoryFilter] = useState(() => {
    const filter = params.get("filter");
    return WORKSPACE_TOOLS.some((item) => item.id === filter) ? filter! : "all";
  });
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar || null);
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [avatarMessage, setAvatarMessage] = useState("");
  const photoInput = useRef<HTMLInputElement>(null);
  const [welcomeStep, setWelcomeStep] = useState(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const welcomeDialog = useRef<HTMLDialogElement>(null);
  const feedbackDialog = useRef<HTMLDialogElement>(null);
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const { theme, resolvedTheme, setTheme } = useTheme();
  const tool = WORKSPACE_TOOLS.find((item) => item.id === page);
  const toolId = tool?.id || "chat";
  const title =
    tool?.name ||
    (page === "home"
      ? "Workspace"
      : page === "history"
        ? "Your work"
        : "Settings");

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      const response = await fetch("/api/workspace/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
      if (!response.ok) throw new Error("Could not log out. Please try again.");
      window.location.assign("/auth/login");
    } catch {
      setMessage("Could not log out. Please try again.");
      setSigningOut(false);
    }
  }

  async function changeAvatar(file: File | null) {
    if (avatarBusy) return;
    if (
      file &&
      (!["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 5 * 1024 * 1024)
    ) {
      setAvatarMessage("Choose a JPG, PNG, or WebP photo under 5 MB.");
      return;
    }
    setAvatarBusy(true);
    setAvatarMessage("");
    try {
      const response = await fetch("/api/workspace/avatar", {
        method: file ? "POST" : "DELETE",
        ...(file ? { headers: { "Content-Type": file.type }, body: file } : {}),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Could not update your photo.");
      setAvatar(result.avatar);
      setAvatarMessage(
        file ? "Profile photo updated." : "Profile photo removed.",
      );
    } catch (error) {
      setAvatarMessage(
        error instanceof Error ? error.message : "Could not update your photo.",
      );
    } finally {
      setAvatarBusy(false);
      if (photoInput.current) photoInput.current.value = "";
    }
  }

  useEffect(() => {
    try {
      if (!localStorage.getItem(`vyoma-welcome-${user.id}`))
        welcomeDialog.current?.showModal();
    } catch {
      /* Storage is optional. */
    }
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchDialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [user.id]);
  useEffect(() => {
    const audio = files.find((file) => file.type.startsWith("audio/"));
    if (!audio) {
      setAudioUrl("");
      return;
    }
    const url = URL.createObjectURL(audio);
    setAudioUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [files]);
  useEffect(() => {
    const urls = attachmentUrls.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
      urls.clear();
    };
  }, []);
  function updateAttachments(next: PromptBoxAttachment[]) {
    const retained = new Set(next.map((item) => item.url));
    for (const url of attachmentUrls.current)
      if (!retained.has(url)) {
        URL.revokeObjectURL(url);
        attachmentUrls.current.delete(url);
      }
    setAttachments(next);
  }
  function finishWelcome() {
    try {
      localStorage.setItem(`vyoma-welcome-${user.id}`, "yes");
    } catch {
      /* Storage is optional. */
    }
    welcomeDialog.current?.close();
  }
  function newWork() {
    mobileDialog.current?.close();
    window.history.replaceState(null, "", `/dashboard/${page}`);
    setDraft("");
    setActiveId(undefined);
    updateAttachments([]);
    setConnection(false);
    setMessage("");
    composer.current?.focus();
  }
  async function api(body: unknown) {
    const response = await fetch("/api/workspace/work", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (response.status === 401) {
      window.location.assign(
        `/auth/login?next=${encodeURIComponent(`/dashboard/${page}`)}`,
      );
      throw new Error("Please sign in again.");
    }
    if (!response.ok)
      throw new Error(data.error || "Could not save. Please try again.");
    return data;
  }
  async function save(run = false) {
    if (!draft.trim() && !files.length) return;
    setBusy(true);
    setMessage("");
    setConnection(false);
    try {
      const content = [
        repository ? `Repository: ${repository}` : "",
        draft.trim(),
        files.length
          ? `Attached locally: ${files.map((file) => file.name).join(", ")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n");
      const { item } = await api({ id: activeId, tool: toolId, content });
      setActiveId(item.id);
      setItems((previous) => [
        item,
        ...previous.filter((row) => row.id !== item.id),
      ]);
      setMessage(run ? "Request saved to your work." : "Draft saved.");
      setConnection(run);
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }
  async function remove(item: SavedWork) {
    try {
      await api({ action: "delete", id: item.id });
      setItems((previous) => previous.filter((row) => row.id !== item.id));
      setMessage("Draft deleted.");
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Could not delete.");
    }
  }
  async function chooseFiles(selection: FileList | File[]) {
    const incoming = Array.from(selection);
    if (
      incoming.some((file) => file.size > 20 * 1024 * 1024) ||
      incoming.length + files.length > 5
    ) {
      setMessage("Choose up to 5 files, each smaller than 20 MB.");
      return;
    }
    const allowed =
      toolId === "voice"
        ? /\.(mp3|wav|m4a|ogg|webm)$/i
        : toolId === "code"
          ? /\.(txt|md|js|jsx|ts|tsx|py|json|css|html|log)$/i
          : /\.(pdf|png|jpe?g|webp|txt|md)$/i;
    if (incoming.some((file) => !allowed.test(file.name))) {
      setMessage("This file type isn’t supported in this workspace.");
      return;
    }
    const added = incoming.map((file) => {
      const url = URL.createObjectURL(file);
      attachmentUrls.current.add(url);
      return { id: crypto.randomUUID(), name: file.name, url, file };
    });
    setAttachments((previous) => [...previous, ...added]);
    setMessage("");
    for (const file of incoming)
      if (
        /\.(txt|md|log|js|jsx|ts|tsx|py|json|css|html)$/i.test(file.name) &&
        file.size < 20_000
      ) {
        const text = await file.text();
        setDraft((previous) =>
          [previous, text].filter(Boolean).join("\n\n").slice(0, 25_000),
        );
      }
  }
  function selectPrompt(prompt: readonly string[]) {
    setMode(prompt[0]);
    setDraft(prompt[2]);
    setConnection(false);
    setMessage("");
    composer.current?.focus();
  }
  const filteredWork = items.filter(
    (item) =>
      (historyFilter === "all" || item.tool === historyFilter) &&
      `${item.title} ${item.content}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const recentItems = items
    .filter((item) => !tool || item.tool === tool.id)
    .slice(0, 5);

  const sidebarContent = (
    <>
      <div className="workspace-sidebar-heading">
        <div>
          <h2>{title}</h2>
          <span>Personal workspace</span>
        </div>
        <button
          className="workspace-quiet sidebar-collapse"
          aria-label="Collapse sidebar"
          onClick={() => setCollapsed(true)}
        >
          <PanelLeftClose size={17} aria-hidden="true" />
        </button>
      </div>
      <button
        className="workspace-nav-item workspace-search-trigger"
        onClick={() => searchDialog.current?.showModal()}
      >
        <WorkspaceIcon name="search" />
        Search your work<kbd>Ctrl K</kbd>
      </button>
      <nav aria-label="Workspace navigation">
        {tool ? (
          <button className="workspace-nav-item is-selected" onClick={newWork}>
            <Plus size={19} strokeWidth={1.65} aria-hidden="true" />
            New {tool.id === "chat" ? "conversation" : "task"}
          </button>
        ) : (
          <Link
            href="/dashboard/home"
            className={`workspace-nav-item ${page === "home" ? "is-selected" : ""}`}
          >
            <WorkspaceIcon name="home" />
            Home
          </Link>
        )}
        {tool && (
          <Link href="/dashboard/home" className="workspace-nav-item">
            <WorkspaceIcon name="home" />
            Home
          </Link>
        )}
        <Link
          href={
            tool ? `/dashboard/history?filter=${tool.id}` : "/dashboard/history"
          }
          className={`workspace-nav-item ${page === "history" ? "is-selected" : ""}`}
        >
          <WorkspaceIcon name="history" />
          History
        </Link>
        {tool && (
          <div className="workspace-context-actions">
            <p className="workspace-nav-label">
              {
                {
                  chat: "Research & writing",
                  documents: "Document tasks",
                  code: "Development tasks",
                  voice: "Speech tasks",
                }[tool.id]
              }
            </p>
            {PROMPTS[tool.id].map((prompt) => (
              <button
                key={prompt[0]}
                className={`workspace-nav-item ${mode === prompt[0] ? "is-selected" : ""}`}
                aria-pressed={mode === prompt[0]}
                onClick={() => {
                  mobileDialog.current?.close();
                  selectPrompt(prompt);
                }}
              >
                <WorkspaceIcon name={prompt[0]} />
                {prompt[0]}
              </button>
            ))}
          </div>
        )}
        <div className="workspace-mobile-product-switcher">
          <p className="workspace-nav-label">Switch product</p>
          {WORKSPACE_TOOLS.map((item) => (
            <Link
              key={item.id}
              href={`/dashboard/${item.id}`}
              className="workspace-nav-item"
              aria-current={page === item.id ? "page" : undefined}
              onClick={() => mobileDialog.current?.close()}
            >
              <WorkspaceIcon name={item.id} />
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
      {!!recentItems.length && (
        <div className="workspace-recents">
          <p className="workspace-nav-label">Recent work</p>
          {recentItems.map((item) => (
            <Link
              href={`/dashboard/${item.tool}?work=${item.id}`}
              key={item.id}
            >
              {item.title}
            </Link>
          ))}
        </div>
      )}
      <div className="workspace-sidebar-bottom">
        <Link
          href="/dashboard/settings"
          className={`workspace-nav-item ${page === "settings" ? "is-selected" : ""}`}
        >
          <WorkspaceIcon name="settings" />
          Settings
        </Link>
        <button
          className="workspace-nav-item"
          onClick={() => feedbackDialog.current?.showModal()}
        >
          <WorkspaceIcon name="feedback" />
          Feedback
        </button>
        <Link className="workspace-nav-item" href="/dashboard/choose">
          <LayoutGrid size={18} strokeWidth={1.65} aria-hidden="true" />
          All dashboards
        </Link>
        <Link className="workspace-nav-item" href="/">
          <ArrowLeft size={18} strokeWidth={1.65} aria-hidden="true" />
          Back to website
        </Link>
        <details className="workspace-account">
          <summary>
            <span>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </span>
            <ChevronUp size={16} aria-hidden="true" />
          </summary>
          <div>
            <Link href="/dashboard/settings">Account settings</Link>
            <button onClick={signOut} disabled={signingOut}>
              <LogOut size={16} aria-hidden="true" />{" "}
              {signingOut ? "Logging out…" : "Sign out"}
            </button>
          </div>
        </details>
      </div>
    </>
  );

  return (
    <div
      className={`workspace-shell ${collapsed ? "sidebar-is-collapsed" : ""}`}
    >
      <a href="#workspace-main" className="skip-link">
        Skip to workspace
      </a>
      <nav className="workspace-rail" aria-label="Switch product">
        <Link
          href="/dashboard/choose"
          className="workspace-rail-brand"
          aria-label="All dashboards"
        >
          <LayoutGrid size={20} strokeWidth={1.65} aria-hidden="true" />
        </Link>
        <div className="workspace-rail-tools">
          {WORKSPACE_TOOLS.map((item) => (
            <Link
              key={item.id}
              href={`/dashboard/${item.id}`}
              title={item.name}
              aria-label={item.name}
              aria-current={page === item.id ? "page" : undefined}
            >
              <WorkspaceIcon name={item.id} />
            </Link>
          ))}
        </div>
        <Link
          href="/dashboard/settings"
          className="workspace-rail-account"
          title="Account settings"
          aria-label="Account settings"
        >
          {avatar ? (
            <Image
              src={avatar}
              alt=""
              width={30}
              height={30}
              unoptimized
              className="workspace-avatar-image"
            />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </Link>
      </nav>
      <aside className="workspace-sidebar">{sidebarContent}</aside>
      <div className="workspace-panel">
        <WorkspaceAnnouncement />
        <header className="workspace-topbar">
          <div>
            <button
              className="workspace-quiet mobile-menu-button"
              onClick={() => mobileDialog.current?.showModal()}
            >
              Menu
            </button>
            {collapsed && (
              <button
                className="workspace-quiet sidebar-expand"
                aria-label="Expand sidebar"
                onClick={() => setCollapsed(false)}
              >
                <PanelLeftOpen size={17} aria-hidden="true" />
              </button>
            )}
            <span>{tool ? tool.name : title}</span>
            <span className="workspace-breadcrumb">/</span>
            <span className="workspace-topbar-muted">
              {activeId ? "Saved work" : "Home"}
            </span>
          </div>
          <div className="workspace-topbar-actions">
            <button
              className="workspace-quiet"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle colour theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun size={17} aria-hidden="true" />
              ) : (
                <Moon size={17} aria-hidden="true" />
              )}
            </button>
            <button
              className="workspace-outline"
              onClick={() => feedbackDialog.current?.showModal()}
            >
              Feedback
            </button>
          </div>
        </header>
        <main id="workspace-main" className="workspace-main" tabIndex={-1}>
          {page === "home" && (
            <div className="workspace-overview">
              <div className="workspace-welcome-heading">
                <p className="workspace-kicker">Your workspace</p>
                <h1>Good to have you here, {user.name.split(" ")[0]}.</h1>
                <p>Choose a tool and pick up where your work begins.</p>
              </div>

              <section className="workspace-feature">
                <div>
                  <p className="workspace-kicker">Vyoma OCR</p>
                  <h2>
                    Turn documents into
                    <br />
                    information you can use.
                  </h2>
                  <p>
                    Work with scanned records, document layouts, and
                    multilingual PDFs.
                  </p>
                  <Link
                    href="/dashboard/documents"
                    className="workspace-primary"
                  >
                    Open document workspace
                  </Link>
                </div>
                <div className="workspace-feature-art">
                  <Image
                    src="/images/workspace-banner-mosaic.webp"
                    alt="Blue floral artwork rendered in a fine mosaic of rounded tiles."
                    fill
                    sizes="(max-width: 900px) 0px, 40vw"
                    className="workspace-art-image"
                  />
                </div>
              </section>
              <section>
                <div className="workspace-section-heading">
                  <h2>Start working</h2>
                  <span>Four tools. One workspace.</span>
                </div>
                <div className="workspace-tool-grid">
                  {WORKSPACE_TOOLS.map((item) => (
                    <Link
                      href={`/dashboard/${item.id}`}
                      className="workspace-tool-card"
                      key={item.id}
                    >
                      <WorkspaceIcon name={item.id} large />
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <span>Open workspace</span>
                    </Link>
                  ))}
                </div>
              </section>
              <section>
                <div className="workspace-section-heading">
                  <h2>Recent work</h2>
                  <Link href="/dashboard/history">View history</Link>
                </div>
                {items.length ? (
                  <div className="workspace-work-list">
                    {items.slice(0, 4).map((item) => (
                      <Link
                        key={item.id}
                        href={`/dashboard/${item.tool}?work=${item.id}`}
                      >
                        <WorkspaceIcon name={item.tool} />
                        <span>
                          <strong>{item.title}</strong>
                          <small>
                            {
                              WORKSPACE_TOOLS.find((t) => t.id === item.tool)
                                ?.name
                            }
                          </small>
                        </span>
                        <span>Open</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="workspace-empty-inline">
                    <p>Your next idea starts here.</p>
                    <span>
                      Saved conversations and tasks will appear in this space.
                    </span>
                  </div>
                )}
              </section>
            </div>
          )}

          {tool && (
            <div className={`workspace-tool-page workspace-tool-${tool.id}`}>
              <header className="workspace-tool-heading">
                <p className="workspace-kicker">{tool.name}</p>
                <h1>{HEADINGS[tool.id]}</h1>
                <p>{HINTS[tool.id]}</p>
              </header>
              {tool.id !== "chat" && (
                <div className="workspace-task-grid">
                  {PROMPTS[tool.id].map((prompt) => (
                    <button
                      key={prompt[0]}
                      onClick={() => selectPrompt(prompt)}
                      className={mode === prompt[0] ? "is-active" : ""}
                    >
                      <WorkspaceIcon name={prompt[0]} large />
                      <strong>{prompt[0]}</strong>
                      <span>{prompt[1]}</span>
                    </button>
                  ))}
                </div>
              )}
              {tool.id === "code" && (
                <label className="workspace-repository">
                  Repository context
                  <input
                    type="url"
                    value={repository}
                    onChange={(event) => setRepository(event.target.value)}
                    placeholder="https://github.com/organisation/repository"
                  />
                  <span>
                    Add a repository URL for context. No repository access is
                    granted by adding a link.
                  </span>
                </label>
              )}
              {(tool.id === "documents" || tool.id === "voice") && (
                <button
                  className="workspace-upload"
                  onClick={() => fileInput.current?.click()}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    void chooseFiles(event.dataTransfer.files);
                  }}
                >
                  <WorkspaceIcon name="upload" large />
                  <strong>
                    {tool.id === "documents"
                      ? "Drop a document here, or browse files"
                      : "Drop an audio recording here, or browse files"}
                  </strong>
                  <span>
                    {tool.id === "documents"
                      ? "PDF, JPG, PNG, WebP, or text"
                      : "MP3, WAV, M4A, OGG, or WebM"}{" "}
                    · Up to 20 MB per file
                  </span>
                </button>
              )}
              <div className="workspace-composer-wrap">
                <PromptBox
                  value={draft}
                  onValueChange={setDraft}
                  textareaRef={composer}
                  textareaId="workspace-prompt"
                  attachments={attachments}
                  onAttachmentsChange={updateAttachments}
                  onFilesAdd={(incoming) => {
                    void chooseFiles(incoming);
                  }}
                  onFileError={setMessage}
                  accept={
                    tool.id === "voice"
                      ? ".mp3,.wav,.m4a,.ogg,.webm"
                      : tool.id === "code"
                        ? ".txt,.md,.js,.jsx,.ts,.tsx,.py,.json,.css,.html,.log"
                        : ".pdf,.png,.jpg,.jpeg,.webp,.txt,.md"
                  }
                  maxAttachments={5}
                  minRows={3}
                  maxRows={8}
                  busy={busy}
                  onSubmit={() => {
                    void save(true);
                  }}
                  placeholder={
                    tool.id === "chat"
                      ? "Ask anything, or bring your reference material"
                      : tool.id === "documents"
                        ? "Tell Vyoma what to extract from your document"
                        : tool.id === "code"
                          ? "Describe a change, paste code, or share an error"
                          : "Tell Vyoma how to work with your recording"
                  }
                  toolbar={
                    <PromptBoxAction
                      aria-label="Save draft"
                      title="Save draft"
                      disabled={busy || (!draft.trim() && !files.length)}
                      onClick={() => {
                        void save();
                      }}
                    >
                      <Save size={16} strokeWidth={1.65} aria-hidden="true" />
                      <span className="hidden sm:inline">Save draft</span>
                    </PromptBoxAction>
                  }
                />
                <p className="workspace-composer-caption">
                  {tool.id === "chat"
                    ? "Think with AI. Review what it gives you."
                    : "Review extracted information and generated work before using it."}
                </p>
              </div>
              <input
                ref={fileInput}
                type="file"
                multiple
                hidden
                accept={
                  tool.id === "voice"
                    ? ".mp3,.wav,.m4a,.ogg,.webm"
                    : tool.id === "code"
                      ? ".txt,.md,.js,.jsx,.ts,.tsx,.py,.json,.css,.html,.log"
                      : ".pdf,.png,.jpg,.jpeg,.webp,.txt,.md"
                }
                onChange={(event) => {
                  if (event.target.files) void chooseFiles(event.target.files);
                  event.target.value = "";
                }}
              />
              {audioUrl && (
                <audio className="workspace-audio" controls src={audioUrl}>
                  Your browser does not support audio playback.
                </audio>
              )}
              {message && (
                <p role="status" className="workspace-status">
                  {message}
                </p>
              )}
              {connection && (
                <div className="workspace-connection-note" role="status">
                  <strong>Your request is ready.</strong>
                  <p>
                    {tool.name} needs a connected processing service to run this
                    task. Your request is saved; file contents stay on this
                    device and will need to be reattached when you return.
                  </p>
                  <Link href="/dashboard/history">View saved work</Link>
                </div>
              )}
              {tool.id === "chat" && (
                <div className="workspace-prompt-grid">
                  {PROMPTS.chat.map((prompt) => (
                    <button
                      key={prompt[0]}
                      onClick={() => selectPrompt(prompt)}
                    >
                      <WorkspaceIcon name={prompt[0]} large />
                      <strong>{prompt[0]}</strong>
                      <span>{prompt[1]}</span>
                    </button>
                  ))}
                </div>
              )}
              {tool.id === "documents" && (
                <section className="workspace-samples">
                  <div className="workspace-section-heading">
                    <h2>Bring your source material</h2>
                    <span>Document workflows</span>
                  </div>
                  <div className="workspace-sample-grid">
                    {[
                      "Research notes",
                      "Multilingual record",
                      "Tabular document",
                    ].map((label, index) => (
                      <button
                        key={label}
                        onClick={() => {
                          setDraft(
                            `Read the ${label.toLowerCase()} I attach and organise its information for review.`,
                          );
                          fileInput.current?.click();
                        }}
                      >
                        <div className="workspace-sample-art">
                          <Image
                            src={`/images/research/${["clouds-halftone-wide", "clouds-blue-horizon", "clouds-halftone-portrait"][index]}.webp`}
                            alt=""
                            fill
                            sizes="(max-width: 767px) 88px, 300px"
                            className="workspace-art-image"
                          />
                        </div>
                        <strong>{label}</strong>
                        <span>Choose your own document to begin</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {page === "history" && (
            <div className="workspace-history">
              <div className="workspace-section-heading">
                <div>
                  <p className="workspace-kicker">Your workspace</p>
                  <h1>Your work</h1>
                  <p>Saved requests, conversations, and task drafts.</p>
                </div>
                <Link href="/dashboard/chat" className="workspace-primary">
                  New conversation
                </Link>
              </div>
              <div className="workspace-history-controls">
                <label>
                  <span className="sr-only">Search saved work</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search your work"
                  />
                </label>
                <label>
                  <span className="sr-only">Filter by tool</span>
                  <select
                    value={historyFilter}
                    onChange={(event) => setHistoryFilter(event.target.value)}
                  >
                    <option value="all">All tools</option>
                    {WORKSPACE_TOOLS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {filteredWork.length ? (
                <div className="workspace-work-list">
                  {filteredWork.map((item) => (
                    <div key={item.id}>
                      <WorkspaceIcon name={item.tool} />
                      <Link href={`/dashboard/${item.tool}?work=${item.id}`}>
                        <strong>{item.title}</strong>
                        <small>
                          {
                            WORKSPACE_TOOLS.find((t) => t.id === item.tool)
                              ?.name
                          }{" "}
                          ·{" "}
                          {new Date(item.updatedAt).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short" },
                          )}
                        </small>
                      </Link>
                      <button
                        className="workspace-quiet"
                        onClick={() => {
                          if (window.confirm(`Delete “${item.title}”?`))
                            void remove(item);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="workspace-empty-inline">
                  <p>
                    {search || historyFilter !== "all"
                      ? "No work matches these filters."
                      : "A clean slate."}
                  </p>
                  <span>Your saved work will appear here.</span>
                </div>
              )}
              {message && (
                <p role="status" className="workspace-status">
                  {message}
                </p>
              )}
            </div>
          )}

          {page === "settings" && (
            <div className="workspace-settings">
              <p className="workspace-kicker">Your workspace</p>
              <h1>Settings</h1>
              <section>
                <h2>Profile</h2>
                <div className="workspace-profile-photo">
                  <div className="workspace-profile-preview">
                    {avatar ? (
                      <Image
                        src={avatar}
                        alt="Your profile photo"
                        width={72}
                        height={72}
                        unoptimized
                        className="workspace-avatar-image"
                      />
                    ) : (
                      <span aria-label="No profile photo">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="workspace-photo-actions">
                      <button
                        type="button"
                        className="workspace-outline"
                        disabled={avatarBusy}
                        onClick={() => photoInput.current?.click()}
                      >
                        {avatarBusy
                          ? "Updating…"
                          : avatar
                            ? "Change photo"
                            : "Upload photo"}
                      </button>
                      {avatar && (
                        <button
                          type="button"
                          className="workspace-quiet"
                          disabled={avatarBusy}
                          onClick={() => changeAvatar(null)}
                        >
                          Remove photo
                        </button>
                      )}
                    </div>
                    <p>
                      JPG, PNG, or WebP, up to 5 MB. Saved as a square WebP.
                    </p>
                    <input
                      ref={photoInput}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      aria-label="Profile photo"
                      hidden
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) void changeAvatar(file);
                      }}
                    />
                  </div>
                </div>
                {avatarMessage && (
                  <p role="status" className="workspace-status">
                    {avatarMessage}
                  </p>
                )}
                <form
                  onSubmit={async (event) => {
                    event.preventDefault();
                    try {
                      await api({ action: "profile", name });
                      setMessage(
                        "Profile updated. Your new name will appear when you navigate.",
                      );
                    } catch (issue) {
                      setMessage(
                        issue instanceof Error
                          ? issue.message
                          : "Could not update.",
                      );
                    }
                  }}
                >
                  <label>
                    Full name
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      minLength={2}
                      maxLength={80}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      value={user.email}
                      aria-label="Email address"
                      readOnly
                    />
                    <small>Your email identifies this local account.</small>
                  </label>
                  <button className="workspace-primary">Save profile</button>
                </form>
              </section>
              <section>
                <h2>Appearance</h2>
                <p>Choose how your workspace looks.</p>
                <div className="workspace-theme-options">
                  {["light", "dark", "system"].map((value) => (
                    <button
                      key={value}
                      className={theme === value ? "is-selected" : ""}
                      aria-pressed={theme === value}
                      onClick={() => setTheme(value)}
                    >
                      {value.charAt(0).toUpperCase() + value.slice(1)}
                    </button>
                  ))}
                </div>
              </section>
              <section>
                <h2>About this workspace</h2>
                <p>
                  Accounts and saved requests are stored on this local server.
                  AI processing services are not connected. Selected files stay
                  on your device; their contents are not saved with drafts.
                </p>
                <button
                  className="workspace-outline"
                  onClick={() => {
                    setWelcomeStep(0);
                    welcomeDialog.current?.showModal();
                  }}
                >
                  Show workspace tour
                </button>
              </section>
              <section>
                <h2>Account</h2>
                <p>Log out of your workspace on this device.</p>
                <button
                  type="button"
                  className="workspace-outline"
                  onClick={signOut}
                  disabled={signingOut}
                >
                  <LogOut size={16} aria-hidden="true" />
                  {signingOut ? "Logging out…" : "Log out"}
                </button>
              </section>
              {message && (
                <p role="status" className="workspace-status">
                  {message}
                </p>
              )}
            </div>
          )}
        </main>
      </div>

      <dialog
        ref={searchDialog}
        className="workspace-dialog workspace-search-dialog"
      >
        <div className="workspace-dialog-heading">
          <h2>Search your work</h2>
          <button
            onClick={() => searchDialog.current?.close()}
            aria-label="Close search"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <label className="sr-only" htmlFor="workspace-global-search">
          Search saved requests
        </label>
        <input
          id="workspace-global-search"
          autoFocus
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by title or request"
        />
        <div className="workspace-search-results">
          {items
            .filter((item) =>
              `${item.title} ${item.content}`
                .toLowerCase()
                .includes(search.toLowerCase()),
            )
            .slice(0, 12)
            .map((item) => (
              <Link
                key={item.id}
                href={`/dashboard/${item.tool}?work=${item.id}`}
                onClick={() => searchDialog.current?.close()}
              >
                <WorkspaceIcon name={item.tool} />
                <span>
                  {item.title}
                  <small>
                    {WORKSPACE_TOOLS.find((t) => t.id === item.tool)?.name}
                  </small>
                </span>
              </Link>
            ))}
          {!items.some((item) =>
            `${item.title} ${item.content}`
              .toLowerCase()
              .includes(search.toLowerCase()),
          ) && <p>No saved work found.</p>}
        </div>
      </dialog>
      <dialog ref={mobileDialog} className="workspace-mobile-dialog">
        <button
          className="workspace-mobile-close"
          onClick={() => mobileDialog.current?.close()}
        >
          Close menu
        </button>
        {sidebarContent}
      </dialog>
      <dialog
        ref={welcomeDialog}
        className="workspace-dialog workspace-welcome-dialog"
        onCancel={finishWelcome}
      >
        <div className="workspace-onboarding-art">
          <Image
            src="/images/workspace-banner-mosaic.webp"
            alt="Blue floral artwork rendered in a fine mosaic of rounded tiles."
            fill
            sizes="(max-width: 767px) calc(100vw - 48px), 360px"
            className="workspace-tour-image"
          />
        </div>
        <div className="workspace-onboarding-copy">
          <button className="workspace-tour-skip" onClick={finishWelcome}>
            Skip tour
          </button>
          <p className="workspace-kicker">Welcome to Vyoma</p>
          <h2>
            {
              [
                "A place for your work.",
                "The right tool for the task.",
                "Pick up where you left off.",
              ][welcomeStep]
            }
          </h2>
          <p>
            {
              [
                "Move between research, documents, code, and speech without losing your place.",
                "Use AI for ideas, OCR for records, Code for development tasks, and Voice for speech.",
                "Save your requests and find them in History. Processing services can be connected separately.",
              ][welcomeStep]
            }
          </p>
          <ul>
            <li>One workspace for four focused tools</li>
            <li>Your drafts, saved to your account</li>
          </ul>
          <div className="workspace-onboarding-bottom">
            <span>{welcomeStep + 1} of 3</span>
            <button
              className="workspace-primary"
              onClick={() =>
                welcomeStep === 2
                  ? finishWelcome()
                  : setWelcomeStep(welcomeStep + 1)
              }
            >
              {welcomeStep === 2 ? "Get started" : "Next"}
            </button>
          </div>
        </div>
      </dialog>
      <dialog ref={feedbackDialog} className="workspace-dialog">
        <div className="workspace-dialog-heading">
          <h2>Share feedback</h2>
          <button
            onClick={() => feedbackDialog.current?.close()}
            aria-label="Close feedback"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p>Tell us what would make your workspace better.</p>
        <form
          className="workspace-feedback-form"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const body = new FormData(event.currentTarget).get("feedback");
            window.location.href = `mailto:hello@vyomalabs.ai?subject=${encodeURIComponent(`Workspace feedback | ${title}`)}&body=${encodeURIComponent(String(body))}`;
          }}
        >
          <label>
            Your feedback
            <textarea
              name="feedback"
              required
              maxLength={3000}
              placeholder="What worked? What could be better?"
            />
          </label>
          <button className="workspace-primary">Open email draft</button>
          <small>
            This opens your email application so you can review and send.
          </small>
        </form>
      </dialog>
    </div>
  );
}
