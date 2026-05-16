import { Link, usePage } from '@inertiajs/react';

const menuItems = [
    {
        name: 'Dashboard Peta',
        href: '/',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
        ),
        description: 'WebGIS & Analisis Lahan',
    },
    {
        name: 'Kalkulator Multi-Tanaman',
        href: '/calculator',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        description: 'Prediksi Multi-Komoditas',
    },
    {
        name: 'Asisten AI',
        href: '/chatbot',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
        ),
        description: 'Chatbot Pertanian Cerdas',
    },
    {
        name: 'Modul Edukasi',
        href: '/modules',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        description: 'Panduan Precision Agriculture',
    },
];

export default function Sidebar() {
    const { url } = usePage();

    return (
        <aside className="fixed left-0 top-0 h-screen w-72 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 border-r border-agro-500/10 z-50 flex flex-col">
            {/* Logo */}
            <div className="px-6 py-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-agro-500/25">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-agro-400 to-cyan-300 bg-clip-text text-transparent">
                            AgroEye
                        </h1>
                        <p className="text-[10px] text-slate-500 tracking-widest uppercase">Smart Farming · Lembang</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
                <p className="px-3 mb-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Menu Utama</p>
                {menuItems.map((item) => {
                    const isActive = url === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 ${
                                isActive
                                    ? 'bg-gradient-to-r from-agro-500/15 to-cyan-500/10 text-agro-400 border border-agro-500/20 shadow-lg shadow-agro-500/5'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                            }`}
                        >
                            <div className={`p-2 rounded-lg transition-all duration-300 ${
                                isActive
                                    ? 'bg-agro-500/15 text-agro-400'
                                    : 'bg-white/5 text-slate-500 group-hover:text-agro-400 group-hover:bg-agro-500/10'
                            }`}>
                                {item.icon}
                            </div>
                            <div className="min-w-0">
                                <p className={`text-sm font-semibold truncate ${isActive ? 'text-white' : ''}`}>
                                    {item.name}
                                </p>
                                <p className="text-[10px] text-slate-500 truncate">{item.description}</p>
                            </div>
                            {isActive && (
                                <div className="ml-auto w-1.5 h-8 rounded-full bg-gradient-to-b from-agro-400 to-cyan-400"></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-[10px] text-slate-600">
                    <div className="w-2 h-2 rounded-full bg-agro-500 animate-pulse"></div>
                    <span>Sistem Aktif · AgroEye v2.0</span>
                </div>
            </div>
        </aside>
    );
}
