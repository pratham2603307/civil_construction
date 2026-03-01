import styles from "./Hero.module.css";

export default function Hero({
  title,
  subtitle,
  background = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80",
  height = "60vh"
}) {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `url(${background})`,
        height: height
      }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}