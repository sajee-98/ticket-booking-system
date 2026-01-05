import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import styles from './EventDetails.module.css';

const EventDetails = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState('');
  const [bookingCount, setBookingCount] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setError('');
    setEvent(null);
    fetch(`/api/events/get/${eventId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.event) setEvent(data.event);
        else setError(data.error || 'Event not found');
      })
      .catch(() => setError('Failed to load event'));
  }, [eventId]);

  const handleBook = async () => {
    setBookingMsg('');
    setIsBooking(true);
    const token = localStorage.getItem('token');
    if (!token) {
      setBookingMsg('You must be signed in to book.');
      setIsBooking(false);
      return;
    }
    try {
      const res = await fetch('/api/booking/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          event_id: event.event_id,
          ticket_count: bookingCount,
          promo_code: promoCode.trim() ? promoCode.trim() : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBookingMsg(data.error || 'Booking failed');
        setIsBooking(false);
        return;
      }
      setBookingMsg(
        data.booking && data.booking.total_amount
          ? `Booking successful! Total: $${data.booking.total_amount}`
          : 'Booking successful!'
      );
      setTimeout(() => navigate('/bookings'), 1200);
    } catch {
      setBookingMsg('Network error');
    }
    setIsBooking(false);
  };

  if (error)
    return (
      <div className={styles.notFound}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        {error}
      </div>
    );
  if (!event)
    return (
      <div className={styles.loading}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        Loading...
      </div>
    );

  return (
    <div className={styles.detailsContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>{event.event_name}</h1>
      <div className={styles.info}>
        <p>
          <strong>Date:</strong> {new Date(event.event_date).toLocaleString()}
        </p>
        <p>
          <strong>Location:</strong> {event.location}
        </p>
        <p>
          <strong>Description:</strong> {event.description}
        </p>
        <p>
          <strong>Tickets Available:</strong> {event.tickets_left}
        </p>
        <p>
          <strong>Price:</strong> ${event.ticket_price}
        </p>
      </div>
      <div className={styles.bookingSection}>
        <label>
          Tickets:
          <input
            name="bookingCount"
            type="number"
            min="1"
            max={event.tickets_left}
            value={bookingCount}
            onChange={(e) => setBookingCount(Number(e.target.value))}
            className={styles.ticketInput}
          />
        </label>
        <label>
          Promo Code:
          <input
            name="promoCode"
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            className={styles.promoInput}
            placeholder="Enter promo code"
          />
        </label>
        <button
          className={styles.bookButton}
          onClick={handleBook}
          disabled={isBooking}
        >
          {isBooking ? 'Booking...' : 'Book Tickets'}
        </button>
        {bookingMsg && <div className={styles.bookingMsg}>{bookingMsg}</div>}
      </div>
      <div className={styles.actionLinks}>
        <Link to="/events" className={styles.secondaryButton}>
          Back to Events
        </Link>
        <Link to={`/event/${eventId}/edit`} className={styles.editEventButton}>
          Edit Event
        </Link>
      </div>
    </div>
  );
};

export default EventDetails;
