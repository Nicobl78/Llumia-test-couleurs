import { useState } from "react";

const palettes = [
  {
    id: "aurora",
    name: "Aurora",
    subtitle: "Profondeur & Éclat",
    description: "Bleu nuit profond comme base, violet intermédiaire, et un accent ambre lumineux qui évoque l'illumination. Premium et tech.",
    colors: {
      primary: "#0B1D3A",
      primaryLabel: "Deep Navy",
      secondary: "#1E3A5F",
      secondaryLabel: "Steel Blue",
      accent: "#6C5CE7",
      accentLabel: "Electric Violet",
      highlight: "#F5A623",
      highlightLabel: "Amber Glow",
      highlightAlt: "#FF8C42",
      highlightAltLabel: "Warm Orange",
      surface: "#F7F8FC",
      surfaceLabel: "Ice White",
      surfaceDark: "#0F2647",
      surfaceDarkLabel: "Dark Surface",
      text: "#1A1A2E",
      textLabel: "Deep Text",
      textLight: "#8892A4",
      textLightLabel: "Muted Text",
      success: "#00C48C",
      successLabel: "Success Green",
      danger: "#FF6B6B",
      dangerLabel: "Alert Red",
    },
  },
  {
    id: "prism",
    name: "Prism",
    subtitle: "Futuriste & Audacieux",
    description: "Violet électrique dominant, fond noir raffiné, et accents dorés. Ultra-moderne, rappelle la réfraction de la lumière.",
    colors: {
      primary: "#7C3AED",
      primaryLabel: "Vivid Purple",
      secondary: "#4F46E5",
      secondaryLabel: "Indigo",
      accent: "#A78BFA",
      accentLabel: "Soft Lavender",
      highlight: "#FBBF24",
      highlightLabel: "Gold",
      highlightAlt: "#F59E0B",
      highlightAltLabel: "Amber",
      surface: "#FAFAFE",
      surfaceLabel: "Ghost White",
      surfaceDark: "#13111C",
      surfaceDarkLabel: "Void Black",
      text: "#1E1B2E",
      textLabel: "Dark Purple",
      textLight: "#9CA3AF",
      textLightLabel: "Cool Gray",
      success: "#34D399",
      successLabel: "Emerald",
      danger: "#F87171",
      dangerLabel: "Rose Red",
    },
  },
  {
    id: "lumiere",
    name: "Lumière",
    subtitle: "Élégant & Corporate",
    description: "Bleu roi classique, gris sophistiqués, et un orange vif signature. Crédibilité maximale pour les audits, touche lumineuse distinctive.",
    colors: {
      primary: "#1B4DDB",
      primaryLabel: "Royal Blue",
      secondary: "#2D3A4A",
      secondaryLabel: "Charcoal",
      accent: "#3B82F6",
      accentLabel: "Sky Blue",
      highlight: "#FF7A2F",
      highlightLabel: "Llumia Orange",
      highlightAlt: "#FFB347",
      highlightAltLabel: "Soft Gold",
      surface: "#F9FAFB",
      surfaceLabel: "Light Gray",
      surfaceDark: "#111827",
      surfaceDarkLabel: "Rich Black",
      text: "#111827",
      textLabel: "Near Black",
      textLight: "#6B7280",
      textLightLabel: "Medium Gray",
      success: "#10B981",
      successLabel: "Green",
      danger: "#EF4444",
      dangerLabel: "Red",
    },
  },
];

const views = ["overview", "slides", "dashboard", "social"];
const viewLabels = { overview: "Palette", slides: "Slides Audit", dashboard: "Dashboard", social: "Social Media" };

function ColorSwatch({ color, label, hex, small }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: small ? 8 : 10, marginBottom: small ? 4 : 8 }}>
      <div
        style={{
          width: small ? 28 : 40,
          height: small ? 28 : 40,
          borderRadius: 8,
          background: hex,
          border: hex === "#F7F8FC" || hex === "#FAFAFE" || hex === "#F9FAFB" ? "1px solid #E5E7EB" : "none",
          flexShrink: 0,
          boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
        }}
      />
      <div>
        <div style={{ fontSize: small ? 11 : 12, fontWeight: 600, color: "#1a1a2e", fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
        <div style={{ fontSize: small ? 10 : 11, color: "#8892A4", fontFamily: "monospace", textTransform: "uppercase" }}>{hex}</div>
      </div>
    </div>
  );
}

