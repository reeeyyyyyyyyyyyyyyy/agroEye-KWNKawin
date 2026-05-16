<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PanganJabarService
{
    public function getListKomoditas(): array
    {
        return Cache::remember('pangan_jabar_komoditas', 3600, function () {
            try {
                $response = Http::timeout(15)->get(env('JABAR_PANGAN_API_URL'));

                if ($response->successful()) {
                    return $response->json() ?? [];
                }

                Log::warning('Pangan Jabar API response not successful', [
                    'status' => $response->status(),
                ]);

                return [];
            } catch (\Exception $e) {
                Log::error('Pangan Jabar API error: ' . $e->getMessage());
                return [];
            }
        });
    }

    public function getHargaSpesifik(string $namaKomoditas): int
    {
        $fallback = 8500;

        try {
            $data = $this->getListKomoditas();

            if (empty($data) || !is_array($data)) {
                return $fallback;
            }

            $listData = $data['data'] ?? $data;

            if (!is_array($listData)) {
                return $fallback;
            }

            foreach ($listData as $item) {
                $nama = $item['nama_komoditas'] ?? $item['name'] ?? $item['nama'] ?? '';

                if (stripos($nama, $namaKomoditas) !== false) {
                    $harga = $item['harga_rata_rata'] ?? $item['harga'] ?? $item['avg_price'] ?? null;

                    if ($harga !== null) {
                        return (int) $harga;
                    }
                }
            }

            return $fallback;
        } catch (\Exception $e) {
            Log::error('Error parsing harga komoditas: ' . $e->getMessage());
            return $fallback;
        }
    }
}
