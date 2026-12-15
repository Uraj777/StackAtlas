import {RenderMode, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Server,
  },
  {
    path: 'book/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: 'book/:slug/:chapterId',
    renderMode: RenderMode.Server,
  },
  {
    path: 'paths',
    renderMode: RenderMode.Server,
  },
  {
    path: 'drill',
    renderMode: RenderMode.Server,
  },
  {
    path: 'bookmarks',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
