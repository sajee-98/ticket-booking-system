import styles from './EditPromo.module.css';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const EditPromo = () => {
  const { promoCode } = useParams();
  const [promo, setPromo] = useState(null);
  const [form, setForm] = useState({
    discount_percentage: 0,
    start_date: '',
    end_date: '',
    available_user_roles: '',
    max_users: 0,
    max_uses_per_user: 0,
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch promo details
  useEffect(() => {
    const fetchPromo = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/api/promos/get/${promoCode}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch promo details');
        }
        const data = await response.json();
        const promoData = data.promo || data;
        setPromo(promoData);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchPromo();
  }, [promoCode]);

  // Update form state when promo loads
  useEffect(() => {
    if (promo) {
      setForm({
        discount_percentage: promo.discount_percentage,
        start_date: promo.start_date ? promo.start_date.slice(0, 10) : '',
        end_date: promo.end_date ? promo.end_date.slice(0, 10) : '',
        available_user_roles: Array.isArray(promo.available_user_roles)
          ? promo.available_user_roles.join(', ')
          : promo.available_user_roles || '',
        max_users: promo.max_users,
        max_uses_per_user: promo.max_uses_per_user,
      });
    }
  }, [promo]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const token = localStorage.getItem('token');
    const updatedForm = {
      promo_code: promoCode,
      discount_percentage: Number(form.discount_percentage),
      start_date: form.start_date,
      end_date: form.end_date,
      available_user_roles: form.available_user_roles
        .split(',')
        .map((r) => r.trim()),
      max_users: Number(form.max_users),
      max_uses_per_user: Number(form.max_uses_per_user),
    };
    try {
      const response = await fetch(`/api/promos/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedForm),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to update promo');
      }
      navigate(`/promo/${promoCode}`);
    } catch (err) {
      setError(err.message);
    }
  };

  if (error)
    return (
      <div className={styles.errorContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className={styles.error}>{error}</div>
      </div>
    );

  if (!promo)
    return (
      <div className={styles.loadingContainer}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className={styles.loading}>Loading...</div>
      </div>
    );

  return (
    <div className={styles.editPromoContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Edit Promo</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Discount (%):
          <input
            className={styles.input}
            name="discount_percentage"
            type="number"
            min="0"
            max="100"
            value={form.discount_percentage}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Start Date:
          <input
            className={styles.input}
            name="start_date"
            type="date"
            value={form.start_date}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          End Date:
          <input
            className={styles.input}
            name="end_date"
            type="date"
            value={form.end_date}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Available Roles (comma separated):
          <input
            className={styles.input}
            name="available_user_roles"
            placeholder="e.g. student, guest, admin"
            value={form.available_user_roles}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Max Uses:
          <input
            className={styles.input}
            name="max_users"
            type="number"
            min="1"
            value={form.max_users}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Max Uses Per User:
          <input
            className={styles.input}
            name="max_uses_per_user"
            type="number"
            min="1"
            value={form.max_uses_per_user}
            onChange={handleChange}
            required
          />
        </label>
        <button className={styles.saveButton} type="submit">
          Save Changes
        </button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
    </div>
  );
};

export default EditPromo;
