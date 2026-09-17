import { siteConfig } from "@/lib/site";

/**
 * Google AdSense Auto Ads loader. Google's site review looks for this exact
 * tag in the document head (the `client=ca-pub-…` query string is the match).
 * A native <script> is used on purpose: next/script injects `data-nscript`,
 * which AdSense has historically failed to recognise.
 */
export function AdSenseScript() {
  if (!siteConfig.adsensePublisherId) return null;

  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${siteConfig.adsensePublisherId}`}
      crossOrigin="anonymous"
    />
  );
}
