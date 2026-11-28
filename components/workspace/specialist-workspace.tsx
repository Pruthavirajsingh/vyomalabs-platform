"use client";
import { useState, type FormEvent } from "react";

import { Download } from "lucide-react";
import {
  getSpecialistDashboard,
  type SpecialistId,
} from "@/lib/dashboard-catalog";
import type { SavedWork, WorkspaceUser } from "@/lib/workspace";
import { SpecialistWorkspaceView } from "./specialist-workspace-view";

type Brief = { name: string; mode: string; fields: Record<string, string> };

export function SpecialistWorkspace({
  id,
  user,
  initialWork,
}: {
  id: SpecialistId;
  user: WorkspaceUser;
  initialWork: SavedWork[];
}) {
  const config = getSpecialistDashboard(id)!;
  const empty = (): Brief => ({ name: "", mode: config.modes[0], fields: {} });
  const [brief, setBrief] = useState<Brief>(empty);
  const [items, setItems] = useState(initialWork);
  const [activeId, setActiveId] = useState<string>();
  const [view, setView] = useState<"home" | "editor" | "projects">("home");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [dirty, setDirty] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<string>();
  const update = (next: Brief) => {
    setBrief(next);
    setDirty(true);
    setMessage("");
  };
  const mayLeave = () =>
    !dirty || window.confirm("Discard the unsaved changes in this brief?");
  function newProject(mode?: string) {
    if (!mayLeave()) return;
    setBrief({ ...empty(), mode: mode || config.modes[0] });
    setActiveId(undefined);
    setView("editor");
    setDirty(false);
    setMessage("");
  }
  function open(item: SavedWork) {
    if (!mayLeave()) return;
    try {
      const content = JSON.parse(item.content);
      if (
        !content ||
        typeof content.name !== "string" ||
        typeof content.mode !== "string" ||
        typeof content.fields !== "object" ||
        !content.fields
      )
        throw new Error();
      const fields: Record<string, string> = {};
      for (const field of config.fields)
        if (typeof content.fields[field.key] === "string")
          fields[field.key] = content.fields[field.key];
      setBrief({
        name: content.name,
        mode: config.modes.some((mode) => mode === content.mode)
          ? content.mode
          : config.modes[0],
        fields,
      });
      setActiveId(item.id);
      setView("editor");
      setDirty(false);
      setMessage("");
    } catch {
      setMessage("This brief could not be opened.");
    }
  }
  async function save(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/workspace/work", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: activeId,
          tool: id,
          content: JSON.stringify(brief),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save.");
      setItems((current) => [
        result.item,
        ...current.filter((item) => item.id !== result.item.id),
      ]);
      setActiveId(result.item.id);
      setDirty(false);
      setMessage(
        `Your ${config.projectLabel} brief is saved. No processing job has been started.`,
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }
  async function remove(item: SavedWork) {
    setBusy(true);
    try {
      const response = await fetch("/api/workspace/work", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id: item.id }),
      });
      if (!response.ok) throw new Error("Could not delete this brief.");
      setItems((current) => current.filter((record) => record.id !== item.id));
      if (activeId === item.id) {
        setBrief(empty());
        setActiveId(undefined);
        setDirty(false);
      }
      setPendingDelete(undefined);
      setMessage("Brief deleted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete.");
    } finally {
      setBusy(false);
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ product: config.name, ...brief }, null, 2)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${id}-brief.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function logout() {
    if (!mayLeave()) return;
    setBusy(true);
    try {
      const response = await fetch("/api/workspace/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
      if (!response.ok) throw new Error();
      window.location.assign("/auth/login");
    } catch {
      setMessage("Could not log out. Please try again.");
      setBusy(false);
    }
  }
  const titleOf = (item: SavedWork): string => {
    try {
      const value = JSON.parse(item.content).name;
      return typeof value === "string" && value ? value : "Untitled brief";
    } catch {
      return item.title;
    }
  };
  const editor = (
    <form className="specialist-form" onSubmit={save}>
      <label htmlFor="project-name">
        Project name
        <input
          id="project-name"
          value={brief.name}
          required
          maxLength={100}
          placeholder={`Name your ${config.projectLabel}`}
          onChange={(e) => update({ ...brief, name: e.target.value })}
        />
      </label>
      <fieldset>
        <legend>Workflow</legend>
        <div className="specialist-mode-options">
          {config.modes.map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={brief.mode === mode}
              onClick={() => update({ ...brief, mode })}
            >
              {mode}
            </button>
          ))}
        </div>
      </fieldset>
      {config.fields.map((field, index) => (
        <label key={field.key} htmlFor={`brief-${field.key}`}>
          {field.label}
          {field.multiline ? (
            <textarea
              id={`brief-${field.key}`}
              value={brief.fields[field.key] || ""}
              required={index === 0}
              rows={4}
              maxLength={6000}
              placeholder={field.placeholder}
              onChange={(e) =>
                update({
                  ...brief,
                  fields: {
                    ...brief.fields,
                    [field.key]: e.target.value,
                  },
                })
              }
            />
          ) : (
            <input
              id={`brief-${field.key}`}
              value={brief.fields[field.key] || ""}
              required={index === 0}
              maxLength={2000}
              placeholder={field.placeholder}
              onChange={(e) =>
                update({
                  ...brief,
                  fields: {
                    ...brief.fields,
                    [field.key]: e.target.value,
                  },
                })
              }
            />
          )}
        </label>
      ))}
      <div className="specialist-form-actions">
        <button className="workspace-primary" type="submit" disabled={busy}>
          {busy ? "Saving…" : config.action}
        </button>
        <button
          className="workspace-outline"
          type="button"
          onClick={download}
          disabled={!brief.name.trim()}
        >
          <Download size={15} />
          Export brief
        </button>
        {dirty && <span>Unsaved changes</span>}
      </div>
    </form>
  );
  return (
    <SpecialistWorkspaceView
      id={id}
      user={user}
      items={items}
      view={view}
      setView={setView}
      newProject={newProject}
      open={open}
      remove={remove}
      logout={logout}
      titleOf={titleOf}
      search={search}
      setSearch={setSearch}
      message={message}
      busy={busy}
      pendingDelete={pendingDelete}
      setPendingDelete={setPendingDelete}
      editor={editor}
      mode={brief.mode}
    />
  );
}
