<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsuarioOrganizadorSeeder extends Seeder
{
    public function run(): void
    {
        // El rol lo crea OrganizadorSeeder, que tiene que ejecutarse antes.
        $rol = Role::where('name', 'Organizador')->firstOrFail();

        $usuario = User::firstOrCreate(
            ['email' => 'organizador@dulceestudio.com'],
            [
                'name' => 'Organizador Dulce Estudio',
                'password' => Hash::make('Organizador1234!'),
            ]
        );

        $usuario->roles()->syncWithoutDetaching([$rol->id]);
    }
}
