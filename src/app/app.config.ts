import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDwYZSB23NFGWdikwZrqWlMdBed8y4SUVE",
  authDomain: "cursocuantica.firebaseapp.com",
  projectId: "cursocuantica",
  storageBucket: "cursocuantica.firebasestorage.app",
  messagingSenderId: "803727200938",
  appId: "1:803727200938:web:e0aa451c6d3c2ba24376d3"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
};