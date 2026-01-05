import PropTypes from 'prop-types';
import styles from './ManageEvents.module.css';
import { Link } from 'react-router-dom';

const ManageEvents = ({ events, onDelete }) => {
  return (
    <div className={styles.manageEventsContainer}>
      <h1 className={styles.title}>Manage Events</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.eventsTable}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Tickets</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan="5" className={styles.noEvents}>
                  No events found.
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.event_id}>
                  <td>{event.event_name}</td>
                  <td>{new Date(event.event_date).toLocaleString()}</td>
                  <td>{event.location}</td>
                  <td>{event.ticket_count}</td>
                  <td>
                    <Link
                      to={`/event/${event.event_id}/edit`}
                      className={styles.editButton}
                    >
                      Edit
                    </Link>
                    <button
                      className={styles.deleteButton}
                      onClick={() => onDelete(event.event_id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Link to="/events/create" className={styles.createButton}>
        + Create Event
      </Link>
    </div>
  );
};

ManageEvents.propTypes = {
  events: PropTypes.arrayOf(
    PropTypes.shape({
      event_id: PropTypes.string.isRequired,
      event_name: PropTypes.string.isRequired,
      event_date: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      ticket_count: PropTypes.number.isRequired,
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ManageEvents;
