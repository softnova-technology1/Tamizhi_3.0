import styles from '../../Stylesheet/Footer.module.css';
import { Link } from 'react-router-dom';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import {
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.topGoldSeam} aria-hidden="true" />
      <div className={styles.footerOverlay} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Column 1: Brand & Mission */}
          <div className={styles.brandCol}>
            <div className={styles.brandWrapper}>
              <div className={styles.logoFrame}>
                <img
                  src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"
                  alt="Tamizhi"
                  className={styles.logo}
                />
              </div>
              <div className={styles.brandText}>
                <h2 className={styles.logoText}>Tamizhi</h2>
                <span className={styles.tamilText}>தமிழோடு இணையுங்கள்</span>
              </div>
            </div>

            <p className={styles.mission}>
              No matter who you are and wherever you are, we connect Tamil
              hearts worldwide through history, literature, culture, and living
              heritage.
            </p>

            <div className={styles.socialRow}>
              <a
                className={styles.socialBtn}
                href="https://www.facebook.com/people/Softnovatech/61561099109544/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                className={styles.socialBtn}
                href="https://wa.me/916385118083"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a
                className={styles.socialBtn}
                href="https://www.instagram.com/tamizhi_official_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                className={styles.socialBtn}
                href="https://www.youtube.com/@TamizhiBlog"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
              <a
                className={styles.socialBtn}
                href="https://www.linkedin.com/company/softnovatechnology/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className={styles.linksCol}>
            <h3 className={styles.colHeading}>Explore</h3>
            <div className={styles.headingRule} aria-hidden="true" />
            <ul className={styles.linkList}>
              <li>
                <Link
                  to="/"
                  className={styles.navLink}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                >
                  Home
                </Link>
              </li>
              <li>
                <Link to="/category" className={styles.navLink}>
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/podcast" className={styles.navLink}>
                  Podcasts &amp; Videos
                </Link>
              </li>
              <li>
                <Link to="/about" className={styles.navLink}>
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.navLink}>
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Reach Us */}
          <div className={styles.contactCol}>
            <h3 className={styles.colHeading}>Reach Us</h3>
            <div className={styles.headingRule} aria-hidden="true" />

            <div className={styles.contactList}>
              <a
                href="https://maps.app.goo.gl/kJPLYzY46T7U2b2L6"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactItem}
              >
                <span className={styles.contactIcon} aria-hidden="true">
                  <FaMapMarkerAlt />
                </span>
                <span className={styles.contactText}>
                  1st Floor, Softnova Appartment, SNV Mahal back side,
                  <br />
                  Near SBI Bank, Peravurani.
                </span>
              </a>

              <a
                href="mailto:vanakkam@tamizhi.blog"
                className={styles.contactItem}
              >
                <span className={styles.contactIcon} aria-hidden="true">
                  <FaEnvelope />
                </span>
                <span className={styles.contactText}>
                  vanakkam@tamizhi.blog
                </span>
              </a>

              <a href="tel:+916385118083" className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <FaPhoneAlt />
                </span>
                <span className={styles.contactText}>+91 63851 18083</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Softnova Bar */}
        <div className={styles.bottomBar}>
          <a
            href="https://softnovatech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.divisionLink}
          >
            <span className={styles.divisionText}>Tamizhi is a division of</span>
            <img
              src="/softnova-logo.png"
              alt="Softnova"
              className={styles.softnovaLogo}
            />
          </a>
          <p className={styles.copyright}>
            © 2027 Softnova Technology Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
