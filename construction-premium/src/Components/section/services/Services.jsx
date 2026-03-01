import styles from "./Services.module.css";

export default function Services() {
  const services = [
    { title: "Home Construction", desc: "High-quality residential builds." },
    { title: "Commercial Projects", desc: "Corporate & retail infrastructure." },
    { title: "Interior Design", desc: "Premium modern interiors." },
    { title: "Renovation", desc: "Transforming outdated spaces." },
    { title: "Project Planning", desc: "Strategic and cost-efficient planning." },
    { title: "Consulting", desc: "Engineering expertise & advisory." }
  ];

  return (
    <section className={styles.services}>
      <h2>WHAT WE DO</h2>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <div key={index} className={styles.card}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}