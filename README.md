simple-task-manager/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── TaskController.php
│   │   └── Middleware/
│   │       └── HandleInertiaRequests.php
│   └── Models/
│       ├── User.php
│       ├── Task.php
│       └── Category.php
│
├── database/
│   ├── migrations/
│   │   ├── 0001_01_01_000000_create_users_table.php
│   │   ├── 2026_xx_xx_create_categories_table.php
│   │   └── 2026_xx_xx_create_tasks_table.php
│   └── seeders/
│       ├── DatabaseSeeder.php
│       └── CategorySeeder.php
│
├── resources/
│   ├── css/
│   │   └── app.css
│   ├── js/
│   │   ├── app.jsx
│   │   ├── Pages/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   └── components/
│   │       ├── TaskForm.jsx
│   │       └── TaskItem.jsx
│   └── views/
│       └── app.blade.php
│
├── routes/
│   ├── web.php
│   └── auth.php
│
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env


Cara Install & Jalankan
1. Buat Project Laravel 12
bashcd C:\laragon\www
composer create-project laravel/laravel simple-task-manager
cd simple-task-manager
php artisan key:generate

2. Setup Database
Buat database baru di HeidiSQL/phpMyAdmin:
task_manager
Edit file .env:
envDB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=

3. Install Laravel Breeze
bashcomposer require laravel/breeze --dev
php artisan breeze:install react

4. Install Ziggy
bashcomposer require tightenco/ziggy
npm install ziggy-js

5. Setup Tailwind CSS
bashnpm install tailwindcss --save-dev

>> Buat file tailwind.config.js:
js/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './resources/**/*.blade.php',
        './resources/**/*.jsx',
        './resources/**/*.js',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}


>> Buat file postcss.config.js:
jsexport default {
    plugins: {
        tailwindcss: {},
        autoprefixer: {},
    },
}


>> Edit resources/css/app.css:
css@tailwind base;
@tailwind components;
@tailwind utilities;


>> Edit vite.config.js:
jsimport { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
    ],
});


6. Buat Migration
php artisan make:migration create_categories_table
php artisan make:migration create_tasks_table

7. Buat Seeder

>> Jalankan migration + seeder:
php artisan migrate:fresh --seed

8. Buat Models

9. Buat Controller

10. Setup Routing

11. Setup Blade Template

12. Setup React Files

13. Jalankan Project
Buka 2 terminal secara bersamaan:
>> Terminal 1 — Frontend:
npm run dev
>> Terminal 2 — Backend:
php artisan serve
Buka browser:
http://localhost:8000


🔄 Alur Sistem
Browser (React) ←→ Inertia.js ←→ Laravel ←→ MySQL
LangkahProses1User buka / → redirect ke /login2Register/Login → session tersimpan3Redirect ke /dashboard4Laravel ambil tasks + categories → kirim via Inertia props5React render UI dengan data tersebut6CRUD via router Inertia → CSRF otomatis ter-handle

📦 Package yang Digunakan
PHP (Composer)
PackageFungsilaravel/laravelFramework utamalaravel/breezeAuth (login, register)tightenco/ziggyHelper route() di Reactinertiajs/inertia-laravelJembatan Laravel-React
JavaScript (NPM)
PackageFungsireact + react-domUI Library@inertiajs/reactInertia adapter Reactziggy-jsRoute helper di JStailwindcssCSS Framework@vitejs/plugin-reactVite plugin Reactlaravel-vite-pluginVite plugin Laravel