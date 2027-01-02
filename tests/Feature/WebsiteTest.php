<?php

use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Vite;
use Inertia\Testing\AssertableInertia as Assert;

function enquiry(array $overrides = []): array
{
    return [
        'name' => 'Ama Mensah',
        'email' => 'ama@example.com',
        'phone' => '',
        'reply_by' => 'email',
        'topic' => 'omni-zed',
        'message' => 'We run two shops and would like a demo.',
        ...$overrides,
    ];
}

it('serves every public page with its own metadata', function (string $path, string $component, string $title) {
    $this->get($path)
        ->assertOk()
        ->assertSee("<title data-inertia>{$title}", false)
        ->assertInertia(fn (Assert $page) => $page->component($component)->has('meta.description')->has('contact.email'));
})->with([
    ['/', 'Home', 'Apharcad Technologies'],
    ['/products/teleconic', 'Products/Show', 'Teleconic |'],
    ['/products/bulk-sms', 'Products/Show', 'Teleconic Bulk SMS'],
    ['/products/omni-zed', 'Products/Show', 'Omni-Zed'],
    ['/services', 'Services/Index', 'Services'],
    ['/services/development', 'Services/Show', 'Web and app development'],
    ['/services/design', 'Services/Show', 'UI/UX design'],
    ['/services/cloud', 'Services/Show', 'Cloud and DevOps'],
    ['/services/security', 'Services/Show', 'Security and risk'],
    ['/services/marketing', 'Services/Show', 'SEO and digital marketing'],
    ['/about', 'About/Index', 'About'],
    ['/contact', 'Contact/Index', 'Contact'],
    ['/privacy', 'Privacy', 'Privacy'],
]);

it('shows the site error page for unknown addresses', function (string $path) {
    $this->get($path)
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page->component('Error')->where('status', 404));
})->with(['/products/unknown', '/products/teleconic.title', '/services/unknown', '/nowhere']);

it('falls back to a plain error page when the built assets are missing', function () {
    config(['app.debug' => false]);
    Vite::useHotFile('/nonexistent')->useBuildDirectory('missing-build');

    $this->get('/nowhere')->assertNotFound()->assertSee('Not Found');
    $this->get('/')->assertInternalServerError()->assertSee('Server Error');
});

it('keeps the maintenance mode headers on the error page', function () {
    config(['app.debug' => false]);
    Route::get('/down', fn () => abort(503, headers: ['Retry-After' => 60, 'Refresh' => 15]));

    $this->get('/down')
        ->assertServiceUnavailable()
        ->assertHeader('Retry-After', '60')
        ->assertHeader('Refresh', '15')
        ->assertInertia(fn (Assert $page) => $page->component('Error'));
});

it('redirects addresses from the previous website', function (string $from, string $to) {
    $this->get($from)->assertRedirect($to);
})->with([
    ['/products', '/#products'],
    ['/services/1', '/services/design'],
    ['/services/3', '/services/cloud'],
    ['/pages', '/'],
    ['/blog', '/'],
    ['/blog/category/Cloud', '/'],
]);

it('lists the public pages in the sitemap', function () {
    $this->get('/sitemap.xml')
        ->assertOk()
        ->assertHeader('Content-Type', 'application/xml')
        ->assertSee(route('products.show', 'omni-zed'))
        ->assertSee(route('services.show', 'development'));
});

it('preselects a known contact topic', function (string $query, string $topic) {
    $this->get("/contact?{$query}")->assertInertia(fn (Assert $page) => $page->where('topic', $topic));
})->with([['about=omni-zed', 'omni-zed'], ['about=teleconic-ecommerce', 'teleconic-ecommerce'], ['about=security', 'security'], ['about=nonsense', ''], ['about[]=omni-zed', '']]);

it('describes the company in valid structured data', function () {
    preg_match('#<script type="application/ld\+json">(.*?)</script>#s', $this->get('/')->getContent(), $match);

    expect(json_decode($match[1], true, flags: JSON_THROW_ON_ERROR))
        ->toMatchArray(['@context' => 'https://schema.org', '@type' => 'Organization', 'telephone' => '+233 207 729 714']);
});

it('sends the route list only to account pages', function () {
    $this->get('/')->assertDontSee('Ziggy', false);
    $this->get('/login')->assertSee('Ziggy', false);
});

