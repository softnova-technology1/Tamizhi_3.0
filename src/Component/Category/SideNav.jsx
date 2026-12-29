import classes from '../../Stylesheet/SideNav.module.css';
import { Context } from '../../Context/contextApi';
import { useContext, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';

export default function SideNav({
  data,
  nameOfContent,
  handleReadMore = () => {},
}) {
  const { darkmode, language } = useContext(Context);
  const location = useLocation();

  const scrollContainerRef = useRef(null);
  const scrollState = useRef({ isHovered: false, direction: 1 });

  useEffect(() => {
    const checkWidth = () => window.innerWidth <= 991;
    if (!checkWidth()) return;

    let animationId;
    const scrollStep = 0.5;

    const animateScroll = () => {
      const container = scrollContainerRef.current;
      if (container && !scrollState.current.isHovered) {
        if (
          container.scrollLeft >=
          container.scrollWidth - container.clientWidth - 1
        ) {
          scrollState.current.direction = -1;
        } else if (container.scrollLeft <= 0) {
          scrollState.current.direction = 1;
        }

        container.scrollLeft += scrollStep * scrollState.current.direction;
      }
      animationId = requestAnimationFrame(animateScroll);
    };

    animationId = requestAnimationFrame(animateScroll);

    return () => cancelAnimationFrame(animationId);
  }, [data]);

  const categoryTitles = {
    en: {
      history: 'History',
      kings: 'Kings',
      war: 'War',
      culture: 'Culture',
      temple: 'Temple',
      architecture: 'Architecture',
      historical_place: 'Historical Place',
      poet: 'Poet',
      books: 'Books',
      lord: 'Lord',
      excavation: 'Excavation',
      mythology: 'Mythology',
    },
    ta: {
      history: 'வரலாறு',
      kings: 'அரசர்கள்',
      war: 'போர்',
      culture: 'கலாச்சாரம்',
      temple: 'கோவில்',
      architecture: 'கட்டிடக்கலை',
      historical_place: 'வரலாற்று இடம்',
      poet: 'கவிஞர்',
      books: 'புத்தகங்கள்',
      lord: 'இறைவன்',
      excavation: 'அகழ்வாராய்ச்சி',
      mythology: 'புராணம்',
    },
  };

  const displayTitle =
    nameOfContent &&
    categoryTitles[language] &&
    categoryTitles[language][nameOfContent.toLowerCase()]
      ? categoryTitles[language][nameOfContent.toLowerCase()]
      : data?.title || '';

  const genericSections = [
    'intro',
    'background',
    'course',
    'outcome',
    'significance',
    'conclusion',
    'sources',
    'summary',
    'reign',
    'legacy',
    'early',
    'middle',
    'later',
    'history',
    'administration',
    'religion',
    'society',
    'etymology',
    'origin',
    'alphabet',
    'languages',
    'cultural',
    'religious',
    'architectural',
    'features',
    'prominent',
    'excavations',
    'research',
    'discoveries',
    'findings',
    'phases',
    'members',
    'details',
    'contributions',
    'implications',
    'முடிவுரை',
    'பின்னணி',
    'போக்கு',
    'முக்கியத்துவம்',
    'வரலாறு',
    'நிர்வாகம்',
    'சமயம்',
    'பெயர்க்காரணம்',
    'தோற்றம்',
    'மொழி',
    'கலாச்சாரம',
    'அகழ்வாராய்ச்சி',
    'ஆராய்ச்சி',
    'கண்டுபிடிப்புகள்',
    'கட்டங்கள்',
    'உறுப்பினர்கள்',
    'தகவல்கள்',
    'அறிமுகம்',
    'விளைவு',
    'பாடநெறி',
    'ஆதாரங்கள்',
    'சான்றுகள்',
    'சுருக்கம்',
  ];

  const isDark = darkmode !== 'off';

  const normalize = (s) =>
    (s || '')
      .trim()
      .toLowerCase()
      .replace(/[^\w\u00C0-\u1FFF\u2C00-\uD7FF]+/g, '_')
      .replace(/^_+|_+$/g, '');

  const safeDecode = (str) => {
    try {
      return decodeURIComponent(str);
    } catch {
      return str;
    }
  };

  const introLabel = language === 'en' ? 'Introduction' : 'அறிமுகம்';
  const chapterEyebrow =
    language === 'en' ? 'Archive Chapters' : 'ஆவண அத்தியாயங்கள்';
  const currentHash = normalize(safeDecode(location.hash).substring(1));

  const displayItems = [];

  const isGeneralCategory =
    normalize(nameOfContent) === 'mythology' ||
    normalize(nameOfContent) === 'history' ||
    normalize(nameOfContent) === 'culture' ||
    normalize(nameOfContent) === 'kings' ||
    normalize(nameOfContent) === 'lord' ||
    normalize(nameOfContent) === 'historical_place' ||
    normalize(nameOfContent) === 'excavation';

  const shouldShowIntro =
    data.description &&
    data.description.length > 0 &&
    data.description[0].trim().length > 0;

  if (shouldShowIntro) {
    displayItems.push({
      subHeading: isGeneralCategory ? introLabel : data.title || introLabel,
      isIntro: true,
      id: normalize(data.title),
    });
  }

  if (data.subTitle) {
    data.subTitle.forEach((item) => {
      if (!item.subHeading) return;
      const isRedundant =
        normalize(item.subHeading) === normalize(data.title);
      if (!isRedundant || !shouldShowIntro) {
        displayItems.push(item);
      }
    });
  }

  const usedIds = new Map();
  let currentMajorHeading = data.title;
  const processedItems = displayItems.map((item) => {
    if (item.isIntro) {
      return { ...item, normalizedHeading: item.id };
    }

    const isGeneric = genericSections.some((g) =>
      item.subHeading.toLowerCase().includes(g)
    );
    if (!isGeneric) currentMajorHeading = item.subHeading;

    const contextualId =
      currentMajorHeading === item.subHeading
        ? item.subHeading
        : `${currentMajorHeading}_${item.subHeading}`;

    let normalizedHeading = normalize(contextualId);
    if (usedIds.has(normalizedHeading)) {
      const count = usedIds.get(normalizedHeading) + 1;
      usedIds.set(normalizedHeading, count);
      normalizedHeading = `${normalizedHeading}_${count}`;
    } else {
      usedIds.set(normalizedHeading, 1);
    }

    return { ...item, normalizedHeading, isGeneric, currentMajorHeading };
  });

  let activeIndex = processedItems.findIndex(
    (item) => item.normalizedHeading === currentHash
  );
  if (activeIndex === -1) activeIndex = 0;

  const majorCount = processedItems.filter((item) => !item.isGeneric).length;
  let majorCounter = 0;

  return (
    <aside
      className={`${classes.sideNavRoot} ${isDark ? classes.darkSideNav : ''}`}
      aria-label={displayTitle}
    >
      <div className={classes.chapterHeader}>
        <span className={classes.chapterEyebrow}>{chapterEyebrow}</span>
        <h1 className={classes.maintitle}>{displayTitle}</h1>
        <div className={classes.titleRuleRow} aria-hidden="true">
          <span className={classes.titleRule} />
          <span className={classes.titleDiamond} />
          <span className={classes.chapterCount}>
            {majorCount}{' '}
            {language === 'en'
              ? majorCount === 1
                ? 'Section'
                : 'Sections'
              : 'பகுதிகள்'}
          </span>
        </div>
      </div>

      <div
        className={classes.navItemsContainer}
        ref={scrollContainerRef}
        onTouchStart={() => {
          scrollState.current.isHovered = true;
        }}
        onTouchEnd={() => {
          setTimeout(() => {
            scrollState.current.isHovered = false;
          }, 3000);
        }}
        onMouseEnter={() => {
          scrollState.current.isHovered = true;
        }}
        onMouseLeave={() => {
          setTimeout(() => {
            scrollState.current.isHovered = false;
          }, 1000);
        }}
      >
        {processedItems.map((item, index) => {
          const targetHash = `#${item.normalizedHeading}`;
          const isActive = index === activeIndex;

          const isGroupActive =
            currentHash.startsWith(normalize(item.currentMajorHeading)) ||
            (!location.hash &&
              (normalize(item.currentMajorHeading) === normalize(data.title) ||
                normalize(item.currentMajorHeading) ===
                  normalize(processedItems[0]?.currentMajorHeading)));

          if (item.isGeneric && !isGroupActive) {
            return null;
          }

          if (!item.isGeneric) {
            majorCounter += 1;
          }
          const formattedNum = String(majorCounter).padStart(2, '0');

          return (
            <div
              key={`${item.subHeading}_${index}`}
              className={`${classes.navItemWrapper} ${
                item.isGeneric ? classes.nestedWrapper : ''
              } ${
                item.isGeneric && isGroupActive ? classes.nestedActiveGroup : ''
              }`}
            >
              <a
                href={targetHash}
                className={classes.navAnchor}
                onClick={(e) => {
                  e.preventDefault();
                  const cleanHash = item.normalizedHeading;
                  window.location.hash = cleanHash;

                  if (window.innerWidth <= 991) {
                    const navContainer = scrollContainerRef.current;
                    if (navContainer) {
                      const y =
                        navContainer.getBoundingClientRect().top +
                        window.scrollY -
                        20;
                      window.scrollTo({ top: y, behavior: 'smooth' });
                    }
                  }
                }}
              >
                <button
                  type="button"
                  className={`${classes.clickbtn} ${
                    item.isGeneric ? classes.subBtn : classes.majorBtn
                  } ${isActive ? classes.activeBtn : ''}`}
                  onClick={(event) => {
                    handleReadMore(event);
                  }}
                >
                  <span className={classes.btnMain}>
                    {!item.isGeneric && (
                      <span className={classes.indexBadge}>{formattedNum}</span>
                    )}
                    <span
                      className={`${classes.btnLabel} ${
                        item.isGeneric ? classes.subLabel : classes.majorLabel
                      }`}
                    >
                      {item.subHeading}
                    </span>
                  </span>

                  <span className={classes.btnTrailing} aria-hidden="true">
                    {isActive ? (
                      <span className={classes.activeDot} />
                    ) : (
                      <ChevronRight
                        size={16}
                        className={classes.chevronIcon}
                      />
                    )}
                  </span>
                </button>
              </a>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
