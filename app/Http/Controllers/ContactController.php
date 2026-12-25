<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

use function Illuminate\Support\defer;

class ContactController extends Controller
{
    private const MESSAGES_PER_MINUTE = 5;

    public function store(ContactRequest $request): RedirectResponse
    {
        if ($request->isSpam()) {
            return back();
        }

        // When a reply is lost on a weak connection, people send the same message again.
        // It counts as a repeat only once the first copy is saved, so a failure can be retried.
        $copy = 'contact-copy:'.hash('sha256', serialize($request->validated()));

        Cache::lock("{$copy}:lock", 10)->block(5, function () use ($request, $copy) {
            if (Cache::has($copy)) {
                return;
            }

            $message = $this->save($request);
            Cache::put($copy, true, now()->addMinutes(10));

            // Sent after the response, so a slow mail server doesn't hold up the page.
            defer(fn () => $message->notifyTeam());
        });

        return back();
    }

    private function save(ContactRequest $request): ContactMessage
    {
        // Validation has passed by now, so correcting a mistake is never limited.
        // Counting before checking keeps simultaneous requests within the limit.
        if (RateLimiter::increment("contact:{$request->ip()}") > self::MESSAGES_PER_MINUTE) {
            throw ValidationException::withMessages([
                'limit' => 'Your message wasn\'t sent, because we\'ve just had several from your connection. Try again in a minute, or call '.config('site.contact.phone').'.',
            ]);
        }

        return ContactMessage::create($request->validated());
    }
}
