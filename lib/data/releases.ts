import type { Release } from "@/lib/types";
import { getArtistById } from "@/lib/data/artists";

const releases: Release[] = [
  {
    id: "rel-amber-static",
    title: "Amber Static",
    slug: "amber-static",
    type: "album",
    artistIds: ["art-marigold-static"],
    releaseDate: "2025-03-14",
    trackCount: 11,
    upc: "195081442201",
    primaryGenre: "Indie Rock",
    coverFrom: "#5d3fd3",
    coverTo: "#8a6ef0",
  },
  {
    id: "rel-low-light",
    title: "Low Light",
    slug: "low-light",
    type: "single",
    artistIds: ["art-marigold-static"],
    releaseDate: "2025-09-05",
    trackCount: 1,
    upc: "195081447703",
    primaryGenre: "Indie Rock",
    coverFrom: "#4a2fb0",
    coverTo: "#5d3fd3",
  },
  {
    id: "rel-salt-circuit",
    title: "Salt Circuit",
    slug: "salt-circuit",
    type: "ep",
    artistIds: ["art-coral-isnt-real"],
    releaseDate: "2024-11-08",
    trackCount: 5,
    upc: "195081439301",
    primaryGenre: "Dream Pop",
    coverFrom: "#1f6b41",
    coverTo: "#4fa374",
  },
  {
    id: "rel-halogen",
    title: "Halogen",
    slug: "halogen",
    type: "single",
    artistIds: ["art-coral-isnt-real"],
    releaseDate: "2026-06-28",
    trackCount: 1,
    upc: "195081461902",
    primaryGenre: "Dream Pop",
    coverFrom: "#164d2f",
    coverTo: "#1f6b41",
  },
  {
    id: "rel-roadside-psalms",
    title: "Roadside Psalms",
    slug: "roadside-psalms",
    type: "album",
    artistIds: ["art-theo-vantage"],
    releaseDate: "2024-06-21",
    trackCount: 12,
    upc: "195081431801",
    primaryGenre: "Folk",
    coverFrom: "#b8791b",
    coverTo: "#e0ab52",
  },
  {
    id: "rel-late-harvest",
    title: "Late Harvest",
    slug: "late-harvest",
    type: "single",
    artistIds: ["art-theo-vantage"],
    releaseDate: "2025-05-30",
    trackCount: 1,
    upc: "195081444905",
    primaryGenre: "Folk",
    coverFrom: "#8f5c14",
    coverTo: "#b8791b",
  },
  {
    id: "rel-cassette-garden",
    title: "Cassette Garden",
    slug: "cassette-garden",
    type: "ep",
    artistIds: ["art-nightbloom"],
    releaseDate: "2025-01-17",
    trackCount: 6,
    upc: "195081441003",
    primaryGenre: "Synth-Pop",
    coverFrom: "#5d3fd3",
    coverTo: "#c17fe8",
  },
  {
    id: "rel-undertow",
    title: "Undertow",
    slug: "undertow",
    type: "single",
    artistIds: ["art-nightbloom"],
    releaseDate: "2025-11-14",
    trackCount: 1,
    upc: "195081449207",
    primaryGenre: "Synth-Pop",
    coverFrom: "#4a2fb0",
    coverTo: "#8a6ef0",
  },
  {
    id: "rel-slow-bloom",
    title: "Slow Bloom",
    slug: "slow-bloom",
    type: "album",
    artistIds: ["art-lucia-ferra"],
    releaseDate: "2025-07-11",
    trackCount: 10,
    upc: "195081446104",
    primaryGenre: "R&B",
    coverFrom: "#b3402f",
    coverTo: "#e07a5f",
  },
  {
    id: "rel-half-light",
    title: "Half Light",
    slug: "half-light",
    type: "single",
    artistIds: ["art-lucia-ferra"],
    releaseDate: "2026-04-03",
    trackCount: 1,
    upc: "195081456308",
    primaryGenre: "R&B",
    coverFrom: "#8a2e21",
    coverTo: "#b3402f",
  },
  {
    id: "rel-gravel-road",
    title: "Gravel Road",
    slug: "gravel-road",
    type: "album",
    artistIds: ["art-the-low-fields"],
    releaseDate: "2024-09-27",
    trackCount: 13,
    upc: "195081436602",
    primaryGenre: "Americana",
    coverFrom: "#1f6b41",
    coverTo: "#7a9f4a",
  },
  {
    id: "rel-ember-iowa",
    title: "Ember, Iowa",
    slug: "ember-iowa",
    type: "single",
    artistIds: ["art-the-low-fields"],
    releaseDate: "2026-01-09",
    trackCount: 1,
    upc: "195081452906",
    primaryGenre: "Americana",
    coverFrom: "#155334",
    coverTo: "#1f6b41",
  },
  {
    id: "rel-static-pastoral",
    title: "Static Pastoral",
    slug: "static-pastoral",
    type: "ep",
    artistIds: ["art-kessler-wren"],
    releaseDate: "2025-12-05",
    trackCount: 4,
    upc: "195081450605",
    primaryGenre: "Ambient",
    coverFrom: "#524b40",
    coverTo: "#a39a89",
  },
  {
    id: "rel-night-swim",
    title: "Night Swim",
    slug: "night-swim",
    type: "single",
    artistIds: ["art-paper-moth"],
    releaseDate: "2026-06-25",
    trackCount: 1,
    upc: "195081461001",
    primaryGenre: "Bedroom Pop",
    coverFrom: "#4a2fb0",
    coverTo: "#d38fd3",
  },
  {
    id: "rel-soft-static",
    title: "Soft Static",
    slug: "soft-static",
    type: "ep",
    artistIds: ["art-paper-moth"],
    releaseDate: "2026-07-25",
    trackCount: 5,
    upc: "195081462503",
    primaryGenre: "Bedroom Pop",
    coverFrom: "#5d3fd3",
    coverTo: "#d38fd3",
  },
];

export function getReleases(): Release[] {
  return releases;
}

export function getReleaseById(id: string): Release | undefined {
  return releases.find((release) => release.id === id);
}

export function getReleasesByArtist(artistId: string): Release[] {
  return releases.filter((release) => release.artistIds.includes(artistId));
}

export function getReleaseArtistNames(release: Release): string {
  return release.artistIds
    .map((id) => getArtistById(id)?.name ?? "Unknown Artist")
    .join(", ");
}

export function getTotalTrackCount(): number {
  return releases.reduce((sum, release) => sum + release.trackCount, 0);
}

export function getReleasesSortedByDate(): Release[] {
  return [...releases].sort(
    (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime(),
  );
}
