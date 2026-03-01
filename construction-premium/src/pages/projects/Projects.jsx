import { useState } from "react";
import styles from "./Projects.module.css";

export default function Projects() {

  const categories = ["All", "Foothpath Stamping concrete", "Thermoplastic paint", "Cay eye fixing" , "Road marking", "Road safety" , "Concrete road cutting"];

  const projectsData = [
    {
      id: 1,
      category: "Commercial",
      title: "Corporate Tower",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
    },
    {
      id: 2,
      category: "Residential",
      title: "Luxury Apartments",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
      id: 3,
      category: "Infrastructure",
      title: "City Flyover",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e"
    },
    {
      id: 4,
      category: "Commercial",
      title: "Business Park",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29"
    },
    {
      id: 5,
      category: "Residential",
      title: "Modern Villa",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
    },
    {
      id: 6,
      category: "Infrastructure",
      title: "Metro Station",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    }
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter(p => p.category === activeCategory);

  return (
    <div className={styles.projects}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.overlay}></div>
        <h1>OUR PROJECTS</h1>
      </section>

      {/* FILTER BUTTONS */}
      <section className={styles.filterSection}>
        {categories.map((cat, index) => (
          <button
            key={index}
            className={activeCategory === cat ? styles.active : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* PROJECT GRID */}
      <section className={styles.grid}>
        {filteredProjects.map(project => (
          <div key={project.id} className={styles.card}>
            <img src={project.image} alt={project.title} />
            <div className={styles.overlayCard}>
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          </div>
        ))}
      </section>

    </div>
  );
}