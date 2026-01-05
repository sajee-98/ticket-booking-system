import styles from './EditProfile.module.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/hooks/useAuth';

const EditProfile = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    username: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/profile/get', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user?.email) setUser(data.user);
        else setError(data.error || 'Failed to load profile');
      })
      .catch(() => setError('Failed to load profile'));
  }, [setUser]);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        username: user.username || '',
        email: user.email || '',
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.username || !form.email) {
      setError('Username and email are required.');
      return false;
    }
    if (!form.currentPassword) {
      setError('Current password is required to update your profile.');
      return false;
    }
    if (form.newPassword && form.newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return false;
    }
    if (form.newPassword && form.newPassword !== form.confirmNewPassword) {
      setError('New passwords do not match.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!validate()) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/profile/update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Update failed');
        setLoading(false);
        return;
      }
      setUser(data.user);
      setSuccess('Profile updated successfully!');
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    } catch (err) {
      console.error(err);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.editProfileContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Edit Profile</h1>
      <form className={styles.form} onSubmit={handleSubmit} autoComplete="off">
        <label className={styles.label} htmlFor="username">
          Username
        </label>
        <input
          className={styles.input}
          id="username"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <label className={styles.label} htmlFor="email">
          Email
        </label>
        <input
          className={styles.input}
          id="email"
          name="email"
          type="email"
          placeholder="Type your old Email or new Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label className={styles.label} htmlFor="currentPassword">
          Current Password
        </label>
        <input
          className={styles.input}
          id="currentPassword"
          name="currentPassword"
          type="password"
          placeholder="Enter your current password"
          value={form.currentPassword}
          onChange={handleChange}
          required
        />

        <label className={styles.label} htmlFor="newPassword">
          New Password (optional)
        </label>
        <input
          className={styles.input}
          id="newPassword"
          name="newPassword"
          type="password"
          placeholder="New Password (optional)"
          value={form.newPassword}
          onChange={handleChange}
        />

        <label className={styles.label} htmlFor="confirmNewPassword">
          Confirm New Password
        </label>
        <input
          className={styles.input}
          id="confirmNewPassword"
          name="confirmNewPassword"
          type="password"
          placeholder="Confirm New Password"
          value={form.confirmNewPassword}
          onChange={handleChange}
        />

        <button className={styles.saveButton} type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>{success}</div>}
      </form>
    </div>
  );
};

export default EditProfile;
