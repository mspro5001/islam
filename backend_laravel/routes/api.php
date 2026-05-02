<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AppBuilderController;
use App\Models\AppConfig;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Endpoint to receive App Config from frontend and trigger GitHub builder
Route::post('/build-app', [AppBuilderController::class, 'triggerBuild']);

// OTA Updates Endpoint
Route::get('/v1/app-config/{app_id}', function ($app_id) {
    $app = AppConfig::find($app_id);
    if (!$app) {
        return response()->json(['message' => 'App not found'], 404);
    }
    return response()->json($app);
});

// App Tracking Status
Route::get('/v1/app-status/{app_id}', function ($app_id) {
    $app = AppConfig::find($app_id);
    if (!$app) {
        return response()->json(['message' => 'App not found'], 404);
    }
    return response()->json($app);
});

// List All Apps
Route::get('/v1/apps', function () {
    return response()->json(AppConfig::orderBy('created_at', 'desc')->get());
});

// GitHub Actions Webhook (Secured)
Route::post('/v1/app-completed/{app_id}', function (Illuminate\Http\Request $request, $app_id) {
    if ($request->header('Authorization') !== 'Bearer ' . env('WEBHOOK_SECRET', 'secret123')) {
        return response()->json(['message' => 'Unauthorized Access'], 401);
    }

    $app = AppConfig::find($app_id);
    if ($app) {
        $app->update([
            'build_status' => 'completed',
            'download_url' => $request->download_url,
        ]);
        return response()->json(['message' => 'Updated Successfully']);
    }
    return response()->json(['message' => 'App not found'], 404);
});
