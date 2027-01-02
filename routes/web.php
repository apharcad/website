<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::controller(PageController::class)->group(function () {
    Route::get('/', 'home')->name('home');
    Route::get('/products/{product}', 'product')->where('product', '[a-z][a-z-]*')->name('products.show');
    Route::get('/services', 'services')->name('services');
    Route::get('/services/{service}', 'service')->where('service', '[a-z][a-z-]*')->name('services.show');
    Route::get('/about', 'about')->name('about');
    Route::get('/contact', 'contact')->name('contact');
    Route::get('/privacy', 'privacy')->name('privacy');
    Route::get('/sitemap.xml', 'sitemap')->name('sitemap');
});

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:30,1')
    ->name('contact.store');

// Addresses from the previous website.
Route::redirect('/products', '/#products', 301);
Route::redirect('/services/1', '/services/design', 301);
Route::redirect('/services/2', '/services/marketing', 301);
Route::redirect('/services/3', '/services/cloud', 301);
Route::redirect('/services/4', '/services/marketing', 301);
Route::redirect('/services/5', '/services/security', 301);
Route::redirect('/services/6', '/services/cloud', 301);
Route::redirect('/pages', '/', 301);
Route::redirect('/blog/{path?}', '/', 302)->where('path', '.*');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
