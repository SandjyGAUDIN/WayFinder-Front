import { useEffect, useState } from "react";
import { getTeamBannerObjectUrl } from "../services/teams.ts";

export function useTeamBanner(
  teamId: number,
  hasBanner: boolean,
): string | null {
  const [bannerUrl, setBannerUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false,
      activeUrl: string | null = null;

    if (hasBanner) {
      getTeamBannerObjectUrl(teamId)
        .then((url) => {
          if (cancelled) {
            if (url) {
              URL.revokeObjectURL(url);
            }
          } else {
            activeUrl = url;
            setBannerUrl(url);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setBannerUrl(null);
          }
        });
    } else {
      setBannerUrl(null);
    }

    return () => {
      cancelled = true;
      if (activeUrl) {
        URL.revokeObjectURL(activeUrl);
      }
    };
  }, [teamId, hasBanner]);

  return bannerUrl;
}
