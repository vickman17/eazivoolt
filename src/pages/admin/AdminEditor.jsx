import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Save,
  Trash2,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  Search,
  Share2,
  Upload,
  X,
  AlertTriangle,
  CheckCircle2,
  Info,
  Globe,
} from 'lucide-react';
import {
  fetchAdminInsight,
  createInsight,
  updateInsight,
  deleteInsight,
  uploadMedia,
} from '../../data/insightsApi';
import { abs } from '../../data/seo';

const BLOCK_TYPES = [
  { value: 'p', label: 'Paragraph' },
  { value: 'h2', label: 'Heading' },
  { value: 'ul', label: 'Bullet list' },
  { value: 'callout', label: 'Callout' },
  { value: 'youtube', label: 'YouTube video' },
];

const STATUSES = [
  { value: 'draft', label: 'Draft' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
];

/* Canonical blog categories offered in the editor dropdown. */
const CATEGORIES = [
  'System Sizing',
  'Solar Panels',
  'Inverters',
  'Batteries',
  'Energy Efficiency',
  'Buying Advice',
];

const TITLE_MAX = 60; // soft recommendation
const DESC_MIN = 150;
const DESC_MAX = 160;

/**
 * Extract the YouTube video ID from any common YouTube URL.
 * Supports watch?v=, youtu.be/, /embed/, /shorts/ and live/ forms.
 * Returns an empty string if the URL cannot be parsed.
 */
const extractYouTubeId = (url = '') => {
  const str = String(url).trim();
  if (!str) return '';
  if (/^[A-Za-z0-9_-]{11}$/.test(str)) return str;
  try {
    const u = new URL(str);
    if (u.hostname.replace('www.', '') === 'youtu.be') {
      return u.pathname.slice(1).split('/')[0] || '';
    }
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return v;
      const parts = u.pathname.split('/').filter(Boolean);
      const idx = parts.findIndex((p) => ['embed', 'shorts', 'live', 'v'].includes(p));
      if (idx !== -1 && parts[idx + 1]) return parts[idx + 1];
    }
  } catch {
    /* not a parseable URL */
  }
  return '';
};

const emptyBlock = (type = 'p') => {
  if (type === 'ul') return { type: 'ul', items: [] };
  if (type === 'youtube') return { type: 'youtube', youtubeUrl: '', videoId: '' };
  return { type, text: '' };
};

/**
 * True when a block holds meaningful content. Different block types store
 * their content in different fields (youtube → videoId, lists → items,
 * tables → head/rows…), so this guards against reading `.text` on a block
 * that has none and drops genuinely empty blocks from the payload.
 */
const blockHasContent = (b) => {
  if (!b || typeof b !== 'object') return false;
  const s = (v) => String(v ?? '').trim();
  if (b.type === 'hr') return true;
  if (s(b.text)) return true;
  if ((b.items || []).some((it) => s(it))) return true;
  if (s(b.videoId) || s(b.youtubeUrl)) return true;
  if (s(b.href) || s(b.imageAlt) || s(b.caption)) return true;
  if ((b.head || []).some((h) => s(h))) return true;
  if ((b.rows || []).some((row) => (row || []).some((c) => s(c)))) return true;
  return false;
};

const emptyPost = {
  slug: '',
  title: '',
  category: '',
  readTime: '',
  excerpt: '',
  image: '',
  imageAlt: '',
  author: '',
  status: 'published',
  scheduledAt: '',
  publishedAt: '',
  seoTitle: '',
  seoDescription: '',
  primaryKeyword: '',
  relatedKeywords: [],
  canonical: '',
  socialTitle: '',
  socialDescription: '',
  socialImage: '',
  noindex: false,
  body: [emptyBlock('p')],
};

const slugify = (value = '') =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const canonicalValid = (value) => !value || /^https?:\/\/[^\s]+$/i.test(value.trim());

const toInputDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
};

