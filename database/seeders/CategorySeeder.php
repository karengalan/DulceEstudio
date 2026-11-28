<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        foreach (['Pastelería', 'Repostería vegana', 'Panadería', 'Decoración'] as $nombre) {
            Category::firstOrCreate(['name' => $nombre]);
        }
    }
}
