
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StructureSection from './components/StructureSection';
import MemberAlbum from './components/MemberAlbum';
import AIChat from './components/AIChat';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const HomePage = () => (
  <div className="space-y-20">
    <Hero />
    <StructureSection />
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white rounded-3xl shadow-sm border border-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          8daydream Member Album Structure
        </h2>
        <p className="mt-4 text-xl text-gray-600">
          A dedicated space for the members of 8daydream to connect and share memories.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-100">
          <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center text-white mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Visual Gallery</h3>
          <p className="text-gray-600">Our album features high-quality portraits of every student in 8daydream, capturing our unique personalities.</p>
        </div>
        <div className="p-6 rounded-2xl bg-purple-50 border border-purple-100">
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Member Profiles</h3>
          <p className="text-gray-600">Each entry includes the member's name, role in the class structure, and a personal bio to help us get to know each other.</p>
        </div>
        <div className="p-6 rounded-2xl bg-pink-50 border border-pink-100">
          <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center text-white mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
          </div>
          <h3 className="text-xl font-bold mb-2">WhatsApp Contacts</h3>
          <p className="text-gray-600">Integrated WA links allow for instant peer-to-peer communication, fostering a tighter 8daydream community.</p>
        </div>
      </div>
      <div className="mt-12 text-center">
        <Link to="/album" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
          Explore 8daydream Album
          <svg className="ml-2 -mr-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
        </Link>
      </div>
    </section>
    <ContactSection />
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/structure" element={<StructureSection />} />
            <Route path="/album" element={<MemberAlbum />} />
            <Route path="/contact" element={<ContactSection />} />
          </Routes>
        </main>
        <Footer />
        <AIChat />
      </div>
    </Router>
  );
};

export default App;
