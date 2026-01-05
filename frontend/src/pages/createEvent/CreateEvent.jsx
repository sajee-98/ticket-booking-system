import { useState } from 'react';
import styles from './CreateEvent.module.css';
import { useNavigate } from 'react-router-dom';

const CreateEvent = () => {
  const [form, setForm] = useState({
    event_name: '',
    event_date: '',
    location: '',
    description: '',
    ticket_count: '',
    ticket_price: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/events/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to create event');
        return;
      }
      navigate('/events');
    } catch {
      setError('Network error');
    }
  };

  return (
    <div className={styles.createEventContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Create Event</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          name="event_name"
          placeholder="Event Name"
          value={form.event_name}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="event_date"
          type="datetime-local"
          value={form.event_date}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <textarea
          className={styles.textarea}
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <input
          className={styles.input}
          name="ticket_count"
          type="number"
          min="1"
          placeholder="Ticket Count"
          value={form.ticket_count}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          name="ticket_price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Ticket Price"
          value={form.ticket_price}
          onChange={handleChange}
          required
        />
        <button className={styles.createButton} type="submit">
          Create
        </button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
    </div>
  );
};

export default CreateEvent;
