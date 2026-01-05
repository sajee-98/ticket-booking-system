import PropTypes from 'prop-types';
import styles from './ManageBookings.module.css';

const ManageBookings = ({ bookings, onCancel }) => {
  return (
    <div className={styles.manageBookingsContainer}>
      <h1 className={styles.title}>Manage Bookings</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.bookingsTable}>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>User</th>
              <th>Event</th>
              <th>Tickets</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="6" className={styles.noBookings}>
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.username}</td>
                  <td>{booking.event_name}</td>
                  <td>{booking.ticket_count}</td>
                  <td>{booking.status}</td>
                  <td>
                    {booking.status === 'active' && (
                      <button
                        className={styles.cancelButton}
                        onClick={() => onCancel(booking.id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

ManageBookings.propTypes = {
  bookings: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      username: PropTypes.string.isRequired,
      event_name: PropTypes.string.isRequired,
      ticket_count: PropTypes.number.isRequired,
      status: PropTypes.string.isRequired,
    })
  ).isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ManageBookings;
