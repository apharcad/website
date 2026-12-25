<?php

namespace App\Console\Commands;

use App\Models\ContactMessage;
use Illuminate\Console\Command;

class SendContactMessages extends Command
{
    protected $signature = 'contact:send {--list : Show the messages without emailing them}';

    protected $description = 'Email contact messages that were saved but never emailed';

    public function handle(): int
    {
        $messages = ContactMessage::whereNull('emailed_at')->oldest()->get();

        if ($messages->isEmpty()) {
            $this->info('Every contact message has been emailed.');

            return self::SUCCESS;
        }

        if ($this->option('list')) {
            $this->table(
                ['Received', 'Name', 'Phone', 'Email', 'Reply by', 'About'],
                $messages->map(fn (ContactMessage $message) => [
                    $message->created_at, $message->name, $message->phone, $message->email, $message->reply_by, $message->topicLabel(),
                ]),
            );

            return self::SUCCESS;
        }

        $sent = $messages->filter(fn (ContactMessage $message) => $message->notifyTeam())->count();

        $this->line("Emailed {$sent} of {$messages->count()} messages.");

        return $sent === $messages->count() ? self::SUCCESS : self::FAILURE;
    }
}
