import { useNavigate } from 'react-router-dom';
import styles from './SignoutButton.module.css';

const SignoutButton = () => {
  const navigate = useNavigate();

  const handleSignout = () => {
    localStorage.removeItem('token'); // Remove token from local storage
    sessionStorage.removeItem('user'); // Remove user data from session storage
    localStorage.clear(); // Clear all local storage
    sessionStorage.clear(); // Clear all session storage
    navigate('/signin');
  };

  const handleSignin = () => {
    navigate('/signin');
  };

  const isSignedIn = !!localStorage.getItem('token');

  return isSignedIn ? (
    <div className={styles.signoutButton} onClick={handleSignout}>
      Signout
    </div>
  ) : (
    <div className={styles.signinButton} onClick={handleSignin}>
      Signin
    </div>
  );
};

export default SignoutButton;
