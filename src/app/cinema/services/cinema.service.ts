import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environments';
import { RESTNowPlaying } from '../interfaces/tmdbMovies.interface';
import { catchError, delay, map, Observable, tap, throwError } from 'rxjs';
import { MovieMapper } from '../interfaces/mappers/movie.mapper';
import { Movie } from '../interfaces/movie.interface';
import { Genre, GenreResponse } from '../interfaces/genre.interface';

/**
 * Servicio principal para la comunicación con la API de TMDB
 *
 * Este servicio implementa:
 * - Gestión de estado reactivo con signals
 * - Manejo de errores centralizado
 * - Transformación de datos usando mappers
 * - Configuración de headers y parámetros HTTP
 * - Carga automática de géneros al inicializar
 */
@Injectable({
  providedIn: 'root'
})
export class CinemaService {

  // Inyección del cliente HTTP para realizar peticiones
  private http = inject(HttpClient);

  // Estado reactivo para la paginación
  nowPlayingPage = signal<number>(1);

  // Estado reactivo para los géneros (cargados una vez y reutilizados)
  genres = signal<Genre[]>([]);

  constructor() {
    // Carga automática de géneros al inicializar el servicio
    this.getGenres().subscribe();
  }

  // Estado para películas en tendencia
  trendingMovies = signal<Movie[]>([]);
  isLoadingTrending = signal<boolean>(false);

  /**
   * Obtiene la lista de géneros cinematográficos disponibles
   *
   * Los géneros se cargan una sola vez y se almacenan en el estado
   * para ser reutilizados en toda la aplicación
   *
   * @returns Observable con la lista de géneros
   */
  getGenres(): Observable<Genre[]> {
    const url = `${environment.apiUrl}/genre/movie/list`;

    // Configuración de headers con token de autorización
    const headers = new HttpHeaders()
      .set('Authorization', `Bearer ${environment.token}`);

    // Parámetros de consulta para obtener géneros en español
    const params = new HttpParams()
      .set('language', 'es');

    return this.http.get<GenreResponse>(url, { headers, params })
      .pipe(
        // Actualiza el estado con los géneros obtenidos
        tap((response) => this.genres.set(response.genres)),
        // Retorna los géneros del estado
        map(() => this.genres()),
        // Manejo de errores
        catchError((error) => {
          console.error(error);
          return throwError(() => new Error('Error al obtener las géneros'));
        })
      );
  }

  /**
   * Obtiene las películas actualmente en cartelera
   *
   * @param page - Número de página (opcional, usa el estado por defecto)
   * @returns Observable con la lista de películas transformadas
   */
  getNowPlaying(page?: number): Observable<Movie[]> {
    const url = `${environment.apiUrl}/movie/now_playing`;

    // Headers con token de autorización
    const headers = new HttpHeaders()
      .set('Authorization', `Bearer ${environment.token}`);

    // Parámetros: página y idioma localizado
    const params = new HttpParams()
      .set('page', page ?? this.nowPlayingPage())
      .set('language', 'es-MX');

    return this.http.get<RESTNowPlaying>(url, { headers, params })
      .pipe(
        // Actualiza el estado de la página actual
        tap((response) => this.nowPlayingPage.set(response.page)),
        // Simula delay para mostrar loading (solo para demo)
        delay(1000),
        // Transforma las películas usando el mapper
        map((response) => MovieMapper.mapTMDBMoviesToMovies(response.results)),
        // Manejo de errores
        catchError((error) => {
          console.error(error);
          return throwError(() => new Error('No se pudo obtener las películas'));
        })
      );
  }

  /**
 * Obtiene las películas en tendencia (más populares de la semana)
 *
 * @returns Observable con la lista de películas transformadas
 */
loadTrending(): void {
  const url = `${environment.apiUrl}/trending/movie/week`;

  const headers = new HttpHeaders()
    .set('Authorization', `Bearer ${environment.token}`);

  const params = new HttpParams()
    .set('language', 'es-MX');

  this.isLoadingTrending.set(true);

  this.http.get<RESTNowPlaying>(url, { headers, params })
    .pipe(
      delay(1000), // simulación de loading
      map((response) => MovieMapper.mapTMDBMoviesToMovies(response.results)),
      tap((movies) => this.trendingMovies.set(movies)),
      catchError((error) => {
        console.error(error);
        this.trendingMovies.set([]);
        return throwError(() => new Error('No se pudo obtener las películas en tendencia'));
      }),
      tap(() => this.isLoadingTrending.set(false))
    )
    .subscribe();
  }

}
