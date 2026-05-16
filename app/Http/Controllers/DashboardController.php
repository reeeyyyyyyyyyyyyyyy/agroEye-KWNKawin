<?php

namespace App\Http\Controllers;

use App\Services\PanganJabarService;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function index(): View
    {
        return view('dashboard');
    }

    public function getPrediction(Request $request): JsonResponse
    {
        $crop = $request->input('crop', 'tomat');
        $areaSize = (float) $request->input('area_size', 1.2);

        $panganService = new PanganJabarService();
        $harga = $panganService->getHargaSpesifik($crop);

        $cuaca = "Hujan Ringan, 22°C";

        if (strtolower($crop) === 'tomat') {
            $baseYield = $areaSize * 15;
        } else {
            $baseYield = $areaSize * 10;
        }

        $estimasiPendapatan = $baseYield * 1000 * $harga;

        $prompt = "Saya petani di Lembang. Lahan saya {$areaSize} Ha ditanami {$crop}. Cuaca: {$cuaca}. Harga: Rp {$harga}/kg. Berikan rekomendasi pertanian presisi maksimal 3 kalimat mengenai risiko penyakit akibat cuaca hari ini dan apakah keputusan panen harus dilakukan hari ini atau ditunda.";

        $rekomendasiAi = "Rekomendasi AI tidak tersedia saat ini.";

        try {
            $result = Gemini::generativeModel(model: 'gemini-2.5-flash')->generateContent($prompt);
            $rekomendasiAi = $result->text() ?? $rekomendasiAi;
        } catch (\Exception $e) {
            $rekomendasiAi = "Gagal memuat rekomendasi AI: " . $e->getMessage();
        }

        return response()->json([
            'success' => true,
            'komoditas' => $crop,
            'cuaca' => $cuaca,
            'harga_terkini_rp' => $harga,
            'estimasi_tonase' => round($baseYield, 2),
            'estimasi_pendapatan_rp' => round($estimasiPendapatan),
            'rekomendasi_ai' => $rekomendasiAi,
        ]);
    }
}
