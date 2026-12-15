import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { DOMAIN_BOOKS } from '../data/study-catalog';
import {
  computeDomainProgress,
  computeOverallStats,
  getChapterKey,
} from './study-engine';
import { DomainProgressSummary } from './models';

interface PersistedState {
  completed: string[];
  bookmarked: string[];
  quizAnswers: Record<string, number>;
  plannerChecked?: string[];
  dsaSolved?: string[];
  sqlSolved?: string[];
  preferredBackend?: 'python-backend' | 'java-backend';
  preferredSpecializedSlug?: string;
  lastVisited?: { domainSlug: string; chapterId: string };
  darkMode: boolean;
}

const STORAGE_KEY = 'stackatlas_progress_v1';

@Injectable({ providedIn: 'root' })
export class StudyState {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly completedSet = signal<Set<string>>(new Set());
  private readonly bookmarkedSet = signal<Set<string>>(new Set());
  private readonly quizAnswerMap = signal<Record<string, number>>({});
  private readonly plannerCheckedSet = signal<Set<string>>(new Set());
  private readonly dsaSolvedSet = signal<Set<string>>(new Set());
  private readonly sqlSolvedSet = signal<Set<string>>(new Set());
  readonly preferredBackend = signal<'python-backend' | 'java-backend'>('java-backend');
  readonly preferredSpecializedSlug = signal<string>('cybersecurity');
  readonly lastVisited = signal<{ domainSlug: string; chapterId: string } | null>(null);
  readonly darkMode = signal<boolean>(false);

  readonly completedKeys = computed(() => this.completedSet());
  readonly bookmarkedKeys = computed(() => this.bookmarkedSet());
  readonly quizAnswers = computed(() => this.quizAnswerMap());
  readonly plannerCheckedKeys = computed(() => this.plannerCheckedSet());
  readonly dsaSolvedKeys = computed(() => this.dsaSolvedSet());
  readonly dsaSolvedCount = computed(() => this.dsaSolvedSet().size);
  readonly sqlSolvedKeys = computed(() => this.sqlSolvedSet());
  readonly sqlSolvedCount = computed(() => this.sqlSolvedSet().size);
  readonly bookmarkCount = computed(() => this.bookmarkedSet().size);

  readonly overallStats = computed(() =>
    computeOverallStats(DOMAIN_BOOKS, this.completedSet(), this.quizAnswerMap()),
  );

  constructor() {
    if (this.isBrowser) {
      this.hydrateFromStorage();
      this.applyThemeClass(this.darkMode());
    }
  }

  isCompleted(domainSlug: string, chapterId: string): boolean {
    return this.completedSet().has(getChapterKey(domainSlug, chapterId));
  }

  isBookmarked(domainSlug: string, chapterId: string): boolean {
    return this.bookmarkedSet().has(getChapterKey(domainSlug, chapterId));
  }

  isPlannerSessionChecked(sessionId: string): boolean {
    return this.plannerCheckedSet().has(sessionId);
  }

  isDsaSolved(taskId: string): boolean {
    return this.dsaSolvedSet().has(taskId);
  }

  isSqlSolved(challengeId: string): boolean {
    return this.sqlSolvedSet().has(challengeId);
  }

  getDomainProgress(domainSlug: string): DomainProgressSummary {
    const domain = DOMAIN_BOOKS.find((d) => d.slug === domainSlug) ?? DOMAIN_BOOKS[0];
    return computeDomainProgress(domain, this.completedSet(), this.quizAnswerMap());
  }

