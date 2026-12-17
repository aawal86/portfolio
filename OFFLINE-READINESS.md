# Portfolio — Offline Architecture

## Implemented in this feature branch
- Versioned app-shell cache.
- Navigation and same-origin static assets use network-first caching with offline fallback.
- Cache cleanup is limited to Portfolio's own cache namespace.
- Shared Online / Offline indicator added.
- Existing portfolio content and design remain unchanged.

## Offline behavior and limits
- Portfolio page/content is viewable offline after the page has been loaded and cached.
- External images, fonts, document links and contact destinations may require internet unless already cached by the browser.
- No personal-data sync is required by the current static portfolio.

## Manual release test checklist
1. Open Portfolio while online.
2. Reload in airplane mode and verify cached page rendering.
3. Check external links and remote assets.
4. Restore internet and verify normal online behavior.

Automated source check: service worker and inline script syntax passed. Browser/airplane-mode testing has not yet been performed.
