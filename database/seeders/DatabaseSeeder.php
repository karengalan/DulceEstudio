<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // El orden importa: primero los roles y los usuarios,
        // después las categorías y, al final, los talleres.
        $this->call([
            AdminSeeder::class,
            OrganizadorSeeder::class,
            UsuarioOrganizadorSeeder::class,
            CategorySeeder::class,
            EventSeeder::class,
        ]);
    }
}
