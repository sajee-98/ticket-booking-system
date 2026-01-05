import styles from './AdminDashboard.module.css';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.dashboardContainer}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1 className={styles.title}>Admin Dashboard</h1>
      <div className={styles.links}>
        <Link to="/manage/users" className={styles.linkCard}>
          Manage Users
        </Link>
        <Link to="/manage/events" className={styles.linkCard}>
          Manage Events
        </Link>
        <Link to="/manage/bookings" className={styles.linkCard}>
          Manage Bookings
        </Link>
        <Link to="/promos" className={styles.linkCard}>
          Manage Promos
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
