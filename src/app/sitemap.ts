import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";
import { facialParalysis } from "@/content/research";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** The GitHub Pages build serves every page with a trailing slash. */
const slash = process.env.NEXT_PUBLIC_DEPLOY_TARGET === "github-pages" ? "/" : "";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...caseStudies.map(({ slug }) => `/work/${slug}`), facialParalysis.path].map((path) => ({
    url: path ? `${site.url}${path}${slash}` : `${site.url}/`,
  }));
}