it('gives contact details to visitors without JavaScript', function () {
    $this->get('/')->assertSeeInOrder(['<noscript>', '+233 207 729 714', 'info@apharcad.com', '</noscript>'], false);
});

it('saves an enquiry and emails it with the sender as reply-to', function () {
    config(['mail.default' => 'smtp']);
    Mail::fake();

    $this->from('/contact')->post('/contact', enquiry())->assertRedirect('/contact')->assertSessionHasNoErrors();

    $message = ContactMessage::sole();
    expect($message->topic)->toBe('omni-zed')->and($message->emailed_at)->not->toBeNull();

    Mail::assertSent(ContactMessageReceived::class, fn (ContactMessageReceived $mail) => $mail->hasTo('info@apharcad.com')
        && $mail->hasReplyTo('ama@example.com')
        && $mail->hasSubject('Website enquiry: Omni-Zed'));
});

it('accepts a phone number without an email address', function () {
    config(['mail.default' => 'smtp']);
    Mail::fake();

    $this->post('/contact', enquiry(['email' => '', 'phone' => '020 000 0000', 'reply_by' => 'call']))->assertSessionHasNoErrors();

    expect(ContactMessage::sole()->email)->toBeNull();
    Mail::assertSent(ContactMessageReceived::class, fn (ContactMessageReceived $mail) => $mail->replyTo === []);
    (new ContactMessageReceived(ContactMessage::sole()))->assertSeeInText('Call 020 000 0000 to answer.');
});

it('keeps only the detail needed for the chosen reply', function () {
    config(['mail.default' => 'smtp']);
    Mail::fake();

    // The email box still holds a half-typed address from before they chose WhatsApp.
    $this->post('/contact', enquiry(['reply_by' => 'whatsapp', 'phone' => '020 000 0000', 'email' => 'ama@']))->assertSessionHasNoErrors();

    $message = ContactMessage::sole();
    expect($message->email)->toBeNull()->and($message->reply_by)->toBe('whatsapp');
    (new ContactMessageReceived($message))->assertSeeInText('asked for an answer on WhatsApp: 020 000 0000');
});

it('does not mark an enquiry as emailed when mail only goes to the log', function () {
    config(['mail.default' => 'log']);
    app()->detectEnvironment(fn () => 'production');
    Mail::fake();
    Log::shouldReceive('warning')->once();

    $message = ContactMessage::create(enquiry());

    expect($message->notifyTeam())->toBeFalse()->and($message->fresh()->emailed_at)->toBeNull();
});

it('emails saved enquiries that were missed', function () {
    config(['mail.default' => 'smtp']);
    Mail::fake();
    ContactMessage::create(enquiry());
    ContactMessage::create(enquiry(['emailed_at' => now()]));

    $this->artisan('contact:send --list')->expectsOutputToContain('Ama Mensah')->assertSuccessful();
    Mail::assertNothingSent();

    $this->artisan('contact:send')->expectsOutputToContain('Emailed 1 of 1')->assertSuccessful();
    Mail::assertSentCount(1);
    $this->artisan('contact:send')->expectsOutputToContain('Every contact message')->assertSuccessful();
});

it('writes the enquiry into the email without escaping it', function () {
    $mail = new ContactMessageReceived(ContactMessage::create(enquiry(['message' => "It's for Ama & Sons"])));

    $mail->assertSeeInText("It's for Ama & Sons");
});

it('keeps an enquiry when the email cannot be sent', function () {
    Mail::shouldReceive('to->send')->andThrow(new RuntimeException('Mail server unavailable'));

    $this->from('/contact')->post('/contact', enquiry())->assertRedirect('/contact')->assertSessionHasNoErrors();

    expect(ContactMessage::sole()->emailed_at)->toBeNull();
});

it('rejects an incomplete enquiry', function (array $overrides, string $field) {
    $this->post('/contact', enquiry($overrides))->assertSessionHasErrors($field);

    expect(ContactMessage::count())->toBe(0);
})->with([
    [['name' => ''], 'name'],
    [['email' => 'not-an-email'], 'email'],
    [['email' => 'ama@gmail'], 'email'],
    [['email' => ''], 'email'],
    [['reply_by' => ''], 'reply_by'],
    [['reply_by' => 'letter'], 'reply_by'],
    [['reply_by' => 'call'], 'phone'],
    [['reply_by' => 'whatsapp', 'phone' => ''], 'phone'],
    [['reply_by' => 'call', 'phone' => 'call me'], 'phone'],
    [['reply_by' => 'call', 'phone' => '12345'], 'phone'],
    [['topic' => 'unknown'], 'topic'],
    [['message' => 'Hi'], 'message'],
]);

