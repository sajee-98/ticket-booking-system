import { useEffect, useState } from 'react';
import styles from './Events.module.css';
import { Link, useNavigate } from 'react-router-dom';
import SignoutButton from '../../components/signoutButton/SignoutButton';
import { useAuth } from '../../context/hooks/useAuth';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/events/get/all')
      .then((res) => res.json())
      .then((data) => setEvents(data.events || []))
      .catch(() => setError('Failed to load events'));
  }, []);

  return (
    <div className={styles.eventsContainer}>
      <SignoutButton />
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Events</h1>
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles.eventsList}>
        {events.length === 0 ? (
          <p className={styles.noEvents}>No events found.</p>
        ) : (
          events.map((event) => (
            <div key={event.event_id} className={styles.eventCard}>
              <h2 className={styles.eventName}>{event.event_name}</h2>
              <p className={styles.eventDate}>
                {new Date(event.event_date).toLocaleString()}
              </p>
              <p className={styles.eventLocation}>{event.location}</p>
              <Link
                to={`/event/${event.event_id}`}
                className={styles.detailsButton}
              >
                View Details
              </Link>
            </div>
          ))
        )}
      </div>
      {(user?.user_role === 'event_manager' ||
        user?.user_role === 'admin' ||
        user?.user_role === 'super_admin') && (
        <Link to="/events/create" className={styles.createButton}>
          + Create Event
        </Link>
      )}
    </div>
  );
};

export default Events;
