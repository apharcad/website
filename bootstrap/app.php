<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
            $status = $response->getStatusCode();

            // Keep Laravel's debug page for server errors during development.
            $handled = config('app.debug') ? [403, 404] : [403, 404, 500, 503];

            if ($request->expectsJson() && ! $request->inertia() || ! in_array($status, $handled, true)) {
                return $response;
            }

            try {
                $page = Inertia::render('Error', [
                    'status' => $status,
                    'contact' => config('site.contact'),
                ])->toResponse($request)->setStatusCode($status);
            } catch (Throwable $failure) {
                // The site's own page needs the built assets, which are missing during a deployment.
                report($failure);

                return $response;
            }

            // Set by `php artisan down --retry` and `--refresh`.
            foreach (['Retry-After', 'Refresh'] as $header) {
                if ($response->headers->has($header)) {
                    $page->headers->set($header, $response->headers->get($header));
                }
            }

            return $page;
        });
    })->create();
