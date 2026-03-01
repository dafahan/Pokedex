#!/bin/sh
set -e

echo "==> Setting up Laravel..."

# Ensure SQLite database file exists
touch /var/www/database/database.sqlite

# Run database migrations
echo "==> Running migrations..."
php artisan migrate --force

# Cache routes for performance (configs have env-injected values at runtime)
echo "==> Caching routes..."
php artisan route:cache

echo "==> Starting server on 0.0.0.0:8000..."
exec php artisan serve --host=0.0.0.0 --port=8000
