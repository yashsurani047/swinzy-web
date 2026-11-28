import Image from "next/image";

/** Clean light device frame. Screenshots are served as-is (no re-compression) so they stay crisp and bright. */
export default function Phone({ src, alt, className = "", priority = false, crop = false }: { src: string; alt: string; className?: string; priority?: boolean; crop?: boolean }) {
  return (
    <div className={`rounded-[2.2rem] bg-white p-[6px] shadow-[0_24px_50px_-24px_rgba(24,31,31,.28)] ring-1 ring-black/[.06] sm:rounded-[2.6rem] sm:p-[7px] ${className}`}>
      <Image
        src={`/screens/${src}.webp`}
        alt={alt}
        width={640}
        height={1391}
        priority={priority}
        unoptimized
        className={`block w-full rounded-[1.9rem] sm:rounded-[2.2rem] ${crop ? "h-full object-cover object-top" : "h-auto"}`}
      />
    </div>
  );
}
