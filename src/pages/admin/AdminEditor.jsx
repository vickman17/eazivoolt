import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Save, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import {
  fetchInsight,
  createInsight,
  updateInsight,
  deleteInsight,
} from '../../data/insightsApi';

const BLOCK_TYPES = [
  { value: 'p', label: 'Paragraph' },
  { value: 'h2', label: 'Heading' },
  { value: 'ul', label: 'Bullet list' },
  { value: 'callout', label: 'Callout' },
];

const emptyBlock = (type = 'p') => (type === 'ul' ? { type: 'ul', items: [] } : { type, text: '' });

const emptyPost = {
  slug: '',
  title: '',
  category: '',
  readTime: '',
  excerpt: '',
  image: '',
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

/**
 * Create / edit a blog post.
 *
 * Route: /admin/insights/new  (create)  or  /admin/insights/:slug  (edit)
 * The body is a list of typed blocks (p | h2 | ul | callout) that mirror the
 * structure rendered by the public InsightDetail page.
 */
export default function AdminEditor({ onUnauthorized }) {
  const { slug: routeSlug } = useParams();
  const isEdit = Boolean(routeSlug);
  const navigate = useNavigate();

  const [post, setPost] = useState(emptyPost);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [loading, setLoading] = useState(isEdit);
  const [notFound, setNotFound] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    let alive = true;
    setLoading(true);
    fetchInsight(routeSlug)
      .then((data) => {
        if (!alive) return;
        setPost({ ...emptyPost, ...data, body: data.body?.length ? data.body : [emptyBlock('p')] });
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
    const value = e.target.value;
    setPost((p) => {
      const next = { ...p, [field]: value };
      if (field === 'title' && !slugTouched) next.slug = slugify(value);
      return next;
    });
  };

  const setBody = (updater) => setPost((p) => ({ ...p, body: updater(p.body) }));

  const updateBlock = (i, patch) =>
    setBody((body) => body.map((blk, idx) => (idx === i ? { ...blk, ...patch } : blk)));

  const changeBlockType = (i, type) =>
    setBody((body) =>
      body.map((blk, idx) => {
        if (idx !== i) return blk;
        if (type === 'ul') {
          return { type: 'ul', items: blk.items || (blk.text ? [blk.text] : []) };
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

  const payload = useMemo(
    () => ({
      ...post,
      slug: slugify(post.slug || post.title),
      body: post.body.filter((b) => (b.type === 'ul' ? b.items.some((it) => it.trim()) : b.text.trim())),
    }),
    [post]
  );

  const handleSave = async (e) => {
    e.preventDefault();
    if (!payload.title) return setError('Please add a title.');
    if (!payload.slug) return setError('Please add a slug (or a title to generate one).');
    if (!payload.body.length) return setError('Add at least one content block.');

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

  return (
    <form className="admin-page" onSubmit={handleSave}>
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
            <button
              type="button"
              className="admin-btn admin-btn--danger"
              onClick={handleDelete}
              disabled={saving}
            >
              <Trash2 size={16} aria-hidden="true" />
              Delete
            </button>
          ) : null}
          <button type="submit" className="admin-btn admin-btn--gold" disabled={saving}>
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
              <input
                type="text"
                value={post.category}
                onChange={setField('category')}
                placeholder="e.g. System Sizing"
              />
            </label>
            <label className="admin-field">
              <span>Read time</span>
              <input
                type="text"
                value={post.readTime}
                onChange={setField('readTime')}
                placeholder="e.g. 6 min read"
              />
            </label>
          </div>

          <label className="admin-field">
            <span>Slug</span>
            <input
              type="text"
              value={post.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setField('slug')(e);
              }}
              placeholder="understanding-solar-system-sizing"
            />
            <small className="admin-hint">Used in the URL: /insights/{post.slug || 'your-slug'}</small>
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

          <label className="admin-field">
            <span>Excerpt</span>
            <textarea
              rows={3}
              value={post.excerpt}
              onChange={setField('excerpt')}
              placeholder="A one or two sentence summary shown on cards and in search results."
            />
          </label>
        </div>

        <div className="admin-col">
          {post.image ? (
            <div className="admin-media-preview">
              <img src={post.image} alt="" />
            </div>
          ) : null}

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
                  <select
                    value={block.type}
                    onChange={(e) => changeBlockType(i, e.target.value)}
                    aria-label={`Block ${i + 1} type`}
                  >
                    {BLOCK_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <div className="admin-block__tools">
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => moveBlock(i, -1)}
                      disabled={i === 0}
                      title="Move up"
                      aria-label="Move block up"
                    >
                      <ChevronUp size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => moveBlock(i, 1)}
                      disabled={i === post.body.length - 1}
                      title="Move down"
                      aria-label="Move block down"
                    >
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-btn admin-icon-btn--danger"
                      onClick={() => removeBlock(i)}
                      disabled={post.body.length === 1}
                      title="Remove block"
                      aria-label="Remove block"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {block.type === 'ul' ? (
                  <textarea
                    rows={4}
                    value={(block.items || []).join('\n')}
                    onChange={(e) => updateBlock(i, { items: e.target.value.split('\n') })}
                    placeholder="One list item per line"
                  />
                ) : (
                  <textarea
                    rows={block.type === 'p' || block.type === 'callout' ? 3 : 2}
                    value={block.text || ''}
                    onChange={(e) => updateBlock(i, { text: e.target.value })}
                    placeholder={
                      block.type === 'h2'
                        ? 'Section heading'
                        : block.type === 'callout'
                          ? 'Highlighted tip or note'
                          : 'Write a paragraph'
                    }
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
}
