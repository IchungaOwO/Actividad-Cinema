import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { UserActivity } from '../../interfaces/movie.interface';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Interfaz para los elementos del menú de navegación
 * Define la estructura de cada elemento del sidebar
 */
interface MenuItem {
  label: string;    // Texto visible del menú
  icon: string;     // Nombre del icono (clave para el objeto icons)
  route: string;    // Ruta a la que navega
}

/**
 * Componente Sidebar para navegación principal
 *
 * Este componente implementa:
 * - Menú de navegación con iconos SVG
 * - Estado reactivo para los elementos del menú
 * - Sanitización de HTML para iconos SVG
 * - Integración con RouterLink para navegación
 * - Diseño responsive y accesible
 */
@Component({
  selector: 'cinema-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

  constructor(private sanitizer: DomSanitizer) {}

  /**
   * Estado reactivo con los elementos del menú de navegación
   * Cada elemento define una sección de la aplicación
   */
  menuItems = signal<MenuItem[]>([
    {
      label: 'Ahora en cines',
      icon: 'video',
      route: 'now-playing'
    },
    {
      label: 'Próximamente',
      icon: 'calendar',
      route: 'coming-soon'
    },
    {
      label: 'Tendencias',
      icon: 'trending',
      route: 'trending'
    },
    {
      label: 'Favoritos',
      icon: 'heart',
      route: 'favorites'
    },
  ]);

  /**
   * Obtiene el HTML sanitizado del icono SVG correspondiente
   *
   * @param iconName - Nombre del icono (clave del objeto icons)
   * @returns HTML sanitizado del icono SVG
   */
  getIcon(iconName: string): SafeHtml {
    // Objeto con todos los iconos SVG disponibles
    const icons: { [key: string]: string } = {
      video: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
      </svg>`,
      calendar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>`,
      trending: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
      </svg>`,
      heart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
      </svg>`
    };

    // Retorna el icono sanitizado o string vacío si no existe
    return this.sanitizer.bypassSecurityTrustHtml(icons[iconName] || '');
  }

  ngOnInit(): void {
    // Inicialización del componente
    // Aquí se podrían cargar datos adicionales si fuera necesario
  }
}
