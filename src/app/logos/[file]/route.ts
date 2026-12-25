import { partnerLogos } from "@/content/background";
import { skills } from "@/content/skills";

export const dynamic = "force-static";
export const dynamicParams = false;

const skillIcons = [skills.languages, ...skills.technical.map((group) => group.skills)]
  .flat()
  .flatMap(({ icon }) => icon ?? []);

/** Skills sit on a dark background and partner logos on a light one, so each set has its own colour. */
const files = new Map(
  [
    ...skillIcons.map(({ slug, path }) => ({ file: `${slug}.svg`, path, fill: "#bcc2d4" })),
    ...partnerLogos.map(({ slug, path }) => ({ file: `${slug}-dark.svg`, path, fill: "#10172c" })),
  ].map((logo) => [logo.file, logo]),
);

/** One small file per logo, so a page only loads them as their section comes near. */
export function generateStaticParams() {
  return Array.from(files.keys(), (file) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const logo = files.get((await params).file);
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${logo?.fill}"><path d="${logo?.path}"/></svg>`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
}
