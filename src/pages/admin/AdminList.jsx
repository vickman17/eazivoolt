import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2, ExternalLink, RefreshCw } from 'lucide-react';
import { fetchAdminInsights, deleteInsight } from '../../data/insightsApi';

const STATUS_LABELS = {
  draft: 'Draft',
  scheduled: 'Scheduled',
  published: 'Published',
  archived: 'Archived',
};

/** Summarise whether the article's core SEO settings have been filled in. */
const seoState = (post) => {
  if (post.noindex) return { label: 'No-index', tone: 'muted' };
  const missing = !post.seoTitle || !post.seoDescription;
  return missing ? { label: 'Needs SEO', tone: 'warn' } : { label: 'SEO ready', tone: 'ok' };
};

/**
 * Blog post list — shows every post (including drafts) with quick actions to
 * edit, view on the public site or delete. Reads from the CMS via the
 * authenticated /insights/admin endpoint.
 */
export default function AdminList({ onUnauthorized }) {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState('');
  const [busySlug, setBusySlug] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const data = await fetchAdminInsights();
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.status === 401) return onUnauthorized();
      setError(err.message || 'Could not load posts.');
      setPosts([]);
    }
  }, [onUnauthorized]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (post) => {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    setBusySlug(post.slug);
    setError('');
    try {
      await deleteInsight(post.slug);
      setPosts((list) => (list || []).filter((p) => p.slug !== post.slug));
    } catch (err) {
      if (err.status === 401) return onUnauthorized();
      setError(err.message || 'Delete failed.');
    } finally {
      setBusySlug('');
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <div>
          <h1>Blog posts</h1>
          <p className="admin-muted">
            {posts === null ? 'Loading…' : `${posts.length} post${posts.length === 1 ? '' : 's'}`}
          </p>
        </div>
        <div className="admin-page__head-actions">
          <button type="button" className="admin-btn admin-btn--ghost" onClick={load}>
            <RefreshCw size={16} aria-hidden="true" />
            Refresh
          </button>
          <Link to="/admin/insights/new" className="admin-btn admin-btn--gold">
            <Plus size={18} aria-hidden="true" />
            New post
          </Link>
        </div>
      </div>

      {error ? (
        <p className="admin-alert admin-alert--error" role="alert">
          {error}
        </p>
      ) : null}

      {posts !== null && posts.length === 0 && !error ? (
        <div className="admin-empty">
          <p>No posts yet.</p>
          <Link to="/admin/insights/new" className="admin-btn admin-btn--gold">
            <Plus size={18} aria-hidden="true" />
            Create your first post
          </Link>
        </div>
      ) : null}

      {posts && posts.length > 0 ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>SEO</th>
                <th>Category</th>
                <th>Slug</th>
                <th className="admin-table__actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const seo = seoState(post);
                return (
                  <tr key={post.slug}>
                    <td>
                      <strong>{post.title}</strong>
                      {post.readTime ? <span className="admin-muted"> · {post.readTime}</span> : null}
                    </td>
                    <td>
                      <span className={`admin-badge admin-badge--${post.status || 'draft'}`}>
                        {STATUS_LABELS[post.status] || 'Draft'}
                      </span>
                    </td>
                    <td>
                      <span className={`admin-seo-pill admin-seo-pill--${seo.tone}`}>{seo.label}</span>
                    </td>
                    <td>{post.category || <span className="admin-muted">—</span>}</td>
                    <td>
                      <code className="admin-slug">{post.slug}</code>
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <Link
                          to={`/admin/insights/${post.slug}`}
                          className="admin-icon-btn"
                          title="Edit"
                          aria-label={`Edit ${post.title}`}
                        >
                          <Pencil size={16} aria-hidden="true" />
                        </Link>
                        <Link
                          to={`/insights/${post.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="admin-icon-btn"
                          title="View on site"
                          aria-label={`View ${post.title} on site`}
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn--danger"
                          title="Delete"
                          aria-label={`Delete ${post.title}`}
                          onClick={() => handleDelete(post)}
                          disabled={busySlug === post.slug}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
