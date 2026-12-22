import { useState } from "react";

function readDraft(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null; // storage unavailable: drafts still survive a language switch, not a refresh
  }
}

// Editor code that survives switching language or problem, and refreshing the tab.
// An emptied editor goes back to the starter code on refresh.
function useCodeDraft(draftKey, starterCode = "") {
  const key = `codearena-draft:${draftKey}`;
  const [drafts, setDrafts] = useState({});
  const code = drafts[key] ?? (readDraft(key) || starterCode);

  const setCode = (value = "") => {
    setDrafts((current) => ({ ...current, [key]: value }));
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // storage full or unavailable: the draft just won't survive a refresh
    }
  };

  return [code, setCode];
}

export default useCodeDraft;
