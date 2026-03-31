import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Sidebar from "./components/Sidebar/Sidebar";
import Main from "./components/Main/Main";
import Products from "./components/Product/Products";
import ProductPage from "./components/Product/ProductPage";
import './index.css';
import productsData from './data/products.json';

import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  Outlet
} from 'react-router-dom';

const Root = () => {
  return (
    <div className='container'>
      <Header />
      <Sidebar />
      <Outlet />
      <Footer />
    </div>
  );
}

const router = createBrowserRouter(
  createRoutesFromElements(
      <Route path='/' element={ <Root /> } >
          <Route index element ={ <Main /> } />
          <Route path='products' element={<Products/>} />
          <Route path='products/:productId' loader={loader} element={<ProductPage />} />
      </Route> 
  )
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router} />
);

function loader({ params }){
  const product = productsData.filter(e => e.id === params.productId);
  return product[0];
}