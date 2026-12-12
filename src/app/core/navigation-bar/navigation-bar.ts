import { TaskSearch } from '@/app/features/task-search/task-search';
import { ThemeToggle } from '@/app/features/theme-toggle/theme-toggle';
import { UserMenu } from '@/app/features/user-menu/user-menu';
import { Component } from '@angular/core';

@Component({
  selector: 'app-navigation-bar',
  imports: [TaskSearch, UserMenu, ThemeToggle],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.scss',
})
export class NavigationBar {

}
