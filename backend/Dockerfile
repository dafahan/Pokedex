# ===========================
# Stage 1: Composer Dependencies
# ===========================
FROM composer:2.8 AS vendor

WORKDIR /app

COPY composer.json composer.lock ./
RUN composer install \
    --no-dev \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader \
    --no-scripts

# ===========================
# Stage 2: Production Image
# ===========================
FROM php:8.2-cli-alpine

# Install system dependencies
RUN apk add --no-cache \
    libxml2-dev \
    libzip-dev \
    sqlite \
    sqlite-dev \
    oniguruma-dev \
    curl

# Install PHP extensions
RUN docker-php-ext-install \
    pdo \
    pdo_sqlite \
    mbstring \
    xml \
    zip \
    bcmath \
    opcache

# Install phpredis (for Redis cache)
RUN apk add --no-cache $PHPIZE_DEPS \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && apk del $PHPIZE_DEPS

WORKDIR /var/www

# Copy application code
COPY . .

# Copy vendor from builder stage
COPY --from=vendor /app/vendor ./vendor

# Setup storage and cache directories + SQLite database file
RUN mkdir -p storage/logs \
        storage/framework/cache \
        storage/framework/sessions \
        storage/framework/views \
        bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache \
    && touch database/database.sqlite

# Copy entrypoint
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["/entrypoint.sh"]
