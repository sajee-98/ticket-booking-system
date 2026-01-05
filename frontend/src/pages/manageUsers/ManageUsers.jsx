import PropTypes from 'prop-types';
import styles from './ManageUsers.module.css';

const ManageUsers = ({ users, onBan, onUnban, onDelete }) => {
  return (
    <div className={styles.manageUsersContainer}>
      <h1 className={styles.title}>Manage Users</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.usersTable}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" className={styles.noUsers}>
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.user_role}</td>
                  <td>{user.is_banned ? 'Banned' : 'Active'}</td>
                  <td>
                    {user.is_banned ? (
                      <button
                        className={styles.unbanButton}
                        onClick={() => onUnban(user.id)}
                      >
                        Unban
                      </button>
                    ) : (
                      <button
                        className={styles.banButton}
                        onClick={() => onBan(user.id)}
                      >
                        Ban
                      </button>
                    )}
                    <button
                      className={styles.deleteButton}
                      onClick={() => onDelete(user.id)}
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
    </div>
  );
};

ManageUsers.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      username: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      user_role: PropTypes.string.isRequired,
      is_banned: PropTypes.bool.isRequired,
    })
  ).isRequired,
  onBan: PropTypes.func.isRequired,
  onUnban: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ManageUsers;
