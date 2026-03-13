import { useState } from "react";

export default function SectionView({ section, mastered, toggleMastered, onBack }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const card = section.cards[index];
  const isLast = index === section.cards.length - 1;
  const isMastered = mastered[card.id];

  function next() {
    if (!isLast) {
      setIndex((i) => i + 1);
      setFlipped(false);
      setShowBreakdown(false);
    } else {
      onBack();
    }
  }

  function prev() {
    if (index > 0) {
      setIndex((i) => i - 1);
      setFlipped(false);
      setShowBreakdown(false);
    }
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
          style={{ background: "none", border: "none", color: "#666", fontSize: 13, padding: 0, letterSpacing: "0.02em" }}
        >
          ← Back
        </button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#C8A97E", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {section.emoji} {section.title}
          </div>
          <div style={{ fontSize: 10, color: "#3A3A3A", marginTop: 3 }}>
            {index + 1} of {section.cards.length}
          </div>
        </div>
        <button
          onClick={() => toggleMastered(card.id)}
          style={{
            background: "none",
            border: `1px solid ${isMastered ? "#C8A97E" : "#2A2A2A"}`,
            color: isMastered ? "#C8A97E" : "#555",
            borderRadius: 3,
            padding: "5px 10px",
            fontSize: 11,
            letterSpacing: "0.04em",
          }}
        >
          {isMastered ? "✓ Got it" : "Mark done"}
        </button>
      </div>

      {/* Section progress bar */}
      <div style={{ height: 2, background: "#1A1A1A" }}>
        <div style={{
          height: "100%",
          width: `${((index + 1) / section.cards.length) * 100}%`,
          background: section.color,
          transition: "width 0.3s ease",
        }} />
      </div>

      {/* Pattern label */}
      <div style={{ padding: "16px 24px 0", textAlign: "center" }}>
        <span style={{
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#444",
          border: "1px solid #1E1E1E",
          padding: "4px 10px",
          borderRadius: 2,
        }}>
          {card.pattern}
        </span>
      </div>

      {/* Card */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 24px 0" }}>
        <div
          onClick={() => setFlipped((f) => !f)}
          style={{
            width: "100%",
            maxWidth: 560,
            minHeight: 200,
            background: flipped ? "#0C180F" : "#111",
            border: `1px solid ${flipped ? section.color + "55" : "#1E1E1E"}`,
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
            color: flipped ? section.color : "#3A3A3A",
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
          <div style={{ width: "100%", maxWidth: 560, marginTop: 12 }}>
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
                    borderLeft: `2px solid ${section.color}44`,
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

      {/* Nav */}
      <div style={{
        padding: "20px 24px",
        paddingBottom: "max(env(safe-area-inset-bottom), 20px)",
        display: "flex",
        gap: 10,
        maxWidth: 560,
        margin: "0 auto",
        width: "100%",
      }}>
        <button
          onClick={prev}
          disabled={index === 0}
          style={{
            flex: 1,
            padding: "14px",
            background: "none",
            border: "1px solid #1E1E1E",
            borderRadius: 4,
            color: index === 0 ? "#2A2A2A" : "#666",
            fontSize: 13,
          }}
        >
          ← Prev
        </button>

        {!flipped ? (
          <button
            onClick={() => setFlipped(true)}
            style={{
              flex: 2,
              padding: "14px",
              background: section.color,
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
          <button
            onClick={next}
            style={{
              flex: 2,
              padding: "14px",
              background: isLast ? "#C8A97E" : "#1A1A1A",
              border: "none",
              borderRadius: 4,
              color: isLast ? "#0D0D0D" : "#F0EBE0",
              fontSize: 13,
              letterSpacing: "0.04em",
            }}
          >
            {isLast ? "Finish section ✓" : "Next →"}
          </button>
        )}
      </div>
    </div>
  );
}
