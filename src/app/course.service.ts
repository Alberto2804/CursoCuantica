import { Injectable } from '@angular/core';
import { Module } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  
  courseData: Module[] = [
    {
      id: 'm1',
      title: 'Módulo 1: Introducción a la Computación Cuántica',
      description: 'Fundamentos, diferencias con la clásica, matemáticas y puertas lógicas.',
      units: [
        {
          id: 'u1',
          title: 'Unidad 1: Principios Básicos y Contexto Histórico',
          duration: '15 min',
          type: 'reading',
          completed: false,
          fileUrl: 'assets/Modulo1_Unidad1.pdf'
        },
        {
          id: 'u2',
          title: 'Unidad 2: Clásica vs Cuántica',
          duration: '20 min',
          type: 'reading',
          completed: false,
          fileUrl: 'assets/Modulo1_Unidad2.pdf'
        },
        {
          id: 'u3',
          title: 'Unidad 3: Fundamentos Matemáticos',
          duration: '30 min',
          type: 'slides',
          completed: false,
          fileUrl: 'assets/Modulo1_Unidad3.pdf'
        },
        {
          id: 'u4',
          title: 'Unidad 4: Puertas Lógicas Cuánticas',
          duration: '25 min',
          type: 'reading',
          completed: false,
          fileUrl: 'assets/Modulo1_Unidad4.pdf'
        },
        {
          id: 'u5',
          title: 'Unidad 5: Estructura de un Programa Cuántico',
          duration: '25 min',
          type: 'slides',
          completed: false,
          fileUrl: 'assets/Modulo1_Unidad5.pdf'
        }
      ]
    }
  ];

  getModules() {
    return this.courseData;
  }
}