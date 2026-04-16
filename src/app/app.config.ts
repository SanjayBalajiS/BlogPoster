import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { apolloProvider } from './graphQl/apollo.config';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { blogReducer } from './store/blog.reducer';
import { blogEffects } from './store/blog.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    apolloProvider,
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({blogs:blogReducer}),
    provideEffects([blogEffects]),
  ],
};
