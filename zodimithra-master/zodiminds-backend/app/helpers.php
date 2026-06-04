<?php

use App\Models\AdminSetting;

if (!function_exists('admin_setting')) {
    function admin_setting(string $key, $default = null)
    {
        return AdminSetting::get($key, $default);
    }
}
