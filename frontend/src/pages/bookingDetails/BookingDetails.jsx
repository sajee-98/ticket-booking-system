import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import styles from './BookingDetails.module.css';

const BookingDetails = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [event, setEvent] = useState(null);
  const [error, setError] = useState('');
  const printRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`/api/booking/get?id=${bookingId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.bookings)) {
          const found = data.bookings.find(
            (b) => String(b.id) === String(bookingId)
          );
          if (found) setBooking(found);
          else setError('Booking not found.');
        } else if (data.booking) {
          setBooking(data.booking);
        } else {
          setError(data.error || 'Booking not found.');
        }
      })
      .catch(() => setError('Failed to load booking.'));
  }, [bookingId]);

  useEffect(() => {
    if (booking && !booking.event_name && booking.event_id) {
      fetch(`/api/events/get/${booking.event_id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.event) setEvent(data.event);
        })
        .catch(() => {});
    }
  }, [booking]);

  if (error) {
    return (
      <div className={styles.notFound}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        {error}
      </div>
    );
  }
  if (!booking) {
    return (
      <div className={styles.loading}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        Loading...
      </div>
    );
  }

  const eventName =
    booking.event_name ||
    (event && event.event_name) ||
    booking.event_id ||
    'Unknown Event';

  // PDF download handler
  const handleDownloadPDF = async () => {
    const element = printRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a5',
    });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`booking-${booking.id}.pdf`);
  };

  return (
    <div className={styles.detailsContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div ref={printRef}>
        <h1 className={styles.title}>Booking Details</h1>
        <div className={styles.info}>
          <p>
            <strong>Booking ID:</strong> {booking.id}
          </p>
          <p>
            <strong>Event:</strong> {eventName}
          </p>
          <p>
            <strong>Tickets:</strong> {booking.ticket_count}
          </p>
          <p>
            <strong>Total Amount:</strong> ${booking.total_amount}
          </p>
          {booking.promo_code && (
            <p>
              <strong>Promo Code:</strong> {booking.promo_code}
            </p>
          )}
          <p>
            <strong>Status:</strong> {booking.status}
          </p>
          <p>
            <strong>Booked At:</strong>{' '}
            {new Date(booking.created_at).toLocaleString()}
          </p>
        </div>
      </div>
      <button onClick={handleDownloadPDF} className={styles.printButton}>
        Download as PDF
      </button>
      <Link to="/bookings" className={styles.secondaryButton}>
        Back to Bookings
      </Link>
    </div>
  );
};

export default BookingDetails;
