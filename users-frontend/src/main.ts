// src/main.ts
import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr'; // <-- 1. IMPORTE AQUI

import { AppComponent } from './app/app.component';
import { UserService } from './app/user.service';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient( ),
    provideAnimations(),
    provideToastr({ // <-- 2. ADICIONE AQUI
      timeOut: 3000, // Duração de 3 segundos
      positionClass: 'toast-top-right', // Posição no canto superior direito
      preventDuplicates: true,
    }),
    UserService
  ]
}).catch(err => console.error(err));
