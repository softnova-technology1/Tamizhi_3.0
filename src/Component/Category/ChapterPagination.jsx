import { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Context } from '../../Context/contextApi';
import classes from '../../Stylesheet/ContentComponent.module.css';

const GENERIC_SECTIONS = [
  'intro', 'background', 'course', 'outcome', 'significance', 'conclusion', 'sources', 'summary',
  'reign', 'legacy', 'early', 'middle', 'later', 'history', 'administration', 'religion', 'society',
  'etymology', 'origin', 'alphabet', 'languages', 'cultural', 'religious', 'architectural', 'features', 'prominent',
  'excavations', 'research', 'discoveries', 'findings', 'phases', 'members', 'details', 'contributions', 'implications',
  'முடிவுரை', 'பின்னணி', 'போக்கு', 'முக்கியத்துவம்', 'வரலாறு', 'நிர்வாகம்', 'சமயம்', 'பெயர்க்காரணம்', 'தோற்றம்', 'மொழி',
  'கலாச்சாரம', 'அகழ்வாராய்ச்சி', 'ஆராய்ச்சி', 'கண்டுபிடிப்புகள்', 'கட்டங்கள்', 'உறுப்பினர்கள்', 'தகவல்கள்', 'அறிமுகம்',
  'விளைவு', 'பாடநெறி', 'ஆதாரங்கள்', 'சான்றுகள்', 'சுருக்கம்',
];

const GENERAL_CATEGORIES = new Set([
  'mythology', 'history', 'culture', 'kings', 'lord', 'historical_place', 'excavation',
]);

const defaultNormalize = (s) =>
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

export default function ChapterPagination({
  data,
  nameOfContent,
  scrollTargetRef,
  customNormalize,
}) {
  const { darkmode, language } = useContext(Context);
  const location = useLocation();
  const isDark = darkmode !== 'off';
  const normalize = customNormalize || defaultNormalize;

  if (!data) return null;

  const introLabel = language === 'en' ? 'Introduction' : 'அறிமுகம்';
  const isGeneral = GENERAL_CATEGORIES.has(normalize(nameOfContent));

  const shouldShowIntro =
    Array.isArray(data.description) &&
    data.description.length > 0 &&
    data.description[0].trim().length > 0;

  const rawItems = [];
  if (shouldShowIntro) {
    rawItems.push({
      label: isGeneral ? introLabel : data.title || introLabel,
      isIntro: true,
      id: normalize(data.title),
    });
  }

  if (Array.isArray(data.subTitle)) {
    for (const item of data.subTitle) {
      if (!item?.subHeading) continue;
      const isRedundant = normalize(item.subHeading) === normalize(data.title);
      if (!isRedundant || !shouldShowIntro) {
        rawItems.push({
          label: item.subHeading,
          isIntro: false,
        });
      }
    }
  }

  const usedIds = new Map();
  let currentMajor = data.title;
  const pages = [];

  for (const item of rawItems) {
    if (item.isIntro) {
      pages.push({ label: item.label, hash: item.id });
      continue;
    }

    const isGeneric = GENERIC_SECTIONS.some((g) =>
      item.label.toLowerCase().includes(g)
    );
    if (!isGeneric) {
      currentMajor = item.label;
    }

    const contextualId =
      currentMajor === item.label
        ? item.label
        : `${currentMajor}_${item.label}`;

    let normId = normalize(contextualId);
    if (usedIds.has(normId)) {
      const count = usedIds.get(normId) + 1;
      usedIds.set(normId, count);
      normId = `${normId}_${count}`;
    } else {
      usedIds.set(normId, 1);
    }

    if (!isGeneric) {
      pages.push({ label: item.label, hash: normId });
    }
  }

  if (pages.length <= 1) return null;

  const currentHash = normalize(safeDecode(location.hash).substring(1));
  let currentIndex = pages.findIndex((p) => p.hash === currentHash);
  if (currentIndex === -1 && currentHash) {
    // If currently on a nested generic subsection, match its parent chapter prefix
    const prefixIdx = pages.findIndex((p) => currentHash.startsWith(`${p.hash}_`));
    if (prefixIdx !== -1) currentIndex = prefixIdx;
  }
  if (currentIndex === -1) currentIndex = 0;

  const prevPage = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const nextPage = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;
  const progressPct = ((currentIndex + 1) / pages.length) * 100;

  const goTo = (page) => {
    if (!page) return;
    window.location.hash = page.hash;
    setTimeout(() => {
      if (scrollTargetRef?.current) {
        const top =
          scrollTargetRef.current.getBoundingClientRect().top +
          window.scrollY -
          96;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const prevLabel = language === 'en' ? 'Previous' : 'முந்தைய பகுதி';
  const nextLabel = language === 'en' ? 'Next' : 'அடுத்த பகுதி';

  return (
    <nav
      className={`${classes.paginationBar} ${isDark ? classes.darkPagination : ''}`}
      aria-label={language === 'en' ? 'Chapter pagination' : 'பகுதி நகர்வு'}
    >
      <div className={classes.paginationDivider} aria-hidden="true">
        <span className={classes.paginationLine} />
        <span className={classes.paginationDiamond} />
        <span className={classes.paginationLine} />
      </div>

      <div className={classes.paginationRow}>
        {/* Previous Button */}
        <button
          type="button"
          className={`${classes.pageBtn} ${classes.prevBtn} ${!prevPage ? classes.pageBtnDisabled : ''}`}
          disabled={!prevPage}
          onClick={() => goTo(prevPage)}
        >
          <span className={classes.pageBtnIcon} aria-hidden="true">
            <ArrowLeft size={18} />
          </span>
          <span className={classes.pageBtnText}>
            <span className={classes.pageBtnKicker}>{prevLabel}</span>
            <span className={classes.pageBtnTitle}>
              {prevPage ? prevPage.label : language === 'en' ? 'Start of archive' : 'தொடக்கப் பகுதி'}
            </span>
          </span>
        </button>

        {/* Center Progress Indicator */}
        <div className={classes.pageCounter} aria-live="polite">
          <span className={classes.pageNumbers}>
            <strong>{String(currentIndex + 1).padStart(2, '0')}</strong>
            <span className={classes.pageSlash}>/</span>
            <span>{String(pages.length).padStart(2, '0')}</span>
          </span>
          <div className={classes.pageTrack} aria-hidden="true">
            <div
              className={classes.pageFill}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Next Button */}
        <button
          type="button"
          className={`${classes.pageBtn} ${classes.nextBtn} ${!nextPage ? classes.pageBtnDisabled : ''}`}
          disabled={!nextPage}
          onClick={() => goTo(nextPage)}
        >
          <span className={`${classes.pageBtnText} ${classes.nextBtnText}`}>
            <span className={classes.pageBtnKicker}>{nextLabel}</span>
            <span className={classes.pageBtnTitle}>
              {nextPage ? nextPage.label : language === 'en' ? 'End of archive' : 'இறுதிப் பகுதி'}
            </span>
          </span>
          <span className={`${classes.pageBtnIcon} ${classes.nextBtnIcon}`} aria-hidden="true">
            <ArrowRight size={18} />
          </span>
        </button>
      </div>
    </nav>
  );
}
