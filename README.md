## Official Apharcad Website

This is the official website of Apharcad Technologies

## About Apharcad

Apharcad Technologies is a leading provider of innovative solutions for the digital age. Our mission is to empower individuals and organizations to achieve their goals through cutting-edge technology and exceptional service.
Our website is designed to provide you with a comprehensive overview of our products and services, as well as the latest news and updates from the world of Apharcad Technologies.

## Working on the site

- Product copy is in `resources/js/data/products.js` and services are in `resources/js/data/services.js`.
- `npm run social` remakes the pictures shown when a page is shared, in `public/images/social`. Run it after changing a headline, a photo or a product's colour. It needs Google Chrome.
- Contact details, page titles and descriptions are in `config/site.php`.
- The examples on each service page are in `resources/js/Components/Site/Proof.jsx`, and the product screenshots are in `public/images/work`. Cover customers' names and phone numbers before adding one. Each has a 2000px file and a `-1000` file for phones.
- The home page carousel's slides are in `resources/js/data/home.js`. The photos in `public/images/photos` were generated with AI, and the product screens in them were added afterwards. Each photo comes in three widths: `name.webp` (1800 pixels), `name-1200.webp` and `name-900.webp`.

Contact form messages are saved to the `contact_messages` table and emailed to `CONTACT_EMAIL`. A deployment needs `php artisan migrate` and working `MAIL_*` settings. Rows with an empty `emailed_at` were saved but not emailed.

- `php artisan contact:send --list` shows messages that were never emailed.
- `php artisan contact:send` emails them.
- Set `CONTACT_WHATSAPP` to show a WhatsApp link.

## Server rendering

`npm run build` also creates a server bundle in `bootstrap/ssr`. On hosts configured for server rendering, run `php artisan inertia:start-ssr` under a process supervisor and restart that service after deploying a new bundle. The shared Apharcad production host renders pages in the browser.

Tests run on an in-memory SQLite database, so `php artisan test` leaves your development data alone.

## Production releases

Updates merged into the `production` branch run the Apharcad release workflow.
GitHub tests the commit on PHP 8.4 and builds the Vite assets on Node 24. The
production server receives the resulting archive and uses its existing PHP 8.4
pool. To set up the server and GitHub environment, run a migration, or roll
back, see [the production release runbook](deploy/README.md).
