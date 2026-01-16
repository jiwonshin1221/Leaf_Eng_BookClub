import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import clubsData from "@/data/clubs.json";

interface AppState {
  joinedClubs: string[];
  savedWords: string[];
  leafStage: number; // 0-1 (Seed), 2-4 (Sprout), 5-9 (Sapling), 10+ (Tree)
  joinClub: (clubId: string) => void;
  saveWord: (wordId: string) => void;
  isClubJoined: (clubId: string) => boolean;
  isWordSaved: (wordId: string) => boolean;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [joinedClubs, setJoinedClubs] = useState<string[]>([]);
  const [savedWords, setSavedWords] = useState<string[]>([]);

  // Calculate leaf stage based on clubs joined
  const leafStage = joinedClubs.length * 2; // Simple progress mechanic for demo

  const joinClub = (clubId: string) => {
    if (joinedClubs.includes(clubId)) return;
    setJoinedClubs((prev) => [...prev, clubId]);
  };

  const saveWord = (wordId: string) => {
    if (savedWords.includes(wordId)) return;
    setSavedWords((prev) => [...prev, wordId]);
  };

  const isClubJoined = (clubId: string) => joinedClubs.includes(clubId);
  const isWordSaved = (wordId: string) => savedWords.includes(wordId);

  return (
    <AppContext.Provider
      value={{
        joinedClubs,
        savedWords,
        leafStage,
        joinClub,
        saveWord,
        isClubJoined,
        isWordSaved,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
