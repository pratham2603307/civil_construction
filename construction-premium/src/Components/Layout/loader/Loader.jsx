import { useEffect, useState } from "react";
import styles from "./Loader.module.css";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setLoading(false);
      }, 1500); // Adjust time if needed
    };

    window.addEventListener("load", handleLoad);

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <div className={`${styles.loaderWrapper} ${!loading ? styles.fadeOut : ""}`}>
      <div className={styles.loader}>
        <div className={styles.spinner}></div>
        <h2>YOUR COMPANY</h2>
      </div>
    </div>
  );
}