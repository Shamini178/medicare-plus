import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logoutUser } from '../../services/authService';

const links = [
  ['Home', '/#home'],
  ['About', '/#about'],
  ['Services', '/#services'],
  ['Doctors', '/#doctors'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem('medicare_token'));

  async function logout() {
    await logoutUser();
    localStorage.removeItem('medicare_token');
    localStorage.removeItem('medicare_user');
    setOpen(false);
    navigate('/');
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Medicare home">
        <span className="brand-mark" aria-hidden="true">✚</span>
        <span>Medicare<span className="brand-dot">+</span></span>
      </Link>
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span /><span />
      </button>
      <nav className={`nav-menu ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <div className="nav-actions">
          {isAuthenticated ? (
            <button className="login-link navbar-logout" type="button" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link className="login-link" to="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link className="button button-small" to="/register" onClick={() => setOpen(false)}>Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
