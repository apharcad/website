<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Account pages build links with Ziggy, which only exists in the browser.
     *
     * @var array<int, string>
     */
    protected $withoutSsr = [
        'login', 'register', 'forgot-password', 'reset-password/*',
        'verify-email', 'confirm-password', 'dashboard', 'profile',
    ];

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'contact' => config('site.contact'),
        ];
    }
}
