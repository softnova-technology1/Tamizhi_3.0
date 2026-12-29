import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Plus,
  Search,
  RefreshCw,
  Edit3,
  Trash2,
  Star,
  Eye,
  EyeOff,
  Video,
  Smartphone,
  FileText,
  ExternalLink,
  X,
  ChevronDown,
  Check,
  SlidersHorizontal,
  Sparkles,
  Play,
  Loader2,
} from 'lucide-react';
import styles from '../../Stylesheet/AdminCRM.module.css';

const YT_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function parseClientYouTube(input) {
  if (!input || typeof input !== 'string') return { videoId: null, isShort: false };
  const trimmed = input.trim();
  if (YT_ID_REGEX.test(trimmed)) return { videoId: trimmed, isShort: false };

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0] || '';
      return { videoId: YT_ID_REGEX.test(id) ? id : null, isShort: false };
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts[0] === 'shorts' && parts[1]) {
        return {
          videoId: YT_ID_REGEX.test(parts[1]) ? parts[1] : null,
          isShort: true,
        };
      }
      if ((parts[0] === 'embed' || parts[0] === 'live') && parts[1]) {
        return {
          videoId: YT_ID_REGEX.test(parts[1]) ? parts[1] : null,
          isShort: false,
        };
      }
      const vParam = url.searchParams.get('v') || '';
      if (YT_ID_REGEX.test(vParam)) return { videoId: vParam, isShort: false };
    }
  } catch {
    return { videoId: null, isShort: false };
  }
  return { videoId: null, isShort: false };
}

const EMPTY_FORM = {
  type: 'video',
  titleEn: '',
  titleTa: '',
  descriptionEn: '',
  descriptionTa: '',
  youtubeUrl: '',
  thumbnailUrl: '',
  articleBody: '',
  tags: '',
  displayOrder: 0,
  isFeatured: false,
  isPublished: true,
};

