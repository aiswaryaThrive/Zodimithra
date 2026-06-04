<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SubscriptionUsage extends Model
{
    protected $table = 'subscription_usage';
    public function subscription()
    {
        return $this->belongsTo(Subscription::class);
    }
}
