import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'', 
        pathMatch: 'full',
        loadComponent: () => {
            return import('./component/greetings/greetings').then((m) => m.Greetings);
        },
    },
    {
        path:'home', 
        // pathMatch: 'full',
        loadComponent: () => {
            return import('./component/home/home').then((m) => m.Home);
        },
    }
];
