import React, { useState, useRef, useEffect } from 'react';
import { askWhiskeyAI } from '../services/geminiService';
import { WHISKEY_BIO } from '../constants';

const AIChat: React.FC = () => {
    const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
        { role: 'bot', text: "Meow! I'm Whiskey. I might be shy in person, but I'm happy to chat about cat care here. What's on your mind today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setIsLoading(true);

        const response = await askWhiskeyAI(userMsg);
        setMessages(prev => [...prev, { role: 'bot', text: response }]);
        setIsLoading(false);
    };

    return (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[700px]">
            <div className="p-6 bg-slate-900 text-white flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-500">
                    <img src={WHISKEY_BIO.avatar} alt="Whiskey AI" className="w-full h-full object-cover" />
                </div>
                <div>
                    <h1 className="text-xl font-bold leading-none">Whiskey's Wise Words</h1>
                    <p className="text-xs text-amber-400 mt-1 uppercase tracking-tighter">AI Assistant (Powered by Gemini)</p>
                </div>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50">
                {messages.map((m, idx) => (
                    <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${m.role === 'user' ? 'bg-amber-600 text-white rounded-tr-none' : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'}`}>
                            <p className="text-sm leading-relaxed">{m.text}</p>
                        </div>
                    </div>
                ))
                }
                {
                    isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white text-slate-400 border border-slate-100 p-4 rounded-2xl rounded-tl-none flex gap-1">
                                <span className="animate-bounce">.</span>
                                <span className="animate-bounce delay-100">.</span>
                                <span className="animate-bounce delay-200">.</span>
                            </div>
                        </div>
                    )
                }
                <div ref={scrollRef} />
            </div >

            <div className="p-6 bg-white border-t border-slate-100">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask Whiskey about grooming, food, or Lahore tips..."
                        className="flex-grow border border-slate-200 rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading}
                        className="bg-amber-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-amber-700 disabled:opacity-50 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </button>
                </div>
                <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest font-bold">Disclaimer: AI advice should not replace professional veterinary care.</p>
            </div>
        </div >
    );
};

export default AIChat;
