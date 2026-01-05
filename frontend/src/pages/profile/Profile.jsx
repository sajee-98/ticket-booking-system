import { useEffect, useState } from 'react';
import styles from './Profile.module.css';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/profile/get', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user);
        else setError(data.error || 'Failed to load profile');
      })
      .catch(() => setError('Failed to load profile'));
  }, []);

  useEffect(() => {
    if (
      error &&
      (error.toLowerCase().includes('unauthorized') ||
        error.toLowerCase().includes('token'))
    ) {
      navigate('/signin');
    }
  }, [error, navigate]);

  if (error)
    return (
      <div className={styles.errorContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className={styles.error}>{error}</div>
      </div>
    );
  if (!user)
    return (
      <div className={styles.loadingContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        Loading...
      </div>
    );

  return (
    <div className={styles.profileContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.profileTitle}>My Profile</h1>
      <div className={styles.profileInfo}>
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.user_role}
        </p>
      </div>
      <Link to="/profile/edit" className={styles.editButton}>
        Edit Profile
      </Link>
    </div>
  );
};

export default Profile;
