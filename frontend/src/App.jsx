import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Products from "./components/Products"
import Footer from "./components/Footer"

import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Collections from "./pages/Collections"
import Contact from "./pages/Contact"
import SignIn from "./pages/SignIn"
import SignUp from "./pages/SignUp"
import Admin from "./pages/Admin"
import CartPage from "./components/cart/CartPage"
import CheckoutPage from "./components/CheckoutPage"
import ProductDetail from "./pages/ProductDetail"
import MyAccount from "./pages/MyAccount"
import Notification from "./components/Notification"
import ThankYouPage from "./pages/ThankYouPage"
import OrderDetailsPage from "./pages/OrderDetailsPage"

function App() {
  return (
    <>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={
          <>
            <Navbar />
            <Notification />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
              <Route path="/order/:id" element={<OrderDetailsPage />} />
              <Route path="/account" element={<MyAccount />} />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>

            <Footer />
          </>
        } />
      </Routes>
    </>
  )
}

export default App