function OverviewView({ p }) {
  const c = p.colors;
  const entries = [
    [c.primary, c.primaryLabel],
    [c.secondary, c.secondaryLabel],
    [c.accent, c.accentLabel],
    [c.highlight, c.highlightLabel],
    [c.highlightAlt, c.highlightAltLabel],
    [c.surface, c.surfaceLabel],
    [c.surfaceDark, c.surfaceDarkLabel],
    [c.success, c.successLabel],
    [c.danger, c.dangerLabel],
    [c.text, c.textLabel],
    [c.textLight, c.textLightLabel],
  ];
  return (
    <div>
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderRadius: 12, overflow: "hidden", height: 64, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
        {[c.primary, c.secondary, c.accent, c.highlight, c.highlightAlt, c.surface].map((col, i) => (
          <div key={i} style={{ flex: i < 2 ? 2 : 1, background: col, border: col === c.surface ? "1px solid #E5E7EB" : "none" }} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
        {entries.map(([hex, label], i) => (
          <ColorSwatch key={i} hex={hex} label={label} color={hex} small />
        ))}
      </div>
    </div>
  );
}

function SlidesView({ p }) {
  const c = p.colors;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Title Slide */}
      <div
        style={{
          background: `linear-gradient(135deg, ${c.primary} 0%, ${c.secondary} 60%, ${c.accent} 100%)`,
          borderRadius: 10,
          padding: "28px 24px",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: c.highlight, opacity: 0.15 }} />
        <div style={{ position: "absolute", bottom: -20, left: "40%", width: 80, height: 80, borderRadius: "50%", background: c.accent, opacity: 0.1 }} />
        <div style={{ fontSize: 9, fontWeight: 700, color: c.highlight, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>
          Audit GEO — {new Date().toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
          Rapport d'Optimisation
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: c.highlight, lineHeight: 1.2, fontFamily: "'DM Sans', sans-serif" }}>
          Generative Engine
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 12, fontFamily: "'DM Sans', sans-serif" }}>
          Préparé par Llumia • Confidentiel
        </div>
      </div>
      {/* Content Slide */}
      <div style={{ background: c.surface, borderRadius: 10, padding: "20px 24px", border: "1px solid #E5E7EB" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <div style={{ width: 4, height: 20, borderRadius: 2, background: c.highlight }} />
          <span style={{ fontSize: 14, fontWeight: 700, color: c.text, fontFamily: "'DM Sans', sans-serif" }}>Visibilité IA — Score Global</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { label: "Score GEO", value: "72/100", color: c.highlight, bg: c.highlight + "15" },
            { label: "Citations IA", value: "34%", color: c.accent, bg: c.accent + "15" },
            { label: "Couverture", value: "8/12", color: c.success, bg: c.success + "15" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: item.bg,
                borderRadius: 8,
                padding: "12px 10px",
                textAlign: "center",
                border: `1px solid ${item.color}22`,
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 800, color: item.color, fontFamily: "'DM Sans', sans-serif" }}>{item.value}</div>
              <div style={{ fontSize: 10, color: c.textLight, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashboardView({ p }) {
  const c = p.colors;
  const data = [35, 42, 38, 55, 62, 58, 72];
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const max = 80;
  return (
    <div style={{ background: c.surfaceDark, borderRadius: 12, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: `linear-gradient(135deg, ${c.highlight}, ${c.highlightAlt})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 12, fontWeight: 900, color: "#fff" }}>L</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>Llumia</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["Overview", "Citations", "Queries"].map((tab, i) => (
            <div
              key={i}
              style={{
                fontSize: 9,
                padding: "4px 10px",
                borderRadius: 6,
                background: i === 0 ? c.accent + "25" : "transparent",
                color: i === 0 ? c.accent : "rgba(255,255,255,0.4)",
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>
      {/* KPI row */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[
          { label: "GEO Score", val: "72", delta: "+8", up: true },
          { label: "AI Citations", val: "156", delta: "+23", up: true },
          { label: "Queries Tracked", val: "48", delta: "—", up: null },
        ].map((kpi, i) => (
          <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "10px 10px" }}>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>{kpi.label}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>{kpi.val}</span>
              {kpi.up !== null && (
                <span style={{ fontSize: 10, fontWeight: 600, color: kpi.up ? c.success : c.danger, fontFamily: "'DM Sans', sans-serif" }}>
                  {kpi.delta}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Mini chart */}
      <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "12px 10px 8px" }}>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginBottom: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
          Score GEO — 7 derniers jours
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 70 }}>
          {data.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div
                style={{
                  width: "100%",
                  height: (v / max) * 60,
                  borderRadius: 4,
                  background: i === data.length - 1
                    ? `linear-gradient(180deg, ${c.highlight}, ${c.highlightAlt})`
                    : `linear-gradient(180deg, ${c.accent}88, ${c.accent}33)`,
                  transition: "height 0.3s",
                }}
              />
              <span style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>{days[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialView({ p }) {
  const c = p.colors;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* LinkedIn/Instagram style post */}
      <div
        style={{
          background: `linear-gradient(145deg, ${c.primary}, ${c.surfaceDark})`,
          borderRadius: 12,
          padding: 24,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          minHeight: 160,
        }}
      >
        <div style={{ position: "absolute", top: "50%", right: -40, width: 200, height: 200, borderRadius: "50%", background: c.highlight, opacity: 0.08, transform: "translateY(-50%)" }} />
        <div style={{ position: "absolute", bottom: -30, left: -30, width: 100, height: 100, borderRadius: "50%", background: c.accent, opacity: 0.12 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: c.highlight, textTransform: "uppercase", marginBottom: 10, fontFamily: "'DM Sans', sans-serif" }}>
            💡 Le saviez-vous ?
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#fff", lineHeight: 1.3, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
            43% des réponses IA
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: c.highlight, lineHeight: 1.3, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
            ne citent aucune source.
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>
            Le GEO change les règles du jeu.<br />Votre marque est-elle visible pour les IA ?
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: c.highlight,
            borderRadius: 8,
            padding: "6px 14px",
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 700, color: c.primary, fontFamily: "'DM Sans', sans-serif" }}>Llumia</span>
        </div>
      </div>
      {/* Stat card */}
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ flex: 1, background: c.surface, borderRadius: 10, padding: 14, border: "1px solid #E5E7EB", textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: c.accent, fontFamily: "'DM Sans', sans-serif" }}>+127%</div>
          <div style={{ fontSize: 9, color: c.textLight, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>Visibilité IA</div>
        </div>
        <div style={{ flex: 1, background: c.primary, borderRadius: 10, padding: 14, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: c.highlight, fontFamily: "'DM Sans', sans-serif" }}>3.2x</div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>ROI moyen</div>
        </div>
      </div>
    </div>
  );
}

export default function LlumiaPalettes() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState("overview");
  const p = palettes[selected];

  return (
    <div style={{ minHeight: "100vh", background: "#F3F4F8", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "24px 16px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, color: "#8892A4", textTransform: "uppercase", marginBottom: 6 }}>
            Brand Exploration
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#1a1a2e", margin: 0, letterSpacing: -0.5 }}>Llumia</h1>
          <p style={{ fontSize: 13, color: "#8892A4", marginTop: 4 }}>Palettes de couleurs — SaaS GEO</p>
        </div>

        {/* Palette selector */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {palettes.map((pal, i) => (
            <button
              key={pal.id}
              onClick={() => setSelected(i)}
              style={{
                flex: 1,
                padding: "12px 8px",
                borderRadius: 10,
                border: selected === i ? `2px solid ${pal.colors.accent}` : "2px solid transparent",
                background: selected === i ? "#fff" : "rgba(255,255,255,0.6)",
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: selected === i ? "0 4px 12px rgba(0,0,0,0.08)" : "none",
              }}
            >
              <div style={{ display: "flex", gap: 3, marginBottom: 6, justifyContent: "center" }}>
                {[pal.colors.primary, pal.colors.accent, pal.colors.highlight].map((c, j) => (
                  <div key={j} style={{ width: 14, height: 14, borderRadius: 4, background: c }} />
                ))}
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1a1a2e" }}>{pal.name}</div>
              <div style={{ fontSize: 9, color: "#8892A4" }}>{pal.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Description */}
        <div style={{ background: "#fff", borderRadius: 10, padding: "12px 16px", marginBottom: 16, border: "1px solid #E5E7EB" }}>
          <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.6, margin: 0 }}>{p.description}</p>
        </div>

        {/* View tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 16, background: "#fff", borderRadius: 10, padding: 4, border: "1px solid #E5E7EB" }}>
          {views.map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                flex: 1,
                padding: "8px 4px",
                borderRadius: 8,
                border: "none",
                background: view === v ? p.colors.primary : "transparent",
                color: view === v ? "#fff" : "#8892A4",
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {viewLabels[v]}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #E5E7EB", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          {view === "overview" && <OverviewView p={p} />}
          {view === "slides" && <SlidesView p={p} />}
          {view === "dashboard" && <DashboardView p={p} />}
          {view === "social" && <SocialView p={p} />}
        </div>

        {/* CSS export hint */}
        <div style={{ marginTop: 16, background: "#fff", borderRadius: 10, padding: "12px 16px", border: "1px solid #E5E7EB" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#8892A4", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            CSS Variables — {p.name}
          </div>
          <pre style={{ fontSize: 10, color: "#4B5563", background: "#F9FAFB", borderRadius: 6, padding: 10, margin: 0, overflowX: "auto", lineHeight: 1.7, fontFamily: "'JetBrains Mono', monospace" }}>
{`:root {
  --primary: ${p.colors.primary};
  --secondary: ${p.colors.secondary};
  --accent: ${p.colors.accent};
  --highlight: ${p.colors.highlight};
  --highlight-alt: ${p.colors.highlightAlt};
  --surface: ${p.colors.surface};
  --surface-dark: ${p.colors.surfaceDark};
  --text: ${p.colors.text};
  --text-light: ${p.colors.textLight};
  --success: ${p.colors.success};
  --danger: ${p.colors.danger};
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}
