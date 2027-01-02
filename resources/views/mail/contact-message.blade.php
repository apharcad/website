{!! $contact->message !!}

--
Name: {!! $contact->name !!}
Email: {!! $contact->email ?: 'Not given' !!}
Phone: {!! $contact->phone ?: 'Not given' !!}
About: {!! $contact->topicLabel() !!}

@if ($contact->email)
Reply to this email to answer {!! $contact->name !!} directly.
@elseif ($contact->reply_by === 'whatsapp')
{!! $contact->name !!} asked for an answer on WhatsApp: {!! $contact->phone !!}
@else
{!! $contact->name !!} left no email address. Call {!! $contact->phone !!} to answer.
@endif
