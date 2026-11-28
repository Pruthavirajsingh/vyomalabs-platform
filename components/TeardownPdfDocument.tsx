"use client";
import {
  Document,
  Page,
  Text,
  View,
  Image,
  Font,
  StyleSheet,
} from "@react-pdf/renderer";
import type { Study } from "@/lib/predict/types";
import { aggregate } from "@/lib/predict/math";
import {
  teardownContext,
  type TeardownSummary,
} from "@/lib/predict/teardown-types";

let registered = false;
export function registerTeardownFonts(base = "") {
  if (registered) return;
  Font.register({
    family: "TeardownSans",
    fonts: [
      { src: `${base}/fonts/teardown/NotoSans-Regular.ttf`, fontWeight: 400 },
      { src: `${base}/fonts/teardown/NotoSans-Bold.ttf`, fontWeight: 700 },
    ],
  });
  for (const script of ["Devanagari", "Tamil", "Telugu", "Bengali"])
    Font.register({
      family: `Teardown${script}`,
      src: `${base}/fonts/teardown/NotoSans${script}-Regular.ttf`,
    });
  Font.registerHyphenationCallback((word) => [word]);
  registered = true;
}
function fontFor(char: string) {
  const n = char.codePointAt(0)!;
  return n >= 0x900 && n <= 0x97f
    ? "TeardownDevanagari"
    : n >= 0x980 && n <= 0x9ff
      ? "TeardownBengali"
      : n >= 0xb80 && n <= 0xbff
        ? "TeardownTamil"
        : n >= 0xc00 && n <= 0xc7f
          ? "TeardownTelugu"
          : "TeardownSans";
}
function Runs({ text }: { text: string }) {
  const runs: { font: string; text: string }[] = [];
  for (const char of text.replace(/\p{Extended_Pictographic}|\uFE0F/gu, "")) {
    const font = fontFor(char);
    if (runs.at(-1)?.font === font) runs[runs.length - 1].text += char;
    else runs.push({ font, text: char });
  }
  return (
    <>
      {runs.map((run, i) => (
        <Text
          key={i}
          style={{
            fontFamily: run.font,
            fontWeight: run.font === "TeardownSans" ? undefined : 400,
          }}
        >
          {run.text}
        </Text>
      ))}
    </>
  );
}
const short = (text: string, max: number) =>
  text.length > max ? text.slice(0, max).replace(/\s+\S*$/, "") + "…" : text;
