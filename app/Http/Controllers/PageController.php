<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return $this->page('Home', config('site.pages.home'));
    }

    public function product(string $product): Response
    {
        $meta = config("site.products.{$product}");

        abort_if($meta === null, 404);

        return $this->page('Products/Show', $meta, ['slug' => $product]);
    }

    public function services(): Response
    {
        return $this->page('Services/Index', config('site.pages.services'));
    }

    public function service(string $service): Response
    {
        $meta = config("site.services.{$service}");

        abort_if($meta === null, 404);

        return $this->page('Services/Show', $meta, ['slug' => $service]);
    }

    public function about(): Response
    {
        return $this->page('About/Index', config('site.pages.about'));
    }

    public function contact(Request $request): Response
    {
        $topics = config('site.topics');
        $about = $request->query('about');

        return $this->page('Contact/Index', config('site.pages.contact'), [
            'topics' => $topics,
            'topic' => is_string($about) && isset($topics[$about]) ? $about : '',
        ]);
    }

    public function privacy(): Response
    {
        return $this->page('Privacy', config('site.pages.privacy'));
    }

    public function sitemap(): HttpResponse
    {
        $urls = [
            route('home'),
            route('services'),
            ...array_map(fn (string $slug) => route('services.show', $slug), array_keys(config('site.services'))),
            ...array_map(fn (string $slug) => route('products.show', $slug), array_keys(config('site.products'))),
            route('about'),
            route('contact'),
            route('privacy'),
        ];

        return response()
            ->view('sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml');
    }

    /**
     * @param  array{title: string, description: string}  $meta
     * @param  array<string, mixed>  $props
     */
    private function page(string $component, array $meta, array $props = []): Response
    {
        return Inertia::render($component, [
            ...$props,
            'meta' => [...$meta, 'url' => url()->current()],
        ]);
    }
}
