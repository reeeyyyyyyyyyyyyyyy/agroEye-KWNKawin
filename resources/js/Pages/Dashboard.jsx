import { useState, useEffect, useRef } from 'react';
import MainLayout from '../Layouts/MainLayout';

export default function Dashboard() {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const [analysisData, setAnalysisData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPanel, setShowPanel] = useState(false);

    useEffect(() => {
        if (mapInstance.current) return;
        const loadMap = async () => {
            const L = await import('leaflet');
            await import('leaflet/dist/leaflet.css');
            const map = L.map(mapRef.current, { zoomControl: false }).setView([-6.814, 107.618], 17);
            L.control.zoom({ position: 'topleft' }).addTo(map);
            L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: '&copy; Esri — AgroEye', maxZoom: 22 }).addTo(map);
            L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 22, opacity: 0.6 }).addTo(map);
            const coords = [[-6.8135,107.6175],[-6.8135,107.6185],[-6.8145,107.6188],[-6.8148,107.6178],[-6.8135,107.6175]];
            const poly = L.polygon(coords, { color:'#4ade80', fillColor:'#22c55e', fillOpacity:0.25, weight:2.5 }).addTo(map);
            poly.bindPopup('<div style="font-family:Inter,sans-serif;min-width:160px"><b style="color:#f1f5f9">Blok A — Lembang</b><br/><span style="color:#94a3b8;font-size:11px">🌿 Tomat · 1.2 Ha</span></div>');
            poly.on('mouseover', function(){ this.setStyle({ fillOpacity:0.45, weight:3, color:'#86efac' }); });
            poly.on('mouseout', function(){ this.setStyle({ fillOpacity:0.25, weight:2.5, color:'#4ade80' }); });
            poly.on('click', async () => {
                setLoading(true); setShowPanel(true); setAnalysisData(null);
                try {
                    const res = await fetch('/api/predict', { method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify({crop:'tomat',area_size:1.2}) });
                    setAnalysisData(await res.json());
                } catch { setAnalysisData({ success:false, komoditas:'tomat', cuaca:'Error', harga_terkini_rp:0, estimasi_tonase:0, estimasi_pendapatan_rp:0, rekomendasi_ai:'Gagal memuat data.' }); }
                finally { setLoading(false); }
            });
            mapInstance.current = map;
        };
        loadMap();
        return () => { if(mapInstance.current){ mapInstance.current.remove(); mapInstance.current=null; } };
    }, []);

    const fmt = (n) => new Intl.NumberFormat('id-ID').format(n);
    const cap = (s) => s ? s.charAt(0).toUpperCase()+s.slice(1) : '';

    return (
        <MainLayout>
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
            <style>{`.leaflet-control-zoom a{background:rgba(15,23,42,.9)!important;color:#4ade80!important;border:1px solid rgba(74,222,128,.2)!important}.leaflet-popup-content-wrapper{background:rgba(15,23,42,.95)!important;border:1px solid rgba(74,222,128,.2)!important;border-radius:12px!important;color:#e2e8f0!important;box-shadow:0 20px 60px rgba(0,0,0,.5)!important}.leaflet-popup-tip{background:rgba(15,23,42,.95)!important}`}</style>
            <div className="relative h-screen w-full">
                <div ref={mapRef} className="absolute inset-0 z-0"/>
                <div className="absolute top-4 left-4 z-[999]">
                    <div className="bg-dark-900/80 backdrop-blur-xl rounded-2xl border border-agro-500/10 px-5 py-3 shadow-2xl">
                        <div className="flex items-center gap-2">
                            <span className="text-lg">🗺️</span>
                            <div><h2 className="text-sm font-bold text-white">Dashboard Spasial</h2><p className="text-[10px] text-slate-400">Klik polygon hijau untuk analisis AI</p></div>
                            <div className="ml-3 flex items-center gap-1.5 bg-agro-500/10 border border-agro-500/20 rounded-full px-3 py-1"><span className="w-2 h-2 rounded-full bg-agro-400 animate-pulse"/><span className="text-[10px] font-semibold text-agro-400 uppercase tracking-wider">Live</span></div>
                        </div>
                    </div>
                </div>
                {showPanel && <AnalysisPanel loading={loading} data={analysisData} fmt={fmt} cap={cap} onClose={()=>setShowPanel(false)}/>}
            </div>
        </MainLayout>
    );
}

