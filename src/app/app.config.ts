import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withPreloading,
} from '@angular/router';

import {routes} from './app.routes';

const CHUNK_RELOAD_KEY = 'stackatlas:chunk-reload-url';

function isChunkLoadError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';
  return (
    message.includes('Failed to fetch dynamically imported module') ||
    message.includes('Importing a module script failed') ||
    message.includes('Loading chunk') ||
    message.includes('ChunkLoadError')
  );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withPreloading(PreloadAllModules),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
      withNavigationErrorHandler((navigationError) => {
        if (typeof window === 'undefined' || !isChunkLoadError(navigationError.error)) {
          return;
        }
        const targetUrl = navigationError.url || window.location.pathname;
        try {
          const raw = window.sessionStorage.getItem(CHUNK_RELOAD_KEY);
          if (raw) {
            const prev = JSON.parse(raw) as { url?: string; ts?: number };
            if (prev.url === targetUrl && typeof prev.ts === 'number' && Date.now() - prev.ts < 15_000) {
              return;
            }
          }
          window.sessionStorage.setItem(
            CHUNK_RELOAD_KEY,
            JSON.stringify({ url: targetUrl, ts: Date.now() }),
          );
        } catch {
          // Ignore restricted storage environments and fall back to single reload.
        }
        window.location.assign(targetUrl);
      }),
    ),
  ],
};
