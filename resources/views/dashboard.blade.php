<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AgroEye — Smart Farming & Precision Agriculture</title>
    <meta name="description" content="Platform Smart Farming & Precision Agriculture Desa Lembang. Analisis lahan cerdas berbasis AI dan WebGIS.">

    {{-- Tailwind CSS CDN --}}
    <script src="https://cdn.tailwindcss.com"></script>

    {{-- Leaflet CSS --}}
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

    {{-- Google Fonts --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'system-ui', 'sans-serif'],
                    },
                    colors: {
                        agro: {
                            50: '#f0fdf4',
                            100: '#dcfce7',
                            200: '#bbf7d0',
                            300: '#86efac',
                            400: '#4ade80',
                            500: '#22c55e',
                            600: '#16a34a',
                            700: '#15803d',
                            800: '#166534',
                            900: '#14532d',
                            950: '#052e16',
                        },
                        dark: {
                            700: '#1e293b',
                            800: '#0f172a',
                            900: '#020617',
                        }
                    }
                }
            }
        }
    </script>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', system-ui, sans-serif;
            background: #020617;
            color: #e2e8f0;
            overflow: hidden;
            height: 100vh;
        }

        #map {
            width: 100%;
            height: 100vh;
        }

        .leaflet-control-zoom a {
            background: rgba(15, 23, 42, 0.9) !important;
            color: #4ade80 !important;
            border: 1px solid rgba(74, 222, 128, 0.2) !important;
            backdrop-filter: blur(10px);
        }

        .leaflet-control-zoom a:hover {
            background: rgba(22, 163, 74, 0.3) !important;
        }

        .sidebar {
            position: fixed;
            top: 0;
            right: 0;
            width: 400px;
            height: 100vh;
            background: linear-gradient(180deg, rgba(2, 6, 23, 0.95) 0%, rgba(15, 23, 42, 0.92) 100%);
            backdrop-filter: blur(30px) saturate(150%);
            border-left: 1px solid rgba(74, 222, 128, 0.12);
            z-index: 1000;
            overflow-y: auto;
            transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sidebar::-webkit-scrollbar {
            width: 4px;
        }

        .sidebar::-webkit-scrollbar-thumb {
            background: rgba(74, 222, 128, 0.3);
            border-radius: 4px;
        }

        .glass-card {
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.4) 100%);
            border: 1px solid rgba(74, 222, 128, 0.1);
            border-radius: 16px;
            backdrop-filter: blur(20px);
            transition: all 0.3s ease;
        }

        .glass-card:hover {
            border-color: rgba(74, 222, 128, 0.25);
            box-shadow: 0 8px 32px rgba(74, 222, 128, 0.08);
        }

        .stat-card {
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.3) 100%);
            border: 1px solid rgba(74, 222, 128, 0.08);
            border-radius: 12px;
            padding: 16px;
            transition: all 0.3s ease;
        }

        .stat-card:hover {
            transform: translateY(-2px);
            border-color: rgba(74, 222, 128, 0.2);
            box-shadow: 0 4px 20px rgba(74, 222, 128, 0.06);
        }

        .pulse-dot {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #4ade80;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.5); }
            70% { box-shadow: 0 0 0 8px rgba(74, 222, 128, 0); }
            100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
        }

        @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
        }

        .loading-shimmer {
            background: linear-gradient(90deg, rgba(30,41,59,0.4) 25%, rgba(74,222,128,0.1) 50%, rgba(30,41,59,0.4) 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
            border-radius: 8px;
        }

        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .fade-in-up {
            animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes spin-slow {
            to { transform: rotate(360deg); }
        }

        .spin-slow {
            animation: spin-slow 2s linear infinite;
        }

        .gradient-text {
            background: linear-gradient(135deg, #4ade80, #22d3ee);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .glow-border {
            box-shadow: 0 0 20px rgba(74, 222, 128, 0.15), inset 0 0 20px rgba(74, 222, 128, 0.05);
        }

        .ai-badge {
            background: linear-gradient(135deg, rgba(74, 222, 128, 0.15), rgba(34, 211, 238, 0.15));
            border: 1px solid rgba(74, 222, 128, 0.25);
            border-radius: 20px;
            padding: 4px 12px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            color: #4ade80;
        }

        .topbar {
            position: fixed;
            top: 0;
            left: 0;
            right: 400px;
            z-index: 999;
            padding: 16px 24px;
            background: linear-gradient(180deg, rgba(2, 6, 23, 0.8) 0%, rgba(2, 6, 23, 0) 100%);
            pointer-events: none;
        }

        .topbar > * {
            pointer-events: auto;
        }

        .leaflet-popup-content-wrapper {
            background: rgba(15, 23, 42, 0.95) !important;
            border: 1px solid rgba(74, 222, 128, 0.2) !important;
            border-radius: 12px !important;
            color: #e2e8f0 !important;
            backdrop-filter: blur(20px) !important;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5) !important;
        }

        .leaflet-popup-tip {
            background: rgba(15, 23, 42, 0.95) !important;
            border: 1px solid rgba(74, 222, 128, 0.2) !important;
        }

        .leaflet-popup-content {
            margin: 16px !important;
            font-family: 'Inter', sans-serif !important;
        }
    </style>
</head>
<body>
    {{-- Top Bar --}}
    <div class="topbar">
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-agro-500/20">
                <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
            </div>
            <div>
                <h1 class="text-lg font-bold tracking-tight">
                    <span class="gradient-text">AgroEye</span>
                </h1>
                <p class="text-[11px] text-slate-400 tracking-wide">PRECISION AGRICULTURE · LEMBANG</p>
            </div>
        </div>
    </div>

    {{-- Map --}}
    <div id="map"></div>

    {{-- Sidebar --}}
    <div class="sidebar" id="sidebar">
        <div class="p-6 space-y-5">
            {{-- Sidebar Header --}}
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-base font-bold text-white tracking-tight">Panel Analisis</h2>
                    <p class="text-xs text-slate-400 mt-0.5">Klik blok lahan pada peta</p>
                </div>
                <div class="ai-badge flex items-center gap-1.5">
                    <span class="pulse-dot"></span>
                    <span>AI Active</span>
                </div>
            </div>

            {{-- Initial State --}}
            <div id="initial-state" class="space-y-4">
                <div class="glass-card p-8 text-center">
                    <div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-agro-500/10 to-cyan-400/10 border border-agro-500/20 flex items-center justify-center">
                        <svg class="w-10 h-10 text-agro-400 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
                        </svg>
                    </div>
                    <h3 class="text-sm font-semibold text-white mb-1.5">Pilih Blok Lahan</h3>
                    <p class="text-xs text-slate-400 leading-relaxed">Klik area polygon hijau pada peta untuk menjalankan analisis prediksi AI secara real-time.</p>
                </div>

                {{-- Quick Info Cards --}}
                <div class="grid grid-cols-2 gap-3">
                    <div class="stat-card text-center">
                        <div class="text-lg mb-1">🛰️</div>
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider">Citra</p>
                        <p class="text-sm font-bold text-white mt-0.5">Satelit</p>
                    </div>
                    <div class="stat-card text-center">
                        <div class="text-lg mb-1">📍</div>
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider">Lokasi</p>
                        <p class="text-sm font-bold text-white mt-0.5">Lembang</p>
                    </div>
                    <div class="stat-card text-center">
                        <div class="text-lg mb-1">🤖</div>
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider">AI Model</p>
                        <p class="text-sm font-bold text-white mt-0.5">Gemini</p>
                    </div>
                    <div class="stat-card text-center">
                        <div class="text-lg mb-1">📊</div>
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider">Data</p>
                        <p class="text-sm font-bold text-white mt-0.5">Real-time</p>
                    </div>
                </div>
            </div>

            {{-- Loading State --}}
            <div id="loading-state" class="hidden space-y-4">
                <div class="glass-card p-8 text-center glow-border">
                    <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-agro-500/20 to-cyan-400/20 border border-agro-500/30 flex items-center justify-center">
                        <svg class="w-8 h-8 text-agro-400 spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                        </svg>
                    </div>
                    <h3 class="text-sm font-semibold text-white mb-1">Menganalisis Lahan...</h3>
                    <p class="text-xs text-slate-400">Memproses data cuaca, harga & AI</p>
                </div>

                <div class="space-y-3">
                    <div class="loading-shimmer h-20 w-full"></div>
                    <div class="loading-shimmer h-20 w-full"></div>
                    <div class="loading-shimmer h-32 w-full"></div>
                </div>
            </div>

            {{-- Result State --}}
            <div id="result-state" class="hidden space-y-4">
                {{-- Status Header --}}
                <div class="glass-card p-4 glow-border">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500 to-emerald-400 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                        </div>
                        <div>
                            <p class="text-xs text-agro-400 font-semibold uppercase tracking-wider">Analisis Selesai</p>
                            <p class="text-sm font-bold text-white" id="result-komoditas">—</p>
                        </div>
                    </div>
                </div>

                {{-- Weather Card --}}
                <div class="stat-card flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                        <span class="text-lg">🌧️</span>
                    </div>
                    <div class="min-w-0">
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider">Kondisi Cuaca</p>
                        <p class="text-sm font-semibold text-white mt-0.5" id="result-cuaca">—</p>
                    </div>
                </div>

                {{-- Stats Grid --}}
                <div class="grid grid-cols-2 gap-3">
                    <div class="stat-card">
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Harga Pasar</p>
                        <p class="text-lg font-bold text-cyan-400" id="result-harga">—</p>
                        <p class="text-[10px] text-slate-500">per kilogram</p>
                    </div>
                    <div class="stat-card">
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Est. Tonase</p>
                        <p class="text-lg font-bold text-agro-400" id="result-tonase">—</p>
                        <p class="text-[10px] text-slate-500">ton hasil panen</p>
                    </div>
                </div>

                {{-- Revenue Card --}}
                <div class="glass-card p-4">
                    <div class="flex items-center gap-2 mb-2">
                        <span class="text-sm">💰</span>
                        <p class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Potensi Pendapatan</p>
                    </div>
                    <p class="text-2xl font-black gradient-text" id="result-pendapatan">—</p>
                </div>

                {{-- AI Recommendation --}}
                <div class="glass-card p-4 border-agro-500/20">
                    <div class="flex items-center gap-2 mb-3">
                        <div class="w-6 h-6 rounded-lg bg-gradient-to-br from-agro-500/20 to-cyan-400/20 flex items-center justify-center">
                            <span class="text-xs">🤖</span>
                        </div>
                        <p class="text-[10px] text-agro-400 uppercase tracking-wider font-bold">Rekomendasi AI · Gemini</p>
                    </div>
                    <div class="bg-agro-950/30 rounded-xl p-4 border border-agro-500/10">
                        <p class="text-sm text-slate-200 leading-relaxed" id="result-rekomendasi">—</p>
                    </div>
                </div>

                {{-- Refresh Button --}}
                <button onclick="resetSidebar()" class="w-full py-3 rounded-xl bg-gradient-to-r from-agro-600/20 to-cyan-600/20 border border-agro-500/20 text-agro-400 text-xs font-semibold uppercase tracking-wider hover:from-agro-600/30 hover:to-cyan-600/30 hover:border-agro-500/30 transition-all duration-300">
                    ↻ Analisis Ulang
                </button>
            </div>

            {{-- Footer --}}
            <div class="pt-4 border-t border-slate-800/50">
                <div class="flex items-center justify-between text-[10px] text-slate-500">
                    <span>AgroEye v1.0</span>
                    <span>Desa Lembang · 2026</span>
                </div>
            </div>
        </div>
    </div>

    {{-- Leaflet JS --}}
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

    <script>
        // Initialize Map
        const map = L.map('map', {
            zoomControl: false
        }).setView([-6.814, 107.618], 17);

        // Zoom Control (top-left)
        L.control.zoom({ position: 'topleft' }).addTo(map);

        // Satellite Tile Layer
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '&copy; Esri &mdash; AgroEye Smart Farming',
            maxZoom: 22,
        }).addTo(map);

        // Labels overlay for readability
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 22,
            opacity: 0.6,
        }).addTo(map);

        // Polygon Coordinates (Lembang farm block)
        const polygonCoords = [
            [-6.8135, 107.6175],
            [-6.8135, 107.6185],
            [-6.8145, 107.6188],
            [-6.8148, 107.6178],
            [-6.8135, 107.6175]
        ];

        // Draw Polygon
        const farmPolygon = L.polygon(polygonCoords, {
            color: '#4ade80',
            fillColor: '#22c55e',
            fillOpacity: 0.25,
            weight: 2.5,
            dashArray: null,
            className: 'farm-polygon'
        }).addTo(map);

        // Polygon popup
        farmPolygon.bindPopup(`
            <div style="min-width: 180px;">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                    <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#22c55e,#06b6d4);display:flex;align-items:center;justify-content:center;">
                        <span style="font-size:16px;">🌿</span>
                    </div>
                    <div>
                        <div style="font-size:13px;font-weight:700;color:#f1f5f9;">Blok A — Lembang</div>
                        <div style="font-size:10px;color:#94a3b8;">Klik untuk analisis AI</div>
                    </div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <div style="background:rgba(74,222,128,0.08);border-radius:6px;padding:6px 8px;">
                        <div style="font-size:9px;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">Tanaman</div>
                        <div style="font-size:12px;font-weight:600;color:#4ade80;">Tomat</div>
                    </div>
                    <div style="background:rgba(74,222,128,0.08);border-radius:6px;padding:6px 8px;">
                        <div style="font-size:9px;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">Luas</div>
                        <div style="font-size:12px;font-weight:600;color:#4ade80;">1.2 Ha</div>
                    </div>
                </div>
            </div>
        `);

        // Polygon hover effects
        farmPolygon.on('mouseover', function() {
            this.setStyle({
                fillOpacity: 0.45,
                weight: 3,
                color: '#86efac'
            });
        });

        farmPolygon.on('mouseout', function() {
            this.setStyle({
                fillOpacity: 0.25,
                weight: 2.5,
                color: '#4ade80'
            });
        });

        // Click handler — trigger AI prediction
        farmPolygon.on('click', function() {
            showLoading();

            fetch('/api/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    crop: 'tomat',
                    area_size: 1.2
                })
            })
            .then(response => response.json())
            .then(data => {
                hideLoading();
                renderResults(data);
            })
            .catch(error => {
                hideLoading();
                console.error('API Error:', error);
                renderResults({
                    success: false,
                    komoditas: 'tomat',
                    cuaca: 'Data tidak tersedia',
                    harga_terkini_rp: 0,
                    estimasi_tonase: 0,
                    estimasi_pendapatan_rp: 0,
                    rekomendasi_ai: 'Gagal memuat data. Silakan coba lagi.'
                });
            });
        });

        // UI State Management
        function showLoading() {
            document.getElementById('initial-state').classList.add('hidden');
            document.getElementById('result-state').classList.add('hidden');
            document.getElementById('loading-state').classList.remove('hidden');
        }

        function hideLoading() {
            document.getElementById('loading-state').classList.add('hidden');
        }

        function renderResults(data) {
            const resultDiv = document.getElementById('result-state');
            resultDiv.classList.remove('hidden');
            resultDiv.classList.add('fade-in-up');

            document.getElementById('result-komoditas').textContent =
                `Komoditas: ${capitalizeFirst(data.komoditas || 'Tomat')}`;

            document.getElementById('result-cuaca').textContent =
                data.cuaca || '—';

            document.getElementById('result-harga').textContent =
                `Rp ${formatNumber(data.harga_terkini_rp || 0)}`;

            document.getElementById('result-tonase').textContent =
                `${data.estimasi_tonase || 0} Ton`;

            document.getElementById('result-pendapatan').textContent =
                `Rp ${formatNumber(data.estimasi_pendapatan_rp || 0)}`;

            document.getElementById('result-rekomendasi').textContent =
                data.rekomendasi_ai || 'Tidak ada rekomendasi.';
        }

        function resetSidebar() {
            document.getElementById('result-state').classList.add('hidden');
            document.getElementById('result-state').classList.remove('fade-in-up');
            document.getElementById('loading-state').classList.add('hidden');
            document.getElementById('initial-state').classList.remove('hidden');
        }

        // Utilities
        function formatNumber(num) {
            return new Intl.NumberFormat('id-ID').format(num);
        }

        function capitalizeFirst(str) {
            return str.charAt(0).toUpperCase() + str.slice(1);
        }
    </script>
</body>
</html>
