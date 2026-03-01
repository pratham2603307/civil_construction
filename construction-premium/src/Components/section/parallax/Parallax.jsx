import { useEffect, useState } from "react";
import styles from "./Parallax.module.css";

export default function Parallax({
  image,
  title,
  subtitle,
  speed = 0.5,
  height = "60vh"
}) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className={styles.parallax}
      style={{
        height: height,
        backgroundImage: `url(${image})`,
        backgroundPositionY: `${offset * speed}px`
      }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        {title && <h2>{title}</h2>}
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}