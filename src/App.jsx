import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from './Pages/AppLayout';
import { Registration } from './Components/Registration';
import { Login } from './Components/Login';
import { TechProducts } from './Components/TechProducts';
import { HomeAppliances } from './Components/HomeAppliances';
import { Woman } from './Components/Woman';
import { Children } from './Components/Children';
import { Men } from './Components/Men';
import { ErrorPage } from './Pages/ErrorPage';
import { Home } from './Components/Home';
import { Bookmark } from './Components/Bookmark';
import { AddToCart } from './Components/AddToCart';
import { ProductDetails } from './Pages/ProductDetails';
import { ForgotPassword } from './Components/ForgotPassword';
import ProtectedRoute from './Pages/ProtectedRoute';
import { AuthProvider } from './Pages/AuthContext.jsx';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  <ToastContainer position="top-center" autoClose={2000} />

  const browser = createBrowserRouter(
    [
      {
        path: "/",
        element: <AppLayout />,
        errorElement: <ErrorPage />,

        children: [
          {
            path: "/",
            element: <Home />,
          },
          {
            path: "/registration",
            element: <Registration />,
          },
          {
            path: "/login",
            element: <Login />,
          },
          {
            path: "/registration/login",
            element: <Login />,
          },
          {
            path: "/forgot-password",
            element: <ForgotPassword />,
          },
          {
            path: "/tech-products",
            element: <TechProducts />,
          },
          // dynamic - route
          {
            path: "/tech-products/:id",
            element: <ProductDetails />,
          },
          {
            path: "/home-appliances",
            element: <HomeAppliances />,
          },
          // dynamic - route
          {
            path: "/home-appliances/:id",
            element: <ProductDetails />,
          },
          {
            path: "/woman",
            element: <Woman />,
          },
          // dynamic - route
          {
            path: "/woman/:id",
            element: <ProductDetails />,
          },

          {
            path: "/children",
            element: <Children />,
          },

          // dynamic- route 
          {
            path: "/children/:id",
            element: <ProductDetails />,
          },

          {
            path: "/men",
            element: <Men />,
          },
          // dynamic - route
          {
            path: "/men/:id",
            element: <ProductDetails />,
          },
          // *-*-*-*-*-
          {
            path: "/add-to-cart",
            element: <AddToCart />,
          },
          {
            path: "/bookmark",
            element: <Bookmark />,
          },
           {
          path: "/add-to-cart",
          element: (
            <ProtectedRoute>
              <AddToCart />
            </ProtectedRoute>
          ),
        },
        {
          path: "/bookmark",
          element: (
            <ProtectedRoute>
              <Bookmark />
            </ProtectedRoute>
          ),
        }
        ]
      }
    ]

  )

  return (
    <>

      <RouterProvider router={browser} />

    </>
  )
}

export default App
