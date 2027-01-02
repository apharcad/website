<?php

return [

    // Inertia looks in "js/pages" by default. Linux tells that apart from our "js/Pages".
    'pages' => [
        'ensure_pages_exist' => false,
        'paths' => [resource_path('js/Pages')],
        'extensions' => ['jsx'],
    ],

];
