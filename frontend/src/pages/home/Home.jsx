import PropTypes from 'prop-types';
import styles from './Home.module.css';
import { Link, useNavigate } from 'react-router-dom';
import SignoutButton from '../../components/signoutButton/SignoutButton';
import { useAuth } from '../../context/hooks/useAuth';

const Home = ({ welcomeMessage }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className={styles.homeContainer}>
      <SignoutButton />
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Welcome to Ticket Booking System</h1>
      <p className={styles.message}>{welcomeMessage}</p>
      <div className={styles.buttonGroup}>
        <Link to="/events" className={styles.button}>
          View Events
        </Link>
        <Link to="/bookings" className={styles.button}>
          My Bookings
        </Link>
        <Link to="/profile" className={styles.button}>
          My Profile
        </Link>
        {/* Event Management */}
        {(user?.user_role === 'event_manager' ||
          user?.user_role === 'admin' ||
          user?.user_role === 'super_admin') && (
          <>
            <Link to="/events/create" className={styles.button}>
              Create Event
            </Link>
            <Link to="/manage/events" className={styles.button}>
              Manage Events
            </Link>
          </>
        )}
        {/* Promos Management */}
        {(user?.user_role === 'event_manager' ||
          user?.user_role === 'admin' ||
          user?.user_role === 'super_admin') && (
          <>
            <Link to="/promos" className={styles.button}>
              Promos
            </Link>
            <Link to="/promos/create" className={styles.button}>
              Create Promos
            </Link>
          </>
        )}
        {/* Admin Only */}
        {(user?.user_role === 'admin' || user?.user_role === 'super_admin') && (
          <>
            <Link to="/manage/users" className={styles.button}>
              Manage Users
            </Link>
            <Link to="/admin" className={styles.button}>
              Admin Dashboard
            </Link>
          </>
        )}
        {/* Event Manager, Admin, Super Admin */}
        {(user?.user_role === 'event_manager' ||
          user?.user_role === 'admin' ||
          user?.user_role === 'super_admin') && (
          <Link to="/manage/bookings" className={styles.button}>
            Manage Bookings
          </Link>
        )}
      </div>
    </div>
  );
};

Home.propTypes = {
  welcomeMessage: PropTypes.string,
};

export default Home;