  toggleCompleted(domainSlug: string, chapterId: string): void {
    const key = getChapterKey(domainSlug, chapterId);
    this.completedSet.update((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
    this.persist();
  }

  toggleBookmark(domainSlug: string, chapterId: string): void {
    const key = getChapterKey(domainSlug, chapterId);
    this.bookmarkedSet.update((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
    this.persist();
  }

  togglePlannerSession(sessionId: string): void {
    this.plannerCheckedSet.update((prev) => {
      const next = new Set(prev);
      if (next.has(sessionId)) {
        next.delete(sessionId);
      } else {
        next.add(sessionId);
      }
      return next;
    });
    this.persist();
  }

  toggleDsaSolved(taskId: string): void {
    this.dsaSolvedSet.update((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
    this.persist();
  }

  markSqlSolved(challengeId: string): void {
    if (this.sqlSolvedSet().has(challengeId)) return;
    this.sqlSolvedSet.update((prev) => {
      const next = new Set(prev);
      next.add(challengeId);
      return next;
    });
    this.persist();
  }

  toggleSqlSolved(challengeId: string): void {
    this.sqlSolvedSet.update((prev) => {
      const next = new Set(prev);
      if (next.has(challengeId)) {
        next.delete(challengeId);
      } else {
        next.add(challengeId);
      }
      return next;
    });
    this.persist();
  }

  setPreferredBackend(branch: 'python-backend' | 'java-backend'): void {
    this.preferredBackend.set(branch);
    this.persist();
  }

  setPreferredSpecializedSlug(slug: string): void {
    this.preferredSpecializedSlug.set(slug);
    this.persist();
  }

  recordQuizAnswer(questionId: string, optionIndex: number): void {
    this.quizAnswerMap.update((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
    this.persist();
  }

  resetChapterQuiz(questionIds: string[]): void {
    this.quizAnswerMap.update((prev) => {
      const next = { ...prev };
      for (const id of questionIds) {
        delete next[id];
      }
      return next;
    });
    this.persist();
  }

  markVisited(domainSlug: string, chapterId: string): void {
    this.lastVisited.set({ domainSlug, chapterId });
    this.persist();
  }

  toggleDarkMode(): void {
    const next = !this.darkMode();
    this.darkMode.set(next);
    this.applyThemeClass(next);
    this.persist();
  }

  private applyThemeClass(isDark: boolean): void {
    if (!this.isBrowser) return;
    this.document.documentElement.classList.toggle('dark', isDark);
  }

  private hydrateFromStorage(): void {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.completed)) {
        this.completedSet.set(new Set(parsed.completed));
      }
      if (Array.isArray(parsed.bookmarked)) {
        this.bookmarkedSet.set(new Set(parsed.bookmarked));
      }
      if (Array.isArray(parsed.plannerChecked)) {
        this.plannerCheckedSet.set(new Set(parsed.plannerChecked));
      }
      if (Array.isArray(parsed.dsaSolved)) {
        this.dsaSolvedSet.set(new Set(parsed.dsaSolved));
      }
      if (Array.isArray(parsed.sqlSolved)) {
        this.sqlSolvedSet.set(new Set(parsed.sqlSolved));
      }
      if (parsed.preferredBackend === 'python-backend' || parsed.preferredBackend === 'java-backend') {
        this.preferredBackend.set(parsed.preferredBackend);
      }
      if (typeof parsed.preferredSpecializedSlug === 'string') {
        this.preferredSpecializedSlug.set(parsed.preferredSpecializedSlug);
      }
      if (parsed.quizAnswers && typeof parsed.quizAnswers === 'object') {
        this.quizAnswerMap.set(parsed.quizAnswers);
      }
      if (parsed.lastVisited?.domainSlug && parsed.lastVisited?.chapterId) {
        this.lastVisited.set(parsed.lastVisited);
      }
      if (typeof parsed.darkMode === 'boolean') {
        this.darkMode.set(parsed.darkMode);
      }
    } catch {
      // Ignore malformed localStorage state safely
    }
  }

  private persist(): void {
    if (!this.isBrowser) return;
    const payload: PersistedState = {
      completed: Array.from(this.completedSet()),
      bookmarked: Array.from(this.bookmarkedSet()),
      quizAnswers: this.quizAnswerMap(),
      plannerChecked: Array.from(this.plannerCheckedSet()),
      dsaSolved: Array.from(this.dsaSolvedSet()),
      sqlSolved: Array.from(this.sqlSolvedSet()),
      preferredBackend: this.preferredBackend(),
      preferredSpecializedSlug: this.preferredSpecializedSlug(),
      lastVisited: this.lastVisited() ?? undefined,
      darkMode: this.darkMode(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }
}
