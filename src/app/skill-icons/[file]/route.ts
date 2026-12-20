import { skills } from "@/content/skills";

export const dynamic = "force-static";
export const dynamicParams = false;

const icons = [skills.languages, ...skills.technical.map((group) => group.skills)]
  .flat()
  .flatMap(({ icon }) => icon ?? []);

/** One small file per icon, so a page only loads them as the skills section comes near. */
export function generateStaticParams() {
  return icons.map((icon) => ({ file: `${icon.slug}.svg` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const path = icons.find((icon) => `${icon.slug}.svg` === file)?.path;
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#bcc2d4"><path d="${path}"/></svg>`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
}
