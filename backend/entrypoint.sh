#!/bin/sh
set -e

echo "==> Setting up Laravel..."

# Laravel requires the SQLite file to exist even though this app does not use
# any database tables — caching is handled by the file driver.
touch /var/www/database/database.sqlite

# Generate Swagger/OpenAPI docs (L5_SWAGGER_GENERATE_ALWAYS=false in prod,
# so we generate once manually on each container start)
echo "==> Generating Swagger docs..."
php artisan l5-swagger:generate

# Cache routes for performance (configs have env-injected values at runtime)
echo "==> Caching routes..."
php artisan route:cache

echo "==> Starting server on 0.0.0.0:8000..."
exec php artisan serve --host=0.0.0.0 --port=8000
