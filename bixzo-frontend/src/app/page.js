import HomePage from "@/pages/Home/HomePage";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export async function generateMetadata() {
  try {
    const res = await fetch(`${API_BASE_URL}/seo/public/PAGE`, {
      cache: "no-store",
    });

    if (!res.ok) return {};

    const json = await res.json();
    const records = Array.isArray(json?.data) ? json.data : [];

    const seo =
      records.find(
        (item) =>
          item.seo_title?.trim().toLowerCase() === "home" ||
          item.entity?.slug?.trim().toLowerCase() === "home"
      ) || records[0];

    if (!seo) return {};

    return {
      title: seo.seo_title || undefined,
      description: seo.meta_description || undefined,
      keywords: Array.isArray(seo.keywords) ? seo.keywords : undefined,
      alternates: seo.canonical_url
        ? { canonical: seo.canonical_url }
        : undefined,
      robots: {
        index: seo.robots_index !== false,
        follow: seo.robots_follow !== false,
      },
      openGraph: {
        title: seo.og_title || seo.seo_title || undefined,
        description: seo.og_description || seo.meta_description || undefined,
        type: seo.og_type || "website",
        images: seo.og_image_url ? [{ url: seo.og_image_url }] : undefined,
      },
      twitter: {
        card: seo.twitter_card || "summary_large_image",
        title: seo.twitter_title || seo.og_title || seo.seo_title || undefined,
        description:
          seo.twitter_description ||
          seo.og_description ||
          seo.meta_description ||
          undefined,
        images:
          seo.twitter_image_url || seo.og_image_url
            ? [seo.twitter_image_url || seo.og_image_url]
            : undefined,
      },
    };
  } catch (error) {
    console.error("[SEO] Failed to fetch server metadata:", error);
    return {};
  }
}

export default function Home() {
  return <HomePage />;
}