<?php

namespace App\Site;

/**
 * A field of a website content type: drives the dashboard form, validation
 * and what is stored. Labels live in the dashboard's i18n files.
 */
final readonly class Field
{
    /**
     * @param  'text'|'textarea'|'number'|'toggle'|'select'|'icon'|'url'  $type
     * @param  list<string>  $options
     * @param  list<mixed>  $rules
     */
    private function __construct(
        public string $name,
        public string $type,
        public bool $translatable = false,
        public bool $required = false,
        public array $options = [],
        public array $rules = [],
        public mixed $default = null,
        public bool $hint = false,
    ) {}

    /** Text written once per language. */
    public static function translated(string $name, bool $long = false, bool $required = true): self
    {
        return new self($name, $long ? 'textarea' : 'text', translatable: true, required: $required, rules: ['string', $long ? 'max:5000' : 'max:200']);
    }

    /** @param list<mixed> $rules */
    public static function text(string $name, array $rules, bool $hint = false): self
    {
        return new self($name, 'text', required: true, rules: ['string', ...$rules], hint: $hint);
    }

    public static function number(string $name, int $max, bool $required = true, ?int $default = null): self
    {
        return new self($name, 'number', required: $required, rules: ['integer', 'min:0', "max:{$max}"], default: $default, hint: true);
    }

    public static function toggle(string $name): self
    {
        return new self($name, 'toggle', rules: ['boolean'], default: false, hint: true);
    }

    public static function url(string $name): self
    {
        return new self($name, 'url', rules: ['string', 'url:http,https', 'max:500'], hint: true);
    }

    /** @param list<string> $options */
    public static function select(string $name, array $options, bool $required = true): self
    {
        return new self($name, 'select', required: $required, options: $options, rules: ['in:'.implode(',', $options)], default: $required ? $options[0] : null);
    }

    /** The options are records, sent to the form separately. */
    public static function record(string $name, string $table): self
    {
        return new self($name, 'select', required: true, rules: ["exists:{$table},id"]);
    }

    public static function icon(): self
    {
        return new self('icon', 'icon', required: true, options: ContentTypes::ICONS, rules: ['in:'.implode(',', ContentTypes::ICONS)], default: ContentTypes::ICONS[0]);
    }
}
