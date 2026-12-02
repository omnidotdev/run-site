import ogImage from "@/assets/og/og-image.png?url";
import app from "@/lib/config/app.config";
import { BASE_URL } from "@/lib/config/env.config";

/**
 * Default share image, imported so Vite fingerprints its URL
 * (`/assets/og-image-<hash>.png`). Link previews cache an image by URL for days, so
 * a changed image must get a new URL, and the hash does that automatically.
 * The unversioned `public/og-image.png` copy keeps serving links already shared
 */
const DEFAULT_OG_IMAGE = BASE_URL
  ? new URL(ogImage, BASE_URL).toString()
  : ogImage;

interface Params {
  title?: string;
  description?: string;
  url?: string;
}

const createMetaTags = ({
  title: _title,
  description: _description,
  url: _url,
}: Params = {}) => {
  const title = _title ? `${_title} | ${app.name}` : app.name,
    description = _description ?? app.description,
    url = _url ?? BASE_URL;

  const tags = [
    { title },
    { name: "description", content: description },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:creator", content: "@omnidotdev" },
    { name: "twitter:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: app.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
  ];

  return tags;
};

export default createMetaTags;
