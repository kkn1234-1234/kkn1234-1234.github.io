import type { StaticImageData } from "next/image";
import { PhoneOrWide } from "../phone-or-wide";

/** A real capture of the running app, with a closer one for phones. */
export function Screen({ wide, phone, alt }: { wide: StaticImageData; phone: StaticImageData; alt: string }) {
  return (
    <PhoneOrWide
      image={{ src: wide, alt, sizes: "(min-width: 64rem) 660px, 92vw", quality: 85, className: "w-full" }}
      phone={phone}
    />
  );
}
