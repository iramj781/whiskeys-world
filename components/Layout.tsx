import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHISKEY_BIO } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Meet Whiskey', path: '/meet-whiskey' },
    { name: 'Cat Care Guides', path: '/guides' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Ask Whiskey AI', path: '/ai-chat' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Schema.org Organization Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Whiskey's World",
          "url": "https://whiskeysworld.com",
          "logo": WHISKEY_BIO.avatar,
          "description": "Premium Persian cat care advice and adoption guides."
        })}
      </script>

      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full overflow-hidden border-2 border-amber-200">
              <img src={WHISKEY_BIO.avatar} alt="Whiskey Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-800">Whiskey's <span className="text-amber-600 italic">World</span></span>
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`font-medium transition-colors hover:text-amber-600 ${location.pathname === link.path ? 'text-amber-600 underline underline-offset-8' : 'text-slate-600'}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 p-4 absolute w-full shadow-lg">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 font-medium text-slate-700 hover:text-amber-600"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content Area */}
          <div className="lg:w-3/4">
            {children}
          </div>

          {/* Sidebar (E-E-A-T & Monetization) */}
          <aside className="lg:w-1/4 space-y-8">
            {/* About Whiskey Card */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-4">Meet the Brand Ambassador</h3>
              <img src={WHISKEY_BIO.avatar} alt="Whiskey" className="w-full h-48 object-cover rounded-xl mb-4" />
              <div className="space-y-2 text-sm">
                <p><strong>Name:</strong> {WHISKEY_BIO.name}</p>
                <p><strong>Breed:</strong> {WHISKEY_BIO.breed}</p>
                <p><strong>Personality:</strong> {WHISKEY_BIO.personality}</p>
                <p><strong>Location:</strong> {WHISKEY_BIO.location}</p>
              </div>
              <Link to="/meet-whiskey" className="block mt-4 text-center text-sm font-bold text-amber-600 hover:underline">Read His Full Story
              </Link>
            </section>

            {/* AdSense Placeholder */}
            <section className="bg-slate-100 h-64 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-400">
              <span className="text-xs font-mono uppercase tracking-widest mb-2">Advertisement</span>
              <p className="text-sm italic">Google AdSense Space</p>
            </section>

            {/* Affiliate Recommendation */}
            <section className="bg-amber-600 text-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-2">Whiskey's Top Pick
              </h3>
              <p className="text-sm mb-4 opacity-90 text-amber-50 leading-relaxed">The only litter box Whiskey trusts for his royal Persian business.</p>
              <div className="bg-white/10 p-4 rounded-lg mb-4 text-xs">
                {/* Affiliate Link Placeholder */}
                <a href="#" className="font-bold underline">Check Price on Amazon (Affiliate)</a>
              </div>
              <p className="text-[10px] uppercase tracking-tighter opacity-60">Transparency: We may earn a commission from purchases.</p>
            </section>
          </aside>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
            <div className="col-span-1 md:col-span-2">
              <h4 className="text-white text-xl font-bold mb-4">Whiskey's World</h4>
              <p className="text-sm leading-relaxed max-w-md">
                Dedicated to providing authentic, owner-vetted advice for Persian cat enthusiasts in Pakistan and around the globe. Based in the heart of Lahore, Whiskey's World is your go-to source for feline wellness.
              </p>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Quick Links</h5>
              <ul className="space-y-2 text-sm">
                <li><Link to="/guides" className="hover:text-amber-400">Care Guides</Link></li>
                <li><Link to="/meet-whiskey" className="hover:text-amber-400">Our Story</Link></li>
                <li><Link to="/gallery" className="hover:text-amber-400">Photo Gallery</Link></li>
                <li><a href="#" className="hover:text-amber-400">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Newsletter</h5>
              <form className="flex flex-col gap-2">
                <input type="email" placeholder="Email address" className="bg-slate-800 border-none rounded p-2 text-sm focus:ring-2 focus:ring-amber-500" />
                <button type="button" className="bg-amber-600 text-white py-2 rounded text-sm font-bold hover:bg-amber-700 transition-colors">Join the Pride</button>
              </form>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Whiskey's World. All rights reserved. Created for Cat Lovers in Lahore & Beyond.
          </div>
        </div>
      </footer>
    </div >
  );
};

export default Layout;
