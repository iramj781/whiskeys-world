import React from 'react';
import { WHISKEY_BIO } from '../constants';

const MeetWhiskey: React.FC = () => {
    return (
        <div className="space-y-12">
            {/* Brand Story Hero */}
            <section className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Whiskey: The Heart of the Brand</h1>
                    <p className="text-xl text-slate-600 leading-relaxed italic mb-8 border-l-4 border-amber-600 pl-6">
                        "A gentle soul in a bustling city. Whiskey isn't just a pet; he's the reason this guide exists."
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-center">
                    <div className="relative">
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 rounded-full z-0"></div>
                        {/* Using the Sweater Photo for personality */}
                        <img src="/whiskey-sweater.jpg" alt="Whiskey the Persian in a cozy sweater" className="relative z-10 rounded-2xl shadow-2xl w-full" />
                        <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg z-20 hidden md:block border border-slate-100">
                            <p className="text-xs font-bold text-amber-600 uppercase tracking-widest">Whiskey's Winter Look</p>
                            <p className="text-[10px] text-slate-400">Lahore, Jan 2024</p>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold">Why I Built This Site for Cat Parents</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Seven years ago, Whiskey entered my life in <strong>Lahore, Pakistan</strong>. As a first-time Persian owner, I was overwhelmed. The internet was full of generic advice, but nothing addressed the specific needs of a shy Persian cat in a warm climate.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            I learned the hard way that <strong>Persian cat grooming</strong> isn't optional, and their diet can't be an afterthought. Whiskey's World was born out of a desire to share authentic, tested, and owner-vetted information so other cat parents don't have to struggle.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-amber-600 text-white p-8 rounded-3xl text-center">
                    <span className="text-4xl font-black block mb-2">7</span>
                    <span className="uppercase text-xs font-bold tracking-widest opacity-80">Years of Experience</span>
                </div>
                <div className="bg-slate-900 text-white p-8 rounded-3xl text-center">
                    <span className="text-4xl font-black block mb-2">10k+</span>
                    <span className="uppercase text-xs font-bold tracking-widest opacity-80">Cat Parents Helped</span>
                </div>
                <div className="bg-white border border-slate-100 p-8 rounded-3xl text-center">
                    <span className="text-4xl font-black block mb-2 text-amber-600">100%</span>
                    <span className="uppercase text-xs font-bold tracking-widest text-slate-400">Owner-Vetted Content</span>
                </div>
            </section>

            {/* Human Connection */}
            <section className="prose prose-slate max-w-none bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
                <h2 className="text-3xl font-bold mb-8">E-E-A-T: Our Commitment to You</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose">
                    <div>
                        <h3 className="text-xl font-bold mb-3 text-slate-800">Experience</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">Everything we publish has been tested with Whiskey. From the brushes we recommend to the food we analyze, it's real-world data from a Lahore-based home.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-3 text-slate-800">Expertise</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">We consult with local feline specialists in Pakistan to ensure our health and safety advice meets clinical standards while remaining accessible for owners.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-3 text-slate-800">Authoritativeness</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">Whiskey's World is recognized as a leading voice in the Persian cat community, cited by breed enthusiasts and local adoption groups alike.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-3 text-slate-800">Trustworthiness</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">We are transparent about our affiliate partnerships. Our goal is the health of your cat, not just a sale. If a product isn't good enough for Whiskey, it's not on our site.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MeetWhiskey;
