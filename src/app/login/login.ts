import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  
  esRegistro = false; 
  mensajeError = ''; 

  nombre = '';
  email = '';
  pass = '';
  passConfirm = '';

  // 1. COMPROBADOR DE FORMATO DE EMAIL
  esEmailValido(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // 2. FUNCIÓN PARA TRADUCIR ERRORES DE FIREBASE
  manejarErrorFirebase(error: any) {
    if (error.code === 'auth/email-already-in-use') {
      this.mensajeError = 'Este correo ya está registrado. Intenta iniciar sesión.';
    } else if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      this.mensajeError = 'Correo o contraseña incorrectos.';
    } else {
      this.mensajeError = 'Ocurrió un error. Por favor, inténtalo de nuevo.';
    }
    this.cdr.detectChanges();
  }

  // 3. REGISTRO
  async procesarRegistro() {
    this.mensajeError = '';

    if (!this.nombre || !this.email || !this.pass || !this.passConfirm) {
      this.mensajeError = 'Por favor, rellena todos los campos.';
      return;
    }
    if (!this.esEmailValido(this.email)) {
      this.mensajeError = 'Por favor, introduce un correo electrónico válido.';
      return;
    }
    if (this.pass.length < 6) {
      this.mensajeError = 'La contraseña debe tener al menos 6 caracteres.';
      return;
    }
    if (this.pass !== this.passConfirm) {
      this.mensajeError = 'Las contraseñas no coinciden. Revísalas.';
      return;
    }

    // Intentamos conectar con Firebase
    try {
      await this.authService.registrar(this.nombre, this.email, this.pass);
    } catch (error: any) {
      this.manejarErrorFirebase(error);
    }
  }

  // 4. LOGIN
  async procesarLogin() {
    this.mensajeError = '';
    
    if (!this.email || !this.pass) {
      this.mensajeError = 'Introduce tu correo y contraseña para entrar.';
      return;
    }
    if (!this.esEmailValido(this.email)) {
      this.mensajeError = 'El formato del correo no es correcto.';
      return;
    }

    try {
      await this.authService.login(this.email, this.pass);
    } catch (error: any) {
      this.manejarErrorFirebase(error); // Si falla, lo pintamos en rojo
    }
  }

  // 5. LOGIN CON GOOGLE
  async loginConGoogle() {
    this.mensajeError = '';
    try {
      await this.authService.loginConGoogle();
    } catch (error: any) {
      this.mensajeError = 'El inicio de sesión con Google fue cancelado o falló.';
    }
    this.cdr.detectChanges();
  }

  cambiarModo(modoRegistro: boolean) {
    this.esRegistro = modoRegistro;
    this.mensajeError = '';
    this.nombre = '';
    this.email = '';
    this.pass = '';
    this.passConfirm = '';
    this.cdr.detectChanges();
  }
}