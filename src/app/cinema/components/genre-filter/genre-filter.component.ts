import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { Genre } from '../../interfaces/genre.interface';

@Component({
  selector: 'app-genre-filter',
  templateUrl: './genre-filter.component.html',
})
export class GenreFilterComponent implements OnInit {
  genres: Genre[] = [];
  selectedGenreId: number | null = null;

  @Output() genreSelected = new EventEmitter<number>();

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getGenres().subscribe({
      next: (genres) => this.genres = genres,
      error: (err) => console.error('Error al cargar géneros', err)
    });
  }

  selectGenre(id: number): void {
    this.selectedGenreId = id;
    this.genreSelected.emit(id);
  }
}
