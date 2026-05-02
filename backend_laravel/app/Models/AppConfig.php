<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AppConfig extends Model
{
    use HasFactory;

    protected $table = 'apps';
    
    // Allow mass assignment for all these fields
    protected $fillable = [
        'app_name',
        'primary_color',
        'admob_id',
        'logo_url',
        'build_status',
        'download_url',
    ];
}
