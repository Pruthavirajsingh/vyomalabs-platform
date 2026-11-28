"use client";
import Image from "next/image";
import { Plus, Trash2, Upload, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import {
  ANCHORS,
  CATEGORIES,
  CHANNELS,
  LANGUAGES,
  type StudyInput,
  type Concept,
} from "@/lib/predict/types";
import { eligiblePersonas, PERSONAS } from "@/lib/predict/personas";

export const emptyStudy = (): StudyInput => ({
  language: "English",
  name: "",
  category: "Snacks & beverages",
  channel: "Quick commerce",
  concepts: [
    {
      id: "concept-a",
      name: "",
      price: 49,
      packSize: 35,
      unit: "g",
      description: "",
    },
  ],
  tiers: ["Tier 1", "Tier 2"],
  nccs: ["A", "B", "C"],
  age: "all",
  sampleSize: 50,
  mode: "demo",
  mapping: "paper",
  temperature: 1,
  anchors: [...ANCHORS],
});
type Configuration = {
  available: boolean;
  maxCalls: number;
  reactionModel: string;
  embeddingModel: string;
};
export function StudyBuilder({
  value,
  onChange,
  onSave,
  busy,
  configuration,
  step,
  setStep,
}: {
  value: StudyInput;
  onChange: (value: StudyInput) => void;
  onSave: () => void;
  busy: boolean;
  configuration: Configuration;
  step: number;
  setStep: (step: number) => void;
}) {
  const [uploading, setUploading] = useState<string>();
  const [error, setError] = useState("");
  const patch = (data: Partial<StudyInput>) => onChange({ ...value, ...data });
  const concept = (id: string, data: Partial<Concept>) =>
    patch({
      concepts: value.concepts.map((c) =>
        c.id === id ? { ...c, ...data } : c,
      ),
    });
  const panel = eligiblePersonas(value),
    calls = value.sampleSize * value.concepts.length;
  async function upload(id: string, file: File) {
    setError("");
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError("Choose a JPG, PNG, or WebP under 5 MB.");
      return;
    }
    setUploading(id);
    try {
      const response = await fetch("/api/predict/images", {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      concept(id, { image: result.image });
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Upload failed.");
    } finally {
      setUploading(undefined);
    }
  }
  function advance() {
    setError("");
    if (
      step === 0 &&
      (!value.name.trim() ||
        value.concepts.some(
          (c) =>
            !c.name.trim() ||
            !c.description.trim() ||
            c.price <= 0 ||
            c.packSize <= 0,
        ))
    ) {
      setError(
        "Name the study and complete the product details for each concept.",
      );
      return;
    }
    if (step === 1 && !panel.length) {
      setError("No seed profiles match these filters. Broaden the panel.");
      return;
    }
    setStep(step + 1);
  }
  return (
    <div className="predict-builder">
      <div className="workspace-tool-heading">
        <p className="workspace-kicker">Vyoma Predict</p>
        <h1>Set up your consumer study.</h1>
        <p>
          Define the concept, the purchase context, and the panel you want to
          examine.
        </p>
      </div>
      <ol className="predict-steps" aria-label="Study setup progress">
        {["Concepts", "Panel", "Method", "Review"].map((label, index) => (
          <li key={label} aria-current={step === index ? "step" : undefined}>
            <span>{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      {error && (
        <p role="alert" className="workspace-status">
          {error}
        </p>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          step === 3 ? onSave() : advance();
        }}
        className="predict-setup-form"
      >
        {step === 0 && (
          <>
            <div className="predict-panel">
              <label>
                Study name
                <input
                  value={value.name}
                  maxLength={100}
                  required
                  placeholder="e.g. Makhana pack and price study"
                  onChange={(e) => patch({ name: e.target.value })}
                />
              </label>
              <div className="predict-two-columns">
                <label>
                  Category
                  <select
                    value={value.category}
                    onChange={(e) =>
                      patch({
                        category: e.target.value as StudyInput["category"],
                      })
                    }
                  >
                    {CATEGORIES.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Purchase channel
                  <select
                    value={value.channel}
                    onChange={(e) =>
                      patch({
                        channel: e.target.value as StudyInput["channel"],
                      })
                    }
                  >
                    {CHANNELS.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
            {value.concepts.map((c, index) => (
              <section
                className="predict-panel"
                key={c.id}
                aria-label={`Concept ${index + 1}`}
              >
                <div className="workspace-section-heading">
                  <h2>Concept {String.fromCharCode(65 + index)}</h2>
                  {value.concepts.length > 1 && (
                    <button
                      type="button"
                      className="workspace-quiet"
                      aria-label={`Remove concept ${index + 1}`}
                      onClick={() =>
                        patch({
                          concepts: value.concepts.filter((v) => v.id !== c.id),
                        })
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                <div className="predict-concept-layout">
                  <div className="predict-packaging">
                    {c.image ? (
                      <>
                        <Image
                          src={c.image}
                          alt={`Packaging for ${c.name || "this concept"}`}
                          width={200}
                          height={200}
                          unoptimized
                        />
                        <button
                          className="workspace-quiet"
                          type="button"
                          onClick={() => concept(c.id, { image: undefined })}
                        >
                          Remove image
                        </button>
                      </>
                    ) : (
                      <label className="predict-image-upload">
                        <Upload size={22} />
                        <strong>
                          {uploading === c.id ? "Uploading…" : "Add packaging"}
                        </strong>
                        <span>JPG, PNG, WebP · 5 MB</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          disabled={!!uploading}
                          aria-label={`Upload packaging for concept ${index + 1}`}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) void upload(c.id, file);
                            e.target.value = "";
                          }}
                        />
                      </label>
                    )}
                  </div>
                  <div className="predict-concept-fields">
                    <label>
                      Product name
                      <input
                        value={c.name}
                        maxLength={100}
                        required
                        onChange={(e) =>
                          concept(c.id, { name: e.target.value })
                        }
                        placeholder="Product or variant name"
                      />
                    </label>
                    <div className="predict-price-pack">
                      <label>
                        Price (INR)
                        <input
                          type="number"
                          min="0.01"
                          max="1000000"
                          step="0.01"
                          required
                          value={c.price || ""}
                          onChange={(e) =>
                            concept(c.id, { price: Number(e.target.value) })
                          }
                        />
                      </label>
                      <label>
                        Pack size
                        <input
                          type="number"
                          min="0.01"
                          max="100000"
                          step="0.01"
                          required
                          value={c.packSize || ""}
                          onChange={(e) =>
                            concept(c.id, { packSize: Number(e.target.value) })
                          }
                        />
                      </label>
                      <label>
                        Unit
                        <select
                          value={c.unit}
                          onChange={(e) =>
                            concept(c.id, {
                              unit: e.target.value as Concept["unit"],
                            })
                          }
                        >
                          <option>g</option>
                          <option>ml</option>
                          <option>units</option>
                        </select>
                      </label>
                    </div>
                    <label>
                      Positioning, ingredients, and claims
                      <textarea
                        rows={3}
                        required
                        maxLength={4000}
                        value={c.description}
                        onChange={(e) =>
                          concept(c.id, { description: e.target.value })
                        }
                        placeholder="What is the product, what does it claim, and why might someone choose it?"
                      />
                    </label>
                    <p className="predict-small">
                      {((c.price / c.packSize) * 100).toFixed(2)} INR per 100{" "}
                      {c.unit}. Packaging is optional; without it, the study
                      evaluates text only.
                    </p>
                  </div>
                </div>
              </section>
            ))}
            <button
              type="button"
              className="workspace-outline"
              disabled={value.concepts.length >= 3 || !!uploading}
              onClick={() =>
                patch({
                  concepts: [
                    ...value.concepts,
                    {
                      id: `concept-${Date.now()}`,
                      name: "",
                      price: 49,
                      packSize: 35,
                      unit: "g",
                      description: "",
                    },
                  ],
                })
              }
            >
              <Plus size={16} />
              Add comparison concept
            </button>
          </>
        )}
        {step === 1 && (
          <>
            <section className="predict-panel">
              <h2>Choose the panel.</h2>
              <p className="predict-supporting">
                Filters select fictional seed profiles from your supplied
                library. These are synthetic response draws, not recruited
                people.
              </p>
              <fieldset>
                <legend>City tier</legend>
                <div className="predict-choice-row">
                  {["Tier 1", "Tier 2", "Tier 3"].map((t) => (
                    <label key={t}>
                      <input
                        type="checkbox"
                        checked={value.tiers.includes(t)}
                        disabled={!PERSONAS.some((p) => p.tier === t)}
                        onChange={() =>
                          patch({
                            tiers: value.tiers.includes(t)
                              ? value.tiers.filter((x) => x !== t)
                              : [...value.tiers, t],
                          })
                        }
                      />
                      {t}
                      {t === "Tier 3" ? " · no seeds" : ""}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>NCCS label group</legend>
                <div className="predict-choice-row">
                  {["A", "B", "C", "D", "E"].map((n) => (
                    <label key={n}>
                      <input
                        type="checkbox"
                        checked={value.nccs.includes(n)}
                        disabled={!PERSONAS.some((p) => p.nccs.startsWith(n))}
                        onChange={() =>
                          patch({
                            nccs: value.nccs.includes(n)
                              ? value.nccs.filter((x) => x !== n)
                              : [...value.nccs, n],
                          })
                        }
                      />
                      {n}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="predict-two-columns">
                <label>
                  Age group
                  <select
                    value={value.age}
                    onChange={(e) =>
                      patch({ age: e.target.value as StudyInput["age"] })
                    }
                  >
                    <option value="all">All supplied adult profiles</option>
                    <option value="18-27">18 to 27</option>
                    <option value="28-39">28 to 39</option>
                    <option value="40+">40 and above</option>
                  </select>
                </label>
                <label>
                  Responses per concept
                  <input
                    type="number"
                    min={5}
                    max={300}
                    required
                    value={value.sampleSize}
                    onChange={(e) =>
                      patch({ sampleSize: Number(e.target.value) })
                    }
                  />
                </label>
              </div>
              <label>
                Reaction language
                <select
                  value={value.language}
                  onChange={(e) =>
                    patch({
                      language: e.target.value as StudyInput["language"],
                    })
                  }
                >
                  {LANGUAGES.map((language) => (
                    <option key={language}>{language}</option>
                  ))}
                </select>
              </label>
              <p className="predict-small">
                Live reactions follow this preference. Demo reactions remain
                English fixtures. Anchors stay in their recorded language;
                cross-language mapping needs its own validation.
              </p>
              <p className="predict-inline-note">
                {panel.length} matching seed profiles · {value.sampleSize}{" "}
                response draws per concept. Repeated draws do not create
                additional independent consumers. Supplied NCCS labels are not
                verified classifications.
              </p>
            </section>
            <details className="predict-panel">
              <summary>Inspect matching profiles ({panel.length})</summary>
              <div className="predict-persona-list">
                {panel.map((p) => (
                  <article key={p.id}>
                    <strong>{p.name}</strong>
                    <span>
                      {p.city} · {p.tier} · NCCS {p.nccs} · Age {p.age}
                    </span>
                    <p>{p.mindset}</p>
                  </article>
                ))}
              </div>
            </details>
          </>
        )}
        {step === 2 && (
          <>
            <section className="predict-panel">
              <h2>How should this study run?</h2>
              <div className="predict-run-options">
                <button
                  type="button"
                  aria-pressed={value.mode === "demo"}
                  onClick={() => patch({ mode: "demo" })}
                >
                  <strong>Demo</strong>
                  <span>
                    Illustrative reactions and similarities. No model calls or
                    research validity.
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={value.mode === "live"}
                  onClick={() => patch({ mode: "live" })}
                >
                  <strong>Live synthetic study</strong>
                  <span>
                    {configuration.available
                      ? "Model-generated reactions and real embeddings. Uses your configured provider."
                      : "Prepare a live study. Activation and provider setup are required before processing."}
                  </span>
                </button>
              </div>
            </section>
            <section className="predict-panel">
              <h2>Semantic rating method</h2>
              <p className="predict-supporting">
                Free-text reactions are compared with five purchase-intent
                anchors. Neither method is calibrated to an Indian human panel
                yet.
              </p>
              <div className="predict-two-columns">
                <label>
                  Mapping
                  <select
                    value={value.mapping}
                    onChange={(e) =>
                      patch({
                        mapping: e.target.value as StudyInput["mapping"],
                        temperature: e.target.value === "paper" ? 1 : 0.07,
                      })
                    }
                  >
                    <option value="paper">
                      Paper-style SSR (minimum-shift)
                    </option>
                    <option value="softmax">
                      Softmax variant from your brief
                    </option>
                  </select>
                </label>
                <label>
                  Mapping temperature
                  <input
                    type="number"
                    min="0.01"
                    max="5"
                    step="0.01"
                    value={value.temperature}
                    required
                    onChange={(e) =>
                      patch({ temperature: Number(e.target.value) })
                    }
                  />
                </label>
              </div>
              <p className="predict-small">
                Paper-style defaults to T = 1 with zero minimum weight. Softmax
                defaults to an uncalibrated T = 0.07. These are different
                mappings.
              </p>
              <details className="predict-anchors">
                <summary>Review and edit the anchor statements</summary>
                {value.anchors.map((anchor, index) => (
                  <label key={index}>
                    Rating {index + 1}
                    <textarea
                      rows={2}
                      maxLength={500}
                      required
                      value={anchor}
                      onChange={(e) =>
                        patch({
                          anchors: value.anchors.map((a, i) =>
                            i === index ? e.target.value : a,
                          ),
                        })
                      }
                    />
                  </label>
                ))}
              </details>
            </section>
          </>
        )}
        {step === 3 && (
          <section className="predict-panel">
            <h2>Review your study.</h2>
            <dl className="predict-review">
              <div>
                <dt>Study</dt>
                <dd>{value.name}</dd>
              </div>
              <div>
                <dt>Concepts</dt>
                <dd>{value.concepts.map((c) => c.name).join(" vs. ")}</dd>
              </div>
              <div>
                <dt>Context</dt>
                <dd>
                  {value.category} · {value.channel}
                </dd>
              </div>
              <div>
                <dt>Panel</dt>
                <dd>
                  {panel.length} unique seeds · {value.sampleSize} draws per
                  concept · {calls} total reactions
                </dd>
              </div>
              <div>
                <dt>Method</dt>
                <dd>
                  {value.mapping === "paper"
                    ? "Paper-style SSR"
                    : "Softmax variant"}{" "}
                  · T = {value.temperature}
                </dd>
              </div>
              <div>
                <dt>Run mode</dt>
                <dd>
                  {value.mode === "demo"
                    ? "Demo fixture, not a consumer prediction"
                    : `Live · ${configuration.reactionModel} · ${configuration.embeddingModel}`}
                </dd>
              </div>
            </dl>
            <p className="predict-inline-note">
              Saving does not start a run. You will review the run mode before
              launching it. Synthetic results are for concept screening and need
              human validation before consequential decisions.
            </p>
            {value.mode === "live" && calls > configuration.maxCalls && (
              <p className="predict-inline-note">
                This study exceeds the live limit of {configuration.maxCalls}{" "}
                reactions. Reduce the panel before launching.
              </p>
            )}
          </section>
        )}
        <div className="predict-builder-actions">
          {step > 0 && (
            <button
              type="button"
              className="workspace-outline"
              disabled={busy}
              onClick={() => setStep(step - 1)}
            >
              <ArrowLeft size={15} />
              Back
            </button>
          )}
          <button
            className="workspace-primary"
            type="submit"
            disabled={busy || !!uploading}
          >
            {busy ? "Saving…" : step === 3 ? "Save study" : "Next"}
            {step < 3 && <ArrowRight size={15} />}
          </button>
        </div>
      </form>
    </div>
  );
}
