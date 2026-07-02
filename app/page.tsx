import { getArtists } from "@/lib/data/artists";
import { getReleases } from "@/lib/data/releases";
import { getLatestMonth } from "@/lib/data/analytics";
import { SplashHero } from "@/components/features/splash/splash-hero";

export default function SplashPage() {
  const artistCount = getArtists().length;
  const releaseCount = getReleases().length;
  const latestMonth = getLatestMonth();
  const monthlyStreams = `${(latestMonth.streams / 1_000_000).toFixed(1)}M`;

  return (
    <SplashHero
      artistCount={artistCount}
      releaseCount={releaseCount}
      monthlyStreams={monthlyStreams}
    />
  );
}
