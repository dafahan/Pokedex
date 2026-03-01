#!/bin/sh
set -e

echo "==> Setting up Laravel..."

# Laravel requires the SQLite file to exist even though this app does not use
# any database tables — all caching is handled by Redis.
touch /var/www/database/database.sqlite

# Cache routes for performance (configs have env-injected values at runtime)
echo "==> Caching routes..."
php artisan route:cache

echo "==> Starting server on 0.0.0.0:8000..."
exec php artisan serve --host=0.0.0.0 --port=8000
