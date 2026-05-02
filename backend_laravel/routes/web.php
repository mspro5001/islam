<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'status' => 'success',
        'message' => 'API Engine is Live - Waiting for Commands',
        'code' => 200
    ]);
});
