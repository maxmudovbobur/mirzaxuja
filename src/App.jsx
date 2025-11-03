import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from "./utils/CartContext";
import { AppProvider } from "./utils/AppContext";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";

// Pages
import Home from "./components/Home";
import Contact from "./components/Contact";
import Products from "./components/Products";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import About from "./components/About";

function App() {
  return (
    <AppProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Header />
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/category/:slug" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </main>
            <Footer />
            <CartSidebar />
          </div>
        </Router>
      </CartProvider>
    </AppProvider>
  );
}

export default App;