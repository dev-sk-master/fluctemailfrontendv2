import { Navigate, Outlet } from 'react-router-dom';



import Loader from '../Loader';

const ProtectedRoute = () => {
  const { data: user, isLoading, isFetching } = {
    data: { id: 1 },
    isLoading: false,
    isFetching: false
  };

  if (isLoading) {
    return <Loader />;
  }

  if (user?.id) {
    return <Outlet />;
  }

  if (!isFetching) {
    return <Navigate to={"/login"} />;
  }
};

export default ProtectedRoute;
