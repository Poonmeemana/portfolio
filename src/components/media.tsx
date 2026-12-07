import Image from "next/image";

// Shows the image if there is one, otherwise a striped placeholder with the
// title's initials, so cards keep their shape until real photos arrive.
export function Media({
  image,
  title,
  className = "",
  sizes,
  priority = false,
}: {
  image?: { src: string; alt: string; position?: string };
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
          style={image.position ? { objectPosition: image.position } : undefined}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const initials = title
    .split(/[\s.]+/)
    .filter((word) => /^[A-Za-z0-9]/.test(word))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <div
      aria-hidden
      className={`flex items-center justify-center bg-surface-2 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.03)_0_1px,transparent_1px_11px)] ${className}`}
    >
      <span className="font-display text-6xl font-extrabold tracking-tighter text-accent/25">
        {initials}
      </span>
    </div>
  );
}
