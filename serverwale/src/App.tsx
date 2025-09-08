import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/admin/AdminLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Policies from './pages/Policies';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminProductsEdit from './pages/admin/ProductsEdit';
import AdminCategories from './pages/admin/Categories';
import AdminMedia from './pages/admin/Media';
import AdminCustomers from './pages/admin/Customers';
import AdminSales from './pages/admin/Sales';
import AdminBlog from './pages/admin/Blog';
import AdminTestimonials from './pages/admin/Testimonials';
import AdminFAQs from './pages/admin/FAQs';
import AdminPolicies from './pages/admin/Policies';
import AdminInquiries from './pages/admin/Inquiries';
import AdminInquiryDetail from './pages/admin/InquiryDetail';
import AdminLogin from './pages/admin/Login';
import CartProvider from './context/CartContext';
import AdminProvider from './context/AdminContext';
import { Toaster } from './components/ui/sonner';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app initialization
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4"
        >
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Loading Serverwale...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-background flex flex-col">
          <ScrollToTop />
          
          <Routes>
            {/* Public Routes */}
            <Route path="/*" element={
              <>
                <Header />
                <main className="flex-1">
                  <AnimatePresence mode="wait">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/products" element={<Products />} />
                      <Route path="/products/:slug" element={<ProductDetail />} />
                      <Route path="/blog" element={<Blog />} />
                      <Route path="/blog/:slug" element={<BlogPost />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/faq" element={<FAQ />} />
                      <Route path="/policies/:type" element={<Policies />} />
                    </Routes>
                  </AnimatePresence>
                </main>
                <Footer />
              </>
            } />
            
            {/* Admin Routes */}
            <Route path="/admin/*" element={
              <AdminProvider>
                <Routes>
                  <Route path="/login" element={<AdminLogin />} />
                  <Route path="/*" element={
                    <AdminLayout>
                      <Routes>
                        <Route path="/" element={<AdminDashboard />} />
                        <Route path="/products" element={<AdminProducts />} />
                        <Route path="/products/new" element={<AdminProductsEdit />} />
                        <Route path="/products/edit/:id" element={<AdminProductsEdit />} />
                        <Route path="/categories" element={<AdminCategories />} />
                        <Route path="/media" element={<AdminMedia />} />
                        <Route path="/customers" element={<AdminCustomers />} />
                        <Route path="/sales" element={<AdminSales />} />
                        <Route path="/blog" element={<AdminBlog />} />
                        <Route path="/testimonials" element={<AdminTestimonials />} />
                        <Route path="/faqs" element={<AdminFAQs />} />
                        <Route path="/policies" element={<AdminPolicies />} />
                        <Route path="/inquiries" element={<AdminInquiries />} />
                        <Route path="/inquiries/:id" element={<AdminInquiryDetail />} />
                      </Routes>
                    </AdminLayout>
                  } />
                </Routes>
              </AdminProvider>
            } />
          </Routes>
          
          <Toaster position="top-right" />
        </div>
      </Router>
    </CartProvider>
    
  );
}