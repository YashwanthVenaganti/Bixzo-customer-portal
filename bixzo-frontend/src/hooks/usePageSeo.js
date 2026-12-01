"use client";

import { useEffect, useState } from "react";
import { seoService, SEO_ENTITY_TYPES } from "@/api/seoService";

function upsertMetaTag(attributeName, attributeValue, content) {
  if (typeof document === "undefined") return;

  const selector = `meta[${attributeName}="${attributeValue}"]`;
  let tag = document.head.querySelector(selector);

  if (!content) {
    if (tag) tag.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

function upsertCanonicalLink(url) {
  if (typeof document === "undefined") return;

  let link = document.head.querySelector('link[rel="canonical"]');

  if (!url) {
    if (link) link.remove();
    return;
  }

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", url);
}

function upsertStructuredData(structuredData) {
  if (typeof document === "undefined") return;

  const scriptId = "page-seo-structured-data";
  let script = document.getElementById(scriptId);

  if (!structuredData) {
    if (script) script.remove();
    return;
  }

  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(structuredData);
}

export function usePageSeo(
  entityType = SEO_ENTITY_TYPES.PAGE,
  matchIdentifier = "",
  pageLabel = ""
) {
  const [seoList, setSeoList] = useState([]);
  const [seo, setSeo] = useState(null);

  useEffect(() => {
    const label =
      pageLabel || `${entityType}${matchIdentifier ? `:${matchIdentifier}` : ""}`;
    let active = true;
    const controller = new AbortController();

    const fetchSeo = async () => {
      try {
        const list = await seoService.getPublicSeoByEntityType(entityType, {
          signal: controller.signal,
        });

        if (!active) return;

        const records = Array.isArray(list) ? list : [];
        setSeoList(records);

        if (matchIdentifier) {
          const term = String(matchIdentifier).trim().toLowerCase();
          const matched =
            records.find(
              (item) =>
                item.entity_id?.toLowerCase() === term ||
                item.entity?.slug?.toLowerCase() === term ||
                item.entity?.title?.toLowerCase() === term ||
                item.seo_title?.toLowerCase() === term
            ) || null;

          setSeo(matched);
        } else {
          setSeo(records[0] || null);
        }
      } catch (error) {
        if (
          !active ||
          error?.name === "CanceledError" ||
          error?.name === "AbortError" ||
          error?.code === "ERR_CANCELED"
        ) {
          return;
        }

        console.error(`[SEO] Failed to load ${label}:`, error);
        setSeoList([]);
        setSeo(null);
      }
    };

    fetchSeo();

    return () => {
      active = false;
      controller.abort();
    };
  }, [entityType, matchIdentifier, pageLabel]);

  useEffect(() => {
    if (!seo || typeof document === "undefined") return;

    if (seo.seo_title) {
      document.title = seo.seo_title;
    }

    upsertMetaTag("name", "description", seo.meta_description);
    upsertMetaTag(
      "name",
      "keywords",
      Array.isArray(seo.keywords) ? seo.keywords.join(", ") : seo.keywords
    );

    const robotsContent = `${seo.robots_index !== false ? "index" : "noindex"}, ${
      seo.robots_follow !== false ? "follow" : "nofollow"
    }`;
    upsertMetaTag("name", "robots", robotsContent);

    upsertCanonicalLink(seo.canonical_url);

    upsertMetaTag("property", "og:title", seo.og_title || seo.seo_title);
    upsertMetaTag(
      "property",
      "og:description",
      seo.og_description || seo.meta_description
    );
    upsertMetaTag("property", "og:image", seo.og_image_url);
    upsertMetaTag("property", "og:type", seo.og_type || "website");

    upsertMetaTag("name", "twitter:card", seo.twitter_card || "summary_large_image");
    upsertMetaTag(
      "name",
      "twitter:title",
      seo.twitter_title || seo.og_title || seo.seo_title
    );
    upsertMetaTag(
      "name",
      "twitter:description",
      seo.twitter_description || seo.og_description || seo.meta_description
    );
    upsertMetaTag(
      "name",
      "twitter:image",
      seo.twitter_image_url || seo.og_image_url
    );

    upsertStructuredData(seo.structured_data);
  }, [seo]);

  return { seo, seoList };
}

export default usePageSeo;