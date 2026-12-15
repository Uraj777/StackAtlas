import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS } from './data/study-catalog';
import { StudyState } from './core/study-state';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly state = inject(StudyState);
  readonly mobileMenuOpen = signal(false);

  readonly primarySprintRoute = computed(() => {
    const last = this.state.lastVisited();
    if (last) {
      return ['/book', last.domainSlug, last.chapterId];
    }
    return ['/book', DOMAIN_BOOKS[0].slug, DOMAIN_BOOKS[0].chapters[0].id];
  });
}
