/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collection from './components/Collection';
import TextureSection from './components/TextureSection';
import ContactSection from './components/ContactSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import WhatsAppFloater from './components/WhatsAppFloater';
import ProductPage from './pages/ProductPage';
import BlogsPage from './pages/BlogsPage';
import BlogPostPage from './pages/BlogPostPage';
import AdminPage from './pages/AdminPage';

function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col relative">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Collection />
        <TextureSection />
        <ContactSection />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppFloater />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/blog" element={<BlogsPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

