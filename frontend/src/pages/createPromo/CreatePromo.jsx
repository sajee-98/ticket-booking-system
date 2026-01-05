import styles from './CreatePromo.module.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePromo = () => {
  const [form, setForm] = useState({
    event_id: '',
    promo_code: '',
    discount_percentage: '',
    start_date: '',
    end_date: '',
    available_user_roles: '',
    max_users: '',
    max_uses_per_user: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const newForm = {
      ...form,
      available_user_roles: form.available_user_roles
        .split(',')
        .map((r) => r.trim()),
    };
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/promos/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(newForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to create promo');
        return;
      }
      navigate('/promos');
    } catch (err) {
      console.error(err);
      setError('Failed to create promo');
    }
  };

  return (
    <div className={styles.createPromoContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Create Promo</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          name="event_id"
          placeholder="Event ID"
          value={form.event_id}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="promo_code"
          placeholder="Promo Code"
          value={form.promo_code}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="discount_percentage"
          type="number"
          min="0"
          max="100"
          placeholder="Discount (%)"
          value={form.discount_percentage}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="start_date"
          type="date"
          value={form.start_date}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="end_date"
          type="date"
          value={form.end_date}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="available_user_roles"
          placeholder="Available Roles (comma separated)"
          value={form.available_user_roles}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="max_users"
          type="number"
          min="1"
          placeholder="Max Uses"
          value={form.max_users}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="max_uses_per_user"
          type="number"
          min="1"
          placeholder="Max Uses Per User"
          value={form.max_uses_per_user}
          onChange={handleChange}
          required
        />
        <button className={styles.createButton} type="submit">
          Create Promo
        </button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
    </div>
  );
};

export default CreatePromo;
