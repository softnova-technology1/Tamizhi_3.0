import React, { useContext, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import styles from '../../Stylesheet/History.module.css';
import { useNavigate } from 'react-router-dom';
import { Context } from '../../Context/contextApi';
import ScrollTitle from '../Homes/ScrollTitle';

gsap.registerPlugin(ScrollTrigger);

const data = [
  {
    numeral: '01',
    title: {
      en: 'History',
      ta: 'வரலாறு',
    },
    tag: {
      en: 'ANCIENT CHRONICLES',
      ta: 'பண்டைய வரலாறு',
    },
    label: 'Learn more about history',
    description: {
      en: 'Explore the rich and ancient history of Tamil civilization that shaped South India’s legacy. From Sangam literature to maritime trade, discover stories that stood the test of time.',
      ta: 'தென்னிந்தியாவின் பாரம்பரியத்தை வடிவமைத்த தமிழ் நாகரிகத்தின் வளமிகு மற்றும் பண்டைய வரலாற்றை ஆராயுங்கள். சங்க இலக்கியம் முதல் கடல்சார் வணிகம் வரை காலத்தால் அழியாத பதிவுகளை அறியுங்கள்.',
    },
    image: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/historyimg.webp',
    link: '/subcategory/history',
    corners: ['/images/corners/book.png', '/images/corners/quill-inkwell.png'],
  },
  {
    numeral: '02',
    title: {
      en: 'Kings',
      ta: 'அரசர்கள்',
    },
    tag: {
      en: 'KINGDOMS OF TAMILAKAM',
      ta: 'தமிழகப் பேரரசர்கள்',
    },
    label: 'Learn more about Kings',
    description: {
      en: 'Meet the legendary Tamil rulers who redefined power, wisdom, and justice. From the mighty Cholas to the brave Pandyas, uncover the lives and legacies of kings who built enduring empires.',
      ta: 'அதிகாரம், ஞானம் மற்றும் நீதிக்கு புதிய வரையறைகளை உருவாக்கிய புகழ்மிகு தமிழ் அரசர்களை சந்திக்கவும். சோழர்கள் முதல் பாண்டியர்கள் வரை மன்னர்களின் மரபுகளை ஆராயுங்கள்.',
    },
    image: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/kings.webp',
    link: '/subcategory/kings',
    corners: ['/images/corners/crown.png', '/images/corners/royal-shield.png'],
  },
  {
    numeral: '03',
    title: {
      en: 'Culture',
      ta: 'கலாச்சாரம்',
    },
    tag: {
      en: 'TRADITIONS & ARTS',
      ta: 'மரபுகள் & கலைகள்',
    },
    label: 'Learn more about Culture',
    description: {
      en: 'Dive into the vibrant traditions, art, and festivals that define Tamil culture. From Bharatanatyam to Pongal, every element tells a story of pride, rhythm, and identity.',
      ta: 'தமிழ் கலாச்சாரத்தை வரையறுக்கும் மரபுகள், கலை மற்றும் பண்டிகைகளில் மூழ்கிக்கொள்ளுங்கள். பரதநாட்டியம் முதல் பொங்கல் வரை தமிழ் வாழ்க்கை முறையின் செழுமையைக் கொண்டாடுங்கள்.',
    },
    image: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/cultureimg.webp',
    link: '/culture',
    corners: ['/images/corners/dynasty-coin.png', '/images/corners/dove-scroll.png'],
  },
  {
    numeral: '04',
    title: {
      en: 'Architecture',
      ta: 'கட்டிடக்கலை',
    },
    tag: {
      en: 'STONE & GOPURAMS',
      ta: 'சிற்பம் & கோபுரங்கள்',
    },
    label: 'Learn more about Architecture',
    description: {
      en: 'Marvel at the architectural brilliance of Tamil temples and monuments. Intricate stone carvings, towering gopurams, and ancient city planning showcase wonders built with devotion and precision.',
      ta: 'தமிழ் கோயில்கள் மற்றும் நினைவுச்சின்னங்களின் கட்டிடக்கலை அற்புதங்களைக் காணுங்கள். நுணுக்கமான கற்சிற்பங்களும் உயர்ந்த கோபுரங்களும் பண்டைய பொறியியல் திறனைப் பறைசாற்றுகின்றன.',
    },
    image: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/architureimg.webp',
    link: '/architecture',
    corners: ['/images/corners/pillar.png', '/temple-gopuram-colorful.png'],
  },
  {
    numeral: '05',
    title: {
      en: 'Historical place',
      ta: 'பழமையான இடங்கள்',
    },
    tag: {
      en: 'SACRED LANDMARKS',
      ta: 'புனிதத் தலங்கள்',
    },
    label: 'Learn more about Historical place',
    description: {
      en: 'Walk through ancient cities and sacred sites that hold centuries of history. From Madurai to Kanchipuram, every landmark whispers tales of Tamil greatness.',
      ta: 'பல நூற்றாண்டுகளைக் கடந்த பண்டைய நகரங்கள் மற்றும் புனிதத் தலங்கள் வழியாகப் பயணம் செய்யுங்கள். மதுரையிலிருந்து காஞ்சிபுரம் வரை ஒவ்வொரு இடமும் தமிழ் மகத்துவத்தைச் சொல்கிறது.',
    },
    image: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/historicalimg.webp',
    link: '/historical_place',
    corners: ['/images/corners/lantern.png', '/images/corners/compass.png'],
  },
  {
    numeral: '06',
    title: {
      en: 'Excavation',
      ta: 'பழமையான அகழ்வுகள்',
    },
    tag: {
      en: 'ARCHAEOLOGY & KEEZHADI',
      ta: 'தொல்லியல் & கீழடி',
    },
    label: 'Learn more about Excavation',
    description: {
      en: 'Uncover the truths buried beneath the soil of Tamil lands through archaeology. Excavations from Keezhadi and beyond reveal untold stories of an advanced ancient civilization.',
      ta: 'தமிழ் நிலத்தின் மண்ணுக்கடியில் மறைந்துள்ள உண்மைகளை தொல்லியல் வழியாக வெளிக்கொணருங்கள். கீழடி உள்ளிட்ட அகழ்வாராய்ச்சிகள் நம் நாகரிகத்தின் தொன்மையை வெளிப்படுத்துகின்றன.',
    },
    image: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img11.webp',
    link: '/excavation',
    corners: ['/images/corners/urn.png', '/images/corners/coins.png'],
  },
];

const rows = [data.slice(0, 3), data.slice(3, 6)];

export default function History() {
  const { language } = useContext(Context);
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const rowsWrapRef = useRef(null);
  const row1CardsRef = useRef([]);
  const row2CardsRef = useRef([]);
  const row2WrapRef = useRef(null);
  const moreRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        // Helper to set initial center-stacked deck state for a row of 3 cards
        const setCenterStack = (cards) => {
          if (!cards || cards.length < 3) return;
          const [leftCard, centerCard, rightCard] = cards;
          gsap.set(leftCard, {
            xPercent: 105,
            y: 12,
            rotation: -6,
            scale: 0.92,
            zIndex: 1,
            force3D: true,
            transformOrigin: 'center center',
          });
          gsap.set(centerCard, {
            xPercent: 0,
            y: 0,
            rotation: 0,
            scale: 0.96,
            zIndex: 3,
            force3D: true,
            transformOrigin: 'center center',
          });
          gsap.set(rightCard, {
            xPercent: -105,
            y: 12,
            rotation: 6,
            scale: 0.92,
            zIndex: 2,
            force3D: true,
            transformOrigin: 'center center',
          });
        };

        setCenterStack(row1CardsRef.current);
        setCenterStack(row2CardsRef.current);

        // When section first appears, only Row 1 is visible; Row 2 & More button start hidden
        gsap.set(row2WrapRef.current, { opacity: 0, y: 40, force3D: true });
        gsap.set(moreRef.current, { opacity: 0, y: 20, force3D: true });

        // One-way scroll-linked timeline: animates forward on first scroll down,
        // never reverses when scrolling back up.
        let maxProgress = 0;
        const tl = gsap.timeline({ paused: true });

        const [r1Left, r1Center, r1Right] = row1CardsRef.current;
        const [r2Left, r2Center, r2Right] = row2CardsRef.current;

        // Phase 1a: Row 1 fans out into a gentle tilted arc
        tl.to(
          [r1Left, r1Center, r1Right],
          {
            xPercent: 0,
            y: (i) => (i === 1 ? -8 : 14),
            rotation: (i) => (i === 0 ? -6 : i === 2 ? 6 : 0),
            scale: (i) => (i === 1 ? 1 : 0.97),
            duration: 0.28,
            ease: 'power2.out',
            force3D: true,
          },
          0,
        )
          // Phase 1b: Row 1 straightens & aligns into the grid
          .to(
            [r1Left, r1Center, r1Right],
            {
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 0.22,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.28,
          )
          // Phase 2a: Row 2 appears & fans out into a gentle tilted arc (after Row 1 completes)
          .to(
            row2WrapRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.22,
              ease: 'power2.out',
              force3D: true,
            },
            0.5,
          )
          .to(
            [r2Left, r2Center, r2Right],
            {
              xPercent: 0,
              y: (i) => (i === 1 ? -8 : 14),
              rotation: (i) => (i === 0 ? -6 : i === 2 ? 6 : 0),
              scale: (i) => (i === 1 ? 1 : 0.97),
              duration: 0.24,
              ease: 'power2.out',
              force3D: true,
            },
            0.52,
          )
          // Phase 2b: Row 2 straightens & aligns into the grid
          .to(
            [r2Left, r2Center, r2Right],
            {
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 0.2,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.76,
          )
          // More Categories button fades in cleanly at the end
          .to(
            moreRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.14,
              ease: 'power2.out',
              force3D: true,
            },
            0.86,
          );

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 85%',
          once: true,
          onUpdate: (self) => {
            if (self.progress > maxProgress) {
              maxProgress = self.progress;
              gsap.to(tl, {
                progress: maxProgress,
                duration: 0.35,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
          },
        });
      });

      mm.add('(max-width: 768px)', () => {
        const allCards = [...row1CardsRef.current, ...row2CardsRef.current].filter(Boolean);
        gsap.fromTo(
          allCards,
          { y: 70, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className={styles.section}>
      {/* SVG clipPath for authentic torn/burnt parchment edges */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <clipPath id="tornParchmentClip" clipPathUnits="objectBoundingBox">
            <path d="M 0.02,0.02 L 0.07,0.005 L 0.12,0.025 L 0.18,0.008 L 0.24,0.022 L 0.31,0.004 L 0.38,0.024 L 0.45,0.006 L 0.52,0.026 L 0.59,0.007 L 0.66,0.024 L 0.73,0.005 L 0.80,0.022 L 0.87,0.006 L 0.93,0.024 L 0.985,0.015 L 0.995,0.09 L 0.978,0.16 L 0.994,0.25 L 0.980,0.34 L 0.996,0.44 L 0.976,0.53 L 0.993,0.63 L 0.979,0.72 L 0.995,0.82 L 0.982,0.91 L 0.985,0.982 L 0.92,0.995 L 0.85,0.976 L 0.78,0.994 L 0.71,0.978 L 0.64,0.996 L 0.57,0.974 L 0.50,0.993 L 0.43,0.977 L 0.36,0.995 L 0.29,0.975 L 0.22,0.993 L 0.15,0.976 L 0.08,0.994 L 0.018,0.980 L 0.005,0.90 L 0.022,0.81 L 0.006,0.72 L 0.021,0.63 L 0.004,0.53 L 0.023,0.44 L 0.007,0.34 L 0.022,0.25 L 0.005,0.16 L 0.02,0.08 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              {language === 'en' ? 'EXPLORE TAMILAKAM' : 'தமிழகப் பிரிவுகள்'}
            </span>
            <ScrollTitle className={styles.title}>
              {language === 'en' ? 'Category' : 'வகைப்பாடு'}
            </ScrollTitle>
          </div>
        </div>

        <div ref={rowsWrapRef} className={styles.rowsContainer}>
          {rows.map((rowItems, rowIdx) => (
            <div
              key={rowIdx}
              ref={rowIdx === 1 ? row2WrapRef : undefined}
              className={styles.cardRow}
            >
              {rowItems.map((item, cardIdx) => {
                const setCardRef = (el) => {
                  if (rowIdx === 0) row1CardsRef.current[cardIdx] = el;
                  else row2CardsRef.current[cardIdx] = el;
                };

                return (
                  <div
                    key={item.numeral}
                    ref={setCardRef}
                    className={styles.fanCard}
                    onClick={() => navigate(item.link)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(item.link);
                      }
                    }}
                  >
                    <div className={styles.parchmentSurface}>
                      <img
                        src={item.image}
                        alt={item.title[language]}
                        className={styles.cardImg}
                        loading="lazy"
                      />
                      <div className={styles.parchmentBurntEdge} />

                      <div className={styles.cardTop}>
                        <span className={styles.numeral}>{item.numeral}</span>
                        <span className={styles.tagPill}>{item.tag[language]}</span>
                      </div>

                      <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>{item.title[language]}</h3>
                        <p className={styles.cardDesc}>{item.description[language]}</p>
                        <button
                          type="button"
                          className={styles.exploreBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(item.link);
                          }}
                          aria-label={item.label}
                        >
                          <span>{language === 'en' ? 'EXPLORE' : 'ஆராய்க'}</span>
                          <ArrowRight size={14} className={styles.btnArrow} />
                        </button>
                      </div>
                    </div>

                    {/* 2 Real Ancient Objects at top-left and bottom-right corners */}
                    <img
                      src={item.corners[0]}
                      alt=""
                      aria-hidden="true"
                      className={`${styles.cornerObj} ${styles.cornerTL}`}
                      loading="lazy"
                    />
                    <img
                      src={item.corners[1]}
                      alt=""
                      aria-hidden="true"
                      className={`${styles.cornerObj} ${styles.cornerBR}`}
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div ref={moreRef} className={styles.more}>
          <button
            type="button"
            className={styles.more1}
            onClick={() => navigate('/category')}
          >
            {language === 'en' ? 'More Categories' : 'மேலும் பிரிவுகள்'}
          </button>
        </div>
      </div>
    </section>
  );
}
