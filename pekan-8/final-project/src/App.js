import React, { useContext } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Loading from './components/Loading';
import Home from './pages/Home';
import Products from './pages/Products';
import CreateForm from './pages/CreateForm';
import Setting from './pages/Setting';
import UpdatePage from './pages/UpdatePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import { GlobalContext } from './context/GlobalContext';
import ProtectedRoute from './wrapper/ProtectedRoute';
import DetailPage from './pages/DetailPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/products',
    element: <Products />,
  },
  {
    path: '/product/:id',
    element: <DetailPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/setting',
        element: <Setting />,
      },
      {
        path: '/create',
        element: <CreateForm />,
      },
      {
        path: '/setting/:id',
        element: <UpdatePage />,
      },
    ],
  },

]);

function App() {

  const { loading, setLoading } = useContext(GlobalContext);


  return (
    <div>
      {loading && <Loading />}
      <RouterProvider router={router} />
    </div>
  );
}

export default App;