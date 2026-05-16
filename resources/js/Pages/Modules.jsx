import MainLayout from '../Layouts/MainLayout';

const modules = [
    {
        title: 'Apa Itu Precision Agriculture?',
        emoji: '🎯',
        content: 'Precision Agriculture (Pertanian Presisi) adalah pendekatan manajemen lahan yang menggunakan teknologi informasi untuk memastikan bahwa tanaman dan tanah menerima tepat apa yang mereka butuhkan — untuk kesehatan dan produktivitas optimal. Teknologi ini mencakup sensor IoT, citra drone, GPS, dan analisis data berbasis AI.',
        color: 'from-agro-500/10 to-emerald-500/10 border-agro-500/15',
    },
    {
        title: 'Membaca Peta DEM (Digital Elevation Model)',
        emoji: '🗻',
        content: 'DEM adalah representasi digital dari permukaan tanah yang menunjukkan elevasi (ketinggian) di setiap titik. Warna terang menunjukkan area tinggi, warna gelap menunjukkan area rendah. Kemiringan lereng dihitung dari perbedaan elevasi antar titik. Lereng > 25° berpotensi rawan erosi dan membutuhkan teknik terasering.',
        color: 'from-blue-500/10 to-cyan-500/10 border-blue-500/15',
    },
    {
        title: 'Analisis Risiko Erosi',
        emoji: '⚠️',
        content: 'Erosi tanah terjadi ketika lapisan atas tanah terkikis oleh air hujan atau angin. Faktor utama: kemiringan lereng, intensitas curah hujan, jenis tanah, dan tutupan vegetasi. Lahan di Lembang dengan kemiringan > 15° harus menerapkan teknik konservasi seperti terasering, mulsa, dan tanaman penutup tanah.',
        color: 'from-amber-500/10 to-orange-500/10 border-amber-500/15',
    },
    {
        title: 'Panduan Panen Tomat Optimal',
        emoji: '🍅',
        content: 'Tomat di dataran tinggi Lembang (1.200-1.500 mdpl) memiliki siklus panen 70-80 hari setelah tanam. Panen ideal dilakukan pagi hari saat embun sudah kering. Indikator kematangan: warna merata 80%, tekstur sedikit lunak saat ditekan ringan. Suhu ideal penyimpanan pasca-panen: 12-15°C.',
        color: 'from-red-500/10 to-rose-500/10 border-red-500/15',
    },
    {
        title: 'Integrasi Drone & Orthomosaic',
        emoji: '🛸',
        content: 'Drone pemetaan menghasilkan ratusan foto udara yang kemudian diproses menggunakan software fotogrametri (seperti Agisoft Metashape) menjadi Orthomosaic — peta foto beresolusi tinggi yang telah terkoreksi secara geometris. Data ini menjadi dasar untuk analisis NDVI, deteksi stres tanaman, dan perencanaan irigasi presisi.',
        color: 'from-violet-500/10 to-purple-500/10 border-violet-500/15',
    },
    {
        title: 'Demokratisasi Teknologi (Sila ke-5)',
        emoji: '🤝',
        content: 'AgroEye mengaktualisasikan Sila ke-5 Pancasila: Keadilan Sosial bagi Seluruh Rakyat Indonesia. Platform ini dirancang agar teknologi pertanian presisi yang biasanya hanya tersedia untuk industri besar dapat diakses oleh petani kecil dan pemerintah desa. Melalui antarmuka yang sederhana dan bahasa Indonesia, setiap petani di Lembang dapat membuat keputusan berbasis data.',
        color: 'from-agro-500/10 to-cyan-500/10 border-agro-500/15',
    },
];

export default function Modules() {
    return (
        <MainLayout>
            <div className="min-h-screen p-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agro-500/20 to-cyan-500/20 border border-agro-500/20 flex items-center justify-center">
                            <span className="text-lg">📚</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold text-white">Modul Edukasi</h1>
                            <p className="text-sm text-slate-400">Panduan Precision Agriculture & cara membaca data geospasial</p>
                        </div>
                    </div>
                </div>

                {/* Module Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {modules.map((mod, i) => (
                        <div
                            key={i}
                            className={`p-6 rounded-2xl bg-gradient-to-br ${mod.color} border backdrop-blur-sm hover:shadow-lg hover:shadow-agro-500/5 transition-all duration-300 group`}
                            style={{ animation: `fadeUp .4s ${i * 0.08}s ease both` }}
                        >
                            <div className="flex items-start gap-3 mb-3">
                                <span className="text-2xl mt-0.5">{mod.emoji}</span>
                                <h3 className="text-base font-bold text-white group-hover:text-agro-300 transition-colors">{mod.title}</h3>
                            </div>
                            <p className="text-sm text-slate-300 leading-relaxed pl-9">{mod.content}</p>
                        </div>
                    ))}
                </div>

                {/* Footer Note */}
                <div className="mt-8 p-5 rounded-2xl bg-dark-700/30 border border-white/5 text-center">
                    <p className="text-xs text-slate-500">Konten edukasi disusun oleh Tim AgroEye · Telkom University · 2026</p>
                </div>
            </div>
            <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </MainLayout>
    );
}
