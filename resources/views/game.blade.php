<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Monopoli Digit — Jelajahi Kota, Kuasai Bilangan!</title>
    <meta name="description" content="Permainan papan digital untuk belajar bilangan biner, oktal, dan heksadesimal.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/monopoli.css') }}">
</head>
<body>
    <div id="app" aria-live="polite"></div>
    <div id="modal-root"></div>
    <div id="toast-root" aria-live="assertive"></div>

    <script>
        window.MD_CONFIG = @json($gameConfig);
    </script>
    <script src="{{ asset('js/monopoli/art.js') }}"></script>
    <script src="{{ asset('js/monopoli/questions.js') }}"></script>
    <script src="{{ asset('js/monopoli/audio.js') }}"></script>
    <script src="{{ asset('js/monopoli/game.js') }}"></script>
    <script src="{{ asset('js/monopoli/ui.js') }}"></script>
</body>
</html>
