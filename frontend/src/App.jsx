import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CollectionPage from './pages/CollectionPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import PolicyPage from './pages/PolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import TrackOrderPage from './pages/TrackOrderPage';

const PRIVACY_SECTIONS = [
  {
    heading: 'Information We Collect',
    body: 'When you place an order or submit a contact inquiry, we collect your name, mobile number, email address, and delivery address solely to fulfill your bakery order in Vellore.',
  },
  {
    heading: 'How We Use Your Data',
    body: 'Your details are used to confirm your order, coordinate doorstep delivery, and respond to your inquiries. We never sell or rent your personal information to third parties.',
  },
];

const TERMS_SECTIONS = [
  {
    heading: 'Orders & Availability',
    body: 'All cakes and sweets are freshly prepared to order. Delivery slots are subject to availability in Vellore and surrounding areas.',
  },
  {
    heading: 'Pricing',
    body: 'All prices are listed in Indian Rupees (INR). Final order totals are calculated and verified by our server at checkout.',
  },
];

const SHIPPING_SECTIONS = [
  {
    heading: 'Delivery Coverage',
    body: 'We currently deliver across Vellore, Katpadi, Gandhi Nagar, and nearby neighborhoods between 10:00 AM and 9:00 PM.',
  },
  {
    heading: 'Delivery Charges',
    body: 'Orders of ₹1,000 and above qualify for free delivery. A nominal ₹50 delivery fee applies to orders below ₹1,000.',
  },
];

const REFUND_SECTIONS = [
  {
    heading: 'Order Cancellations',
    body: 'Standard cake and sweet orders may be cancelled up to 4 hours before the scheduled delivery slot. Custom and wedding cakes require 24 hours notice.',
  },
  {
    heading: 'Quality Guarantee',
    body: 'If your order arrives damaged or incorrect, please contact us within 2 hours of delivery with your Order ID for a prompt replacement or resolution.',
  },
];

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/cakes"
              element={
                <CollectionPage
                  category="Cakes"
                  title="Cakes Collection"
                  subtitle="Velvety truffles, classic forest cakes, and bespoke celebration centerpieces."
                />
              }
            />
            <Route
              path="/sweets"
              element={
                <CollectionPage
                  category="Sweets"
                  title="Sweets Collection"
                  subtitle="Authentic South Indian pure-ghee sweets and festive delicacies."
                />
              }
            />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route
              path="/privacy-policy"
              element={
                <PolicyPage
                  title="Privacy Policy"
                  updatedAt="December 2026"
                  sections={PRIVACY_SECTIONS}
                />
              }
            />
            <Route
              path="/terms"
              element={
                <PolicyPage
                  title="Terms & Conditions"
                  updatedAt="December 2026"
                  sections={TERMS_SECTIONS}
                />
              }
            />
            <Route
              path="/shipping-policy"
              element={
                <PolicyPage
                  title="Shipping Policy"
                  updatedAt="December 2026"
                  sections={SHIPPING_SECTIONS}
                />
              }
            />
            <Route
              path="/cancellation-refund"
              element={
                <PolicyPage
                  title="Cancellation & Refund Policy"
                  updatedAt="December 2026"
                  sections={REFUND_SECTIONS}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
