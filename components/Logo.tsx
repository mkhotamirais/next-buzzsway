import { cn } from "cn";
import Image from "next/image";
import React from "react";

type Props = {
  className?: string;
  onClick?: () => void;
};

export default function Logo({ className, onClick }: Props) {
  return (
    <a href="#home" onClick={onClick} className={cn("text-fg", className)} aria-label="Buzzsway">
      <Image
        src="/images/logos/logo-buzzsway-white-black.png"
        alt="Buzzway"
        width={150}
        height={150}
        priority
        className="h-7 w-auto object-contain opacity-80 transition hover:opacity-100 sm:h-9"
      />
    </a>
  );
}
