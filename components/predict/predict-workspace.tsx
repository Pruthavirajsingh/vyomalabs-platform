"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  FileText,
  FlaskConical,
  GitCompareArrows,
  Play,
  Plus,
  Trash2,
} from "lucide-react";
import { SpecialistWorkspaceView } from "@/components/workspace/specialist-workspace-view";
import { VyomaProductIcon } from "@/components/icons/vyoma-product-icon";
import { StudyBuilder, emptyStudy } from "./study-builder";
import { StudyResults } from "./study-results";
import type { Study, StudyInput, StudySummary } from "@/lib/predict/types";
import type { SavedWork, WorkspaceUser } from "@/lib/workspace";
type Configuration = {
  available: boolean;
  maxCalls: number;
  reactionModel: string;
  embeddingModel: string;
};
export function PredictWorkspace({
  user,
  initialStudies,
  configuration,
  initialCredits,
}: {
  user: WorkspaceUser;
  initialStudies: StudySummary[];
  configuration: Configuration;
  initialCredits: number;
}) {
  const [credits, setCredits] = useState(initialCredits);
  const [creditGate, setCreditGate] = useState(false);
  const creditDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (creditGate) creditDialog.current?.showModal();
    else creditDialog.current?.close();
  }, [creditGate]);
  const [view, setView] = useState<"home" | "editor" | "projects">("home"),
    [list, setList] = useState(initialStudies),
    [selected, setSelected] = useState<Study>(),
    [draft, setDraft] = useState<StudyInput>(emptyStudy),
    [editingId, setEditingId] = useState<string>(),
    [step, setStep] = useState(0),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [search, setSearch] = useState(""),
    [dirty, setDirty] = useState(false),
    [confirmLive, setConfirmLive] = useState(false),
    [pendingDelete, setPendingDelete] = useState<string>();
  const loaded = useRef(false);
  const refresh = async () => {
    const r = await fetch("/api/predict/studies", { cache: "no-store" });
    if (r.ok) {
      const data = await r.json();
      setList(data.studies);
      setCredits(data.studyCredits);
    }
  };
  const url = (id?: string) =>
    window.history.replaceState(
      null,
      "",
      `/dashboard/predict${id ? `?study=${id}` : ""}`,
    );
  async function open(id: string) {
    setMessage("");
    setBusy(true);
    try {
      const r = await fetch(`/api/predict/studies/${id}`, {
        cache: "no-store",
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setSelected(data.study);
      setConfirmLive(false);
      setView("projects");
      url(id);
    } catch (issue) {
      setMessage(
        issue instanceof Error ? issue.message : "Could not open study.",
      );
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      const id = new URLSearchParams(window.location.search).get("study");
      if (id) void open(id);
    }
  }, []);
  useEffect(() => {
    if (selected?.status !== "running") return;
    let cancelled = false;
    const timer = setInterval(async () => {
      try {
        const r = await fetch(`/api/predict/studies/${selected.id}`, {
          cache: "no-store",
        });
        if (!r.ok)
          throw new Error(
            "Could not check the run. Reopen the study to refresh.",
          );
        const data = await r.json();
        if (!cancelled) {
          setSelected(data.study);
          if (data.study.status !== "running") void refresh();
        }
      } catch (issue) {
        if (!cancelled)
          setMessage(
            issue instanceof Error
              ? issue.message
              : "Could not refresh the run.",
          );
      }
    }, 1200);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [selected?.id, selected?.status]);
  const mayLeave = () =>
    !dirty || window.confirm("Discard the unsaved study setup?");
  function newStudy(task?: string) {
    if (!mayLeave()) return;
    setMessage("");
    if (task === "Human benchmark") {
      setView("projects");
      setSelected(undefined);
      url();
      setMessage(
        "Open a completed study, then choose Human benchmark to compare real ratings.",
      );
      return;
    }
    const next = emptyStudy();
    if (task === "A/B comparison")
      next.concepts.push({ ...next.concepts[0], id: "concept-b" });
    setDraft(next);
    setEditingId(undefined);
    setSelected(undefined);
    setStep(0);
    setView("editor");
    setDirty(false);
    url();
  }
  function example() {
    if (!mayLeave()) return;
    const value = emptyStudy();
    value.name = "Makhana pack comparison · demo";
    value.concepts = [
      {
        id: "concept-a",
        name: "Peri-peri makhana trial pack",
        price: 49,
        packSize: 35,
        unit: "g",
        description:
          "Roasted makhana in a resealable pouch. Peri-peri flavour, positioned as a convenient savoury snack. Claims are supplied for concept testing, not independently verified.",
      },
      {
        id: "concept-b",
        name: "Peri-peri makhana family pack",
        price: 129,
        packSize: 100,
        unit: "g",
        description:
          "The same savoury snack in a larger resealable pouch, positioned for sharing at home.",
      },
    ];
    setDraft(value);
    setSelected(undefined);
    setEditingId(undefined);
    setStep(0);
    setView("editor");
    setDirty(false);
    setMessage(
      "Example concepts loaded in Demo mode. Review the setup, save, then run the illustrative study.",
    );
    url();
  }
  function navigate(next: "home" | "editor" | "projects") {
    if (next === "editor") {
      newStudy();
      return;
    }
    if (view === "editor" && !mayLeave()) return;
    setView(next);
    setSelected(undefined);
    setDirty(false);
    setMessage("");
    url();
  }
  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(
        editingId
          ? `/api/predict/studies/${editingId}`
          : "/api/predict/studies",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            editingId ? { action: "update", input: draft } : draft,
          ),
        },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setSelected(data.study);
      setView("projects");
      setDirty(false);
      setConfirmLive(false);
      url(data.study.id);
      await refresh();
    } catch (issue) {
      setMessage(
        issue instanceof Error ? issue.message : "Could not save study.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function run() {
    if (!selected) return;
    if (
      selected.input.mode === "live" &&
      credits === 0 &&
      !configuration.available
    ) {
      setCreditGate(true);
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/predict/studies/${selected.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run", confirmLive }),
      });
      const data = await response.json();
      if (data.code === "NO_STUDY_CREDITS") {
        setCreditGate(true);
        return;
      }
      if (!response.ok) throw new Error(data.error);
      setSelected(data.study);
      await refresh();
    } catch (issue) {
      setMessage(
        issue instanceof Error ? issue.message : "Could not start the run.",
      );
    } finally {
      setBusy(false);
    }
  }
  function edit(duplicate = false) {
    if (!selected) return;
    setDraft({
      ...selected.input,
      name: duplicate
        ? `${selected.input.name.slice(0, 80)} (copy)`
        : selected.input.name,
      concepts: selected.input.concepts.map((c) => ({ ...c })),
      anchors: [...selected.input.anchors],
    });
    setEditingId(duplicate ? undefined : selected.id);
    setSelected(undefined);
    setStep(0);
    setView("editor");
    setDirty(false);
    setMessage("");
    url();
  }
  async function remove(id: string) {
    setBusy(true);
    setMessage("");
    try {
      const r = await fetch(`/api/predict/studies/${id}`, { method: "DELETE" });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      if (selected?.id === id) {
        setSelected(undefined);
        url();
      }
      setPendingDelete(undefined);
      await refresh();
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Could not delete.");
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    if (!mayLeave()) return;
    try {
      const r = await fetch("/api/workspace/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
      if (!r.ok) throw new Error();
      window.location.assign("/auth/login");
    } catch {
      setMessage("Could not sign out. Please try again.");
    }
  }
  const status = (s: StudySummary) =>
    s.status === "completed"
      ? "Results ready"
      : s.status === "running"
        ? `${s.progress} / ${s.total} reactions`
        : s.status === "failed"
          ? "Run needs attention"
          : "Draft";
  const studyList = (rows: StudySummary[]) => (
    <div className="workspace-work-list predict-study-list">
      {rows.map((item) => (
        <div key={item.id}>
          <VyomaProductIcon name="predict" size={25} />
          <button
            className="specialist-recent-open"
            onClick={() => open(item.id)}
          >
            <strong>{item.name}</strong>
            <small>
              {item.conceptCount} concept(s) · {item.sampleSize} draws each ·{" "}
              {item.mode === "demo" ? "Demo" : "Live synthetic"} ·{" "}
              {status(item)}
            </small>
          </button>
          <ArrowUpRight size={16} />
        </div>
      ))}
    </div>
  );
  const mainContent = (
    <>
      {view === "home" && (
        <div className="workspace-overview">
          <div className="workspace-welcome-heading">
            <p className="workspace-kicker">Your consumer lab</p>
            <p className="predict-small">
              {credits} study credits ·{" "}
              <a href="/predict/pricing">Pricing & pilot access</a> ·{" "}
              <a href="/predict/demo">Public demo</a>
            </p>
            <h1>Good to have you here, {user.name.split(" ")[0]}.</h1>
            <p>Explore a product concept before you commit to the launch.</p>
          </div>
          <section className="workspace-feature">
            <div>
              <p className="workspace-kicker">Vyoma Predict</p>
              <h2>
                From a product idea
                <br />
                to a better question.
              </h2>
              <p>
                Examine purchase intent, compare concepts, and understand
                synthetic reactions in an Indian shopping context.
              </p>
              <button className="workspace-primary" onClick={() => newStudy()}>
                Create a study
              </button>
            </div>
            <div className="workspace-feature-art">
              <Image
                src="/images/workspace-banner-mosaic.webp"
                alt="Blue floral mosaic artwork."
                fill
                sizes="(max-width: 900px) 0px, 40vw"
                className="workspace-art-image"
              />
            </div>
          </section>
          <section>
            <div className="workspace-section-heading">
              <h2>Start working</h2>
              <span>Concepts · Panels · Evidence</span>
            </div>
            <div className="workspace-tool-grid specialist-workflow-grid">
              {[
                {
                  title: "Test a concept",
                  copy: "Review a product, its price, and its purchase context.",
                  Icon: FlaskConical,
                  action: () => newStudy(),
                },
                {
                  title: "Compare concepts",
                  copy: "Place up to three variants in the same panel and channel.",
                  Icon: GitCompareArrows,
                  action: () => newStudy("A/B comparison"),
                },
                {
                  title: "Explore a demo study",
                  copy: "Walk through the full flow without sending any model requests.",
                  Icon: FileText,
                  action: example,
                },
              ].map((item) => (
                <button
                  className="workspace-tool-card"
                  key={item.title}
                  onClick={item.action}
                >
                  <span className="workspace-icon is-large">
                    <item.Icon size={25} strokeWidth={1.65} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <span>Open workspace</span>
                </button>
              ))}
            </div>
          </section>
          <section>
            <div className="workspace-section-heading">
              <h2>Recent studies</h2>
              <button
                className="workspace-quiet"
                onClick={() => navigate("projects")}
              >
                View all studies
              </button>
            </div>
            {list.length ? (
              studyList(list.slice(0, 3))
            ) : (
              <div className="workspace-empty-inline">
                <p>Your first study starts here.</p>
                <span>
                  Saved concepts and study results will appear in this space.
                </span>
              </div>
            )}
          </section>
        </div>
      )}
      {view === "editor" && (
        <StudyBuilder
          value={draft}
          onChange={(value) => {
            setDraft(value);
            setDirty(true);
          }}
          onSave={() => void save()}
          busy={busy}
          configuration={configuration}
          step={step}
          setStep={setStep}
        />
      )}
      {view === "projects" && !selected && (
        <div className="workspace-tool-page">
          <div className="workspace-section-heading">
            <div className="workspace-tool-heading">
              <p className="workspace-kicker">Vyoma Predict</p>
              <h1>Your studies</h1>
              <p>Concept tests, comparisons, and their recorded results.</p>
            </div>
            <button className="workspace-primary" onClick={() => newStudy()}>
              <Plus size={16} />
              New study
            </button>
          </div>
          <label className="specialist-search">
            <span className="sr-only">Search studies</span>
            <input
              placeholder="Search studies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          {list.filter((s) =>
            s.name.toLowerCase().includes(search.toLowerCase()),
          ).length ? (
            studyList(
              list.filter((s) =>
                s.name.toLowerCase().includes(search.toLowerCase()),
              ),
            )
          ) : (
            <div className="workspace-empty-inline">
              <p>No studies found.</p>
              <span>Create a study or try another search.</span>
            </div>
          )}
        </div>
      )}
      {view === "projects" && selected && (
        <div className="predict-study-detail">
          <div className="predict-detail-actions">
            <button
              className="workspace-quiet"
              onClick={() => {
                setSelected(undefined);
                url();
              }}
            >
              <ArrowLeft size={15} />
              All studies
            </button>
            <div>
              <button
                className="workspace-outline"
                disabled={busy || selected.status === "running"}
                onClick={() => edit(true)}
              >
                <Copy size={15} />
                Duplicate
              </button>
              {selected.status !== "running" &&
                (pendingDelete === selected.id ? (
                  <>
                    <button
                      className="workspace-outline"
                      onClick={() => remove(selected.id)}
                    >
                      Confirm delete
                    </button>
                    <button
                      className="workspace-quiet"
                      onClick={() => setPendingDelete(undefined)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    className="workspace-quiet"
                    aria-label="Delete study"
                    onClick={() => setPendingDelete(selected.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                ))}
            </div>
          </div>
          {selected.status === "completed" && selected.result ? (
            <StudyResults
              key={selected.id + selected.updatedAt}
              study={selected}
            />
          ) : (
            <div className="workspace-tool-page">
              <div className="workspace-tool-heading">
                <p className="workspace-kicker">
                  {selected.input.mode === "demo"
                    ? "Demo study"
                    : "Live synthetic study"}
                </p>
                <h1>{selected.input.name}</h1>
                <p>
                  {selected.input.concepts.map((c) => c.name).join(" vs. ")}
                </p>
              </div>
              <section className="predict-panel">
                <h2>
                  {selected.status === "running"
                    ? "Building the response distributions."
                    : selected.status === "failed"
                      ? "This run needs attention."
                      : "Your study is ready to review."}
                </h2>
                <p className="predict-supporting">
                  {selected.input.sampleSize} response draws per concept ·{" "}
                  {selected.total} reactions · {selected.input.channel}
                </p>
                {selected.status === "running" ? (
                  <>
                    <progress
                      value={selected.progress}
                      max={selected.total}
                      aria-label="Study run progress"
                    />
                    <p className="predict-small">
                      {selected.progress} / {selected.total} reactions
                      completed. You can leave this page and reopen the study.
                    </p>
                  </>
                ) : (
                  <>
                    {selected.error && (
                      <p role="alert" className="predict-inline-note">
                        {selected.error}
                      </p>
                    )}
                    <p className="predict-inline-note">
                      {selected.input.mode === "demo"
                        ? "Demo mode uses illustrative fixture reactions and similarity scores. It makes no model calls and does not predict real consumer behaviour."
                        : "Live mode sends the concept, optional packaging image, and fictional seed context to OpenAI for reactions and embeddings. It can incur provider charges and is not human-validated."}
                    </p>
                    <dl className="predict-review">
                      <div>
                        <dt>Mapping</dt>
                        <dd>
                          {selected.input.mapping === "paper"
                            ? "Paper-style SSR"
                            : "Softmax variant"}{" "}
                          · T = {selected.input.temperature}
                        </dd>
                      </div>
                      <div>
                        <dt>Panel coverage</dt>
                        <dd>
                          {selected.input.tiers.join(", ")} · NCCS{" "}
                          {selected.input.nccs.join(", ")}
                        </dd>
                      </div>
                      <div>
                        <dt>Human calibration</dt>
                        <dd>Not established</dd>
                      </div>
                    </dl>
                    {selected.input.mode === "live" && (
                      <label className="predict-live-confirm">
                        <input
                          type="checkbox"
                          checked={confirmLive}
                          onChange={(e) => setConfirmLive(e.target.checked)}
                        />
                        I am authorised to send these concept materials to the
                        configured provider and understand this run can incur
                        API charges.
                      </label>
                    )}
                    <div className="predict-inline-actions">
                      <button
                        className="workspace-primary"
                        disabled={
                          busy ||
                          (selected.input.mode === "live" &&
                            credits > 0 &&
                            (!configuration.available ||
                              !confirmLive ||
                              selected.total > configuration.maxCalls))
                        }
                        onClick={() => void run()}
                      >
                        <Play size={15} />
                        {busy
                          ? "Starting…"
                          : selected.input.mode === "demo"
                            ? "Run demo study"
                            : "Run live study"}
                      </button>
                      <button
                        className="workspace-outline"
                        disabled={busy}
                        onClick={() => edit()}
                      >
                        Edit setup
                      </button>
                    </div>
                  </>
                )}
              </section>
            </div>
          )}
        </div>
      )}
    </>
  );
  const proxyItems: SavedWork[] = list.map((s) => ({
    id: s.id,
    tool: "predict",
    title: s.name,
    content: "",
    updatedAt: s.updatedAt,
  }));
  return (
    <>
      <dialog
        ref={creditDialog}
        onCancel={() => setCreditGate(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setCreditGate(false);
        }}
        aria-labelledby="credit-title"
        className="predict-credit-dialog"
      >
        <h2 id="credit-title">Activate your next study.</h2>
        <p>
          You have {credits} study credits. Request an onboarding call or an
          invoice to activate live studies. Demo studies remain free.
        </p>
        <a className="workspace-primary" href="/predict/pricing#pilot">
          Request access / Book a pilot
        </a>
        <button
          autoFocus
          className="workspace-outline"
          onClick={() => setCreditGate(false)}
        >
          Back to study
        </button>
      </dialog>
      <SpecialistWorkspaceView
        id="predict"
        user={user}
        items={proxyItems}
        view={view}
        setView={navigate}
        newProject={newStudy}
        open={(item) => {
          if (mayLeave()) void open(item.id);
        }}
        remove={(item) => remove(item.id)}
        logout={logout}
        titleOf={(item) => item.title}
        search={search}
        setSearch={setSearch}
        message={message}
        busy={busy}
        pendingDelete={pendingDelete}
        setPendingDelete={setPendingDelete}
        editor={null}
        mode={draft.concepts.length > 1 ? "A/B comparison" : "Concept test"}
        mainContent={mainContent}
        breadcrumb={
          view === "editor"
            ? "Study setup"
            : view === "projects" && selected
              ? "Study"
              : "Home"
        }
      />
    </>
  );
}
