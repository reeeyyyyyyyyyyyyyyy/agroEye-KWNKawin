import { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import axios from 'axios';

const COMMODITIES = [
    { id: 'tomat', label: 'Tomat', emoji: '🍅', color: 'from-red-500/15 to-red-600/10 border-red-500/20' },
    { id: 'kol', label: 'Kol', emoji: '🥬', color: 'from-green-500/15 to-green-600/10 border-green-500/20' },
    { id: 'cabai', label: 'Cabai', emoji: '🌶️', color: 'from-orange-500/15 to-orange-600/10 border-orange-500/20' },
];

export default function Calculator() {
    const [areaSize, setAreaSize] = useState('1.2');
    const [selectedCrops, setSelectedCrops] = useState([]);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const toggleCrop = (id) => {
        setSelectedCrops(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedCrops.length === 0 || !areaSize) return;
        setLoading(true);
        setResults(null);
        try {
            const res = await axios.post('/api/predict-multi', { crops: selectedCrops, area_size: parseFloat(areaSize) });
            setResults(res.data);
        } catch (err) {
            setResults({ success: false, error: 'Gagal memuat data. Periksa koneksi.' });
        } finally {
            setLoading(false);
        }
    };

    const fmt = (n) => new Intl.NumberFormat('id-ID').format(n);
    const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

    return (
        <MainLayout>
            <div className="min-h-screen p-8">
                {/* Page Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500/20 to-cyan-500/20 border border-agro-500/20 flex items-center justify-center">
                            <span className="text-lg">🧮</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold text-white">Kalkulator Multi-Tanaman</h1>
                            <p className="text-sm text-slate-400">Bandingkan potensi hasil panen untuk beberapa komoditas sekaligus</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Input Form */}
                    <div className="lg:col-span-1">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Area Input */}
                            <div className="p-5 rounded-2xl bg-dark-700/40 border border-white/5">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Luas Lahan (Hektar)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="0.1"
                                    max="100"
                                    value={areaSize}
                                    onChange={(e) => setAreaSize(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-dark-900/80 border border-white/10 text-white text-lg font-bold placeholder-slate-600 focus:outline-none focus:border-agro-500/50 focus:ring-2 focus:ring-agro-500/20 transition-all"
                                    placeholder="1.2"
                                />
                            </div>

                            {/* Crop Selection */}
                            <div className="p-5 rounded-2xl bg-dark-700/40 border border-white/5">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Pilih Komoditas</label>
                                <div className="space-y-2">
                                    {COMMODITIES.map((crop) => {
                                        const isSelected = selectedCrops.includes(crop.id);
                                        return (
                                            <button
                                                key={crop.id}
                                                type="button"
                                                onClick={() => toggleCrop(crop.id)}
                                                className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                                                    isSelected
                                                        ? `bg-gradient-to-r ${crop.color} shadow-lg`
                                                        : 'bg-dark-900/50 border-white/5 hover:border-white/15'
                                                }`}
                                            >
                                                <span className="text-xl">{crop.emoji}</span>
                                                <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-400'}`}>{crop.label}</span>
                                                <div className={`ml-auto w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                                                    isSelected ? 'bg-agro-500 border-agro-500' : 'border-slate-600'
                                                }`}>
                                                    {isSelected && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading || selectedCrops.length === 0}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-agro-600 to-cyan-600 text-white font-bold text-sm uppercase tracking-wider hover:from-agro-500 hover:to-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-agro-500/20"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                                        Memproses...
                                    </span>
                                ) : `Analisis ${selectedCrops.length} Komoditas`}
                            </button>
                        </form>
                    </div>

                    {/* Results Area */}
                    <div className="lg:col-span-2">
                        {!results && !loading && (
                            <div className="flex items-center justify-center h-full">
                                <div className="text-center py-16">
                                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-agro-500/5 border border-agro-500/10 flex items-center justify-center">
                                        <span className="text-3xl opacity-50">📊</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-500 mb-1">Hasil Analisis</h3>
                                    <p className="text-sm text-slate-600">Pilih komoditas & klik analisis untuk melihat perbandingan</p>
                                </div>
                            </div>
                        )}

                        {loading && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {selectedCrops.map((_, i) => (
                                    <div key={i} className="p-6 rounded-2xl bg-dark-700/40 border border-white/5 animate-pulse">
                                        <div className="h-6 w-24 bg-dark-700 rounded mb-4"/>
                                        <div className="h-4 w-full bg-dark-700 rounded mb-2"/>
                                        <div className="h-4 w-3/4 bg-dark-700 rounded mb-4"/>
                                        <div className="h-8 w-32 bg-dark-700 rounded"/>
                                    </div>
                                ))}
                            </div>
                        )}

                        {results && results.success && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {results.data.map((item, i) => (
                                        <div key={i} className="p-5 rounded-2xl bg-dark-700/40 border border-white/5 hover:border-agro-500/15 transition-all" style={{animation:`fadeUp .4s ${i*0.1}s ease both`}}>
                                            <div className="flex items-center gap-2 mb-4">
                                                <span className="text-xl">{COMMODITIES.find(c=>c.id===item.komoditas)?.emoji || '🌱'}</span>
                                                <h3 className="text-base font-bold text-white">{cap(item.komoditas)}</h3>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="flex justify-between"><span className="text-xs text-slate-400">Harga Pasar</span><span className="text-sm font-bold text-cyan-400">Rp {fmt(item.harga_terkini_rp)}/kg</span></div>
                                                <div className="flex justify-between"><span className="text-xs text-slate-400">Estimasi Tonase</span><span className="text-sm font-bold text-agro-400">{item.estimasi_tonase} Ton</span></div>
                                                <div className="pt-3 border-t border-white/5">
                                                    <p className="text-[10px] text-slate-400 uppercase mb-1">Potensi Pendapatan</p>
                                                    <p className="text-xl font-black bg-gradient-to-r from-agro-400 to-cyan-300 bg-clip-text text-transparent">Rp {fmt(item.estimasi_pendapatan_rp)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {results.rekomendasi_ai && (
                                    <div className="p-5 rounded-2xl bg-dark-700/40 border border-agro-500/15">
                                        <div className="flex items-center gap-2 mb-3"><span>🤖</span><p className="text-xs text-agro-400 font-bold uppercase tracking-wider">Rekomendasi Komparatif AI · Gemini</p></div>
                                        <div className="bg-agro-950/30 rounded-xl p-4 border border-agro-500/10">
                                            <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">{results.rekomendasi_ai}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                        {results && !results.success && (
                            <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20 text-center">
                                <p className="text-sm text-red-400">{results.error || 'Terjadi kesalahan.'}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </MainLayout>
    );
}
