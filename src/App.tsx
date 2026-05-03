/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { SiteSettingsProvider, useSiteSettings } from './context/SiteSettings';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collection from './components/Collection';
import TextureSection from './components/TextureSection';
import ContactSection from './components/ContactSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import WhatsAppFloater from './components/WhatsAppFloater';
import SEOHead from './components/SEOHead';
import GoogleAnalytics from './components/GoogleAnalytics';
import { GlobalStructuredData } from './components/StructuredData';
import ThemeProvider from './components/ThemeProvider';
import ProductPage from './pages/ProductPage';
import BlogsPage from './pages/BlogsPage';
import BlogPostPage from './pages/BlogPostPage';
import AdminPage from './pages/AdminPage';

function HomePage() {
  const { hash } = useLocation();
  const s = useSiteSettings();
  const seoTitle = s.seo?.pages?.home?.title || s.seo?.defaultTitle;
  const seoDesc = s.seo?.pages?.home?.description || s.seo?.defaultDescription;
  const seoImg = s.seo?.defaultOgImage || s.hero?.imageUrl;

  useEffect(() => {
    if (!hash) return;
    // Small delay to let React finish rendering before scrolling
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Retry once after a short wait in case the component isn't mounted yet
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col relative">
      <SEOHead title={seoTitle} description={seoDesc} ogImage={seoImg} canonicalPath="/" />
      <GlobalStructuredData />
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
    <HelmetProvider>
      <SiteSettingsProvider>
        <ThemeProvider />
        <BrowserRouter>
          <GoogleAnalytics />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/:id" element={<ProductPage />} />
            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/blog/:id" element={<BlogPostPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </BrowserRouter>
      </SiteSettingsProvider>
    </HelmetProvider>
  );
}

