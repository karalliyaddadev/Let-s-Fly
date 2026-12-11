import { apiUrl, backendTimeout } from "@/lib/api-url";

export type AdminSlide = { id: string; title: string; link: string; active: boolean; desktop: string; mobile: string };

/** The CMS home slides, read on the server so the first photo is in the page from the start. Empty if the API is down. */
export async function getHeroSlides(): Promise<AdminSlide[]> {
  try {
    const response = await fetch(apiUrl("/hero"), { next: { revalidate: 60 }, signal: backendTimeout() });
    if (!response.ok) return [];
    const data: { slides?: AdminSlide[] } = await response.json();
    return Array.isArray(data.slides) ? data.slides.filter((s) => s && s.active && s.desktop && s.mobile) : [];
  } catch {
    return [];
  }
}
