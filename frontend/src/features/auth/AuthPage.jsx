import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../../services/authService';
import '../../styles/auth.css';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus(null);

    if (isRegister && form.password !== form.confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    setSubmitting(true);
    try {
      const payload = isRegister
        ? { name: form.name, email: form.email, password: form.password }
        : { email: form.email, password: form.password };
      const data = isRegister ? await registerUser(payload) : await loginUser(payload);
      localStorage.setItem('medicare_token', data.token);
      localStorage.setItem('medicare_user', JSON.stringify(data.user));
      setStatus({ type: 'success', message: data.message });
      window.setTimeout(() => navigate('/'), 700);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <Link className="auth-brand" to="/">
          <span className="brand-mark" aria-hidden="true">✚</span>
          <span>Medicare<span className="brand-dot">+</span></span>
        </Link>
        <p className="section-kicker">{isRegister ? 'Create your account' : 'Welcome back'}</p>
        <h1>{isRegister ? 'Join Medicare+' : 'Patient Login'}</h1>
        <p className="auth-intro">{isRegister ? 'Create an account to manage appointments and healthcare services.' : 'Sign in to access your Medicare+ account.'}</p>
        {status && <div className={`auth-status ${status.type}`} role="alert">{status.message}</div>}
        <form onSubmit={submit}>
          {isRegister && (
            <label>Full name<input name="name" value={form.name} onChange={updateField} minLength="2" required autoComplete="name" /></label>
          )}
          <label>Email address<input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={updateField} minLength={isRegister ? 8 : 1} required autoComplete={isRegister ? 'new-password' : 'current-password'} /></label>
          {isRegister && (
            <label>Confirm password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={updateField} minLength="8" required autoComplete="new-password" /></label>
          )}
          <button className="button auth-submit" type="submit" disabled={submitting}>{submitting ? 'Please wait...' : isRegister ? 'Create account' : 'Login'}</button>
        </form>
        <p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to Medicare+?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Login' : 'Create an account'}</Link></p>
      </div>
    </section>
  );
}
