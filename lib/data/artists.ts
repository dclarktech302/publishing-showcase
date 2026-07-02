import type { Artist } from "@/lib/types";

const artists: Artist[] = [
  {
    id: "art-marigold-static",
    name: "Marigold Static",
    slug: "marigold-static",
    genres: ["Indie Rock", "Alternative"],
    hometown: "Columbus, OH",
    joinedDate: "2023-11-02",
    bio: "A five-piece indie rock outfit built around fuzzed-out guitars and unusually direct lyricism. Fieldnote's first signing, still its steadiest earner.",
    accentFrom: "#5d3fd3",
    accentTo: "#8a6ef0",
  },
  {
    id: "art-coral-isnt-real",
    name: "Coral Isn't Real",
    slug: "coral-isnt-real",
    genres: ["Dream Pop", "Shoegaze"],
    hometown: "Richmond, VA",
    joinedDate: "2024-04-18",
    bio: "Solo project of producer Jess Okafor. Reverb-heavy, melody-first records made almost entirely in a converted garage studio.",
    accentFrom: "#1f6b41",
    accentTo: "#4fa374",
  },
  {
    id: "art-theo-vantage",
    name: "Theo Vantage",
    slug: "theo-vantage",
    genres: ["Folk", "Singer-Songwriter"],
    hometown: "Asheville, NC",
    joinedDate: "2023-08-30",
    bio: "Touring songwriter with a decade of DIY releases before signing to Fieldnote. Writes plainly about small towns and leaving them.",
    accentFrom: "#b8791b",
    accentTo: "#e0ab52",
  },
  {
    id: "art-nightbloom",
    name: "Nightbloom",
    slug: "nightbloom",
    genres: ["Synth-Pop", "Electronic"],
    hometown: "Austin, TX",
    joinedDate: "2024-09-10",
    bio: "Duo of Marcus Idehen and Sasha Klein. Analog synths, drum machines, and a shared obsession with late-80s soundtrack scores.",
    accentFrom: "#5d3fd3",
    accentTo: "#c17fe8",
  },
  {
    id: "art-lucia-ferra",
    name: "Lucia Ferra",
    slug: "lucia-ferra",
    genres: ["R&B", "Soul"],
    hometown: "Newark, NJ",
    joinedDate: "2025-01-22",
    bio: "Vocalist and multi-instrumentalist whose debut album drew comparisons to early Erykah Badu. Fieldnote's newest full roster signing.",
    accentFrom: "#b3402f",
    accentTo: "#e07a5f",
  },
  {
    id: "art-the-low-fields",
    name: "The Low Fields",
    slug: "the-low-fields",
    genres: ["Americana", "Alt-Country"],
    hometown: "Tulsa, OK",
    joinedDate: "2023-05-14",
    bio: "Four-piece alt-country band known for long-form live sets and a devoted regional following across the Midwest.",
    accentFrom: "#1f6b41",
    accentTo: "#7a9f4a",
  },
  {
    id: "art-kessler-wren",
    name: "Kessler Wren",
    slug: "kessler-wren",
    genres: ["Ambient", "Experimental"],
    hometown: "Portland, OR",
    joinedDate: "2025-06-02",
    bio: "Self-produced ambient composer working in modular synthesis and field recording. Smallest audience on the roster, most fiercely loyal.",
    accentFrom: "#6b6357",
    accentTo: "#a39a89",
  },
  {
    id: "art-paper-moth",
    name: "Paper Moth",
    slug: "paper-moth",
    genres: ["Bedroom Pop"],
    hometown: "Burlington, VT",
    joinedDate: "2025-11-19",
    bio: "Fieldnote's most recent signing. Lo-fi bedroom recordings built from voice memos, now finding a bigger studio sound.",
    accentFrom: "#5d3fd3",
    accentTo: "#d38fd3",
  },
];

export function getArtists(): Artist[] {
  return artists;
}

export function getArtistById(id: string): Artist | undefined {
  return artists.find((artist) => artist.id === id);
}

export function getArtistBySlug(slug: string): Artist | undefined {
  return artists.find((artist) => artist.slug === slug);
}
