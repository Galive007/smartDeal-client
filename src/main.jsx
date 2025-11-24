import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from './Layout/RootLayout.jsx';
import Home from './Components/Home/Home.jsx';
import AllProducts from './Components/AllProducts/AllProducts.jsx';
// import AuthProvider from './Contexts/AuthProvider.jsx';
import Register from './Components/Register/Register.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import Login from './Components/Login/Login.jsx';
import { ToastContainer } from 'react-toastify';
import MyProducts from './Components/MyProducts/MyProducts.jsx';
import MyBids from './Components/MyBids/MyBids.jsx';
import PrivateRoute from './Contexts/PrivateRoute.jsx';
import ProductsDetails from './Components/ProductsDetails/ProductsDetails.jsx';
import { HashLoader } from 'react-spinners';
import MyContainer from './Components/MyContainer/MyContainer.jsx';
import CreateAProduct from './Components/CreateAProduct/CreateAProduct.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    // element: <div>Hello World</div>,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'allProducts',
        Component: AllProducts
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'myProducts',
        element: <PrivateRoute>
          <MyProducts></MyProducts>
        </PrivateRoute>
      },
      {
        path: 'myBids',
        element: <PrivateRoute>
          <MyBids></MyBids>
        </PrivateRoute>
      },
      {
        path:'productsDettails/:id',
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
        element:<PrivateRoute>
          <ProductsDetails></ProductsDetails>
        </PrivateRoute>,
        hydrateFallbackElement:<MyContainer><HashLoader /></MyContainer>
      },
      {
        path:'createAProduct',
        element:<PrivateRoute>
          <CreateAProduct></CreateAProduct>
        </PrivateRoute>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </AuthProvider>
    {/* <RouterProvider router={router} /> */}
  </StrictMode>,
)
