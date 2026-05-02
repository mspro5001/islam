<?php

namespace App\Http\Controllers;

use App\Models\AppConfig;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AppBuilderController extends Controller
{
    /**
     * Store new app config and trigger the build on GitHub
     */
    public function triggerBuild(Request $request)
    {
        // 1. Validate the incoming payload from No-Code UI
        $validated = $request->validate([
            'app_name' => 'required|string|max:255',
            'primary_color' => 'required|string|max:10',
            'admob_id' => 'nullable|string|max:255',
            'logo_url' => 'nullable|url',
        ]);

        // 2. Store in the database
        $app = AppConfig::create($validated);

        // 3. Trigger the GitHub Actions Workflow via Repository Dispatch
        // We use repository_dispatch to easily send the client_payload.
        
        $githubToken = env('GITHUB_PAT');
        $githubOwner = env('GITHUB_OWNER'); // e.g. Your GitHub username
        $githubRepo = env('GITHUB_REPO');   // e.g. "app_template"

        $url = "https://api.github.com/repos/{$githubOwner}/{$githubRepo}/dispatches";

        // Sending a POST request to GitHub API
        $response = Http::withToken($githubToken)
            ->withHeaders([
                'Accept' => 'application/vnd.github.v3+json',
            ])
            ->post($url, [
                'event_type' => 'build-nocode-app', // Must match 'types' inside repository_dispatch in your .github/workflows/build_apk.yml
                'client_payload' => [
                    'app_id'        => $app->id,
                    'app_name'      => $app->app_name,
                    'primary_color' => $app->primary_color,
                    'admob_id'      => $app->admob_id,
                    'logo_url'      => $app->logo_url,
                ]
            ]);

        // 4. Return success or failure to frontend
        if ($response->successful()) {
            return response()->json([
                'status' => 'success',
                'message' => 'App configuration saved and build triggered successfully!',
                'app' => $app
            ], 200);
        }

        return response()->json([
            'status' => 'error',
            'message' => 'App saved, but failed to trigger GitHub build.',
            'github_error' => $response->json()
        ], 500);
    }
}
