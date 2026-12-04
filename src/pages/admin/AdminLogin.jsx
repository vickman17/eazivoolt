import { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';
import { login } from '../../data/insightsApi';

/**
 * Simple password gate for the blog admin.
 * The passcode is verified by the backend against the ADMIN_PASSWORD env var
 * (see server/index.mjs). On success the returned token is stored and the
 * admin area unlocks.
 */
export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      setError('Enter the admin password.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { token } = await login(password);
      onLogin(token);
    } catch (err) {
      setError(err.message || 'Sign in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="admin-login__card" onSubmit={handleSubmit}>
        <span className="admin-login__badge" aria-hidden="true">
          <Lock size={22} />
        </span>
        <h1>Blog admin</h1>
        <p className="admin-login__intro">
          Sign in to create, edit and delete Eazivoolt blog posts.
        </p>

        <label className="admin-field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            autoFocus
            autoComplete="current-password"
          />
        </label>

        {error ? (
          <p className="admin-alert admin-alert--error" role="alert">
            {error}
          </p>
        ) : null}

        <button type="submit" className="admin-btn admin-btn--gold admin-btn--block" disabled={busy}>
          <LogIn size={18} aria-hidden="true" />
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="admin-login__hint">
          The password is set by the <code>ADMIN_PASSWORD</code> environment variable on the server.
        </p>
      </form>
    </div>
  );
}
