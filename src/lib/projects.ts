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
