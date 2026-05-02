<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        DB::table('categories')->insert([
            ['name' => 'Personal',  'color' => '#6366f1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Work',      'color' => '#f59e0b', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Shopping',  'color' => '#10b981', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Health',    'color' => '#ef4444', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}