/**
 * Create / edit a blog post, including a full SEO Settings panel.
 *
 * Route: /admin/insights/new  (create)  or  /admin/insights/:slug  (edit)
 * The body is a list of typed blocks (p | h2 | ul | callout | youtube) that
 * mirror the structure rendered by the public InsightDetail page. Every field
 * in the SEO panel is persisted to the CMS and rendered on the public article.
 */
export default function AdminEditor({ onUnauthorized }) {
  const { slug: routeSlug } = useParams();
  const isEdit = Boolean(routeSlug);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const uploadTargetRef = useRef('image');

  const [post, setPost] = useState(emptyPost);
  const [originalSlug, setOriginalSlug] = useState('');
  const [originalStatus, setOriginalStatus] = useState('draft');
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [loading, setLoading] = useState(isEdit);
  const [notFound, setNotFound] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [seoOpen, setSeoOpen] = useState(true);
  const [kwInput, setKwInput] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    let alive = true;
    setLoading(true);
    fetchAdminInsight(routeSlug)
      .then((data) => {
        if (!alive) return;
        const merged = {
          ...emptyPost,
          ...data,
          scheduledAt: toInputDate(data.scheduledAt),
          publishedAt: toInputDate(data.publishedAt),
          relatedKeywords: Array.isArray(data.relatedKeywords) ? data.relatedKeywords : [],
          body: data.body?.length ? data.body : [emptyBlock('p')],
        };
        setPost(merged);
        setOriginalSlug(data.slug || routeSlug);
        setOriginalStatus(data.status || 'draft');
      })
      .catch((err) => {
        if (!alive) return;
        if (err.status === 404) setNotFound(true);
        else if (err.status === 401) onUnauthorized();
        else setError(err.message || 'Could not load this post.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [isEdit, routeSlug, onUnauthorized]);

  const setField = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setPost((p) => {
      const next = { ...p, [field]: value };
      if (field === 'title' && !slugTouched) next.slug = slugify(value);
      return next;
    });
  };

  const setBody = (updater) => setPost((p) => ({ ...p, body: updater(p.body) }));

  const updateBlock = (i, patch) =>
    setBody((body) => body.map((blk, idx) => (idx === i ? { ...blk, ...patch } : blk)));

  const setYouTubeUrl = (i, value) =>
    updateBlock(i, { youtubeUrl: value, videoId: extractYouTubeId(value) });

  const changeBlockType = (i, type) =>
    setBody((body) =>
      body.map((blk, idx) => {
        if (idx !== i) return blk;
        if (type === 'ul') {
          return { type: 'ul', items: blk.items || (blk.text ? [blk.text] : []) };
        }
        if (type === 'youtube') {
          return { type: 'youtube', youtubeUrl: blk.youtubeUrl || '', videoId: extractYouTubeId(blk.youtubeUrl) };
        }
        return { type, text: blk.text || (blk.items ? blk.items.join('\n') : '') };
      })
    );

  const addBlock = () => setBody((body) => [...body, emptyBlock('p')]);
  const removeBlock = (i) => setBody((body) => body.filter((_, idx) => idx !== i));
  const moveBlock = (i, dir) =>
    setBody((body) => {
      const j = i + dir;
      if (j < 0 || j >= body.length) return body;
      const copy = [...body];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  /* ---- Related keywords (tag input) ---- */
  const addKeyword = () => {
    const value = kwInput.trim();
    if (!value) return;
    setPost((p) =>
      p.relatedKeywords.includes(value)
        ? p
        : { ...p, relatedKeywords: [...p.relatedKeywords, value] }
    );
    setKwInput('');
  };
  const removeKeyword = (kw) =>
    setPost((p) => ({ ...p, relatedKeywords: p.relatedKeywords.filter((k) => k !== kw) }));
  const onKeywordKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addKeyword();
    } else if (e.key === 'Backspace' && !kwInput && post.relatedKeywords.length) {
      removeKeyword(post.relatedKeywords[post.relatedKeywords.length - 1]);
    }
  };

  /* ---- Media upload ---- */
  const triggerUpload = (field) => {
    uploadTargetRef.current = field;
    fileInputRef.current?.click();
  };
  const onFilePicked = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const field = uploadTargetRef.current;
    setUploading(true);
    setError('');
    try {
      const media = await uploadMedia('insights', file);
      setPost((p) => ({ ...p, [field]: media.url }));
    } catch (err) {
      if (err.status === 401) return onUnauthorized();
      setError(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  /* ---- Derived values ---- */
  const publicUrl = abs(`/insights/${slugify(post.slug || post.title) || 'your-slug'}`);
  const displayUrl = publicUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  const seoTitlePreview = post.seoTitle || post.title || 'Your SEO title';
  const metaPreview = post.seoDescription || post.excerpt || 'Add a meta description so searchers know what the page is about.';
  const socialTitlePreview = post.socialTitle || post.seoTitle || post.title || 'Social sharing title';
  const socialDescPreview = post.socialDescription || post.seoDescription || post.excerpt || 'Social sharing description.';
  const socialImagePreview = post.socialImage || post.image;

  /* Category dropdown options — keep any existing custom value selectable. */
  const categoryOptions = useMemo(() => {
    const current = (post.category || '').trim();
    return current && !CATEGORIES.includes(current) ? [...CATEGORIES, current] : CATEGORIES;
  }, [post.category]);

  /* ---- Validation / editorial guidance ---- */
  const issues = useMemo(() => {
    const list = [];
    const push = (level, message) => list.push({ level, message });

    if (!post.title.trim()) push('error', 'Article title is missing.');
    if (!slugify(post.slug || post.title)) push('error', 'URL slug is missing.');
    if (!post.image.trim()) push('warn', 'Featured image is missing.');
    if (post.image.trim() && !post.imageAlt.trim()) push('warn', 'Featured image alt text is missing.');

    if (!post.seoTitle.trim()) push('warn', 'SEO title is missing — it will fall back to the article title.');
    else if (post.seoTitle.trim().length > TITLE_MAX)
      push('info', `SEO title is ${post.seoTitle.trim().length} characters — aim for ${TITLE_MAX} or fewer.`);

    if (!post.seoDescription.trim())
      push('warn', 'Meta description is missing — it will fall back to the introduction.');
    else {
      const len = post.seoDescription.trim().length;
      if (len < DESC_MIN) push('info', `Meta description is a little short (${len}) — around ${DESC_MIN}–${DESC_MAX} is ideal.`);
      else if (len > DESC_MAX) push('info', `Meta description is long (${len}) — search engines may trim it.`);
    }

    if (!post.primaryKeyword.trim()) push('warn', 'No primary keyword set — add one to guide the article.');

    const hasHeading = post.body.some((b) => b.type === 'h2' || b.type === 'h3');
    if (!hasHeading) push('warn', 'The article has no subheadings (H2) — headings help readers and search engines.');

    const hasInternalLink = post.body.some((b) => {
      const text = `${b.text || ''} ${(b.items || []).join(' ')}`;
      return /\/insights\/|\/solutions\/|\/products\/|\/contact|\/about/i.test(text);
    });
    if (!hasInternalLink)
      push('info', 'No internal links found — linking to your other pages helps readers and discoverability.');

    if (!canonicalValid(post.canonical)) push('error', 'Canonical URL is not a valid http(s) URL.');
    if (post.status === 'scheduled' && !post.scheduledAt)
      push('error', 'A scheduled article needs a publish date.');

    return list;
  }, [post]);

  const blockers = issues.filter((i) => i.level === 'error');
  const warnings = issues.filter((i) => i.level === 'warn');

  /* ---- Save ---- */
  const payload = useMemo(
    () => ({
      ...post,
      slug: slugify(post.slug || post.title),
      canonical: post.canonical.trim(),
      seoTitle: post.seoTitle.trim(),
      seoDescription: post.seoDescription.trim(),
      socialTitle: post.socialTitle.trim(),
      socialDescription: post.socialDescription.trim(),
      primaryKeyword: post.primaryKeyword.trim(),
      author: post.author.trim(),
      imageAlt: post.imageAlt.trim(),
      scheduledAt: post.scheduledAt || undefined,
      publishedAt: post.publishedAt || undefined,
      body: post.body.filter(blockHasContent),
    }),
    [post]
  );

  const handleSave = async (e) => {
    e.preventDefault();
    if (!payload.title) return setError('Please add a title.');
    if (!payload.slug) return setError('Please add a slug (or a title to generate one).');
    if (!payload.body.length) return setError('Add at least one content block.');
    if (!canonicalValid(payload.canonical)) return setError('Canonical URL must be a full http(s) URL or left empty.');
    if (payload.status === 'scheduled' && !payload.scheduledAt)
      return setError('Choose a publish date for the scheduled article.');

    setSaving(true);
    setError('');
    try {
      if (isEdit) await updateInsight(routeSlug, payload);
      else await createInsight(payload);
      navigate('/admin', { replace: true });
    } catch (err) {
      if (err.status === 401) return onUnauthorized();
      setError(err.message || 'Could not save the post.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    setSaving(true);
    setError('');
    try {
      await deleteInsight(routeSlug);
      navigate('/admin', { replace: true });
    } catch (err) {
      if (err.status === 401) return onUnauthorized();
      setError(err.message || 'Delete failed.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <p className="admin-muted">Loading post…</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="admin-page">
        <p className="admin-alert admin-alert--error">That post could not be found.</p>
        <Link to="/admin" className="admin-btn admin-btn--ghost">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to posts
        </Link>
      </div>
    );
  }

  const slugChanged = isEdit && slugify(post.slug) !== originalSlug;
  const slugRedirectWarning = slugChanged && originalStatus === 'published';

  return (
    <form className="admin-page" onSubmit={handleSave}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={onFilePicked}
        aria-hidden="true"
        tabIndex={-1}
      />

      <div className="admin-page__head">
        <div>
          <Link to="/admin" className="admin-back">
            <ArrowLeft size={16} aria-hidden="true" />
            All posts
          </Link>
          <h1>{isEdit ? 'Edit post' : 'New post'}</h1>
        </div>
        <div className="admin-page__head-actions">
          {isEdit ? (
            <button type="button" className="admin-btn admin-btn--danger" onClick={handleDelete} disabled={saving}>
              <Trash2 size={16} aria-hidden="true" />
              Delete
            </button>
          ) : null}
          <button type="submit" className="admin-btn admin-btn--gold" disabled={saving || uploading}>
            <Save size={18} aria-hidden="true" />
            {saving ? 'Saving…' : 'Save post'}
          </button>
        </div>
      </div>

      {error ? (
        <p className="admin-alert admin-alert--error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="admin-grid">
        {/* ---------------- Content ---------------- */}
        <div className="admin-col">
          <label className="admin-field">
            <span>Title</span>
            <input
              type="text"
              value={post.title}
              onChange={setField('title')}
              placeholder="e.g. Understanding solar system sizing"
            />
          </label>

          <div className="admin-field-row">
            <label className="admin-field">
              <span>Category</span>
              <select value={post.category} onChange={setField('category')}>
                <option value="">Select a category</option>
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="admin-field">
              <span>Read time</span>
              <input type="text" value={post.readTime} onChange={setField('readTime')} placeholder="e.g. 6 min read" />
            </label>
          </div>

          <label className="admin-field">
            <span>Excerpt</span>
            <textarea
              rows={3}
              value={post.excerpt}
              onChange={setField('excerpt')}
              placeholder="A one or two sentence summary shown on cards and used as the default meta description."
            />
          </label>

          <label className="admin-field">
            <span>Cover image URL</span>
            <input
              type="text"
              value={post.image}
              onChange={setField('image')}
              placeholder="/images/products/roofarray.jpg or https://…"
            />
          </label>

          <div className="admin-field-row">
            <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={() => triggerUpload('image')} disabled={uploading}>
              <Upload size={15} aria-hidden="true" />
              {post.image ? 'Replace cover' : 'Upload cover'}
            </button>
            {post.image ? (
              <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={() => setPost((p) => ({ ...p, image: '' }))}>
                <X size={15} aria-hidden="true" />
                Remove
              </button>
            ) : null}
          </div>

          <label className="admin-field">
            <span>Cover image alt text</span>
            <input
              type="text"
              value={post.imageAlt}
              onChange={setField('imageAlt')}
              placeholder="Briefly describe the image for accessibility and image search"
            />
          </label>

          <div className="admin-blocks">
            <div className="admin-blocks__head">
              <span>Content</span>
              <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={addBlock}>
                <Plus size={16} aria-hidden="true" />
                Add block
              </button>
            </div>

            {post.body.map((block, i) => (
              <div className="admin-block" key={i}>
                <div className="admin-block__bar">
                  <select value={block.type} onChange={(e) => changeBlockType(i, e.target.value)} aria-label={`Block ${i + 1} type`}>
                    {BLOCK_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <div className="admin-block__tools">
                    <button type="button" className="admin-icon-btn" onClick={() => moveBlock(i, -1)} disabled={i === 0} title="Move up" aria-label="Move block up">
                      <ChevronUp size={16} aria-hidden="true" />
                    </button>
                    <button type="button" className="admin-icon-btn" onClick={() => moveBlock(i, 1)} disabled={i === post.body.length - 1} title="Move down" aria-label="Move block down">
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <button type="button" className="admin-icon-btn admin-icon-btn--danger" onClick={() => removeBlock(i)} disabled={post.body.length === 1} title="Remove block" aria-label="Remove block">
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {block.type === 'ul' ? (
                  <textarea rows={4} value={(block.items || []).join('\n')} onChange={(e) => updateBlock(i, { items: e.target.value.split('\n') })} placeholder="One list item per line" />
                ) : block.type === 'youtube' ? (
                  <input type="text" value={block.youtubeUrl || ''} onChange={(e) => setYouTubeUrl(i, e.target.value)} placeholder="Paste a YouTube URL" />
                ) : (
                  <textarea
                    rows={block.type === 'p' || block.type === 'callout' ? 3 : 2}
                    value={block.text || ''}
                    onChange={(e) => updateBlock(i, { text: e.target.value })}
                    placeholder={block.type === 'h2' ? 'Section heading' : block.type === 'callout' ? 'Highlighted tip or note' : 'Write a paragraph'}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- Publishing + media ---------------- */}
        <div className="admin-col">
          <label className="admin-field">
            <span>Status</span>
            <select value={post.status} onChange={setField('status')}>
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <small className="admin-hint">
              Draft and archived posts are never indexed. Scheduled posts publish automatically on the chosen date.
            </small>
          </label>

          <div className="admin-field-row">
            <label className="admin-field">
              <span>Publish date</span>
              <input type="date" value={post.publishedAt} onChange={setField('publishedAt')} />
            </label>
            <label className="admin-field">
              <span>Scheduled date</span>
              <input type="date" value={post.scheduledAt} onChange={setField('scheduledAt')} />
            </label>
          </div>

          <label className="admin-field">
            <span>Author</span>
            <input type="text" value={post.author} onChange={setField('author')} placeholder="e.g. Eazivoolt Team" />
          </label>

          {post.image ? (
            <div className="admin-media-preview">
              <img src={post.image} alt="" />
            </div>
          ) : null}
        </div>
      </div>

      {/* ---------------- SEO Settings ---------------- */}
      <section className="admin-seo">
        <button
          type="button"
          className="admin-seo__toggle"
          onClick={() => setSeoOpen((v) => !v)}
          aria-expanded={seoOpen}
        >
          <ChevronRight size={18} className={seoOpen ? 'is-open' : ''} aria-hidden="true" />
          <span className="admin-seo__toggle-title">SEO Settings</span>
          <span className="admin-seo__toggle-meta">
            {blockers.length ? `${blockers.length} required` : warnings.length ? `${warnings.length} recommended` : 'All good'}
          </span>
        </button>

        {seoOpen ? (
          <div className="admin-seo__body">
            {/* --- Basic SEO --- */}
            <div className="admin-seo__panel">
              <h2 className="admin-seo__heading">
                <Search size={16} aria-hidden="true" /> Basic SEO
              </h2>

              <label className="admin-field">
                <span>SEO title</span>
                <input
                  type="text"
                  value={post.seoTitle}
                  onChange={setField('seoTitle')}
                  placeholder={post.title || 'Defaults to the article title'}
                />
                <small className={`admin-hint ${post.seoTitle.length > TITLE_MAX ? 'is-warn' : ''}`}>
                  {post.seoTitle.length} characters · recommended up to {TITLE_MAX}. Shown as the clickable headline in search results.
                </small>
              </label>

              <label className="admin-field">
                <span>Meta description</span>
                <textarea
                  rows={3}
                  value={post.seoDescription}
                  onChange={setField('seoDescription')}
                  placeholder={post.excerpt || 'Defaults to the article introduction'}
                />
                <small className={`admin-hint ${post.seoDescription.length > DESC_MAX ? 'is-warn' : ''}`}>
                  {post.seoDescription.length} characters · recommended {DESC_MIN}–{DESC_MAX}. This is the snippet under the headline in search results.
                </small>
              </label>

              <label className="admin-field">
                <span>Primary keyword</span>
                <input
                  type="text"
                  value={post.primaryKeyword}
                  onChange={setField('primaryKeyword')}
                  placeholder="e.g. solar battery backup time"
                />
                <small className="admin-hint">
                  The one phrase this article should target. Use it naturally in the title, headings and copy — do not repeat it unnaturally.
                </small>
              </label>

              <div className="admin-field">
                <span>Related keywords</span>
                <div className="admin-tags">
                  {post.relatedKeywords.map((kw) => (
                    <span className="admin-tag" key={kw}>
                      {kw}
                      <button type="button" onClick={() => removeKeyword(kw)} aria-label={`Remove ${kw}`}>
                        <X size={13} aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={kwInput}
                    onChange={(e) => setKwInput(e.target.value)}
                    onKeyDown={onKeywordKeyDown}
                    onBlur={addKeyword}
                    placeholder="Type a keyword and press Enter"
                    aria-label="Add a related keyword"
                  />
                </div>
                <small className="admin-hint">
                  Supporting phrases for editorial guidance, e.g. inverter battery backup hours, how long does a solar battery last.
                </small>
              </div>

              <label className="admin-field">
                <span>URL slug</span>
                <input
                  type="text"
                  value={post.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setField('slug')(e);
                  }}
                  placeholder={slugify(post.title) || 'understanding-solar-system-sizing'}
                />
                <small className="admin-hint">Public URL: {displayUrl}</small>
              </label>

              {slugRedirectWarning ? (
                <p className="admin-note admin-note--warn">
                  <AlertTriangle size={15} aria-hidden="true" />
                  This article is already published. Changing the slug will keep the old URL working as a redirect to the new
                  one — confirm before saving.
                </p>
              ) : null}

              <label className="admin-field">
                <span>Canonical URL</span>
                <input
                  type="text"
                  value={post.canonical}
                  onChange={setField('canonical')}
                  placeholder={publicUrl}
                />
                <small className={`admin-hint ${canonicalValid(post.canonical) ? '' : 'is-warn'}`}>
                  {canonicalValid(post.canonical)
                    ? 'Leave empty to use the article’s own URL. Set this only when the content lives elsewhere.'
                    : 'Enter a full URL starting with http:// or https://'}
                </small>
              </label>

              <label className="admin-check">
                <input type="checkbox" checked={post.noindex} onChange={setField('noindex')} />
                <span>Ask search engines not to index this article (adds a noindex directive).</span>
              </label>
            </div>

            {/* --- Search preview --- */}
            <div className="admin-seo__panel">
              <h2 className="admin-seo__heading">
                <Globe size={16} aria-hidden="true" /> Search preview
              </h2>
              <div className="serp">
                <div className="serp__url">
                  <span className="serp__favicon" aria-hidden="true" />
                  {displayUrl}
                </div>
                <div className="serp__title">{seoTitlePreview}</div>
                <div className="serp__desc">{metaPreview}</div>
              </div>
              <p className="admin-note admin-note--info">
                <Info size={15} aria-hidden="true" />
                Google can rewrite titles and descriptions when it shows a result, so treat this as a preview, not a guarantee.
              </p>
            </div>

            {/* --- Social sharing --- */}
            <div className="admin-seo__panel">
              <h2 className="admin-seo__heading">
                <Share2 size={16} aria-hidden="true" /> Social sharing (Open Graph)
              </h2>

              <label className="admin-field">
                <span>Social sharing title</span>
                <input type="text" value={post.socialTitle} onChange={setField('socialTitle')} placeholder={post.seoTitle || post.title || 'Defaults to the SEO title'} />
              </label>

              <label className="admin-field">
                <span>Social sharing description</span>
                <textarea rows={2} value={post.socialDescription} onChange={setField('socialDescription')} placeholder={post.seoDescription || post.excerpt || 'Defaults to the meta description'} />
              </label>

              <label className="admin-field">
                <span>Social sharing image URL</span>
                <input type="text" value={post.socialImage} onChange={setField('socialImage')} placeholder={post.image || '/images/products/roofarray.jpg or https://…'} />
              </label>

              <div className="admin-field-row">
                <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={() => triggerUpload('socialImage')} disabled={uploading}>
                  <Upload size={15} aria-hidden="true" />
                  {post.socialImage ? 'Replace image' : 'Upload image'}
                </button>
                {post.socialImage ? (
                  <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={() => setPost((p) => ({ ...p, socialImage: '' }))}>
                    <X size={15} aria-hidden="true" />
                    Remove
                  </button>
                ) : null}
              </div>

              <div className="og-card">
                <div className="og-card__media">
                  {socialImagePreview ? (
                    <img src={socialImagePreview} alt="" />
                  ) : (
                    <span className="og-card__placeholder">No image selected</span>
                  )}
                </div>
                <div className="og-card__body">
                  <span className="og-card__domain">{displayUrl.split('/')[0]}</span>
                  <strong>{socialTitlePreview}</strong>
                  <p>{socialDescPreview}</p>
                </div>
              </div>
              <small className="admin-hint">
                Used when the article is shared on Facebook, WhatsApp, X and other channels. Defaults to the SEO title, meta description and featured image.
              </small>
            </div>

            {/* --- Editorial guidance --- */}
            <div className="admin-seo__panel admin-seo__panel--checklist">
              <h2 className="admin-seo__heading">
                {blockers.length ? <AlertTriangle size={16} aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />} SEO checklist
              </h2>
              {issues.length === 0 ? (
                <p className="admin-note admin-note--ok">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  No SEO recommendations outstanding.
                </p>
              ) : (
                <ul className="admin-checklist">
                  {issues.map((issue, i) => (
                    <li key={i} className={`admin-checklist__item admin-checklist__item--${issue.level}`}>
                      {issue.level === 'error' ? (
                        <AlertTriangle size={15} aria-hidden="true" />
                      ) : issue.level === 'warn' ? (
                        <AlertTriangle size={15} aria-hidden="true" />
                      ) : (
                        <Info size={15} aria-hidden="true" />
                      )}
                      {issue.message}
                    </li>
                  ))}
                </ul>
              )}
              <p className="admin-note admin-note--info">
                <Info size={15} aria-hidden="true" />
                These are recommendations to help you publish clear, well-structured articles. They do not guarantee search rankings,
                and you can still publish with some optional items outstanding.
              </p>
            </div>
          </div>
        ) : null}
      </section>
    </form>
  );
}
