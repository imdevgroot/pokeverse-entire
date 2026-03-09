import type { Metadata } from "next";
import WindsWavesClient from "./WindsWavesClient";

export const metadata: Metadata = {
  title: "Pokemon Winds & Waves — PokePortal v3",
  description: "Complete guide for Pokemon Winds & Waves — new Pokemon, region, characters, trailers, starters, and all the latest news.",
};

export default function WindsWavesPage() {
  return <WindsWavesClient />;
}
