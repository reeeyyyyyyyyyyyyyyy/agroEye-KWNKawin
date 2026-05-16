<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LandBlock extends Model
{
    protected $fillable = [
        'block_name',
        'crop_type',
        'area_hectares',
        'elevation_angle_degree',
        'risk_status',
        'polygon_area',
    ];

    protected $casts = [
        'area_hectares' => 'decimal:2',
        'elevation_angle_degree' => 'decimal:1',
    ];
}
