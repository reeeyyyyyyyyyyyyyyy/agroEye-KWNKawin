<?php

namespace App\Http\Controllers;

use App\Services\PanganJabarService;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AgroEyeApiController extends Controller
{
    protected PanganJabarService $panganService;

    public function __construct(PanganJabarService $panganService)
    {
        $this->panganService = $panganService;
    }

    public function predictMulti(Request $request): JsonResponse
    {
        $crops = $request->input('crops', ['tomat']);
        $areaSize = (float) $request->input('area_size', 1.2);
        $cuaca = "Hujan Ringan, 22°C";

        $results = [];
        $summaryLines = [];

        foreach ($crops as $crop) {
            $harga = $this->panganService->getHargaSpesifik($crop);

            $baseYield = strtolower($crop) === 'tomat'
                ? $areaSize * 15
                : $areaSize * 10;

            $estimasiPendapatan = $baseYield * 1000 * $harga;

            $results[] = [
                'komoditas' => $crop,
                'harga_terkini_rp' => $harga,
                'estimasi_tonase' => round($baseYield, 2),
                'estimasi_pendapatan_rp' => round($estimasiPendapatan),
            ];

            $summaryLines[] = "- {$crop}: harga Rp {$harga}/kg, estimasi {$baseYield} ton, pendapatan Rp " . number_format($estimasiPendapatan, 0, ',', '.') . ".";
        }

        $cropList = implode(', ', $crops);
        $summaryBlock = implode("\n", $summaryLines);

        $prompt = "Saya petani di Lembang dengan lahan {$areaSize} Ha. Cuaca: {$cuaca}. Saya mempertimbangkan menanam komoditas berikut:\n{$summaryBlock}\n\nBandingkan komoditas tersebut dan berikan rekomendasi mana yang paling menguntungkan, serta analisis risiko penyakit akibat cuaca. Maksimal 5 kalimat, bahasa Indonesia.";

        $rekomendasiAi = "Rekomendasi AI tidak tersedia.";

        try {
            $result = Gemini::generativeModel(model: 'gemini-2.5-flash')->generateContent($prompt);
            $rekomendasiAi = $result->text() ?? $rekomendasiAi;
        } catch (\Exception $e) {
            $rekomendasiAi = "Gagal memuat rekomendasi AI: " . $e->getMessage();
        }

        return response()->json([
            'success' => true,
            'cuaca' => $cuaca,
            'data' => $results,
            'rekomendasi_ai' => $rekomendasiAi,
        ]);
    }

    public function chat(Request $request): JsonResponse
    {
        $message = $request->input('message', '');

        if (empty(trim($message))) {
            return response()->json(['reply' => 'Silakan masukkan pertanyaan Anda.']);
        }

        $systemContext = "Anda adalah Asisten Tani AI AgroEye, pakar pertanian presisi di Lembang, Jawa Barat. Jawab pertanyaan petani dengan bahasa Indonesia yang sopan, ringkas, dan mudah dipahami. Fokus pada pertanian, cuaca, harga komoditas, dan teknik bercocok tanam.";

        $fullPrompt = "{$systemContext}\n\nPertanyaan petani: {$message}";

        try {
            $result = Gemini::generativeModel(model: 'gemini-2.5-flash')->generateContent($fullPrompt);
            $reply = $result->text() ?? 'Maaf, saya tidak dapat memberikan jawaban saat ini.';
        } catch (\Exception $e) {
            $reply = 'Maaf, terjadi kesalahan teknis. Silakan coba lagi. (' . $e->getMessage() . ')';
        }

        return response()->json([
            'success' => true,
            'reply' => $reply,
        ]);
    }
}
