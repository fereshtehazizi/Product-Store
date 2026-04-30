import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Toast from "./components/Toast";
import CartDrawer from "./components/CartDrawer";

import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
      <Toast />
    </BrowserRouter>
  );
}