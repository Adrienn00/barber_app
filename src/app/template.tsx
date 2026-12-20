"use client";

import { type ReactNode, useEffect, useState } from "react";

// Igaz, ha az app már betöltődött ebben a lapban (azóta minden oldal appon belüli lapozás)
let appLoaded = false;

// Minden oldalváltáskor újra létrejön (a layouttal ellentétben), így az oldal finoman beúszik.
// Az app megnyitásakor (első betöltés) nincs beúszás: az oldal azonnal látszik.
// A frissítés (pl. élő adatfrissítés) nem hozza létre újra – ott nincs animáció.
export default function Template({ children }: { children: ReactNode }) {
  // Első betöltéskor hamis – ugyanaz, mint a szerveren készült oldalban
  const [animate] = useState(() => appLoaded);
  useEffect(() => {
    appLoaded = true;
  }, []);

  return <div className={`flex flex-1 flex-col ${animate ? "ct-page" : ""}`}>{children}</div>;
}
