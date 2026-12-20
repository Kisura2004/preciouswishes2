interface AdSenseBannerProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'horizontal' | 'rectangle';
  className?: string;
  minHeight?: string;
}

/**
 * Active ad slot rendering is intentionally disabled while ads are not being run.
 * Site-level Google AdSense verification (<meta google-adsense-account>, ads.txt,
 * and the verification script in index.html) remains intact for review.
 */
export default function AdSenseBanner(_props: AdSenseBannerProps) {
  return null;
}
