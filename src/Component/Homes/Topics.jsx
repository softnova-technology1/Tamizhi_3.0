import React, { useContext } from 'react';
import { ArrowRight } from 'lucide-react';
import styles from '../../Stylesheet/Topics.module.css';
import ScrollTitle from '../Homes/ScrollTitle';
import { Context } from '../../Context/contextApi';
import { useNavigate } from 'react-router-dom';

const Topics = () => {
    const { language } = useContext(Context);
    const navigate = useNavigate();

    const cards = [
        {
            id: 'chola',
            variant: styles.cardWide,
            imageClass: styles.chola,
            tagEn: '300 BCE – 1297 CE',
            tagTa: 'கிமு 300 – கிபி 1297',
            titleEn: 'CHOLA DYNASTY',
            titleTa: 'சோழர் அரசாட்சி',
            descEn: 'The Cholas were a prominent dynasty in South India from the Sangam Age, renowned for monumental temples, bronze artistry, and vast maritime trade.',
            descTa: 'சோழர்கள் தென்னிந்தியாவில் ஒரு முக்கிய வம்சமாக இருந்தனர்; சங்க காலம் முதல் கட்டிடக்கலை மற்றும் வெளிநாட்டு வர்த்தகத்தில் சிறந்து விளங்கினர்.',
            ctaEn: 'READ MORE',
            ctaTa: 'மேலும் பார்க்க',
            route: '/kings/chola',
        },
        {
            id: 'historical',
            variant: styles.cardNarrow,
            imageClass: styles.historical,
            tagEn: 'HERITAGE SITES',
            tagTa: 'பாரம்பரியம்',
            titleEn: 'HISTORICAL PLACES',
            titleTa: 'பாரம்பரிய இடங்கள்',
            descEn: 'Tamil Nadu is home to timeless UNESCO heritage landmarks, rock-cut sanctuaries, and architectural marvels that reflect centuries of culture.',
            descTa: 'இந்தியாவின் தெற்குப் பகுதியில் அமைந்துள்ள தமிழ்நாடு, அதன் வளமான கலாச்சார பாரம்பரியம் மற்றும் வரலாற்று அடையாளங்களுக்குப் பெயர் பெற்றது.',
            ctaEn: 'EXPLORE',
            ctaTa: 'ஆராயுங்கள்',
            route: '/historical_place',
        },
        {
            id: 'tamilar',
            variant: styles.cardNarrow,
            imageClass: styles.tamilarSmall,
            tagEn: 'CULTURE & ROOTS',
            tagTa: 'மொழி & பண்பாடு',
            titleEn: 'TAMILAR',
            titleTa: 'தமிழர்',
            descEn: 'The Tamils are an ancient Dravidian ethnolinguistic civilization united by the classical Tamil language, Sangam poetry, and living traditions.',
            descTa: 'தமிழர்கள் திராவிட இனமொழிக் குழுவாகும்; உலகின் தொன்மையான செம்மொழியாம் தமிழ் மொழி மற்றும் பண்பாட்டு வேர்களைக் கொண்டவர்கள்.',
            ctaEn: 'EXPLORE',
            ctaTa: 'ஆராயுங்கள்',
            route: '/history/thamizhar',
        },
        {
            id: 'pandyan',
            variant: styles.cardWide,
            imageClass: styles.pandyan,
            tagEn: 'MADURAI SANGAM',
            tagTa: 'மதுரைத் தமிழ்ச்சங்கம்',
            titleEn: 'PANDYAN DYNASTY',
            titleTa: 'பாண்டியர் அரசாட்சி',
            descEn: 'Earliest of the Muvendhar and famed patrons of the Tamil Sangams in Madurai, the Pandyas flourished through pearl fisheries and classical literature.',
            descTa: 'பாண்டியர்கள் மூவேந்தர்களில் முந்தியவர்கள்; தங்கள் தலைநகரான மதுரையில் நடைபெற்ற தமிழ் சங்கங்களின் ஆதரவாளர்களாகப் புகழ் பெற்றவர்கள்.',
            ctaEn: 'READ MORE',
            ctaTa: 'மேலும் பார்க்க',
            route: '/kings/pandyan',
        },
    ];

    return (
        <section className={`section-padding ${styles.topicsSection}`}>
            <div className="container">
                <div className={styles.header}>
                    <ScrollTitle className={styles.title}>
                        {language === 'en' ? 'INTERESTING TOPICS' : 'சுவாரசியமான தலைப்புகள்'}
                    </ScrollTitle>
                </div>

                <div className={styles.bentoGrid}>
                    {cards.map((card) => (
                        <div
                            key={card.id}
                            className={`${styles.card} ${card.variant} ${card.imageClass}`}
                            onClick={() => navigate(card.route)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    navigate(card.route);
                                }
                            }}
                        >
                            <div className={styles.overlay} />
                            <div className={styles.innerFrame} />

                            <div className={styles.content}>
                                <span className={styles.tagPill}>
                                    {language === 'en' ? card.tagEn : card.tagTa}
                                </span>
                                <h3 className={styles.cardTitle}>
                                    {language === 'en' ? card.titleEn : card.titleTa}
                                </h3>
                                <p className={styles.cardDesc}>
                                    {language === 'en' ? card.descEn : card.descTa}
                                </p>
                                <button
                                    type="button"
                                    className={styles.ctaBtn}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(card.route);
                                    }}
                                >
                                    <span>{language === 'en' ? card.ctaEn : card.ctaTa}</span>
                                    <ArrowRight size={15} className={styles.btnArrow} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Topics;
