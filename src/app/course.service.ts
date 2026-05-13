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
        { id: 'u1', title: 'Unidad 1: Principios Básicos y Contexto Histórico', duration: '15 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo1_Unidad1.pdf' },
        { id: 'u2', title: 'Unidad 2: Clásica vs Cuántica', duration: '20 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo1_Unidad2.pdf' },
        { id: 'u3', title: 'Unidad 3: Fundamentos Matemáticos', duration: '30 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo1_Unidad3.pdf' },
        { id: 'u4', title: 'Unidad 4: Puertas Lógicas Cuánticas', duration: '25 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo1_Unidad4.pdf' },
        { id: 'u5', title: 'Unidad 5: Estructura de un Programa Cuántico', duration: '25 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo1_Unidad5.pdf' }
      ]
    },
    {
      id: 'm2',
      title: 'Módulo 2: Hardware, Plataformas y Algoritmos Básicos',
      description: 'Ecosistema de programación, simuladores y algoritmos fundamentales con implementaciones reales.',
      units: [
        { id: 'm2u1', title: 'Unidad 1: Hardware y Simuladores', duration: '20 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo2_Unidad1.pdf' },
        { id: 'm2u2', title: 'Unidad 2: Lenguajes y Plataformas', duration: '25 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo2_Unidad2.pdf' },
        { id: 'm2u3_0', title: 'Unidad 3.0: Intro a Algoritmos Básicos', duration: '10 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo2_Unidad3_0.pdf' },
        { id: 'm2u3_1', title: 'Unidad 3.1: Algoritmos Básicos', duration: '15 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_1.pdf' },
        { id: 'm2u3_2', title: 'Unidad 3.2: Números Aleatorios', duration: '15 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_2.pdf' },
        { id: 'm2u3_3', title: 'Unidad 3.3: Teleportación Cuántica', duration: '15 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_3.pdf' },
        { id: 'm2u3_4', title: 'Unidad 3.4: Codificación Superdensa', duration: '10 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_4.pdf' },
        { id: 'm2u3_5', title: 'Unidad 3.5: Oráculos Cuánticos', duration: '20 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_5.pdf' },
        { id: 'm2u3_6', title: 'Unidad 3.6: Algoritmo de Deutsch', duration: '20 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_6.pdf' },
        { id: 'm2u3_7', title: 'Unidad 3.7: Algoritmo de Deutsch-Jozsa', duration: '20 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_7.pdf' },
        { id: 'm2u3_8', title: 'Unidad 3.8: Algoritmo de Bernstein-Vazirani', duration: '25 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_8.pdf' },
        { id: 'm2u3_9', title: 'Unidad 3.9: Algoritmo de Grover (Teoría)', duration: '25 min', type: 'slides', completed: false, fileUrl: 'assets/Modulo2_Unidad3_9.pdf' },
        { id: 'm2u4_1', title: 'Unidad 4.1: Grover en IBM (Guía Paso a Paso)', duration: '15 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo2_Unidad4.pdf' },
        { id: 'm2u4_2', title: 'Unidad 4.2: Grover en IBM (Vídeo Práctico)', duration: '10 min', type: 'video', completed: false, fileUrl: 'assets/Modulo2_Unidad4.mp4' },
        { id: 'm2u5_1', title: 'Unidad 5.1: Shor en AWS Braket (Guía Paso a Paso)', duration: '15 min', type: 'reading', completed: false, fileUrl: 'assets/Modulo2_Unidad5.pdf' },
        { id: 'm2u5_2', title: 'Unidad 5.2: Shor en AWS Braket (Vídeo Práctico)', duration: '12 min', type: 'video', completed: false, fileUrl: 'assets/Modulo2_Unidad5.mp4' }
      ]
    }
  ];

  getModules() {
    return this.courseData;
  }
}