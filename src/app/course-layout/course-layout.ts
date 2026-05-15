import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeUrlPipe } from '../safe-url.pipe'; 
import { CourseService } from '../course.service';
import { AuthService } from '../auth.service';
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
  private courseService = inject(CourseService);
  authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef); 

  modules: Module[] = [];
  currentUnit: Unit | undefined;
  userId: string | null = null;

  ngOnInit(): void {
    this.modules = this.courseService.getModules();
    
    if (this.modules.length > 0 && this.modules[0].units.length > 0) {
      this.currentUnit = this.modules[0].units[0];
    }

    this.authService.user$.subscribe(async (user) => {
      this.modules.forEach(m => {
        m.units.forEach(u => {
          u.completed = false;
        });
      });

      if (user) {
        this.userId = user.uid;
        
        const idsCompletados = await this.courseService.obtenerProgresoDeNube(user.uid);
        
        this.modules.forEach(m => {
          m.units.forEach(u => {
            if (idsCompletados.includes(u.id)) {
              u.completed = true;
            }
          });
        });
        this.cdr.detectChanges();
      } else {
        this.userId = null;
      }
    });
  }

  selectUnit(unit: Unit): void {
    this.currentUnit = unit;
  }

  async toggleCompletion() {
    if (this.currentUnit && this.userId) {
      
      this.currentUnit.completed = !this.currentUnit.completed;
      await this.courseService.guardarProgresoEnNube(
        this.userId, 
        this.currentUnit.id, 
        this.currentUnit.completed
      );
      
    } else if (!this.userId) {
      alert("Debes iniciar sesión para guardar tu progreso permanentemente.");
    }
  }
}