import { useState } from "react";

export default function ReviewView({ queue, mastered, masteredCount, toggleMastered, onBack }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const card = queue[index];
  const total = queue.length;
  const done = index >= total;

  function advance() {
    if (index < total - 1) {
      setIndex((i) => i + 1);
      setFlipped(false);
      setShowBreakdown(false);
    } else {
      onBack();
    }
  }

  function gotIt() {
    if (card && !mastered[card.id]) {
      toggleMastered(card.id);
    }
    advance();
  }

  if (done || total === 0) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#0D0D0D",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        textAlign: "center",
      }}>
        <div style={{ fontSize: 40, marginBottom: 20 }}>🎯</div>
        <div style={{ fontSize: 22, color: "#C8A97E", marginBottom: 10, fontWeight: 400 }}>
          {total === 0 ? "All cards mastered!" : "Review complete"}
        </div>
        <div style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>
          {masteredCount} cards mastered so far
        </div>
        <button
          onClick={onBack}
          style={{
            padding: "13px 28px",
            background: "#C8A97E",
            border: "none",
            borderRadius: 4,
            color: "#0D0D0D",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0D0D0D" }}>

      {/* Top bar */}
      <div style={{
        paddingTop: "max(env(safe-area-inset-top), 20px)",
        paddingBottom: 16,
        paddingLeft: 24,
        paddingRight: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #1A1A1A",
      }}>
        <button
          onClick={onBack}
          style={{ background: "none", border: "none", color: "#666", fontSize: 13, padding: 0 }}
        >
          ← Home
        </button>
        <div style={{ fontSize: 12, color: "#666" }}>
          Review · {index + 1} of {total}
        </div>
        <div style={{ width: 52 }} />
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: "#1A1A1A" }}>
        <div style={{
          height: "100%",
          width: `${((index + 1) / total) * 100}%`,
          background: "#C8A97E",
          transition: "width 0.3s ease",
        }} />
      </div>

      {/* Card area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 24px 0" }}>

        <div style={{ width: "100%", maxWidth: 560, marginBottom: 12, textAlign: "center" }}>
          <span style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#3A3A3A",
          }}>
            {card.sectionTitle} · {card.pattern}
          </span>
        </div>

        <div
          onClick={() => setFlipped((f) => !f)}
          style={{
            width: "100%",
            maxWidth: 560,
            minHeight: 200,
            background: flipped ? "#0C180F" : "#111",
            border: `1px solid ${flipped ? card.sectionColor + "55" : "#1E1E1E"}`,
            borderRadius: 8,
            padding: "32px 28px",
            cursor: "pointer",
            transition: "background 0.25s ease, border-color 0.25s ease",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        >
          <div style={{
            fontSize: 10,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: flipped ? card.sectionColor : "#3A3A3A",
            marginBottom: 16,
            transition: "color 0.25s",
          }}>
            {flipped ? "Español" : "English — tap to reveal"}
          </div>
          <p style={{
            fontSize: "clamp(15px, 2.5vw, 18px)",
            lineHeight: 1.75,
            margin: 0,
            color: flipped ? "#F0EBE0" : "#888",
            transition: "color 0.25s",
          }}>
            {flipped ? card.spanish : card.english}
          </p>
        </div>

        {/* Grammar breakdown */}
        {flipped && (
          <div style={{ width: "100%", maxWidth: 560, marginTop: 10 }}>
            <button
              onClick={() => setShowBreakdown((b) => !b)}
              style={{
                background: "none",
                border: "none",
                color: "#555",
                fontSize: 12,
                letterSpacing: "0.04em",
                padding: "8px 0",
              }}
            >
              {showBreakdown ? "▾ Hide breakdown" : "▸ Grammar breakdown"}
            </button>
            {showBreakdown && (
              <div style={{
                background: "#080808",
                border: "1px solid #1A1A1A",
                borderRadius: 4,
                padding: "14px 18px",
                marginTop: 4,
              }}>
                {card.breakdown.map((line, i) => (
                  <div key={i} style={{
                    fontSize: 13,
                    color: "#777",
                    lineHeight: 1.6,
                    paddingLeft: 12,
                    borderLeft: `2px solid ${card.sectionColor}44`,
                    marginBottom: i < card.breakdown.length - 1 ? 10 : 0,
                  }}>
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{
        padding: "20px 24px",
        paddingBottom: "max(env(safe-area-inset-bottom), 20px)",
        maxWidth: 560,
        margin: "0 auto",
        width: "100%",
      }}>
        {!flipped ? (
          <button
            onClick={() => setFlipped(true)}
            style={{
              width: "100%",
              padding: "15px",
              background: "#C8A97E",
              border: "none",
              borderRadius: 4,
              color: "#0D0D0D",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            Reveal Spanish
          </button>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={gotIt}
              style={{
                flex: 1,
                padding: "15px",
                background: "#C8A97E",
                border: "none",
                borderRadius: 4,
                color: "#0D0D0D",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              ✓ Got it
            </button>
            <button
              onClick={advance}
              style={{
                flex: 1,
                padding: "15px",
                background: "none",
                border: "1px solid #2A2A2A",
                borderRadius: 4,
                color: "#888",
                fontSize: 13,
                letterSpacing: "0.04em",
              }}
            >
              Practice more
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
