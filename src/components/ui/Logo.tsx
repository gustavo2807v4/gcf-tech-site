import Image from "next/image";
import logo from "../../../public/brand/gcf-tech-logo.png";
import logoFull from "../../../public/brand/gcf-tech-logo-full.png";

/** Logotipo oficial (arquivo original recortado, sem alterações de forma ou cor). */
export function Logo({ className = "", priority = false, full = false }: { className?: string; priority?: boolean; full?: boolean }) {
  return (
    <Image
      src={full ? logoFull : logo}
      alt="GCF Tech"
      priority={priority}
      sizes={full ? "240px" : "140px"}
      className={`h-auto select-none ${className}`}
    />
  );
}
