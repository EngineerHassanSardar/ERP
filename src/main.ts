import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app';
import { routes } from './app/app.routes'; // <-- IMPORTANT

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes), // <-- IMPORTANT
    provideHttpClient()
  ]
}).catch((err: any) => console.error(err));
