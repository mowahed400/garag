<?php

namespace App\Site;

use App\Models\SiteBlock;
use Illuminate\Database\Eloquent\Builder;

/** A list of website records the dashboard can edit. */
final readonly class ContentType
{
    /**
     * @param  class-string<SiteContent>  $model
     * @param  non-empty-list<Field>  $fields  The first translated one names the record in lists.
     */
    public function __construct(
        public string $key,
        public array $fields,
        public string $model = SiteBlock::class,
    ) {}

    /** @return Builder<covariant SiteContent> */
    public function query(): Builder
    {
        $query = $this->model::query();

        return $this->isBlock() ? $query->where('collection', $this->key) : $query;
    }

    public function make(): SiteContent
    {
        return $this->isBlock() ? new SiteBlock(['collection' => $this->key]) : new $this->model;
    }

    /** @return list<Field> */
    public function translated(): array
    {
        return array_values(array_filter($this->fields, fn (Field $field) => $field->translatable));
    }

    /** @return list<Field> */
    public function settings(): array
    {
        return array_values(array_filter($this->fields, fn (Field $field) => ! $field->translatable));
    }

    private function isBlock(): bool
    {
        return $this->model === SiteBlock::class;
    }
}