export default function MediaManager({
  backendUrl,
  adminToken,
  onUnauthorized,
  onStatsChange,
}) {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    videos: 0,
    shorts: 0,
    articles: 0,
    drafts: 0,
    published: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [fetchingMeta, setFetchingMeta] = useState(false);
  const [metaStatus, setMetaStatus] = useState('');
  const lastFetchedIdRef = useRef('');

  const fetchMedia = useCallback(async () => {
    if (!adminToken) return;
    try {
      setLoading(true);
      setError('');
      const res = await fetch(`${backendUrl}/admin/media`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401 || res.status === 403) {
        onUnauthorized();
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Failed to load media content');
      setItems(data.items || []);
      if (data.stats) {
        setStats(data.stats);
        onStatsChange?.(data.stats.total);
      }
    } catch (err) {
      setError(err.message || 'Failed to load media content');
    } finally {
      setLoading(false);
    }
  }, [adminToken, backendUrl, onUnauthorized, onStatsChange]);

  useEffect(() => {
    if (!adminToken) return;
    let cancelled = false;

    async function loadInitial() {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(`${backendUrl}/admin/media`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (res.status === 401 || res.status === 403) {
          if (!cancelled) onUnauthorized();
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg || 'Failed to load media content');
        if (!cancelled) {
          setItems(data.items || []);
          if (data.stats) {
            setStats(data.stats);
            onStatsChange?.(data.stats.total);
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load media content');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, [adminToken, backendUrl, onUnauthorized, onStatsChange]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(''), 4000);
    return () => clearTimeout(t);
  }, [notice]);

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setModalOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const parsedPreview = useMemo(
    () => parseClientYouTube(form.youtubeUrl),
    [form.youtubeUrl],
  );

  function openCreateModal() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setMetaStatus('');
    lastFetchedIdRef.current = '';
    setModalOpen(true);
  }

  function openEditModal(item) {
    setEditingId(item.id);
    setForm({
      type: item.type,
      titleEn: item.titleEn || '',
      titleTa: item.titleTa || '',
      descriptionEn: item.descriptionEn || '',
      descriptionTa: item.descriptionTa || '',
      youtubeUrl: item.youtubeUrl || '',
      thumbnailUrl: item.thumbnailUrl || '',
      articleBody: item.articleBody || '',
      tags: (item.tags || []).join(', '),
      displayOrder: item.displayOrder ?? 0,
      isFeatured: Boolean(item.isFeatured),
      isPublished: Boolean(item.isPublished),
    });
    setFormError('');
    setMetaStatus('');
    lastFetchedIdRef.current = item.youtubeId || '';
    setModalOpen(true);
  }

  const autoFillFromYouTube = useCallback(
    async (rawUrl, force = false) => {
      const parsed = parseClientYouTube(rawUrl);
      if (!parsed.videoId) return;
      if (!force && lastFetchedIdRef.current === parsed.videoId) return;

      lastFetchedIdRef.current = parsed.videoId;
      setFetchingMeta(true);
      setMetaStatus('');
      setFormError('');

      try {
        const res = await fetch(
          `${backendUrl}/admin/media/metadata?url=${encodeURIComponent(rawUrl.trim())}`,
          { headers: { Authorization: `Bearer ${adminToken}` } },
        );
        if (res.status === 401 || res.status === 403) {
          onUnauthorized();
          return;
        }
        const meta = await res.json();
        if (!res.ok) {
          setMetaStatus(meta.msg || 'Could not auto-fill details — enter manually.');
          return;
        }

        setForm((prev) => ({
          ...prev,
          type: meta.type || prev.type,
          titleEn: meta.titleEn || prev.titleEn || meta.titleRaw || '',
          titleTa: meta.titleTa || prev.titleTa,
          descriptionEn: meta.descriptionEn || prev.descriptionEn,
          descriptionTa: meta.descriptionTa || prev.descriptionTa,
          thumbnailUrl: meta.thumbnailUrl || prev.thumbnailUrl,
          tags:
            meta.tags && meta.tags.length > 0
              ? meta.tags.join(', ')
              : prev.tags,
        }));
        setMetaStatus('Details auto-filled from YouTube! Review preview & publish.');
      } catch {
        setMetaStatus('Thumbnail detected. Unable to reach YouTube metadata — edit title manually.');
      } finally {
        setFetchingMeta(false);
      }
    },
    [adminToken, backendUrl, onUnauthorized],
  );

  function handleUrlChange(val) {
    const parsed = parseClientYouTube(val);
    setForm((prev) => ({
      ...prev,
      youtubeUrl: val,
      type:
        prev.type !== 'article' && parsed.isShort
          ? 'short'
          : prev.type,
      thumbnailUrl: parsed.videoId
        ? `https://i.ytimg.com/vi/${parsed.videoId}/hqdefault.jpg`
        : prev.thumbnailUrl,
    }));
    if (parsed.videoId && !editingId) {
      autoFillFromYouTube(val);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setFormError('');

    if (!form.titleEn.trim() && !form.titleTa.trim()) {
      setFormError('Enter at least an English or Tamil title.');
      return;
    }

    if (
      (form.type === 'video' || form.type === 'short') &&
      !parsedPreview.videoId
    ) {
      setFormError('Paste a valid YouTube video or Shorts URL.');
      return;
    }

    try {
      setSaving(true);
      const url = editingId
        ? `${backendUrl}/admin/media/${editingId}`
        : `${backendUrl}/admin/media`;
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          ...form,
          displayOrder: Number(form.displayOrder) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.msg || 'Failed to save content.');
        return;
      }
      setModalOpen(false);
      setNotice(
        editingId
          ? 'Content updated and synced live.'
          : 'New content added to Tamizhi Media Hub.',
      );
      fetchMedia();
    } catch {
      setFormError('Unable to reach backend server.');
    } finally {
      setSaving(false);
    }
  }

  async function handleQuickToggle(item, field) {
    try {
      setError('');
      const res = await fetch(`${backendUrl}/admin/media/${item.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ [field]: !item[field] }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.msg || 'Failed to update item');
        return;
      }
      setNotice(
        field === 'isPublished'
          ? `"${item.titleEn || item.titleTa}" is now ${!item.isPublished ? 'Live' : 'Draft'}.`
          : `"${item.titleEn || item.titleTa}" featured status updated.`,
      );
      fetchMedia();
    } catch {
      setError('Failed to update item');
    }
  }

  async function handleDelete(item) {
    const label = item.titleEn || item.titleTa || 'this item';
    if (!window.confirm(`Delete "${label}" permanently?`)) return;
    try {
      setError('');
      const res = await fetch(`${backendUrl}/admin/media/${item.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.msg || 'Failed to delete item');
        return;
      }
      setNotice(`Deleted "${label}".`);
      fetchMedia();
    } catch {
      setError('Failed to delete item');
    }
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (typeFilter === 'drafts' && item.isPublished) return false;
      if (
        ['video', 'short', 'article'].includes(typeFilter) &&
        item.type !== typeFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.titleEn?.toLowerCase().includes(q) ||
        item.titleTa?.toLowerCase().includes(q) ||
        item.descriptionEn?.toLowerCase().includes(q) ||
        (item.tags || []).some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [items, searchQuery, typeFilter]);

  const filterOptions = [
    { id: 'all', label: 'All Content', count: stats.total },
    { id: 'video', label: 'Full Videos', count: stats.videos },
    { id: 'short', label: 'Shorts', count: stats.shorts },
    { id: 'article', label: 'Articles', count: stats.articles },
    { id: 'drafts', label: 'Drafts', count: stats.drafts },
  ];

  const activeFilterLabel =
    filterOptions.find((f) => f.id === typeFilter)?.label || 'All Content';

  return (
    <div>
      <header className={styles.topHeader}>
        <div>
          <div className={styles.headerKicker}>
            <span className={styles.kickerDot} aria-hidden="true" />
            <span>YouTube &amp; Journal Manager</span>
          </div>
          <h1 className={styles.crmTitle}>Content &amp; Videos</h1>
          <p className={styles.crmSubtitle}>
            Add YouTube videos, Shorts, or articles — changes appear live on your site
          </p>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.refreshBtn}
            onClick={fetchMedia}
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? styles.spinning : ''} />
            <span>{loading ? 'Syncing...' : 'Refresh'}</span>
          </button>
          <button
            type="button"
            className={styles.addContentBtn}
            onClick={openCreateModal}
          >
            <Plus size={15} />
            <span>Add Content</span>
          </button>
        </div>
      </header>

      {/* KPI Strip */}
      <section className={styles.statsGrid} aria-label="Content Statistics">
        <div className={`${styles.statCard} ${styles.accentGold}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Total Items</span>
            <span className={styles.statIconBadge}>
              <Video size={17} />
            </span>
          </div>
          <div className={styles.statValue}>{stats.total}</div>
          <div className={styles.statMeta}>{stats.published} published live</div>
        </div>

        <div className={`${styles.statCard} ${styles.accentTerracotta}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Full Videos</span>
            <span className={`${styles.statIconBadge} ${styles.iconTerracotta}`}>
              <Video size={17} />
            </span>
          </div>
          <div className={styles.statValue}>{stats.videos}</div>
          <div className={styles.statMeta}>16:9 widescreen episodes</div>
        </div>

        <div className={`${styles.statCard} ${styles.accentBronze}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Shorts</span>
            <span className={`${styles.statIconBadge} ${styles.iconBronze}`}>
              <Smartphone size={17} />
            </span>
          </div>
          <div className={styles.statValue}>{stats.shorts}</div>
          <div className={styles.statMeta}>9:16 vertical reels</div>
        </div>

        <div className={`${styles.statCard} ${styles.accentSlate}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Articles</span>
            <span className={`${styles.statIconBadge} ${styles.iconSlate}`}>
              <FileText size={17} />
            </span>
          </div>
          <div className={styles.statValue}>{stats.articles}</div>
          <div className={styles.statMeta}>Written blog posts</div>
        </div>

        <div className={`${styles.statCard} ${styles.accentLeaf}`}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Drafts</span>
            <span className={`${styles.statIconBadge} ${styles.iconLeaf}`}>
              <EyeOff size={17} />
            </span>
          </div>
          <div className={styles.statValue}>{stats.drafts}</div>
          <div className={styles.statMeta}>Hidden from public</div>
        </div>
      </section>

      {error && <div className={styles.lightErrorBox}>{error}</div>}
      {notice && <div className={styles.noticeBox}>{notice}</div>}

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search by title, description, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className={styles.dropdownWrap} ref={dropdownRef}>
          <button
            type="button"
            className={`${styles.dropdownTrigger} ${
              dropdownOpen ? styles.dropdownTriggerOpen : ''
            }`}
            onClick={() => setDropdownOpen((p) => !p)}
          >
            <SlidersHorizontal size={15} />
            <span className={styles.dropdownPrefix}>Type:</span>
            <span>{activeFilterLabel}</span>
            <ChevronDown
              size={15}
              className={`${styles.chevron} ${
                dropdownOpen ? styles.chevronOpen : ''
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className={styles.dropdownMenu} role="listbox">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={typeFilter === opt.id}
                  className={`${styles.dropdownOption} ${
                    typeFilter === opt.id ? styles.dropdownOptionActive : ''
                  }`}
                  onClick={() => {
                    setTypeFilter(opt.id);
                    setDropdownOpen(false);
                  }}
                >
                  <span>{opt.label}</span>
                  <span className={styles.dropdownOptionRight}>
                    <span className={styles.dropdownCount}>{opt.count}</span>
                    {typeFilter === opt.id && <Check size={14} />}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableScroll}>
          <table className={styles.usersTable}>
            <thead>
              <tr>
                <th>Content</th>
                <th>Type</th>
                <th>Status</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.emptyState}>
                    {loading
                      ? 'Loading content...'
                      : 'No videos or articles yet. Click "Add Content" to publish your first YouTube video.'}
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className={styles.mediaCell}>
                        <div
                          className={`${styles.mediaThumb} ${
                            item.type === 'short' ? styles.mediaThumbShort : ''
                          }`}
                        >
                          {item.thumbnailUrl ? (
                            <img src={item.thumbnailUrl} alt={item.titleEn || item.titleTa} />
                          ) : (
                            <FileText size={18} />
                          )}
                        </div>
                        <div className={styles.mediaInfo}>
                          <div className={styles.userName}>
                            {item.titleEn || item.titleTa}
                          </div>
                          {item.titleTa && item.titleEn && (
                            <div className={styles.mediaTaSub}>{item.titleTa}</div>
                          )}
                          {item.youtubeUrl && (
                            <a
                              href={item.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.mediaExtLink}
                            >
                              <ExternalLink size={12} />
                              <span>Open on YouTube</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`${styles.badge} ${
                          item.type === 'video'
                            ? styles.badgeAdmin
                            : item.type === 'short'
                              ? styles.badgeLocal
                              : styles.badgeGoogle
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`${styles.statusToggle} ${
                          item.isPublished
                            ? styles.statusLive
                            : styles.statusDraft
                        }`}
                        onClick={() => handleQuickToggle(item, 'isPublished')}
                        title="Toggle Live / Draft"
                      >
                        {item.isPublished ? <Eye size={13} /> : <EyeOff size={13} />}
                        <span>{item.isPublished ? 'Live' : 'Draft'}</span>
                      </button>
                    </td>
                    <td>
                      <span className={styles.loginCountPill}>
                        {item.displayOrder ?? 0}
                      </span>
                    </td>
                    <td>
                      <div className={styles.rowActions}>
                        <button
                          type="button"
                          className={`${styles.iconActionBtn} ${
                            item.isFeatured ? styles.featuredBtnActive : ''
                          }`}
                          title={item.isFeatured ? 'Unfeature' : 'Mark Featured'}
                          onClick={() => handleQuickToggle(item, 'isFeatured')}
                        >
                          <Star
                            size={14}
                            fill={item.isFeatured ? 'currentColor' : 'none'}
                          />
                        </button>
                        <button
                          type="button"
                          className={styles.iconActionBtn}
                          title="Edit content"
                          onClick={() => openEditModal(item)}
                        >
                          <Edit3 size={14} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          className={`${styles.iconActionBtn} ${styles.iconDeleteBtn}`}
                          title="Delete content"
                          onClick={() => handleDelete(item)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Content Modal */}
      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setModalOpen(false)}
        >
          <div
            className={`${styles.modalCard} ${styles.modalCardWide}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={editingId ? 'Edit content' : 'Add new content'}
          >
            <div className={styles.modalHeader}>
              <div>
                <h2 className={styles.modalTitle}>
                  {editingId ? 'Edit Content' : 'Add New Content'}
                </h2>
                <p className={styles.modalSub}>
                  Paste any YouTube URL — title, format, description &amp; live card preview fill automatically
                </p>
              </div>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {formError && <div className={styles.lightErrorBox}>{formError}</div>}

            <div className={styles.modalSplit}>
              <form className={styles.modalForm} onSubmit={handleSave}>
                {/* Type Pills */}
                <div className={styles.typePillRow}>
                  {[
                    { id: 'short', label: 'YouTube Short', icon: Smartphone },
                    { id: 'video', label: 'Full Video', icon: Video },
                    { id: 'article', label: 'Blog Article', icon: FileText },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`${styles.typePill} ${
                          form.type === opt.id ? styles.typePillActive : ''
                        }`}
                        onClick={() => setForm((p) => ({ ...p, type: opt.id }))}
                      >
                        <Icon size={15} />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {(form.type === 'video' || form.type === 'short') && (
                  <div className={styles.modalField}>
                    <label className={styles.modalLabel} htmlFor="media-url">
                      YouTube URL * (Auto-Fills Card Details)
                    </label>
                    <div className={styles.urlFetchRow}>
                      <input
                        id="media-url"
                        type="text"
                        className={styles.searchInput}
                        style={{ paddingLeft: '14px' }}
                        placeholder="Paste https://www.youtube.com/watch?v=... or /shorts/..."
                        value={form.youtubeUrl}
                        onChange={(e) => handleUrlChange(e.target.value)}
                      />
                      <button
                        type="button"
                        className={styles.autoFillBtn}
                        disabled={!parsedPreview.videoId || fetchingMeta}
                        onClick={() => autoFillFromYouTube(form.youtubeUrl, true)}
                      >
                        {fetchingMeta ? (
                          <Loader2 size={14} className={styles.spinning} />
                        ) : (
                          <Sparkles size={14} />
                        )}
                        <span>{fetchingMeta ? 'Fetching...' : 'Auto-Fill'}</span>
                      </button>
                    </div>
                    {metaStatus && (
                      <span className={styles.autoFillStatus}>{metaStatus}</span>
                    )}
                  </div>
                )}

              <div className={styles.modalGrid2}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-title-en">
                    Title (English) *
                  </label>
                  <input
                    id="media-title-en"
                    type="text"
                    className={styles.searchInput}
                    style={{ paddingLeft: '14px' }}
                    placeholder="e.g., Secrets of Chola Architecture"
                    value={form.titleEn}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, titleEn: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-title-ta">
                    Title (Tamil)
                  </label>
                  <input
                    id="media-title-ta"
                    type="text"
                    className={styles.searchInput}
                    style={{ paddingLeft: '14px' }}
                    placeholder="எ.கா., சோழர் கட்டடக்கலை"
                    value={form.titleTa}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, titleTa: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className={styles.modalGrid2}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-desc-en">
                    Short Description (English)
                  </label>
                  <textarea
                    id="media-desc-en"
                    rows={3}
                    className={styles.modalTextarea}
                    placeholder="Brief summary shown under the video card..."
                    value={form.descriptionEn}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, descriptionEn: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-desc-ta">
                    Short Description (Tamil)
                  </label>
                  <textarea
                    id="media-desc-ta"
                    rows={3}
                    className={styles.modalTextarea}
                    placeholder="சுருக்கமான விளக்கம்..."
                    value={form.descriptionTa}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, descriptionTa: e.target.value }))
                    }
                  />
                </div>
              </div>

              {form.type === 'article' && (
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-article">
                    Article Content
                  </label>
                  <textarea
                    id="media-article"
                    rows={5}
                    className={styles.modalTextarea}
                    placeholder="Write your full blog post..."
                    value={form.articleBody}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, articleBody: e.target.value }))
                    }
                  />
                </div>
              )}

              <div className={styles.modalGrid2}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-tags">
                    Tags (comma-separated)
                  </label>
                  <input
                    id="media-tags"
                    type="text"
                    className={styles.searchInput}
                    style={{ paddingLeft: '14px' }}
                    placeholder="Chola, History, Temple"
                    value={form.tags}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, tags: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel} htmlFor="media-order">
                    Display Order
                  </label>
                  <input
                    id="media-order"
                    type="number"
                    className={styles.searchInput}
                    style={{ paddingLeft: '14px' }}
                    value={form.displayOrder}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, displayOrder: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className={styles.toggleRow}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isPublished: e.target.checked }))
                    }
                  />
                  <span>Publish Live Immediately</span>
                </label>

                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isFeatured: e.target.checked }))
                    }
                  />
                  <span>Mark as Featured</span>
                </label>
              </div>

                <div className={styles.modalActions}>
                  <button
                    type="button"
                    className={styles.iconActionBtn}
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={styles.addContentBtn}
                    disabled={saving}
                  >
                    {saving
                      ? 'Saving...'
                      : editingId
                        ? 'Save Changes'
                        : 'Publish Content'}
                  </button>
                </div>
              </form>

              {/* LIVE SITE CARD PREVIEW */}
              <aside className={styles.livePreviewPane} aria-label="Live card preview">
                <div className={styles.livePreviewHeader}>
                  <Eye size={14} />
                  <span>Live Card Preview</span>
                </div>

                {form.type === 'short' ? (
                  <div className={styles.siteShortPreview}>
                    {parsedPreview.videoId ? (
                      <img
                        src={`https://i.ytimg.com/vi/${parsedPreview.videoId}/maxresdefault.jpg`}
                        onError={(e) => {
                          e.currentTarget.src = `https://i.ytimg.com/vi/${parsedPreview.videoId}/hqdefault.jpg`;
                        }}
                        alt="Short preview"
                        className={styles.siteShortImg}
                      />
                    ) : (
                      <div className={styles.sitePreviewPlaceholder}>
                        <Smartphone size={28} />
                        <span>Paste a YouTube Short link to preview</span>
                      </div>
                    )}
                    <div className={styles.siteShortOverlay}>
                      <span className={styles.siteShortBadge}>
                        <Smartphone size={11} /> Short
                      </span>
                      <span className={styles.siteShortPlay}>
                        <Play size={18} fill="currentColor" style={{ marginLeft: '2px' }} />
                      </span>
                      <p className={styles.siteShortTitle}>
                        {form.titleEn || form.titleTa || 'Your Short title appears here'}
                      </p>
                    </div>
                  </div>
                ) : form.type === 'video' ? (
                  <div className={styles.siteVideoPreview}>
                    <div className={styles.siteVideoThumbWrap}>
                      {parsedPreview.videoId ? (
                        <img
                          src={`https://i.ytimg.com/vi/${parsedPreview.videoId}/maxresdefault.jpg`}
                          onError={(e) => {
                            e.currentTarget.src = `https://i.ytimg.com/vi/${parsedPreview.videoId}/hqdefault.jpg`;
                          }}
                          alt="Video preview"
                          className={styles.siteVideoImg}
                        />
                      ) : (
                        <div className={styles.sitePreviewPlaceholder}>
                          <Video size={28} />
                          <span>Paste a YouTube link to preview</span>
                        </div>
                      )}
                      {form.isFeatured && (
                        <span className={styles.siteFeaturedTag}>
                          <Star size={10} fill="currentColor" /> Featured
                        </span>
                      )}
                      <span className={styles.siteVideoPlay}>
                        <Play size={18} fill="currentColor" style={{ marginLeft: '2px' }} />
                      </span>
                    </div>
                    <div className={styles.siteVideoBody}>
                      <h4 className={styles.siteVideoTitle}>
                        {form.titleEn || form.titleTa || 'Your video title appears here'}
                      </h4>
                      <p className={styles.siteVideoDesc}>
                        {form.descriptionEn ||
                          form.descriptionTa ||
                          'Short description will display neatly below the video.'}
                      </p>
                      <div className={styles.siteTagRow}>
                        {(form.tags || 'Tamizhi, Heritage')
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean)
                          .slice(0, 3)
                          .map((tag) => (
                            <span key={tag} className={styles.siteTagChip}>
                              {tag}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles.siteVideoPreview}>
                    <div className={styles.siteVideoBody}>
                      <span className={styles.siteTagChip}>Blog Article</span>
                      <h4 className={styles.siteVideoTitle} style={{ marginTop: '10px' }}>
                        {form.titleEn || form.titleTa || 'Your article title appears here'}
                      </h4>
                      <p className={styles.siteVideoDesc}>
                        {form.descriptionEn ||
                          form.descriptionTa ||
                          'Article summary preview shown on the Journal section.'}
                      </p>
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
