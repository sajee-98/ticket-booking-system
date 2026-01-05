import PropTypes from 'prop-types';
import styles from './Error.module.css';
import { Link } from 'react-router-dom';

const ErrorPage = ({
  errorCode,
  errorTitle,
  errorDescription,
  backLocation = '/',
  backLocationTitle = 'Go to Home',
}) => {
  return (
    <div className={styles.errorContainer}>
      {errorCode && <h1 className={styles.errorCode}>{errorCode}</h1>}
      {errorTitle && <h2 className={styles.errorTitle}>{errorTitle}</h2>}
      {errorDescription && (
        <p className={styles.errorDescription}>{errorDescription}</p>
      )}
      <Link to={backLocation} className={styles.homeButton}>
        {backLocationTitle}
      </Link>
    </div>
  );
};

ErrorPage.propTypes = {
  errorCode: PropTypes.string,
  errorTitle: PropTypes.string,
  errorDescription: PropTypes.string,
  backLocation: PropTypes.string,
  backLocationTitle: PropTypes.string,
};

export default ErrorPage;
