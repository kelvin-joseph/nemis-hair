import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/layout/CartDrawer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BookingPage from "./pages/BookingPage";
import ShopPage from "./pages/ShopPage";
import AccountPage from "./pages/AccountPage";
import useAuthStore from "./store/useAuthStore";

export default function App() {
  const location = useLocation();
  const init = useAuthStore((s) => s.init);

  useEffect(() => { init(); }, [init]);

  return (
    <>
      <Header />
      <CartDrawer />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"          element={<HomePage />} />
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/register"  element={<RegisterPage />} />
          <Route path="/booking"   element={<BookingPage />} />
          <Route path="/shop"      element={<ShopPage />} />
          <Route path="/account"   element={<AccountPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
