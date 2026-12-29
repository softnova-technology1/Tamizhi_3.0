import { useContext, useEffect, useRef, useState } from 'react';
import styles from '../../Stylesheet/ContactRedesign.module.css';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
  FaFacebookF,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaPaperPlane,
} from 'react-icons/fa';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import { nameCheck, emailCheck, numberCheck } from '../../utility/Validation';
import emailjs from '@emailjs/browser';
import { Link, Form } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Context } from '../../Context/contextApi';

gsap.registerPlugin(ScrollTrigger);

/* Subtle minimal Contact hero cleanup — keeping LotusMandala for desk section */
const LotusMandala = () => (
  <svg
    className={styles.bgMandala}
    data-contact="mandala"
    viewBox="0 0 400 400"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="200"
      cy="200"
      r="188"
      stroke="#7a2618"
      strokeWidth="1.5"
      strokeDasharray="6 6"
    />
    <circle cx="200" cy="200" r="170" stroke="#8c6223" strokeWidth="1.8" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 200 200)`}>
        <path
          d="M200 32 C218 72, 222 110, 200 140 C178 110, 182 72, 200 32 Z"
          stroke="#8c6223"
          strokeWidth="1.4"
          fill="rgba(207, 161, 95, 0.2)"
        />
        <circle cx="200" cy="18" r="2.8" fill="#7a2618" />
      </g>
    ))}
    <circle cx="200" cy="200" r="46" stroke="#7a2618" strokeWidth="1.6" />
    <circle cx="200" cy="200" r="12" fill="#7a2618" />
  </svg>
);

const ContactUs = () => {
  const { language } = useContext(Context);
  const isEnglish = language === 'en';
  const containerRef = useRef(null);

  const [fieldValue, setFieldValue] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    phonenumber: '',
  });
  const [edit, hasEdit] = useState({
    firstName: false,
    lastName: false,
    email: false,
    message: false,
    phonenumber: false,
  });
  const [responseValue, setResponse] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    emailjs.init({
      publicKey: 'd4SFdVVQWcQPp5o-d',
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .from('[data-hero="crumb"]', { opacity: 0, y: -10, duration: 0.5 })
          .from('[data-hero="greeting"]', { opacity: 0, y: 14, duration: 0.6 }, '-=0.3')
          .from(
            '[data-hero="title"]',
            { yPercent: 108, duration: 0.9, ease: 'power4.out' },
            '-=0.35',
          )
          .from('[data-hero="divider"]', { scaleX: 0, opacity: 0, duration: 0.6 }, '-=0.48')
          .from('[data-hero="subtitle"]', { opacity: 0, y: 14, duration: 0.6 }, '-=0.4')
          .from('[data-hero="kural"]', { opacity: 0, y: 10, duration: 0.65 }, '-=0.38');

        gsap.to('[data-hero="bg"]', {
          yPercent: 12,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-section="hero"]',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-contact="mandala"]', {
          rotate: 65,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-section="desk"]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.from('[data-desk="form"]', {
          opacity: 0,
          y: 36,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-desk="form"]',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('[data-desk="info"]', {
          opacity: 0,
          y: 40,
          duration: 0.85,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-desk="info"]',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('[data-desk="social"]', {
          opacity: 0,
          y: 26,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-desk="social"]',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.from('[data-desk="hospitality"]', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-desk="hospitality"]',
            start: 'top 90%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [language] },
  );

  const handleChange = (id, value) => {
    setFieldValue((pre) => ({
      ...pre,
      [id]: value,
    }));
    hasEdit((pre) => ({
      ...pre,
      [id]: false,
    }));
  };

  const handleBlur = (id) => {
    hasEdit((pre) => ({
      ...pre,
      [id]: true,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { firstName, lastName, email, message, phonenumber } = fieldValue;

    if (
      firstName.trim() &&
      lastName.trim() &&
      email.trim() &&
      message.trim() &&
      phonenumber.trim()
    ) {
      if (
        nameCheck(firstName) &&
        nameCheck(lastName) &&
        emailCheck(email) &&
        numberCheck(phonenumber)
      ) {
        setIsSending(true);
        emailjs
          .send('service_vbtow0s', 'template_ug73dsx', fieldValue)
          .then(
            (response) => {
              if (response.status === 200) {
                setResponse('success');
                setFieldValue({
                  firstName: '',
                  lastName: '',
                  email: '',
                  message: '',
                  phonenumber: '',
                });
                hasEdit({
                  firstName: false,
                  lastName: false,
                  email: false,
                  message: false,
                  phonenumber: false,
                });
              }
            },
            () => {
              setResponse('error');
            },
          )
          .finally(() => {
            setIsSending(false);
          });
      } else {
        setResponse('invalid');
      }
    } else {
      setResponse('missing');
    }
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.contactContainer} ${!isEnglish ? styles.tamilLang : ''}`}
    >
      {/* 1. CLEAN LUXURY TEMPLE HERO */}
      <section className={styles.heroSection} data-section="hero">
        <div className={styles.heroBg} data-hero="bg" aria-hidden="true" />
        <div className={styles.heroVignette} aria-hidden="true" />

        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbWrapper} data-hero="crumb">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link to="/" className={styles.homeLink}>
                {isEnglish ? 'Home' : 'முகப்பு'}
              </Link>
              <span className={styles.arrow} aria-hidden="true">
                <MdKeyboardDoubleArrowRight />
              </span>
              <span className={styles.current} aria-current="page">
                {isEnglish ? 'Contact' : 'தொடர்பு'}
              </span>
            </nav>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.greetingText} data-hero="greeting">
              {isEnglish ? 'வணக்கம்  ·  VANAKKAM' : 'வணக்கம்  ·  அன்புடன்'}
            </span>

            <div className={styles.titleMask}>
              <h1 className={styles.heroTitle} data-hero="title">
                {isEnglish ? 'Get in Touch' : 'தொடர்பு கொள்ள'}
              </h1>
            </div>

            <div
              className={styles.heroDivider}
              data-hero="divider"
              aria-hidden="true"
            />

            <p className={styles.heroSubtitle} data-hero="subtitle">
              {isEnglish
                ? 'Have questions about Tamil heritage, archives, or contributing to Tamizhi? Write to us and start a conversation.'
                : 'தமிழ் மரபு, வரலாற்று ஆவணங்கள் அல்லது தமிழியில் படைப்புகளைப் பகிர்வது குறித்து எங்களுக்கு எழுதுங்கள்.'}
            </p>

            <p className={styles.heroKuralLine} data-hero="kural">
              {isEnglish
                ? '“இன்சொல் இனிதீன்றல் காண்பான்”  —  Kind words always bring gentle joy.'
                : '“இன்சொல் இனிதீன்றல் காண்பான்”  —  திருக்குறள் ௯௯'}
            </p>
          </div>
        </div>

        <div className={styles.heroGoldSeam} aria-hidden="true" />
      </section>

      {/* 2. ROYAL CORRESPONDENCE DESK */}
      <div className={styles.deskBand} data-section="desk">
        <LotusMandala />

        <main className={styles.mainContent}>
          {/* LEFT: Antique Parchment Letter Form */}
          <div className={styles.formCard} data-desk="form">
            <div className={styles.formHeader}>
              <div className={styles.formKicker}>
                <span className={styles.kickerDiamond} aria-hidden="true" />
                <span>
                  {isEnglish ? 'Royal Dispatch · ஓலை மடல்' : 'ஓலை மடல்'}
                </span>
              </div>
              <h2 className={styles.sectionHeading}>
                {isEnglish ? 'Send us a Message' : 'மடல் அனுப்புக'}
              </h2>
              <div className={styles.headingRule} aria-hidden="true" />
              <p className={styles.formIntroNote}>
                {isEnglish
                  ? 'Share your thoughts, historical insights, or collaborations directly with our editorial team.'
                  : 'உங்கள் கருத்துகள், வரலாற்றுத் தகவல்கள் மற்றும் ஆலோசனைகளை எங்களுடன் பகிருங்கள்.'}
              </p>
            </div>

            {responseValue === 'success' && (
              <div className={`${styles.statusMessage} ${styles.success}`}>
                {isEnglish
                  ? 'Thank you! Your message has been sent successfully.'
                  : 'நன்றி! உங்கள் மடல் வெற்றிகரமாக அனுப்பப்பட்டது.'}
              </div>
            )}
            {responseValue === 'error' && (
              <div className={`${styles.statusMessage} ${styles.error_msg}`}>
                {isEnglish
                  ? 'Oops! Something went wrong. Please try again later.'
                  : 'மன்னிக்கவும்! தொழில்நுட்பப் பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.'}
              </div>
            )}
            {responseValue === 'invalid' && (
              <div className={`${styles.statusMessage} ${styles.warning}`}>
                {isEnglish
                  ? 'Please check your input and ensure all fields are valid.'
                  : 'தயவுசெய்து அனைத்து தகவல்களையும் சரியாக உள்ளிடவும்.'}
              </div>
            )}
            {responseValue === 'missing' && (
              <div className={`${styles.statusMessage} ${styles.warning}`}>
                {isEnglish
                  ? 'Please fill in all the required fields.'
                  : 'தயவுசெய்து தேவையான அனைத்து கட்டங்களையும் நிரப்பவும்.'}
              </div>
            )}

            <Form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.inputGroup}>
                <div className={styles.fieldWrapper}>
                  <label htmlFor="contact-firstName" className={styles.fieldLabel}>
                    {isEnglish ? 'First Name' : 'முதல் பெயர்'}
                  </label>
                  <input
                    id="contact-firstName"
                    className={styles.input}
                    type="text"
                    placeholder={isEnglish ? 'First Name' : 'உங்கள் முதல் பெயர்'}
                    value={fieldValue.firstName}
                    onBlur={() => handleBlur('firstName')}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                  />
                  {edit.firstName && !nameCheck(fieldValue.firstName) && (
                    <span className={styles.error}>
                      {isEnglish
                        ? 'First name must be under 25 characters'
                        : 'முதல் பெயர் 25 எழுத்துகளுக்குள் இருக்க வேண்டும்'}
                    </span>
                  )}
                </div>

                <div className={styles.fieldWrapper}>
                  <label htmlFor="contact-lastName" className={styles.fieldLabel}>
                    {isEnglish ? 'Last Name' : 'இறுதிப் பெயர்'}
                  </label>
                  <input
                    id="contact-lastName"
                    className={styles.input}
                    type="text"
                    placeholder={isEnglish ? 'Last Name' : 'உங்கள் இறுதிப் பெயர்'}
                    value={fieldValue.lastName}
                    onBlur={() => handleBlur('lastName')}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                  />
                  {edit.lastName && !nameCheck(fieldValue.lastName) && (
                    <span className={styles.error}>
                      {isEnglish
                        ? 'Last name must be under 25 characters'
                        : 'இறுதிப் பெயர் 25 எழுத்துகளுக்குள் இருக்க வேண்டும்'}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.inputGroup}>
                <div className={styles.fieldWrapper}>
                  <label htmlFor="contact-email" className={styles.fieldLabel}>
                    {isEnglish ? 'Email Address' : 'மின்னஞ்சல்'}
                  </label>
                  <input
                    id="contact-email"
                    className={styles.input}
                    type="email"
                    placeholder={
                      isEnglish ? 'you@example.com' : 'மின்னஞ்சல் முகவரி'
                    }
                    value={fieldValue.email}
                    onBlur={() => handleBlur('email')}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  {edit.email && !emailCheck(fieldValue.email) && (
                    <span className={styles.error}>
                      {isEnglish
                        ? 'Please enter a valid email address'
                        : 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்'}
                    </span>
                  )}
                </div>

                <div className={styles.fieldWrapper}>
                  <label htmlFor="contact-phone" className={styles.fieldLabel}>
                    {isEnglish ? 'Phone Number' : 'தொலைபேசி எண்'}
                  </label>
                  <input
                    id="contact-phone"
                    className={styles.input}
                    type="tel"
                    placeholder={
                      isEnglish ? '10-digit Number' : '10 இலக்க எண்'
                    }
                    maxLength="10"
                    value={fieldValue.phonenumber}
                    onBlur={() => handleBlur('phonenumber')}
                    onInput={(e) =>
                      (e.target.value = e.target.value.replace(/[^0-9]/g, ''))
                    }
                    onChange={(e) =>
                      handleChange('phonenumber', e.target.value)
                    }
                  />
                  {edit.phonenumber && !numberCheck(fieldValue.phonenumber) && (
                    <span className={styles.error}>
                      {isEnglish
                        ? 'Please enter a valid 10-digit number'
                        : 'சரியான 10 இலக்க எண்ணை உள்ளிடவும்'}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.fieldWrapper}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  {isEnglish ? 'Your Message' : 'உங்கள் செய்தி'}
                </label>
                <textarea
                  id="contact-message"
                  className={styles.textarea}
                  placeholder={
                    isEnglish
                      ? "What's on your mind?"
                      : 'உங்கள் கருத்துகளை இங்கே எழுதுங்கள்...'
                  }
                  value={fieldValue.message}
                  onBlur={() => handleBlur('message')}
                  onChange={(e) => handleChange('message', e.target.value)}
                />
                {edit.message && !fieldValue.message.trim() && (
                  <span className={styles.error}>
                    {isEnglish
                      ? 'Please enter your message'
                      : 'தயவுசெய்து உங்கள் செய்தியை உள்ளிடவும்'}
                  </span>
                )}
              </div>

              <div className={styles.submitRow}>
                <button
                  className={styles.submitBtn}
                  type="submit"
                  disabled={isSending}
                >
                  <span>
                    {isSending
                      ? isEnglish
                        ? 'Sending...'
                        : 'அனுப்புகிறது...'
                      : isEnglish
                        ? 'Send Message'
                        : 'மடல் அனுப்புக'}
                  </span>
                  <span className={styles.submitIconWrap} aria-hidden="true">
                    <FaPaperPlane size={12} />
                  </span>
                </button>
                <span className={styles.submitNote}>
                  {isEnglish
                    ? 'Replies within 1–2 business days.'
                    : '1–2 பணி நாட்களில் பதில் அளிக்கப்படும்.'}
                </span>
              </div>
            </Form>
          </div>

          {/* RIGHT: Carved Dark Chola Granite Contact Plaque */}
          <div className={styles.infoSidebar}>
            <div className={styles.infoCard} data-desk="info">
              <div className={styles.infoCardHeader}>
                <div className={styles.infoSeal} aria-hidden="true">
                  த
                </div>
                <h2 className={styles.infoCardTitle}>
                  {isEnglish ? 'Contact Sanctum' : 'தொடர்பு விவரங்கள்'}
                </h2>
              </div>

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <FaPhoneAlt />
                  </div>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {isEnglish ? 'Call Us' : 'அழைக்க'}
                    </span>
                    <a
                      href="tel:+916385118083"
                      className={styles.infoValueLink}
                    >
                      +91 63851 18083
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <FaEnvelope />
                  </div>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {isEnglish ? 'Email Us' : 'மின்னஞ்சல்'}
                    </span>
                    <a
                      href="mailto:vanakkam@tamizhi.blog"
                      className={styles.infoValueLink}
                    >
                      vanakkam@tamizhi.blog
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <FaMapMarkerAlt />
                  </div>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {isEnglish ? 'Visit Us' : 'முகவரி'}
                    </span>
                    <span className={styles.infoValue}>
                      1st Floor, Softnova Appartment, SNV Mahal back side, Near
                      SBI bank, Peravurani.
                    </span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <FaRegCalendarAlt />
                  </div>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>
                      {isEnglish ? 'Working Hours' : 'பணி நேரம்'}
                    </span>
                    <span className={styles.infoValue}>
                      {isEnglish
                        ? 'Mon – Fri: 10AM – 6PM'
                        : 'திங்கள் – வெள்ளி: காலை 10 – மாலை 6'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.socialCard} data-desk="social">
              <h3 className={styles.socialTitle}>
                {isEnglish ? 'Follow our Journey' : 'எங்களைப் பின்தொடர'}
              </h3>
              <div className={styles.socialGrid}>
                <Link
                  to="https://www.facebook.com/people/Softnovatech/61561099109544/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIcon}
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </Link>
                <Link
                  to="https://api.whatsapp.com/send/?phone=6385118083"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIcon}
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
                </Link>
                <Link
                  to="https://www.instagram.com/tamizhi_official_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIcon}
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </Link>
                <Link
                  to="https://www.youtube.com/@TamizhiBlog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIcon}
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </Link>
                <Link
                  to="https://www.linkedin.com/company/softnovatechnology/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIcon}
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 3. DIRECT HOSPITALITY STRIP */}
      <section className={styles.hospitalitySection}>
        <div className={styles.hospitalityBar} data-desk="hospitality">
          <div className={styles.hospitalityText}>
            <h3 className={styles.hospitalityTitle}>
              {isEnglish
                ? 'Prefer a Direct Conversation?'
                : 'நேரடியாக உரையாட விரும்புகிறீர்களா?'}
            </h3>
            <p className={styles.hospitalitySub}>
              {isEnglish
                ? 'From Peravurani in Tamil Nadu to Tamils around the world — message us instantly on WhatsApp.'
                : 'தமிழ்நாட்டின் பேராவூரணியிலிருந்து உலகத் தமிழருக்கு — வாட்ஸ்அப் வழியாக உடனடியாகத் தொடர்பு கொள்ளுங்கள்.'}
            </p>
          </div>
          <a
            href="https://api.whatsapp.com/send/?phone=6385118083"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            <FaWhatsapp size={18} />
            <span>
              {isEnglish ? 'Chat on WhatsApp' : 'வாட்ஸ்அப் உரையாடல்'}
            </span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
