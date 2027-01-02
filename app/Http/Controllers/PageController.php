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
        return $this->page('Home', 'home', config('site.pages.home'));
    }

    public function product(string $product): Response
    {
        $meta = config("site.products.{$product}");

        abort_if($meta === null, 404);

        return $this->page('Products/Show', "product-{$product}", $meta, ['slug' => $product]);
    }

    public function services(): Response
    {
        return $this->page('Services/Index', 'services', config('site.pages.services'));
    }

    public function service(string $service): Response
    {
        $meta = config("site.services.{$service}");

        abort_if($meta === null, 404);

        return $this->page('Services/Show', "service-{$service}", $meta, ['slug' => $service]);
    }

    public function about(): Response
    {
        return $this->page('About/Index', 'about', config('site.pages.about'));
    }

    public function contact(Request $request): Response
    {
        $topics = config('site.topics');
        $about = $request->query('about');

        return $this->page('Contact/Index', 'contact', config('site.pages.contact'), [
            'topics' => $topics,
            'topic' => is_string($about) && isset($topics[$about]) ? $about : '',
        ]);
    }

    public function privacy(): Response
    {
        return $this->page('Privacy', 'privacy', config('site.pages.privacy'));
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
     * @param  string  $card  The page's picture in public/images/social, without ".jpg".
     * @param  array{title: string, description: string}  $meta
     * @param  array<string, mixed>  $props
     */
    private function page(string $component, string $card, array $meta, array $props = []): Response
    {
        return Inertia::render($component, [
            ...$props,
            'meta' => [...$meta, 'url' => url()->current()],
        ])->withViewData('card', $card);
    }
}
