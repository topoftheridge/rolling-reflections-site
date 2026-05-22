import Image from "next/image";

// Hero background — replace /hero-bg.jpg once client uploads image
export default function HeroBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <Image
        src="/rollingreflectionsdetailinghero.png"
        alt=""
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative">{children}</div>
    </div>
  );
}
