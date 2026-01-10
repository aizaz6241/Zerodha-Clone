import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup';
import Product from './landing_page/products/productPage.js';
import Pricing from './landing_page/pricing/PricingPage.js';
import About from './landing_page/about/AboutPage.js';
import Support from './landing_page/support/SupportPage.js';
import Navbar from './landing_page/Navbar.js';
import Footer from './landing_page/Footer.js';


import { BrowserRouter, Routes, Route } from "react-router-dom"
import NotFound from './NotFound.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/products' element={<Product />} />
      <Route path='/pricing' element={<Pricing />} />
      <Route path='/about' element={<About />} />
      <Route path='/support' element={<Support />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
);
