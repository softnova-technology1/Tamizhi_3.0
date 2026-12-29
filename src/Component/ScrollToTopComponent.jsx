import { useEffect, useState } from 'react';
import styles from '../Stylesheet/ScrollToTopComponent.module.css';

const RADIUS = 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollToTopComponent() {
  const [showButton, setShowButton] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      setShowButton(scrollTop > 260);
      setScrollProgress(progress);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const dashOffset = CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      className={`${styles.scrollTopBtn} ${showButton ? styles.visible : ''}`}
    >
      <span className={styles.outerHalo} aria-hidden="true" />

      <svg
        className={styles.progressSvg}
        viewBox="0 0 60 60"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="tamizhiScrollGoldGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f6e2a6" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#a87b29" />
          </linearGradient>
        </defs>
        <circle className={styles.progressTrack} cx="30" cy="30" r={RADIUS} />
        <circle
          className={styles.progressArc}
          cx="30"
          cy="30"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>

      <span className={styles.coreDisc} aria-hidden="true">
        <svg className={styles.velArrow} viewBox="0 0 24 26" fill="none">
          {/* Spearhead (வேல்) inspired upward tip */}
          <path
            className={styles.arrowPath}
            d="M12 2 C14.6 5.8, 15.8 8.6, 12 12 C8.2 8.6, 9.4 5.8, 12 2 Z"
          />
          {/* Flanking lotus chevron wings */}
          <path
            className={styles.arrowWing}
            d="M5.5 13.5 Q9.2 10.6 12 8.6 Q14.8 10.6 18.5 13.5"
          />
          {/* Vertical shaft */}
          <line className={styles.arrowStem} x1="12" y1="11.5" x2="12" y2="20" />
          {/* Base diamond finial */}
          <path
            className={styles.arrowDiamond}
            d="M12 20.5 L14.4 22.8 L12 25.1 L9.6 22.8 Z"
          />
        </svg>
      </span>
    </button>
  );
}
