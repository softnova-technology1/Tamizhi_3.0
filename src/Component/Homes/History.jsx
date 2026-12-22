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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        // Stage 1: Whole deck emerges smoothly from bottom as user scrolls into section
        gsap.fromTo(
          rowsWrapRef.current,
          { y: '45vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 10%',
              scrub: 0.5,
            },
          },
        );

        // Initial stacked playing-card fan state on each row
        const setStackedFan = (cards) => {
          if (!cards || cards.length < 3) return;
          const [leftCard, centerCard, rightCard] = cards;
          gsap.set(leftCard, {
            xPercent: 85,
            y: 20,
            rotation: -14,
            scale: 0.88,
            transformOrigin: 'bottom center',
          });
          gsap.set(centerCard, {
            xPercent: 0,
            y: 0,
            rotation: 0,
            scale: 0.94,
            transformOrigin: 'bottom center',
          });
          gsap.set(rightCard, {
            xPercent: -85,
            y: 20,
            rotation: 14,
            scale: 0.88,
            transformOrigin: 'bottom center',
          });
        };

        setStackedFan(row1CardsRef.current);
        setStackedFan(row2CardsRef.current);

        // Stage 2: Scroll-lock (pin) and fan both rows into 3 aligned cards fast
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=85%',
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
          },
        });

        tl.to(
          row1CardsRef.current,
          {
            xPercent: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.04,
          },
          0,
        ).to(
          row2CardsRef.current,
          {
            xPercent: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.04,
          },
          0.22,
        );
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
            <div key={rowIdx} className={styles.cardRow}>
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
                    <img
                      src={item.image}
                      alt={item.title[language]}
                      className={styles.cardImg}
                      loading="lazy"
                    />
                    <div className={styles.cardOverlay} />
                    <div className={styles.cardInnerBorder} />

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
                );
              })}
            </div>
          ))}
        </div>

        <div className={styles.more}>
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
