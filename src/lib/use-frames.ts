"use client";

import { useSyncExternalStore } from "react";
import { FRAMES } from "./frames";

// One random order of the 23 frames per page load, shared by the intro and the hero.
// The server renders the default order; the browser swaps in the shuffle right after hydration
// (same 23 files, so nothing is downloaded twice).
let order: string[] | undefined;

function shuffle() {
  const a = [...FRAMES];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const subscribe = () => () => {};

export function useFrames() {
  return useSyncExternalStore(subscribe, () => (order ??= shuffle()), () => FRAMES);
}
