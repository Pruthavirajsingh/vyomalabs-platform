"use client";
import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { aggregate } from "@/lib/predict/math";
import { THEMES, type Study } from "@/lib/predict/types";
import { BenchmarkPanel, downloadJson } from "./benchmark-panel";
import { ExportTeardownButton } from "./export-teardown-button";
import type { TeardownSummary } from "@/lib/predict/teardown-types";

export function StudyResults({
  study,
  demoSummaries,
}: {
  study: Study;
  demoSummaries?: Record<string, TeardownSummary>;
}) {
  const [tab, setTab] = useState("Overview"),
    [selected, setSelected] = useState(study.input.concepts[0].id),
    [query, setQuery] = useState("");
  const result = study.result!;
  const concept = study.input.concepts.find((c) => c.id === selected)!;
  const summary = result.concepts.find((c) => c.conceptId === selected)!;
  const reactions = result.reactions.filter((r) => r.conceptId === selected);
  const sorted = [...result.concepts].sort((a, b) => b.mean - a.mean),
    lead = sorted.length > 1 ? sorted[0].mean - sorted[1].mean : 0;
  function csv() {
    const cell = (s: string | number) => {
      let v = String(s);
      if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
      return '"' + v.replaceAll('"', '""') + '"';
    };
    const rows = [
      [
        "concept_id",
        "seed_id",
        "city_tier",
        "nccs_label",
        "draw",
        "reaction",
        "p1",
        "p2",
        "p3",
        "p4",
        "p5",
      ],
      ...result.reactions.map((r) => [
        r.conceptId,
        r.persona.id,
        r.persona.tier,
        r.persona.nccs,
        r.draw,
        r.text,
        ...r.probabilities,
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob([rows.map((row) => row.map(cell).join(",")).join("\r\n")], {
        type: "text/csv",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "predict-synthetic-responses.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <div className="predict-results">
      <div className="predict-results-heading">
        <div>
          <p className="workspace-kicker">
            {study.input.mode === "demo"
              ? "Demo results · illustrative only"
              : "Synthetic results · not human-validated"}
          </p>
          <h1>{study.input.name}</h1>
          <p>
            {study.input.category} · {study.input.channel}
          </p>
        </div>
        <div className="predict-inline-actions">
          <ExportTeardownButton
            study={study}
            conceptId={selected}
            suppliedSummary={demoSummaries?.[selected]}
          />
          <button className="workspace-outline" onClick={csv}>
            <Download size={15} />
            CSV
          </button>
          <button
            className="workspace-outline"
            onClick={() => downloadJson("predict-study.json", study)}
          >
            <Download size={15} />
            JSON
          </button>
        </div>
      </div>
      <p className="predict-inline-note">
        {study.input.mode === "demo"
          ? "These numbers and reactions come from a deterministic demo fixture, not an LLM or actual consumer research. Packaging content is not analysed in demo mode."
          : "These results reflect synthetic reactions from the selected seed profiles. No real respondents were surveyed. Treat them as screening hypotheses, not demand forecasts."}{" "}
        {result.uniquePersonas} unique seeds produced {study.input.sampleSize}{" "}
        draws per concept; repeated draws are not independent consumers.
      </p>
      <nav className="predict-tabs" aria-label="Study result sections">
        {["Overview", "Reactions", "Human benchmark", "Method"].map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>
      {tab === "Human benchmark" ? (
        <BenchmarkPanel study={study} />
      ) : tab === "Method" ? (
        <section className="predict-panel">
          <h2>What produced this result?</h2>
          <dl className="predict-review">
            <div>
              <dt>Reaction source</dt>
              <dd>{result.reactionModel}</dd>
            </div>
            <div>
              <dt>Embedding source</dt>
              <dd>{result.embeddingModel}</dd>
            </div>
            <div>
              <dt>Mapping</dt>
              <dd>
                {study.input.mapping === "paper"
                  ? "Minimum-shift SSR with epsilon = 0"
                  : "Temperature-softmax variant"}{" "}
                · T = {study.input.temperature}
              </dd>
            </div>
            <div>
              <dt>Anchor version</dt>
              <dd>{result.anchorVersion}</dd>
            </div>
            <div>
              <dt>Calibration</dt>
              <dd>
                No category-specific or Indian human-panel calibration has been
                established.
              </dd>
            </div>
            <div>
              <dt>Panel library</dt>
              <dd>
                20 user-supplied fictional seeds. Tier-1 and Tier-2 only; NCCS
                labels supplied rather than independently verified.
              </dd>
            </div>
          </dl>
          <ol className="predict-anchor-list">
            {study.input.anchors.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
          <p className="predict-supporting">
            One anchor set is used here. This is not a reproduction of every
            experimental setting or the six-set average in the published study.
          </p>
          <a
            className="text-link"
            href="https://arxiv.org/html/2510.08338v1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the SSR paper ↗
          </a>
        </section>
      ) : (
        <>
          <div
            className="predict-concept-switch"
            role="group"
            aria-label="Choose a result concept"
          >
            {study.input.concepts.map((c) => (
              <button
                key={c.id}
                aria-pressed={selected === c.id}
                onClick={() => setSelected(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
          {tab === "Overview" ? (
            <>
              <div className="predict-metrics">
                <article>
                  <p>Weighted purchase intent</p>
                  <strong>
                    {summary.mean.toFixed(2)}
                    <small> / 5</small>
                  </strong>
                  <span>Mean of response probability distributions</span>
                </article>
                <article>
                  <p>Top-two-box</p>
                  <strong>
                    {summary.topTwo.toFixed(1)}
                    <small>%</small>
                  </strong>
                  <span>Probability mass at ratings 4 and 5</span>
                </article>
                <article>
                  <p>Synthetic response draws</p>
                  <strong>{summary.count}</strong>
                  <span>From {result.uniquePersonas} unique seed profiles</span>
                </article>
              </div>
              <div className="predict-results-grid">
                <section className="predict-panel">
                  <div className="workspace-section-heading">
                    <h2>Purchase-intent distribution</h2>
                    <span>{concept.name}</span>
                  </div>
                  <figure className="predict-distribution">
                    <div
                      className="predict-bars"
                      role="img"
                      aria-label={summary.distribution
                        .map(
                          (p, i) =>
                            `Rating ${i + 1}: ${(p * 100).toFixed(1)} percent`,
                        )
                        .join("; ")}
                    >
                      {summary.distribution.map((p, i) => (
                        <div key={i}>
                          <span>{(p * 100).toFixed(1)}%</span>
                          <div className="predict-bar-track">
                            <div style={{ height: `${p * 100}%` }} />
                          </div>
                          <strong>{i + 1}</strong>
                        </div>
                      ))}
                    </div>
                    <figcaption>
                      1 = definitely not buy · 5 = definitely buy
                    </figcaption>
                  </figure>
                </section>
                <section className="predict-panel predict-stimulus">
                  <p className="workspace-kicker">Concept stimulus</p>
                  {concept.image && (
                    <Image
                      src={concept.image}
                      alt={`Tested packaging for ${concept.name}`}
                      width={220}
                      height={180}
                      unoptimized
                    />
                  )}
                  <h2>{concept.name}</h2>
                  <p>
                    INR {concept.price} · {concept.packSize} {concept.unit}
                  </p>
                  <p>{concept.description}</p>
                </section>
              </div>
              {sorted.length > 1 && (
                <section className="predict-panel">
                  <h2>Concept comparison</h2>
                  <p className="predict-supporting">
                    {lead < 0.01
                      ? "No clear score lead in this run."
                      : `${study.input.concepts.find((c) => c.id === sorted[0].conceptId)?.name} has the highest synthetic mean in this run.`}{" "}
                    This is not a statistically established market winner.
                  </p>
                  <div className="predict-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Concept</th>
                          <th>Mean / 5</th>
                          <th>Top-two-box</th>
                          <th>Draws</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sorted.map((row) => (
                          <tr key={row.conceptId}>
                            <td>
                              {
                                study.input.concepts.find(
                                  (c) => c.id === row.conceptId,
                                )?.name
                              }
                            </td>
                            <td>{row.mean.toFixed(2)}</td>
                            <td>{row.topTwo.toFixed(1)}%</td>
                            <td>{row.count}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
              <section className="predict-panel">
                <h2>Panel breakdown</h2>
                <div className="predict-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Segment</th>
                        <th>Draws</th>
                        <th>Unique seeds</th>
                        <th>Mean / 5</th>
                        <th>Top-two-box</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...new Set(reactions.map((r) => r.persona.tier))].map(
                        (tier) => {
                          const rows = reactions.filter(
                              (r) => r.persona.tier === tier,
                            ),
                            stats = aggregate(rows);
                          return (
                            <tr key={tier}>
                              <td>{tier}</td>
                              <td>{rows.length}</td>
                              <td>
                                {new Set(rows.map((r) => r.persona.id)).size}
                              </td>
                              <td>{stats.mean.toFixed(2)}</td>
                              <td>{stats.topTwo.toFixed(1)}%</td>
                            </tr>
                          );
                        },
                      )}
                    </tbody>
                  </table>
                </div>
                <p className="predict-small">
                  Segments reflect the supplied seed mix, not
                  population-weighted estimates.
                </p>
              </section>
              <div className="predict-results-grid">
                {(["drivers", "objections"] as const).map((kind) => (
                  <section className="predict-panel" key={kind}>
                    <h2>
                      {kind === "drivers"
                        ? "Purchase drivers"
                        : "Friction & objections"}
                    </h2>
                    <p className="predict-small">
                      Coded themes, counted once per reaction.
                    </p>
                    {THEMES.map((theme) => ({
                      theme,
                      rows: reactions.filter((r) => r[kind].includes(theme)),
                    }))
                      .filter((v) => v.rows.length)
                      .sort((a, b) => b.rows.length - a.rows.length)
                      .slice(0, 3)
                      .map(({ theme, rows }) => (
                        <div className="predict-theme" key={theme}>
                          <div>
                            <strong>{theme}</strong>
                            <span>
                              {rows.length} / {reactions.length}
                            </span>
                          </div>
                          <blockquote>“{rows[0].text}”</blockquote>
                          <small>
                            {study.input.mode === "demo"
                              ? "Demo fixture"
                              : "Synthetic reaction"}{" "}
                            · {rows[0].persona.id} · {rows[0].persona.city}
                          </small>
                        </div>
                      ))}
                    {!reactions.some((r) => r[kind].length) && (
                      <p className="predict-supporting">
                        No themes were coded in this group.
                      </p>
                    )}
                  </section>
                ))}
              </div>
              {result.clusters && (
                <section className="predict-panel">
                  <h2>Response groups</h2>
                  <p className="predict-small">
                    {study.input.mode === "demo"
                      ? "Illustrative grouping by demo probability vectors, not semantic embeddings."
                      : "Cosine k-means groups the reaction embeddings. Labels use the most common coded themes and need human review."}
                  </p>
                  {result.clusters
                    .filter((group) => group.conceptId === selected)
                    .map((group) => (
                      <div key={group.id} className="predict-theme">
                        <div>
                          <strong>{group.label}</strong>
                          <span>{group.size} reactions</span>
                        </div>
                        {group.exampleIds.slice(0, 1).map((id) => {
                          const row = reactions.find((r) => r.id === id);
                          return row ? (
                            <blockquote key={id}>“{row.text}”</blockquote>
                          ) : null;
                        })}
                      </div>
                    ))}
                </section>
              )}
            </>
          ) : (
            <section className="predict-panel">
              <h2>Read the synthetic reactions.</h2>
              <label className="predict-reaction-search">
                <span className="sr-only">Search reactions</span>
                <input
                  placeholder="Search text, seed, or city"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <div className="predict-reactions">
                {reactions
                  .filter((r) =>
                    `${r.text} ${r.persona.id} ${r.persona.city}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  )
                  .slice(0, 100)
                  .map((r) => (
                    <article key={r.id}>
                      <p>{r.text}</p>
                      <small>
                        {study.input.mode === "demo"
                          ? "Demo fixture"
                          : "Synthetic"}{" "}
                        · {r.persona.id} · {r.persona.city} · {r.persona.nccs} ·
                        Draw {r.draw}
                      </small>
                      <details>
                        <summary>Inspect semantic mapping</summary>
                        <div className="predict-table-wrap">
                          <table>
                            <thead>
                              <tr>
                                <th>Rating</th>
                                <th>Cosine / fixture similarity</th>
                                <th>Probability</th>
                              </tr>
                            </thead>
                            <tbody>
                              {r.probabilities.map((p, i) => (
                                <tr key={i}>
                                  <td>{i + 1}</td>
                                  <td>{r.similarities[i].toFixed(4)}</td>
                                  <td>{(p * 100).toFixed(2)}%</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </details>
                    </article>
                  ))}
              </div>
              <p className="predict-small">
                Showing up to 100 matching reactions. Export CSV or JSON for the
                full response set.
              </p>
            </section>
          )}
        </>
      )}
    </div>
  );
}
