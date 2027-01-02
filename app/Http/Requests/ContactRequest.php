<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'topic' => ['required', 'string', Rule::in(array_keys(config('site.topics')))],
            // The form shows one box, for the reply they chose. The other is dropped if it holds anything.
            'reply_by' => ['required', Rule::in(['call', 'whatsapp', 'email'])],
            'phone' => ['exclude_if:reply_by,email', 'required', 'string', 'max:40', 'regex:/^[0-9+().\s-]+$/', 'regex:/^(?:\D*\d){7,15}\D*$/'],
            'email' => ['exclude_unless:reply_by,email', 'required', 'string', 'email:rfc,filter', 'max:190'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Enter your name.',
            'reply_by.required' => 'Choose how we should reply.',
            'reply_by.in' => 'Choose how we should reply.',
            'phone.required' => 'Enter the phone number we should use.',
            'email.required' => 'Enter the email address we should write to.',
            'phone.regex' => 'Enter a full phone number, for example +233 20 000 0000.',
            'email.email' => 'Enter an email address in the form name@example.com.',
            'topic.required' => 'Choose what your message is about.',
            'topic.in' => 'Choose what your message is about.',
            'message.required' => 'Write a message.',
            'message.min' => 'Add a little more detail, at least 10 characters.',
            'message.max' => 'Shorten your message to 5,000 characters or fewer.',
        ];
    }

    /**
     * People never see this field, so a value means an automated submission.
     */
    public function isSpam(): bool
    {
        return filled($this->input('website'));
    }
}
