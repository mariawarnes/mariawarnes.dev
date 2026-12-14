import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    summary: z.string(),
    /** A local path or a hotlinked URL, such as the project's og:image. */
    image: z.string(),
    /** Local copy shown if a hotlinked image fails to load. */
    fallbackImage: z.string().optional(),
    imageAlt: z.string(),
    url: z.string().url().optional(),
    /** Show the live site in a phone frame. Defaults to on for apps and websites with a url. */
    livePreview: z.boolean().optional(),
    repo: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    order: z.number().optional(),
    category: z.enum(["App", "Website", "Skyrim mod"]),
    /** What the project is about, as opposed to what it is built with. */
    themes: z
      .array(z.enum(["Accessibility", "Food", "Gaming", "Languages", "TTRPGs"]))
      .default([]),
  }),
});

export const collections = {
  projects,
};
