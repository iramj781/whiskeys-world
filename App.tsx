import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import MeetWhiskey from './pages/MeetWhiskey';
import AIChat from './pages/AIChat';
import GuideDetail from './pages/GuideDetail';
import { GUIDES, WHISKEY_GALLERY } from './constants';

const GuideList: React.FC = () => (
    <div className="space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h1 className="text-4xl font-bold mb-4">Cat Care Resource Library</h1>
            <p className="text-slate-600 max-w-2xl text-lg">
                Deep-dive guides designed to help your Persian cat thrive. Every article is written based on real-world experience and vetted for accuracy.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUIDES.map(guide => (
                <Link key={guide.id} to={`/guides/${guide.slug}`} className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 mb-2 block">{guide.category}</span>
                        <h2 className="text-xl font-bold mb-3 group-hover:text-amber-600 transition-colors">{guide.title}</h2>
                        <p className="text-sm text-slate-500 line-clamp-2">{guide.summary}</p>
                    </div>
                    <span className="mt-6 text-xs font-bold text-amber-600 uppercase tracking-widest">Read Guide
                    </span>
                </Link>
            ))}
        </div>
    </div >
);

const Gallery: React.FC = () => (
    <div className="space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h1 className="text-4xl font-bold mb-4">The World of Whiskey</h1>
            <p className="text-slate-600 max-w-2xl text-lg">
                Glimpses into the life of a Persian prince in Lahore. High-definition visuals to help you understand Persian behavior and meet his friends.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHISKEY_GALLERY.map((photo, i) => (
                <div key={i} className="group relative bg-white p-2 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer">
                    <div className="aspect-[4/5] overflow-hidden rounded-xl bg-slate-100">
                        <img src={photo.url} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="mt-4 p-2">
                        <p className="text-sm font-bold text-slate-800">{photo.caption}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const App: React.FC = () => {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/meet-whiskey" element={<MeetWhiskey />} />
                    <Route path="/guides" element={<GuideList />} />
                    <Route path="/guides/:slug" element={<GuideDetail />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/ai-chat" element={<AIChat />} />
                </Routes>
            </Layout>
        </Router>
    );
};

export default App;
