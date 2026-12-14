import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export async function getSortedProjects(): Promise<Project[]> {
  return (await getCollection("projects")).sort(
    (a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity),
  );
}

export function projectSlug(project: Project): string {
  return project.data.slug ?? project.id.replace(/\.(md|mdx)$/, "");
}

export function liveLinkLabel(url: string): string {
  return new URL(url).hostname.endsWith("nexusmods.com")
    ? "View on Nexus Mods"
    : "View live project";
}

export const AI_TAGS = ["AI generated", "AI assisted"] as const;

/** The project's AI tag, if it has one. */
export function aiTag(project: Project): string | undefined {
  return project.data.tags.find((tag) =>
    (AI_TAGS as readonly string[]).includes(tag),
  );
}

/** Tags other than the AI tags: the technologies and topics. */
export function techTags(project: Project): string[] {
  return project.data.tags.filter(
    (tag) => !(AI_TAGS as readonly string[]).includes(tag),
  );
}

/** Whether the project page should embed the live site in a phone frame. */
export function hasLivePreview(project: Project): boolean {
  const { url, category, livePreview } = project.data;
  if (!url) return false;
  if (livePreview !== undefined) return livePreview;
  return category !== "Skyrim mod" && !new URL(url).hostname.endsWith("nexusmods.com");
}
