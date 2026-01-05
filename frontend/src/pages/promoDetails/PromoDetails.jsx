import styles from './PromoDetails.module.css';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const PromoDetails = () => {
  const [promo, setPromo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { promoCode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPromo = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/promos/get/${promoCode}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        if (res.status === 404) {
          setError('Promo code not found');
          setPromo(null);
        } else if (!res.ok) {
          throw new Error('Failed to fetch promo');
        } else {
          const data = await res.json();
          setPromo(data.promo || data); // Adjust based on your API response
        }
      } catch (err) {
        setError(err.message || 'Error loading promo');
        setPromo(null);
      } finally {
        setLoading(false);
      }
    };
    fetchPromo();
  }, [promoCode]);

  const roles = Array.isArray(promo?.available_user_roles)
    ? promo.available_user_roles
    : typeof promo?.available_user_roles === 'string'
      ? promo.available_user_roles.split(',').map((r) => r.trim())
      : [];

  if (loading) {
    return (
      <div className={styles.detailsContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.detailsContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <p className={styles.error}>{error}</p>
      </div>
    );
  }

  if (!promo) {
    return (
      <div className={styles.detailsContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <p>No promo details available.</p>
      </div>
    );
  }

  return (
    <div className={styles.detailsContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Promo Code Details</h1>
      <div className={styles.info}>
        <p>
          <strong>Code:</strong> {promo.promo_code}
        </p>
        <p>
          <strong>Discount:</strong> {promo.discount_percentage}%
        </p>
        <p>
          <strong>Valid From:</strong>{' '}
          {promo.start_date
            ? new Date(promo.start_date).toLocaleDateString()
            : '-'}
        </p>
        <p>
          <strong>Valid To:</strong>{' '}
          {promo.end_date ? new Date(promo.end_date).toLocaleDateString() : '-'}
        </p>
        <p>
          <strong>Available Roles:</strong>{' '}
          {roles.length > 0 ? roles.join(', ') : '-'}
        </p>
        <p>
          <strong>Max Uses:</strong> {promo.max_users}
        </p>
        <p>
          <strong>Max Uses Per User:</strong> {promo.max_uses_per_user}
        </p>
      </div>
      <Link to="/promos" className={styles.secondaryButton}>
        Back to Promos
      </Link>
    </div>
  );
};

export default PromoDetails;
