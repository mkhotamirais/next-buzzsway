import React from "react";
import VelocityMarquee from "../ui2/VelocityMarquee";

const logos = [
  { src: "/images/logos/logo-rfas-fit.png", name: "rfas" },
  { src: "/images/logos/logo-osmerynne-fit.png", name: "osmerynne" },
];

export default function Clients() {
  return (
    <section className="bg-bg">
      <VelocityMarquee logos={logos} />
    </section>
  );
}
