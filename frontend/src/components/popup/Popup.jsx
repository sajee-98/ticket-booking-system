import styles from './Popup.module.css';
import PropTypes from 'prop-types';

const Popup = ({ popupTitle, popupContent, popupButtonText }) => {
  return (
    <div className={styles.popupContainer}>
      <div className={styles.popupContent}>
        <h2 className={styles.popupTitle}>{popupTitle}</h2>
        <p className={styles.popupMessage}>{popupContent}</p>
        <button className={styles.popupButton}>{popupButtonText}</button>
      </div>
    </div>
  );
};

Popup.propTypes = {
  popupTitle: PropTypes.string.isRequired,
  popupContent: PropTypes.string.isRequired,
  popupButtonText: PropTypes.string.isRequired,
};

export default Popup;
