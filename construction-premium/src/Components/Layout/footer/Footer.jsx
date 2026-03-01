import styles from "./Footer.module.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      
      <div className={styles.container}>
        
        {/* Column 1 */}
        <div className={styles.column}>
          <h2 className={styles.logo}>YOUR COMPANY</h2>
          <p className={styles.description}>
            We deliver premium construction solutions with precision,
            sustainability, and unmatched engineering standards.
          </p>

          <div className={styles.socials}>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        {/* Column 2 */}
        <div className={styles.column}>
          <h3>WORKING HOURS</h3>
          <ul>
            <li>Mon - Fri: 9:00 AM - 6:00 PM</li>
            <li>Saturday: 9:00 AM - 4:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className={styles.column}>
          <h3>QUICK LINKS</h3>
          <ul className={styles.links}>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Services</a></li>
            <li><a href="#">Projects</a></li>
            <li><a href="#">Contact</a></li>
          </ul>

          <div className={styles.newsletter}>
            <input type="email" placeholder="Your Email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className={styles.bottomBar}>
        © {new Date().getFullYear()} YOUR COMPANY. All Rights Reserved.
      </div>

    </footer>
  );
}