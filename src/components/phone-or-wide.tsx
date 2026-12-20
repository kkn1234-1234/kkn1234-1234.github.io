"use client";

import { getImageProps, type StaticImageData } from "next/image";

/** The browser picks one source before downloading, so phones never fetch the desktop capture. */
export function PhoneOrWide({ image, phone }: { image: Parameters<typeof getImageProps>[0]; phone: StaticImageData }) {
  const { props: wide } = getImageProps(image);
  const { props: narrow } = getImageProps({ ...image, src: phone, sizes: "(min-width: 25rem) 384px, 92vw" });

  return (
    <picture>
      <source
        media="(max-width: 39.99rem)"
        srcSet={narrow.srcSet}
        sizes={narrow.sizes}
        width={narrow.width}
        height={narrow.height}
      />
      <img {...wide} alt={image.alt} />
    </picture>
  );
}
