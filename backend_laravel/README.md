# No-Code API Engine (Laravel 11)
The central intelligence and database engine for the platform.

## Setup Instructions
1. Run `composer install` to install dependencies.
2. Copy `.env.example` to `.env`.
3. Set your GitHub and Security credentials in `.env`:
   - `GITHUB_PAT=your_classic_github_token`
   - `GITHUB_OWNER=your_github_username`
   - `GITHUB_REPO=your_flutter_template_repo`
   - `WEBHOOK_SECRET=your_secure_webhook_secret`
4. Run `php artisan key:generate`.
5. Run `php artisan migrate` to create the `apps` table.
6. Serve using Railroad or Vercel, ensuring CORS allows your React frontend URL.

## Endpoints
- `POST /api/build-app`: Triggers GitHub CI/CD to build a new app.
- `GET /api/v1/apps`: Lists all historical applications.
- `GET /api/v1/app-status/{app_id}`: Polled by React to track CI/CD status.
- `GET /api/v1/app-config/{app_id}`: Polled by mobile apps for OTA Updates.
- `POST /api/v1/app-completed/{app_id}`: Called securely by GitHub Actions when completed.
