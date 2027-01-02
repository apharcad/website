<?php

namespace App\Models;

use App\Mail\ContactMessageReceived;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactMessage extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = ['name', 'email', 'phone', 'reply_by', 'topic', 'message', 'emailed_at'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['emailed_at' => 'datetime'];
    }

    /**
     * Email this message to the team. It is already saved, so a mail problem
     * is reported and the message stays marked as not emailed.
     *
     * The contact form and contact:send can reach the same message together, so
     * only the one holding the lock sends it. The other returns false.
     */
    public function notifyTeam(): bool
    {
        try {
            return Cache::lock("contact-message:{$this->id}", 300)->get(fn () => $this->sendOnce());
        } catch (Throwable $exception) {
            report($exception);

            return false;
        }
    }

    private function sendOnce(): bool
    {
        if ($this->refresh()->emailed_at) {
            return true;
        }

        Mail::to(config('site.contact.email'))->send(new ContactMessageReceived($this));

        // These mailers accept a message without delivering it to anyone.
        if (in_array(config('mail.default'), ['log', 'array'], true)) {
            if (app()->isProduction()) {
                Log::warning('A contact message was saved but not emailed, because no mail service is set up.', ['id' => $this->id]);
            }

            return false;
        }

        return $this->update(['emailed_at' => now()]);
    }

    public function topicLabel(): string
    {
        return config("site.topics.{$this->topic}", $this->topic);
    }
}
