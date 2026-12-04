import { useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import SEO from '../../components/SEO';
import { getToken, setToken } from '../../data/insightsApi';
import AdminLogin from './AdminLogin';
import AdminList from './AdminList';
import AdminEditor from './AdminEditor';

function AdminHeader({ onLogout }) {
  const navigate = useNavigate();
  return (
    <header className="admin-topbar">
      <Link to="/admin" className="admin-topbar__brand">
        <span className="admin-topbar__mark" aria-hidden="true">
          E
        </span>
        <span>
          <strong>Eazivoolt</strong>
          <em>Blog admin</em>
        </span>
      </Link>
      <div className="admin-topbar__actions">
        <Link to="/" className="admin-topbar__link">
          View site
        </Link>
        <button
          type="button"
          className="admin-btn admin-btn--ghost"
          onClick={() => {
            onLogout();
            navigate('/admin', { replace: true });
          }}
        >
          <LogOut size={16} aria-hidden="true" />
          Sign out
        </button>
      </div>
    </header>
  );
}

/**
 * Admin area. Mounted at /admin/* from App.jsx, entirely separate from the
 * public chrome. A stored token unlocks the editor; without it the login
 * screen is shown. All copy about "blogs" maps to the site's Insights posts.
 */
export default function AdminApp() {
  const [token, setTokenState] = useState(getToken());

  const handleLogin = (next) => {
    setToken(next);
    setTokenState(next);
  };
  const handleLogout = () => {
    setToken('');
    setTokenState('');
  };

  return (
    <div className="admin">
      <SEO title="Blog admin · Eazivoolt" noindex />

      {!token ? (
        <AdminLogin onLogin={handleLogin} />
      ) : (
        <>
          <AdminHeader onLogout={handleLogout} />
          <main className="admin-main">
            <Routes>
              <Route path="/" element={<AdminList onUnauthorized={handleLogout} />} />
              <Route path="insights" element={<AdminList onUnauthorized={handleLogout} />} />
              <Route path="insights/new" element={<AdminEditor onUnauthorized={handleLogout} />} />
              <Route
                path="insights/:slug"
                element={<AdminEditor onUnauthorized={handleLogout} />}
              />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </main>
        </>
      )}
    </div>
  );
}
