# Flutter App Engine Template
The raw dart framework consumed by GitHub Actions. 

## CI/CD Instructions
1. Set up GitHub Repository for this directory.
2. Ensure you have the GitHub Workflow `.github/workflows/build_apk.yml` enabled.
3. Place `WEBHOOK_SECRET` inside your GitHub repository secrets. Add securely to the Curl payload on completion!

## Core Functionality
- Initial Boot falls back to embedded `assets/config.json`.
- Uses `http` package to securely fetch OTA updates against the `app_id`.
- Strips debug prints when built via Github for enhanced production speeds.
- Automatically mounts Google Mobile Ads banners if provisioned by the User Dashboard organically.