it('discards submissions that fill in the hidden field', function () {
    Mail::fake();

    $this->from('/contact')->post('/contact', enquiry(['website' => 'https://spam.example']))->assertRedirect('/contact');

    expect(ContactMessage::count())->toBe(0);
    Mail::assertNothingSent();
});

it('limits accepted enquiries but not corrections', function () {
    Mail::fake();

    foreach (range(1, 6) as $attempt) {
        $this->post('/contact', enquiry(['name' => '']))->assertSessionHasErrors('name');
    }

    foreach (range(1, 5) as $attempt) {
        $this->post('/contact', enquiry(['name' => "Ama {$attempt}"]))->assertSessionHasNoErrors();
    }

    $this->post('/contact', enquiry())->assertSessionHasErrors('limit');
    expect(ContactMessage::count())->toBe(5);

    // A refused message isn't mistaken for one that was already sent.
    $this->travel(61)->seconds();
    $this->post('/contact', enquiry())->assertSessionHasNoErrors();
    expect(ContactMessage::count())->toBe(6);
});

it('saves a repeated enquiry once', function () {
    config(['mail.default' => 'smtp']);
    Mail::fake();

    $this->post('/contact', enquiry())->assertSessionHasNoErrors();
    $this->post('/contact', enquiry())->assertSessionHasNoErrors();

    expect(ContactMessage::count())->toBe(1);
    Mail::assertSentCount(1);
});

it('never emails an enquiry twice', function () {
    config(['mail.default' => 'smtp']);
    Mail::fake();
    $message = ContactMessage::create(enquiry());
    $loadedEarlier = ContactMessage::sole();

    $lock = Cache::lock("contact-message:{$message->id}", 300);
    $lock->get();
    expect($message->notifyTeam())->toBeFalse();
    Mail::assertNothingSent();
    $lock->release();

    expect($message->notifyTeam())->toBeTrue()->and($loadedEarlier->notifyTeam())->toBeTrue();
    Mail::assertSentCount(1);
});

it('gives every page its own picture for social sites', function () {
    preg_match_all('#<loc>(.*?)</loc>#', $this->get('/sitemap.xml')->getContent(), $pages);

    $pictures = array_map(function (string $url) {
        $html = $this->get($url)->getContent();
        expect(preg_match('#<meta property="og:image" content="(.*?)">#', $html, $match))->toBe(1);
        expect($html)->toContain('<meta name="twitter:image" content="'.$match[1].'">');

        $file = public_path(parse_url($match[1], PHP_URL_PATH));
        // WhatsApp ignores large pictures.
        expect(array_slice(getimagesize($file), 0, 2))->toBe([1200, 630])->and(filesize($file))->toBeLessThan(300_000);

        return $file;
    }, $pages[1]);

    expect($pictures)->toHaveCount(13)->and(array_unique($pictures))->toHaveCount(13);
});

it('has every size of every photo and screenshot the pages use', function () {
    $source = collect(File::allFiles(resource_path('js')))->map->getContents()->implode("\n");

    preg_match_all('/(?:image: |<Photo name=|hero: \[|story: \[)"((?:company|teleconic|omni|store|sms|service)-[a-z]+)"/', $source, $photos);
    expect($photos[1])->not->toBeEmpty();

    foreach (array_unique($photos[1]) as $photo) {
        expect(public_path("images/photos/{$photo}.webp"))->toBeFile()
            ->and(public_path("images/photos/{$photo}-900.webp"))->toBeFile()
            ->and(public_path("images/photos/{$photo}-1200.webp"))->toBeFile();
    }

    preg_match_all('/file: "([a-z-]+)",\n(\s+single: true,)?/', File::get(resource_path('js/Components/Site/Work.jsx')), $screens, PREG_SET_ORDER);
    expect($screens)->not->toBeEmpty();

    foreach ($screens as $screen) {
        expect(public_path("images/work/{$screen[1]}.webp"))->toBeFile();
        if (! isset($screen[2])) {
            expect(public_path("images/work/{$screen[1]}-1000.webp"))->toBeFile();
        }
    }
});
