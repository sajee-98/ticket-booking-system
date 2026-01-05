import { useState } from 'react';
import styles from './Signin.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/hooks/useAuth';

const Signin = () => {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: form.identifier,
          password: form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Signin failed');
        return;
      }
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate('/');
    } catch (err) {
      console.error('Signin error:', err);
      setError('Network error');
    }
  };

  return (
    <div className={styles.signinContainer}>
      <h1 className={styles.title}>Sign In</h1>
      <form className={styles.form} onSubmit={handleSignin}>
        <input
          className={styles.input}
          type="text"
          name="identifier"
          placeholder="Email or Username"
          value={form.identifier}
          onChange={handleChange}
          required
          autoComplete="username"
        />
        <input
          className={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          autoComplete="current-password"
        />
        <button className={styles.signinButton} type="submit">
          Sign In
        </button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
      <p className={styles.switchText}>
        Don&apos;t have an account?{' '}
        <Link to="/signup" className={styles.link}>
          Sign Up
        </Link>
      </p>
    </div>
  );
};

export default Signin;
