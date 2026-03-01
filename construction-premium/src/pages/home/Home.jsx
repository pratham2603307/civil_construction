import { useEffect, useState } from "react";
import styles from "./Home.module.css";

import Hero from "../../Components/section/hero/Hero";
import Parallax from "../../Components/section/parallax/Parallax";
import Services from "../../Components/section/services/Services";
import Stats from "../../Components/section/stats/Stats";
import Values from "../../Components/section/values/Values";

export default function Home() {
  /* no more manual counters; Stats component handles it */

  return (
    <div className={styles.home}>
      {/* hero with custom text */}
      <Hero
        title="WE BUILD THE FUTURE WITH PRECISION"
        subtitle="Premium construction solutions focused on sustainability, engineering excellence, and long-term value."
        background="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80"
        height="70vh"
      />

      {/* parallax break */}
      <Parallax
        image="https://images.unsplash.com/photo-1522202221699-0c5648c5933c?auto=format&fit=crop&w=1920&q=80"
        title="Seamless Integration"
        subtitle="Our projects blend durability with aesthetic appeal."
        speed={0.3}
        height="50vh"
      />

      {/* stats section */}
      <Stats />

      {/* services grid */}
      <Services />

      {/* values grid */}
      <Values />
    </div>
  );
}