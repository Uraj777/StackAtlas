import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/library').then((m) => m.LibraryPage),
  },
  {
    path: 'guided',
    loadComponent: () => import('./pages/guided-foundations').then((m) => m.GuidedFoundationsPage),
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
    path: 'practice',
    loadComponent: () => import('./pages/practice-hub').then((m) => m.PracticeHubPage),
  },
  {
    path: 'sql-lab',
    loadComponent: () => import('./pages/sql-lab').then((m) => m.SqlLabPage),
  },
  {
    path: 'mocks',
    loadComponent: () => import('./pages/mocks-studio').then((m) => m.MocksStudioPage),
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
