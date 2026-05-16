<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement('CREATE EXTENSION IF NOT EXISTS postgis');

        Schema::create('land_blocks', function (Blueprint $table) {
            $table->id();
            $table->string('block_name');
            $table->string('crop_type');
            $table->decimal('area_hectares', 5, 2);
            $table->decimal('elevation_angle_degree', 4, 1)->default(0.0);
            $table->string('risk_status')->default('AMAN');
            $table->geometry('polygon_area', subtype: 'polygon', srid: 4326);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('land_blocks');
    }
};