const S = StyleSheet.create({
  page: {
    width: 841.89,
    height: 595.28,
    minHeight: 595.28,
    fontFamily: "TeardownSans",
    fontSize: 8,
    color: "#0F172A",
    backgroundColor: "#FFFFFF",
  },
  header: {
    position: "absolute",
    left: 24,
    top: 22,
    width: 794,
    height: 51,
    backgroundColor: "#0F172A",
    borderRadius: 9,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  brand: { fontSize: 18, fontWeight: 700, color: "#FFFFFF" },
  headerMeta: { fontSize: 7, color: "#D7E3F5", marginTop: 4 },
  headerRight: { maxWidth: 380, textAlign: "right" },
  badge: { fontSize: 8, fontWeight: 700, color: "#FFFFFF" },
  verdict: {
    position: "absolute",
    left: 25,
    top: 84,
    width: 792,
    height: 32,
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 1.3,
  },
  card: {
    position: "absolute",
    borderWidth: 0.7,
    borderColor: "#DDE3EC",
    borderRadius: 9,
    padding: 11,
    overflow: "hidden",
  },
  sku: {
    left: 24,
    top: 126,
    width: 389,
    height: 112,
    flexDirection: "row",
    gap: 12,
  },
  packaging: {
    width: 84,
    height: 88,
    objectFit: "contain",
    backgroundColor: "#F4F7FC",
    borderRadius: 5,
  },
  skuText: { width: 267 },
  label: { fontSize: 7, color: "#64748B", marginBottom: 5 },
  name: { fontSize: 11, fontWeight: 700, lineHeight: 1.3, marginBottom: 6 },
  skuMeta: { fontSize: 8, lineHeight: 1.55, color: "#475569" },
  kpis: { left: 425, top: 126, width: 393, height: 112 },
  kpiRow: { flexDirection: "row", gap: 10, marginTop: 3 },
  kpi: { width: 172 },
  metric: { fontSize: 22, fontWeight: 700, color: "#0F172A", marginTop: 3 },
  metricUnit: { fontSize: 9, color: "#64748B" },
  metricBadge: { fontSize: 7, color: "#059669", marginTop: 5 },
  split: { marginTop: 8, fontSize: 7, color: "#64748B" },
  insights: { left: 24, top: 250, width: 389, height: 130 },
  chart: { left: 425, top: 250, width: 393, height: 130 },
  sectionTitle: { fontSize: 9, fontWeight: 700, marginBottom: 7 },
  insightColumns: { flexDirection: "row", gap: 14 },
  insightColumn: { width: 175 },
  positive: { fontSize: 7, fontWeight: 700, color: "#059669", marginBottom: 6 },
  negative: { fontSize: 7, fontWeight: 700, color: "#A26109", marginBottom: 6 },
  bullet: {
    fontSize: 7.4,
    lineHeight: 1.45,
    marginBottom: 5,
    color: "#334155",
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 6,
  },
  barLabel: { width: 9, fontSize: 7 },
  barTrack: {
    width: 306,
    height: 8,
    backgroundColor: "#EEF2F8",
    borderRadius: 3,
  },
  bar: { height: 8, backgroundColor: "#5274D9", borderRadius: 3 },
  barPercent: { fontSize: 7, width: 29, textAlign: "right" },
  chartNote: { fontSize: 6.5, color: "#64748B", marginTop: 3 },
  voices: { position: "absolute", left: 24, top: 392, width: 794, height: 83 },
  voiceRow: { flexDirection: "row", gap: 12 },
  quote: {
    width: 256,
    padding: 9,
    borderWidth: 0.6,
    borderColor: "#DDE3EC",
    borderRadius: 7,
    height: 68,
    overflow: "hidden",
  },
  quoteText: { fontSize: 7.5, lineHeight: 1.4, color: "#334155" },
  attribution: { fontSize: 6, color: "#64748B", marginTop: 5, lineHeight: 1.3 },
  recommendation: {
    position: "absolute",
    left: 24,
    top: 488,
    width: 794,
    height: 48,
    padding: 10,
    backgroundColor: "#EEF4FF",
    borderRadius: 8,
    borderWidth: 0.6,
    borderColor: "#D5E2FF",
  },
  recommendTitle: {
    fontSize: 7,
    fontWeight: 700,
    color: "#3454A5",
    marginBottom: 4,
  },
  recommendText: { fontSize: 8, lineHeight: 1.4 },
  footer: {
    position: "absolute",
    left: 25,
    top: 546,
    width: 792,
    height: 31,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 0.6,
    borderTopColor: "#DDE3EC",
    paddingTop: 7,
  },
  footerLeft: { width: 560, fontSize: 6.3, color: "#64748B", lineHeight: 1.45 },
  footerRight: {
    width: 210,
    fontSize: 6.5,
    color: "#3454A5",
    textAlign: "right",
    lineHeight: 1.45,
  },
});

export function TeardownPdfDocument({
  study,
  conceptId,
  summary,
  packagingPng,
}: {
  study: Study;
  conceptId: string;
  summary: TeardownSummary;
  packagingPng?: string;
}) {
  registerTeardownFonts(
    typeof window === "undefined" ? "" : window.location.origin,
  );
  const context = teardownContext(study, conceptId),
    { concept, rows } = context;
  const tier = (name: string) => {
    const group = rows.filter((r) => r.persona.tier === name);
    return group.length ? aggregate(group).mean.toFixed(2) : "n/a";
  };
  const unique = new Set(rows.map((r) => r.persona.id)).size;
  const date = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(study.result!.generatedAt);
  return (
    <Document
      title={`${concept.name} | Vyoma Predict Executive Teardown`}
      author="Vyoma Labs"
      subject="Synthetic concept screening, not a validated demand forecast"
      language="en"
    >
      <Page size="A4" orientation="landscape" wrap={false} style={S.page}>
        <View style={S.header}>
          <View>
            <Text style={S.brand}>Vyoma Predict</Text>
            <Text style={S.headerMeta}>
              EXECUTIVE CONCEPT TEARDOWN · {date}
            </Text>
          </View>
          <View style={S.headerRight}>
            <Text style={S.badge}>
              {study.input.mode === "demo"
                ? "DEMO · ILLUSTRATIVE ONLY"
                : "SYNTHETIC · NOT HUMAN-VALIDATED"}
            </Text>
            <Text style={S.headerMeta}>
              SSR | N = {rows.length} synthetic draws | {unique} unique seed
              profiles
            </Text>
            <Text style={S.headerMeta}>
              Uncalibrated ·{" "}
              {study.input.mapping === "paper"
                ? "Minimum-shift"
                : "Softmax variant"}{" "}
              · T = {study.input.temperature}
            </Text>
          </View>
        </View>
        <Text style={S.verdict}>
          <Runs text={summary.headline_verdict} />
        </Text>
        <View style={[S.card, S.sku]}>
          {packagingPng ? (
            <Image src={packagingPng} style={S.packaging} />
          ) : (
            <View
              style={[S.packaging, { padding: 12, justifyContent: "center" }]}
            >
              <Text style={S.label}>Text-only concept</Text>
            </View>
          )}
          <View style={S.skuText}>
            <Text style={S.label}>SKU & PURCHASE CONTEXT</Text>
            <Text style={S.name}>
              <Runs text={short(concept.name, 75)} />
            </Text>
            <Text style={S.skuMeta}>
              ₹{concept.price.toLocaleString("en-IN")} · {concept.packSize}{" "}
              {concept.unit}
            </Text>
            <Text style={S.skuMeta}>
              {study.input.category} · {study.input.channel}
            </Text>
            <Text style={[S.skuMeta, { fontSize: 7, marginTop: 5 }]}>
              <Runs text={short(study.input.name, 85)} />
            </Text>
          </View>
        </View>
        <View style={[S.card, S.kpis]}>
          <Text style={S.label}>PURCHASE-INTENT SIGNALS</Text>
          <View style={S.kpiRow}>
            <View style={S.kpi}>
              <Text style={S.metric}>
                {context.summary.mean.toFixed(2)}
                <Text style={S.metricUnit}> / 5.0</Text>
              </Text>
              <Text style={S.metricBadge}>Weighted purchase intent</Text>
            </View>
            <View style={S.kpi}>
              <Text style={S.metric}>
                {context.summary.topTwo.toFixed(1)}
                <Text style={S.metricUnit}>%</Text>
              </Text>
              <Text style={S.metricBadge}>Top-two-box (ratings 4 + 5)</Text>
            </View>
          </View>
          <Text style={S.split}>
            Tier 1: {tier("Tier 1")} / 5 | Tier 2: {tier("Tier 2")} / 5 | Same
            selected concept
          </Text>
        </View>
        <View style={[S.card, S.insights]}>
          <Text style={S.sectionTitle}>
            WHAT SUPPORTS OR LIMITS THE CONCEPT
          </Text>
          <View style={S.insightColumns}>
            <View style={S.insightColumn}>
              <Text style={S.positive}>KEY PURCHASE DRIVERS</Text>
              {summary.top_drivers.map((text, i) => (
                <Text key={i} style={S.bullet}>
                  • <Runs text={text} />
                </Text>
              ))}
            </View>
            <View style={S.insightColumn}>
              <Text style={S.negative}>FRICTION & OBJECTIONS</Text>
              {summary.top_objections.map((text, i) => (
                <Text key={i} style={S.bullet}>
                  • <Runs text={text} />
                </Text>
              ))}
            </View>
          </View>
        </View>
        <View style={[S.card, S.chart]}>
          <Text style={S.sectionTitle}>
            LIKERT PURCHASE-INTENT DISTRIBUTION
          </Text>
          {context.summary.distribution.map((p, i) => (
            <View style={S.barRow} key={i}>
              <Text style={S.barLabel}>{i + 1}</Text>
              <View style={S.barTrack}>
                <View
                  style={[
                    S.bar,
                    { width: `${p * 100}%`, opacity: 0.35 + i * 0.16 },
                  ]}
                />
              </View>
              <Text style={S.barPercent}>{(p * 100).toFixed(1)}%</Text>
            </View>
          ))}
          <Text style={S.chartNote}>
            1 = definitely not buy · 5 = definitely buy. Probability mass, not
            respondent counts.
          </Text>
        </View>
        <View style={S.voices}>
          <Text style={S.sectionTitle}>
            VOICE OF THE SYNTHETIC SHOPPER · RECORDED EXCERPTS
          </Text>
          <View style={S.voiceRow}>
            {summary.verbatim_quotes.map((quote) => (
              <View key={quote.responseId} style={S.quote}>
                <Text style={S.quoteText}>
                  “<Runs text={quote.text} />”
                </Text>
                <Text style={S.attribution}>
                  <Runs text={short(quote.name, 24)} /> · {quote.age} ·{" "}
                  <Runs text={short(quote.city, 29)} />
                  {"\n"}NCCS {quote.nccs} · {quote.tier} · {quote.responseId}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View style={S.recommendation}>
          <Text style={S.recommendTitle}>
            PRICE-PACK EXPERIMENT TO TEST · NOT A CONVERSION PROMISE
          </Text>
          <Text style={S.recommendText}>
            <Runs text={summary.actionable_recommendation} />
          </Text>
        </View>
        <View style={S.footer}>
          <Text style={S.footerLeft}>
            {study.input.mode === "demo"
              ? "Demo fixture: no LLM, embedding model, or image-content analysis."
              : "Synthetic study: no real consumers were surveyed."}{" "}
            Repeated seed draws are not independent people. No population or
            sales forecast. Summary:{" "}
            {summary.source === "demo" ? "fixture" : summary.model}.{`\n`}Study{" "}
            {study.id.slice(0, 8)} · Concept {conceptId} · Anchor{" "}
            {study.result!.anchorVersion} · {summary.version}
          </Text>
          <Text style={S.footerRight}>
            Want to test a revised pack or price?{`\n`}Plan an A/B study and
            validate with human evidence.{`\n`}hello@vyomalabs.ai
          </Text>
        </View>
      </Page>
    </Document>
  );
}
