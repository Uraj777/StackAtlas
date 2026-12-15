import type { DomainBook, FoundationPlannerDay, StudyPath } from './models';

export function formatStudyTime(totalMinutes: number): string {
  const minutes = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return [hours ? hours + ' h' : '', remainder || !hours ? remainder + ' min' : '']
    .filter(Boolean).join(' ');
}

export function bookStudyMinutes(book: DomainBook): number {
  return book.chapters.reduce((total, chapter) => total + chapter.estimatedMinutes, 0);
}

export function roleStudyMinutes(path: StudyPath, books: DomainBook[]): number {
  return path.steps.reduce((total, step) => {
    const chapter = books.find((book) => book.slug === step.domainSlug)
      ?.chapters.find((item) => item.id === step.chapterId);
    return total + (chapter?.estimatedMinutes ?? 0);
  }, 0);
}

export function plannerStudyMinutes(day: FoundationPlannerDay): number {
  return day.foundationSessions.reduce((total, session) => total + session.estimatedMinutes, 0);
}
