import styles from './EditEvent.module.css';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toDatetimeLocal } from '../../utils/toDatetimeLocal';

const EditEvent = () => {
  const { eventId } = useParams();
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    event_name: '',
    event_date: '',
    location: '',
    description: '',
    tickets_left: '',
    tickets_to_add: '',
    ticket_price: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`/api/events/get/${eventId}`);
        const data = await res.json();
        if (data && data.event) {
          setForm({
            event_name: data.event.event_name || '',
            event_date: toDatetimeLocal(data.event.event_date) || '',
            location: data.event.location || '',
            description: data.event.description || '',
            tickets_left: data.event.tickets_left || '',
            tickets_to_add: '',
            ticket_price: data.event.ticket_price || '',
          });
        } else {
          setError('Event not found');
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load event');
      }
    };
    fetchEvent();
  }, [eventId]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/events/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ event_id: eventId, ...form }),
      });

      const data = await res.json();

      if (res.status === 403) {
        setError(data.error || 'You are not authorized to update this event.');
        return;
      } else if (!res.ok) {
        setError(data.error || 'Failed to update event.');
        return;
      }

      navigate(`/event/${eventId}`);
    } catch (err) {
      console.error(err);
      setError('Failed to update event.');
    }
  };

  return (
    <div className={styles.editEventContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Edit Event</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="event_name">
          Event Name
        </label>
        <input
          className={styles.input}
          id="event_name"
          name="event_name"
          placeholder="Event Name"
          value={form.event_name}
          onChange={handleChange}
          required
        />

        <label className={styles.label} htmlFor="event_date">
          Event Date & Time
        </label>
        <input
          className={styles.input}
          id="event_date"
          name="event_date"
          type="datetime-local"
          value={form.event_date}
          onChange={handleChange}
          required
        />

        <label className={styles.label} htmlFor="location">
          Location
        </label>
        <input
          className={styles.input}
          id="location"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <label className={styles.label} htmlFor="description">
          Description
        </label>
        <textarea
          className={styles.textarea}
          id="description"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <label className={styles.label} htmlFor="tickets_left">
          Tickets Left
        </label>
        <input
          className={styles.input}
          id="tickets_left"
          name="tickets_left"
          type="number"
          min="0"
          placeholder="Tickets Left"
          value={form.tickets_left}
          disabled
        />

        <label className={styles.label} htmlFor="tickets_to_add">
          Tickets to Add
        </label>
        <input
          className={styles.input}
          id="tickets_to_add"
          name="tickets_to_add"
          type="number"
          min="0"
          placeholder="Tickets to Add"
          value={form.tickets_to_add}
          onChange={handleChange}
        />

        <label className={styles.label} htmlFor="ticket_price">
          Ticket Price
        </label>
        <input
          className={styles.input}
          id="ticket_price"
          name="ticket_price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Ticket Price"
          value={form.ticket_price}
          onChange={handleChange}
          required
        />

        <button className={styles.saveButton} type="submit">
          Save Changes
        </button>
        {error && <div className={styles.errorBox}>{error}</div>}
      </form>
    </div>
  );
};

export default EditEvent;
