import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { NavigationBar } from './core/navigation-bar/navigation-bar';
import { TaskSearch } from './features/task-search/task-search';
import { Dashboard } from './core/dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tanger');
}
