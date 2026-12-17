# Offline readiness — Portfolio

## Implemented on this feature branch
- Versioned app-shell cache.
- Navigation requests use network-first with a cached-page fallback.
- Same-origin static assets are cached at runtime.
- Cache cleanup is scoped to the Portfolio cache namespace.
- A small Online / Offline indicator is included.

## Offline behavior and limits
- The Portfolio page can be viewed offline after it has been loaded and cached.
- External images, fonts, document links, and other third-party resources may remain unavailable unless the browser has already cached them independently.
- Contact links and external certificate/document destinations require internet access.
- No user-data sync is required by the current static portfolio.

## Test checklist before merge
1. Open the Portfolio while online.
2. Reload in airplane mode and verify the cached page renders.
3. Check that external links are clearly understood to require internet access.
