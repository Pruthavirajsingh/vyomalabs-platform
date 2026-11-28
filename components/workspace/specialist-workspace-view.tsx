"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTheme } from "next-themes";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronUp,
  FileText,
  History,
  House,
  LayoutGrid,
  LogOut,
  MessageSquareText,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Settings2,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import {
  getSpecialistDashboard,
  type SpecialistId,
} from "@/lib/dashboard-catalog";
import type { SavedWork, WorkspaceUser } from "@/lib/workspace";
import { VyomaProductIcon } from "@/components/icons/vyoma-product-icon";
import { WorkspaceAnnouncement } from "./workspace-promotions";

const TASK_COPY: Record<SpecialistId, readonly string[]> = {
  scraper: [
    "Define the fields and source pages.",
    "Bring sources together around a question.",
    "Set the scope of changes to track.",
  ],
  sentinel: [
    "Define adversarial inputs and boundaries.",
    "Review permissions and expected tool behaviour.",
    "Identify sensitive information to protect.",
  ],
  predict: [
    "Define the series, frequency, and horizon.",
    "Record assumptions for alternative outcomes.",
    "Set a historical evaluation window.",
  ],
  "indic-lm": [
    "Specify the instructions and target task.",
    "Define the domain, language, and data.",
    "Set the criteria for model comparison.",
  ],
  geo: [
    "Define the area and dates to compare.",
    "Specify the imagery and land-use classes.",
    "Identify features and review criteria.",
  ],
};
type View = "home" | "editor" | "projects";
type Props = {
  id: SpecialistId;
  user: WorkspaceUser;
  items: SavedWork[];
  view: View;
  setView: (view: View) => void;
  newProject: (mode?: string) => void;
  open: (item: SavedWork) => void;
  remove: (item: SavedWork) => Promise<void>;
  logout: () => Promise<void>;
  titleOf: (item: SavedWork) => string;
  search: string;
  setSearch: (value: string) => void;
  message: string;
  busy: boolean;
  pendingDelete?: string;
  setPendingDelete: (value: string | undefined) => void;
  mainContent?: ReactNode;
  breadcrumb?: string;
  editor: ReactNode;
  mode: string;
};

