import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/features/fade-in";
import { SplitBar } from "@/components/features/royalties/split-bar";
import { getReleasesSortedByDate, getReleaseArtistNames } from "@/lib/data/releases";
import { getRoyaltySplitByRelease } from "@/lib/data/royalties";
import { formatDate } from "@/lib/format";

export function SplitsList() {
  const releases = getReleasesSortedByDate();

  return (
    <div className="flex flex-col gap-4">
      {releases.map((release, index) => {
        const split = getRoyaltySplitByRelease(release.id);
        if (!split) return null;

        return (
          <FadeIn key={release.id} index={index}>
            <Card>
              <CardContent className="py-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-serif text-lg text-foreground">
                        {release.title}
                      </h3>
                      <Badge variant="muted" className="uppercase">
                        {release.type}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {getReleaseArtistNames(release)} · effective{" "}
                      {formatDate(split.effectiveDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <SplitBar participants={split.participants} />
                </div>

                {split.notes ? (
                  <p className="mt-3 text-xs text-muted-foreground italic">
                    {split.notes}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          </FadeIn>
        );
      })}
    </div>
  );
}
