import { Routes } from "@angular/router";
import { CinemaLayoutComponent } from "./layout/cinema-layout/cinema-layout.component";
import { NewReleasesPageComponent } from "./pages/new-releases-page/new-releases-page.component";

/**
 * Configuración de rutas para el módulo Cinema
 *
 * Esta configuración implementa:
 * - Lazy loading para componentes pesados (trending y movie-page)
 * - Layout compartido con sidebar
 * - Rutas anidadas (children routes)
 * - Redirección por defecto
 */
export const cinemaRoutes: Routes = [
  {
    path: '', // Ruta raíz del módulo cinema
    component: CinemaLayoutComponent, // Layout principal con sidebar
    children: [ // Rutas hijas que se renderizan dentro del layout
      {
        path: 'now-playing', // /cinema/now-playing
        component: NewReleasesPageComponent // Carga inmediata (eager loading)
      },
      {
        path: 'trending', // /cinema/trending
        loadComponent: () => import('./pages/trending-page/trending-page.component') // Lazy loading
      },
      {
        path: 'movie/:id', // /cinema/movie/123 - Ruta con parámetro dinámico
        loadComponent: () => import('./pages/movie-page/movie-page.component') // Lazy loading
      },
      {
        path: '**', // Ruta wildcard - captura cualquier ruta no definida
        redirectTo: 'now-playing' // Redirige a la página principal
      }
    ]
  },
]

export default cinemaRoutes;
