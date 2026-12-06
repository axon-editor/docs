import Image from "next/image";

export function Screenshot({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="docs-screenshot docs-motion-item not-prose my-10 min-w-0 max-w-full overflow-hidden rounded-xl border">
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1200}
        sizes="(min-width: 1024px) 900px, 100vw"
        className="block h-auto w-full max-w-full"
      />
      <figcaption className="border-t px-4 py-3 text-sm leading-6">
        {caption}
      </figcaption>
    </figure>
  );
}
