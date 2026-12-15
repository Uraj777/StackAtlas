import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/library').then((m) => m.LibraryPage),
  },
  {
    path: 'book/:slug',
    loadComponent: () => import('./pages/book-reader').then((m) => m.BookReaderPage),
  },
  {
    path: 'book/:slug/:chapterId',
    loadComponent: () => import('./pages/book-reader').then((m) => m.BookReaderPage),
  },
  {
    path: 'paths',
    loadComponent: () => import('./pages/study-paths').then((m) => m.StudyPathsPage),
  },
  {
    path: 'sql-lab',
    loadComponent: () => import('./pages/sql-lab').then((m) => m.SqlLabPage),
  },
  {
    path: 'drill',
    loadComponent: () => import('./pages/interview-drill').then((m) => m.InterviewDrillPage),
  },
  {
    path: 'bookmarks',
    loadComponent: () => import('./pages/bookmarks').then((m) => m.BookmarksPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
