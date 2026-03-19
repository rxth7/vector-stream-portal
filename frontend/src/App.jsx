import { Routes, Route } from 'react-router-dom';
import Cart from './pages/Cart';
import OrderCheckout from './pages/OrderCheckout';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import OrderHistory from './pages/OrderHistory';
import Orders from './pages/Orders';
import Payment from './pages/Payment';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Register from './pages/Register';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import Wishlist from './pages/Wishlist';

function App() {
  return (
      <Routes>
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<OrderCheckout />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
  );
}

export default App;
