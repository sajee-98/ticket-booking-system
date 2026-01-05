import styles from './Promos.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Promos = () => {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPromos = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/promos/get/all', {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        if (!res.ok) throw new Error('Failed to fetch promos');
        const data = await res.json();
        setPromos(data.promos || []);
      } catch (err) {
        setError(err.message || 'Error loading promos');
      } finally {
        setLoading(false);
      }
    };
    fetchPromos();
  }, []);

  return (
    <div className={styles.promosContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Promotional Codes</h1>
      <div className={styles.promosList}>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <div className={styles.errorBox}>{error}</div>
        ) : promos.length === 0 ? (
          <p className={styles.noPromos}>No promo codes found.</p>
        ) : (
          promos.map((promo) => (
            <div key={promo.promo_code} className={styles.promoCard}>
              <h2 className={styles.promoCode}>{promo.promo_code}</h2>
              <p className={styles.discount}>
                Discount: {promo.discount_percentage}%
              </p>
              <p className={styles.validity}>
                Valid: {new Date(promo.start_date).toLocaleDateString()} -{' '}
                {new Date(promo.end_date).toLocaleDateString()}
              </p>
              <Link
                to={`/promo/${promo.promo_code}`}
                className={styles.detailsButton}
              >
                Details
              </Link>
            </div>
          ))
        )}
      </div>
      <Link to="/promos/create" className={styles.createButton}>
        + Create Promo
      </Link>
    </div>
  );
};

export default Promos;
