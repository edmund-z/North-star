const S = {
  root: {
    minHeight: "100vh",
    background: "#0D0D0D",
  },
  header: {
    padding: "env(safe-area-inset-top, 48px) 28px 32px",
    paddingTop: "max(env(safe-area-inset-top), 48px)",
    borderBottom: "1px solid #1E1E1E",
    background: "linear-gradient(180deg, #111 0%, #0D0D0D 100%)",
  },
  inner: {
    maxWidth: 640,
    margin: "0 auto",
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: "0.25em",
    color: "#C8A97E",
    textTransform: "uppercase",
    marginBottom: 14,
  },
  h1: {
    fontSize: "clamp(26px, 6vw, 44px)",
    fontWeight: 400,
    lineHeight: 1.15,
    letterSpacing: "-0.5px",
    margin: 0,
  },
  subtitle: {
    color: "#555",
    fontSize: 13,
    marginTop: 14,
    lineHeight: 1.5,
  },
  progressLabel: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 11,
    color: "#555",
    marginBottom: 8,
    letterSpacing: "0.05em",
  },
  progressTrack: {
    height: 3,
    background: "#1E1E1E",
    borderRadius: 2,
    marginTop: 22,
  },
  reviewBtn: {
    marginTop: 22,
    padding: "13px 28px",
    background: "#C8A97E",
    color: "#0D0D0D",
    border: "none",
    borderRadius: 4,
    fontSize: 12,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    fontWeight: 700,
  },
  body: {
    maxWidth: 640,
    margin: "0 auto",
    padding: "28px 28px 80px",
  },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: "0.22em",
    color: "#444",
    textTransform: "uppercase",
    marginBottom: 16,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
};

export default function HomeView({ sections, totalCards, masteredCount, mastered, onStartSection, onStartReview }) {
  const pct = totalCards > 0 ? (masteredCount / totalCards) * 100 : 0;

  return (
    <div style={S.root}>
      <div style={S.header}>
        <div style={S.inner}>
          <div style={S.eyebrow}>ONE MIND 2026 · Buenos Aires</div>
          <h1 style={S.h1}>
            Spanish Fluency<br />
            <span style={{ color: "#C8A97E", fontStyle: "italic" }}>North Star</span>
          </h1>
          <p style={S.subtitle}>{totalCards} cards · {sections.length} sections · 64 days</p>

          <div style={S.progressTrack}>
            <div style={{
              height: "100%",
              width: `${pct}%`,
              background: "#C8A97E",
              borderRadius: 2,
              transition: "width 0.5s ease",
            }} />
          </div>
          <div style={{ ...S.progressLabel, marginTop: 8, marginBottom: 0 }}>
            <span>Mastered</span>
            <span style={{ color: pct === 100 ? "#C8A97E" : "#555" }}>{masteredCount} / {totalCards}</span>
          </div>

          <button style={S.reviewBtn} onClick={onStartReview}>
            Review All ({totalCards - masteredCount} remaining)
          </button>
        </div>
      </div>

      <div style={S.body}>
        <div style={S.sectionLabel}>Sections</div>
        <div style={S.list}>
          {sections.map((s) => {
            const done = s.cards.filter((c) => mastered[c.id]).length;
            const complete = done === s.cards.length;
            return (
              <button
                key={s.id}
                onClick={() => onStartSection(s.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 18px",
                  background: "#111",
                  border: "1px solid #1A1A1A",
                  borderLeft: `3px solid ${s.color}`,
                  borderRadius: 4,
                  textAlign: "left",
                  transition: "background 0.15s",
                  color: "inherit",
                }}
                onTouchStart={(e) => (e.currentTarget.style.background = "#161616")}
                onTouchEnd={(e) => (e.currentTarget.style.background = "#111")}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 17 }}>{s.emoji}</span>
                  <div>
                    <div style={{ fontSize: 15, color: "#F0EBE0", marginBottom: 3 }}>{s.title}</div>
                    <div style={{ fontSize: 10, color: "#444", letterSpacing: "0.04em" }}>{s.pattern}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
                  <div style={{ fontSize: 12, color: complete ? "#C8A97E" : "#444" }}>
                    {done}/{s.cards.length}
                  </div>
                  {complete && (
                    <div style={{ fontSize: 9, color: "#C8A97E", letterSpacing: "0.12em", marginTop: 2 }}>✓ DONE</div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
