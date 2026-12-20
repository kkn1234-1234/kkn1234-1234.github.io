import Image from "next/image";
import type { Shot } from "@/content/projects";
import { PhoneOrWide } from "./phone-or-wide";

/** `lead` marks the first screenshot on a page, which loads straight away. */
export function ShotFigure({ shot, sizes, lead = false }: { shot: Shot; sizes: string; lead?: boolean }) {
  const image = {
    src: shot.src,
    alt: shot.alt,
    sizes,
    quality: 85,
    className: "w-full",
    loading: lead ? "eager" : "lazy",
    fetchPriority: lead ? "high" : "auto",
  } as const;

  return (
    <figure>
      <div className={`shot ${shot.phone ? "max-sm:mx-auto max-sm:max-w-96" : ""}`}>
        {shot.phone ? <PhoneOrWide image={image} phone={shot.phone} /> : <Image {...image} alt={shot.alt} />}
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">{shot.caption}</figcaption>
    </figure>
  );
}
