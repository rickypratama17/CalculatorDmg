<?php

use App\Http\Controllers\GenshinController;
use Illuminate\Support\Facades\Route;

Route::get("/", function () {
    return view('layouts.app');
});