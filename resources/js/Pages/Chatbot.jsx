import { useState, useRef, useEffect } from 'react';
import MainLayout from '../Layouts/MainLayout';
import axios from 'axios';

export default function Chatbot() {
    const [messages, setMessages] = useState([
        { role: 'ai', text: 'Halo! 👋 Saya Asisten Tani AI AgroEye. Saya siap membantu Anda tentang pertanian presisi, cuaca, harga komoditas, dan teknik bercocok tanam di Lembang. Silakan bertanya!' },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const sendMessage = async (e) => {
        e.preventDefault();
        const text = input.trim();
        if (!text || isTyping) return;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text }]);
        setIsTyping(true);
        try {
            const res = await axios.post('/api/chat', { message: text });
            setMessages(prev => [...prev, { role: 'ai', text: res.data.reply || 'Maaf, tidak ada respons.' }]);
        } catch {
            setMessages(prev => [...prev, { role: 'ai', text: '⚠️ Maaf, terjadi kesalahan. Silakan coba lagi.' }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <MainLayout>
            <div className="h-screen flex flex-col">
                {/* Header */}
                <div className="shrink-0 px-8 py-5 border-b border-white/5 bg-dark-900/60 backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500/20 to-cyan-500/20 border border-agro-500/20 flex items-center justify-center">
                            <span className="text-lg">🤖</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-extrabold text-white">Asisten Tani AI</h1>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-agro-400 animate-pulse"/>
                                <span className="text-xs text-slate-400">Online · Gemini 2.5 Flash</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[75%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                                msg.role === 'user'
                                    ? 'bg-gradient-to-r from-agro-600 to-cyan-600 text-white rounded-br-md shadow-lg shadow-agro-500/10'
                                    : 'bg-dark-700/60 text-slate-200 border border-white/5 rounded-bl-md'
                            }`} style={{animation:'msgIn .3s ease'}}>
                                {msg.role === 'ai' && <p className="text-[10px] text-agro-400 font-bold uppercase tracking-wider mb-1.5">AgroEye AI</p>}
                                <p className="whitespace-pre-line">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="px-5 py-4 rounded-2xl rounded-bl-md bg-dark-700/60 border border-white/5">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-agro-400 animate-bounce" style={{animationDelay:'0ms'}}/>
                                    <span className="w-2 h-2 rounded-full bg-agro-400 animate-bounce" style={{animationDelay:'150ms'}}/>
                                    <span className="w-2 h-2 rounded-full bg-agro-400 animate-bounce" style={{animationDelay:'300ms'}}/>
                                    <span className="ml-2 text-xs text-slate-400">AI sedang mengetik...</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef}/>
                </div>

                {/* Input */}
                <div className="shrink-0 px-8 py-4 border-t border-white/5 bg-dark-900/60 backdrop-blur-xl">
                    <form onSubmit={sendMessage} className="flex items-center gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Tanyakan sesuatu tentang pertanian..."
                            className="flex-1 px-5 py-3.5 rounded-xl bg-dark-700/60 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-agro-500/40 focus:ring-2 focus:ring-agro-500/15 transition-all"
                            disabled={isTyping}
                        />
                        <button
                            type="submit"
                            disabled={isTyping || !input.trim()}
                            className="w-12 h-12 rounded-xl bg-gradient-to-r from-agro-600 to-cyan-600 text-white flex items-center justify-center hover:from-agro-500 hover:to-cyan-500 disabled:opacity-40 transition-all shadow-lg shadow-agro-500/20"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                        </button>
                    </form>
                </div>
            </div>
            <style>{`@keyframes msgIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </MainLayout>
    );
}
