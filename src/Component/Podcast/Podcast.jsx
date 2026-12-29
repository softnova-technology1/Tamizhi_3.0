import { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import {
  Play,
  ExternalLink,
  Star,
  Video,
  Smartphone,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Youtube,
} from 'lucide-react';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import { Context } from '../../Context/contextApi';
import styles from '../../Stylesheet/Podcast.module.css';

const BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@TamizhiBlog';

/* Initial @TamizhiBlog fallback shown only if backend is unreachable or not yet seeded */
const DEFAULT_CHANNEL_MEDIA = [
  {
    id: 'yt-fr3PMeLtJCU',
    type: 'video',
    titleEn: 'Precursor to Thanjavur Big Temple? | Vijayalaya Choleeswaram History',
    titleTa: 'தஞ்சைப் பெரிய கோயிலின் முன்னோடியா? | விஜயாலய சோழீசுவரம் வரலாறு',
    descriptionEn:
      'Discover the remarkable story of Vijayalaya Choleeswaram and how early Chola stone architecture paved the way for the Brihadeeswarar Temple.',
    descriptionTa:
      'தஞ்சைப் பெரிய கோயிலுக்கு முன்னோடியாகத் திகழும் விஜயாலய சோழீசுவரம் கோயிலின் வரலாற்றுச் சிறப்புகளையும் கட்டடக்கலை அழகையும் அறிந்து கொள்ளுங்கள்.',
    youtubeUrl: 'https://www.youtube.com/watch?v=fr3PMeLtJCU',
    youtubeId: 'fr3PMeLtJCU',
    embedUrl: 'https://www.youtube-nocookie.com/embed/fr3PMeLtJCU?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/fr3PMeLtJCU/hqdefault.jpg',
    tags: ['Chola', 'Temple', 'History'],
    isFeatured: true,
    isPublished: true,
  },
  {
    id: 'yt-HVPHjdX8C5M',
    type: 'video',
    titleEn: 'Welcome to Tamizhi — Where Tradition Meets the Digital World',
    titleTa: 'தமிழிக்கு வருக — மரபும் நவீனமும் இணையும் தளம்',
    descriptionEn:
      'An introduction to Tamizhi ("Ancient Roots") — celebrating Tamil civilization, literature, heritage, and stories for the modern generation.',
    descriptionTa:
      'பண்டைய தமிழ் மரபு, இலக்கியம், வரலாறு மற்றும் கலாச்சாரத்தை புதிய தலைமுறைக்கு கொண்டு சேர்க்கும் தமிழியின் அறிமுகக் காணொளி.',
    youtubeUrl: 'https://www.youtube.com/watch?v=HVPHjdX8C5M',
    youtubeId: 'HVPHjdX8C5M',
    embedUrl: 'https://www.youtube-nocookie.com/embed/HVPHjdX8C5M?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/HVPHjdX8C5M/hqdefault.jpg',
    tags: ['Tamizhi', 'Ancient Roots', 'Heritage'],
    isFeatured: false,
    isPublished: true,
  },
  {
    id: 'yt-wEghrLfqNPs',
    type: 'short',
    titleEn: 'Precursor to Thanjavur Big Temple? | Vijayalaya Choleeswaram',
    titleTa: 'தஞ்சை பெரிய கோயிலின் முன்னோடியா? | விஜயாலய சோழீஸ்வரம்',
    youtubeUrl: 'https://www.youtube.com/shorts/wEghrLfqNPs',
    youtubeId: 'wEghrLfqNPs',
    embedUrl: 'https://www.youtube-nocookie.com/embed/wEghrLfqNPs?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/wEghrLfqNPs/hqdefault.jpg',
    tags: ['Shorts', 'Chola'],
    isFeatured: false,
    isPublished: true,
  },
  {
    id: 'yt-stB-ToDwDo0',
    type: 'short',
    titleEn: 'Ancient Tamil History That Amazes the World',
    titleTa: 'உலகையே வியக்க வைக்கும் தமிழர்களின் பழமையான வரலாறு',
    youtubeUrl: 'https://www.youtube.com/shorts/stB-ToDwDo0',
    youtubeId: 'stB-ToDwDo0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/stB-ToDwDo0?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/stB-ToDwDo0/hqdefault.jpg',
    tags: ['Shorts', 'History'],
    isFeatured: false,
    isPublished: true,
  },
  {
    id: 'yt-lE9WZIMDQ0E',
    type: 'short',
    titleEn: 'Celebrating the Pride of Tamil — Our Language, Our Identity',
    titleTa: 'தமிழின் பெருமையை உலகறியச் செய்வோம் — நம் தமிழ், நம் அடையாளம்',
    youtubeUrl: 'https://www.youtube.com/shorts/lE9WZIMDQ0E',
    youtubeId: 'lE9WZIMDQ0E',
    embedUrl: 'https://www.youtube-nocookie.com/embed/lE9WZIMDQ0E?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/lE9WZIMDQ0E/hqdefault.jpg',
    tags: ['Shorts', 'Tamil'],
    isFeatured: false,
    isPublished: true,
  },
  {
    id: 'yt-GRisvRYAfGw',
    type: 'short',
    titleEn: 'How Did the Tamil Language Originate?',
    titleTa: 'தமிழ் மொழி எப்படி உருவானது? | தொன்மையான வரலாறு',
    youtubeUrl: 'https://www.youtube.com/shorts/GRisvRYAfGw',
    youtubeId: 'GRisvRYAfGw',
    embedUrl: 'https://www.youtube-nocookie.com/embed/GRisvRYAfGw?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/GRisvRYAfGw/hqdefault.jpg',
    tags: ['Shorts', 'Language'],
    isFeatured: false,
    isPublished: true,
  },
];

function getBestThumb(item) {
  if (item.youtubeId) {
    return `https://i.ytimg.com/vi/${item.youtubeId}/maxresdefault.jpg`;
  }
  return item.thumbnailUrl || '';
}

function handleThumbError(e, item) {
  if (!item.youtubeId) return;
  const fallback = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
  if (e.currentTarget.src !== fallback) {
    e.currentTarget.src = fallback;
  }
}

export default function Podcast() {
  const { language } = useContext(Context);
  const isEnglish = language === 'en';

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Inline playback tracking for full-length videos (Lite YouTube Embed)
  const [playingVideoIds, setPlayingVideoIds] = useState({});

  // Vertical lightbox modal for Shorts
  const [activeShortIndex, setActiveShortIndex] = useState(null);

  // Article reader modal
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMedia() {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(`${BACKEND_URL}/media`);
        if (!res.ok) throw new Error('Unable to load media content right now.');
        const data = await res.json();
        if (!cancelled) {
          const liveItems = data.items || [];
          setItems(liveItems.length > 0 ? liveItems : DEFAULT_CHANNEL_MEDIA);
        }
      } catch {
        if (!cancelled) {
          setItems(DEFAULT_CHANNEL_MEDIA);
          setError('');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMedia();
    return () => {
      cancelled = true;
    };
  }, []);

  const videos = useMemo(
    () => items.filter((i) => i.type === 'video'),
    [items],
  );
  const shorts = useMemo(
    () => items.filter((i) => i.type === 'short'),
    [items],
  );
  const articles = useMemo(
    () => items.filter((i) => i.type === 'article'),
    [items],
  );

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setActiveShortIndex(null);
        setActiveArticle(null);
      }
      if (activeShortIndex !== null && shorts.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveShortIndex((prev) => (prev + 1) % shorts.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveShortIndex((prev) => (prev - 1 + shorts.length) % shorts.length);
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeShortIndex, shorts.length]);

  const titleOf = (item) =>
    isEnglish ? item.titleEn || item.titleTa : item.titleTa || item.titleEn;

  const descOf = (item) =>
    isEnglish
      ? item.descriptionEn || item.descriptionTa
      : item.descriptionTa || item.descriptionEn;

  const showVideos = (activeTab === 'all' || activeTab === 'video') && videos.length > 0;
  const showShorts = (activeTab === 'all' || activeTab === 'short') && shorts.length > 0;
  const showArticles =
    (activeTab === 'all' || activeTab === 'article') && articles.length > 0;

  const activeShort =
    activeShortIndex !== null ? shorts[activeShortIndex] : null;

  return (
    <div className={styles.page}>
      {/* 1. ENHANCED TAMIZHI HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroVignette} aria-hidden="true" />
        <div className={styles.heroAura} aria-hidden="true" />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/" className={styles.crumbLink}>
              {isEnglish ? 'Home' : 'முகப்பு'}
            </Link>
            <span className={styles.crumbSep} aria-hidden="true">
              <MdKeyboardDoubleArrowRight />
            </span>
            <span className={styles.crumbCurrent} aria-current="page">
              {isEnglish ? 'Podcast & Videos' : 'ஒலிபரப்பு & காணொளிகள்'}
            </span>
          </nav>

          <div className={styles.heroCrest}>
            <span className={styles.heroCrestDot} aria-hidden="true" />
            <span className={styles.heroEyebrow}>
              {isEnglish ? 'தமிழி · @TamizhiBlog' : 'தமிழி · காணொளி மையம்'}
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            {isEnglish ? 'Echoes of Tamil Heritage' : 'தமிழ் மரபின் குரல்'}
          </h1>

          <div className={styles.heroDivider} aria-hidden="true">
            <span className={styles.heroDividerLine} />
            <span className={styles.heroDividerDiamond} />
            <span className={styles.heroDividerLine} />
          </div>

          <p className={styles.heroSubtitle}>
            {isEnglish
              ? 'Watch bite-sized YouTube Shorts, full-length Chola & Tamil history episodes, and heritage stories straight from our channel.'
              : 'தமிழி யூடியூப் தளத்திலிருந்து குறும்பதிவுகள், முழு நீள வரலாற்றுப் பதிவுகள் மற்றும் மரபுக் கட்டுரைகளைப் பாருங்கள்.'}
          </p>

          <div className={styles.heroStatsRow}>
            <span className={styles.heroStatItem}>
              <Smartphone size={15} />
              <span>
                {shorts.length} {isEnglish ? 'Shorts' : 'குறும்பதிவுகள்'}
              </span>
            </span>
            <span className={styles.heroStatDot} aria-hidden="true" />
            <span className={styles.heroStatItem}>
              <Video size={15} />
              <span>
                {videos.length} {isEnglish ? 'Full Videos' : 'முழுப் பதிவுகள்'}
              </span>
            </span>
            {articles.length > 0 && (
              <>
                <span className={styles.heroStatDot} aria-hidden="true" />
                <span className={styles.heroStatItem}>
                  <FileText size={15} />
                  <span>
                    {articles.length} {isEnglish ? 'Articles' : 'கட்டுரைகள்'}
                  </span>
                </span>
              </>
            )}
          </div>

          <div className={styles.heroActions}>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ytBtn}
            >
              <Youtube size={18} />
              <span>
                {isEnglish ? 'Visit @TamizhiBlog' : 'யூடியூப் சேனலைப் பார்க்க'}
              </span>
            </a>
            <button
              type="button"
              className={styles.heroScrollBtn}
              onClick={() => {
                document
                  .getElementById('tamizhi-media-feed')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Play size={15} fill="currentColor" />
              <span>{isEnglish ? 'Watch Now' : 'இப்போதே பார்க்க'}</span>
            </button>
          </div>
        </div>

        <div className={styles.heroGoldSeam} aria-hidden="true" />
      </section>

      {/* 2. MAIN MEDIA & BLOG CONTENT (SHORTS FIRST -> FULL VIDEOS -> ARTICLES) */}
      <main id="tamizhi-media-feed" className={styles.main}>
        {items.length > 0 && (
          <div className={styles.filterBar}>
            <div className={styles.filterTabs} role="tablist">
              {[
                { id: 'all', label: isEnglish ? 'All' : 'அனைத்தும்', count: items.length },
                ...(shorts.length > 0
                  ? [{ id: 'short', label: isEnglish ? 'Shorts' : 'குறும்பதிவுகள்', count: shorts.length }]
                  : []),
                ...(videos.length > 0
                  ? [{ id: 'video', label: isEnglish ? 'Full Videos' : 'முழுப் பதிவுகள்', count: videos.length }]
                  : []),
                ...(articles.length > 0
                  ? [{ id: 'article', label: isEnglish ? 'Articles' : 'கட்டுரைகள்', count: articles.length }]
                  : []),
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`${styles.filterTab} ${
                    activeTab === tab.id ? styles.filterTabActive : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className={styles.tabCount}>{tab.count}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className={styles.skeletonGrid}>
            <div className={styles.skeletonCard} />
            <div className={styles.skeletonCard} />
          </div>
        )}

        {!loading && error && (
          <div className={styles.emptyCard}>
            <div className={styles.emptyIconWrap}>
              <Video size={28} />
            </div>
            <h2 className={styles.emptyTitle}>
              {isEnglish ? 'Unable to load episodes' : 'பதிவுகளை ஏற்ற முடியவில்லை'}
            </h2>
            <p className={styles.emptyDesc}>{error}</p>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ytBtn}
            >
              <Youtube size={18} />
              <span>{isEnglish ? 'Watch on YouTube' : 'யூடியூபில் பார்க்க'}</span>
            </a>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className={styles.emptyCard}>
            <div className={styles.emptyIconWrap}>
              <Video size={28} />
            </div>
            <h2 className={styles.emptyTitle}>
              {isEnglish
                ? 'New Episodes Arriving Soon'
                : 'புதிய பதிவுகள் விரைவில் வெளியாகும்'}
            </h2>
            <p className={styles.emptyDesc}>
              {isEnglish
                ? 'Our YouTube videos and Shorts can be published directly from the Tamizhi Admin CRM and will appear here live.'
                : 'தமிழி நிர்வாக மையத்திலிருந்து புதிய யூடியூப் காணொளிகள் மற்றும் குறும்பதிவுகள் வெளியிடப்பட்டதும் இங்கே தோன்றும்.'}
            </p>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ytBtn}
            >
              <Youtube size={18} />
              <span>{isEnglish ? 'Subscribe on YouTube' : 'யூடியூபில் இணைக'}</span>
            </a>
          </div>
        )}

        {/* YouTube Shorts FIRST (9:16 Vertical 4-Column Grid + Lightbox Modal) */}
        {!loading && !error && showShorts && (
          <section className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <div>
                <span className={styles.sectionKicker}>
                  <Smartphone size={14} />
                  <span>{isEnglish ? 'Quick Stories' : 'குறும் வரலாறு'}</span>
                </span>
                <h2 className={styles.sectionTitle}>
                  {isEnglish ? 'Tamizhi Shorts' : 'தமிழி குறும்பதிவுகள்'}
                </h2>
              </div>
              <p className={styles.sectionSub}>
                {shorts.length} {isEnglish ? (shorts.length === 1 ? 'short' : 'shorts') : 'காணொளிகள்'}
              </p>
            </div>

            <div className={styles.shortsGrid}>
              {shorts.map((short, index) => (
                <button
                  key={short.id}
                  type="button"
                  className={styles.shortCard}
                  aria-label={`Watch short: ${titleOf(short)}`}
                  onClick={() => setActiveShortIndex(index)}
                >
                  <img
                    src={getBestThumb(short)}
                    alt={titleOf(short)}
                    className={styles.shortThumb}
                    onError={(e) => handleThumbError(e, short)}
                    loading="lazy"
                  />
                  <div className={styles.shortOverlay}>
                    <span className={styles.shortTopBadge}>
                      <Smartphone size={12} />
                      <span>Short</span>
                    </span>
                    <span className={styles.shortPlayBtn} aria-hidden="true">
                      <Play size={22} fill="currentColor" style={{ marginLeft: '2px' }} />
                    </span>
                    <h3 className={styles.shortTitle}>{titleOf(short)}</h3>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Full-Length Videos SECOND (16:9 Widescreen, Inline Lite Embed) */}
        {!loading && !error && showVideos && (
          <section className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <div>
                <span className={styles.sectionKicker}>
                  <Video size={14} />
                  <span>{isEnglish ? 'Featured Episodes' : 'முக்கியப் பதிவுகள்'}</span>
                </span>
                <h2 className={styles.sectionTitle}>
                  {isEnglish ? 'Full-Length Videos' : 'முழு நீளக் காணொளிகள்'}
                </h2>
              </div>
              <p className={styles.sectionSub}>
                {videos.length} {isEnglish ? (videos.length === 1 ? 'episode' : 'episodes') : 'பதிவுகள்'}
              </p>
            </div>

            <div className={styles.videosGrid}>
              {videos.map((video) => {
                const isPlaying = Boolean(playingVideoIds[video.id]);
                return (
                  <article key={video.id} className={styles.videoCard}>
                    <div className={styles.videoPlayerWrap}>
                      {isPlaying && video.embedUrl ? (
                        <iframe
                          className={styles.videoIframe}
                          src={video.embedUrl}
                          title={titleOf(video)}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          className={styles.litePlayBtn}
                          aria-label={`Play ${titleOf(video)}`}
                          onClick={() =>
                            setPlayingVideoIds((prev) => ({
                              ...prev,
                              [video.id]: true,
                            }))
                          }
                        >
                          <img
                            src={getBestThumb(video)}
                            alt={titleOf(video)}
                            className={styles.videoThumb}
                            onError={(e) => handleThumbError(e, video)}
                            loading="lazy"
                          />
                          <div className={styles.thumbScrim} />
                          {video.isFeatured && (
                            <span className={styles.featuredChip}>
                              <Star size={12} fill="currentColor" />
                              <span>{isEnglish ? 'Featured' : 'சிறப்பு'}</span>
                            </span>
                          )}
                          <span className={styles.playMedallion} aria-hidden="true">
                            <Play size={26} fill="currentColor" style={{ marginLeft: '3px' }} />
                          </span>
                        </button>
                      )}
                    </div>

                    <div className={styles.videoBody}>
                      <h3 className={styles.videoTitle}>{titleOf(video)}</h3>
                      {descOf(video) && (
                        <p className={styles.videoDesc}>{descOf(video)}</p>
                      )}

                      <div className={styles.videoMetaRow}>
                        <div className={styles.tagRow}>
                          {(video.tags || []).slice(0, 3).map((tag) => (
                            <span key={tag} className={styles.tagChip}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        {video.youtubeUrl && (
                          <a
                            href={video.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.watchLink}
                          >
                            <span>{isEnglish ? 'Watch on YouTube' : 'யூடியூபில் பார்க்க'}</span>
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Articles / Journal (Auto-hidden until blog articles are published) */}
        {!loading && !error && showArticles && (
          <section className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <div>
                <span className={styles.sectionKicker}>
                  <FileText size={14} />
                  <span>{isEnglish ? 'Journal' : 'கட்டுரைத் தொகுப்பு'}</span>
                </span>
                <h2 className={styles.sectionTitle}>
                  {isEnglish ? 'Written Stories' : 'மரபுக் கட்டுரைகள்'}
                </h2>
              </div>
            </div>

            <div className={styles.articlesGrid}>
              {articles.map((article) => (
                <article key={article.id} className={styles.articleCard}>
                  <div className={styles.tagRow}>
                    {(article.tags || []).slice(0, 2).map((tag) => (
                      <span key={tag} className={styles.tagChip}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className={styles.articleTitle}>{titleOf(article)}</h3>
                  {descOf(article) && (
                    <p className={styles.articleExcerpt}>{descOf(article)}</p>
                  )}
                  <button
                    type="button"
                    className={styles.readArticleBtn}
                    onClick={() => setActiveArticle(article)}
                  >
                    <span>{isEnglish ? 'Read Article' : 'மேலும் வாசிக்க'}</span>
                    <ArrowRight size={14} />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Subscribe CTA Strip */}
        <div className={styles.channelStrip}>
          <div>
            <h3 className={styles.stripTitle}>
              {isEnglish
                ? 'Never Miss a New Tamil Heritage Episode'
                : 'புதிய தமிழ் மரபுப் பதிவுகளைத் தவறவிடாதீர்கள்'}
            </h3>
            <p className={styles.stripSub}>
              {isEnglish
                ? 'Subscribe to the Tamizhi YouTube channel for upcoming episodes and Shorts.'
                : 'அடுத்தடுத்த காணொளிகள் மற்றும் குறும்பதிவுகளுக்கு தமிழி யூடியூப் சேனலைப் பின்தொடருங்கள்.'}
            </p>
          </div>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ytBtn}
          >
            <Youtube size={18} />
            <span>{isEnglish ? 'Subscribe Now' : 'இப்போதே இணைக'}</span>
          </a>
        </div>
      </main>

      {/* Shorts Vertical Cinema Lightbox Modal */}
      {activeShort && (
        <div
          className={styles.lightboxBackdrop}
          onClick={() => setActiveShortIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={titleOf(activeShort)}
        >
          <button
            type="button"
            className={styles.modalCloseFloat}
            aria-label="Close video"
            onClick={() => setActiveShortIndex(null)}
          >
            <X size={20} />
          </button>

          <div
            className={styles.shortModalWrap}
            onClick={(e) => e.stopPropagation()}
          >
            {shorts.length > 1 && (
              <button
                type="button"
                className={styles.lightboxNavBtn}
                aria-label="Previous short"
                onClick={() =>
                  setActiveShortIndex(
                    (prev) => (prev - 1 + shorts.length) % shorts.length,
                  )
                }
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div className={styles.shortModalFrame}>
              <iframe
                src={activeShort.embedUrl}
                title={titleOf(activeShort)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {shorts.length > 1 && (
              <button
                type="button"
                className={styles.lightboxNavBtn}
                aria-label="Next short"
                onClick={() =>
                  setActiveShortIndex((prev) => (prev + 1) % shorts.length)
                }
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className={styles.lightboxBackdrop}
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={titleOf(activeArticle)}
        >
          <button
            type="button"
            className={styles.modalCloseFloat}
            aria-label="Close article"
            onClick={() => setActiveArticle(null)}
          >
            <X size={20} />
          </button>

          <article
            className={styles.articleModalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.tagRow}>
              {(activeArticle.tags || []).map((tag) => (
                <span key={tag} className={styles.tagChip}>
                  {tag}
                </span>
              ))}
            </div>
            <h2 className={styles.articleModalTitle}>
              {titleOf(activeArticle)}
            </h2>
            <div className={styles.articleModalBody}>
              {activeArticle.articleBody || descOf(activeArticle)}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
