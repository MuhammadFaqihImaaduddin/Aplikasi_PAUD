<?php

namespace App\Providers;

use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\ServiceProvider;
use App\Models\Kelas; // <-- TAMBAHKAN INI
use App\Policies\KelasPolicy; // <-- TAMBAHKAN INI
use Illuminate\Support\Facades\URL;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    protected $policies = [
        Kelas::class => KelasPolicy::class, // <-- TAMBAHKAN BARIS INI
    ];
    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        ResetPassword::createUrlUsing(function (object $notifiable, string $token) {
            return config('app.frontend_url')."/password-reset/$token?email={$notifiable->getEmailForPasswordReset()}";
        });

    //     if($this->app->environment('production') || env('APP_ENV') === 'local') {
    //     URL::forceScheme('https');
    // }
    }
}
