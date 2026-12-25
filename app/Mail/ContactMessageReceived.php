<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactMessageReceived extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public ContactMessage $contact) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: $this->contact->email ? [new Address($this->contact->email, $this->contact->name)] : [],
            subject: "Website enquiry: {$this->contact->topicLabel()}",
        );
    }

    public function content(): Content
    {
        return new Content(text: 'mail.contact-message');
    }
}
