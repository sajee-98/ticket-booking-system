import { useState, useRef, useEffect } from 'react';
import styles from './Signup.module.css';
import { Link, useNavigate } from 'react-router-dom';

const BASIC_ROLES = [
  { value: '', label: 'Select Role' },
  { value: 'student', label: 'Student' },
  { value: 'guest', label: 'Guest' },
  { value: 'people', label: 'People' },
  { value: 'other', label: 'Other' },
];

const EXTRA_ROLES = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'admin', label: 'Admin' },
  { value: 'event_manager', label: 'Event Manager' },
];

const Signup = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    user_role: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showMoreRoles, setShowMoreRoles] = useState(false);
  const navigate = useNavigate();
  const usernameRef = useRef();

  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    if (e.target.name === 'user_role' && e.target.value === 'show_more') {
      setShowMoreRoles(true);
      setForm({ ...form, user_role: '' });
      return;
    }
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.username || !form.email || !form.password || !form.user_role) {
      setError('All fields are required.');
      return false;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username.trim(),
          email: form.email.trim(),
          password: form.password,
          user_role: form.user_role,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Signup failed');
        setLoading(false);
        return;
      }
      navigate('/signin');
    } catch (err) {
      console.error('Signup error:', err);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.signupContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Sign Up</h1>
      <form className={styles.form} onSubmit={handleSignup} autoComplete="off">
        <label htmlFor="username" className={styles.label}>
          Username
        </label>
        <input
          className={styles.input}
          id="username"
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          ref={usernameRef}
        />

        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          className={styles.input}
          id="email"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="user_role" className={styles.label}>
          Role
        </label>
        <select
          className={styles.input}
          id="user_role"
          name="user_role"
          value={form.user_role}
          onChange={handleChange}
          required
        >
          {BASIC_ROLES.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
          {!showMoreRoles && (
            <option value="show_more">--- Show more roles... ---</option>
          )}
          {showMoreRoles && (
            <>
              <option disabled>──────────</option>
              {EXTRA_ROLES.map((role) => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </>
          )}
        </select>

        <label htmlFor="password" className={styles.label}>
          Password
        </label>
        <input
          className={styles.input}
          id="password"
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <label htmlFor="confirmPassword" className={styles.label}>
          Confirm Password
        </label>
        <input
          className={styles.input}
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <button
          className={styles.signupButton}
          type="submit"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Account'}
        </button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
      <p className={styles.switchText}>
        Already have an account?{' '}
        <Link to="/signin" className={styles.link}>
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default Signup;
