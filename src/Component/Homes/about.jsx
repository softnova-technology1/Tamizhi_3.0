import styles from '../../Stylesheet/abouthome.module.css';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { ArrowRight } from 'lucide-react';
import { Context } from '../../Context/contextApi';
import ScrollTitle from './ScrollTitle';

const AboutUs = () => {
  const { language } = useContext(Context);

  const content = {
    heading: {
      en: 'About Us',
      ta: 'எங்களை பற்றி',
    },
    subHeading: {
      en: 'Preserving the Living Soul of Tamil Civilization',
      ta: 'தமிழ் நாகரிகத்தின் வாழும் ஆன்மாவைப் போற்றுவோம்',
    },
    paragraph1: {
      en: `Welcome to Thamizhi, a dedicated platform to explore, celebrate, and share the rich culture, history, and beauty of the Tamil language and heritage. We are a new generation of Tamil enthusiasts dedicated to creating a vibrant, all-encompassing platform for Tamil language and culture.`,
      ta: `தமிழ் மொழி மற்றும் பாரம்பரியத்தின் வளமான கலாச்சாரம், வரலாறு மற்றும் அழகை ஆராய்வதற்கும், கொண்டாடுவதற்கும், பகிர்ந்து கொள்வதற்கும் ஒரு பிரத்யேக தளமான தமிழிக்கு வருக.`,
    },
    paragraph2: {
      en: `We provide resources that reflect the heritage of Tamil and resonate with today's audiences. Whether you're a native speaker or a curious learner, we invite you to join us on this journey to keep Tamil alive, thriving, and evolving for future generations.`,
      ta: `தமிழின் பாரம்பரியத்தை பிரதிபலிக்கும் மற்றும் இன்றைய பார்வையாளர்களுடன் எதிரொலிக்கிற வளங்களை நாங்கள் வழங்குகிறோம். எதிர்கால சந்ததியினருக்காக தமிழை உயிர்ப்புடன், செழிப்பாக வைத்திருக்க இந்தப் பயணத்தில் எங்களுடன் சேர உங்களை அழைக்கிறோம்.`,
    },
    badges: {
      en: ['2,500+ YRS LEGACY', 'SANGAM ROOTS', 'GLOBAL TAMIL'],
      ta: ['2,500+ ஆண்டு மரபு', 'சங்க இலக்கிய வேர்', 'உலகத் தமிழர்'],
    },
    button: {
      en: 'Learn More',
      ta: 'மேலும் அறிய',
    },
    archBadge: {
      en: 'LIVING TRADITIONS',
      ta: 'வாழும் மரபுகள்',
    },
    archiveBadge: {
      en: 'ANCIENT ARCHIVE',
      ta: 'தொன்மை ஆவணகம்',
    },
  };

  return (
    <section className={styles.aboutContainer}>
      <div className="containers">
        <div className={styles.layoutGrid}>
          {/* Left Column: Editorial Text + Badges + CTA */}
          <div className={styles.textSection}>
            <div className={styles.titleWrap}>
              <ScrollTitle
                wrapperStyle={{ justifyContent: 'flex-start' }}
                className={styles.title}
                as="h2"
              >
                {content.heading[language]}
              </ScrollTitle>
            </div>

            <h3 className={styles.subHeading}>{content.subHeading[language]}</h3>

            <p className={styles.bodyText}>{content.paragraph1[language]}</p>
            <p className={styles.bodyText}>{content.paragraph2[language]}</p>

            <div className={styles.badgeRow}>
              {content.badges[language].map((badge) => (
                <span key={badge} className={styles.heritagePill}>
                  {badge}
                </span>
              ))}
            </div>

            <div className={styles.ctaWrap}>
              <Link to="/about" className={styles.ctaLink}>
                <button
                  type="button"
                  className={styles.aboutButton}
                  aria-label="Learn more about us"
                >
                  <span>{content.button[language]}</span>
                  <ArrowRight size={15} className={styles.btnArrow} />
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Dual Overlapping Arch & Archive Stack */}
          <div className={styles.visualColumn}>
            {/* Primary Dravidian Cusped Ogee Arch Frame */}
            <div className={styles.primaryArchOuter}>
              <svg
                className={styles.archSvgClipDefs}
                width="0"
                height="0"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="dravidianArchClip" clipPathUnits="objectBoundingBox">
                    <path d="M 0.5 0.02 C 0.56 0.07, 0.64 0.11, 0.74 0.13 C 0.85 0.15, 0.94 0.21, 0.97 0.29 C 0.985 0.34, 0.99 0.4, 0.99 0.46 L 0.99 0.95 Q 0.99 0.99, 0.94 0.99 L 0.06 0.99 Q 0.01 0.99, 0.01 0.95 L 0.01 0.46 C 0.01 0.4, 0.015 0.34, 0.03 0.29 C 0.06 0.21, 0.15 0.15, 0.26 0.13 C 0.36 0.11, 0.44 0.07, 0.5 0.02 Z" />
                  </clipPath>
                </defs>
              </svg>

              <div className={styles.primaryArchInner}>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={styles.archVideo}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                >
                  <source
                    src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi-videos/bharatha.webm"
                    type="video/mp4"
                  />
                </video>
                <div className={styles.archVignette} />
                <span className={styles.archBadge}>{content.archBadge[language]}</span>
              </div>

              {/* Crisp SVG Gold & Cream Cusped Arch Border Overlay */}
              <svg
                className={styles.archBorderSvg}
                viewBox="0 0 400 500"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M 200 10 C 224 35, 256 55, 296 65 C 340 75, 376 105, 388 145 C 394 170, 396 200, 396 230 L 396 475 Q 396 495, 376 495 L 24 495 Q 4 495, 4 475 L 4 230 C 4 200, 6 170, 12 145 C 24 105, 60 75, 104 65 C 144 55, 176 35, 200 10 Z"
                  stroke="#f7ecd8"
                  strokeWidth="6"
                />
                <path
                  d="M 200 6 C 225 32, 258 52, 298 62 C 343 73, 380 104, 392 145 C 398 170, 399 200, 399 230 L 399 476 Q 399 498, 377 498 L 23 498 Q 1 498, 1 476 L 1 230 C 1 200, 2 170, 8 145 C 20 104, 57 73, 102 62 C 142 52, 175 32, 200 6 Z"
                  stroke="#cfa15f"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Overlapping Secondary Ancient Archive Card */}
            <div className={styles.secondaryCard}>
              <img
                src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/historyimg.webp"
                alt={content.archiveBadge[language]}
                className={styles.secondaryImg}
                loading="lazy"
              />
              <div className={styles.secondaryVignette} />
              <span className={styles.archiveBadge}>{content.archiveBadge[language]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
