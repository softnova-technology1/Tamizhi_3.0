import { Search, X, ZoomIn, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useOutletContext, useLocation } from 'react-router-dom';
import classes from '../../Stylesheet/ContentComponent.module.css';
import { Context } from '../../Context/contextApi';
import { useContext, useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChapterPagination from './ChapterPagination';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';

export default function ContentComponent() {
  const [data, nameOfContent] = useOutletContext();
  const { darkmode, language } = useContext(Context);
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [lightbox, setLightbox] = useState(null); // { images: [{src, caption}], index: number }
  const contentTopRef = useRef(null);

  const isDark = darkmode !== 'off';

  const safeDecode = (str) => {
    try {
      return decodeURIComponent(str);
    } catch {
      return str;
    }
  };

  const hash = location.hash ? safeDecode(location.hash.substring(1)) : null;
  let activeSections = [];
  let isIntroduction = false;

  const normalize = (s) =>
    (s || '')
      .trim()
      .toLowerCase()
      .replace(/[^\w\u00C0-\u1FFF\u2C00-\uD7FF]+/g, '_')
      .replace(/^_+|_+$/g, '');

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

  const cleanCaption = (text) => {
    if (!text) return '';
    return text.toString().replace(/[\s+]*\d+$/g, '').replace(/\+/g, ' ').trim();
  };

  const renderBreakText = (text) => {
    if (!text || typeof text !== 'string') return text;
    return text.split(/<\/br>|<br>|<br\/>/).map((part, idx, arr) => (
      <span key={idx}>
        {part}
        {idx < arr.length - 1 && <br />}
      </span>
    ));
  };

  const openLightbox = useCallback((imgArray, index) => {
    if (!imgArray || !imgArray.length) return;
    const normalizedImages = imgArray.map((img) => ({
      src: img.image,
      caption: cleanCaption(img.imgTitle || img.name || ''),
    }));
    setLightbox({ images: normalizedImages, index });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepLightbox = useCallback((delta) => {
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      const next = (prev.index + delta + prev.images.length) % prev.images.length;
      return { ...prev, index: next };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, closeLightbox, stepLightbox]);

  useEffect(() => {
    if (location.hash) {
      const elementId = normalize(safeDecode(location.hash.substring(1)));
      const timer = setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [location.hash, data]);

  const renderGallery = (images, keyPrefix) => {
    if (!images || !Array.isArray(images) || images.length === 0) return null;
    const isSingle = images.length === 1;

    return (
      <div
        className={
          isSingle ? classes.flexContainerSingle : classes.flexContainer
        }
      >
        {images.map((img, i) => {
          const caption = cleanCaption(img.imgTitle);
          return (
            <button
              type="button"
              key={`${keyPrefix}_img_${i}_${img.image || ''}`}
              className={`${classes.imageWrapper} ${
                isSingle ? classes.singleImageWrapper : ''
              }`}
              onClick={() => openLightbox(images, i)}
              aria-label={caption || img.name || 'Inspect archive image'}
            >
              <div className={classes.imageFrame}>
                <img
                  src={img.image}
                  alt={img.name || caption || 'content image'}
                  className={classes.imgsize}
                  loading="lazy"
                />
                <span className={classes.zoomHint} aria-hidden="true">
                  <ZoomIn size={16} />
                </span>
              </div>
              {caption && <p className={classes.imageCaption}>{caption}</p>}
            </button>
          );
        })}
      </div>
    );
  };

  const renderRecursiveData = (items, filterTitle = false, depth = 0) => {
    if (!items || !Array.isArray(items)) return null;

    return items.map((item, index) => {
      const shouldHide =
        filterTitle === true ||
        (typeof filterTitle === 'string' &&
          normalize(item.title || item.subHeading) === normalize(filterTitle));
      const itemKey = `item_${depth}_${index}_${normalize(item.title || item.subHeading || '')}`;

      return (
        <article
          key={itemKey}
          className={`${classes.contentItem} ${
            depth > 0 ? classes.nestedContentItem : ''
          }`}
        >
          {!shouldHide && (item.title || item.subHeading) && (
            <div className={classes.subHeadingBar}>
              <h3 className={classes.contentTitle}>
                {item.title || item.subHeading}
              </h3>
            </div>
          )}

          {renderGallery(item.image, itemKey)}

          {item.description &&
            (Array.isArray(item.description)
              ? item.description
              : [item.description]
            ).map((desc, i) => (
              <p
                key={`${itemKey}_desc_${i}`}
                className={classes.contentDescription}
              >
                {renderBreakText(desc)}
              </p>
            ))}

          {item.list && Array.isArray(item.list) && (
            <ul className={classes.contentList}>
              {item.list.map((listItem, i) => (
                <li key={`${itemKey}_li_${i}`}>{listItem}</li>
              ))}
            </ul>
          )}

          {item.details &&
            (Array.isArray(item.details)
              ? item.details
              : [item.details]
            ).map((detail, i) => (
              <p
                key={`${itemKey}_detail_${i}`}
                className={`${classes.contentDescription} ${classes.detailHighlight}`}
              >
                {detail}
              </p>
            ))}

          {item.persons &&
            item.persons.map((person, i) => (
              <div
                key={`${itemKey}_person_${i}`}
                className={classes.personCard}
              >
                <h4 className={classes.personName}>
                  {person.imgTitle || person.name}
                </h4>
                {person.image && (
                  <button
                    type="button"
                    className={classes.personImgBtn}
                    onClick={() =>
                      openLightbox(
                        [
                          {
                            image: person.image,
                            imgTitle: person.imgTitle || person.name,
                          },
                        ],
                        0
                      )
                    }
                  >
                    <img
                      src={person.image}
                      alt={person.name || 'Archive figure'}
                      className={classes.personImg}
                      loading="lazy"
                    />
                  </button>
                )}
                <p className={classes.contentDescription}>
                  {person.content || person.description}
                </p>
              </div>
            ))}

          {item.data && (
            <div className={classes.nestedData}>
              {renderRecursiveData(item.data, filterTitle, depth + 1)}
            </div>
          )}
        </article>
      );
    });
  };

  const isGeneralCategory =
    normalize(nameOfContent) === 'mythology' ||
    normalize(nameOfContent) === 'history' ||
    normalize(nameOfContent) === 'culture' ||
    normalize(nameOfContent) === 'kings' ||
    normalize(nameOfContent) === 'lord' ||
    normalize(nameOfContent) === 'historical_place' ||
    normalize(nameOfContent) === 'excavation';

  if (hash) {
    const normalizedHash = normalize(hash);

    if (normalizedHash === normalize(data.title)) {
      isIntroduction = true;
      if (data.subTitle) {
        for (let i = 0; i < data.subTitle.length; i++) {
          const isGeneric = genericSections.some((g) =>
            data.subTitle[i].subHeading.toLowerCase().includes(g)
          );
          const isRedundant =
            normalize(data.subTitle[i].subHeading) === normalize(data.title);
          if (isGeneric || isRedundant) {
            activeSections.push(data.subTitle[i]);
          } else {
            break;
          }
        }
      }
    } else {
      const usedIds = new Map();
      let currentMajorHeading = data.title;
      const processedSubTitles = [];
      for (const sub of data.subTitle || []) {
        const isGeneric = genericSections.some((g) =>
          sub.subHeading.toLowerCase().includes(g)
        );
        if (!isGeneric) currentMajorHeading = sub.subHeading;

        const contextualId =
          currentMajorHeading === sub.subHeading
            ? sub.subHeading
            : `${currentMajorHeading}_${sub.subHeading}`;

        let normalizedSubHeading = normalize(contextualId);
        if (usedIds.has(normalizedSubHeading)) {
          const count = usedIds.get(normalizedSubHeading) + 1;
          usedIds.set(normalizedSubHeading, count);
          normalizedSubHeading = `${normalizedSubHeading}_${count}`;
        } else {
          usedIds.set(normalizedSubHeading, 1);
        }

        processedSubTitles.push({
          ...sub,
          normalizedSubHeading,
          isGeneric,
          majorHeading: currentMajorHeading,
        });
      }

      const targetItem = processedSubTitles.find(
        (s) => s.normalizedSubHeading === normalizedHash
      );

      if (targetItem) {
        if (!targetItem.isGeneric) {
          const index = processedSubTitles.indexOf(targetItem);
          activeSections.push(targetItem);
          for (let i = index + 1; i < processedSubTitles.length; i++) {
            if (processedSubTitles[i].isGeneric) {
              activeSections.push(processedSubTitles[i]);
            } else {
              break;
            }
          }
        } else {
          activeSections.push(targetItem);
        }
        isIntroduction = false;
      }
    }

    if (activeSections.length === 0 && !isIntroduction) {
      isIntroduction = true;
    }
  } else {
    const hasDescription =
      data.description &&
      data.description.length > 0 &&
      data.description[0].trim().length > 0;

    if (hasDescription) {
      isIntroduction = true;
      if (data.subTitle && data.subTitle.length > 0) {
        for (let i = 0; i < data.subTitle.length; i++) {
          const isGeneric = genericSections.some((g) =>
            data.subTitle[i].subHeading.toLowerCase().includes(g)
          );
          const isRedundant =
            normalize(data.subTitle[i].subHeading) === normalize(data.title);
          if (isGeneric || isRedundant) {
            activeSections.push(data.subTitle[i]);
          } else {
            break;
          }
        }
      }
    } else if (data.subTitle && data.subTitle.length > 0) {
      activeSections = [data.subTitle[0]];
      for (let i = 1; i < data.subTitle.length; i++) {
        const isGeneric = genericSections.some((g) =>
          data.subTitle[i].subHeading.toLowerCase().includes(g)
        );
        if (isGeneric) {
          activeSections.push(data.subTitle[i]);
        } else {
          break;
        }
      }
      isIntroduction = false;
    } else {
      isIntroduction = true;
    }
  }

  const pageTransition = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  };

  const searchResults = [];
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    let currentMajorHeadingSearch = data.title;

    for (const sub of data.subTitle || []) {
      const isGeneric = genericSections.some((g) =>
        sub.subHeading.toLowerCase().includes(g)
      );
      if (!isGeneric) currentMajorHeadingSearch = sub.subHeading;

      const contextualId =
        currentMajorHeadingSearch === sub.subHeading
          ? sub.subHeading
          : `${currentMajorHeadingSearch}_${sub.subHeading}`;

      if (sub.data) {
        for (const eachData of sub.data) {
          const matchTitle =
            eachData.title && eachData.title.toLowerCase().includes(q);
          const matchDesc =
            eachData.description &&
            eachData.description.some((d) => d.toLowerCase().includes(q));
          const matchSub =
            sub.subHeading && sub.subHeading.toLowerCase().includes(q);
          if (matchTitle || matchDesc || matchSub) {
            searchResults.push({
              ...eachData,
              parentSubHeading: sub.subHeading,
              contextualId,
            });
          }
        }
      }
    }
  }

  const isSearchEmpty = searchResults.length === 0;
  const activeContextLabel = searchQuery.trim()
    ? language === 'en'
      ? `Search Results (${searchResults.length})`
      : `தேடல் முடிவுகள் (${searchResults.length})`
    : isIntroduction
      ? language === 'en'
        ? 'Chapter Overview'
        : 'அத்தியாய அறிமுகம்'
      : language === 'en'
        ? 'Archive Entry'
        : 'ஆவணப் பதிவு';

  return (
    <div
      ref={contentTopRef}
      className={`${classes.contentRoot} ${isDark ? classes.darkContent : ''}`}
    >
      {/* Top Editorial Action Bar */}
      <div className={classes.topActionBar}>
        <div className={classes.entryMeta}>
          <span className={classes.metaDot} aria-hidden="true" />
          <span className={classes.metaLabel}>{activeContextLabel}</span>
        </div>

        <div className={classes.searchContainer}>
          <div className={classes.searchBox}>
            <Search className={classes.searchIcon} size={17} aria-hidden="true" />
            <input
              type="text"
              placeholder="Global Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={classes.searchInput}
              aria-label="Global Search"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length > 0) {
                  const firstMatch = searchResults[0];
                  if (firstMatch.contextualId) {
                    window.location.hash = normalize(firstMatch.contextualId);
                    setSearchQuery('');
                  }
                }
              }}
            />
            {searchQuery && (
              <button
                type="button"
                className={classes.clearSearchBtn}
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {searchQuery.trim() !== '' ? (
          <motion.div
            key="search-results"
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            exit={pageTransition.exit}
            transition={pageTransition.transition}
            className={classes.contentOver}
          >
            <p className={classes.searchSummary}>
              Showing results for <strong>&ldquo;{searchQuery}&rdquo;</strong>
            </p>
            {isSearchEmpty ? (
              <div className={classes.emptyState}>
                <p>No archival entries matched your search.</p>
                <button
                  type="button"
                  className={classes.emptyResetBtn}
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              </div>
            ) : (
              <div className={classes.searchResultsStack}>
                {searchResults.map((item, index) => (
                  <article
                    key={`search_${item.title || item.parentSubHeading}_${index}`}
                    className={classes.searchCard}
                  >
                    <div className={classes.searchCardHeader}>
                      {item.parentSubHeading && (
                        <span className={classes.searchBadge}>
                          {item.parentSubHeading}
                        </span>
                      )}
                      {item.contextualId && (
                        <button
                          type="button"
                          className={classes.jumpBtn}
                          onClick={() => {
                            window.location.hash = normalize(item.contextualId);
                            setSearchQuery('');
                          }}
                        >
                          Open section <ArrowRight size={14} />
                        </button>
                      )}
                    </div>

                    {item.title && item.title !== item.parentSubHeading && (
                      <h3 className={classes.title2}>{item.title}</h3>
                    )}

                    {renderGallery(item.image, `search_${index}`)}

                    {item.description &&
                      item.description.map((value, dIdx) => (
                        <p
                          className={classes.marginBottomdes}
                          key={`search_desc_${index}_${dIdx}`}
                        >
                          {renderBreakText(value)}
                        </p>
                      ))}

                    {item.list && (
                      <ul className={classes.contentList}>
                        {item.list.map((liItem, lIdx) => (
                          <li key={`search_list_${index}_${lIdx}`}>{liItem}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        ) : isIntroduction ? (
          <motion.div
            key="introduction"
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            exit={pageTransition.exit}
            transition={pageTransition.transition}
            className={classes.contentOver}
          >
            <header className={classes.sectionHeader}>
              <h2 className={classes.title1}>{data.title}</h2>
              <div className={classes.headerRule} aria-hidden="true">
                <span className={classes.ruleBar} />
                <span className={classes.ruleDiamond} />
              </div>
            </header>

            {renderGallery(data.image, `intro_${normalize(data.title)}`)}

            {data.description &&
              (Array.isArray(data.description)
                ? data.description
                : [data.description]
              ).map((descriptionArray, idx) => (
                <p
                  key={`${data.title}_desc_${idx}`}
                  className={`${classes.marginBottomdes} ${
                    idx === 0 ? classes.leadParagraph : ''
                  }`}
                >
                  {renderBreakText(descriptionArray)}
                </p>
              ))}

            {activeSections.length > 0 && (
              <div className={classes.activeSectionsBlock}>
                {activeSections.map((section, idx) => {
                  const isRedundant =
                    normalize(data.title) === normalize(section.subHeading);
                  const contextualId = isRedundant
                    ? section.subHeading
                    : `${data.title}_${section.subHeading}`;
                  return (
                    <div
                      key={`intro_sec_${idx}_${normalize(section.subHeading)}`}
                      id={normalize(contextualId)}
                      className={classes.sectionAnchor}
                    >
                      {renderRecursiveData([section], isRedundant)}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={
              activeSections.length > 0
                ? activeSections[0].subHeading
                : 'empty'
            }
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            exit={pageTransition.exit}
            transition={pageTransition.transition}
            className={classes.contentOver}
          >
            {activeSections.length > 0 ? (
              activeSections.map((section, sectionIdx) => (
                <div
                  key={`active_${sectionIdx}_${normalize(section.subHeading)}`}
                  className={classes.sectionBlock}
                >
                  {section.subHeading && (
                    <header className={classes.sectionHeader}>
                      <h3 className={classes.title1}>{section.subHeading}</h3>
                      <div className={classes.headerRule} aria-hidden="true">
                        <span className={classes.ruleBar} />
                        <span className={classes.ruleDiamond} />
                      </div>
                    </header>
                  )}

                  {!isGeneralCategory &&
                    sectionIdx === 0 &&
                    data.subTitle &&
                    normalize(section.majorHeading || section.subHeading) ===
                      normalize(data.title) && (
                      <div className={classes.rootOverviewBlock}>
                        {renderGallery(data.image, 'root_overview')}
                        {data.description &&
                          data.description.map((descriptionArray, idx) => (
                            <p
                              key={`root_desc_${idx}`}
                              className={classes.marginBottomdes}
                            >
                              {renderBreakText(descriptionArray)}
                            </p>
                          ))}
                      </div>
                    )}

                  {section.data ? (
                    renderRecursiveData(section.data, section.subHeading)
                  ) : (
                    <div className={classes.contentItem}>
                      {section.description &&
                        section.description.map((desc, i) => (
                          <p
                            key={`sec_desc_${sectionIdx}_${i}`}
                            className={classes.contentDescription}
                          >
                            {renderBreakText(desc)}
                          </p>
                        ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className={classes.contentDescription}>Section Not Found</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {searchQuery.trim() === '' && (
        <ChapterPagination
          data={data}
          nameOfContent={nameOfContent}
          scrollTargetRef={contentTopRef}
        />
      )}

      {/* Museum Artifact Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className={classes.lightboxBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Archive image viewer"
          >
            <motion.div
              className={classes.lightboxDialog}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={classes.lightboxClose}
                onClick={closeLightbox}
                aria-label="Close viewer"
              >
                <X size={20} />
              </button>

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${classes.lightboxNav} ${classes.lightboxPrev}`}
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    type="button"
                    className={`${classes.lightboxNav} ${classes.lightboxNext}`}
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              <div className={classes.lightboxImageWrap}>
                <img
                  src={lightbox.images[lightbox.index].src}
                  alt={
                    lightbox.images[lightbox.index].caption || 'Archive image'
                  }
                  className={classes.lightboxImage}
                />
              </div>

              <div className={classes.lightboxFooter}>
                <span className={classes.lightboxCaption}>
                  {lightbox.images[lightbox.index].caption || 'Archive Plate'}
                </span>
                {lightbox.images.length > 1 && (
                  <span className={classes.lightboxCounter}>
                    {lightbox.index + 1} / {lightbox.images.length}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
