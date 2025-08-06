import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service'; 
import { CommonModule } from '@angular/common';
import { TMDBCreditsResponse } from '../../interfaces/tmdbCredits.interface';
import { TMDBImagesResponse } from '../../interfaces/tmdbImages.interface';
import { TMDBVideosResponse } from '../../interfaces/tmdbVideos.interface';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';



@Component({
  selector: 'app-movie-page',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe],
  templateUrl: './movie-page.component.html',
  styleUrl: './movie-page.component.css',
})

export default class MoviePageComponent implements OnInit {

  movieId = Number(inject(ActivatedRoute).snapshot.params['id']);
  movieService = inject(MovieService);

  movie: any = null;
  cast: TMDBCreditsResponse['cast'] = [];
  images: TMDBImagesResponse['backdrops'] = [];
  videos: TMDBVideosResponse['results'] = [];
  trailerUrl: string | null = null;

  ngOnInit() {
    console.log('ID recibido:', this.movieId);

    this.movieService.getMovieById(this.movieId).subscribe({
      next: (data) => this.movie = data,
      error: (err) => {
        console.error('Error al cargar película', err);
        this.movie = null;
      }
    });

    this.movieService.getMovieCredits(this.movieId).subscribe({
      next: (data) => this.cast = data.cast,
      error: () => this.cast = []
    });

    this.movieService.getMovieImages(this.movieId).subscribe({
      next: (data) => this.images = data.backdrops,
      error: () => this.images = []
    });

    this.movieService.getMovieVideos(this.movieId).subscribe({
  next: (data) => {
    console.log('Videos de la película:', data)
    this.videos = data.results;

    const trailer = this.videos.find(video => video.type === 'Trailer' && video.site === 'YouTube');
    this.trailerUrl = trailer ? `https://www.youtube.com/embed/${trailer.key}` : null;
  },
  error: () => {
    this.videos = [];
    this.trailerUrl = null;
  }
});

  }
}
