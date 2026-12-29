import { useContext, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import classes from '../../Stylesheet/AboutRedesign.module.css';
import { Context } from '../../Context/contextApi';

gsap.registerPlugin(ScrollTrigger);

const TAMIL_NUMERALS = ['௧', '௨', '௩', '௪'];

/* Traditional Tamil Kuthuvilakku (Brass Oil Lamp) SVG */
const Kuthuvilakku = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 40 58"
    fill="none"
    aria-hidden="true"
  >
    {/* Flame */}
    <g className={classes.vilakkuFlame}>
      <path
        d="M20 4 C24 10, 26 14, 20 19 C14 14, 16 10, 20 4 Z"
        fill="#f7d36b"
      />
      <path
        d="M20 9 C22 12, 22.8 14.5, 20 17.5 C17.2 14.5, 18 12, 20 9 Z"
        fill="#fff5cf"
      />
    </g>
    {/* Oil bowl (அகல்) */}
    <path
      d="M8 21 Q20 27 32 21 L29 26 Q20 30 11 26 Z"
      fill="#cfa15f"
      stroke="#f3dc94"
      strokeWidth="0.9"
    />
    {/* Finial neck */}
    <ellipse cx="20" cy="29" rx="3.5" ry="2.2" fill="#b88636" />
    {/* Tapered stem */}
    <path
      d="M18 31 L22 31 L23.5 46 L16.5 46 Z"
      fill="#cfa15f"
      stroke="#8c6223"
      strokeWidth="0.7"
    />
    {/* Decorative stem ring */}
    <rect x="15.5" y="38" width="9" height="2.2" rx="1" fill="#ecd086" />
    {/* Tiered base */}
    <path
      d="M11 49 Q20 45 29 49 L32 54 L8 54 Z"
      fill="#b88636"
      stroke="#f3dc94"
      strokeWidth="0.8"
    />
    <rect x="6" y="54" width="28" height="2.2" rx="1" fill="#cfa15f" />
  </svg>
);

/* Ornate temple corner scroll bracket */
const CornerFinial = ({ className, stroke = '#cfa15f' }) => (
  <svg className={className} viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <path d="M2 40 L2 2 L40 2" stroke={stroke} strokeWidth="2.2" />
    <path d="M8 32 L8 8 L32 8" stroke={stroke} strokeWidth="1" opacity="0.72" />
    <path
      d="M2 14 Q14 14 14 2"
      stroke={stroke}
      strokeWidth="1.2"
      fill="none"
    />
    <circle cx="8" cy="8" r="2.6" fill={stroke} />
  </svg>
);

/* Fine palm-leaf manuscript corner motif */
const FolioCorner = ({ className }) => (
  <svg className={className} viewBox="0 0 30 30" fill="none" aria-hidden="true">
    <path d="M2 24 L2 2 L24 2" stroke="#7a2618" strokeWidth="1.6" />
    <path d="M6 16 Q6 6 16 6" stroke="#946a29" strokeWidth="1" />
    <circle cx="6.5" cy="6.5" r="2" fill="#7a2618" />
  </svg>
);

