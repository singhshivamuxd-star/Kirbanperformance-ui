import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { AppShell } from './components/layout/AppShell';
import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { VehicleSelector } from './pages/VehicleSelector';
import { ProductListing } from './pages/ProductListing';
import { ProductDetails } from './pages/ProductDetails';
import { Search } from './pages/Search';
import { Wishlist } from './pages/Wishlist';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { CustomerGallery } from './pages/CustomerGallery';
import { InnerCircle } from './pages/InnerCircle';
import { ArticleDetails } from './pages/ArticleDetails';
import { CustomerSupport } from './pages/CustomerSupport';
import { About } from './pages/About';
import { Profile } from './pages/Profile';

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <CartProvider>
          <WishlistProvider>
            <AppShell>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/vehicle-selector" element={<VehicleSelector />} />
                <Route path="/products" element={<ProductListing />} />
                <Route path="/product/:slug" element={<ProductDetails />} />
                <Route path="/search" element={<Search />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/gallery" element={<CustomerGallery />} />
                <Route path="/inner-circle" element={<InnerCircle />} />
                <Route path="/inner-circle/:slug" element={<ArticleDetails />} />
                <Route path="/support" element={<CustomerSupport />} />
                <Route path="/about" element={<About />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppShell>
          </WishlistProvider>
        </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
