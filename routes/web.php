<?php

use App\Http\Controllers\AgroEyeApiController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Dashboard');
});

Route::get('/calculator', function () {
    return Inertia::render('Calculator');
});

Route::get('/chatbot', function () {
    return Inertia::render('Chatbot');
});

Route::get('/modules', function () {
    return Inertia::render('Modules');
});

Route::post('/api/predict', [DashboardController::class, 'getPrediction']);
Route::post('/api/predict-multi', [AgroEyeApiController::class, 'predictMulti']);
Route::post('/api/chat', [AgroEyeApiController::class, 'chat']);