function AnalysisPanel({ loading, data, fmt, cap, onClose }) {
    return (
        <div className="absolute top-0 right-0 h-full w-96 z-[999] bg-gradient-to-b from-dark-900/95 to-dark-800/95 backdrop-blur-3xl border-l border-agro-500/10 overflow-y-auto" style={{animation:'slideIn .4s cubic-bezier(.16,1,.3,1)'}}>
            <style>{`@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
            <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2"><span className="text-lg">📊</span><h3 className="text-sm font-bold text-white">Hasil Analisis</h3></div>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">✕</button>
                </div>
                {loading ? (
                    <div className="space-y-4 pt-4">
                        <div className="flex flex-col items-center py-8">
                            <div className="w-16 h-16 rounded-full bg-agro-500/10 border border-agro-500/20 flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-agro-400 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                            </div>
                            <p className="text-sm font-semibold text-white">Menganalisis Lahan...</p>
                            <p className="text-xs text-slate-500">Memproses data cuaca, harga & AI</p>
                        </div>
                        {[1,2,3].map(i=><div key={i} className="h-20 rounded-xl bg-dark-700/50 animate-pulse"/>)}
                    </div>
                ) : data ? (
                    <div className="space-y-3" style={{animation:'fadeUp .5s ease'}}>
                        <div className="p-4 rounded-2xl bg-dark-700/60 border border-agro-500/15">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500 to-emerald-400 flex items-center justify-center"><svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
                                <div><p className="text-[10px] text-agro-400 font-bold uppercase tracking-wider">Analisis Selesai</p><p className="text-sm font-bold text-white">Komoditas: {cap(data.komoditas)}</p></div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-dark-700/40 border border-white/5">
                            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center"><span className="text-lg">🌧️</span></div>
                            <div><p className="text-[10px] text-slate-400 uppercase tracking-wider">Cuaca</p><p className="text-sm font-semibold text-white">{data.cuaca}</p></div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-4 rounded-xl bg-dark-700/40 border border-white/5"><p className="text-[10px] text-slate-400 uppercase mb-1">Harga Pasar</p><p className="text-lg font-bold text-cyan-400">Rp {fmt(data.harga_terkini_rp)}</p><p className="text-[10px] text-slate-500">per kg</p></div>
                            <div className="p-4 rounded-xl bg-dark-700/40 border border-white/5"><p className="text-[10px] text-slate-400 uppercase mb-1">Est. Tonase</p><p className="text-lg font-bold text-agro-400">{data.estimasi_tonase} Ton</p><p className="text-[10px] text-slate-500">hasil panen</p></div>
                        </div>
                        <div className="p-4 rounded-2xl bg-dark-700/60 border border-agro-500/10">
                            <div className="flex items-center gap-2 mb-2"><span>💰</span><p className="text-[10px] text-slate-400 uppercase font-semibold">Potensi Pendapatan</p></div>
                            <p className="text-2xl font-black bg-gradient-to-r from-agro-400 to-cyan-300 bg-clip-text text-transparent">Rp {fmt(data.estimasi_pendapatan_rp)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-dark-700/60 border border-agro-500/15">
                            <div className="flex items-center gap-2 mb-3"><span>🤖</span><p className="text-[10px] text-agro-400 uppercase font-bold">Rekomendasi AI · Gemini</p></div>
                            <div className="bg-agro-950/30 rounded-xl p-4 border border-agro-500/10"><p className="text-sm text-slate-200 leading-relaxed">{data.rekomendasi_ai}</p></div>
                        </div>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
