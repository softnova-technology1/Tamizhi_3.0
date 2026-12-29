import { useContext, useState, useEffect, useRef } from 'react';
import styles from '../../Stylesheet/contacthome.module.css';
import { Form, Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { nameCheck, emailCheck, numberCheck } from '../../utility/Validation';
import { Context } from '../../Context/contextApi';
import ScrollTitle from './ScrollTitle';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import {
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from 'react-icons/fa';
// import scrollVideo from '../../image/contactdove.mp4';
const ContactPillarSvg = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 44 380"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="40" height="7" rx="1" stroke="#cfa15f" strokeWidth="1.3" fill="rgba(207, 161, 95, 0.14)" />
    <path d="M5 9 H39 L35 17 H9 Z" stroke="#cfa15f" strokeWidth="1.2" fill="rgba(207, 161, 95, 0.08)" />
    <path d="M9 17 H35 L30 25 H14 Z" stroke="#cfa15f" strokeWidth="1.2" />
    <rect x="12" y="25" width="20" height="6" stroke="#cfa15f" strokeWidth="1.1" />
    <path d="M13 31 H31 L27 39 H17 Z" stroke="#cfa15f" strokeWidth="1.1" />
    <line x1="15" y1="45" x2="29" y2="45" stroke="#cfa15f" strokeWidth="1.2" />
    <line x1="15" y1="49" x2="29" y2="49" stroke="#cfa15f" strokeWidth="1" />
    <rect x="16" y="39" width="12" height="302" stroke="#cfa15f" strokeWidth="1.2" fill="rgba(207, 161, 95, 0.08)" />
    <line x1="20" y1="49" x2="20" y2="331" stroke="#cfa15f" strokeWidth="0.9" strokeOpacity="0.7" />
    <line x1="24" y1="49" x2="24" y2="331" stroke="#cfa15f" strokeWidth="0.9" strokeOpacity="0.7" />
    <rect x="14" y="182" width="16" height="16" stroke="#cfa15f" strokeWidth="1.1" fill="rgba(207, 161, 95, 0.14)" />
    <line x1="14" y1="190" x2="30" y2="190" stroke="#cfa15f" strokeWidth="1" />
    <line x1="15" y1="331" x2="29" y2="331" stroke="#cfa15f" strokeWidth="1" />
    <line x1="15" y1="335" x2="29" y2="335" stroke="#cfa15f" strokeWidth="1.2" />
    <path d="M17 341 H27 L31 349 H13 Z" stroke="#cfa15f" strokeWidth="1.1" />
    <rect x="12" y="349" width="20" height="6" stroke="#cfa15f" strokeWidth="1.1" />
    <path d="M14 355 H30 L35 363 H9 Z" stroke="#cfa15f" strokeWidth="1.2" />
    <path d="M9 363 H35 L39 371 H5 Z" stroke="#cfa15f" strokeWidth="1.2" fill="rgba(207, 161, 95, 0.08)" />
    <rect x="2" y="371" width="40" height="7" rx="1" stroke="#cfa15f" strokeWidth="1.3" fill="rgba(207, 161, 95, 0.14)" />
  </svg>
);

const SPIRAL_RINGS = Array.from({ length: 16 }, (_, i) => i);

const ContactUs = () => {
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
  const { language } = useContext(Context);

  const [responseValue, setResponse] = useState(false);
  const [bookPhase, setBookPhase] = useState('closed');
  const bookTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (bookTimerRef.current) clearTimeout(bookTimerRef.current);
    };
  }, []);

  const handleOpenBook = () => {
    if (bookPhase !== 'closed') return;
    if (bookTimerRef.current) clearTimeout(bookTimerRef.current);
    setBookPhase('opening');
    bookTimerRef.current = setTimeout(() => {
      setBookPhase('open');
    }, 860);
  };

  const handleCloseBook = () => {
    if (bookPhase !== 'open') return;
    if (bookTimerRef.current) clearTimeout(bookTimerRef.current);
    setBookPhase('closing');
    bookTimerRef.current = setTimeout(() => {
      setBookPhase('closed');
    }, 860);
  };

  const isBookClosed = bookPhase === 'closed';
  const bookStageClass =
    bookPhase === 'closed'
      ? styles.bookClosed
      : bookPhase === 'opening'
        ? styles.bookOpening
        : bookPhase === 'open'
          ? styles.bookOpened
          : styles.bookClosing;
  let firstNameCheck =
    edit.firstName && !nameCheck(fieldValue.firstName.trim());
  let lastNameCheck = edit.lastName && !nameCheck(fieldValue.lastName.trim());
  let phoneNumbercheck =
    edit.phonenumber && !numberCheck(fieldValue.phonenumber);
  let emailChecked = edit.email && !emailCheck(fieldValue.email);
  let messageCheck = edit.message && !fieldValue.message.trim().length > 0;
  useEffect(() => {
    emailjs.init({
      publicKey: 'd4SFdVVQWcQPp5o-d',
    });
  }, []);
  function handleSubmit(event) {
    event.preventDefault();
    const { firstName, lastName, email, message, phonenumber } = fieldValue;

    if (
      firstName.trim().length > 0 &&
      lastName.trim().length > 0 &&
      email.trim().length > 0 &&
      message.trim().length > 0 &&
      phonenumber.trim().length > 0
    ) {
      if (
        nameCheck(firstName) &&
        nameCheck(lastName) &&
        emailCheck(email) &&
        numberCheck(phonenumber)
      ) {
        emailjs.send('service_vbtow0s', 'template_ug73dsx', fieldValue).then(
          function (response) {
            if (response.status === 200) {
              setResponse(true);

              setFieldValue((pre) => {
                return {
                  firstName: '',
                  lastName: '',
                  email: '',
                  message: '',
                  phonenumber: '',
                };
              });
              hasEdit(() => {
                return {
                  firstName: false,
                  lastName: false,
                  email: false,
                  message: false,
                  phonenumber: false,
                };
              });
            }
          },
          function (error) {
            setResponse('error');
          },
        );
      } else {
        setResponse('data-entry-false');
      }
    } else {
      setResponse('data-entry-false');
    }
  }
  function handleChange(id, value) {
    setFieldValue((pre) => {
      return {
        ...pre,
        [id]: value,
      };
    });
    hasEdit((pre) => {
      return {
        ...pre,
        [id]: false,
      };
    });
  }
  function handleBlur(id) {
    hasEdit((pre) => {
      return {
        ...pre,
        [id]: true,
      };
    });
  }
  let responseData = (function () {
    if (responseValue === true)
      return (
        <p
          className={styles.success}
          style={{ width: '75%', marginBottom: '2rem' }}
        >
          Successfully submitted
        </p>
      );
    else if (responseValue === 'error')
      return (
        <p
          className={styles.danger}
          style={{ width: '75%', marginBottom: '2rem' }}
        >
          Submission Failed. Please try again
        </p>
      );
    else if (responseValue === 'data-entry-false')
      return (
        <p
          className={styles.warning}
          style={{ width: '75%', marginBottom: '2rem' }}
        >
          Please enter valid value in all fields
        </p>
      );
  })();

  return (
    <div className={`containers ${styles.contactSection}`}>
      <div className={styles.headerWrap}>
        <ScrollTitle className={styles.title}>
          {language === 'en' ? 'Contact Us' : 'தொடர்பு கொள்ள...'}
        </ScrollTitle>
      </div>

     

      <div className={styles.contactGrid}>
        <div className={styles.videoCol} id={styles.colsone}>
          <div className={styles.imageWrapper}>
            <div className={styles.mandapamFrame}>
              <img
                src="/images/corners/dynasty-coin.png"
                alt=""
                aria-hidden="true"
                className={styles.topSealCoin}
                loading="lazy"
              />

              <div className={styles.archCrown} aria-hidden="true">
                <span className={styles.archCrownInner} />
              </div>

              <div className={styles.mandapamBody}>
                <ContactPillarSvg className={`${styles.sidePillar} ${styles.pillarLeft}`} />

                <div className={styles.videoViewport}>
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={styles.contactImage}
                    preload="auto"
                  >
                    <source src="/videos/royal-dispatch.mp4" type="video/mp4" />
                  </video>
                </div>

                <ContactPillarSvg className={`${styles.sidePillar} ${styles.pillarRight}`} />
              </div>

              <div className={styles.templePlinth} aria-hidden="true">
                <div className={styles.videoCaptionBar}>
                  <span className={styles.captionLine} />
                  <i className={styles.captionDiamond}>❖</i>
                  <span className={styles.captionLine} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.bookCol} id={styles.colstwo}>
          <div className={styles.bookPerspective}>
            <div className={`${styles.bookStage} ${bookStageClass}`}>
              {/* 3D Hinged Front Leather Cover (half-width upright book when closed; swings -180deg to open) */}
              <div
                className={styles.bookCover}
                onClick={handleOpenBook}
                role={isBookClosed ? 'button' : undefined}
                tabIndex={isBookClosed ? 0 : -1}
                aria-label={language === 'en' ? 'Open contact book' : 'தொடர்பு புத்தகத்தைத் திறக்கவும்'}
                onKeyDown={(e) => {
                  if (isBookClosed && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleOpenBook();
                  }
                }}
              >
                {/* Front Face: Leather Cover */}
                <div className={styles.coverFront}>
                  <div className={styles.coverSpiralBinding} aria-hidden="true">
                    {SPIRAL_RINGS.map((ring) => (
                      <div key={ring} className={styles.spiralRingItem}>
                        <span className={styles.spiralHole} />
                        <span className={styles.spiralWire} />
                      </div>
                    ))}
                  </div>
                  <div className={styles.coverBrassCornerTL} aria-hidden="true" />
                  <div className={styles.coverBrassCornerTR} aria-hidden="true" />
                  <div className={styles.coverBrassCornerBL} aria-hidden="true" />
                  <div className={styles.coverBrassCornerBR} aria-hidden="true" />
                  <div className={styles.coverInnerBorder}>
                    <div className={styles.coverSeal}>
                      <span>த</span>
                    </div>
                    <span className={styles.coverEyebrow}>
                      {language === 'en' ? 'TAMIZHI CHRONICLE' : 'தமிழி ஆவணம்'}
                    </span>
                    <h3 className={styles.coverTitle}>
                      {language === 'en' ? "Let's get connected" : 'இணைந்திருப்போம்...'}
                    </h3>
                    <div className={styles.coverOrnament} aria-hidden="true">
                      <span />
                      <i>✦</i>
                      <span />
                    </div>
                    <p className={styles.coverHint}>
                      <BookOpen size={15} />
                      <span>{language === 'en' ? 'Click to open book' : 'திறக்க கிளிக் செய்யவும்'}</span>
                    </p>
                  </div>
                  <div className={styles.coverPageEdges} aria-hidden="true" />
                </div>

                {/* Back Face: Inner Left Parchment Page (visible as cover swings past 90deg) */}
                <div className={styles.coverBack} aria-hidden="true" />
              </div>

              {/* Open Two-Page Heritage Book Spread (First Page: Contact Form) */}
            <div className={styles.bookSpread}>
              <div className={styles.leatherBinding}>
                <span className={`${styles.brassCorner} ${styles.brassTL}`} aria-hidden="true" />
                <span className={`${styles.brassCorner} ${styles.brassTR}`} aria-hidden="true" />
                <span className={`${styles.brassCorner} ${styles.brassBL}`} aria-hidden="true" />
                <span className={`${styles.brassCorner} ${styles.brassBR}`} aria-hidden="true" />
                <span className={`${styles.sideClasp} ${styles.claspLeft}`} aria-hidden="true" />
                <span className={`${styles.sideClasp} ${styles.claspRight}`} aria-hidden="true" />

                <div className={styles.pagesDeck}>
                  <div className={styles.spineCrease} aria-hidden="true" />
                  <div className={styles.openSpiralBinding} aria-hidden="true">
                    {SPIRAL_RINGS.map((ring) => (
                      <div key={ring} className={styles.openSpiralItem}>
                        <span className={styles.openHoleLeft} />
                        <span className={styles.openSpiralWire} />
                        <span className={styles.openHoleRight} />
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={styles.closeBookBtn}
                    onClick={handleCloseBook}
                    aria-label={language === 'en' ? 'Close book' : 'புத்தகத்தை மூடு'}
                    title={language === 'en' ? 'Close book' : 'புத்தகத்தை மூடு'}
                  >
                    <X size={14} />
                  </button>

                  <img
                    src="/images/corners/quill-inkwell.png"
                    alt=""
                    aria-hidden="true"
                    className={styles.quillInkwell}
                    loading="lazy"
                  />

                  <div className={styles.bookContent}>
                    <div className={styles.leftPage}>
                      <div className={styles.leftPageSeal}>
                        <span>த</span>
                      </div>
                      <span className={styles.leftPageEyebrow}>
                        {language === 'en' ? 'TAMIZHI CHRONICLE' : 'தமிழி ஆவணம்'}
                      </span>
                      <h3 className={styles.formTitle}>
                        {language === 'en' ? "Let's get connected" : 'இணைந்திருப்போம்...'}
                      </h3>
                      <div className={styles.titleOrnament} aria-hidden="true">
                        <span />
                        <i>❖</i>
                        <span />
                      </div>
                      <p className={styles.leftPageNote}>
                        {language === 'en'
                          ? 'Share your thoughts, manuscripts, or inquiries with our editorial desk.'
                          : 'உங்கள் கருத்துக்கள், படைப்புகள் அல்லது கேள்விகளை எங்கள் ஆசிரியர் குழுவுடன் பகிர்ந்து கொள்ளுங்கள்.'}
                      </p>

                      <div className={styles.socialIcons}>
                        <div className={styles.iconborder}>
                          <Link
                            className={styles.iconcolor}
                            to="https://www.facebook.com/people/Softnovatech/61561099109544/"
                            target="_blank"
                            aria-label="Facebook"
                          >
                            <FaFacebookF className={styles.iconcolor1} />
                          </Link>
                        </div>
                        <div className={styles.iconborder2}>
                          <Link
                            className={styles.iconcolor}
                            to="https://api.whatsapp.com/send/?phone=6385118083"
                            target="_blank"
                            aria-label="Whatsapp"
                          >
                            <FaWhatsapp className={styles.iconcolor1} />
                          </Link>
                        </div>
                        <div className={styles.iconborder3}>
                          <Link
                            className={styles.iconcolor}
                            to="https://www.instagram.com/tamizhi_official_/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                          >
                            <FaInstagram className={styles.iconcolor1} />
                          </Link>
                        </div>
                        <div className={styles.iconborder3}>
                          <Link
                            className={styles.iconcolor}
                            to="https://www.youtube.com/@TamizhiBlog"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube"
                          >
                            <FaYoutube className={styles.iconcolor1} />
                          </Link>
                        </div>
                        <div className={styles.iconborder1}>
                          <Link
                            className={styles.iconcolor}
                            to="https://www.linkedin.com/company/softnovatechnology/"
                            target="_blank"
                            aria-label="LinkedIn"
                          >
                            <FaLinkedin className={styles.iconcolor1} />
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className={styles.rightPage}>
                      <h4 className={styles.rightPageTitle}>
                        {language === 'en' ? 'Write to us' : 'எங்களுக்கு எழுதுங்கள்'}
                      </h4>

                      {responseData && <div className="text-center">{responseData}</div>}

                      <Form
                        onSubmit={(event) => handleSubmit(event)}
                        method="POST"
                        noValidate
                        autoComplete="nope"
                      >
                        <div className="row g-3">
                          <div className="col-sm-6">
                            <input
                              type="text"
                              className={styles.inputBox}
                              placeholder={language === 'en' ? 'First Name' : 'முதல் பெயர்'}
                              value={fieldValue.firstName}
                              required
                              name="firstName"
                              onBlur={() => handleBlur('firstName')}
                              onChange={(event) => handleChange('firstName', event.target.value)}
                            />
                            {firstNameCheck && (
                              <p className="text-danger" style={{ fontSize: '1.2rem', marginTop: '4px' }}>
                                {language === 'en'
                                  ? 'First Name should be less than 25 characters'
                                  : 'முதல் பெயர் 25 எழுத்துக்களுக்கு குறைவாக இருக்க வேண்டும்'}
                              </p>
                            )}
                          </div>
                          <div className="col-sm-6">
                            <input
                              type="text"
                              name="lastName"
                              value={fieldValue.lastName}
                              required
                              onBlur={() => handleBlur('lastName')}
                              className={styles.inputBox}
                              placeholder={language === 'en' ? 'Last Name' : 'இறுதி பெயர்'}
                              onChange={(event) => handleChange('lastName', event.target.value)}
                            />
                            {lastNameCheck && (
                              <p className="text-danger" style={{ fontSize: '1.2rem', marginTop: '4px' }}>
                                {language === 'en'
                                  ? 'Last Name should be less than 25 characters'
                                  : 'இறுதி பெயர் 25 எழுத்துக்களுக்கு குறைவாக இருக்க வேண்டும்'}
                              </p>
                            )}
                          </div>

                          <div className="col-sm-6">
                            <input
                              type="email"
                              name="email"
                              required
                              value={fieldValue.email}
                              className={styles.inputBox}
                              onBlur={() => handleBlur('email')}
                              placeholder={language === 'en' ? 'Email address' : 'மின்னஞ்சல் முகவரி'}
                              onChange={(event) => handleChange('email', event.target.value)}
                            />
                            {emailChecked && (
                              <p className="text-danger" style={{ fontSize: '1.2rem', marginTop: '4px' }}>
                                {language === 'en'
                                  ? 'Please enter valid email'
                                  : 'சரியான மின்னஞ்சலை உள்ளிடவும்'}
                              </p>
                            )}
                          </div>
                          <div className="col-sm-6">
                            <input
                              type="tel"
                              className={styles.inputBox}
                              placeholder={language === 'en' ? 'Phone Number' : 'தொலைபேசி எண்'}
                              maxLength="10"
                              required
                              value={fieldValue.phonenumber}
                              onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                              onChange={(e) => handleChange('phonenumber', e.target.value)}
                              onBlur={() => handleBlur('phonenumber')}
                              name="phonenumber"
                            />
                            {phoneNumbercheck && (
                              <p className="text-danger" style={{ fontSize: '1.2rem', marginTop: '4px' }}>
                                {language === 'en'
                                  ? 'Please enter valid PhoneNumber'
                                  : 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்'}
                              </p>
                            )}
                          </div>

                          <div className="col-12">
                            <textarea
                              className={styles.textArea}
                              placeholder={language === 'en' ? 'Your Message...' : 'எனது செய்தி...'}
                              required
                              onBlur={() => handleBlur('message')}
                              value={fieldValue.message}
                              name="message"
                              onChange={(event) => handleChange('message', event.target.value)}
                            ></textarea>
                            {messageCheck && (
                              <p className="text-danger" style={{ fontSize: '1.2rem', marginTop: '4px' }}>
                                {language === 'en'
                                  ? 'Please enter valid message'
                                  : 'சரியான செய்தியை உள்ளிடவும்'}
                              </p>
                            )}
                          </div>

                          <div className="col-12">
                            <button type="submit" className={styles.submitButton}>
                              <span>{language === 'en' ? 'SUBMIT' : 'அனுப்புக'}</span>
                              <ArrowRight size={15} className={styles.btnArrow} />
                            </button>
                          </div>
                        </div>
                      </Form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
