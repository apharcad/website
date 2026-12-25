@php
    $meta = $page['props']['meta'] ?? null;
    $title = $meta['title'] ?? 'Apharcad Technologies';
    $contact = config('site.contact');

    // Social sites keep a picture for as long as its address stays the same, so a new one gets a new address.
    $file = 'images/social/'.($card ?? 'home').'.jpg';
    $picture = $meta && is_file(public_path($file)) ? asset($file).'?v='.substr(md5_file(public_path($file)), 0, 8) : null;

    // Only account pages build links with Ziggy.
    $needsRoutes = Str::startsWith($page['component'], ['Auth/', 'Profile/', 'Dashboard']);

    // Kept in this block because Blade reads '@context' in a template as a directive.
    $organization = [
        '@context' => 'https://schema.org',
        '@type' => 'Organization',
        'name' => 'Apharcad Technologies',
        'url' => url('/'),
        'logo' => asset('images/icon-512.png'),
        'email' => $contact['email'],
        'telephone' => $contact['phone'],
        'address' => ['@type' => 'PostalAddress', 'addressLocality' => 'Ho', 'addressCountry' => 'GH'],
    ];
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#4a0082">

        {{-- The server renderer supplies these tags itself when it is running. --}}
        <x-inertia::head>
            <title data-inertia>{{ $title }}</title>
            @if ($meta)
                <meta name="description" content="{{ $meta['description'] }}" data-inertia="description">
                <link rel="canonical" href="{{ $meta['url'] }}" data-inertia="canonical">
                <meta property="og:title" content="{{ $title }}" data-inertia="og-title">
                <meta property="og:description" content="{{ $meta['description'] }}" data-inertia="og-description">
                <meta property="og:url" content="{{ $meta['url'] }}" data-inertia="og-url">
            @endif
        </x-inertia::head>
        @if ($meta)
            <meta property="og:type" content="website">
            <meta property="og:site_name" content="Apharcad Technologies">
            @if ($picture)
                <meta property="og:image" content="{{ $picture }}">
                <meta property="og:image:type" content="image/jpeg">
                <meta property="og:image:width" content="1200">
                <meta property="og:image:height" content="630">
                <meta property="og:image:alt" content="{{ $title }}">
                <meta name="twitter:image" content="{{ $picture }}">
                <meta name="twitter:image:alt" content="{{ $title }}">
            @endif
            <meta name="twitter:card" content="summary_large_image">
            <meta name="twitter:title" content="{{ $title }}">
            <meta name="twitter:description" content="{{ $meta['description'] }}">
            <script type="application/ld+json">{!! json_encode($organization, JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) !!}</script>
        @endif

        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="icon" href="/favicon.ico" sizes="32x32">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        <!-- Scripts -->
        @if ($needsRoutes)
            @routes
        @endif
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    </head>
    <body class="font-sans antialiased">
        @if (! app(\Inertia\Ssr\SsrState::class)->dispatch())
            <noscript>
                <div class="site wrap py-12">
                    <p class="title-lg">Apharcad Technologies</p>
                    <p class="lede mt-4">We design, build and look after websites, apps and business systems.</p>
                    <p class="lede mt-4">This page needs JavaScript. You can still reach us on <a class="link" href="tel:{{ str_replace(' ', '', $contact['phone']) }}">{{ $contact['phone'] }}</a> or at <a class="link" href="mailto:{{ $contact['email'] }}">{{ $contact['email'] }}</a>.</p>
                </div>
            </noscript>
        @endif
        <x-inertia::app />
    </body>
</html>
