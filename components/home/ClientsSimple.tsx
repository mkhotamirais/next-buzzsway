import Image from "next/image";
import { useTranslations } from "next-intl";

const LOGOS = [
  { label: "rfas", src: "/images/logos/logo-rfas.png" },
  { label: "osmerynne", src: "/images/logos/logo-osmerynne.png" },
];

export default function ClientsSimple() {
  const t = useTranslations("clients");

  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="relative border-y border-line bg-bg py-14 sm:py-16 border"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand/50 to-transparent" />

      <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4">
        <h2 id="clients-title" className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          {t("title")}
        </h2>

        <ul className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-y-8 sm:divide-x sm:divide-line">
          {LOGOS.map((logo) => (
            <li key={logo.label} className="px-2 sm:px-8">
              <Image
                src={logo.src}
                alt={logo.label}
                width={360}
                height={120}
                className="h-34 w-auto object-contain opacity-60 brightness-0 invert hover:opacity-100 sm:h-40 sm:w-44"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
