import type { MetadataRoute } from 'next';
import { showLocalGuide } from '../content/business';
import { absoluteUrl } from '../lib/paths';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/rooms/', '/breakfast/', ...(showLocalGuide ? ['/local-guide/'] : []), '/house-rules/', '/contact/'].flatMap(
    (path) => {
      const url = absoluteUrl(path);
      return url ? [{ url }] : [];
    },
  );
}
