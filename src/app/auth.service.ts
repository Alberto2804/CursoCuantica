import { Injectable, inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup, user } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);


  user$ = user(this.auth);

  async loginConGoogle() {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(this.auth, provider);
    
    const userRef = doc(this.firestore, `users/${res.user.uid}`);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        nombre: res.user.displayName || 'Usuario',
        email: res.user.email,
        progreso: [] 
      });
    }
    this.router.navigate(['/home']);
  }

  async registrar(nombre: string, email: string, pass: string) {
    const res = await createUserWithEmailAndPassword(this.auth, email, pass);
    await setDoc(doc(this.firestore, `users/${res.user.uid}`), {
      nombre: nombre,
      email: email,
      progreso: [] 
    });
    this.router.navigate(['/home']);
  }

  async login(email: string, pass: string) {
    await signInWithEmailAndPassword(this.auth, email, pass);
    this.router.navigate(['/home']);
  }

  logout() {
    signOut(this.auth);
    this.router.navigate(['/']);
  }
}