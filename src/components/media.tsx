import Image from "next/image";

// Shows the image if there is one, otherwise a neutral placeholder with the
// title's initials, so cards keep their shape until real photos arrive.
export function Media({
  image,
  title,
  className = "",
  sizes,
  priority = false,
}: {
  image?: { src: string; alt: string };
  title: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  const initials = title
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <div
      aria-hidden
      className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgb(45_212_191/0.18),transparent_60%),linear-gradient(135deg,var(--surface-2),var(--surface))] ${className}`}
    >
      <span className="font-display text-5xl font-bold text-accent/40">
        {initials}
      </span>
    </div>
  );
}
