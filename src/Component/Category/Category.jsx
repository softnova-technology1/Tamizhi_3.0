import styles from '../../Stylesheet/Category.module.css';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import { ArrowRight } from 'lucide-react';
import { useContext } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Context } from '../../Context/contextApi';

const cardsData = [
  {
    id: 1,
    tamiltitle: 'History',
    englishtitle: 'வரலாறு',
    englishcontent:
      'Explore the rich history of the Tamil culture and its ancient civilization.',
    tamilcontent: 'தமிழ் கலாச்சாரம் மற்றும் அதன் பழமையான நாகரிகத்தை ஆராயவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img1.webp",
    link: '/subcategory/history',
    taread: 'VIEW MORE',
    enread: 'மேலும் பார்க்க',
  },
  {
    id: 2,
    tamiltitle: 'Kings',
    englishtitle: 'அரசர்கள்',
    englishcontent:
      'Learn about the great kings of Tamil Nadu and their contributions to the world.',
    tamilcontent:
      'தமிழ்நாட்டின் மகான் ராஜாக்கள் மற்றும் அவர்கள் உலகிற்கு அளித்த பங்களிப்புகள் பற்றி அறிக.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/kings.webp",
    link: '/subcategory/kings',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 3,
    tamiltitle: 'War',
    englishtitle: 'போர்',
    englishcontent:
      'The war fought by Tamil kingdoms and their impact on history.',
    tamilcontent:
      'தமிழ் பேரரசுகளால் நடந்த போர்களும் அதன் வரலாற்று தாக்கங்களும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img4.webp",
    link: '/war',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 4,
    tamiltitle: 'Culture',
    englishtitle: 'கலாச்சாரம்',
    englishcontent:
      'Discover the diverse and vibrant cultural heritage of Tamil people',
    tamilcontent: 'தமிழர் கலாச்சார பாரம்பரியத்தின் விவகாரமும் உயிர்ப்பும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/Image20260416124818.jpg",
    link: '/culture',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 5,
    tamiltitle: 'Temple',
    englishtitle: 'கோவில்',
    englishcontent:
      'Explore the magnificient temples and their architectural beauty in Tamil Nadu.',
    tamilcontent:
      'தமிழ்நாட்டின் அற்புதமான கோவில்களையும் அதன் கட்டிடக்கலை அழகையும் ஆராயவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img6.webp",
    link: '/temple',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 6,
    tamiltitle: 'Architecture',
    englishtitle: 'கட்டிடக்கலை',
    englishcontent:
      'The traditional and ancient architectural marvels of Tamil culture.',
    tamilcontent:
      'தமிழ் கலாச்சாரத்தின் பாரம்பரிய மற்றும் பழமையான கட்டிடக்கலை அற்புதங்கள்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img7.webp",
    link: '/architecture',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 7,
    tamiltitle: 'Historical place',
    englishtitle: 'வரலாற்று இடம்',
    englishcontent:
      'Explore famous historical places that have shaped Tamil history.',
    tamilcontent:
      'தமிழ் வரலாற்றை உருவாக்கிய புகழ்பெற்ற வரலாற்று இடங்களை ஆராயவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img9.webp",
    link: '/historical_place',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 8,
    tamiltitle: 'Poet',
    englishtitle: 'கவிஞர்',
    englishcontent:
      'Dive into the world of Tamil poets and their timeless works.',
    tamilcontent: 'தமிழ் கவிஞர்களின் காலத்தையும் வரலாற்றையும் அணுகவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img5.webp",
    link: '/poet',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 9,
    tamiltitle: 'Books',
    englishtitle: 'புத்தகங்கள்',
    englishcontent: 'A collection Tamil literature, books and writings.',
    tamilcontent: 'தமிழ் இலக்கியம், புத்தகங்கள் மற்றும் எழுதல்கள்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img8.webp",
    link: '/category-books',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 10,
    tamiltitle: 'Lord',
    englishtitle: 'இறைவன்',
    englishcontent:
      'Learn about the Tamil Gods and the spiritual significance of their teachings.',
    tamilcontent:
      'தமிழ் கடவுள்கள் மற்றும் அவர்களுடைய உபதேசங்களின் ஆன்மிக அர்த்தத்தை அறியவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img12.webp",
    link: '/lord',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 11,
    tamiltitle: 'Excavation',
    englishtitle: 'அகழ்வாராய்ச்சி',
    englishcontent:
      'Explore the sites and artifacts uncovered from ancient Tamil civilization.',
    tamilcontent:
      'பழமையான தமிழ் நாகரிகத்திலிருந்து அகற்றப்பட்ட இடங்கள் மற்றும் தொல்லைகளைக் கண்டறியவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img11.webp",
    link: '/excavation',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
  {
    id: 12,
    tamiltitle: 'Mythology',
    englishtitle: 'புராணம்',
    englishcontent:
      'Discover the myths and legends that form the rich folklore of Tamil culture.',
    tamilcontent:
      'தமிழ் கலாச்சாரத்தின் பாரம்பரிய கதைகள் மற்றும் புராணங்களை ஆராயவும்.',
    image: "https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/img10.webp",
    link: '/mythology',
    taread: 'VIEW MORE',
    enread: 'மேலும் படிக்க',
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export default function Category() {
  const { language } = useContext(Context);
  const shouldReduceMotion = useReducedMotion();
  const isEnglish = language === 'en';

  const getRevealProps = (delay = 0, yOffset = 28, scaleFrom = 0.96) => {
    if (shouldReduceMotion) {
      return {};
    }
    return {
      initial: { opacity: 0, y: yOffset, scale: scaleFrom },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      viewport: { once: true, amount: 0.12 },
      transition: { duration: 0.65, delay, ease: SMOOTH_EASE },
    };
  };

  return (
    <div
      className={styles.wrapper}
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.39)), url("https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/image.webp")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <motion.div
        className={styles.breadcrumbWrapper}
        initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      >
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/" className={styles.breadcrumbLink}>
            <span>{isEnglish ? 'Home' : 'முகப்பு'}</span>
          </Link>
          <MdKeyboardDoubleArrowRight
            className={styles.breadcrumbSeparator}
            aria-hidden="true"
          />
          <span className={styles.current} aria-current="page">
            {isEnglish ? 'Category' : 'வகைகள்'}
          </span>
        </nav>
      </motion.div>

      <div className={styles.titleSection}>
        <motion.img
          src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/cats.png"
          alt={isEnglish ? 'Category' : 'வகைகள்'}
          className={styles.categoryTitleImg}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08, ease: SMOOTH_EASE }}
        />

        <motion.div
          className={styles.titleOrnament}
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.2, ease: SMOOTH_EASE }}
        >
          <span className={styles.ornamentLine} />
          <span className={styles.ornamentDiamond} />
          <span className={styles.ornamentLine} />
        </motion.div>

        <motion.p
          className={styles.subtitle}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: SMOOTH_EASE }}
        >
          {isEnglish
            ? 'Explore the timeless pillars of Tamil civilization, literature, architecture, and living heritage.'
            : 'தமிழ் நாகரிகம், இலக்கியம், கட்டிடக்கலை மற்றும் உயிர்ப்பான பாரம்பரியத்தின் காலத்தால் அழியாத பிரிவுகளை ஆராயுங்கள்.'}
        </motion.p>
      </div>

      <Container style={{ maxWidth: '100%', width: '100%', padding: 0 }}>
        <Row style={{ margin: 0 }}>
          <Col xs={12} style={{ padding: 0 }}>
            <div className={styles.gridContainer}>
              {cardsData.map((card, index) => (
                <motion.div
                  key={card.id}
                  className={styles.cardSlot}
                  {...getRevealProps((index % 3) * 0.09)}
                >
                  <article
                    className={styles.card}
                    style={{
                      backgroundImage: `url("https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/parchment_card.webp")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: 'cover',
                    }}
                  >
                    <div className={styles.imgBox}>
                      <div className={styles.imageFrame}>
                        <img
                          src={card.image}
                          alt={isEnglish ? card.tamiltitle : card.englishtitle}
                          className={styles.cardContentImage}
                          loading={index < 3 ? 'eager' : 'lazy'}
                        />
                      </div>

                      <div className={styles.content}>
                        <h2
                          className={`${styles.imgTitle} ${
                            !isEnglish ? styles.imgTitleTamil : ''
                          }`}
                        >
                          {isEnglish
                            ? card.tamiltitle.toUpperCase()
                            : card.englishtitle}
                        </h2>

                        <p className={styles.description}>
                          {isEnglish ? card.englishcontent : card.tamilcontent}
                        </p>

                        <div className={styles.buttonContainer}>
                          <Link
                            to={card.link}
                            className={`${styles.viewMoreBtn} ${
                              !isEnglish ? styles.viewMoreBtnTamil : ''
                            }`}
                          >
                            <span className={styles.btnLabel}>
                              {isEnglish ? card.taread : card.enread}
                            </span>
                            <span className={styles.btnIconWrap} aria-hidden="true">
                              <ArrowRight size={14} strokeWidth={2.5} />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
