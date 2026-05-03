/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collection from './components/Collection';
import TextureSection from './components/TextureSection';
import ContactSection from './components/ContactSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import WhatsAppFloater from './components/WhatsAppFloater';

export default function App() {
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

