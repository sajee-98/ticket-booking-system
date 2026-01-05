import PropTypes from 'prop-types';
import styles from './ProfileSettings.module.css';

const ProfileSettings = ({ settings, onChange, onSave, error }) => {
  return (
    <div className={styles.settingsContainer}>
      <h1 className={styles.title}>Profile Settings</h1>
      <form className={styles.form} onSubmit={onSave}>
        <fieldset className={styles.section}>
          <legend className={styles.sectionTitle}>Notifications</legend>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="email_notifications"
              checked={settings.email_notifications}
              onChange={onChange}
              className={styles.checkbox}
            />
            Email Notifications
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="push_notifications"
              checked={settings.push_notifications}
              onChange={onChange}
              className={styles.checkbox}
            />
            Push Notifications
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="sms_notifications"
              checked={settings.sms_notifications}
              onChange={onChange}
              className={styles.checkbox}
            />
            SMS Notifications
          </label>
        </fieldset>

        <fieldset className={styles.section}>
          <legend className={styles.sectionTitle}>
            Promotional Preferences
          </legend>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="promotional_emails"
              checked={settings.promotional_emails}
              onChange={onChange}
              className={styles.checkbox}
            />
            Promotional Emails
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="promotional_push_notifications"
              checked={settings.promotional_push_notifications}
              onChange={onChange}
              className={styles.checkbox}
            />
            Promotional Push Notifications
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="promotional_sms"
              checked={settings.promotional_sms}
              onChange={onChange}
              className={styles.checkbox}
            />
            Promotional SMS
          </label>
        </fieldset>

        <fieldset className={styles.section}>
          <legend className={styles.sectionTitle}>Privacy</legend>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="is_profile_public"
              checked={settings.is_profile_public}
              onChange={onChange}
              className={styles.checkbox}
            />
            Make my profile public
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="is_email_public"
              checked={settings.is_email_public}
              onChange={onChange}
              className={styles.checkbox}
            />
            Show my email publicly
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="is_phone_public"
              checked={settings.is_phone_public}
              onChange={onChange}
              className={styles.checkbox}
            />
            Show my phone number publicly
          </label>
        </fieldset>

        <fieldset className={styles.section}>
          <legend className={styles.sectionTitle}>Display</legend>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="dark_mode"
              checked={settings.dark_mode}
              onChange={onChange}
              className={styles.checkbox}
            />
            Dark Mode
          </label>
        </fieldset>

        <button className={styles.saveButton} type="submit">
          Save Settings
        </button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
    </div>
  );
};

ProfileSettings.propTypes = {
  settings: PropTypes.shape({
    email_notifications: PropTypes.bool.isRequired,
    push_notifications: PropTypes.bool.isRequired,
    sms_notifications: PropTypes.bool.isRequired,
    promotional_emails: PropTypes.bool.isRequired,
    promotional_push_notifications: PropTypes.bool.isRequired,
    promotional_sms: PropTypes.bool.isRequired,
    is_profile_public: PropTypes.bool.isRequired,
    is_email_public: PropTypes.bool.isRequired,
    is_phone_public: PropTypes.bool.isRequired,
    dark_mode: PropTypes.bool.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  error: PropTypes.string,
};

export default ProfileSettings;
