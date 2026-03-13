import { useState, useEffect } from "react";
import { sections, totalCards } from "./data/sections";
import HomeView from "./views/HomeView";
import SectionView from "./views/SectionView";
import ReviewView from "./views/ReviewView";

export default function App() {
  const [view, setView] = useState("home");
  const [activeSection, setActiveSection] = useState(null);
  const [mastered, setMastered] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ns-mastered") || "{}");
    } catch {
      return {};
    }
  });
  const [reviewQueue, setReviewQueue] = useState([]);

  useEffect(() => {
    localStorage.setItem("ns-mastered", JSON.stringify(mastered));
  }, [mastered]);

  function toggleMastered(cardId) {
    setMastered((m) => {
      const next = { ...m };
      if (next[cardId]) delete next[cardId];
      else next[cardId] = true;
      return next;
    });
  }

  function startSection(id) {
    setActiveSection(id);
    setView("section");
  }

  function startReview() {
    const all = sections.flatMap((s) =>
      s.cards.map((c) => ({ ...c, sectionColor: s.color, sectionTitle: s.title }))
    );
    const unmastered = all.filter((c) => !mastered[c.id]);
    setReviewQueue(unmastered.sort(() => Math.random() - 0.5));
    setView("review");
  }

  const section = activeSection ? sections.find((s) => s.id === activeSection) : null;
  const masteredCount = Object.keys(mastered).length;

  if (view === "section" && section) {
    return (
      <SectionView
        section={section}
        mastered={mastered}
        toggleMastered={toggleMastered}
        onBack={() => { setView("home"); setActiveSection(null); }}
      />
    );
  }

  if (view === "review") {
    return (
      <ReviewView
        queue={reviewQueue}
        mastered={mastered}
        masteredCount={masteredCount}
        toggleMastered={toggleMastered}
        onBack={() => setView("home")}
      />
    );
  }

  return (
    <HomeView
      sections={sections}
      totalCards={totalCards}
      masteredCount={masteredCount}
      mastered={mastered}
      onStartSection={startSection}
      onStartReview={startReview}
    />
  );
}
