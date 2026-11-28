"use client";
import { useState } from "react";
import { Upload, Download } from "lucide-react";
import type { Study, Benchmark } from "@/lib/predict/types";
import { benchmarkReport } from "@/lib/predict/math";
import { parseBenchmark, calibrate } from "@/lib/predict/benchmark";

export function downloadJson(name: string, data: unknown) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function BenchmarkPanel({ study }: { study: Study }) {
  const [rows, setRows] = useState<Benchmark[]>([]),
    [error, setError] = useState(""),
    [training, setTraining] = useState<string[]>([]),
    [calibration, setCalibration] = useState<ReturnType<typeof calibrate>>();
  const report =
    rows.length && study.result
      ? benchmarkReport(study.result, rows, study.input)
      : undefined;
  const conceptName = (id: string) =>
    study.input.concepts.find((c) => c.id === id)?.name || id;
  return (
    <div className="predict-benchmark">
      <section className="predict-panel">
        <h2>Compare with a real human panel.</h2>
        <p className="predict-supporting">
          Import anonymous 1-to-5 ratings for these exact concepts and the same
          purchase context. Ratings stay in this browser view and are not
          uploaded.
        </p>
        <div className="predict-inline-actions">
          <label className="workspace-outline predict-file-button">
            <Upload size={15} />
            Import ratings
            <input
              type="file"
              accept=".json,.csv,application/json,text/csv"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                setError("");
                if (!file) return;
                try {
                  if (file.size > 256_000)
                    throw new Error("Keep the benchmark file under 256 KB.");
                  const imported = parseBenchmark(
                    await file.text(),
                    study.input.concepts.map((c) => c.id),
                  );
                  setRows(imported);
                  setCalibration(undefined);
                  setTraining(
                    imported.length > 1 ? [imported[0].conceptId] : [],
                  );
                } catch (issue) {
                  setError(
                    issue instanceof Error
                      ? issue.message
                      : "Could not read ratings.",
                  );
                }
                e.target.value = "";
              }}
            />
          </label>
          <button
            className="workspace-outline"
            onClick={() =>
              downloadJson(
                "human-ratings-template.json",
                study.input.concepts.map((c) => ({
                  conceptId: c.id,
                  ratings: [],
                })),
              )
            }
          >
            <Download size={15} />
            Download template
          </button>
        </div>
        <p className="predict-small">
          CSV columns: concept_id,rating. JSON records: conceptId and ratings.
          Replace the empty arrays in the template with real observations, not
          synthetic scores.
        </p>
        {study.input.mode === "demo" && (
          <p className="predict-inline-note">
            This run uses illustrative demo similarities. A comparison here
            tests the workflow, not model validity.
          </p>
        )}
        {error && (
          <p className="workspace-status" role="alert">
            {error}
          </p>
        )}
      </section>
      {report && (
        <>
          <section className="predict-panel">
            <div className="workspace-section-heading">
              <h2>Benchmark at the recorded temperature</h2>
              <span>T = {study.input.temperature}</span>
            </div>
            <div className="predict-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Concept</th>
                    <th>Human n</th>
                    <th>Human mean</th>
                    <th>Synthetic mean</th>
                    <th>KS similarity</th>
                  </tr>
                </thead>
                <tbody>
                  {report.rows.map((row) => (
                    <tr key={row.conceptId}>
                      <td>{conceptName(row.conceptId)}</td>
                      <td>{row.humanN}</td>
                      <td>{row.humanMean.toFixed(2)}</td>
                      <td>{row.syntheticMean.toFixed(2)}</td>
                      <td>{row.ks.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="predict-small">
              Mean KS similarity: {report.meanKS.toFixed(3)}. Concept-level
              Pearson r:{" "}
              {report.correlation === null
                ? "not estimable (requires at least 3 concepts and non-constant means)"
                : report.correlation.toFixed(3)}
              . This is not the paper’s test-retest correlation attainment.
            </p>
          </section>
          <section className="predict-panel">
            <h2>Fit on training concepts. Check on held-out concepts.</h2>
            <p className="predict-supporting">
              Temperature fitting maximises mean KS similarity on the selected
              training concepts only. Keep at least one concept held out;
              fitting and reporting on the same concepts is not validation.
            </p>
            <div className="predict-choice-row">
              {rows.map((row) => (
                <label key={row.conceptId}>
                  <input
                    type="checkbox"
                    checked={training.includes(row.conceptId)}
                    onChange={() => {
                      setTraining(
                        training.includes(row.conceptId)
                          ? training.filter((id) => id !== row.conceptId)
                          : [...training, row.conceptId],
                      );
                      setCalibration(undefined);
                    }}
                  />
                  Train on {conceptName(row.conceptId)}
                </label>
              ))}
            </div>
            <button
              className="workspace-primary"
              onClick={() => {
                try {
                  setError("");
                  setCalibration(calibrate(study, rows, training));
                } catch (issue) {
                  setError(
                    issue instanceof Error
                      ? issue.message
                      : "Calibration failed.",
                  );
                }
              }}
            >
              Evaluate temperature
            </button>
            {calibration && (
              <div className="predict-calibration-result">
                <p>
                  Candidate temperature:{" "}
                  <strong>{calibration.temperature.toFixed(4)}</strong>
                </p>
                <p>
                  Training KS: {calibration.training.meanKS.toFixed(3)} ·
                  Held-out KS: {calibration.heldOut.meanKS.toFixed(3)}
                </p>
                <p>
                  {calibration.heldOut.rows.length} held-out concept(s).{" "}
                  {calibration.heldOut.correlation === null
                    ? "Ranking correlation is not estimable for this hold-out."
                    : `Held-out Pearson r: ${calibration.heldOut.correlation.toFixed(3)}`}
                </p>
                <p className="predict-small">
                  An exploratory check on this small benchmark. It does not
                  establish performance across India, categories, or future
                  studies, and does not change the recorded results.
                </p>
                <button
                  className="workspace-outline"
                  onClick={() =>
                    downloadJson("predict-calibration-report.json", {
                      studyId: study.id,
                      mapping: study.input.mapping,
                      trainingConcepts: training,
                      mode: study.input.mode,
                      ...calibration,
                    })
                  }
                >
                  Export calibration report
                </button>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
