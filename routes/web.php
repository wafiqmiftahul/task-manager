<?php

use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect('/dashboard');
    }
    return redirect('/login');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [TaskController::class, 'index'])->name('dashboard');
    Route::post('/store', [TaskController::class, 'store'])->name('tasks.store');
    Route::post('/update/{id}', [TaskController::class, 'update'])->name('tasks.update');
    Route::post('/toggle/{id}', [TaskController::class, 'toggleStatus'])->name('tasks.toggle');
    Route::get('/delete/{id}', [TaskController::class, 'destroy'])->name('tasks.destroy');
});

require __DIR__.'/auth.php';