import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseLayoutComponent } from './course-layout/course-layout';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CourseLayoutComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('curso-cuantica');
}
