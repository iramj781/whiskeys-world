import React from 'react';
import { Link } from 'react-router-dom';
import { GUIDES, WHISKEY_BIO } from '../constants';

const Home: React.FC = () => {
    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-8 md:p-16 h-[500px] flex items-center">
                <div className="absolute inset-0 opacity-40">
                    {/* Primary Hero Image - Whiskey by the lamp */}
                    <img src="/whiskey-lifestyle.jpg" alt="Whiskey the Persian cat at home in Lahore" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 max-w-2xl">
                    <div className="inline-block px-3 py-1 bg-amber-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">Authority Cat Care</div>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                        Whiskey's World
                        <span className="block text-2xl md:text-3xl font-normal mt-2 text-slate-300">Persian Cat Care & Adoption Guide</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
                        Welcome to the definitive source for Persian cat parents. From the heart of Lahore, Pakistan, Whiskey (our resident white Persian) and his human team provide vetted advice on nutrition, grooming, and high-altitude living for your feline royalty.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/guides" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105">
                            Explore Care Guides
                        </Link>
                        <Link to="/meet-whiskey" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-full font-bold border border-white/30 transition-all">
                            Meet Whiskey
                        </Link>
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Real Owner Tested", icon: "🐾" },
                    { label: "Based in Lahore", icon: "🇵🇰" },
                    { label: "Persian Breed Expert", icon: "👑" },
                    { label: "Vet-Reviewed Info", icon: "🩺" }
                ].map(badge => (
                    <div key={badge.label} className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm text-center">
                        <span className="text-3xl mb-2">{badge.icon}</span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">{badge.label}</span>
                    </div>
                ))}
            </section>

            {/* Intro Copy (SEO Optimized) */}
            <section className="prose prose-slate max-w-none bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h2 className="text-3xl font-bold mb-4">The World of Persian Cat Care</h2>
                <p className="text-lg leading-relaxed text-slate-600">
                    Owning a Persian cat is more than just a hobby—it's a lifestyle of luxury and commitment. In <strong>Lahore, Pakistan</strong>, the challenges of managing a Persian cat's long, thick coat in high humidity and heat require specific strategies. Whether you're looking for the <strong>best cat food in Pakistan</strong> or need advice on <strong>Persian cat grooming</strong>, Whiskey's World provides first-hand experience from a real owner.
                </p>
                <p className="text-lg leading-relaxed text-slate-600">
                    Our mission is to help new and experienced cat parents navigate the complexities of <strong>cat adoption in Lahore</strong> and maintain the health of their furry companions. From preventing kidney issues to mastering the art of eye cleaning, every guide here is "reviewed with Whiskey" to ensure it meets the highest standards of feline comfort and owner practicality.
                </p>
            </section>

            {/* Featured Breed Highlight */}
            <section className="bg-amber-50 p-8 md:p-12 rounded-3xl flex flex-col md:flex-row items-center gap-12 border border-amber-100">
                <div className="md:w-1/2">
                    <img src="/whiskey-majestic.jpg" alt="White Persian Cat Portrait" className="rounded-2xl shadow-2xl border-4 border-white transform -rotate-2" />
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-3xl font-bold mb-6">Why Persian Cats?</h2>
                    <p className="text-slate-700 mb-6 leading-relaxed text-lg">
                        Persian cats are the epitome of elegance. Their calm demeanor makes them perfect indoor companions for busy households. However, their physical traits mean they rely 100% on their humans for grooming and eye care.
                    </p>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-start gap-3">
                            <span className="bg-amber-600 text-white rounded-full p-1 text-[8px]">✓</span>
                            <span className="text-slate-700 font-medium">Sweet and docile temperament.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="bg-amber-600 text-white rounded-full p-1 text-[8px]">✓</span>
                            <span className="text-slate-700 font-medium">Luxurious aesthetic appeal.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="bg-amber-600 text-white rounded-full p-1 text-[8px]">✓</span>
                            <span className="text-slate-700 font-medium">Low energy levels (ideal for apartments).</span>
                        </li>
                    </ul>
                    <Link to="/guides/persian-cat-care-guide" className="inline-block text-amber-600 font-bold border-b-2 border-amber-600 pb-1">Start Your Journey
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
