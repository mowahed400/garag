<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Garage;
use App\Models\Governorate;
use App\Models\SiteBlock;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

/** Pages of the public website; content is managed in the dashboard. */
class PageController extends Controller
{
    public function home(): Response
    {
        $featured = $this->featured();

        return Inertia::render('site/Home', [
            'featured' => $featured ? $this->governorate($featured) : null,
            'garages' => $featured ? $this->garages($featured) : [],
            'services' => $this->services(),
            'trustPoints' => $this->features('trust'),
            'ownerSteps' => $this->sections('owner-steps'),
            'apps' => $this->apps(),
        ]);
    }

    public function exploreIndex(): RedirectResponse
    {
        $featured = $this->featured();

        return $featured ? to_route('site.explore', $featured->slug) : to_route('site.governorates');
    }

    public function explore(string $governorate): Response
    {
        $directory = $this->directory()->get();
        $current = $directory->firstWhere('slug', $governorate) ?? abort(404);
        $featured = $this->featured();

        return Inertia::render('site/Explore', [
            'governorate' => $this->governorate($current),
            'governorates' => $directory->map($this->governorate(...)),
            'garages' => $this->garages($current),
            'services' => $this->services(),
            // Offered when this governorate is empty and another one is not.
            'alternative' => $featured && $featured->garages_count > 0 && ! $featured->is($current)
                ? $this->governorate($featured)
                : null,
        ]);
    }

    public function governorates(): Response
    {
        return Inertia::render('site/Governorates', [
            'governorates' => $this->directory()->get()->map($this->governorate(...)),
        ]);
    }

    public function servicesPage(): Response
    {
        return Inertia::render('site/Services', ['services' => $this->services()]);
    }

    public function why(): Response
    {
        return Inertia::render('site/WhyGarajy', ['features' => $this->features('garajy')]);
    }

    public function appsPage(): Response
    {
        return Inertia::render('site/Apps', ['apps' => $this->apps()]);
    }

    public function privacy(): Response
    {
        return Inertia::render('site/Privacy', ['sections' => $this->sections('privacy')]);
    }

    public function terms(): Response
    {
        return Inertia::render('site/Terms', ['sections' => $this->sections('terms')]);
    }

    /** @return Builder<Governorate> */
    private function directory(): Builder
    {
        return Governorate::query()->shown()->where('in_directory', true)
            ->withCount(['garages' => fn (Builder $query) => $query->where('is_active', true)]);
    }

    /** The governorate on the home page: the first one with garages. */
    private function featured(): ?Governorate
    {
        $directory = $this->directory()->get();

        return $directory->firstWhere('garages_count', '>', 0) ?? $directory->first();
    }

    /** @return array<string, mixed> */
    private function governorate(Governorate $governorate): array
    {
        return [
            'slug' => $governorate->slug,
            'name' => $governorate->text('name'),
            'description' => $governorate->text('description'),
            'cta' => $governorate->text('cta'),
            'garagesCount' => $governorate->garages_count,
        ];
    }

    /** @return Collection<int, covariant array<string, mixed>> */
    private function garages(Governorate $governorate): Collection
    {
        return $governorate->garages()->shown()->get()->toBase()->map(fn (Garage $garage) => [
            'id' => $garage->id,
            'code' => $garage->code,
            'name' => $garage->text('name'),
            'address' => $garage->text('address'),
            'spots' => $garage->spots,
            'map' => ['x' => $garage->map_x, 'y' => $garage->map_y],
        ]);
    }

    /** @return Collection<int, covariant array<string, mixed>> */
    private function services(): Collection
    {
        return $this->blocks('services')->map(fn (SiteBlock $service) => [
            'id' => $service->id,
            'icon' => $service->setting('icon'),
            'available' => (bool) $service->setting('available'),
            'title' => $service->text('title'),
            'summary' => $service->text('summary'),
            'detail' => $service->text('detail'),
            'chip' => $service->text('chip'),
        ]);
    }

    /** @return Collection<int, covariant array<string, mixed>> */
    private function features(string $collection): Collection
    {
        return $this->blocks($collection)->map(fn (SiteBlock $feature) => [
            'id' => $feature->id,
            'icon' => $feature->setting('icon'),
            'title' => $feature->text('title'),
            'body' => $feature->text('body'),
        ]);
    }

    /** @return Collection<int, covariant array<string, mixed>> */
    private function sections(string $collection): Collection
    {
        return $this->blocks($collection)->map(fn (SiteBlock $section) => [
            'id' => $section->id,
            'title' => $section->text('title'),
            'body' => $section->text('body'),
        ]);
    }

    /** @return Collection<int, covariant array<string, mixed>> */
    private function apps(): Collection
    {
        return $this->blocks('apps')->map(fn (SiteBlock $app) => [
            'id' => $app->id,
            'tone' => $app->setting('tone'),
            'name' => $app->text('name'),
            'audience' => $app->text('audience'),
            'body' => $app->text('body'),
            'appStoreUrl' => $app->setting('app_store_url'),
            'googlePlayUrl' => $app->setting('google_play_url'),
            'preview' => [
                'title' => $app->text('preview_title'),
                'subtitle' => $app->text('preview_subtitle'),
                'heading' => $app->text('preview_heading'),
                'action' => $app->text('preview_action'),
                'rows' => array_map(fn (int $row) => [
                    'title' => $app->text("preview_row{$row}_title"),
                    'subtitle' => $app->text("preview_row{$row}_subtitle"),
                ], [1, 2, 3]),
            ],
        ]);
    }

    /** @return Collection<int, SiteBlock> */
    private function blocks(string $collection): Collection
    {
        return SiteBlock::query()->where('collection', $collection)->shown()->get()->toBase();
    }
}
