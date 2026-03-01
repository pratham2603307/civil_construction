import styles from "./Values.module.css";

export default function Values() {
  const values = [
    {
      title: "Integrity",
      description:
        "We operate with transparency, honesty, and accountability in every project we undertake."
    },
    {
      title: "Quality Excellence",
      description:
        "We use premium materials and industry best practices to ensure durable and long-lasting structures."
    },
    {
      title: "Safety Commitment",
      description:
        "Strict safety standards are enforced across all job sites to protect workers and clients."
    },
    {
      title: "Innovation",
      description:
        "We adopt modern engineering solutions and sustainable technologies to stay ahead."
    },
    {
      title: "Client Focus",
      description:
        "Every decision is driven by client satisfaction and long-term partnership building."
    },
    {
      title: "Timely Delivery",
      description:
        "We value deadlines and ensure efficient execution without compromising quality."
    }
  ];

  return (
    <section className={styles.values}>
      <div className={styles.header}>
        <h2>OUR CORE VALUES</h2>
        <p>
          The principles that guide our construction philosophy and define our
          commitment to excellence.
        </p>
      </div>

      <div className={styles.grid}>
        {values.map((value, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.icon}></div>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}