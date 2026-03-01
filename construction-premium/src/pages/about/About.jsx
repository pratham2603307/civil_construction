import styles from "./About.module.css";
import { useState } from "react";

export default function About() {

  const [active, setActive] = useState(null);

  const toggleAccordion = (index) => {
    setActive(active === index ? null : index);
  };

  const values = [
    {
      title: "Safety First",
      content:
        "We maintain strict safety protocols across all job sites to ensure zero compromise on workforce and client protection."
    },
    {
      title: "Customer Commitment",
      content:
        "Every project is delivered with transparency, accountability, and client-first communication."
    },
    {
      title: "Integrity & Quality",
      content:
        "We use premium materials and industry best practices to ensure long-term structural excellence."
    }
  ];

  return (
    <div className={styles.about}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.overlay}></div>
        <h1>ABOUT US</h1>
      </section>

      {/* ABOUT CONTENT */}
      <section className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>
          <h2>WHO WE ARE</h2>
          <p>
            We are a premium construction firm delivering sustainable and
            high-performance infrastructure solutions across residential,
            commercial, and industrial sectors.
          </p>

          <ul>
            <li>✔ 15+ Years of Industry Experience</li>
            <li>✔ ISO Certified Processes</li>
            <li>✔ 500+ Successfully Completed Projects</li>
            <li>✔ Skilled Workforce & Modern Equipment</li>
          </ul>
        </div>

        {/* RIGHT SIDE - ACCORDION */}
        <div className={styles.right}>
          <h2>OUR VALUES</h2>

          {values.map((item, index) => (
            <div key={index} className={styles.accordionItem}>
              <div
                className={styles.accordionHeader}
                onClick={() => toggleAccordion(index)}
              >
                <span>{item.title}</span>
                <span>{active === index ? "-" : "+"}</span>
              </div>

              <div
                className={`${styles.accordionContent} ${
                  active === index ? styles.show : ""
                }`}
              >
                <p>{item.content}</p>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* COMPANY STATS SECTION */}
      <section className={styles.stats}>
        <div>
          <h3>500+</h3>
          <p>Projects Delivered</p>
        </div>
        <div>
          <h3>120+</h3>
          <p>Expert Engineers</p>
        </div>
        <div>
          <h3>25</h3>
          <p>Cities Served</p>
        </div>
        <div>
          <h3>100%</h3>
          <p>Client Satisfaction</p>
        </div>
      </section>

    </div>
  );
}