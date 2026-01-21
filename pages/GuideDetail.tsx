import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { GUIDES } from '../constants';

const GuideDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const guide = GUIDES.find(g => g.slug === slug);

    if (!guide) {
        return <Navigate to="/guides" replace />;
    }

    return (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            {/* Article Schema */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Article",
                    "headline": guide.title,
                    "description": guide.summary,
                    "author": {
                        "@type": "Person",
                        "name": "Whiskey's Human"
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "Whiskey's World"
                    },
                    "mainEntityOfPage": {
                        "@type": "WebPage",
                        "@id": `https://whiskeysworld.com/#/guides/${guide.slug}`
                    }
                })}
            </script>

            {/* FAQ Schema */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": guide.faqs.map(faq => ({
                        "@type": "Question",
                        "name": faq.question,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": faq.answer
                        }
                    }))
                })}
            </script>

            {/* Banner */}
            <div className="h-64 md:h-96 relative">
                <img src={`https://picsum.photos/seed/${guide.slug}/1200/600`} alt={guide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                    <div>
                        <span className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-2 block">{guide.category}</span>
                        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">{guide.title}</h1>
                    </div>
                </div>
            </div>

            <div className="p-8 md:p-12">
                {/* Breadcrumbs */}
                <nav className="flex text-xs font-bold uppercase tracking-widest text-slate-400 mb-8 gap-2">
                    <Link to="/" className="hover:text-amber-600">Home</Link>
                    <span>/</span>
                    <Link to="/guides" className="hover:text-amber-600">Guides</Link>
                    <span>/</span>
                    <span className="text-slate-600">{guide.title}</span>
                </nav>

                {/* Reviewed Badge */}
                <div className="flex items-center gap-3 mb-8 bg-slate-50 border border-slate-100 p-3 rounded-full w-fit">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-white border border-slate-200">
                        <img src="https://picsum.photos/seed/whiskey/100/100" alt="Whiskey" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-sm font-bold text-slate-600">Verified & Reviewed with Whiskey
                    </span>
                </div>

                {/* Content */}
                <article className="prose prose-slate lg:prose-xl max-w-none" dangerouslySetInnerHTML={{ __html: guide.content }} />

                {/* Affiliate Section Placeholder */}
                <div className="my-12 p-8 bg-amber-50 rounded-2xl border border-amber-200">
                    <h3 className="text-xl font-bold mb-4">Whiskey's Recommended Products</h3>
                    <p className="text-slate-600 mb-6 italic">Products we personally use in our Lahore home to keep Whiskey healthy and happy.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-amber-100 flex items-center gap-4">
                            <div className="w-16 h-16 bg-slate-100 rounded"></div>
                            <div>
                                <p className="text-sm font-bold">Premium Grooming Kit</p>
                                <a href="#" className="text-xs text-amber-600 underline">View on Amazon (Affiliate)</a>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-amber-100 flex items-center gap-4">
                            <div className="w-16 h-16 bg-slate-100 rounded"></div>
                            <div>
                                <p className="text-sm font-bold">Water Fountain (Quiet)</p>
                                <a href="#" className="text-xs text-amber-600 underline">View on Amazon (Affiliate)</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQs */}
                <section className="mt-16">
                    <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {guide.faqs.map((faq, idx) => (
                            <details key={idx} className="group bg-slate-50 rounded-2xl p-6 border border-slate-100 cursor-pointer">
                                <summary className="font-bold text-lg list-none flex justify-between items-center group-open:text-amber-600">
                                    {faq.question}
                                    <span className="text-amber-600 transform group-open:rotate-180 transition-transform">
                                        ▼</span>
                                </summary>
                                <p className="mt-4 text-slate-600 leading-relaxed">{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* Internal Links CTA */}
                <section className="mt-16 pt-16 border-t border-slate-100 text-center">
                    <h3 className="text-2xl font-bold mb-4">Continue Learning</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {GUIDES.filter(g => g.id !== guide.id).slice(0, 3).map(g => (
                            <Link key={g.id} to={`/guides/${g.slug}`} className="px-6 py-2 rounded-full border border-slate-200 hover:border-amber-600 hover:text-amber-600 transition-colors font-medium text-sm">
                                {g.title}
                            </Link>
                        ))}
                    </div>
                </section>
            </div >
        </div >
    );
};

export default GuideDetail;
