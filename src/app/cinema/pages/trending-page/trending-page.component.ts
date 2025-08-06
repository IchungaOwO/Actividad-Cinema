import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';
import { CinemaService } from '../../services/cinema.service';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
/**
 * Página de películas en tendencia
 *
 * COMPONENTE EN DESARROLLO
 *
 * Este componente está preparado para mostrar:
 * - Películas más populares del momento
 * - Filtros por período (hoy, esta semana, este mes)
 * - Estadísticas de tendencias
 * - Integración con redes sociales
 */

@Component({
  selector: 'app-trending-page',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, RouterLink, FormsModule],
  templateUrl: './trending-page.component.html',
  styleUrls: ['./trending-page.component.css'],
})
export default class TrendingPageComponent {
  movies;
  isLoading;
  


  constructor(private cinemaService: CinemaService) {
  
    this.movies = this.cinemaService.trendingMovies;
    this.isLoading = this.cinemaService.isLoadingTrending;

    //  Llamada a cargar los datos
    this.cinemaService.loadTrending();
  }



}
