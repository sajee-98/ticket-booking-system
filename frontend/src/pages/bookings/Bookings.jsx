import { useEffect, useState } from 'react';
import styles from './Bookings.module.css';
import { Link, useNavigate } from 'react-router-dom';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/booking/get', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setBookings(data.bookings || []))
      .catch(() => setError('Failed to load bookings'));
  }, []);

  useEffect(() => {
    // Fetch event details for each booking, if not already fetched
    const fetchEvents = async () => {
      const uniqueEventIds = [
        ...new Set(bookings.map((b) => b.event_id)),
      ].filter((id) => id && !events[id]);
      for (const eventId of uniqueEventIds) {
        try {
          const res = await fetch(`/api/events/get/${eventId}`);
          const data = await res.json();
          if (data.event) {
            setEvents((prev) => ({ ...prev, [eventId]: data.event }));
          }
        } catch {
          // Optionally handle event fetch error
        }
      }
    };
    if (bookings.length > 0) fetchEvents();
    // eslint-disable-next-line
  }, [bookings]);

  return (
    <div className={styles.bookingsContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>My Bookings</h1>
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles.bookingsList}>
        {bookings.length === 0 ? (
          <p className={styles.noBookings}>No bookings found.</p>
        ) : (
          bookings.map((booking) => {
            const event = events[booking.event_id];
            return (
              <div key={booking.id} className={styles.bookingCard}>
                <h2 className={styles.eventName}>
                  {event ? event.event_name : 'Loading event...'}
                </h2>
                <p className={styles.bookingDate}>
                  Booked: {new Date(booking.created_at).toLocaleString()}
                </p>
                <p className={styles.tickets}>
                  Tickets: {booking.ticket_count}
                </p>
                <p className={styles.status}>Status: {booking.status}</p>
                <Link
                  to={`/booking/${booking.id}`}
                  className={styles.detailsButton}
                >
                  View Details
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Bookings;
