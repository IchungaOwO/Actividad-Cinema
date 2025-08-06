import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Movie, UserActivity } from '../interfaces/movie.interface';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { TMDBMovie } from '../interfaces/tmdbMovies.interface';
import { MovieMapper } from '../interfaces/mappers/movie.mapper';
import { environment } from '../../../environments/environments'; 
import { TMDBCreditsResponse } from '../interfaces/tmdbCredits.interface';
import { TMDBImagesResponse } from '../interfaces/tmdbImages.interface';
import { TMDBVideosResponse } from '../interfaces/tmdbVideos.interface';
import { Genre } from '../interfaces/genre.interface'; 




/**
 * Servicio para la lógica de negocio relacionada con películas
 *
 * Este servicio maneja:
 * - Filtrado de películas por categorías
 * - Actividades de usuario
 * - Lógica de negocio local (no dependiente de API externa)
 *
 * NOTA: Los métodos comentados muestran cómo se implementaría
 * el filtrado de películas cuando se tenga un estado local
 */
@Injectable({
  providedIn: 'root'
})
export class MovieService {

  constructor(private http: HttpClient) { }

    // Métodos comentados que muestran la implementación de filtros
    // Estos métodos se usarían cuando tengamos un estado local de películas

    // /**
    //  * Obtiene solo las películas que son estrenos recientes
    //  * @returns Observable con películas filtradas por isNewRelease
    //  */
    // getNewReleases(): Observable<Movie[]> {
    //   return of(this.movies.filter(movie => movie.isNewRelease));
    // }

    // /**
    //  * Obtiene películas en tendencia o con alta calificación
    //  * @returns Observable con películas filtradas por isTrending o rating > 7.5
    //  */
    // getTrending(): Observable<Movie[]> {
    //   return of(this.movies.filter(movie => movie.isTrending || movie.rating > 7.5));
    // }

    // /**
    //  * Obtiene películas que próximamente estarán en cines
    //  * @returns Observable con películas filtradas por isComingSoon
    //  */
    // getComingSoon(): Observable<Movie[]> {
    //   return of(this.movies.filter(movie => movie.isComingSoon));
    // }

    /**
     * Obtiene las actividades recientes de usuarios
     *
     * Este método simula la obtención de notificaciones de actividades
     * como "Usuario X agregó Película Y a favoritos"
     *
     * @returns Observable con las actividades de usuario
     */
    getUserActivities(): Observable<UserActivity[]> {
      return of([]); // Por ahora retorna array vacío
    }

    /**
     * Obtiene el número de actividades no leídas
     *
     * Útil para mostrar un badge con el número de notificaciones
     * pendientes en la interfaz de usuario
     *
     * @returns Observable con el número de actividades no leídas
     */
    getUnreadActivitiesCount(): Observable<number> {
      return of(3); // Simula 3 notificaciones no leídas
    }

    getMovieById(id: number): Observable<Movie> {
  const url = `${environment.apiUrl}/movie/${id}?language=es-ES`;

  const headers = {
    Authorization: `Bearer ${environment.token}`
  };

  return this.http.get<TMDBMovie>(url, { headers }).pipe(
    map((tmdbMovie) => MovieMapper.mapTMDBMovieToMovie(tmdbMovie)),
    catchError((error) => {
      console.error('Error obteniendo película:', error);
      return throwError(() => new Error('Película no encontrada'));
    })
  );



}

getMovieCredits(id: number): Observable<TMDBCreditsResponse> {
  const url = `${environment.apiUrl}/movie/${id}/credits?language=es-ES`;
  const headers = {
    Authorization: `Bearer ${environment.token}`
  };

  return this.http.get<TMDBCreditsResponse>(url, { headers }).pipe(
    catchError((error) => {
      console.error('Error obteniendo el reparto:', error);
      return throwError(() => new Error('Reparto no disponible'));
    })
  );
}

getMovieImages(id: number): Observable<TMDBImagesResponse> {
  const url = `${environment.apiUrl}/movie/${id}/images`;
  const headers = {
    Authorization: `Bearer ${environment.token}`
  };

  return this.http.get<TMDBImagesResponse>(url, { headers }).pipe(
    catchError((error) => {
      console.error('Error obteniendo imágenes:', error);
      return throwError(() => new Error('Imágenes no disponibles'));
    })
  );
}

getMovieVideos(id: number): Observable<TMDBVideosResponse> {
  const url = `${environment.apiUrl}/movie/${id}/videos?language=es-ES`;
  const headers = {
    Authorization: `Bearer ${environment.token}`
  };

  return this.http.get<TMDBVideosResponse>(url, { headers }).pipe(
    catchError((error) => {
      console.error('Error obteniendo videos:', error);
      return throwError(() => new Error('Videos no disponibles'));
    })
  );
}


getGenres(): Observable<Genre[]> {
  const url = `${environment.apiUrl}/genre/movie/list?language=es-ES`;
  const headers = {
    Authorization: `Bearer ${environment.token}`
  };

  return this.http.get<{ genres: Genre[] }>(url, { headers }).pipe(
    map(response => response.genres),
    catchError((error) => {
      console.error('Error obteniendo géneros:', error);
      return throwError(() => new Error('Géneros no disponibles'));
    })
  );


}
}