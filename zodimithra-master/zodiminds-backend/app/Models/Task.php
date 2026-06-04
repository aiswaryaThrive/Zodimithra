<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_id', 'assigned_by', 'title', 'description', 'status', 'due_date'
    ];

    public function customer() {
        return $this->belongsTo(Customer::class);
    }

    public function assignedBy() {
        return $this->belongsTo(User::class, 'assigned_by');
    }
}