/* Traditional 12-petal Chola Temple Lotus & Kolam Mandala */
const LotusMandala = ({ className, dataAttr }) => (
  <svg
    className={className}
    viewBox="0 0 400 400"
    fill="none"
    aria-hidden="true"
    {...dataAttr}
  >
    <circle
      cx="200"
      cy="200"
      r="190"
      stroke="#7a2618"
      strokeWidth="1.6"
      strokeDasharray="6 6"
    />
    <circle cx="200" cy="200" r="172" stroke="#8c6223" strokeWidth="2" />
    <circle cx="200" cy="200" r="138" stroke="#7a2618" strokeWidth="1.2" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 200 200)`}>
        <path
          d="M200 28 C220 70, 224 110, 200 142 C176 110, 180 70, 200 28 Z"
          stroke="#8c6223"
          strokeWidth="1.4"
          fill="rgba(207, 161, 95, 0.25)"
        />
        <path
          d="M200 66 C209 90, 210 112, 200 130 C190 112, 191 90, 200 66 Z"
          stroke="#7a2618"
          strokeWidth="1"
        />
        <circle cx="200" cy="18" r="3" fill="#7a2618" />
      </g>
    ))}
    <circle
      cx="200"
      cy="200"
      r="56"
      stroke="#8c6223"
      strokeWidth="2"
      fill="rgba(207, 161, 95, 0.14)"
    />
    <path
      d="M200 152 L248 200 L200 248 L152 200 Z"
      stroke="#7a2618"
      strokeWidth="1.6"
    />
    <path
      d="M166 166 L234 166 L234 234 L166 234 Z"
      stroke="#8c6223"
      strokeWidth="1.2"
    />
    <circle cx="200" cy="200" r="14" fill="#7a2618" />
  </svg>
);

const AboutSection = () => {
  const { language } = useContext(Context);
  const isEnglish = language === 'en';
  const containerRef = useRef(null);

  const sections = [
    {
      numeral: TAMIL_NUMERALS[0],
      chapter: isEnglish ? 'FOLIO I' : 'ஓலை ௧',
      title: isEnglish ? 'WE ARE OFFERING' : 'நாங்கள் வழங்குபவை',
      caption: isEnglish ? 'Archive of Living Heritage' : 'மரபுக் களஞ்சியம்',
      content: isEnglish
        ? 'Kings, History, Arts & Culture, Architecture, Temples, Books, Mystery stories, Historical Places, Mythology, Wars, Poetry, Excavation sites, and Armaments.'
        : 'அரசர்கள், வரலாறு, கலை மற்றும் கலாச்சாரம், கட்டடக்கலை, கோயில்கள், புத்தகங்கள், மர்ம கதைகள், வரலாற்றுச் சிறப்புமிக்க இடங்கள், புராணங்கள், போர்கள், கவிதைகள், அகழ்வாராய்ச்சி மற்றும் ஆயுதங்கள் ஆகியவை தமிழ் மரபின் அழகையும், ஆழமும் எடுத்துரைக்கும் வண்ணம் அமைந்தவை. இவை அனைத்தையும் தமிழியின் வழியாக நாங்கள் அழுத்தமான தகவல்களாக, ஆர்வமூட்டும் கதைகளாக, சிந்தனைக்குரிய உள்ளடக்கங்களாக வழங்குகிறோம்.',
      image:
        'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/About-img5.webp',
      bg: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/offer.webp',
      tag: isEnglish ? 'Legacy' : 'பாரம்பரியம்',
    },
    {
      numeral: TAMIL_NUMERALS[1],
      chapter: isEnglish ? 'FOLIO II' : 'ஓலை ௨',
      title: isEnglish ? 'OUR MISSION' : 'எங்கள் நோக்கம்',
      caption: isEnglish ? 'Bridge to the Global Diaspora' : 'உலகத் தமிழர் பாலம்',
      content: isEnglish
        ? 'We aim to create a space where Tamil speakers and enthusiasts worldwide can deepen their connection to Tamil culture, learn about its history, and stay engaged with modern development.'
        : 'உலகம் முழுவதும் உள்ள தமிழ் பேசும் மக்களும், தமிழ் ஆர்வலர்களும் தங்கள் தமிழ் கலாச்சாரத்துடன் உள்ள ஆழமான உறவுகளை உருவாக்கவும், அதன் வரலாற்றைப் பற்றி அறியவும், இன்றைய தமிழ் வளர்ச்சியில் பங்கு பெறவும் நாங்கள் ஒரு சிறப்பான இடத்தை உருவாக்கும் நோக்கத்துடன் பயணிக்கிறோம்.',
      image:
        'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/About-img6.webp',
      bg: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/mission.webp',
      tag: isEnglish ? 'Future' : 'எதிர்காலம்',
    },
    {
      numeral: TAMIL_NUMERALS[2],
      chapter: isEnglish ? 'FOLIO III' : 'ஓலை ௩',
      title: isEnglish ? 'OUR VISION' : 'எங்கள் கனவு',
      caption: isEnglish ? 'Preserving for Generations' : 'எதிர்காலப் பாதுகாப்பு',
      content: isEnglish
        ? 'We aim to create a comprehensive resource that preserves Tamil culture for future generations while providing a welcoming space for everyone who wishes to learn and engage with it.'
        : '"தமிழி" - "ஒரு வார்த்தை மட்டுமல்ல, ஒரு வாழ்வியல்". எதிர்காலத் தலைமுறைகளுக்காக தமிழ் கலாசாரத்தை பாதுகாக்க, அதன் பெருமையையும், பாரம்பரியத்தையும் அறிந்து கொள்ளவும், தமிழி அதை பகிர்ந்து கொள்ள விரும்பும் அனைவருக்கும், அன்பும் அர்ப்பணிப்பும் கொண்ட ஒரு தாய்நிலையாக திகழ்கிறது.',
      image:
        'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/About-img7.webp',
      bg: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/culture.webp',
      tag: isEnglish ? 'Vision' : 'கனவு',
    },
    {
      numeral: TAMIL_NUMERALS[3],
      chapter: isEnglish ? 'FOLIO IV' : 'ஓலை ௪',
      title: isEnglish ? 'OUR GOAL' : 'எங்கள் இலக்கு',
      caption: isEnglish ? 'Tradition Meets Today' : 'மரபும் நவீனமும்',
      content: isEnglish
        ? 'We bring Tamil closer to people everywhere, intermingling tradition with a fresh, modern perspective.'
        : 'தமிழ் மொழியை உலகம் முழுவதும் பரப்பி, அதன் பாரம்பரியத்தையும், நவீன கலைத் தன்மைகளையும் இணைத்து, தமிழ் மொழியின் சிரப்பையும் அதன் பெருமைகளையும் உலகிற்கு அறிமுகப்படுத்துவது எங்களின் முக்கிய நோக்கம்',
      image:
        'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/About-img-8.webp',
      bg: 'https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/temp.webp',
      tag: isEnglish ? 'Impact' : 'தாக்கம்',
    },
  ];

  const ledgerStats = isEnglish
    ? [
        { value: '2,500+', label: 'Years of Recorded Heritage' },
        { value: '12', label: 'Living Cultural Pillars' },
        { value: 'Global', label: 'Community of Tamils' },
      ]
    : [
        { value: '2,500+', label: 'ஆண்டு கால மரபு வரலாறு' },
        { value: '12', label: 'வாழும் பண்பாட்டு பிரிவுகள்' },
        { value: 'உலகம்', label: 'முழுவதும் தமிழர் உறவு' },
      ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Hero opening sanctum sequence
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .from('[data-hero="crest"]', {
            opacity: 0,
            scale: 0.84,
            y: -14,
            duration: 0.85,
          })
          .from(
            '[data-hero="epigraph"]',
            { opacity: 0, y: 16, duration: 0.7 },
            '-=0.45',
          )
          .from(
            '[data-hero="title"]',
            { yPercent: 112, duration: 0.95, ease: 'power4.out' },
            '-=0.4',
          )
          .from(
            '[data-hero="divider"]',
            { scaleX: 0, opacity: 0, duration: 0.75 },
            '-=0.55',
          )
          .from(
            '[data-hero="subtitle"]',
            { opacity: 0, y: 14, duration: 0.65 },
            '-=0.42',
          )
          .from(
            '[data-hero="quote"]',
            { opacity: 0, y: 14, duration: 0.65 },
            '-=0.42',
          )
          .from(
            '[data-hero="cue"]',
            { opacity: 0, y: -8, duration: 0.6 },
            '-=0.32',
          );

        // 2. Hero parallax depth
        gsap.to('[data-hero="bg"]', {
          yPercent: 16,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-section="hero"]',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero="content"]', {
          y: -58,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-section="hero"]',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // 3. Scroll-rotating traditional lotus mandalas
        gsap.to('[data-mandala="intro"]', {
          rotate: 68,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-section="intro"]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-mandala="pillars"]', {
          rotate: -84,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-section="pillars"]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        // 4. Temple Arch SVG stroke draw + inner parallax scrub
        const archPaths = gsap.utils.toArray('[data-arch-path]');
        archPaths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-section="intro"]',
              start: 'top 84%',
              end: 'center 52%',
              scrub: 0.7,
            },
          });
        });

        gsap.fromTo(
          '[data-intro="image"]',
          { yPercent: -8, scale: 1.07 },
          {
            yPercent: 8,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-section="intro"]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        // 5. Prologue palm-leaf folio reveal + rule draw
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-intro="folio"]',
            start: 'top 82%',
            once: true,
          },
        });
        introTl
          .from('[data-intro="folio"]', {
            opacity: 0,
            y: 40,
            duration: 0.85,
            ease: 'power3.out',
          })
          .from(
            '[data-intro="rule"]',
            { scaleX: 0, duration: 0.75, ease: 'power3.out' },
            '-=0.45',
          )
          .from(
            '[data-intro="ledger"]',
            {
              opacity: 0,
              y: 18,
              stagger: 0.12,
              duration: 0.6,
              ease: 'power2.out',
            },
            '-=0.4',
          );

        // 6. Sangam Kalvettu stone inscription reveal
        gsap.from('[data-kalvettu="inner"]', {
          opacity: 0,
          y: 28,
          scale: 0.97,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-section="kalvettu"]',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.fromTo(
          '[data-kalvettu="verse"]',
          { letterSpacing: '0.08em', opacity: 0.45 },
          {
            letterSpacing: '0.01em',
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-section="kalvettu"]',
              start: 'top 88%',
              end: 'center 56%',
              scrub: 0.6,
            },
          },
        );

        // 7. Traditional Kolam divider drawing outward on scroll
        gsap.fromTo(
          '[data-kolam="line"]',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-section="kolam"]',
              start: 'top 90%',
              end: 'top 52%',
              scrub: 0.6,
            },
          },
        );

        gsap.fromTo(
          '[data-kolam="motif"]',
          { scale: 0.65, rotate: -22, opacity: 0.25 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-section="kolam"]',
              start: 'top 90%',
              end: 'top 55%',
              scrub: 0.6,
            },
          },
        );

        // 8. Pillars Header reveal
        gsap.from('[data-pillars="header"]', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-pillars="header"]',
            start: 'top 86%',
            once: true,
          },
        });

        // 9. Continuous scrubbed vertical brass plumb spine
        gsap.fromTo(
          '[data-pillars="spine"]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-pillars="roadmap"]',
              start: 'top 72%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          },
        );

        // 10. Alternating manuscript folios + carved teak plates curtain & parallax
        const items = gsap.utils.toArray('[data-pillar-item]');
        items.forEach((item, index) => {
          const isEven = index % 2 === 1;
          const folio = item.querySelector('[data-pillar-folio]');
          const visual = item.querySelector('[data-pillar-visual]');
          const mask = item.querySelector('[data-pillar-mask]');
          const img = item.querySelector('[data-pillar-img]');
          const medallion = item.querySelector('[data-pillar-medallion]');

          gsap.from(folio, {
            opacity: 0,
            x: isEven ? 42 : -42,
            y: 26,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              once: true,
            },
          });

          gsap.from(medallion, {
            scale: 0.5,
            opacity: 0,
            duration: 0.65,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: item,
              start: 'top 78%',
              once: true,
            },
          });

          gsap.from(visual, {
            opacity: 0,
            x: isEven ? -36 : 36,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              once: true,
            },
          });

          // Smooth unroll reveal on heritage photo card
          gsap.fromTo(
            mask,
            { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.75 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              ease: 'power2.out',
              duration: 0.85,
              scrollTrigger: {
                trigger: item,
                start: 'top 84%',
                once: true,
              },
            },
          );

          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.04 },
            {
              yPercent: 5,
              scale: 1.0,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        // 11. Closing sanctuary plaque entrance
        gsap.from('[data-closing="plaque"]', {
          opacity: 0,
          y: 44,
          scale: 0.96,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-closing="plaque"]',
            start: 'top 86%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [language] },
  );

  return (
    <div
      ref={containerRef}
      className={`${classes.aboutContainer} ${!isEnglish ? classes.tamilLang : ''}`}
    >
      {/* 1. MONUMENTAL SANCTUM HERO (கருவறை வாயில்) */}
      <section className={classes.heroSection} data-section="hero">
        <div className={classes.heroBg} data-hero="bg" aria-hidden="true" />

        <div className={classes.heroInnerFrame} aria-hidden="true">
          {/* Traditional top Thoranam garland arc */}
          <svg
            className={classes.heroThoranam}
            viewBox="0 0 760 36"
            fill="none"
            preserveAspectRatio="xMidYMin meet"
          >
            <path
              d="M0 4 Q95 30 190 4 Q285 30 380 4 Q475 30 570 4 Q665 30 760 4"
              stroke="#cfa15f"
              strokeWidth="1.4"
              opacity="0.7"
            />
            {[95, 285, 475, 665].map((x) => (
              <g key={x}>
                <circle cx={x} cy="17" r="3" fill="#ecd086" />
                <path
                  d={`M${x} 20 L${x + 4} 28 L${x} 33 L${x - 4} 28 Z`}
                  fill="#cfa15f"
                  opacity="0.78"
                />
              </g>
            ))}
            {[190, 380, 570].map((x) => (
              <circle key={x} cx={x} cy="6" r="3.4" fill="#ecd086" />
            ))}
          </svg>

          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcTL}`} />
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcTR}`} />
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcBL}`} />
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcBR}`} />
        </div>

        <div className={classes.heroContent} data-hero="content">
          <div className={classes.heroCrest} data-hero="crest">
            <div className={classes.vilakkuWrap}>
              <Kuthuvilakku />
            </div>
            <span className={classes.crestLine} aria-hidden="true" />
            <div className={classes.heroIconWrap}>
              <img
                src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/About-img1.webp"
                alt="Thamizhi Crest"
                className={classes.heroIcon}
              />
            </div>
            <span
              className={`${classes.crestLine} ${classes.crestLineRight}`}
              aria-hidden="true"
            />
            <div className={`${classes.vilakkuWrap} ${classes.vilakkuWrapRight}`}>
              <Kuthuvilakku />
            </div>
          </div>

          <p className={classes.epigraph} data-hero="epigraph">
            {isEnglish ? 'யாதும் ஊரே யாவரும் கேளிர்' : 'புறநானூறு · ௧௯௨'}
          </p>

          <div className={classes.titleMask}>
            <h1 className={classes.heroTitle} data-hero="title">
              {isEnglish ? 'THAMIZHI' : 'தமிழி'}
            </h1>
          </div>

          <div
            className={classes.heroDivider}
            data-hero="divider"
            aria-hidden="true"
          >
            <span className={classes.heroDividerLine} />
            <svg className={classes.heroDividerLotus} viewBox="0 0 34 18" fill="none">
              <path
                d="M17 1 C20 6, 20 12, 17 17 C14 12, 14 6, 17 1 Z"
                fill="#ecd086"
              />
              <path
                d="M17 15 C11 13, 6 10, 4 5 C9 7, 13 10, 17 15 Z"
                fill="#cfa15f"
              />
              <path
                d="M17 15 C23 13, 28 10, 30 5 C25 7, 21 10, 17 15 Z"
                fill="#cfa15f"
              />
            </svg>
            <span className={classes.heroDividerLine} />
          </div>

          <p className={classes.heroSubtitle} data-hero="subtitle">
            {isEnglish
              ? 'Bridging Heritage and Modernity'
              : 'பாரம்பரியம் மற்றும் நவீனத்தின் இணைப்பு'}
          </p>

          <p className={classes.heroQuote} data-hero="quote">
            {isEnglish
              ? '“Every town is our home; every person is our kin.” — Kaniyan Pungundranar'
              : '“யாதும் ஊரே யாவரும் கேளிர்” — கணியன் பூங்குன்றனார்'}
          </p>
        </div>

        <div className={classes.scrollCue} data-hero="cue" aria-hidden="true">
          <span className={classes.scrollCueText}>
            {isEnglish ? 'Scroll' : 'கீழே செல்க'}
          </span>
          <span className={classes.scrollCueLine} />
        </div>

        <div className={classes.adhishthanamFrieze} aria-hidden="true" />
      </section>

      {/* 2. PALM-LEAF PROLOGUE (பதிகம்) */}
      <div className={classes.introBand}>
        <LotusMandala
          className={classes.bgMandala}
          dataAttr={{ 'data-mandala': 'intro' }}
        />

        <section className={classes.introSection} data-section="intro">
          <div className={classes.archColumn}>
            <div className={classes.archFrameOuter}>
              {/* Kalasam temple finial crowning the arch apex */}
              <svg
                className={classes.archKalasam}
                viewBox="0 0 36 34"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="kalasamGoldGrad" x1="0" y1="0" x2="36" y2="34">
                    <stop offset="0%" stopColor="#fff3be" />
                    <stop offset="48%" stopColor="#cfa15f" />
                    <stop offset="100%" stopColor="#7a4c16" />
                  </linearGradient>
                </defs>
                <path
                  d="M18 1.5 L21.5 10 Q28 13.5 25.5 22 L29 27 L7 27 L10.5 22 Q8 13.5 14.5 10 Z"
                  fill="url(#kalasamGoldGrad)"
                  stroke="#3a1909"
                  strokeWidth="1.6"
                />
                <rect x="6" y="26.5" width="24" height="5" rx="1.2" fill="#3a1909" stroke="#e9c875" strokeWidth="1" />
              </svg>

              <svg
                className={classes.archClipDefs}
                width="0"
                height="0"
                aria-hidden="true"
              >
                <defs>
                  <clipPath
                    id="aboutTempleArch"
                    clipPathUnits="objectBoundingBox"
                  >
                    <path d="M 0.5 0.02 C 0.56 0.07, 0.64 0.11, 0.74 0.13 C 0.85 0.15, 0.94 0.21, 0.97 0.29 C 0.985 0.34, 0.99 0.4, 0.99 0.46 L 0.99 0.96 Q 0.99 0.99, 0.95 0.99 L 0.05 0.99 Q 0.01 0.99, 0.01 0.96 L 0.01 0.46 C 0.01 0.4, 0.015 0.34, 0.03 0.29 C 0.06 0.21, 0.15 0.15, 0.26 0.13 C 0.36 0.11, 0.44 0.07, 0.5 0.02 Z" />
                  </clipPath>
                </defs>
              </svg>

              <div className={classes.archMediaWrap}>
                <img
                  src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/aboutimg.webp"
                  alt={
                    isEnglish
                      ? 'Ancient Tamil Architecture'
                      : 'பண்டைய தமிழ் கட்டடக்கலை'
                  }
                  className={classes.introImage}
                  data-intro="image"
                />
                <div className={classes.archOverlay} aria-hidden="true" />
              </div>

              <svg
                className={classes.archBorderSvg}
                viewBox="0 0 400 500"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="archGoldGrad" x1="0" y1="0" x2="400" y2="500" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fff0b5" />
                    <stop offset="28%" stopColor="#d9a84e" />
                    <stop offset="56%" stopColor="#8f5c1a" />
                    <stop offset="82%" stopColor="#f3d685" />
                    <stop offset="100%" stopColor="#b88130" />
                  </linearGradient>
                </defs>

                {/* Faint static groove so the arch silhouette stays crisp even before scrolling */}
                <path
                  d="M 200 10 C 224 35, 256 55, 296 65 C 340 75, 376 105, 388 145 C 394 170, 396 200, 396 230 L 396 476 Q 396 495, 376 495 L 24 495 Q 4 495, 4 476 L 4 230 C 4 200, 6 170, 12 145 C 24 105, 60 75, 104 65 C 144 55, 176 35, 200 10 Z"
                  stroke="#3b1a09"
                  strokeWidth="12"
                  strokeOpacity="0.22"
                />

                {/* Bold Dark Bronze Carved Outer Frame (scroll-draw highlighted) */}
                <path
                  data-arch-path
                  d="M 200 10 C 224 35, 256 55, 296 65 C 340 75, 376 105, 388 145 C 394 170, 396 200, 396 230 L 396 476 Q 396 495, 376 495 L 24 495 Q 4 495, 4 476 L 4 230 C 4 200, 6 170, 12 145 C 24 105, 60 75, 104 65 C 144 55, 176 35, 200 10 Z"
                  stroke="#3a1909"
                  strokeWidth="11.5"
                />

                {/* Gleaming Metallic Antique-Gold Ridge (scroll-draw highlighted) */}
                <path
                  data-arch-path
                  d="M 200 10 C 224 35, 256 55, 296 65 C 340 75, 376 105, 388 145 C 394 170, 396 200, 396 230 L 396 476 Q 396 495, 376 495 L 24 495 Q 4 495, 4 476 L 4 230 C 4 200, 6 170, 12 145 C 24 105, 60 75, 104 65 C 144 55, 176 35, 200 10 Z"
                  stroke="url(#archGoldGrad)"
                  strokeWidth="5.8"
                />

                {/* Rich Kumkum / Temple Terracotta Inner Trim (scroll-draw highlighted) */}
                <path
                  data-arch-path
                  d="M 200 22 C 221 44, 251 62, 289 72 C 328 82, 362 108, 374 146 C 380 168, 382 198, 382 228 L 382 468 Q 382 482, 368 482 L 32 482 Q 18 482, 18 468 L 18 228 C 18 198, 20 168, 26 146 C 38 108, 72 82, 111 72 C 149 62, 179 44, 200 22 Z"
                  stroke="#7c2012"
                  strokeWidth="2.8"
                />

                {/* Fine Gold Hairline Accent inside Inner Trim */}
                <path
                  data-arch-path
                  d="M 200 27 C 220 48, 249 65, 286 75 C 324 85, 357 110, 369 147 C 375 168, 377 197, 377 227 L 377 466 Q 377 478, 365 478 L 35 478 Q 23 478, 23 466 L 23 227 C 23 197, 25 168, 31 147 C 43 110, 76 85, 114 75 C 151 65, 180 48, 200 27 Z"
                  stroke="#f4d786"
                  strokeWidth="1.4"
                />
              </svg>

              <span className={classes.archCaption}>
                {isEnglish ? 'Living Sanctuary' : 'வாழும் மரபுக் கோவில்'}
              </span>
            </div>
          </div>

          <article className={classes.introTextContainer} data-intro="folio">
            {/* Palm-leaf punched binding holes & kumkum cords */}
            <span className={`${classes.bindingCord} ${classes.cordLeft}`} aria-hidden="true" />
            <span className={`${classes.bindingCord} ${classes.cordRight}`} aria-hidden="true" />
            <span className={`${classes.bindingHole} ${classes.holeLeft}`} aria-hidden="true" />
            <span className={`${classes.bindingHole} ${classes.holeRight}`} aria-hidden="true" />

            <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcTL}`} />
            <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcTR}`} />
            <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcBL}`} />
            <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcBR}`} />

            <div className={classes.chapterKicker}>
              <span className={classes.kickerDot} aria-hidden="true" />
              <span>{isEnglish ? 'Prologue' : 'பதிகம்'}</span>
            </div>

            <h2 className={classes.introHeading}>
              {isEnglish ? 'About Us' : 'எங்களைப் பற்றி'}
            </h2>
            <div
              className={classes.headingRule}
              data-intro="rule"
              aria-hidden="true"
            />

            <p className={classes.intopara}>
              {isEnglish ? (
                <>
                  <span className={classes.dropCapBox} aria-hidden="true">
                    <span className={classes.dropCapLetter}>W</span>
                  </span>
                  <span className={classes.srOnly}>W</span>
                  elcome to Thamizhi, a passionate platform dedicated to exploring, celebrating, and preserving the rich culture, profound history, classical literature, and timeless beauty of the Tamil language and heritage. We are a new generation of Tamil enthusiasts committed to building a vibrant, inclusive space that bridges tradition and modernity, offering meaningful resources, inspiring stories, and community-driven experiences that keep Tamil close to every heart. Whether you are a native speaker cherishing your roots or a curious learner discovering Tamil’s wonders, we warmly invite you to join us on this beautiful journey to keep our language alive, thriving, and evolving for future generations.
                </>
              ) : (
                'தமிழி – தமிழ் மொழியும் கலாச்சாரமும் நெடுங்காலம் வாழும் மரபுக் களஞ்சியம். "தமிழை நேசிப்போம், தமிழுடன் வாழ்வோம்" — என்ற எங்கள் நெஞ்சார்ந்த ஆசையும், அழைப்பும் இதுவே. தமிழியின் வழியாக, தமிழின் செழுமையான மொழியும், அதன் மரபும், கலாச்சாரமும், மற்றும் அடையாளம் அனைத்தையும் ஒளியுடன் ஒலிக்கச் செய்கிறோம். "பழமையை போற்றும் புதிய தலைமுறை" என்ற மனப்பான்மையுடன், நவீன உலகில் பாரம்பரியத்தை எடுத்துச்சொல்லும் ஒரு முயற்சியாக தமிழி உருவாகியுள்ளது. "தமிழ் என்றும் வாழட்டும்" என்பது எங்கள் உறுதியும் நம்பிக்கையும். தமிழின் எழுத்து, இசை, சிந்தனை, மற்றும் வாழ்வியலின் நுட்பங்கள் தலைமுறைகள் கடந்தும் தழைக்கட்டும் என நாங்கள் வலியுறுத்துகிறோம். தமிழின் அழகை மீண்டும் உணர, அதன் பயணத்தில் பங்கெடுக்க, உங்களை நாங்கள் அன்புடன் வரவேற்கிறோம்.'
              )}
            </p>

            <div className={classes.ledgerRow}>
              {ledgerStats.map((stat) => (
                <div
                  key={stat.label}
                  className={classes.ledgerItem}
                  data-intro="ledger"
                >
                  <span className={classes.ledgerValue}>{stat.value}</span>
                  <span className={classes.ledgerLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>

      {/* 3. SANGAM KALVETTU (STONE INSCRIPTION BAND) */}
      <section className={classes.kalvettuSection} data-section="kalvettu">
        <div className={classes.kalvettuInner} data-kalvettu="inner">
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcTL}`} />
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcTR}`} />
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcBL}`} />
          <CornerFinial className={`${classes.heroCornerSvg} ${classes.hcBR}`} />

          <div className={classes.kalvettuLabel}>
            <span>❖</span>
            <span>{isEnglish ? 'Stone Inscription · Kalvettu' : 'கல்வெட்டு வாசகம்'}</span>
            <span>❖</span>
          </div>

          <p className={classes.kalvettuTamil} data-kalvettu="verse">
            “பிறப்பொக்கும் எல்லா உயிர்க்கும்”
          </p>

          <p className={classes.kalvettuTranslation}>
            {isEnglish
              ? 'All living beings are equal by birth; distinction arises solely through the nobility of one’s deeds.'
              : 'பிறப்பினால் அனைத்து உயிர்களும் சமமானவையே; சிறப்பு என்பது செய்யும் நற்செயல்களினாலேயே அமைகிறது.'}
          </p>

          <span className={classes.kalvettuSource}>
            {isEnglish
              ? '— Thiruvalluvar · Thirukkural 972'
              : '— திருவள்ளுவர் · திருக்குறள் ௯௭௨'}
          </span>
        </div>
      </section>

      {/* 4. TRADITIONAL KOLAM / LOTUS DIVIDER */}
      <div
        className={classes.kolamSection}
        data-section="kolam"
        aria-hidden="true"
      >
        <span className={classes.kolamLineLeft} data-kolam="line" />
        <svg
          className={classes.kolamMotif}
          data-kolam="motif"
          viewBox="0 0 96 44"
          fill="none"
        >
          <path
            d="M48 4 L64 22 L48 40 L32 22 Z"
            stroke="#7a2618"
            strokeWidth="1.6"
            fill="rgba(207, 161, 95, 0.22)"
          />
          <path
            d="M48 11 L58 22 L48 33 L38 22 Z"
            stroke="#8c6223"
            strokeWidth="1.2"
          />
          <circle cx="48" cy="22" r="3" fill="#7a2618" />
          <circle cx="22" cy="22" r="2.5" fill="#8c6223" />
          <circle cx="10" cy="22" r="1.8" fill="#cfa15f" />
          <circle cx="74" cy="22" r="2.5" fill="#8c6223" />
          <circle cx="86" cy="22" r="1.8" fill="#cfa15f" />
        </svg>
        <span className={classes.kolamLineRight} data-kolam="line" />
      </div>

      {/* 5. THE FOUR SACRED PILLARS */}
      <section className={classes.pillarsSection} data-section="pillars">
        <LotusMandala
          className={classes.pillarsMandala}
          dataAttr={{ 'data-mandala': 'pillars' }}
        />

        <header className={classes.pillarsHeader} data-pillars="header">
          <span className={classes.pillarsKicker}>
            {isEnglish ? 'Chronicles of Purpose' : 'மரபின் தூண்கள்'}
          </span>
          <h2 className={classes.pillarsMainTitle}>
            {isEnglish ? 'Four Pillars of Thamizhi' : 'தமிழியின் நான்கு தூண்கள்'}
          </h2>
          <p className={classes.pillarsSubtext}>
            {isEnglish
              ? 'Each palm-leaf folio carries a promise — honoring ancestral memory while welcoming every curious heart into Tamil civilization.'
              : 'ஒவ்வொரு ஓலையும் ஒரு உறுதியைக் கொண்டுள்ளது — மூதாதையர் நினைவைப் போற்றி, தமிழ் நாகரிகத்தை அடுத்த தலைமுறைக்குக் கொண்டு சேர்க்கிறது.'}
          </p>
        </header>

        <div className={classes.roadmapContainer} data-pillars="roadmap">
          <div className={classes.spineTrack} aria-hidden="true" />
          <div
            className={classes.spineProgress}
            data-pillars="spine"
            aria-hidden="true"
          />

          {sections.map((section, index) => (
            <div key={index} className={classes.roadmapItem} data-pillar-item>
              <div className={classes.roadmapMedallion} aria-hidden="true">
                <div className={classes.medallionInner} data-pillar-medallion>
                  <span className={classes.medallionNum}>{section.numeral}</span>
                  <img
                    src={section.image}
                    alt=""
                    className={classes.medallionIcon}
                  />
                </div>
              </div>

              <article className={classes.roadmapContent} data-pillar-folio>
                <span className={`${classes.bindingCord} ${classes.cordLeft}`} aria-hidden="true" />
                <span className={`${classes.bindingCord} ${classes.cordRight}`} aria-hidden="true" />
                <span className={`${classes.bindingHole} ${classes.holeLeft}`} aria-hidden="true" />
                <span className={`${classes.bindingHole} ${classes.holeRight}`} aria-hidden="true" />

                <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcTL}`} />
                <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcTR}`} />
                <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcBL}`} />
                <FolioCorner className={`${classes.folioCornerSvg} ${classes.fcBR}`} />

                <div className={classes.folioHeaderRow}>
                  <span className={classes.roadmapTag}>
                    {section.chapter} · {section.tag}
                  </span>
                  <span className={classes.chapterNumLabel} aria-hidden="true">
                    {section.numeral}
                  </span>
                </div>

                <h3 className={classes.roadmapTitle}>{section.title}</h3>
                <p className={classes.roadmapText}>{section.content}</p>

                <div className={classes.folioFooterMark} aria-hidden="true">
                  <span className={classes.folioGlyph}>❖</span>
                  <span className={classes.folioRule} />
                </div>
              </article>

              <div className={classes.roadmapVisual} data-pillar-visual>
                <div className={classes.cardImageFrame} data-pillar-mask>
                  <img
                    src={section.bg}
                    alt={section.title}
                    className={classes.roadmapImg}
                    data-pillar-img
                    loading="lazy"
                  />
                </div>
                <div className={classes.cardCaptionRow}>
                  <span className={classes.cardCaptionText}>
                    {section.caption}
                  </span>
                  <span className={classes.cardCaptionRule} aria-hidden="true" />
                  <span className={classes.cardCaptionNum} aria-hidden="true">
                    {section.numeral}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CLOSING SANCTUARY INSCRIPTION & ROYAL SEAL */}
      <section className={classes.closingSection}>
        <div className={classes.closingPlaque} data-closing="plaque">
          <div className={classes.closingAura} aria-hidden="true" />

          <div className={classes.closingSealRow}>
            <div className={classes.vilakkuWrap} aria-hidden="true">
              <Kuthuvilakku />
            </div>

            <img
              src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"
              alt="Tamizhi Logo"
              className={classes.closingLogo}
            />

            <div className={`${classes.vilakkuWrap} ${classes.vilakkuWrapRight}`} aria-hidden="true">
              <Kuthuvilakku />
            </div>
          </div>

          <div className={classes.closingEyebrow} aria-hidden="true">
            <span className={classes.closingHairline} />
            <span className={classes.closingOrnament}>
              {isEnglish ? 'TAMIL LIVES ON' : 'வாழ்க தமிழ்'}
            </span>
            <span className={`${classes.closingHairline} ${classes.closingHairlineRight}`} />
          </div>

          <h2 className={classes.closingQuote}>
            {isEnglish
              ? '“Keep Tamil alive, thriving, and evolving for generations to come.”'
              : '“தமிழ் என்றும் வாழட்டும் — தலைமுறைகள் கடந்தும் தழைக்கட்டும்.”'}
          </h2>

          <div className={classes.closingActions}>
            <Link to="/category" className={classes.primaryBtn}>
              <span className={classes.closingBtnLabel}>
                {isEnglish ? 'Explore Categories' : 'வகைகளை ஆராய்க'}
              </span>
              <span className={classes.closingBtnIcon} aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2.5} className={classes.btnArrow} />
              </span>
            </Link>
            <Link to="/write" className={classes.secondaryBtn}>
              <span className={classes.closingBtnLabel}>
                {isEnglish ? 'Contribute Writing' : 'படைப்பை பகிர்க'}
              </span>
              <span className={classes.closingBtnIconSec} aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2.5} className={classes.btnArrow} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;
