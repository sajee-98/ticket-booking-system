import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/hooks/useAuth';
import PropTypes from 'prop-types';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // or a loading spinner

  if (!user) {
    return <Navigate to="/signin" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
  roles: PropTypes.arrayOf(PropTypes.string),
};

export default PrivateRoute;
