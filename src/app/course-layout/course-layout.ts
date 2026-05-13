import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeUrlPipe } from '../safe-url.pipe'; 
import { CourseService } from '../course.service';
import { Module, Unit } from '../course.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-layout',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe, RouterLink],
  templateUrl: './course-layout.html',
  styleUrls: ['./course-layout.css']
})
export class CourseLayoutComponent implements OnInit {
  modules: Module[] = [];
  currentUnit: Unit | undefined;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.modules = this.courseService.getModules();
    
    if (this.modules.length > 0 && this.modules[0].units.length > 0) {
      this.currentUnit = this.modules[0].units[0];
    }
  }

  selectUnit(unit: Unit): void {
    this.currentUnit = unit;
  }

  toggleCompletion(): void {
    if (this.currentUnit) {
      this.currentUnit.completed = !this.currentUnit.completed;
    }
  }
}