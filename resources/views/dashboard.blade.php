<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Simple Task Manager</title>
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body class="bg-gray-100 min-h-screen">

    <div id="app"></div>

    <script>
        window.tasks      = @json($tasks);
        window.categories = @json($categories);
        window.authUser   = @json(auth()->user());
        window.csrfToken  = "{{ csrf_token() }}";
    </script>

</body>
</html>