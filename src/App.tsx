import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartSidebar } from './components/cart/CartSidebar';
import { Toaster } from './components/ui/sonner';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Checkout } from './pages/Checkout';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { PcbFabrication } from './pages/services/PcbFabrication';
import { FlexPcb } from './pages/services/FlexPcb';
import { PowerStencils } from './pages/services/PowerStencils';
import { ComponentSourcing } from './pages/services/ComponentSourcing';
import { PcbLayout } from './pages/services/PcbLayout';
import { Account } from './pages/account/Account';
import { Profile } from './pages/account/Profile';
import { Addresses } from './pages/account/Addresses';
import { Orders } from './pages/account/Orders';
import { Transactions } from './pages/account/Transactions';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
}

export default function App() {
  // Handle hash navigation for smooth scrolling
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    // Handle initial load with hash
    handleHashChange();

    // Handle hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex min-h-screen flex-col w-full overflow-x-hidden">
          <ScrollToTop />
          <ScrollToTop />
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/register" element={<Register />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/services/pcb-fabrication" element={<PcbFabrication />} />
              <Route path="/services/flex-pcb" element={<FlexPcb />} />
              <Route path="/services/power-stencils" element={<PowerStencils />} />
              <Route path="/services/component-sourcing" element={<ComponentSourcing />} />
              <Route path="/services/pcb-layout" element={<PcbLayout />} />
              <Route path="/account" element={<Account />} />
              <Route path="/account/profile" element={<Profile />} />
              <Route path="/account/addresses" element={<Addresses />} />
              <Route path="/account/orders" element={<Orders />} />
              <Route path="/account/transactions" element={<Transactions />} />
              {/* Additional routes will be added here */}
            </Routes>
          </main>
          <Footer />
          <CartSidebar />
          <Toaster />
        </div>
      </Router>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}