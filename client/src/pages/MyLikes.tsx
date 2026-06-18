import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const MyLikes = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/profile/${user._id}`} replace />;
};

export default MyLikes;
