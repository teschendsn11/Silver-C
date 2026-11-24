import { PostDoc, RuleDoc, PageDoc } from "./types";

const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3050";

export async function getPosts(limit = 10): Promise<PostDoc[]> {
  try {
    const res = await fetch(
      `${CMS_URL}/api/posts?where[_status][equals]=published&sort=-publishedAt&limit=${limit}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.docs || [];
  } catch (error) {
    console.warn("Failed to fetch posts from CMS:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<PostDoc | null> {
  try {
    const res = await fetch(
      `${CMS_URL}/api/posts?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.docs?.[0] || null;
  } catch (error) {
    console.warn(`Failed to fetch post '${slug}' from CMS:`, error);
    return null;
  }
}

export async function getRules(): Promise<RuleDoc[]> {
  try {
    const res = await fetch(
      `${CMS_URL}/api/rules?where[_status][equals]=published&sort=order`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.docs || [];
  } catch (error) {
    console.warn("Failed to fetch rules from CMS:", error);
    return [];
  }
}

export async function getRuleBySlug(slug: string): Promise<RuleDoc | null> {
  try {
    const res = await fetch(
      `${CMS_URL}/api/rules?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.docs?.[0] || null;
  } catch (error) {
    console.warn(`Failed to fetch rule '${slug}' from CMS:`, error);
    return null;
  }
}

export async function getPageBySlug(slug: string): Promise<PageDoc | null> {
  try {
    const res = await fetch(
      `${CMS_URL}/api/pages?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.docs?.[0] || null;
  } catch (error) {
    console.warn(`Failed to fetch page '${slug}' from CMS:`, error);
    return null;
  }
}

export function getCmsMediaUrl(url?: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${CMS_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}