export function SpecialistWorkspaceView(props: Props) {
  const {
    id,
    user,
    items,
    view,
    setView,
    newProject,
    open,
    remove,
    logout,
    titleOf,
    search,
    setSearch,
    message,
    busy,
    pendingDelete,
    setPendingDelete,
    editor,
    mode,
  } = props;
  const config = getSpecialistDashboard(id)!;
  const [collapsed, setCollapsed] = useState(false);
  const mobile = useRef<HTMLDialogElement>(null);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const feedback = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => {
    main.current?.scrollTo(0, 0);
  }, [view]);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchDialog.current?.showModal();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  const navigate = (destination: View) => {
    setView(destination);
    mobile.current?.close();
  };
  const start = (task?: string) => {
    newProject(task);
    mobile.current?.close();
  };
  const avatar = user.avatar ? (
    <Image
      src={user.avatar}
      alt=""
      width={30}
      height={30}
      unoptimized
      className="workspace-avatar-image"
    />
  ) : (
    user.name.charAt(0).toUpperCase()
  );
  const sidebar = (
    <>
      <div className="workspace-sidebar-heading">
        <div>
          <h2>{config.name}</h2>
          <span>{config.category}</span>
        </div>
        <button
          className="workspace-quiet sidebar-collapse"
          aria-label="Collapse sidebar"
          onClick={() => setCollapsed(true)}
        >
          <PanelLeftClose size={17} />
        </button>
      </div>
      <button
        className="workspace-nav-item workspace-search-trigger"
        onClick={() => searchDialog.current?.showModal()}
      >
        <Search size={18} strokeWidth={1.65} />
        Search your work<kbd>Ctrl K</kbd>
      </button>
      <nav aria-label="Workspace navigation">
        <button
          className="workspace-nav-item is-selected"
          onClick={() => start()}
        >
          <Plus size={19} strokeWidth={1.65} />
          New {config.projectLabel}
        </button>
        <button
          className={`workspace-nav-item ${view === "home" ? "is-selected" : ""}`}
          onClick={() => navigate("home")}
        >
          <House size={18} strokeWidth={1.65} />
          Home
        </button>
        <button
          className={`workspace-nav-item ${view === "projects" ? "is-selected" : ""}`}
          onClick={() => navigate("projects")}
        >
          <History size={18} strokeWidth={1.65} />
          History
        </button>
        <div className="workspace-context-actions">
          <p className="workspace-nav-label">{config.category}</p>
          {config.modes.map((task, index) => (
            <button
              key={task}
              className={`workspace-nav-item ${view === "editor" && mode === task ? "is-selected" : ""}`}
              aria-pressed={view === "editor" && mode === task}
              onClick={() => start(task)}
            >
              <span className="workspace-icon">
                <FileText size={18} strokeWidth={1.65} />
              </span>
              {task}
            </button>
          ))}
        </div>
      </nav>
      {items.length > 0 && (
        <div className="workspace-recents">
          <p className="workspace-nav-label">Recent work</p>
          {items.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => {
                open(item);
                mobile.current?.close();
              }}
            >
              {titleOf(item)}
            </button>
          ))}
        </div>
      )}
      <div className="workspace-sidebar-bottom">
        <Link href="/dashboard/settings" className="workspace-nav-item">
          <Settings2 size={18} strokeWidth={1.65} />
          Settings
        </Link>
        <button
          className="workspace-nav-item"
          onClick={() => feedback.current?.showModal()}
        >
          <MessageSquareText size={18} strokeWidth={1.65} />
          Feedback
        </button>
        <Link href="/dashboard/choose" className="workspace-nav-item">
          <LayoutGrid size={18} strokeWidth={1.65} />
          All dashboards
        </Link>
        <Link href="/" className="workspace-nav-item">
          <ArrowLeft size={18} strokeWidth={1.65} />
          Back to website
        </Link>
        <details className="workspace-account">
          <summary>
            <span>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </span>
            <ChevronUp size={16} />
          </summary>
          <div>
            <Link href="/dashboard/settings">Account settings</Link>
            <button onClick={logout} disabled={busy}>
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </details>
      </div>
    </>
  );
  const results = items.filter((item) =>
    titleOf(item).toLowerCase().includes(search.toLowerCase()),
  );
  const openItem = (item: SavedWork) => {
    open(item);
    searchDialog.current?.close();
  };
  const recent = (
    <div className="workspace-work-list">
      {items.slice(0, 3).map((item) => (
        <div key={item.id}>
          <VyomaProductIcon name={id} size={23} />
          <button className="specialist-recent-open" onClick={() => open(item)}>
            <strong>{titleOf(item)}</strong>
            <small>
              {new Date(item.updatedAt).toLocaleDateString("en-IN")}
            </small>
          </button>
          <ArrowUpRight size={17} />
        </div>
      ))}
    </div>
  );
  return (
    <div
      className={`workspace-shell specialist-workspace ${collapsed ? "sidebar-is-collapsed" : ""}`}
    >
      <a href="#workspace-main" className="skip-link">
        Skip to workspace
      </a>
      <nav className="workspace-rail" aria-label={`${config.name} tools`}>
        <button
          type="button"
          className="workspace-rail-brand"
          aria-label={`${config.name} home`}
          onClick={() => navigate("home")}
        >
          <VyomaProductIcon name={id} size={23} />
        </button>
        <Link
          href="/dashboard/settings"
          className="workspace-rail-account"
          aria-label="Account settings"
        >
          {avatar}
        </Link>
      </nav>
      <aside className="workspace-sidebar">{sidebar}</aside>
      <div className="workspace-panel">
        <WorkspaceAnnouncement />
        <header className="workspace-topbar">
          <div>
            <button
              className="workspace-quiet mobile-menu-button"
              onClick={() => mobile.current?.showModal()}
            >
              Menu
            </button>
            {collapsed && (
              <button
                className="workspace-quiet sidebar-expand"
                aria-label="Expand sidebar"
                onClick={() => setCollapsed(false)}
              >
                <PanelLeftOpen size={17} />
              </button>
            )}
            <span>{config.name}</span>
            <span className="workspace-breadcrumb">/</span>
            <span className="workspace-topbar-muted">
              {props.breadcrumb ||
                (view === "home"
                  ? "Home"
                  : view === "projects"
                    ? "History"
                    : "Project brief")}
            </span>
          </div>
          <div className="workspace-topbar-actions">
            <button
              className="workspace-quiet"
              aria-label="Toggle colour theme"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              <Sun size={17} className="hidden dark:block" />
              <Moon size={17} className="dark:hidden" />
            </button>
            <button
              className="workspace-outline"
              onClick={() => feedback.current?.showModal()}
            >
              Feedback
            </button>
          </div>
        </header>
        <main
          ref={main}
          id="workspace-main"
          className="workspace-main"
          tabIndex={-1}
        >
          {props.mainContent ?? (
            <>
              {view === "home" && (
                <div className="workspace-overview">
                  <div className="workspace-welcome-heading">
                    <p className="workspace-kicker">Your workspace</p>
                    <h1>Good to have you here, {user.name.split(" ")[0]}.</h1>
                    <p>Choose a task and pick up where your work begins.</p>
                  </div>
                  <section className="workspace-feature">
                    <div>
                      <p className="workspace-kicker">{config.name}</p>
                      <h2>{config.heading}</h2>
                      <p>{config.description}</p>
                      <button
                        className="workspace-primary"
                        onClick={() => start()}
                      >
                        New {config.projectLabel}
                      </button>
                    </div>
                    <div className="workspace-feature-art">
                      <Image
                        src="/images/workspace-banner-mosaic.webp"
                        alt="Blue floral artwork in a fine mosaic pattern."
                        fill
                        sizes="(max-width: 900px) 0px, 40vw"
                        className="workspace-art-image"
                      />
                    </div>
                  </section>
                  <section>
                    <div className="workspace-section-heading">
                      <h2>Start working</h2>
                      <span>{config.name}</span>
                    </div>
                    <div className="workspace-tool-grid specialist-workflow-grid">
                      {config.modes.map((task, index) => (
                        <button
                          className="workspace-tool-card"
                          key={task}
                          onClick={() => start(task)}
                        >
                          <span className="workspace-icon is-large">
                            <VyomaProductIcon name={id} size={32} />
                          </span>
                          <h3>{task}</h3>
                          <p>{TASK_COPY[id][index]}</p>
                          <span>Open workspace</span>
                        </button>
                      ))}
                    </div>
                  </section>
                  <section>
                    <div className="workspace-section-heading">
                      <h2>Recent work</h2>
                      <button
                        className="workspace-quiet"
                        onClick={() => navigate("projects")}
                      >
                        View history
                      </button>
                    </div>
                    {items.length ? (
                      recent
                    ) : (
                      <div className="workspace-empty-inline">
                        <p>Your next project starts here.</p>
                        <span>
                          Saved {config.projectLabel} briefs will appear in this
                          space.
                        </span>
                      </div>
                    )}
                  </section>
                </div>
              )}
              {view === "editor" && (
                <div className="workspace-tool-page">
                  <div className="workspace-tool-heading">
                    <p className="workspace-kicker">{config.name}</p>
                    <h1>{mode}</h1>
                    <p>{config.description}</p>
                  </div>
                  {editor}
                  <p className="specialist-processing-note">{config.note}</p>
                </div>
              )}
              {view === "projects" && (
                <div className="workspace-tool-page">
                  <div className="workspace-section-heading">
                    <div className="workspace-tool-heading">
                      <p className="workspace-kicker">Your workspace</p>
                      <h1>Your work</h1>
                      <p>
                        Saved {config.projectLabel} projects and task drafts.
                      </p>
                    </div>
                    <button
                      className="workspace-primary"
                      onClick={() => start()}
                    >
                      New {config.projectLabel}
                    </button>
                  </div>
                  <label className="specialist-search">
                    <span className="sr-only">Search your work</span>
                    <input
                      placeholder="Search your work"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                    />
                  </label>
                  <div className="workspace-work-list">
                    {results.map((item) => (
                      <div key={item.id}>
                        <VyomaProductIcon name={id} size={23} />
                        <button
                          className="specialist-recent-open"
                          onClick={() => open(item)}
                        >
                          <strong>{titleOf(item)}</strong>
                          <small>
                            {new Date(item.updatedAt).toLocaleDateString(
                              "en-IN",
                            )}
                          </small>
                        </button>
                        {pendingDelete === item.id ? (
                          <div className="specialist-delete-confirm">
                            <button
                              disabled={busy}
                              onClick={() => remove(item)}
                            >
                              Delete
                            </button>
                            <button onClick={() => setPendingDelete(undefined)}>
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            className="workspace-quiet"
                            aria-label={`Delete ${titleOf(item)}`}
                            onClick={() => setPendingDelete(item.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {!results.length && (
                    <div className="workspace-empty-inline">
                      <p>No work matches these filters.</p>
                      <span>Your saved work will appear here.</span>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
          {message && (
            <p className="workspace-status" role="status">
              {message}
            </p>
          )}
        </main>
      </div>
      <dialog ref={mobile} className="workspace-dialog workspace-mobile-menu">
        <button
          className="workspace-mobile-close"
          onClick={() => mobile.current?.close()}
        >
          Close menu
        </button>
        {sidebar}
      </dialog>
      <dialog
        ref={searchDialog}
        className="workspace-dialog workspace-search-dialog"
      >
        <div className="workspace-dialog-heading">
          <h2>Search your work</h2>
          <button
            aria-label="Close search"
            onClick={() => searchDialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        <label className="sr-only" htmlFor="specialist-global-search">
          Search saved projects
        </label>
        <input
          id="specialist-global-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by project name"
        />
        <div className="workspace-search-results">
          {results.map((item) => (
            <button key={item.id} onClick={() => openItem(item)}>
              <strong>{titleOf(item)}</strong>
              <small>{config.name}</small>
            </button>
          ))}
          {!results.length && <p>No saved work found.</p>}
        </div>
      </dialog>
      <dialog ref={feedback} className="workspace-dialog">
        <div className="workspace-dialog-heading">
          <h2>Share feedback</h2>
          <button
            aria-label="Close feedback"
            onClick={() => feedback.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        <p>Tell us what would make your workspace better.</p>
        <form
          className="workspace-feedback-form"
          onSubmit={(event) => {
            event.preventDefault();
            const text = new FormData(event.currentTarget).get("feedback");
            window.location.href = `mailto:hello@vyomalabs.ai?subject=${encodeURIComponent(`Workspace feedback | ${config.name}`)}&body=${encodeURIComponent(String(text))}`;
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
