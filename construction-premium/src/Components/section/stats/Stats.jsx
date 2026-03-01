import { useEffect, useState, useRef } from "react";
import styles from "./Stats.module.css";

function Counter({ target, label, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let current = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(counter);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [target, start]);

  return (
    <div className={styles.stat}>
      <h2>{count}+</h2>
      <p>{label}</p>
    </div>
  );
}

export default function Stats() {
  const statsRef = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={statsRef} className={styles.stats}>
      <Counter target={500} label="Projects Completed" start={start} />
      <Counter target={120} label="Expert Engineers" start={start} />
      <Counter target={25} label="Cities Served" start={start} />
      <Counter target={15} label="Years Experience" start={start} />
    </section>
  );
}